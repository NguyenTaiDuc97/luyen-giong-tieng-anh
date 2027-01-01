// HuaSpeak Daily — Động cơ Giọng đọc & Nhận diện Tiếng Trung Phổ Thông (zh-CN)
// Ưu tiên giọng Neural / HD tiếng Trung chuẩn Bắc Kinh + tùy chọn Gemini 2.5 / OpenAI TTS siêu tự nhiên
import { playMicStartChime, playMicDoneChime, playMicCancelTone } from '../../engine/sfx.js';

const SpeechRecognitionAPI =
  typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition || null : null;

const ROBOTIC_BLOCKLIST = ['espeak', 'festival', 'flite', 'mbrola', 'pico', 'kal', 'cmu'];

export function splitMandarinClauses(text) {
  const clean = String(text || '').trim();
  if (!clean) return [];
  // Giữ câu ngắn/trung bình (<= 120 ký tự) đọc liền mạch 1 hơi cho tự nhiên, không bị khựng giữa các câu trên iOS
  if (clean.length <= 120) return [clean];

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

export const ZH_VOICE_PRESETS = {
  'warm-lin': {
    id: 'warm-lin',
    label: 'Trầm ấm · Cô Linh',
    short: '🎙 Trầm ấm',
    desc: 'Giọng Phổ thông Bắc Kinh trầm ấm, tự nhiên, dễ nghe nhất (Khuyên dùng).',
    rate: 0.91,
    pitch: 0.93,
    geminiVoice: 'Sulafat',
    openaiVoice: 'sage',
  },
  'gentle-story': {
    id: 'gentle-story',
    label: 'Dịu dàng · Êm tai',
    short: '🎧 Dịu dàng',
    desc: 'Nhịp dịu nhẹ, trầm êm — hợp luyện nghe lâu không mệt tai.',
    rate: 0.88,
    pitch: 0.90,
    geminiVoice: 'Aoede',
    openaiVoice: 'shimmer',
  },
  'native-chat': {
    id: 'native-chat',
    label: 'Bản xứ tự nhiên',
    short: '💬 Bản xứ',
    desc: 'Tốc độ giao tiếp đời thường của người Trung Quốc bản xứ.',
    rate: 0.97,
    pitch: 0.95,
    geminiVoice: 'Kore',
    openaiVoice: 'nova',
  },
  'deep-male-zh': {
    id: 'deep-male-zh',
    label: 'Nam trầm ấm · Vân Hy',
    short: '🎙 Nam trầm',
    desc: 'Giọng nam Phổ thông trầm ấm, chững chạc chuẩn phát thanh viên (Yunxi Studio).',
    rate: 0.92,
    pitch: 0.88,
    geminiVoice: 'Charon',
    openaiVoice: 'onyx',
  },
  'clear-slow': {
    id: 'clear-slow',
    label: 'Chậm rõ 4 thanh',
    short: '🐢 Chậm rõ',
    desc: 'Chậm rãi, tách rõ 4 thanh điệu và âm cong lưỡi zh/ch/sh.',
    rate: 0.78,
    pitch: 0.93,
    geminiVoice: 'Charon',
    openaiVoice: 'echo',
  },
};

export const ZH_GEMINI_TTS_VOICES = [
  { id: 'Sulafat', label: 'Sulafat — Nữ trầm ấm, tự nhiên nhất (Khuyên dùng)' },
  { id: 'Aoede', label: 'Aoede — Nữ êm dịu, mượt mà kiểu Podcast' },
  { id: 'Kore', label: 'Kore — Rõ âm 4 thanh điệu, chuẩn giảng dạy' },
  { id: 'Charon', label: 'Charon — Nam trầm ấm, điềm tĩnh' },
];

export const ZH_ELEVENLABS_TTS_VOICES = [
  { id: 'EXAVITQu4vr4xnSDxMaL', label: 'Sarah — Nữ nói tiếng Trung êm dịu, tự nhiên nhất (Khuyên dùng)' },
  { id: '21m00Tcm4TlvDq8ikWAM', label: 'Rachel — Nữ ấm áp, rõ 4 thanh điệu chuẩn Bắc Kinh' },
  { id: 'nPczCjzI2devNBz1zQrb', label: 'Brian — Nam trầm ấm, điềm tĩnh, dễ nghe' },
  { id: 'pNInz6obpgDQGcFmaJgB', label: 'Adam — Nam trầm mạnh mẽ, rõ từng âm' },
];

function pcm16Base64ToWavUrlZh(base64Pcm, sampleRate = 24000) {
  const binaryStr = atob(base64Pcm);
  const pcmLen = binaryStr.length;
  const buffer = new ArrayBuffer(44 + pcmLen);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmLen, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, pcmLen, true);
  const bytes = new Uint8Array(buffer, 44);
  for (let i = 0; i < pcmLen; i++) bytes[i] = binaryStr.charCodeAt(i);
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

class ChineseSpeechEngine {
  constructor() {
    this.voices = [];
    this.preferredVoiceURI = null;
    this.voicePreset = 'warm-lin';
    this.speechRate = 0.91;
    this.speechPitch = 0.93;
    this.aiTtsProvider = 'browser'; // 'browser' | 'gemini' | 'openai'
    this.openaiApiKey = '';
    this.openaiVoice = 'sage';
    this.geminiApiKey = '';
    this.geminiVoice = 'Sulafat';
    this.isSpeaking = false;
    this.isListening = false;
    this.recognition = null;
    this._sharedRec = null;
    this._recWedged = false;
    this._listenSessionId = 0;
    this._activeFlushStop = null;
    this._activeAbortStop = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.audioContext = null;
    this.analyser = null;
    this.micStream = null;
    this.currentAudioEl = null;
    this._sharedAudioEl = null;
    this.ttsCache = new Map();
    this.listeners = new Set();

    this.loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
    }
    if (typeof fetch === 'function') {
      this._loadStudioPackManifestZh();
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

  applyVoicePreset(presetId) {
    const preset = ZH_VOICE_PRESETS[presetId] || ZH_VOICE_PRESETS['warm-lin'];
    this.voicePreset = preset.id;
    this.speechRate = preset.rate;
    this.speechPitch = preset.pitch;
    this.geminiVoice = preset.geminiVoice;
    this.openaiVoice = preset.openaiVoice;
    this.emit();
    return preset;
  }

  configure({ voiceURI, rate, pitch, voicePreset, aiTtsProvider, openaiApiKey, openaiVoice, geminiApiKey, geminiVoice, elevenLabsApiKey, elevenLabsVoice }) {
    if (voiceURI !== undefined) this.preferredVoiceURI = voiceURI;
    if (voicePreset && ZH_VOICE_PRESETS[voicePreset]) this.voicePreset = voicePreset;
    if (rate !== undefined) this.speechRate = Math.min(1.18, Math.max(0.7, Number(rate) || 0.91));
    if (pitch !== undefined) this.speechPitch = Math.min(1.04, Math.max(0.8, Number(pitch) || 0.93));
    if (aiTtsProvider !== undefined) this.aiTtsProvider = aiTtsProvider || 'browser';
    if (openaiApiKey !== undefined) this.openaiApiKey = String(openaiApiKey || '').trim();
    if (openaiVoice !== undefined) this.openaiVoice = openaiVoice || 'sage';
    if (geminiApiKey !== undefined) this.geminiApiKey = String(geminiApiKey || '').trim();
    if (geminiVoice !== undefined) this.geminiVoice = geminiVoice || 'Sulafat';
    if (elevenLabsApiKey !== undefined) this.elevenLabsApiKey = String(elevenLabsApiKey || '').trim();
    if (elevenLabsVoice !== undefined) this.elevenLabsVoice = elevenLabsVoice || ZH_ELEVENLABS_TTS_VOICES[0].id;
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
    if (this.aiTtsProvider === 'gemini' && this.geminiApiKey) {
      return `Gemini AI (${this.geminiVoice})`;
    }
    if ((this.aiTtsProvider === 'openai' || this.openaiApiKey) && this.openaiApiKey) {
      return `OpenAI HD (${this.openaiVoice})`;
    }
    const preset = ZH_VOICE_PRESETS[this.voicePreset] || ZH_VOICE_PRESETS['warm-lin'];
    const v = this.getSelectedVoice();
    if (v) {
      const clean = v.name
        .replace(/Microsoft\s+/i, '')
        .replace(/Online \(Natural\)/i, 'Neural')
        .replace(/Chinese \(Simplified, China\)/i, 'zh-CN');
      return `${clean} · ${preset.short.replace(/^[^\s]+\s/, '')}`;
    }
    return `Phổ Thông · ${preset.short.replace(/^[^\s]+\s/, '')}`;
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
    if (this.currentBufferSource) {
      try {
        this.currentBufferSource.onended = null;
        this.currentBufferSource.stop();
        this.currentBufferSource.disconnect();
      } catch {}
      this.currentBufferSource = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // ignore
      }
    }
    this.isSpeaking = false;
    this.emit();
  }

  _primeSharedAudioForIOSZh() {
    const a = this._getSharedAudioElZh();
    if (!a || this._sharedAudioPrimedZh) return;
    try {
      // 1-sample silent WAV unlocks HTMLAudioElement in iOS "Playback" session (bypasses hardware Mute/Silent switch!)
      a.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = a.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          this._sharedAudioPrimedZh = true;
          try { a.pause(); } catch {}
        }).catch(() => {});
      }
    } catch {}
  }

  _ensureUnlockedAudioContext() {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      if (!this.playbackAudioCtx || this.playbackAudioCtx.state === 'closed') {
        this.playbackAudioCtx = new Ctx();
      }
      const ctx = this.playbackAudioCtx;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      if (!this._audioCtxUnlocked) {
        const silent = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = silent;
        src.connect(ctx.destination);
        src.start(0);
        this._audioCtxUnlocked = true;
      }
      return ctx;
    } catch {
      return null;
    }
  }

  _bindGlobalAudioUnlock() {
    if (typeof window === 'undefined' || this._globalAudioUnlockBound) return;
    this._globalAudioUnlockBound = true;
    const unlock = () => {
      this._ensureUnlockedAudioContext();
      this._primeSharedAudioForIOSZh();
    };
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('pointerdown', unlock, { passive: true });
  }

  async _playStudioPayloadZh(payload) {
    if (!payload) return false;
    const ctx = this._ensureUnlockedAudioContext();
    if (!ctx) return false;
    try {
      if (ctx.state === 'suspended') await ctx.resume().catch(() => {});
      let audioBuffer = null;
      if (payload.type === 'pcm16') {
        const bin = atob(payload.base64);
        const sampleCount = Math.floor(bin.length / 2);
        audioBuffer = ctx.createBuffer(1, sampleCount, payload.sampleRate || 24000);
        const ch = audioBuffer.getChannelData(0);
        for (let i = 0; i < sampleCount; i++) {
          const lo = bin.charCodeAt(i * 2);
          const hi = bin.charCodeAt(i * 2 + 1);
          let val = (hi << 8) | lo;
          if (val >= 0x8000) val -= 0x10000;
          ch[i] = val / 32768;
        }
      } else {
        audioBuffer = await ctx.decodeAudioData(payload.buffer.slice(0));
      }
      return await new Promise((resolve) => {
        const src = ctx.createBufferSource();
        src.buffer = audioBuffer;
        const lowWarm = ctx.createBiquadFilter();
        lowWarm.type = 'lowshelf';
        lowWarm.frequency.value = 210;
        lowWarm.gain.value = 2.2;
        const hiSmooth = ctx.createBiquadFilter();
        hiSmooth.type = 'highshelf';
        hiSmooth.frequency.value = 4600;
        hiSmooth.gain.value = -1.8;
        src.connect(lowWarm);
        lowWarm.connect(hiSmooth);
        hiSmooth.connect(ctx.destination);

        this.currentBufferSource = src;
        this.isSpeaking = true;
        this.emit();
        src.onended = () => {
          if (this.currentBufferSource === src) this.currentBufferSource = null;
          this.isSpeaking = false;
          this.emit();
          resolve(true);
        };
        src.start(0);
      });
    } catch {
      return false;
    }
  }

  async speakWithOpenAI(text, speed = 1.0, { forceRetry = false } = {}) {
    const key = `oai-buf|${this.openaiVoice}|${speed.toFixed(2)}|${text}`;
    let payload = this.ttsCache.get(key);

    if (!payload) {
      const timeoutMs = forceRetry ? 7000 : 3200;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      let res;
      try {
        res = await fetch('https://api.openai.com/v1/audio/speech', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${this.openaiApiKey}`,
            'Content-Type': 'application/json',
          },
          signal: ctrl.signal,
          body: JSON.stringify({
            model: 'tts-1-hd',
            voice: this.openaiVoice || 'sage',
            input: text,
            speed: Math.min(1.2, Math.max(0.7, speed)),
          }),
        });
      } finally {
        clearTimeout(timer);
      }
      if (!res.ok) {
        this.lastAiTtsStatus = { ok: false, provider: 'openai', voice: this.openaiVoice, error: `HTTP ${res.status}` };
        throw new Error(`OpenAI TTS lỗi HTTP ${res.status}`);
      }
      const buffer = await res.arrayBuffer();
      payload = { type: 'encoded', buffer, mimeType: 'audio/mpeg' };
      this.ttsCache.set(key, payload);
    }
    this.lastAiTtsStatus = { ok: true, provider: 'openai', voice: this.openaiVoice || 'sage' };
    return this._playStudioPayloadZh(payload);
  }

  async speakWithGemini(text, { forceRetry = false } = {}) {
    const key = (this.geminiApiKey || '').trim();
    if (!key) return false;
    const voiceName = this.geminiVoice || 'Sulafat';
    const cacheKey = `gemzh-buf|${voiceName}|${text}`;
    let payload = this.ttsCache.get(cacheKey);

    if (!payload) {
      if (!forceRetry && this._geminiCooldownUntil && Date.now() < this._geminiCooldownUntil) {
        return false;
      }
      const timeoutMs = forceRetry ? 7000 : 3200;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      let res;
      try {
        res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(key)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: ctrl.signal,
            body: JSON.stringify({
              contents: [{ parts: [{ text: `Speak in warm, gentle, natural Mandarin Chinese: ${text}` }] }],
              generationConfig: {
                responseModalities: ['AUDIO'],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
              },
            }),
          }
        );
      } catch (err) {
        this._geminiFailStreak = (this._geminiFailStreak || 0) + 1;
        if (this._geminiFailStreak >= 2) {
          this._geminiCooldownUntil = Date.now() + 60000;
        }
        this.lastAiTtsStatus = { ok: false, provider: 'gemini', voice: voiceName, error: err?.name === 'AbortError' ? `Hết thời gian chờ (${Math.round(timeoutMs / 1000)}s)` : String(err?.message || 'Lỗi mạng Gemini') };
        throw err;
      } finally {
        clearTimeout(timer);
      }
      if (!res.ok) {
        let errDetail = `HTTP ${res.status}`;
        if (res.status === 429) {
          this._geminiCooldownUntil = Date.now() + 60000;
          errDetail = 'Key Gemini miễn phí đang hết hạn mức Audio (HTTP 429). Chị chuyển sang ElevenLabs (miễn phí 10.000 chữ/tháng) hoặc tải giọng Tingting / Lili (Nâng cao) miễn phí trên iPhone nhé!';
        } else {
          this._geminiFailStreak = (this._geminiFailStreak || 0) + 1;
          if (this._geminiFailStreak >= 2) this._geminiCooldownUntil = Date.now() + 60000;
          try {
            const j = await res.json();
            if (j?.error?.message) errDetail = `HTTP ${res.status}: ${j.error.message.slice(0, 90)}`;
          } catch {}
        }
        this.lastAiTtsStatus = { ok: false, provider: 'gemini', voice: voiceName, error: errDetail };
        throw new Error(errDetail);
      }
      this._geminiCooldownUntil = 0;
      this._geminiFailStreak = 0;
      const data = await res.json();
      const inline = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (!inline?.data) {
        this.lastAiTtsStatus = { ok: false, provider: 'gemini', voice: voiceName, error: 'Không có dữ liệu audio' };
        throw new Error('Không có audio');
      }
      if (/audio\/L16|pcm/i.test(inline.mimeType || '')) {
        const rateMatch = String(inline.mimeType || '').match(/rate=(\d+)/);
        payload = { type: 'pcm16', base64: inline.data, sampleRate: rateMatch ? Number(rateMatch[1]) : 24000 };
      } else {
        const bin = atob(inline.data);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        payload = { type: 'encoded', buffer: bytes.buffer, mimeType: inline.mimeType || 'audio/mp3' };
      }
      this.ttsCache.set(cacheKey, payload);
    }
    this.lastAiTtsStatus = { ok: true, provider: 'gemini', voice: voiceName };
    return this._playStudioPayloadZh(payload);
  }

  async speakWithElevenLabs(text, { forceRetry = false } = {}) {
    const key = (this.elevenLabsApiKey || '').trim();
    if (!key) return false;
    const voiceId = this.elevenLabsVoice || ZH_ELEVENLABS_TTS_VOICES[0].id;
    const voiceLabel = ZH_ELEVENLABS_TTS_VOICES.find((v) => v.id === voiceId)?.label.split(' — ')[0] || 'ElevenLabs';
    const cacheKey = `elzh-buf|${voiceId}|${text}`;
    let payload = this.ttsCache.get(cacheKey);

    if (!payload) {
      const timeoutMs = forceRetry ? 7000 : 3200;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      let res;
      try {
        res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
          method: 'POST',
          headers: {
            'xi-api-key': key,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          signal: ctrl.signal,
          body: JSON.stringify({
            text,
            model_id: 'eleven_multilingual_v2',
            voice_settings: { stability: 0.5, similarity_boost: 0.78, style: 0.22, use_speaker_boost: true },
          }),
        });
      } finally {
        clearTimeout(timer);
      }
      if (!res.ok) {
        const errDetail = res.status === 401 ? 'Key ElevenLabs không hợp lệ (HTTP 401).' : res.status === 429 ? 'Hết hạn mức ElevenLabs (HTTP 429).' : `HTTP ${res.status}`;
        this.lastAiTtsStatus = { ok: false, provider: 'elevenlabs', voice: voiceLabel, error: errDetail };
        throw new Error(errDetail);
      }
      const buffer = await res.arrayBuffer();
      payload = { type: 'encoded', buffer, mimeType: 'audio/mpeg' };
      this.ttsCache.set(cacheKey, payload);
    }
    this.lastAiTtsStatus = { ok: true, provider: 'elevenlabs', voice: voiceLabel };
    return this._playStudioPayloadZh(payload);
  }

  _fnv1aHex(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  async _loadStudioPackManifestZh() {
    if (this._studioPackManifest !== undefined) return this._studioPackManifest;
    if (this._studioPackManifestPromise) return this._studioPackManifestPromise;
    this._studioPackManifestPromise = fetch('./assets/audio/manifest.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.zh) {
          this._studioPackManifest = null;
          return null;
        }
        this._studioPackManifest = {
          version: Number(data.version) || 4,
          female: new Set(data.zh.female || []),
          male: new Set(data.zh.male || []),
        };
        return this._studioPackManifest;
      })
      .catch(() => {
        this._studioPackManifest = null;
        return null;
      });
    return this._studioPackManifestPromise;
  }

  _getSharedAudioElZh() {
    if (typeof Audio === 'undefined') return null;
    if (!this._sharedAudioEl) {
      const a = new Audio();
      a.setAttribute('playsinline', '');
      a.preload = 'auto';
      this._sharedAudioEl = a;
    }
    return this._sharedAudioEl;
  }

  _playUrlOnSharedAudioZh(url, playbackRate = 1.0) {
    return new Promise((resolve) => {
      if (!url) return resolve(false);
      const audio = this._getSharedAudioElZh() || new Audio();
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

  _getBuiltInStudioAudioUrlZhSync(rawText, voiceGender = null) {
    const manifest = this._studioPackManifest;
    if (!manifest) return null;
    const norm = String(rawText || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .trim()
      .replace(/\s+/g, '');
    if (!norm) return null;
    const hash = this._fnv1aHex(norm);
    const preferMale = voiceGender === 'male' ? true : voiceGender === 'female' ? false : this.voicePreset === 'deep-male-zh';
    const gender = preferMale
      ? (manifest.male.has(hash) ? 'male' : manifest.female.has(hash) ? 'female' : null)
      : (manifest.female.has(hash) ? 'female' : manifest.male.has(hash) ? 'male' : null);
    if (!gender) return null;
    return `./assets/audio/zh/${gender}/${hash}.mp3?v=${manifest.version || 4}`;
  }

  async _fetchBuiltInStudioAudioZh(rawText, voiceGender = null) {
    await this._loadStudioPackManifestZh();
    return this._getBuiltInStudioAudioUrlZhSync(rawText, voiceGender);
  }

  /**
   * Studio Voice 2.5 Lookahead Preloader (zh-CN): warms upcoming Xiaoxiao/Yunxi Studio MP3s in background.
   */
  async preloadAudio(texts = [], voiceGender = null) {
    if (typeof fetch !== 'function' || !Array.isArray(texts) || !texts.length) return;
    if (!this._preloadedUrls) this._preloadedUrls = new Set();
    try {
      await this._loadStudioPackManifestZh();
    } catch {
      return;
    }
    for (const raw of texts.slice(0, 4)) {
      const url = this._getBuiltInStudioAudioUrlZhSync(raw, voiceGender);
      if (!url || this._preloadedUrls.has(url)) continue;
      if (this._preloadedUrls.size > 60) this._preloadedUrls.clear();
      this._preloadedUrls.add(url);
      try {
        fetch(url, { cache: 'force-cache' }).catch(() => {});
      } catch {}
    }
  }

  async playRecordingUrl(recordingUrl) {
    if (!recordingUrl) return false;
    this.stopSpeaking();
    return this._playUrlOnSharedAudioZh(recordingUrl, 1.0);
  }

  async playABCompare(text, recordingUrl, { rate = null, onStage } = {}) {
    const clean = String(text || '').trim();
    if (!clean) return false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const notify = (stage) => {
      if (typeof onStage === 'function') {
        try { onStage(stage); } catch {}
      }
    };
    this._abCompareToken = (this._abCompareToken || 0) + 1;
    const token = this._abCompareToken;

    notify('model-1');
    await this.speak(clean, rate != null ? { rate } : {});
    if (token !== this._abCompareToken) return false;

    if (recordingUrl) {
      await wait(360);
      if (token !== this._abCompareToken) return false;
      notify('user');
      await this.playRecordingUrl(recordingUrl);
      if (token !== this._abCompareToken) return false;

      await wait(360);
      if (token !== this._abCompareToken) return false;
      notify('model-2');
      await this.speak(clean, rate != null ? { rate } : {});
    }

    if (token === this._abCompareToken) notify('done');
    return true;
  }

  async speak(text, options = {}) {
    const clean = String(text || '').trim();
    if (!clean) return false;

    this.stopSpeaking();
    const rate = options.rate !== undefined ? options.rate : this.speechRate;
    const onEnd = typeof options.onEnd === 'function' ? options.onEnd : null;
    const voiceGender = options.voiceGender || null;

    const useCloudAi =
      !voiceGender &&
      ((this.aiTtsProvider === 'gemini' && this.geminiApiKey) ||
        (this.aiTtsProvider === 'elevenlabs' && this.elevenLabsApiKey) ||
        (this.aiTtsProvider === 'openai' && this.openaiApiKey));

    // Phát đồng bộ ngay giọng Studio Bắc Kinh (Nam trầm Vân Hy / Nữ ấm Cô Linh — 0ms, bỏ qua nút gạt im lặng iPhone!)
    const syncUrl = this._getBuiltInStudioAudioUrlZhSync(clean, voiceGender);
    if (syncUrl) {
      const clampedRate = Math.max(0.72, Math.min(1.25, rate || 1.0));
      const ok = await this._playUrlOnSharedAudioZh(syncUrl, clampedRate);
      if (ok) {
        if (onEnd) onEnd();
        return true;
      }
    }

    this._bindGlobalAudioUnlock();
    this._primeSharedAudioForIOSZh();
    this._ensureUnlockedAudioContext();

    if (!voiceGender && this.aiTtsProvider === 'gemini' && this.geminiApiKey) {
      try {
        const ok = await this.speakWithGemini(clean, { forceRetry: Boolean(options.forceRetry) });
        if (ok) {
          if (onEnd) onEnd();
          return true;
        }
      } catch {
        // fallback xuống giọng Studio tích hợp sẵn / trình duyệt
      }
    }

    if (!voiceGender && this.aiTtsProvider === 'elevenlabs' && this.elevenLabsApiKey) {
      try {
        const ok = await this.speakWithElevenLabs(clean, { forceRetry: Boolean(options.forceRetry) });
        if (ok) {
          if (onEnd) onEnd();
          return true;
        }
      } catch {
        // fallback xuống giọng Studio tích hợp sẵn / trình duyệt
      }
    }

    if (!voiceGender && this.aiTtsProvider === 'openai' && this.openaiApiKey) {
      try {
        const ok = await this.speakWithOpenAI(clean, rate, { forceRetry: Boolean(options.forceRetry) });
        if (ok) {
          if (onEnd) onEnd();
          return true;
        }
      } catch {
        // fallback xuống giọng Studio tích hợp sẵn / trình duyệt
      }
    }

    // Built-in Studio Neural Mandarin Pack (Xiaoxiao & Yunxi Bắc Kinh — 0 API key, 0 quota, bỏ qua nút im lặng iPhone!)
    if (rate >= 0.82) {
      const url = await this._fetchBuiltInStudioAudioZh(clean, voiceGender);
      if (url) {
        const ok = await this._playUrlOnSharedAudioZh(url, rate > 1.06 ? 1.06 : 1.0);
        if (ok) {
          if (onEnd) onEnd();
          return true;
        }
      }
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;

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
      const userPitch = typeof this.speechPitch === 'number' ? this.speechPitch : 0.93;
      const genderDelta = voiceGender === 'male' ? -0.06 : voiceGender === 'female' ? 0.03 : 0;
      const blendedPitch = Math.min(1.02, Math.max(0.78, userPitch + genderDelta + (prosody.pitch - 0.94)));

      await new Promise((resolve) => {
        const utt = new SpeechSynthesisUtterance(chunk);
        utt.lang = 'zh-CN';
        if (voice) utt.voice = voice;
        utt.rate = prosody.rate;
        utt.pitch = Number(blendedPitch.toFixed(2));

        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          resolve();
        };

        utt.onend = done;
        utt.onerror = done;
        setTimeout(done, Math.max(4500, chunk.length * 420));
        try { window.speechSynthesis.resume(); } catch {}
        window.speechSynthesis.speak(utt);
      });

      if (i < chunks.length - 1 && this.isSpeaking) {
        const pauseMs = /[。！？；…]$/.test(chunk) ? 90 : 55;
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
    return this.speak(text, { rate: 0.76 });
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
    rec.continuous = true;
    return rec;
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
    if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
      try {
        window.dispatchEvent(new CustomEvent('studio-mic-mode-change', { detail: { mode: next } }));
      } catch {}
    }
    return next;
  }

  toggleMicStopMode() {
    return this.setMicStopMode(this.getMicStopMode() === 'manual' ? 'smart' : 'manual');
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

  startListening({
    onInterim,
    onResult,
    onError,
    onEnd,
    canvasEl,
    fastMode = false,
    silenceMs = 2800,
    manualOnly = false,
    quickCall = false,
  } = {}) {
    if (!SpeechRecognitionAPI) {
      onError?.('Trình duyệt này chưa hỗ trợ nhận diện giọng nói tiếng Trung. Chị dùng Chrome hoặc Edge, hoặc gõ câu tiếng Trung bên dưới nhé!');
      return false;
    }

    this._primeSharedAudioForIOSZh();
    this.stopSpeaking();
    this._abortActiveRecognitionOnly();

    const sessionId = ++this._listenSessionId;
    const startedAt = Date.now();
    const isManualMode = Boolean(manualOnly) || silenceMs === 0 || this.getMicStopMode() === 'manual';
    const baseSilenceMs = isManualMode
      ? 0
      : quickCall
        ? Math.max(2200, Number(silenceMs) || 2200)
        : Math.max(2800, Number(silenceMs) || 2800);
    const shortGraceMs = isManualMode ? 0 : quickCall ? 3200 : 3800;

    this.recordedChunks = [];
    let recordingUrl = null;
    let rafId = null;
    let delivered = false;
    let ended = false;
    let stopRequested = false;
    let flushTimer = null;
    let silenceTimer = null;
    let resumeTimer = null;
    let committedPrefix = '';
    let sessionFinal = '';
    let sessionInterim = '';
    let latestAlts = [];
    let latestInterim = '';
    let lastSpeechTs = 0;
    let resumeCount = 0;

    if (!this._sharedRec || this._recWedged) {
      this._sharedRec = this._createRecognitionInstance();
      this._recWedged = false;
    }
    let rec = this._sharedRec;
    try { rec.continuous = true; } catch {}

    const clearTimers = () => {
      if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    };

    const joinZh = (a, b) => {
      const left = String(a || '').trim();
      const right = String(b || '').trim();
      if (!left) return right;
      if (!right) return left;
      if (right.startsWith(left)) return right;
      return `${left}${right}`;
    };

    const getBestTranscript = () => joinZh(committedPrefix, joinZh(sessionFinal, sessionInterim)) || latestInterim;

    const scheduleAdaptiveSilence = (combinedText) => {
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (isManualMode || baseSilenceMs <= 0 || stopRequested || delivered || ended) return;
      const chars = String(combinedText || '').replace(/[\s，。！？、,.!?]/g, '').length;
      const waitMs = chars <= 3 ? Math.max(baseSilenceMs, shortGraceMs) : baseSilenceMs;
      silenceTimer = setTimeout(() => {
        if (!delivered && !ended && sessionId === this._listenSessionId && getBestTranscript()) {
          this._activeFlushStop?.();
        }
      }, waitMs);
    };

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
          const timer = setTimeout(finish, 180);
          mr.onstop = () => {
            clearTimeout(timer);
            if (this.recordedChunks.length) {
              if (this.lastRecordingUrl) {
                try { URL.revokeObjectURL(this.lastRecordingUrl); } catch {}
              }
              const blob = new Blob(this.recordedChunks, { type: mr.mimeType || 'audio/webm' });
              this.lastRecordingBlob = blob;
              recordingUrl = URL.createObjectURL(blob);
              this.lastRecordingUrl = recordingUrl;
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

    const setStudioRecFlag = (active) => {
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.toggle('is-studio-recording', Boolean(active));
      }
      if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
        try {
          window.dispatchEvent(new CustomEvent('studio-mic-state', { detail: { active: Boolean(active), lang: 'zh-CN' } }));
        } catch (_) {}
      }
    };

    const emitEndOnce = () => {
      if (ended || sessionId !== this._listenSessionId) return;
      ended = true;
      clearTimers();
      this._activeFlushStop = null;
      this._activeAbortStop = null;
      if (this.recognition === rec) this.recognition = null;
      this.isListening = false;
      setStudioRecFlag(false);
      this.emit();
      onEnd?.();
    };

    const deliverFinal = (alternatives, fallbackTranscript = '') => {
      if (delivered || sessionId !== this._listenSessionId) return;
      const primary = getBestTranscript() || String(fallbackTranscript || '').trim();
      if (!primary) return;

      delivered = true;
      clearTimers();
      const durationMs = Math.max(300, Date.now() - startedAt);
      const cleanAlts = Array.isArray(alternatives)
        ? alternatives.filter((a) => String(a?.transcript || '').trim())
        : [];
      const finalAlts = cleanAlts.length
        ? [
            { transcript: primary, confidence: cleanAlts[0]?.confidence || 0.86 },
            ...cleanAlts.slice(1).map((a) => ({
              transcript: joinZh(committedPrefix, a.transcript),
              confidence: a.confidence || 0.82,
            })),
          ]
        : [{ transcript: primary, confidence: 0.85 }];
      const charCount = primary.replace(/[\s，。！？、,.!?]/g, '').length;
      const cpm = Math.round((charCount / Math.max(1, durationMs / 1000)) * 60);
      playMicDoneChime();
      onResult?.({
        transcript: primary,
        alternatives: finalAlts,
        confidence: finalAlts[0].confidence,
        recordingUrl,
        durationMs,
        charCount,
        cpm,
      });
    };

    const bindHandlers = (targetRec) => {
      targetRec.onstart = () => {
        if (sessionId !== this._listenSessionId) return;
        this.isListening = true;
        if (resumeCount === 0) {
          setStudioRecFlag(true);
          playMicStartChime();
          this.emit();
        }
      };

      targetRec.onresult = (event) => {
        if (sessionId !== this._listenSessionId) return;
        let interim = '';
        let fullFinal = '';
        const alternatives = [];
        for (let i = 0; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            const seg = (res[0]?.transcript || '').trim();
            if (seg) fullFinal += seg;
            if (i >= event.resultIndex) {
              for (let j = 0; j < res.length; j++) {
                const tr = (res[j].transcript || '').trim();
                if (tr) {
                  alternatives.push({
                    transcript: fullFinal && j === 0 ? fullFinal : tr,
                    confidence: res[j].confidence || 0.85,
                  });
                }
              }
            }
          } else {
            interim += res[0]?.transcript || '';
          }
        }

        sessionFinal = fullFinal.trim();
        sessionInterim = interim.trim();
        if (alternatives.length) latestAlts = alternatives;
        const combined = getBestTranscript();
        if (combined) {
          latestInterim = combined;
          lastSpeechTs = Date.now();
          onInterim?.(latestInterim);
          scheduleAdaptiveSilence(combined);
        }
      };

      targetRec.onerror = async (event) => {
        if (sessionId !== this._listenSessionId) return;
        if (event.error === 'no-speech' && !stopRequested && !delivered) {
          const elapsed = Date.now() - startedAt;
          const canResume = isManualMode ? resumeCount < 10 && elapsed < 120000 : Boolean(getBestTranscript()) && resumeCount < 3;
          if (canResume) return;
        }
        clearTimers();
        this.isListening = false;
        this.emit();
        if (hasActiveRecorder()) {
          await cleanupMedia();
          if (sessionId !== this._listenSessionId) return;
        }
        if (event.error === 'aborted') {
          if (stopRequested && !delivered && getBestTranscript()) {
            deliverFinal(latestAlts, getBestTranscript());
          }
          emitEndOnce();
          return;
        }
        if (getBestTranscript() && !delivered) {
          deliverFinal(latestAlts, getBestTranscript());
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
        if (sessionId !== this._listenSessionId || ended) return;

        const segText = joinZh(sessionFinal, sessionInterim);
        if (segText) {
          committedPrefix = joinZh(committedPrefix, segText);
          latestInterim = committedPrefix;
          sessionFinal = '';
          sessionInterim = '';
        }

        const now = Date.now();
        const elapsedTotal = now - startedAt;
        const sinceLast = lastSpeechTs ? now - lastSpeechTs : elapsedTotal;
        const chars = committedPrefix.replace(/[\s，。！？、,.!?]/g, '').length;
        const graceLimit = isManualMode ? 120000 : chars <= 3 ? Math.max(baseSilenceMs, shortGraceMs) : baseSilenceMs;
        const maxResumes = isManualMode ? 10 : 4;
        const shouldResume =
          !stopRequested &&
          !delivered &&
          resumeCount < maxResumes &&
          elapsedTotal < 120000 &&
          (isManualMode || (committedPrefix ? sinceLast < graceLimit - 250 : elapsedTotal < 6500));

        if (shouldResume) {
          resumeCount += 1;
          resumeTimer = setTimeout(() => {
            resumeTimer = null;
            if (stopRequested || delivered || ended || sessionId !== this._listenSessionId) return;
            try {
              rec.start();
              if (committedPrefix) scheduleAdaptiveSilence(committedPrefix);
            } catch {
              forceResetAndFinish();
            }
          }, 80);
          return;
        }

        clearTimers();
        if (this.isListening) {
          this.isListening = false;
          this.emit();
        }
        if (hasActiveRecorder()) {
          await cleanupMedia();
          if (sessionId !== this._listenSessionId) return;
        }
        if (!delivered && getBestTranscript()) {
          deliverFinal(latestAlts, getBestTranscript());
        } else if (!delivered && !getBestTranscript()) {
          onError?.('Chưa bắt được tiếng Trung. Chị nói gần Micro hơn một chút (hoặc gõ chữ vào ô bên dưới) nhé!');
        }
        emitEndOnce();
      };
    };

    const forceResetAndFinish = async () => {
      if (ended || sessionId !== this._listenSessionId) return;
      clearTimers();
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
      if (!delivered && getBestTranscript()) {
        deliverFinal(latestAlts, getBestTranscript());
      } else if (!delivered && !getBestTranscript()) {
        onError?.('Chưa bắt được tiếng Trung. Chị nói gần Micro hơn một chút (hoặc gõ chữ vào ô bên dưới) nhé!');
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
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
        forceResetAndFinish();
        return;
      }
      try {
        rec.stop();
      } catch {
        forceResetAndFinish();
        return;
      }
      if (!flushTimer) {
        const waitMs = getBestTranscript() ? 160 : 500;
        flushTimer = setTimeout(() => {
          flushTimer = null;
          forceResetAndFinish();
        }, waitMs);
      }
    };

    this._activeAbortStop = () => {
      delivered = true;
      ended = true;
      stopRequested = true;
      clearTimers();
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
