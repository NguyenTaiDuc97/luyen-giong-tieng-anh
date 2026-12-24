// HuaSpeak Daily — Động cơ Giọng đọc & Nhận diện Tiếng Trung Phổ Thông (zh-CN)
// Ưu tiên giọng Neural / HD tiếng Trung chuẩn Bắc Kinh + tùy chọn OpenAI TTS siêu tự nhiên

const SpeechRecognitionAPI =
  typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition || null : null;

const ROBOTIC_BLOCKLIST = ['espeak', 'festival', 'flite', 'mbrola', 'pico', 'kal', 'cmu'];

export function splitMandarinClauses(text) {
  const clean = String(text || '').trim();
  if (!clean) return [];
  // Giữ câu ngắn/trung bình (<= 46 ký tự) đọc liền mạch 1 hơi cho tự nhiên, không bị khựng giữa dấu phẩy
  if (clean.length <= 46) return [clean];

  const raw = clean
    .split(/(?<=[。！？；…])/u)
    .map((s) => s.trim())
    .filter(Boolean);
  return raw.length ? raw : [clean];
}

export function computeMandarinProsody(chunk, baseRate = 0.92) {
  let rate = Math.min(1.18, Math.max(0.68, Number(baseRate) || 0.92));
  let pitch = 0.94; // Giọng trầm ấm, êm tai thay vì chói (1.02-1.06)

  if (/哈哈|哇|太好了|天哪|绝了|太棒|超|！/u.test(chunk)) {
    pitch = 0.97;
    rate = Math.min(1.18, rate * 1.02);
  } else if (/[？?]$|吗[？?]?$|呢[？?]?$|呀[？?]?$/u.test(chunk)) {
    pitch = 0.96;
  } else if (/辛苦|累|慢慢|别担心|没关系|哎呀/u.test(chunk)) {
    pitch = 0.91;
    rate = Math.max(0.7, rate * 0.96);
  }

  return {
    rate: Number(rate.toFixed(2)),
    pitch: Number(pitch.toFixed(2)),
  };
}

function rankMandarinVoice(voice) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();

  // Chỉ chọn tiếng Trung Giản thể / Phổ thông (zh-CN, cmn-Hans-CN, zh_CN)
  const isSimplified =
    lang === 'zh-cn' ||
    lang === 'zh_cn' ||
    lang === 'cmn-hans-cn' ||
    lang === 'zh-hans-cn' ||
    (lang.startsWith('zh') && !lang.includes('hk') && !lang.includes('tw') && !lang.includes('yue'));

  if (!isSimplified) return -999;

  for (const bad of ROBOTIC_BLOCKLIST) {
    if (name.includes(bad)) return -500;
  }

  let score = 100;
  if (lang === 'zh-cn' || lang === 'zh_cn' || lang === 'cmn-hans-cn') score += 45;
  if (name.includes('natural')) score += 95;
  if (name.includes('online')) score += 65;
  if (name.includes('neural') || name.includes('hd') || name.includes('premium') || name.includes('enhanced')) score += 80;
  if (name.includes('xiaoxiao') || name.includes('xiaoyi') || name.includes('yunxi') || name.includes('yunjian')) score += 85;
  if (name.includes('tingting') || name.includes('ting-ting') || name.includes('lili') || name.includes('sinji')) score += 60;
  if (name.includes('google 普通话') || name.includes('google chinese') || (name.includes('google') && lang.includes('cn'))) score += 75;
  if (name.includes('microsoft') && (name.includes('xiaoxiao') || name.includes('huihui') || name.includes('yaoyao'))) score += 55;
  if (voice.default) score += 10;

  return score;
}

class ChineseSpeechEngine {
  constructor() {
    this.voices = [];
    this.preferredVoiceURI = null;
    this.speechRate = 0.94;
    this.openaiApiKey = '';
    this.openaiVoice = 'nova';
    this.isSpeaking = false;
    this.isListening = false;
    this.recognition = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.audioContext = null;
    this.analyser = null;
    this.micStream = null;
    this.currentAudioEl = null;
    this.ttsCache = new Map();
    this.listeners = new Set();
    this._listenSessionId = 0;
    this._activeFlushStop = null;
    this._activeAbortStop = null;
    this._recWedged = false;

    this.loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
    }
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) {
      try {
        fn({
          isSpeaking: this.isSpeaking,
          isListening: this.isListening,
          activeVoice: this.getBestVoiceLabel(),
        });
      } catch {
        // ignore
      }
    }
  }

  configure({ voiceURI, rate, openaiApiKey, openaiVoice }) {
    if (voiceURI !== undefined) this.preferredVoiceURI = voiceURI;
    if (rate !== undefined) this.speechRate = Number(rate) || 0.94;
    if (openaiApiKey !== undefined) this.openaiApiKey = String(openaiApiKey || '').trim();
    if (openaiVoice !== undefined) this.openaiVoice = openaiVoice || 'nova';
    this.emit();
  }

  loadVoices(silent = false) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const all = window.speechSynthesis.getVoices() || [];
    const ranked = all
      .map((v) => ({ voice: v, score: rankMandarinVoice(v) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    this.voices = ranked.map((x) => x.voice);
    if (!silent) this.emit();
  }

  getMandarinVoices() {
    if (!this.voices.length) this.loadVoices(true);
    return this.voices;
  }

  getSelectedVoice() {
    const list = this.getMandarinVoices();
    if (this.preferredVoiceURI) {
      const exact = list.find((v) => v.voiceURI === this.preferredVoiceURI);
      if (exact) return exact;
    }
    return list[0] || null;
  }

  getBestVoiceLabel() {
    if (this.openaiApiKey) {
      return `AI Trung Quốc HD (${this.openaiVoice})`;
    }
    const v = this.getSelectedVoice();
    if (v) {
      const clean = v.name
        .replace(/Microsoft\s+/i, '')
        .replace(/Online \(Natural\)/i, 'Neural')
        .replace(/Chinese \(Simplified, China\)/i, 'zh-CN');
      return `${clean}`;
    }
    return 'Tiếng Trung Phổ Thông (zh-CN)';
  }

  hasRecognition() {
    return Boolean(SpeechRecognitionAPI);
  }

  stopSpeaking() {
    if (this.currentAudioEl) {
      try {
        this.currentAudioEl.pause();
        this.currentAudioEl.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudioEl = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.isSpeaking = false;
    this.emit();
  }

  async speakWithOpenAI(text, speed = 1.0) {
    const key = `${this.openaiVoice}|${speed.toFixed(2)}|${text}`;
    let blobUrl = this.ttsCache.get(key);

    if (!blobUrl) {
      const res = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.openaiApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'tts-1-hd',
          voice: this.openaiVoice || 'sage',
          input: text,
          speed: Math.min(1.2, Math.max(0.7, speed)),
        }),
      });
      if (!res.ok) throw new Error('OpenAI TTS thất bại');
      const blob = await res.blob();
      blobUrl = URL.createObjectURL(blob);
      this.ttsCache.set(key, blobUrl);
    }

    return new Promise((resolve) => {
      const audio = new Audio(blobUrl);
      this.currentAudioEl = audio;
      this.isSpeaking = true;
      this.emit();

      const finish = () => {
        if (this.currentAudioEl === audio) this.currentAudioEl = null;
        this.isSpeaking = false;
        this.emit();
        resolve(true);
      };

      audio.onended = finish;
      audio.onerror = finish;
      audio.play().catch(finish);
    });
  }

  async speak(text, options = {}) {
    const clean = String(text || '').trim();
    if (!clean) return false;

    this.stopSpeaking();
    const rate = options.rate !== undefined ? options.rate : this.speechRate;
    const onEnd = typeof options.onEnd === 'function' ? options.onEnd : null;

    if (this.openaiApiKey) {
      try {
        const ok = await this.speakWithOpenAI(clean, rate);
        if (ok && onEnd) onEnd();
        return ok;
      } catch {
        // fallback xuống giọng trình duyệt zh-CN
      }
    }

    if (!('speechSynthesis' in window)) return false;

    const chunks = splitMandarinClauses(clean);
    const voice = this.getSelectedVoice();

    this.isSpeaking = true;
    this.emit();
    let completedNaturally = true;

    for (let i = 0; i < chunks.length; i++) {
      if (!this.isSpeaking) {
        completedNaturally = false;
        break;
      }
      const chunk = chunks[i];
      const prosody = computeMandarinProsody(chunk, rate);

      await new Promise((resolve) => {
        const utt = new SpeechSynthesisUtterance(chunk);
        utt.lang = 'zh-CN';
        if (voice) utt.voice = voice;
        utt.rate = prosody.rate;
        utt.pitch = prosody.pitch;

        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          resolve();
        };

        utt.onend = done;
        utt.onerror = done;
        setTimeout(done, Math.max(4500, chunk.length * 420));
        window.speechSynthesis.speak(utt);
      });

      if (i < chunks.length - 1 && this.isSpeaking) {
        const pauseMs = /[。！？；…]$/.test(chunk) ? 145 : 85;
        await new Promise((r) => setTimeout(r, pauseMs));
      }
    }

    const wasStillActive = this.isSpeaking;
    this.isSpeaking = false;
    this.emit();
    if (completedNaturally && wasStillActive && onEnd) {
      onEnd();
    }
    return true;
  }

  speakSlow(text) {
    return this.speak(text, { rate: 0.72 });
  }

  _isIOSDevice() {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  async _ensureWarmMicStream() {
    if (this.micStream && this.micStream.active) {
      const liveTracks = this.micStream.getAudioTracks().filter((t) => t.readyState === 'live');
      if (liveTracks.length) {
        liveTracks.forEach((t) => {
          t.enabled = true;
        });
        return this.micStream;
      }
    }
    if (!navigator.mediaDevices?.getUserMedia) return null;
    try {
      this.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!this._boundPageHideRelease) {
        this._boundPageHideRelease = true;
        window.addEventListener(
          'pagehide',
          () => {
            if (this.micStream) {
              this.micStream.getTracks().forEach((t) => t.stop());
              this.micStream = null;
            }
          },
          { once: true }
        );
      }
      return this.micStream;
    } catch {
      return null;
    }
  }

  _createRecognitionInstance() {
    const rec = new SpeechRecognitionAPI();
    rec.lang = 'zh-CN';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;
    return rec;
  }

  _clearRecognitionHandlers(rec) {
    if (!rec) return;
    try {
      rec.onstart = null;
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
    } catch {}
  }

  _abortActiveRecognitionOnly() {
    this._listenSessionId += 1;
    if (typeof this._activeAbortStop === 'function') {
      const abortFn = this._activeAbortStop;
      this._activeAbortStop = null;
      this._activeFlushStop = null;
      abortFn();
      return;
    }
    this._activeFlushStop = null;
    if (this.recognition) {
      const oldRec = this.recognition;
      this.recognition = null;
      this._clearRecognitionHandlers(oldRec);
      try {
        oldRec.abort();
      } catch {}
      this._recWedged = true;
      if (this._sharedRec === oldRec) this._sharedRec = null;
    }
    this.isListening = false;
  }

  startListening({ onInterim, onResult, onError, onEnd, canvasEl, fastMode = false } = {}) {
    if (!SpeechRecognitionAPI) {
      onError?.('Trình duyệt này chưa hỗ trợ nhận diện giọng nói tiếng Trung. Chị dùng Chrome hoặc Edge, hoặc gõ câu tiếng Trung bên dưới nhé!');
      return false;
    }

    this.stopSpeaking();
    this._abortActiveRecognitionOnly();

    const sessionId = ++this._listenSessionId;
    const startedAt = Date.now();
    this.recordedChunks = [];
    let recordingUrl = null;
    let rafId = null;
    let gotFinal = false;
    let delivered = false;
    let ended = false;
    let stopRequested = false;
    let flushTimer = null;
    let latestInterim = '';

    // Tái sử dụng cùng 1 phiên SpeechRecognition khi phiên trước kết thúc sạch;
    // nếu phiên trước bị treo/force-abort thì tạo instance mới để tránh InvalidStateError trên iOS Safari.
    if (!this._sharedRec || this._recWedged) {
      this._sharedRec = this._createRecognitionInstance();
      this._recWedged = false;
    }
    let rec = this._sharedRec;

    const cleanupMedia = async () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        const mr = this.mediaRecorder;
        this.mediaRecorder = null;
        await new Promise((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            resolve();
          };
          const timer = setTimeout(finish, 220);
          mr.onstop = () => {
            clearTimeout(timer);
            if (this.recordedChunks.length) {
              const blob = new Blob(this.recordedChunks, { type: mr.mimeType || 'audio/webm' });
              recordingUrl = URL.createObjectURL(blob);
            }
            finish();
          };
          try {
            mr.stop();
          } catch {
            clearTimeout(timer);
            finish();
          }
        });
      }
      if (this.micStream) {
        this.micStream.getAudioTracks().forEach((t) => {
          t.enabled = false;
        });
      }
    };

    const hasActiveRecorder = () => Boolean(this.mediaRecorder && this.mediaRecorder.state !== 'inactive');

    const emitEndOnce = () => {
      if (ended || sessionId !== this._listenSessionId) return;
      ended = true;
      if (flushTimer) {
        clearTimeout(flushTimer);
        flushTimer = null;
      }
      this._activeFlushStop = null;
      this._activeAbortStop = null;
      if (this.recognition === rec) this.recognition = null;
      this.isListening = false;
      this.emit();
      onEnd?.();
    };

    const deliverFinal = (alternatives, fallbackTranscript = '') => {
      if (delivered || sessionId !== this._listenSessionId) return;
      const cleanAlts = Array.isArray(alternatives)
        ? alternatives.filter((a) => String(a?.transcript || '').trim())
        : [];
      const primary = cleanAlts[0]?.transcript || String(fallbackTranscript || '').trim();
      if (!primary) return;

      delivered = true;
      if (flushTimer) {
        clearTimeout(flushTimer);
        flushTimer = null;
      }
      const durationMs = Math.max(300, Date.now() - startedAt);
      const finalAlts = cleanAlts.length ? cleanAlts : [{ transcript: primary, confidence: 0.78 }];
      onResult?.({
        transcript: primary,
        alternatives: finalAlts,
        confidence: finalAlts[0].confidence,
        recordingUrl,
        durationMs,
      });
    };

    const bindHandlers = (targetRec) => {
      targetRec.onstart = () => {
        if (sessionId !== this._listenSessionId) return;
        this.isListening = true;
        this.emit();
      };

      targetRec.onresult = async (event) => {
        if (sessionId !== this._listenSessionId) return;
        let interim = '';
        const alternatives = [];
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            gotFinal = true;
            for (let j = 0; j < res.length; j++) {
              const tr = (res[j].transcript || '').trim();
              if (tr) {
                alternatives.push({
                  transcript: tr,
                  confidence: res[j].confidence || 0.85,
                });
              }
            }
          } else {
            interim += res[0].transcript;
          }
        }

        if (interim) {
          latestInterim = interim.trim();
          onInterim?.(latestInterim);
        }

        if (gotFinal && alternatives.length && !delivered) {
          if (flushTimer) {
            clearTimeout(flushTimer);
            flushTimer = null;
          }
          this.isListening = false;
          this.emit();
          if (hasActiveRecorder()) {
            await cleanupMedia();
            if (sessionId !== this._listenSessionId) return;
          }
          deliverFinal(alternatives);
          try {
            targetRec.stop();
          } catch {}
          emitEndOnce();
        }
      };

      targetRec.onerror = async (event) => {
        if (sessionId !== this._listenSessionId) return;
        if (flushTimer) {
          clearTimeout(flushTimer);
          flushTimer = null;
        }
        this.isListening = false;
        this.emit();
        if (hasActiveRecorder()) {
          await cleanupMedia();
          if (sessionId !== this._listenSessionId) return;
        }
        if (event.error === 'aborted') {
          if (stopRequested && !delivered && latestInterim) {
            deliverFinal([], latestInterim);
          }
          emitEndOnce();
          return;
        }
        if (event.error === 'no-speech') {
          onError?.('Chưa nghe thấy giọng nói. Chị bấm Micro và nói to rõ tiếng Trung nhé!');
        } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          onError?.('Trình duyệt đang chặn Micro. Chị bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép Micro nhé.');
        } else if (event.error === 'network') {
          onError?.('Nhận diện giọng nói cần kết nối mạng ổn định trên Chrome/Safari.');
        } else {
          onError?.(`Không nhận diện được giọng nói (${event.error}). Chị thử nói lại hoặc gõ bên dưới nhé.`);
        }
        emitEndOnce();
      };

      targetRec.onend = async () => {
        if (sessionId !== this._listenSessionId) return;
        if (flushTimer) {
          clearTimeout(flushTimer);
          flushTimer = null;
        }
        if (this.isListening) {
          this.isListening = false;
          this.emit();
        }
        if (hasActiveRecorder()) {
          await cleanupMedia();
          if (sessionId !== this._listenSessionId) return;
        }
        if (!delivered && latestInterim) {
          deliverFinal([], latestInterim);
        }
        emitEndOnce();
      };
    };

    const forceResetAndFinish = async () => {
      if (ended || sessionId !== this._listenSessionId) return;
      this._recWedged = true;
      this._clearRecognitionHandlers(rec);
      try {
        rec.abort();
      } catch {}
      if (this._sharedRec === rec) this._sharedRec = null;
      if (hasActiveRecorder()) {
        await cleanupMedia();
        if (sessionId !== this._listenSessionId) return;
      }
      if (!delivered && latestInterim) {
        deliverFinal([], latestInterim);
      }
      emitEndOnce();
    };

    this._activeFlushStop = () => {
      if (ended || sessionId !== this._listenSessionId) return;
      if (stopRequested) {
        forceResetAndFinish();
        return;
      }
      stopRequested = true;
      try {
        rec.stop();
      } catch {
        forceResetAndFinish();
        return;
      }
      if (!flushTimer) {
        // Nếu trình duyệt/iOS Safari nuốt hoặc trì hoãn onend sau khi bấm dừng,
        // tự chốt interim (350ms) hoặc hủy sạch & trả nút Micro (750ms) để không bao giờ kẹt "Đang gửi...".
        const waitMs = latestInterim ? 350 : 750;
        flushTimer = setTimeout(() => {
          flushTimer = null;
          forceResetAndFinish();
        }, waitMs);
      }
    };

    this._activeAbortStop = () => {
      delivered = true;
      ended = true;
      if (flushTimer) {
        clearTimeout(flushTimer);
        flushTimer = null;
      }
      this._clearRecognitionHandlers(rec);
      try {
        rec.abort();
      } catch {}
      this._recWedged = true;
      if (this._sharedRec === rec) this._sharedRec = null;
      if (this.recognition === rec) this.recognition = null;
      if (hasActiveRecorder()) {
        cleanupMedia().catch(() => {});
      }
      this.isListening = false;
      this.emit();
    };

    bindHandlers(rec);
    this.recognition = rec;
    this.isListening = true;
    this.emit();

    let startedOk = false;
    try {
      rec.start();
      startedOk = true;
    } catch {
      // Nếu instance tái sử dụng bị kẹt trạng thái trên Safari/iOS, tạo ngay instance mới và thử lại 1 lần
      this._clearRecognitionHandlers(rec);
      try {
        rec.abort();
      } catch {}
      this._sharedRec = this._createRecognitionInstance();
      rec = this._sharedRec;
      this._recWedged = false;
      bindHandlers(rec);
      this.recognition = rec;
      try {
        rec.start();
        startedOk = true;
      } catch {
        this._clearRecognitionHandlers(rec);
        this._sharedRec = null;
        this.recognition = null;
        this._activeFlushStop = null;
        this._activeAbortStop = null;
        this.isListening = false;
        this.emit();
        onError?.('Không thể khởi động Micro lúc này. Chị thử bấm lại nhé.');
        return false;
      }
    }

    if (!startedOk) return false;

    if (!fastMode && !this._isIOSDevice()) {
      this._ensureWarmMicStream().then((stream) => {
        if (!stream || !this.isListening || sessionId !== this._listenSessionId) return;
        try {
          if (typeof MediaRecorder !== 'undefined') {
            this.mediaRecorder = new MediaRecorder(stream);
            this.mediaRecorder.ondataavailable = (e) => {
              if (e.data && e.data.size > 0) this.recordedChunks.push(e.data);
            };
            this.mediaRecorder.start();
          }
          if (canvasEl && (window.AudioContext || window.webkitAudioContext)) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!this.audioContext || this.audioContext.state === 'closed') {
              this.audioContext = new AC();
            } else if (this.audioContext.state === 'suspended') {
              this.audioContext.resume().catch(() => {});
            }
            const src = this.audioContext.createMediaStreamSource(stream);
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 64;
            src.connect(this.analyser);
            const ctx = canvasEl.getContext('2d');
            const data = new Uint8Array(this.analyser.frequencyBinCount);
            const draw = () => {
              if (!this.isListening || sessionId !== this._listenSessionId || !ctx) return;
              this.analyser.getByteFrequencyData(data);
              ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
              const bars = 24;
              const step = Math.max(1, Math.floor(data.length / bars));
              const barW = Math.max(3, Math.floor((canvasEl.width - bars * 3) / bars));
              for (let i = 0; i < bars; i++) {
                const val = data[i * step] / 255;
                const h = Math.max(4, Math.round(val * (canvasEl.height - 6)));
                const x = i * (barW + 3) + 4;
                const y = Math.round((canvasEl.height - h) / 2);
                ctx.fillStyle = '#C83E2B';
                ctx.fillRect(x, y, barW, h);
              }
              rafId = requestAnimationFrame(draw);
            };
            draw();
          }
        } catch {}
      });
    }

    return true;
  }

  stopListening({ abort = false } = {}) {
    if (abort) {
      this._abortActiveRecognitionOnly();
      this.emit();
      return;
    }
    if (typeof this._activeFlushStop === 'function') {
      this._activeFlushStop();
      return;
    }
    if (this.recognition) {
      const oldRec = this.recognition;
      this.recognition = null;
      try {
        oldRec.stop();
      } catch {
        // ignore
      }
    }
    this.isListening = false;
    this.emit();
  }

  playUserRecording(url) {
    if (!url) return;
    this.stopSpeaking();
    const audio = new Audio(url);
    this.currentAudioEl = audio;
    audio.play().catch(() => {});
  }
}

export const zhSpeechEngine = new ChineseSpeechEngine();
