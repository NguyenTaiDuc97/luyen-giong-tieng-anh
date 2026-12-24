// USpeak Daily — Enhanced Natural American English (en-US) Voice Engine
// 3-Tier Naturalness:
//   1. Optional Studio AI Neural TTS (OpenAI tts-1 nova/shimmer/alloy)
//   2. Real Human Native US Audio (Dictionary API -us.mp3) for single vocabulary words
//   3. Smart Neural/HD Browser Voice selector + natural clause breath pauses + prosody tuning

const ROBOTIC_VOICE_BLOCKLIST =
  /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Jester|Junior|Kathy|Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox|eSpeak|Festival/i;

function scoreUSVoice(voice) {
  const name = voice.name || '';
  const lang = voice.lang || '';
  let score = 0;

  // Must prefer en-US strongly
  if (/^en[-_]US$/i.test(lang)) score += 60;
  else if (/^en[-_]US/i.test(lang)) score += 50;
  else if (/^en/i.test(lang)) score += 10;

  // Hard penalty for novelty / robotic voices
  if (ROBOTIC_VOICE_BLOCKLIST.test(name)) return -100;

  // Tier S: True Neural / Online Natural voices (Edge, modern ChromeOS/Android/Windows)
  if (/Ava.*(Online|Natural|Multilingual)/i.test(name)) score += 120;
  else if (/Emma.*(Online|Natural|Multilingual)/i.test(name)) score += 118;
  else if (/Jenny.*(Online|Natural)/i.test(name)) score += 115;
  else if (/Aria.*(Online|Natural)/i.test(name)) score += 114;
  else if (/Andrew.*(Online|Natural|Multilingual)/i.test(name)) score += 110;
  else if (/Brian.*(Online|Natural|Multilingual)/i.test(name)) score += 108;
  else if (/Guy.*(Online|Natural)/i.test(name)) score += 106;
  else if (/Natural|Neural/i.test(name)) score += 105;
  else if (/Online/i.test(name) && /Microsoft/i.test(name)) score += 98;

  // Tier A: Apple Premium / Enhanced / Siri Neural voices (iOS / macOS)
  if (/Premium/i.test(name)) score += 96;
  else if (/Enhanced/i.test(name)) score += 88;
  else if (/Siri/i.test(name)) score += 85;

  // Warm American female/male flagship voices
  if (/\b(Ava|Emma|Zoe|Samantha|Allison|Nicky|Aria|Jenny)\b/i.test(name)) score += 22;
  else if (/\b(Alex|Evan|Nathan|Andrew|Guy)\b/i.test(name)) score += 16;
  else if (/Google US English/i.test(name)) score += 45;

  // Penalize legacy robotic desktop voices unless no neural voice exists
  if (/Microsoft Zira|Microsoft David|Microsoft Mark/i.test(name)) score -= 35;
  if (/Compact/i.test(name)) score -= 25;

  // Slight bonus for cloud/remote service voices (usually higher quality neural models)
  if (voice.localService === false) score += 12;

  return score;
}

export function classifyVoiceQuality(voice) {
  if (!voice) return { tier: 'standard', label: 'Giọng hệ thống' };
  const s = scoreUSVoice(voice);
  if (s >= 150) return { tier: 'neural', label: '★ Giọng AI Tự nhiên (Neural)' };
  if (s >= 120) return { tier: 'hd', label: '★ Giọng Mỹ HD (Enhanced)' };
  return { tier: 'standard', label: 'Giọng tiêu chuẩn trình duyệt' };
}

function humanizeAmericanText(text) {
  return String(text || '')
    .trim()
    .replace(/\bI am\b/g, "I'm")
    .replace(/\bIt is\b/g, "It's")
    .replace(/\bLet us\b/g, "Let's")
    .replace(/\bWe are\b/g, "We're")
    .replace(/\bYou are\b/g, "You're")
    .replace(/\bThat is\b/g, "That's")
    .replace(/\bdo not\b/gi, "don't")
    .replace(/\bcannot\b/gi, "can't");
}

function splitIntoClauses(text) {
  // Split long sentences cleanly at sentence-ending punctuation so Coach breathes naturally
  const parts = String(text || '')
    .replace(/([.!?]+)\s+/g, '$1|SPLIT|')
    .split('|SPLIT|')
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length ? parts : [String(text || '').trim()];
}

class SpeechEngine {
  constructor() {
    this.voices = [];
    this.usVoices = [];
    this.selectedVoiceName = null;
    this.rate = 0.94;
    this.pitch = 1.02;
    this.useNativeWordAudio = true;
    this.aiTtsConfig = { provider: 'browser', apiKey: '', voice: 'nova' };

    this.isSpeaking = false;
    this.isListening = false;
    this.speakSessionId = 0;
    this.currentAudio = null;
    this.dictAudioCache = new Map();
    this.aiAudioCache = new Map();

    this.recognition = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.lastRecordingUrl = null;
    this.audioCtx = null;
    this.analyser = null;
    this.micStream = null;
    this.waveAnimId = null;

    this.onVoicesReadyCallbacks = [];
    this.onSpeakingStateCallbacks = [];
    this.pulseTimer = null;

    if ('speechSynthesis' in window) {
      this._loadVoices();
      window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
    }
  }

  _loadVoices() {
    const all = window.speechSynthesis.getVoices() || [];
    if (!all.length) return;
    this.voices = all;

    let us = all.filter((v) => /^en[-_]US/i.test(v.lang) && !ROBOTIC_VOICE_BLOCKLIST.test(v.name));
    if (!us.length) {
      us = all.filter((v) => /^en/i.test(v.lang) && !ROBOTIC_VOICE_BLOCKLIST.test(v.name));
    }
    if (!us.length) {
      us = all.filter((v) => /^en/i.test(v.lang));
    }

    us.sort((a, b) => scoreUSVoice(b) - scoreUSVoice(a));
    this.usVoices = us;

    // Auto-select top neural/natural voice if current choice isn't available
    if (us.length && (!this.selectedVoiceName || !us.some((v) => v.name === this.selectedVoiceName))) {
      this.selectedVoiceName = us[0].name;
    }

    this.onVoicesReadyCallbacks.forEach((cb) => cb(this.usVoices));
  }

  onVoicesReady(cb) {
    this.onVoicesReadyCallbacks.push(cb);
    if (this.usVoices.length) cb(this.usVoices);
  }

  onSpeakingState(cb) {
    this.onSpeakingStateCallbacks.push(cb);
  }

  _notifySpeaking(speaking, activeText = '', pulse = false) {
    this.isSpeaking = speaking;
    this.onSpeakingStateCallbacks.forEach((cb) => cb({ speaking, text: activeText, pulse }));
  }

  _startPulse(activeText) {
    this._stopPulse();
    let toggle = true;
    this._notifySpeaking(true, activeText, true);
    this.pulseTimer = setInterval(() => {
      if (!this.isSpeaking) {
        this._stopPulse();
        return;
      }
      toggle = !toggle;
      this._notifySpeaking(true, activeText, toggle);
    }, 340);
  }

  _stopPulse() {
    if (this.pulseTimer) {
      clearInterval(this.pulseTimer);
      this.pulseTimer = null;
    }
  }

  getUSVoices() {
    return this.usVoices;
  }

  setVoiceByName(name) {
    if (!name) return;
    this.selectedVoiceName = name;
  }

  setProsody({ rate, pitch, useNativeWordAudio, aiTtsConfig } = {}) {
    if (typeof rate === 'number' && !Number.isNaN(rate)) this.rate = Math.min(1.2, Math.max(0.65, rate));
    if (typeof pitch === 'number' && !Number.isNaN(pitch)) this.pitch = Math.min(1.2, Math.max(0.8, pitch));
    if (typeof useNativeWordAudio === 'boolean') this.useNativeWordAudio = useNativeWordAudio;
    if (aiTtsConfig) this.aiTtsConfig = { ...this.aiTtsConfig, ...aiTtsConfig };
  }

  getActiveVoice() {
    if (!this.usVoices.length) this._loadVoices();
    const match = this.usVoices.find((v) => v.name === this.selectedVoiceName);
    return match || this.usVoices[0] || null;
  }

  getActiveVoiceQuality() {
    if (this.aiTtsConfig?.provider === 'openai' && this.aiTtsConfig?.apiKey) {
      return { tier: 'neural', label: `★ Studio AI Voice (OpenAI ${this.aiTtsConfig.voice || 'nova'})` };
    }
    return classifyVoiceQuality(this.getActiveVoice());
  }

  stopSpeaking() {
    this.speakSessionId += 1;
    this._stopPulse();
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (_) {}
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.isSpeaking) {
      this._notifySpeaking(false, '', false);
    }
  }

  // Fetch genuine human American English studio recording for single vocabulary words
  async _fetchNativeUSWordAudio(word) {
    const clean = String(word || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z'-]/g, '');
    if (!clean || /\s/.test(clean) || clean.length < 2) return null;

    if (this.dictAudioCache.has(clean)) {
      return this.dictAudioCache.get(clean);
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 1600);
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`, {
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) {
        this.dictAudioCache.set(clean, null);
        return null;
      }
      const data = await res.json();
      const phonetics = (data || []).flatMap((entry) => entry.phonetics || []);
      const usAudio =
        phonetics.find((p) => p.audio && /[-_]us\.mp3/i.test(p.audio))?.audio ||
        phonetics.find((p) => p.audio && /\.mp3/i.test(p.audio))?.audio ||
        null;

      const normalized = usAudio ? (usAudio.startsWith('//') ? `https:${usAudio}` : usAudio) : null;
      this.dictAudioCache.set(clean, normalized);
      return normalized;
    } catch (_) {
      return null;
    }
  }

  // Optional OpenAI Studio Neural TTS (client-side user key only)
  async _fetchOpenAITTS(text, speed = 1.0) {
    const key = (this.aiTtsConfig?.apiKey || '').trim();
    if (this.aiTtsConfig?.provider !== 'openai' || !key) return null;

    const voice = this.aiTtsConfig.voice || 'nova';
    const cacheKey = `${voice}|${speed}|${text}`;
    if (this.aiAudioCache.has(cacheKey)) return this.aiAudioCache.get(cacheKey);

    try {
      const res = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'tts-1',
          voice,
          input: text,
          speed: Math.min(1.25, Math.max(0.65, speed)),
        }),
      });
      if (!res.ok) return null;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      this.aiAudioCache.set(cacheKey, url);
      return url;
    } catch (_) {
      return null;
    }
  }

  _playAudioUrl(url, { playbackRate = 1.0, activeText = '', sessionId, onStart, onEnd } = {}) {
    return new Promise((resolve) => {
      if (sessionId !== this.speakSessionId) return resolve(false);
      const audio = new Audio(url);
      audio.playbackRate = playbackRate;
      if ('preservesPitch' in audio) audio.preservesPitch = true;
      this.currentAudio = audio;

      audio.onplay = () => {
        if (sessionId !== this.speakSessionId) return;
        this._startPulse(activeText);
        if (onStart) onStart();
      };
      audio.onended = () => {
        this._stopPulse();
        this.currentAudio = null;
        if (sessionId === this.speakSessionId) {
          this._notifySpeaking(false, '', false);
          if (onEnd) onEnd();
        }
        resolve(true);
      };
      audio.onerror = () => {
        this._stopPulse();
        this.currentAudio = null;
        resolve(false);
      };

      audio.play().catch(() => {
        this._stopPulse();
        this.currentAudio = null;
        resolve(false);
      });
    });
  }

  async speak(text, { rate = null, pitch = null, conversational = true, voiceOffset = 0, onStart, onEnd, onError } = {}) {
    const rawText = String(text || '').trim();
    if (!rawText) return;

    this.stopSpeaking();
    const sessionId = this.speakSessionId;
    const effectiveRate = typeof rate === 'number' ? rate : this.rate;
    const effectivePitch = typeof pitch === 'number' ? pitch : this.pitch;
    const spokenText = conversational && effectiveRate >= 0.82 ? humanizeAmericanText(rawText) : rawText;

    // Tier 1: Optional Studio AI Neural TTS (OpenAI)
    if (this.aiTtsConfig?.provider === 'openai' && this.aiTtsConfig?.apiKey && !voiceOffset) {
      const aiUrl = await this._fetchOpenAITTS(spokenText, effectiveRate);
      if (aiUrl && sessionId === this.speakSessionId) {
        const played = await this._playAudioUrl(aiUrl, {
          playbackRate: 1.0,
          activeText: rawText,
          sessionId,
          onStart,
          onEnd,
        });
        if (played) return;
      }
    }

    // Tier 2: Genuine Native US Human Audio for single vocabulary words
    const isSingleWord = /^[a-zA-Z'-]+$/.test(rawText);
    if (this.useNativeWordAudio && isSingleWord && !voiceOffset) {
      const nativeUrl = await this._fetchNativeUSWordAudio(rawText);
      if (nativeUrl && sessionId === this.speakSessionId) {
        const played = await this._playAudioUrl(nativeUrl, {
          playbackRate: effectiveRate < 0.8 ? 0.76 : 1.0,
          activeText: rawText,
          sessionId,
          onStart,
          onEnd,
        });
        if (played) return;
      }
    }

    // Tier 3: Enhanced Neural/HD Browser Speech with clause breath pauses
    if (!('speechSynthesis' in window)) {
      if (onError) onError('Trình duyệt không hỗ trợ đọc giọng nói.');
      return;
    }

    if (sessionId !== this.speakSessionId) return;

    const clauses = splitIntoClauses(spokenText);
    const allUS = this.getUSVoices();
    const voice =
      voiceOffset > 0 && allUS.length > 1
        ? allUS[voiceOffset % allUS.length]
        : this.getActiveVoice();
    let started = false;

    const speakClause = (index) => {
      if (sessionId !== this.speakSessionId) return;
      if (index >= clauses.length) {
        this._stopPulse();
        this._notifySpeaking(false, '', false);
        if (onEnd) onEnd();
        return;
      }

      const clause = clauses[index];
      const utter = new SpeechSynthesisUtterance(clause);
      utter.lang = 'en-US';
      utter.rate = effectiveRate;
      // Subtle expressive pitch lift on questions
      const isQuestion = clause.endsWith('?');
      utter.pitch = Math.min(1.2, Math.max(0.82, effectivePitch + (isQuestion ? 0.04 : 0)));
      if (voice) utter.voice = voice;

      utter.onstart = () => {
        if (sessionId !== this.speakSessionId) return;
        if (!started) {
          started = true;
          this._startPulse(rawText);
          if (onStart) onStart();
        }
      };

      utter.onboundary = () => {
        if (sessionId !== this.speakSessionId) return;
        this._notifySpeaking(true, rawText, true);
      };

      utter.onend = () => {
        if (sessionId !== this.speakSessionId) return;
        if (index + 1 < clauses.length) {
          // Natural 160ms human breath pause between sentences
          setTimeout(() => speakClause(index + 1), 160);
        } else {
          this._stopPulse();
          this._notifySpeaking(false, '', false);
          if (onEnd) onEnd();
        }
      };

      utter.onerror = (e) => {
        if (sessionId !== this.speakSessionId) return;
        this._stopPulse();
        this._notifySpeaking(false, '', false);
        if (onError) onError(e);
      };

      window.speechSynthesis.resume();
      window.speechSynthesis.speak(utter);
    };

    speakClause(0);
  }

  speakSlow(text, callbacks = {}) {
    this.speak(text, { rate: 0.72, pitch: 1.0, conversational: false, ...callbacks });
  }

  supportsRecognition() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  _isIOSDevice() {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  startListening({ canvas = null, fastMode = false, onInterim, onResult, onError, onEnd } = {}) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (onError) {
        onError('Trình duyệt này chưa hỗ trợ nhận diện giọng nói trực tiếp. Anh hãy mở bằng Chrome, Edge hoặc Safari nhé — hoặc dùng ô gõ câu bên dưới để chấm điểm!');
      }
      return false;
    }

    this.stopSpeaking();
    this._abortActiveRecognitionOnly();

    // Tái sử dụng cùng 1 phiên SpeechRecognition xuyên suốt buổi để tránh khởi tạo lại & giảm hỏi quyền lặp lại trên Safari
    if (!this._sharedRec) {
      this._sharedRec = new SpeechRec();
      this._sharedRec.lang = 'en-US';
      this._sharedRec.continuous = false;
      this._sharedRec.interimResults = true;
      this._sharedRec.maxAlternatives = 3;
    }
    const rec = this._sharedRec;

    let finalAlternatives = [];
    let latestInterim = '';
    let speechStartTs = performance.now();
    let delivered = false;
    let flushTimer = null;

    const deliverOnce = (recordingUrl = null) => {
      if (delivered) return;
      delivered = true;
      if (flushTimer) {
        clearTimeout(flushTimer);
        flushTimer = null;
      }
      this.isListening = false;
      const durationMs = speechStartTs ? Math.max(300, Math.round(performance.now() - speechStartTs)) : 0;

      if (finalAlternatives.length) {
        onResult?.({
          transcript: finalAlternatives[0].transcript,
          alternatives: finalAlternatives,
          recordingUrl,
          durationMs,
        });
      } else if (latestInterim) {
        onResult?.({
          transcript: latestInterim,
          alternatives: [{ transcript: latestInterim, confidence: 0.8 }],
          recordingUrl,
          durationMs,
        });
      }
      onEnd?.();
    };

    rec.onstart = () => {
      this.isListening = true;
      speechStartTs = performance.now();
    };

    rec.onresult = (event) => {
      if (!speechStartTs) speechStartTs = performance.now();
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          finalAlternatives = [];
          for (let j = 0; j < res.length; j++) {
            const tr = (res[j].transcript || '').trim();
            if (tr) {
              finalAlternatives.push({
                transcript: tr,
                confidence: res[j].confidence || 0.88,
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

      // Phản hồi ngay lập tức khi có kết quả cuối cùng — không phải chờ onend + MediaRecorder chậm 1-2 giây!
      if (finalAlternatives.length && !delivered) {
        this._stopMicCapture().then((recordingUrl) => {
          deliverOnce(recordingUrl);
        });
        try {
          rec.stop();
        } catch (_) {}
      }
    };

    rec.onerror = (event) => {
      const code = event.error;
      if (code === 'aborted') return;
      this.isListening = false;
      this._stopMicCapture();
      let msg = 'Không nghe rõ giọng nói. Anh thử nói gần micro hơn một chút nhé.';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        msg = 'Trình duyệt chưa được cấp quyền Micro. Anh hãy nhấn biểu tượng ổ khóa / AA trên thanh địa chỉ và chọn "Cho phép Micro".';
      } else if (code === 'no-speech') {
        msg = 'Chưa nghe thấy giọng nói. Anh chạm nút Micro và nói luôn nhé!';
      } else if (code === 'network') {
        msg = 'Nhận diện giọng nói cần kết nối mạng ổn định trên Chrome/Safari.';
      }
      onError?.(msg);
      if (!delivered) {
        delivered = true;
        onEnd?.();
      }
    };

    rec.onend = () => {
      if (delivered) return;
      this.isListening = false;
      this._stopMicCapture().then((recordingUrl) => {
        deliverOnce(recordingUrl);
      });
    };

    this.recognition = rec;
    this._activeFlushStop = () => {
      if (delivered) return;
      try {
        rec.stop();
      } catch (_) {}
      // Nếu trình duyệt trì hoãn onend sau khi bấm dừng, tự chốt ngay interim sau 320ms
      if (latestInterim && !flushTimer) {
        flushTimer = setTimeout(() => {
          if (!delivered) {
            this._stopMicCapture().then((recordingUrl) => deliverOnce(recordingUrl));
          }
        }, 320);
      }
    };

    // Khởi động SpeechRecognition ĐỒNG BỘ ngay trong thao tác chạm (0ms delay, không bị iOS chặn user gesture!)
    try {
      this.isListening = true;
      rec.start();
    } catch (_) {
      this.isListening = false;
      this._stopMicCapture();
      onError?.('Không thể khởi động Micro. Anh thử chạm lại nhé.');
      return false;
    }

    // Trên iOS/iPadOS Safari: KHÔNG gọi getUserMedia song song với webkitSpeechRecognition
    // vì iOS sẽ hỏi lại quyền Micro mỗi lượt & tranh chấp audio session gây lag!
    // Trên Desktop/Android: chỉ xin 1 lần duy nhất và GIỮ SẴN stream ấm cho các lượt sau!
    if (!fastMode && !this._isIOSDevice()) {
      this._startMicCapture(canvas);
    }

    return true;
  }

  _abortActiveRecognitionOnly() {
    this._activeFlushStop = null;
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (_) {}
      this.recognition = null;
    }
    this.isListening = false;
  }

  stopListening() {
    if (typeof this._activeFlushStop === 'function') {
      const fn = this._activeFlushStop;
      this._activeFlushStop = null;
      fn();
      return;
    }
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (_) {}
      this.recognition = null;
    }
    this.isListening = false;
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
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return null;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.micStream = stream;
      if (!this._boundPageHideRelease) {
        this._boundPageHideRelease = true;
        window.addEventListener('pagehide', () => this.releaseMicStream(), { once: true });
      }
      return stream;
    } catch (_) {
      return null;
    }
  }

  releaseMicStream() {
    if (this.micStream) {
      try {
        this.micStream.getTracks().forEach((t) => t.stop());
      } catch (_) {}
      this.micStream = null;
    }
  }

  async _startMicCapture(canvas) {
    try {
      const stream = await this._ensureWarmMicStream();
      if (!stream || !this.isListening) return;

      this.recordedChunks = [];
      if (typeof MediaRecorder !== 'undefined') {
        try {
          this.mediaRecorder = new MediaRecorder(stream);
          this.mediaRecorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) this.recordedChunks.push(e.data);
          };
          this.mediaRecorder.start();
        } catch (_) {
          this.mediaRecorder = null;
        }
      }

      if (canvas) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          if (!this.audioCtx || this.audioCtx.state === 'closed') {
            this.audioCtx = new AudioCtx();
          } else if (this.audioCtx.state === 'suspended') {
            this.audioCtx.resume().catch(() => {});
          }
          const source = this.audioCtx.createMediaStreamSource(stream);
          this.analyser = this.audioCtx.createAnalyser();
          this.analyser.fftSize = 128;
          source.connect(this.analyser);
          this._drawWaveform(canvas);
        }
      }
    } catch (_) {}
  }

  _drawWaveform(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx || !this.analyser) return;
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!this.analyser || !this.isListening) return;
      this.waveAnimId = requestAnimationFrame(draw);
      this.analyser.getByteFrequencyData(dataArray);

      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth || 280;
      const h = canvas.clientHeight || 48;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const barCount = 32;
      const gap = 4;
      const barWidth = Math.max(3, (w - gap * (barCount - 1)) / barCount);

      for (let i = 0; i < barCount; i++) {
        const val = dataArray[Math.floor((i * bufferLength) / barCount)] || 0;
        const barH = Math.max(4, (val / 255) * (h - 6));
        const x = i * (barWidth + gap);
        const y = (h - barH) / 2;

        ctx.fillStyle = val > 120 ? '#E8542B' : '#10325E';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, 3);
        ctx.fill();
      }
    };

    draw();
  }

  _stopMicCapture() {
    return new Promise((resolve) => {
      if (this.waveAnimId) {
        cancelAnimationFrame(this.waveAnimId);
        this.waveAnimId = null;
      }
      this.analyser = null;

      // KHÔNG stop() track của micStream — giữ ấm quyền Micro cho lần bấm tiếp theo (không hỏi xin phép lại!)
      const muteTracks = () => {
        if (this.micStream) {
          this.micStream.getAudioTracks().forEach((t) => {
            t.enabled = false;
          });
        }
      };

      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        const mr = this.mediaRecorder;
        this.mediaRecorder = null;
        let done = false;
        const finish = (url) => {
          if (done) return;
          done = true;
          muteTracks();
          resolve(url);
        };
        const safetyTimer = setTimeout(() => finish(null), 220);
        mr.onstop = () => {
          clearTimeout(safetyTimer);
          if (this.recordedChunks.length) {
            if (this.lastRecordingUrl) URL.revokeObjectURL(this.lastRecordingUrl);
            const blob = new Blob(this.recordedChunks, { type: mr.mimeType || 'audio/webm' });
            this.lastRecordingBlob = blob;
            this.lastRecordingUrl = URL.createObjectURL(blob);
            finish(this.lastRecordingUrl);
          } else {
            this.lastRecordingBlob = null;
            finish(null);
          }
        };
        try {
          mr.stop();
        } catch (_) {
          clearTimeout(safetyTimer);
          finish(null);
        }
      } else {
        muteTracks();
        resolve(null);
      }
    });
  }

  getLastRecordingBlob() {
    return this.lastRecordingBlob || null;
  }

  async getLastRecordingBase64() {
    const blob = this.lastRecordingBlob;
    if (!blob || blob.size === 0 || blob.size > 6 * 1024 * 1024) return null;
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = String(reader.result || '');
        const idx = res.indexOf(',');
        if (idx === -1) return resolve(null);
        const rawMime = (blob.type || 'audio/webm').split(';')[0];
        resolve({ base64: res.slice(idx + 1), mimeType: rawMime });
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  }

  playUserRecording(url, { onEnd } = {}) {
    const src = url || this.lastRecordingUrl;
    if (!src) {
      if (onEnd) onEnd();
      return null;
    }
    const audio = new Audio(src);
    audio.onended = () => {
      if (onEnd) onEnd();
    };
    audio.onerror = () => {
      if (onEnd) onEnd();
    };
    audio.play().catch(() => {
      if (onEnd) onEnd();
    });
    return audio;
  }

  // Side-by-side A/B playback: plays American Native model first, pauses 320ms, then replays user's recording
  playABCompare(targetText, recordingUrl, { onPhase } = {}) {
    const src = recordingUrl || this.lastRecordingUrl;
    if (onPhase) onPhase('native');
    this.speak(targetText, {
      rate: 0.94,
      onEnd: () => {
        if (!src) {
          if (onPhase) onPhase('done');
          return;
        }
        setTimeout(() => {
          if (onPhase) onPhase('user');
          this.playUserRecording(src, {
            onEnd: () => {
              if (onPhase) onPhase('done');
            },
          });
        }, 320);
      },
    });
  }
}

export const speechEngine = new SpeechEngine();

