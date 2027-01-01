// RuSpeak Daily — Russian Speech Engine (ru-RU)
// Built-in Studio Neural Voice Pack (Dmitry Male & Svetlana Female) with 0ms HTMLAudioElement playback
// (plays loud even when iPhone Silent switch is ON) + A/B Compare + MediaRecorder PCM capture for Acoustic DSP!

export const RU_VOICE_PRESETS = {
  'deep-dmitry': {
    id: 'deep-dmitry',
    label: 'Nam trầm · Dmitry',
    short: '🎙 Nam trầm',
    desc: 'Giọng nam Moskva trầm ấm, đĩnh đạc chuẩn phát thanh viên (Dmitry Studio).',
    rate: 0.94,
    pitch: 0.92,
  },
  'warm-svetlana': {
    id: 'warm-svetlana',
    label: 'Nữ ấm · Cô Katya',
    short: '🎧 Nữ ấm',
    desc: 'Giọng nữ Nga ấm áp, rõ trọng âm và dễ nghe nhất (Svetlana Studio).',
    rate: 0.92,
    pitch: 0.96,
  },
  'clear-slow': {
    id: 'clear-slow',
    label: 'Chậm rõ trọng âm',
    short: '🐢 Chậm rõ',
    desc: 'Tốc độ chậm 0.8x giúp nghe rõ âm rung Р, dấu mềm Ь và biến đổi 6 Cách.',
    rate: 0.8,
    pitch: 0.95,
  },
  'native-fast': {
    id: 'native-fast',
    label: 'Bản xứ Moskva',
    short: '💬 Bản xứ',
    desc: 'Nhịp giao tiếp tự nhiên của người Nga bản xứ tại Moskva.',
    rate: 1.04,
    pitch: 0.96,
  },
};

function fnv1aHex(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function normalizeRuText(text) {
  return String(text || '')
    .replace(/[\u0301]/g, '') // strip stress accent marks before hashing/speaking
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

class RussianSpeechEngine {
  constructor() {
    this.voices = [];
    this.voicePreset = 'warm-svetlana';
    this.speechRate = 0.92;
    this.isSpeaking = false;
    this.isListening = false;
    this._sharedAudioEl = null;
    this.currentAudioEl = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.lastRecordingUrl = null;
    this.lastRecordingBlob = null;
    this.micStream = null;
    this._sharedRec = null;
    this._listenSessionId = 0;
    this._studioPackManifest = undefined;
    this._studioPackManifestPromise = null;
    this.listeners = new Set();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this._loadVoices();
      window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
    }
    if (typeof fetch === 'function') {
      this._loadStudioPackManifestRu();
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
      } catch {}
    }
  }

  _loadVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const all = window.speechSynthesis.getVoices() || [];
    this.voices = all.filter((v) => /^ru/i.test(v.lang));
  }

  setPreset(presetId) {
    const p = RU_VOICE_PRESETS[presetId] || RU_VOICE_PRESETS['warm-svetlana'];
    this.voicePreset = p.id;
    this.speechRate = p.rate;
    this.emit();
  }

  getBestVoiceLabel() {
    const p = RU_VOICE_PRESETS[this.voicePreset] || RU_VOICE_PRESETS['warm-svetlana'];
    return `${p.label} (Studio)`;
  }

  async _loadStudioPackManifestRu() {
    if (this._studioPackManifest !== undefined) return this._studioPackManifest;
    if (this._studioPackManifestPromise) return this._studioPackManifestPromise;
    this._studioPackManifestPromise = fetch('./assets/audio/manifest.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.ru) {
          this._studioPackManifest = null;
          return null;
        }
        this._studioPackManifest = {
          version: Number(data.version) || 4,
          male: new Set(data.ru.male || []),
          female: new Set(data.ru.female || []),
        };
        return this._studioPackManifest;
      })
      .catch(() => {
        this._studioPackManifest = null;
        return null;
      });
    return this._studioPackManifestPromise;
  }

  _getSharedAudioEl() {
    if (typeof Audio === 'undefined') return null;
    if (!this._sharedAudioEl) {
      const a = new Audio();
      a.setAttribute('playsinline', '');
      a.preload = 'auto';
      this._sharedAudioEl = a;
    }
    return this._sharedAudioEl;
  }

  _playUrlOnSharedAudio(url, playbackRate = 1.0) {
    return new Promise((resolve) => {
      if (!url) return resolve(false);
      const audio = this._getSharedAudioEl() || new Audio();
      try { audio.pause(); } catch {}
      audio.onended = null;
      audio.onerror = null;
      audio.src = url;
      audio.playbackRate = playbackRate;
      if ('preservesPitch' in audio) audio.preservesPitch = true;
      this.currentAudioEl = audio;
      this.isSpeaking = true;
      this.emit();

      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        if (this.currentAudioEl === audio) this.currentAudioEl = null;
        this.isSpeaking = false;
        this.emit();
        resolve(ok);
      };
      audio.onended = () => done(true);
      audio.onerror = () => done(false);
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => done(false));
      }
    });
  }

  _getBuiltInStudioAudioUrlRuSync(rawText, voiceGender = null) {
    const manifest = this._studioPackManifest;
    if (!manifest) return null;
    const norm = normalizeRuText(rawText);
    if (!norm) return null;
    const hash = fnv1aHex(norm);
    const preferMale = voiceGender === 'male' ? true : voiceGender === 'female' ? false : this.voicePreset === 'deep-dmitry';
    const gender = preferMale
      ? (manifest.male.has(hash) ? 'male' : manifest.female.has(hash) ? 'female' : null)
      : (manifest.female.has(hash) ? 'female' : manifest.male.has(hash) ? 'male' : null);
    if (!gender) return null;
    return `./assets/audio/ru/${gender}/${hash}.mp3?v=${manifest.version || 4}`;
  }

  async preloadAudio(texts = [], voiceGender = null) {
    if (typeof fetch !== 'function' || !Array.isArray(texts) || !texts.length) return;
    if (!this._preloadedUrls) this._preloadedUrls = new Set();
    try {
      await this._loadStudioPackManifestRu();
    } catch {
      return;
    }
    for (const raw of texts.slice(0, 4)) {
      const url = this._getBuiltInStudioAudioUrlRuSync(raw, voiceGender);
      if (!url || this._preloadedUrls.has(url)) continue;
      if (this._preloadedUrls.size > 60) this._preloadedUrls.clear();
      this._preloadedUrls.add(url);
      try {
        fetch(url, { cache: 'force-cache' }).catch(() => {});
      } catch {}
    }
  }

  _primeSharedAudioForIOSRu() {
    const a = this._getSharedAudioEl();
    if (!a || this._sharedAudioPrimedRu) return;
    try {
      a.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = a.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          this._sharedAudioPrimedRu = true;
          try { a.pause(); } catch {}
        }).catch(() => {});
      }
    } catch {}
  }

  stopSpeaking() {
    if (this.currentAudioEl) {
      try {
        this.currentAudioEl.onended = null;
        this.currentAudioEl.onerror = null;
        this.currentAudioEl.pause();
      } catch {}
      this.currentAudioEl = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {}
    }
    this.isSpeaking = false;
    this.emit();
  }

  async speak(text, options = {}) {
    const clean = String(text || '').replace(/[\u0301]/g, '').trim();
    if (!clean) return false;
    this._primeSharedAudioForIOSRu();
    this.stopSpeaking();

    const rate = typeof options.rate === 'number' ? options.rate : this.speechRate;
    const clampedRate = Math.max(0.72, Math.min(1.25, rate || 1.0));
    const voiceGender = options.voiceGender || null;

    // 1. Synchronous Built-in Studio Neural MP3 playback (0ms, bypasses iPhone Silent switch!)
    const syncUrl = this._getBuiltInStudioAudioUrlRuSync(clean, voiceGender);
    if (syncUrl) {
      const ok = await this._playUrlOnSharedAudio(syncUrl, clampedRate);
      if (ok) {
        if (typeof options.onEnd === 'function') options.onEnd();
        return true;
      }
    }

    // 2. Device SpeechSynthesis ru-RU fallback
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve(false);
        return;
      }
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'ru-RU';
      utter.rate = clampedRate;
      const preferMale = voiceGender === 'male' ? true : voiceGender === 'female' ? false : this.voicePreset === 'deep-dmitry';
      if (voiceGender === 'male') utter.pitch = 0.88;
      else if (voiceGender === 'female') utter.pitch = 1.0;
      if (this.voices.length) {
        const picked =
          this.voices.find((v) =>
            preferMale ? /yuri|dmitry|pavel|male/i.test(v.name) : /milena|svetlana|katya|female|irina/i.test(v.name)
          ) || this.voices[0];
        if (picked) utter.voice = picked;
      }
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(watchdog);
        this.isSpeaking = false;
        this.emit();
        if (ok && typeof options.onEnd === 'function') options.onEnd();
        resolve(ok);
      };
      const watchdog = setTimeout(() => done(true), Math.max(10000, clean.length * 145));
      this.isSpeaking = true;
      this.emit();
      utter.onend = () => done(true);
      utter.onerror = () => done(false);
      try {
        window.speechSynthesis.speak(utter);
      } catch {
        done(false);
      }
    });
  }

  async playRecordingUrl(recordingUrl) {
    if (!recordingUrl) return false;
    this.stopSpeaking();
    return this._playUrlOnSharedAudio(recordingUrl, 1.0);
  }

  async playABCompare(text, recordingUrl, { rate = null, onStage } = {}) {
    const clean = String(text || '').trim();
    if (!clean) return false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const notify = (st) => {
      if (typeof onStage === 'function') {
        try { onStage(st); } catch {}
      }
    };
    this._abToken = (this._abToken || 0) + 1;
    const token = this._abToken;

    notify('model-1');
    await this.speak(clean, rate != null ? { rate } : {});
    if (token !== this._abToken) return false;

    if (recordingUrl) {
      await wait(350);
      if (token !== this._abToken) return false;
      notify('user');
      await this.playRecordingUrl(recordingUrl);
      if (token !== this._abToken) return false;

      await wait(350);
      if (token !== this._abToken) return false;
      notify('model-2');
      await this.speak(clean, rate != null ? { rate } : {});
    }
    if (token === this._abToken) notify('done');
    return true;
  }

  async _startMicRecorder() {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) return;
    try {
      if (!this.micStream) {
        this.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } else {
        this.micStream.getAudioTracks().forEach((t) => { t.enabled = true; });
      }
      if (typeof MediaRecorder !== 'undefined') {
        this.recordedChunks = [];
        const mr = new MediaRecorder(this.micStream);
        mr.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.recordedChunks.push(e.data);
        };
        mr.start();
        this.mediaRecorder = mr;
      }
    } catch {
      this.mediaRecorder = null;
    }
  }

  _stopMicRecorder() {
    return new Promise((resolve) => {
      const muteTracks = () => {
        if (this.micStream) {
          this.micStream.getAudioTracks().forEach((t) => { t.enabled = false; });
        }
      };
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        const mr = this.mediaRecorder;
        this.mediaRecorder = null;
        const timer = setTimeout(() => { muteTracks(); resolve(null); }, 200);
        mr.onstop = () => {
          clearTimeout(timer);
          if (this.recordedChunks.length) {
            if (this.lastRecordingUrl) {
              try { URL.revokeObjectURL(this.lastRecordingUrl); } catch {}
            }
            const blob = new Blob(this.recordedChunks, { type: mr.mimeType || 'audio/webm' });
            this.lastRecordingBlob = blob;
            this.lastRecordingUrl = URL.createObjectURL(blob);
            muteTracks();
            resolve(this.lastRecordingUrl);
          } else {
            muteTracks();
            resolve(null);
          }
        };
        try { mr.stop(); } catch { clearTimeout(timer); muteTracks(); resolve(null); }
      } else {
        muteTracks();
        resolve(null);
      }
    });
  }

  getMicStopMode() {
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('uspeak_mic_stop_mode_v1') : null;
      return saved === 'manual' ? 'manual' : 'smart';
    } catch {
      return 'smart';
    }
  }

  setMicStopMode(mode) {
    const next = mode === 'manual' ? 'manual' : 'smart';
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem('uspeak_mic_stop_mode_v1', next);
    } catch {}
    return next;
  }

  toggleMicStopMode() {
    return this.setMicStopMode(this.getMicStopMode() === 'manual' ? 'smart' : 'manual');
  }

  startListening({ fastMode = false, silenceMs = 2800, manualOnly = false, onInterim, onResult, onEnd, onError } = {}) {
    const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) {
      if (onError) onError('not-supported');
      return false;
    }
    this._primeSharedAudioForIOSRu();
    this.stopSpeaking();
    this.stopListening({ abort: true });

    const sessionId = ++this._listenSessionId;
    const isManualMode = Boolean(manualOnly) || silenceMs === 0 || this.getMicStopMode() === 'manual';
    const baseSilenceMs = isManualMode ? 0 : Math.max(2800, Number(silenceMs) || 2800);
    const shortGraceMs = isManualMode ? 0 : 3800;

    if (!this._sharedRec) {
      this._sharedRec = new SR();
    }
    const rec = this._sharedRec;
    rec.lang = 'ru-RU';
    rec.interimResults = true;
    rec.continuous = true;

    const startedAt = Date.now();
    let committedPrefix = '';
    let latestText = '';
    let lastSpeechTs = 0;
    let resumeCount = 0;
    let stopRequested = false;
    let delivered = false;
    let silenceTimer = null;
    let flushTimer = null;
    let resumeTimer = null;

    const clearTimers = () => {
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    };

    const joinRu = (a, b) => {
      const l = String(a || '').trim();
      const r = String(b || '').trim();
      if (!l) return r;
      if (!r) return l;
      if (r.toLowerCase().startsWith(l.toLowerCase())) return r;
      return `${l} ${r}`.replace(/\s+/g, ' ').trim();
    };

    const getBest = () => joinRu(committedPrefix, latestText);

    const scheduleSilence = (txt) => {
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (isManualMode || baseSilenceMs <= 0 || stopRequested || delivered) return;
      const wc = String(txt || '').trim().split(/\s+/).filter(Boolean).length;
      const waitMs = wc <= 2 ? Math.max(baseSilenceMs, shortGraceMs) : baseSilenceMs;
      silenceTimer = setTimeout(() => {
        if (!delivered && sessionId === this._listenSessionId && getBest()) {
          this._activeFlushStop?.();
        }
      }, waitMs);
    };

    const deliver = async () => {
      if (delivered || sessionId !== this._listenSessionId) return;
      delivered = true;
      clearTimers();
      this._activeFlushStop = null;
      this.isListening = false;
      this.emit();
      const recordingUrl = fastMode ? null : await this._stopMicRecorder();
      const payload = { transcript: getBest().trim(), recordingUrl };
      if (onResult) onResult(payload);
      if (onEnd) onEnd(payload);
    };

    this._activeFlushStop = () => {
      if (delivered || sessionId !== this._listenSessionId) return;
      stopRequested = true;
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; deliver(); return; }
      try { rec.stop(); } catch { deliver(); return; }
      if (!flushTimer) {
        flushTimer = setTimeout(() => {
          flushTimer = null;
          deliver();
        }, getBest() ? 180 : 500);
      }
    };

    rec.onresult = (ev) => {
      if (sessionId !== this._listenSessionId) return;
      let txt = '';
      for (let i = 0; i < ev.results.length; i++) {
        const seg = ev.results[i][0]?.transcript || '';
        if (seg) txt += `${txt && !txt.endsWith(' ') && !seg.startsWith(' ') ? ' ' : ''}${seg}`;
      }
      latestText = txt.trim();
      const combined = getBest();
      if (combined) {
        lastSpeechTs = Date.now();
        if (onInterim) onInterim(combined);
        scheduleSilence(combined);
      }
    };
    rec.onerror = (ev) => {
      if (sessionId !== this._listenSessionId) return;
      if (ev?.error === 'no-speech' && !stopRequested && !delivered && (isManualMode || (getBest() && resumeCount < 3))) return;
      deliver();
    };
    rec.onend = () => {
      if (sessionId !== this._listenSessionId || delivered) return;
      if (latestText) {
        committedPrefix = joinRu(committedPrefix, latestText);
        latestText = '';
      }
      const now = Date.now();
      const elapsed = now - startedAt;
      const sinceLast = lastSpeechTs ? now - lastSpeechTs : elapsed;
      const wc = committedPrefix.split(/\s+/).filter(Boolean).length;
      const grace = isManualMode ? 120000 : wc <= 2 ? Math.max(baseSilenceMs, shortGraceMs) : baseSilenceMs;
      const canResume =
        !stopRequested &&
        resumeCount < (isManualMode ? 10 : 4) &&
        elapsed < 120000 &&
        (isManualMode || (committedPrefix ? sinceLast < grace - 250 : elapsed < 6500));
      if (canResume) {
        resumeCount += 1;
        resumeTimer = setTimeout(() => {
          resumeTimer = null;
          if (stopRequested || delivered || sessionId !== this._listenSessionId) return;
          try {
            rec.start();
            if (committedPrefix) scheduleSilence(committedPrefix);
          } catch {
            deliver();
          }
        }, 80);
        return;
      }
      deliver();
    };

    try {
      this.isListening = true;
      this.emit();
      rec.start();
      if (!fastMode) this._startMicRecorder();
      return true;
    } catch {
      clearTimers();
      this._activeFlushStop = null;
      this.isListening = false;
      this.emit();
      if (onError) onError('start-failed');
      return false;
    }
  }

  stopListening({ abort = false } = {}) {
    if (!abort && typeof this._activeFlushStop === 'function') {
      this._activeFlushStop();
      return;
    }
    this._listenSessionId += 1;
    this._activeFlushStop = null;
    if (this._sharedRec) {
      try {
        if (abort) this._sharedRec.abort();
        else this._sharedRec.stop();
      } catch {}
    }
    this._stopMicRecorder();
    this.isListening = false;
    this.emit();
  }
}

export const ruSpeechEngine = new RussianSpeechEngine();
