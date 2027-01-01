// USpeak Daily — Enhanced Natural American English (en-US) Voice Engine
// 3-Tier Naturalness:
//   1. Optional Studio AI Neural TTS (Gemini 2.5 Native Audio / OpenAI tts-1-hd)
//   2. Real Human Native US Audio (Dictionary API -us.mp3) for single vocabulary words
//   3. Smart Neural/HD Browser Voice selector + natural clause breath pauses + prosody tuning
import { playMicStartChime, playMicDoneChime, playMicCancelTone } from './sfx.js';

const ROBOTIC_VOICE_BLOCKLIST =
  /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Jester|Junior|Kathy|Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox|eSpeak|Festival/i;

export const VOICE_PRESETS = {
  'warm-coach': {
    id: 'warm-coach',
    label: 'Trầm ấm & Tự nhiên',
    short: '🎙 Trầm ấm',
    desc: 'Giọng trầm vừa, êm tai, trôi chảy tự nhiên như giáo viên Mỹ ngồi cạnh (Khuyên dùng).',
    rate: 0.91,
    pitch: 0.91,
    genderPref: 'warm',
    geminiVoice: 'Sulafat',
    openaiVoice: 'sage',
  },
  'deep-exec': {
    id: 'deep-exec',
    label: 'Nam trầm Giám đốc',
    short: '👔 Nam trầm',
    desc: 'Chất giọng trầm sâu, điềm tĩnh, chuẩn phong thái lãnh đạo & đối tác Mỹ.',
    rate: 0.89,
    pitch: 0.85,
    genderPref: 'male',
    geminiVoice: 'Charon',
    openaiVoice: 'onyx',
  },
  'smooth-podcast': {
    id: 'smooth-podcast',
    label: 'Podcast Êm dịu',
    short: '🎧 Podcast êm',
    desc: 'Nhịp chảy mượt mà, dễ nghe lâu không mệt tai — hợp luyện nghe phản xạ.',
    rate: 0.93,
    pitch: 0.94,
    genderPref: 'female',
    geminiVoice: 'Aoede',
    openaiVoice: 'nova',
  },
  'clear-slow': {
    id: 'clear-slow',
    label: 'Chậm rõ từng âm',
    short: '🐢 Chậm rõ',
    desc: 'Chậm rãi, trầm ấm, tách rõ âm cuối và nối âm cho người mới bắt nhịp.',
    rate: 0.80,
    pitch: 0.92,
    genderPref: 'warm',
    geminiVoice: 'Kore',
    openaiVoice: 'shimmer',
  },
};

export const GEMINI_TTS_VOICES = [
  { id: 'Sulafat', label: 'Sulafat — Nữ Mỹ trầm ấm, rất tự nhiên (Khuyên dùng)' },
  { id: 'Charon', label: 'Charon — Nam Mỹ trầm sâu, điềm tĩnh kiểu Giám đốc' },
  { id: 'Aoede', label: 'Aoede — Nữ Mỹ êm dịu, trôi chảy kiểu Podcast' },
  { id: 'Kore', label: 'Kore — Rõ âm, chắc chắn, chuẩn giảng dạy' },
  { id: 'Fenrir', label: 'Fenrir — Nam Mỹ dày giọng, giàu cảm xúc' },
];

export const ELEVENLABS_TTS_VOICES = [
  { id: 'nPczCjzI2devNBz1zQrb', label: 'Brian — Nam Mỹ trầm ấm, sâu lắng, chuẩn Giám đốc (Khuyên dùng)' },
  { id: 'EXAVITQu4vr4xnSDxMaL', label: 'Sarah — Nữ Mỹ êm dịu, tự nhiên như người thật' },
  { id: 'pNInz6obpgDQGcFmaJgB', label: 'Adam — Nam Mỹ trầm mạnh mẽ, rõ từng chữ' },
  { id: '21m00Tcm4TlvDq8ikWAM', label: 'Rachel — Nữ Mỹ ấm áp, trôi chảy kiểu Podcast' },
];

export function scoreUSVoice(voice, presetId = 'warm-coach') {
  const name = voice.name || '';
  const lang = voice.lang || '';
  let score = 0;

  if (/^en[-_]US$/i.test(lang)) score += 65;
  else if (/^en[-_]US/i.test(lang)) score += 52;
  else if (/^en/i.test(lang)) score += 8;

  if (ROBOTIC_VOICE_BLOCKLIST.test(name)) return -100;

  const preset = VOICE_PRESETS[presetId] || VOICE_PRESETS['warm-coach'];

  if (/Andrew.*(Online|Natural|Multilingual)/i.test(name)) score += preset.genderPref === 'male' ? 140 : 122;
  else if (/Brian.*(Online|Natural|Multilingual)/i.test(name)) score += preset.genderPref === 'male' ? 136 : 116;
  else if (/Ava.*(Online|Natural|Multilingual)/i.test(name)) score += preset.genderPref === 'male' ? 112 : 134;
  else if (/Emma.*(Online|Natural|Multilingual)/i.test(name)) score += preset.genderPref === 'male' ? 110 : 130;
  else if (/Aria.*(Online|Natural)/i.test(name)) score += 124;
  else if (/Jenny.*(Online|Natural)/i.test(name)) score += 120;
  else if (/Guy.*(Online|Natural)/i.test(name)) score += preset.genderPref === 'male' ? 128 : 108;
  else if (/Natural|Neural/i.test(name)) score += 112;
  else if (/Online/i.test(name) && /Microsoft/i.test(name)) score += 100;

  if (/Premium/i.test(name)) score += 118;
  else if (/Enhanced/i.test(name)) score += 108;
  else if (/Siri/i.test(name)) score += 104;

  const warmMale = /\b(Evan|Aaron|Nathan|Alex|Andrew|Brian|Guy|Daniel|Siri.*(2|4))\b/i.test(name);
  const warmFemale = /\b(Ava|Zoe|Allison|Emma|Aria|Nicky|Jenny|Siri.*(1|3|5))\b/i.test(name);

  if (preset.genderPref === 'male') {
    if (warmMale) score += 38;
    else if (warmFemale) score += 14;
  } else {
    if (warmFemale) score += 34;
    else if (warmMale) score += 24;
  }

  if (/Google US English/i.test(name)) score += 54;

  if (/\bSamantha\b/i.test(name) && !/Enhanced|Premium/i.test(name)) score -= 8;
  if (/Microsoft Zira|Microsoft David|Microsoft Mark/i.test(name)) score -= 42;
  if (/Compact/i.test(name)) score -= 34;

  if (voice.localService === false) score += 14;

  return score;
}

export function classifyVoiceQuality(voice) {
  if (!voice) return { tier: 'standard', label: 'Giọng hệ thống (đã làm ấm)' };
  const s = scoreUSVoice(voice);
  if (s >= 165) return { tier: 'neural', label: '★ Giọng AI Trầm Ấm (Neural)' };
  if (s >= 130) return { tier: 'hd', label: '★ Giọng Mỹ HD (Enhanced/Siri)' };
  return { tier: 'standard', label: 'Giọng thiết bị (chế độ trầm ấm)' };
}

export function humanizeAmericanText(text) {
  return String(text || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/[*_`#]+/g, '')
    .replace(/\s*\/\s*/g, ' or ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\bdo not\b/gi, "don't")
    .replace(/\bdoes not\b/gi, "doesn't")
    .replace(/\bdid not\b/gi, "didn't")
    .replace(/\bwill not\b/gi, "won't")
    .replace(/\bwould not\b/gi, "wouldn't")
    .replace(/\bcould not\b/gi, "couldn't")
    .replace(/\bshould not\b/gi, "shouldn't")
    .replace(/\bcannot\b/gi, "can't")
    .replace(/\bI am\b/g, "I'm")
    .replace(/\bI will\b/g, "I'll")
    .replace(/\bI would\b/g, "I'd")
    .replace(/\bI have\b/g, "I've")
    .replace(/\bIt is\b/g, "It's")
    .replace(/\bLet us\b/g, "Let's")
    .replace(/\bWe are\b/g, "We're")
    .replace(/\bWe will\b/g, "We'll")
    .replace(/\bYou are\b/g, "You're")
    .replace(/\bYou will\b/g, "You'll")
    .replace(/\bThat is\b/g, "That's")
    .replace(/\bThere is\b/g, "There's")
    .replace(/\bWhat is\b/g, "What's")
    .replace(/\bHere is\b/g, "Here's");
}

export function splitIntoSmoothChunks(text, maxLen = 220) {
  const clean = String(text || '').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const sentences = clean
    .replace(/([.!?]+)\s+/g, '$1|SPLIT|')
    .split('|SPLIT|')
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks = [];
  let buf = '';
  for (const s of sentences) {
    if (!buf) buf = s;
    else if (buf.length + 1 + s.length <= maxLen) buf = `${buf} ${s}`;
    else {
      chunks.push(buf);
      buf = s;
    }
  }
  if (buf) chunks.push(buf);
  return chunks.length ? chunks : [clean];
}

export function pcm16Base64ToWavUrl(base64Pcm, sampleRate = 24000) {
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

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

class SpeechEngine {
  constructor() {
    this.voices = [];
    this.usVoices = [];
    this.selectedVoiceName = null;
    this.voicePreset = 'warm-coach';
    this.rate = 0.91;
    this.pitch = 0.91;
    this.useNativeWordAudio = true;
    this.aiTtsConfig = {
      provider: 'browser', // 'browser' | 'gemini' | 'openai'
      apiKey: '',
      voice: 'sage',
      geminiApiKey: '',
      geminiVoice: 'Sulafat',
    };

    this.isSpeaking = false;
    this.isListening = false;
    this.speakSessionId = 0;
    this.currentAudio = null;
    this.dictAudioCache = new Map();
    this.aiAudioCache = new Map();
    this.playbackAudioCtx = null;
    this._sharedAudioEl = null;
    this.lastAiTtsStatus = null;

    this.recognition = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.lastRecordingUrl = null;
    this.audioCtx = null;
    this.analyser = null;
    this.micStream = null;
    this.waveAnimId = null;
    this._listenSessionId = 0;
    this._activeFlushStop = null;
    this._activeAbortStop = null;
    this._recWedged = false;

    this.onVoicesReadyCallbacks = [];
    this.onSpeakingStateCallbacks = [];
    this.pulseTimer = null;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this._loadVoices();
      window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
    }
    // Preload built-in Studio Neural Voice Pack manifest early so tapping
    // "Nghe thử ngay" or any lesson audio plays synchronously inside the iOS tap gesture.
    if (typeof fetch === 'function') {
      this._loadStudioPackManifest();
    }
  }

  _loadVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const all = window.speechSynthesis.getVoices() || [];
    if (!all.length) return;
    this.voices = all;

    let us = all.filter((v) => /^en[-_]US/i.test(v.lang) && !ROBOTIC_VOICE_BLOCKLIST.test(v.name));
    if (!us.length) us = all.filter((v) => /^en[-_]US/i.test(v.lang));
    if (!us.length) us = all.filter((v) => /^en/i.test(v.lang) && !ROBOTIC_VOICE_BLOCKLIST.test(v.name));
    if (!us.length) us = all.filter((v) => /^en/i.test(v.lang));

    us.sort((a, b) => scoreUSVoice(b, this.voicePreset) - scoreUSVoice(a, this.voicePreset));
    this.usVoices = us;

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

  applyVoicePreset(presetId, { autoPickBestVoice = true } = {}) {
    const preset = VOICE_PRESETS[presetId] || VOICE_PRESETS['warm-coach'];
    this.voicePreset = preset.id;
    this.rate = preset.rate;
    this.pitch = preset.pitch;
    if (this.usVoices.length) {
      this.usVoices.sort((a, b) => scoreUSVoice(b, this.voicePreset) - scoreUSVoice(a, this.voicePreset));
      if (autoPickBestVoice) {
        this.selectedVoiceName = this.usVoices[0].name;
      }
    }
    return preset;
  }

  setProsody({ rate, pitch, voicePreset, useNativeWordAudio, aiTtsConfig } = {}) {
    if (voicePreset && VOICE_PRESETS[voicePreset]) this.voicePreset = voicePreset;
    if (typeof rate === 'number' && !Number.isNaN(rate)) this.rate = Math.min(1.2, Math.max(0.65, rate));
    if (typeof pitch === 'number' && !Number.isNaN(pitch)) this.pitch = Math.min(1.15, Math.max(0.76, pitch));
    if (typeof useNativeWordAudio === 'boolean') this.useNativeWordAudio = useNativeWordAudio;
    if (aiTtsConfig) this.aiTtsConfig = { ...this.aiTtsConfig, ...aiTtsConfig };
    if (this.usVoices.length) {
      this.usVoices.sort((a, b) => scoreUSVoice(b, this.voicePreset) - scoreUSVoice(a, this.voicePreset));
    }
  }

  getActiveVoice() {
    if (!this.usVoices.length) this._loadVoices();
    const match = this.usVoices.find((v) => v.name === this.selectedVoiceName);
    return match || this.usVoices[0] || null;
  }

  getActiveVoiceQuality() {
    if (this.aiTtsConfig?.provider === 'gemini' && this.aiTtsConfig?.geminiApiKey) {
      return { tier: 'neural', label: `★ Gemini Studio AI (${this.aiTtsConfig.geminiVoice || 'Sulafat'})` };
    }
    if (this.aiTtsConfig?.provider === 'openai' && this.aiTtsConfig?.apiKey) {
      return { tier: 'neural', label: `★ OpenAI HD (${this.aiTtsConfig.voice || 'sage'})` };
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
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    }
    if (this.currentBufferSource) {
      try {
        this.currentBufferSource.onended = null;
        this.currentBufferSource.stop();
        this.currentBufferSource.disconnect();
      } catch (_) {}
      this.currentBufferSource = null;
    }
    if (this.isSpeaking) {
      this._notifySpeaking(false, '', false);
    }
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
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (!this._audioCtxUnlocked) {
        const silent = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = silent;
        src.connect(ctx.destination);
        src.start(0);
        this._audioCtxUnlocked = true;
      }
      return ctx;
    } catch (_) {
      return null;
    }
  }

  _bindGlobalAudioUnlock() {
    if (typeof window === 'undefined' || this._globalAudioUnlockBound) return;
    this._globalAudioUnlockBound = true;
    const unlock = () => {
      this._ensureUnlockedAudioContext();
    };
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('pointerdown', unlock, { passive: true });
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

  // Tier 1A: Gemini 2.5 Flash Native Studio Audio TTS (warm, velvety, ultra-human!)
  async _fetchGeminiTTS(text, { forceRetry = false } = {}) {
    const key = (this.aiTtsConfig?.geminiApiKey || '').trim();
    if (this.aiTtsConfig?.provider !== 'gemini' || !key) return null;

    const voiceName = this.aiTtsConfig.geminiVoice || VOICE_PRESETS[this.voicePreset]?.geminiVoice || 'Sulafat';
    const cacheKey = `gemini-buf|${voiceName}|${text}`;
    if (this.aiAudioCache.has(cacheKey)) {
      this.lastAiTtsStatus = { ok: true, provider: 'gemini', voice: voiceName, cached: true };
      return this.aiAudioCache.get(cacheKey);
    }

    if (!forceRetry && this._geminiCooldownUntil && Date.now() < this._geminiCooldownUntil) {
      return null;
    }

    try {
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
              contents: [
                {
                  parts: [
                    {
                      text: `Speak in a warm, calm, smooth, natural American English tone: ${text}`,
                    },
                  ],
                },
              ],
              generationConfig: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName },
                  },
                },
              },
            }),
          }
        );
      } finally {
        clearTimeout(timer);
      }
      if (!res.ok) {
        let errDetail = `HTTP ${res.status}`;
        if (res.status === 429) {
          this._geminiCooldownUntil = Date.now() + 60000;
          errDetail = 'Key Gemini miễn phí đang hết hạn mức Audio (HTTP 429). Anh gắn Billing trên Google AI Studio, hoặc dùng ElevenLabs (miễn phí 10.000 chữ/tháng) / tải giọng Evan & Ava trên iPhone!';
        } else {
          this._geminiFailStreak = (this._geminiFailStreak || 0) + 1;
          if (this._geminiFailStreak >= 2) this._geminiCooldownUntil = Date.now() + 60000;
          try {
            const errJson = await res.json();
            if (errJson?.error?.message) errDetail = `HTTP ${res.status}: ${errJson.error.message.slice(0, 90)}`;
          } catch (_) {}
        }
        this.lastAiTtsStatus = { ok: false, provider: 'gemini', voice: voiceName, error: errDetail };
        return null;
      }
      this._geminiCooldownUntil = 0;
      this._geminiFailStreak = 0;
      const data = await res.json();
      const inline = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (!inline?.data) {
        this.lastAiTtsStatus = { ok: false, provider: 'gemini', voice: voiceName, error: 'Gemini không trả về dữ liệu audio' };
        return null;
      }

      let payload = null;
      if (/audio\/L16|pcm/i.test(inline.mimeType || '')) {
        const rateMatch = String(inline.mimeType || '').match(/rate=(\d+)/);
        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
        payload = { type: 'pcm16', base64: inline.data, sampleRate, voiceName };
      } else {
        const bin = atob(inline.data);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        payload = { type: 'encoded', buffer: bytes.buffer, mimeType: inline.mimeType || 'audio/mp3', voiceName };
      }

      if (this.aiAudioCache.size > 40) {
        const firstKey = this.aiAudioCache.keys().next().value;
        this.aiAudioCache.delete(firstKey);
      }
      this.aiAudioCache.set(cacheKey, payload);
      this.lastAiTtsStatus = { ok: true, provider: 'gemini', voice: voiceName };
      return payload;
    } catch (err) {
      this._geminiFailStreak = (this._geminiFailStreak || 0) + 1;
      if (this._geminiFailStreak >= 2) this._geminiCooldownUntil = Date.now() + 60000;
      this.lastAiTtsStatus = {
        ok: false,
        provider: 'gemini',
        voice: voiceName,
        error: err?.name === 'AbortError' ? `Hết thời gian chờ mạng (${forceRetry ? 7 : 3.2}s)` : String(err?.message || 'Lỗi kết nối Gemini'),
      };
      return null;
    }
  }

  // Tier 1B: OpenAI Studio HD Neural TTS (tts-1-hd — velvety warm studio tone)
  async _fetchOpenAITTS(text, speed = 0.94, { forceRetry = false } = {}) {
    const key = (this.aiTtsConfig?.apiKey || '').trim();
    if (this.aiTtsConfig?.provider !== 'openai' || !key) return null;

    const voice = this.aiTtsConfig.voice || 'sage';
    const cacheKey = `oai-buf|${voice}|${speed.toFixed(2)}|${text}`;
    if (this.aiAudioCache.has(cacheKey)) {
      this.lastAiTtsStatus = { ok: true, provider: 'openai', voice, cached: true };
      return this.aiAudioCache.get(cacheKey);
    }

    try {
      const timeoutMs = forceRetry ? 7000 : 3200;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      let res;
      try {
        res = await fetch('https://api.openai.com/v1/audio/speech', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
          },
          signal: ctrl.signal,
          body: JSON.stringify({
            model: 'tts-1-hd',
            voice,
            input: text,
            speed: Math.min(1.2, Math.max(0.7, speed)),
          }),
        });
      } finally {
        clearTimeout(timer);
      }
      if (!res.ok) {
        this.lastAiTtsStatus = { ok: false, provider: 'openai', voice, error: `HTTP ${res.status}` };
        return null;
      }
      const buffer = await res.arrayBuffer();
      const payload = { type: 'encoded', buffer, mimeType: 'audio/mpeg', voiceName: voice };
      if (this.aiAudioCache.size > 40) {
        const firstKey = this.aiAudioCache.keys().next().value;
        this.aiAudioCache.delete(firstKey);
      }
      this.aiAudioCache.set(cacheKey, payload);
      this.lastAiTtsStatus = { ok: true, provider: 'openai', voice };
      return payload;
    } catch (err) {
      this.lastAiTtsStatus = {
        ok: false,
        provider: 'openai',
        voice,
        error: err?.name === 'AbortError' ? `Hết thời gian chờ mạng (${forceRetry ? 7 : 3.2}s)` : String(err?.message || 'Lỗi kết nối OpenAI'),
      };
      return null;
    }
  }

  // Tier 1C: ElevenLabs Studio Voice (10,000 free chars/month — ultra-warm human voices!)
  async _fetchElevenLabsTTS(text, { forceRetry = false } = {}) {
    const key = (this.aiTtsConfig?.elevenLabsApiKey || '').trim();
    if (this.aiTtsConfig?.provider !== 'elevenlabs' || !key) return null;

    const voiceId = this.aiTtsConfig.elevenLabsVoice || ELEVENLABS_TTS_VOICES[0].id;
    const voiceLabel = ELEVENLABS_TTS_VOICES.find((v) => v.id === voiceId)?.label.split(' — ')[0] || 'ElevenLabs';
    const cacheKey = `el-buf|${voiceId}|${text}`;
    if (this.aiAudioCache.has(cacheKey)) {
      this.lastAiTtsStatus = { ok: true, provider: 'elevenlabs', voice: voiceLabel, cached: true };
      return this.aiAudioCache.get(cacheKey);
    }

    try {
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
            voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.25, use_speaker_boost: true },
          }),
        });
      } finally {
        clearTimeout(timer);
      }
      if (!res.ok) {
        let errDetail = `HTTP ${res.status}`;
        if (res.status === 401) errDetail = 'Key ElevenLabs không hợp lệ (HTTP 401).';
        else if (res.status === 429) errDetail = 'Hết hạn mức ElevenLabs (HTTP 429).';
        this.lastAiTtsStatus = { ok: false, provider: 'elevenlabs', voice: voiceLabel, error: errDetail };
        return null;
      }
      const buffer = await res.arrayBuffer();
      const payload = { type: 'encoded', buffer, mimeType: 'audio/mpeg', voiceName: voiceLabel };
      if (this.aiAudioCache.size > 40) {
        const firstKey = this.aiAudioCache.keys().next().value;
        this.aiAudioCache.delete(firstKey);
      }
      this.aiAudioCache.set(cacheKey, payload);
      this.lastAiTtsStatus = { ok: true, provider: 'elevenlabs', voice: voiceLabel };
      return payload;
    } catch (err) {
      this.lastAiTtsStatus = {
        ok: false,
        provider: 'elevenlabs',
        voice: voiceLabel,
        error: err?.name === 'AbortError' ? `Hết thời gian chờ mạng (${forceRetry ? 7 : 3.2}s)` : String(err?.message || 'Lỗi kết nối ElevenLabs'),
      };
      return null;
    }
  }

  // iOS-Proof Web Audio playback: plays decoded PCM16/MP3 via unlocked AudioContext + Warmth EQ
  // (never blocked by iOS Safari autoplay policy after async fetch!)
  async _playStudioPayload(payload, { playbackRate = 1.0, activeText = '', sessionId, onStart, onEnd } = {}) {
    if (!payload || sessionId !== this.speakSessionId) return false;
    const ctx = this._ensureUnlockedAudioContext();
    if (!ctx) {
      const fallbackUrl =
        payload.type === 'pcm16'
          ? pcm16Base64ToWavUrl(payload.base64, payload.sampleRate || 24000)
          : URL.createObjectURL(new Blob([payload.buffer], { type: payload.mimeType || 'audio/mpeg' }));
      return this._playAudioUrl(fallbackUrl, { playbackRate, activeText, sessionId, onStart, onEnd });
    }

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume().catch(() => {});
      }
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
        // Clone ArrayBuffer because decodeAudioData detaches it
        const copy = payload.buffer.slice(0);
        audioBuffer = await ctx.decodeAudioData(copy);
      }

      if (sessionId !== this.speakSessionId) return false;

      return await new Promise((resolve) => {
        const src = ctx.createBufferSource();
        src.buffer = audioBuffer;
        src.playbackRate.value = playbackRate;

        const lowWarm = ctx.createBiquadFilter();
        lowWarm.type = 'lowshelf';
        lowWarm.frequency.value = 210;
        lowWarm.gain.value = 2.4;

        const hiSmooth = ctx.createBiquadFilter();
        hiSmooth.type = 'highshelf';
        hiSmooth.frequency.value = 4600;
        hiSmooth.gain.value = -2.0;

        src.connect(lowWarm);
        lowWarm.connect(hiSmooth);
        hiSmooth.connect(ctx.destination);

        this.currentBufferSource = src;
        this._startPulse(activeText);
        if (onStart) onStart();

        src.onended = () => {
          this._stopPulse();
          if (this.currentBufferSource === src) this.currentBufferSource = null;
          if (sessionId === this.speakSessionId) {
            this._notifySpeaking(false, '', false);
            if (onEnd) onEnd();
          }
          resolve(true);
        };

        src.start(0);
      });
    } catch (_) {
      return false;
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

  _fnv1aHex(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  async _loadStudioPackManifest() {
    if (this._studioPackManifest !== undefined) return this._studioPackManifest;
    if (this._studioPackManifestPromise) return this._studioPackManifestPromise;
    this._studioPackManifestPromise = fetch('./assets/audio/manifest.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.en) {
          this._studioPackManifest = null;
          return null;
        }
        this._studioPackManifest = {
          version: Number(data.version) || 4,
          male: new Set(data.en.male || []),
          female: new Set(data.en.female || []),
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

  _primeSharedAudioForIOS() {
    const a = this._getSharedAudioEl();
    if (!a || this._sharedAudioPrimed) return;
    try {
      // 1-sample silent WAV unlocks HTMLAudioElement in iOS "Playback" session (bypasses hardware Mute/Silent switch!)
      a.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = a.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          this._sharedAudioPrimed = true;
          try { a.pause(); } catch (_) {}
        }).catch(() => {});
      }
    } catch (_) {}
  }

  _playUrlOnSharedAudio(url, { playbackRate = 1.0, activeText = '', sessionId, onStart, onEnd } = {}) {
    return new Promise((resolve) => {
      if (!url || sessionId !== this.speakSessionId) return resolve(false);
      const audio = this._getSharedAudioEl() || new Audio();
      try {
        audio.pause();
      } catch (_) {}
      audio.onplay = null;
      audio.onended = null;
      audio.onerror = null;
      audio.src = url;
      audio.playbackRate = playbackRate;
      if ('preservesPitch' in audio) audio.preservesPitch = true;
      this.currentAudio = audio;

      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        resolve(ok);
      };

      audio.onplay = () => {
        if (sessionId !== this.speakSessionId) return;
        this._startPulse(activeText);
        if (onStart) onStart();
      };
      audio.onended = () => {
        this._stopPulse();
        if (this.currentAudio === audio) this.currentAudio = null;
        if (sessionId === this.speakSessionId) {
          this._notifySpeaking(false, '', false);
          if (onEnd) onEnd();
        }
        done(true);
      };
      audio.onerror = () => {
        this._stopPulse();
        if (this.currentAudio === audio) this.currentAudio = null;
        done(false);
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          this._stopPulse();
          if (this.currentAudio === audio) this.currentAudio = null;
          done(false);
        });
      }
    });
  }

  _getBuiltInStudioAudioUrlSync(rawText, voiceGender = null) {
    const manifest = this._studioPackManifest;
    if (!manifest) return null;
    const norm = String(rawText || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
    if (!norm) return null;
    const hash = this._fnv1aHex(norm);
    const preferMale = voiceGender === 'male' ? true : voiceGender === 'female' ? false : this.voicePreset === 'deep-exec';
    const gender = preferMale
      ? (manifest.male.has(hash) ? 'male' : manifest.female.has(hash) ? 'female' : null)
      : (manifest.female.has(hash) ? 'female' : manifest.male.has(hash) ? 'male' : null);
    if (!gender) return null;
    const v = manifest.version || 4;
    return {
      url: `./assets/audio/en/${gender}/${hash}.mp3?v=${v}`,
      voiceName: gender === 'male' ? 'Andrew Studio (Nam trầm)' : 'Ava Studio (Nữ ấm)',
    };
  }

  async _fetchBuiltInStudioAudio(rawText, voiceGender = null) {
    await this._loadStudioPackManifest();
    return this._getBuiltInStudioAudioUrlSync(rawText, voiceGender);
  }

  /**
   * Studio Voice 2.5 Lookahead Preloader: warms upcoming Studio Neural MP3 files in background
   * so Audio Shower, Live AI Call, and News Retell switch sentences with 0ms stutter.
   */
  async preloadAudio(texts = [], voiceGender = null) {
    if (typeof fetch !== 'function' || !Array.isArray(texts) || !texts.length) return;
    if (!this._preloadedUrls) this._preloadedUrls = new Set();
    try {
      await this._loadStudioPackManifest();
    } catch {
      return;
    }
    for (const raw of texts.slice(0, 4)) {
      const hit = this._getBuiltInStudioAudioUrlSync(raw, voiceGender);
      if (!hit?.url || this._preloadedUrls.has(hit.url)) continue;
      if (this._preloadedUrls.size > 60) this._preloadedUrls.clear();
      this._preloadedUrls.add(hit.url);
      try {
        fetch(hit.url, { cache: 'force-cache' }).catch(() => {});
      } catch {}
    }
  }

  /**
   * Phát lại bản ghi âm của người dùng trên cùng HTMLAudioElement (hoạt động cả khi iPhone gạt im lặng).
   */
  async playRecordingUrl(recordingUrl, { onStart, onEnd } = {}) {
    if (!recordingUrl) return false;
    this.stopSpeaking();
    const sessionId = this.speakSessionId;
    return this._playUrlOnSharedAudio(recordingUrl, {
      playbackRate: 1.0,
      activeText: 'Giọng của anh',
      sessionId,
      onStart,
      onEnd,
    });
  }

  /**
   * So sánh A/B liên tiếp: Giọng mẫu Studio -> nghỉ 360ms -> Giọng của anh -> nghỉ 360ms -> Giọng mẫu Studio.
   */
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
    await this.speak(clean, { rate });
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
      await this.speak(clean, { rate });
    }

    if (token === this._abCompareToken) notify('done');
    return true;
  }

  async speak(text, { rate = null, pitch = null, conversational = true, voiceOffset = 0, voiceGender = null, forceRetry = false, onStart, onEnd, onError } = {}) {
    const rawText = String(text || '').trim();
    if (!rawText) return;

    this.stopSpeaking();
    const sessionId = this.speakSessionId;
    const effectiveRate = typeof rate === 'number' ? rate : this.rate;
    const basePitch = typeof pitch === 'number' ? pitch : this.pitch;
    const effectivePitch =
      voiceGender === 'male'
        ? Math.min(basePitch, 0.86)
        : voiceGender === 'female'
        ? Math.max(basePitch, 0.96)
        : basePitch;
    const spokenText =
      conversational && effectiveRate >= 0.8
        ? humanizeAmericanText(rawText)
        : rawText.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();

    const useCloudAi =
      !voiceOffset &&
      !voiceGender &&
      ((this.aiTtsConfig?.provider === 'gemini' && this.aiTtsConfig?.geminiApiKey) ||
        (this.aiTtsConfig?.provider === 'openai' && this.aiTtsConfig?.apiKey) ||
        (this.aiTtsConfig?.provider === 'elevenlabs' && this.aiTtsConfig?.elevenLabsApiKey));

    // Ưu tiên phát ĐỒNG BỘ ngay Built-in Studio MP3 (không await → phát 0ms, bỏ qua nút im lặng iPhone!)
    if (!voiceOffset) {
      const syncBuiltIn = this._getBuiltInStudioAudioUrlSync(rawText, voiceGender);
      if (syncBuiltIn) {
        const clampedRate = Math.max(0.72, Math.min(1.25, effectiveRate || 1.0));
        const played = await this._playUrlOnSharedAudio(syncBuiltIn.url, {
          playbackRate: clampedRate,
          activeText: rawText,
          sessionId,
          onStart,
          onEnd,
        });
        if (played) return;
      }
    }

    // Prime shared HTMLAudioElement synchronously BEFORE any async fetch so iOS unlocks Playback session!
    this._primeSharedAudioForIOS();

    const playAiPayload = async (payload, rateVal) => {
      if (!payload || sessionId !== this.speakSessionId) return false;
      const blobUrl =
        payload.type === 'pcm16'
          ? pcm16Base64ToWavUrl(payload.base64, payload.sampleRate || 24000)
          : URL.createObjectURL(new Blob([payload.buffer], { type: payload.mimeType || 'audio/mpeg' }));
      const played = await this._playUrlOnSharedAudio(blobUrl, {
        playbackRate: rateVal,
        activeText: rawText,
        sessionId,
        onStart,
        onEnd,
      });
      if (played) return true;
      return this._playStudioPayload(payload, {
        playbackRate: rateVal,
        activeText: rawText,
        sessionId,
        onStart,
        onEnd,
      });
    };

    // Tier 1A: Studio AI Neural TTS — Gemini 2.5 Native Audio
    if (!voiceGender && this.aiTtsConfig?.provider === 'gemini' && this.aiTtsConfig?.geminiApiKey && !voiceOffset) {
      const gemPayload = await this._fetchGeminiTTS(spokenText, { forceRetry });
      if (gemPayload && sessionId === this.speakSessionId) {
        const played = await playAiPayload(
          gemPayload,
          effectiveRate < 0.82 ? 0.88 : effectiveRate > 1.08 ? 1.06 : 1.0
        );
        if (played) return;
      }
    }

    // Tier 1B: Studio AI Neural TTS — OpenAI HD (tts-1-hd)
    if (!voiceGender && this.aiTtsConfig?.provider === 'openai' && this.aiTtsConfig?.apiKey && !voiceOffset) {
      const aiPayload = await this._fetchOpenAITTS(spokenText, effectiveRate, { forceRetry });
      if (aiPayload && sessionId === this.speakSessionId) {
        const played = await playAiPayload(aiPayload, 1.0);
        if (played) return;
      }
    }

    // Tier 1C: ElevenLabs Studio Voice (10,000 free chars/month — ultra-warm!)
    if (!voiceGender && this.aiTtsConfig?.provider === 'elevenlabs' && this.aiTtsConfig?.elevenLabsApiKey && !voiceOffset) {
      const elPayload = await this._fetchElevenLabsTTS(spokenText, { forceRetry });
      if (elPayload && sessionId === this.speakSessionId) {
        const played = await playAiPayload(
          elPayload,
          effectiveRate < 0.82 ? 0.88 : effectiveRate > 1.08 ? 1.06 : 1.0
        );
        if (played) return;
      }
    }

    // Tier 1D: Built-in Studio Neural MP3 Pack (Andrew Nam trầm & Ava Nữ ấm — 0 API key, 0 quota, bỏ qua nút im lặng iPhone!)
    if (!voiceOffset) {
      const builtIn = await this._fetchBuiltInStudioAudio(rawText, voiceGender);
      if (builtIn && sessionId === this.speakSessionId) {
        const played = await this._playUrlOnSharedAudio(builtIn.url, {
          playbackRate: effectiveRate < 0.82 ? 0.86 : effectiveRate > 1.08 ? 1.06 : 1.0,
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
          playbackRate: effectiveRate < 0.8 ? 0.8 : 1.0,
          activeText: rawText,
          sessionId,
          onStart,
          onEnd,
        });
        if (played) return;
      }
    }

    // Tier 3: Smooth Continuous Warm Browser/iOS Speech (zero choppy pauses!)
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onError) onError('Trình duyệt không hỗ trợ đọc giọng nói.');
      return;
    }

    if (sessionId !== this.speakSessionId) return;

    const chunks = splitIntoSmoothChunks(spokenText, 220);
    const allUS = this.getUSVoices();
    let voice =
      voiceOffset > 0 && allUS.length > 1
        ? allUS[voiceOffset % allUS.length]
        : this.getActiveVoice();
    if (voiceGender && allUS.length > 1) {
      const genderMatch = allUS.find((v) =>
        voiceGender === 'male'
          ? /\b(Andrew|Brian|Evan|Aaron|Nathan|Alex|Guy|Daniel|David|Mark|Male)\b/i.test(v.name)
          : /\b(Ava|Emma|Aria|Jenny|Zoe|Allison|Samantha|Nicky|Female)\b/i.test(v.name)
      );
      if (genderMatch) voice = genderMatch;
    }
    let started = false;

    return new Promise((resolve) => {
      let settled = false;
      const finish = (ok = true) => {
        if (settled) return;
        settled = true;
        resolve(ok);
      };

      const speakChunk = (index) => {
        if (sessionId !== this.speakSessionId) {
          finish(false);
          return;
        }
        if (index >= chunks.length) {
          this._stopPulse();
          this._notifySpeaking(false, '', false);
          if (onEnd) onEnd();
          finish(true);
          return;
        }

        const chunk = chunks[index];
        const utter = new SpeechSynthesisUtterance(chunk);
        utter.lang = 'en-US';
        const isQuestion = chunk.endsWith('?');
        const isExclaim = chunk.endsWith('!');
        const isWarmEmpathy = /\b(honestly|fair point|i hear you|no worries|take a breath|appreciate)\b/i.test(chunk);
        const rateDelta = isWarmEmpathy ? 0.96 : isExclaim ? 1.03 : 1.0;
        const pitchDelta = isQuestion ? 0.04 : isExclaim ? 0.03 : isWarmEmpathy ? -0.025 : 0;
        utter.rate = Math.min(1.18, Math.max(0.72, Number((effectiveRate * rateDelta).toFixed(2))));
        // Expressive velvety American prosody (never spikes into harsh metallic register)
        utter.pitch = Math.min(1.06, Math.max(0.78, Number((effectivePitch + pitchDelta).toFixed(2))));
        if (voice) utter.voice = voice;

        let chunkDone = false;
        const watchdog = setTimeout(() => {
          if (chunkDone || sessionId !== this.speakSessionId) return;
          chunkDone = true;
          speakChunk(index + 1);
        }, Math.max(12000, chunk.length * 145));

        const nextOrEnd = () => {
          if (chunkDone) return;
          chunkDone = true;
          clearTimeout(watchdog);
          if (sessionId !== this.speakSessionId) {
            finish(false);
            return;
          }
          if (index + 1 < chunks.length) {
            setTimeout(() => speakChunk(index + 1), 105);
          } else {
            this._stopPulse();
            this._notifySpeaking(false, '', false);
            if (onEnd) onEnd();
            finish(true);
          }
        };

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

        utter.onend = nextOrEnd;

        utter.onerror = (e) => {
          if (chunkDone) return;
          chunkDone = true;
          clearTimeout(watchdog);
          if (sessionId !== this.speakSessionId) {
            finish(false);
            return;
          }
          this._stopPulse();
          this._notifySpeaking(false, '', false);
          if (onError) onError(e);
          finish(false);
        };

        try { window.speechSynthesis.resume(); } catch {}
        window.speechSynthesis.speak(utter);
      };

      speakChunk(0);
    });
  }

  speakSlow(text, callbacks = {}) {
    this.speak(text, { rate: 0.78, pitch: Math.min(0.94, this.pitch), conversational: false, ...callbacks });
  }

  supportsRecognition() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  _isIOSDevice() {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  _createRecognitionInstance(SpeechRec) {
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 3;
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
    } catch (_) {}
  }

  _setStudioRecordingFlag(active, meta = {}) {
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('is-studio-recording', Boolean(active));
    }
    if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
      try {
        window.dispatchEvent(new CustomEvent('studio-mic-state', { detail: { active: Boolean(active), lang: 'en-US', ...meta } }));
      } catch (_) {}
    }
  }

  startListening({
    canvas = null,
    fastMode = false,
    silenceMs = 2800,
    manualOnly = false,
    quickCall = false,
    onInterim,
    onResult,
    onError,
    onEnd,
  } = {}) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (onError) {
        onError('Trình duyệt này chưa hỗ trợ nhận diện giọng nói trực tiếp. Anh hãy mở bằng Chrome, Edge hoặc Safari nhé — hoặc dùng ô gõ câu bên dưới để chấm điểm!');
      }
      return false;
    }

    this.stopSpeaking();
    this._abortActiveRecognitionOnly();

    const sessionId = ++this._listenSessionId;
    const isManualMode = Boolean(manualOnly) || silenceMs === 0 || this.getMicStopMode() === 'manual';
    const baseSilenceMs = isManualMode
      ? 0
      : quickCall
        ? Math.max(2200, Number(silenceMs) || 2200)
        : Math.max(2800, Number(silenceMs) || 2800);
    const shortGraceMs = isManualMode ? 0 : quickCall ? 3200 : 3800;

    if (!this._sharedRec || this._recWedged) {
      this._sharedRec = this._createRecognitionInstance(SpeechRec);
      this._recWedged = false;
    }
    let rec = this._sharedRec;
    try { rec.continuous = true; } catch (_) {}

    let committedPrefix = '';
    let sessionFinal = '';
    let sessionInterim = '';
    let finalAlternatives = [];
    let latestInterim = '';
    let speechStartTs = performance.now();
    let lastSpeechTs = 0;
    let resumeCount = 0;
    let delivered = false;
    let ended = false;
    let stopRequested = false;
    let flushTimer = null;
    let silenceTimer = null;
    let resumeTimer = null;

    const clearTimers = () => {
      if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    };

    const joinClean = (a, b) => {
      const left = String(a || '').trim();
      const right = String(b || '').trim();
      if (!left) return right;
      if (!right) return left;
      if (right.toLowerCase().startsWith(left.toLowerCase())) return right;
      return `${left} ${right}`.replace(/\s+/g, ' ').trim();
    };

    const getBestTranscript = () => {
      const curSeg = joinClean(sessionFinal, sessionInterim);
      return joinClean(committedPrefix, curSeg) || latestInterim;
    };

    const scheduleAdaptiveSilence = (combinedText) => {
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (isManualMode || baseSilenceMs <= 0 || stopRequested || delivered || ended) return;
      const wc = String(combinedText || '').trim().split(/\s+/).filter(Boolean).length;
      const waitMs = wc <= 2 ? Math.max(baseSilenceMs, shortGraceMs) : baseSilenceMs;
      silenceTimer = setTimeout(() => {
        if (!delivered && !ended && sessionId === this._listenSessionId && getBestTranscript()) {
          this._activeFlushStop?.();
        }
      }, waitMs);
    };

    const deliverOnce = (recordingUrl = null, { notifyEmpty = false } = {}) => {
      if (ended || sessionId !== this._listenSessionId) return;
      clearTimers();
      this._activeFlushStop = null;
      this._activeAbortStop = null;
      if (this.recognition === rec) this.recognition = null;
      this.isListening = false;
      this._setStudioRecordingFlag(false);

      if (!delivered) {
        delivered = true;
        const durationMs = speechStartTs ? Math.max(300, Math.round(performance.now() - speechStartTs)) : 0;
        const fullText = getBestTranscript();

        if (fullText) {
          const alts = finalAlternatives.length
            ? [
                { transcript: fullText, confidence: finalAlternatives[0]?.confidence || 0.88 },
                ...finalAlternatives.slice(1).map((a) => ({
                  transcript: joinClean(committedPrefix, a.transcript),
                  confidence: a.confidence || 0.84,
                })),
              ]
            : [{ transcript: fullText, confidence: 0.86 }];
          const wordCount = fullText.split(/\s+/).filter(Boolean).length;
          const wpm = Math.round((wordCount / Math.max(1, durationMs / 1000)) * 60);
          playMicDoneChime();
          onResult?.({
            transcript: fullText,
            alternatives: alts,
            confidence: alts[0].confidence || 0.86,
            recordingUrl,
            durationMs,
            wordCount,
            wpm,
          });
        } else if (notifyEmpty) {
          playMicCancelTone();
          onError?.('Chưa nghe rõ giọng nói. Anh nói gần Micro hơn một chút (hoặc dùng nút Bàn phím bên phải) nhé!');
        }
      }
      ended = true;
      onEnd?.();
    };

    const forceResetAndDeliver = () => {
      if (ended || sessionId !== this._listenSessionId) return;
      clearTimers();
      this._recWedged = true;
      this._clearRecognitionHandlers(rec);
      try {
        rec.abort();
      } catch (_) {}
      if (this._sharedRec === rec) this._sharedRec = null;
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this._stopMicCapture().then((recordingUrl) => deliverOnce(recordingUrl, { notifyEmpty: true }));
      } else {
        this._stopMicCapture();
        deliverOnce(null, { notifyEmpty: true });
      }
    };

    const bindHandlers = (targetRec) => {
      targetRec.onstart = () => {
        if (sessionId !== this._listenSessionId) return;
        this.isListening = true;
        if (resumeCount === 0) {
          speechStartTs = performance.now();
          this._setStudioRecordingFlag(true, { mode: isManualMode ? 'manual' : 'smart' });
          playMicStartChime();
        }
      };

      targetRec.onresult = (event) => {
        if (sessionId !== this._listenSessionId) return;
        if (!speechStartTs) speechStartTs = performance.now();
        let interim = '';
        let fullFinal = '';
        for (let i = 0; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            const seg = (res[0]?.transcript || '').trim();
            if (seg) fullFinal += `${fullFinal ? ' ' : ''}${seg}`;
            if (i >= event.resultIndex) {
              finalAlternatives = [];
              for (let j = 0; j < res.length; j++) {
                const tr = (res[j].transcript || '').trim();
                if (tr) {
                  finalAlternatives.push({
                    transcript: fullFinal && j === 0 ? fullFinal : tr,
                    confidence: res[j].confidence || 0.88,
                  });
                }
              }
            }
          } else {
            const seg = res[0]?.transcript || '';
            if (seg) interim += `${interim && !interim.endsWith(' ') && !seg.startsWith(' ') ? ' ' : ''}${seg}`;
          }
        }

        sessionFinal = fullFinal.trim();
        sessionInterim = interim.trim();
        const combined = getBestTranscript();
        if (combined) {
          latestInterim = combined;
          lastSpeechTs = performance.now();
          onInterim?.(latestInterim);
          scheduleAdaptiveSilence(combined);
        }
      };

      targetRec.onerror = (event) => {
        if (sessionId !== this._listenSessionId) return;
        const code = event.error;
        // On iOS/Chrome continuous sessions, transient no-speech before manual stop can safely trigger auto-resume
        if (code === 'no-speech' && !stopRequested && !delivered) {
          const elapsed = performance.now() - speechStartTs;
          const canResume = isManualMode ? resumeCount < 10 && elapsed < 120000 : Boolean(getBestTranscript()) && resumeCount < 3;
          if (canResume) {
            return; // let onend handle seamless resume without erroring out!
          }
        }
        clearTimers();
        this.isListening = false;
        this._setStudioRecordingFlag(false);
        this._stopMicCapture();
        if (code === 'aborted') {
          if (stopRequested && !delivered && getBestTranscript()) {
            deliverOnce(null);
            return;
          }
          delivered = true;
          deliverOnce(null);
          return;
        }
        if (getBestTranscript() && !delivered) {
          deliverOnce(null);
          return;
        }
        let msg = 'Không nghe rõ giọng nói. Anh thử nói gần micro hơn một chút nhé.';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          msg = 'Trình duyệt chưa được cấp quyền Micro. Anh hãy nhấn biểu tượng ổ khóa / AA trên thanh địa chỉ và chọn "Cho phép Micro".';
        } else if (code === 'no-speech') {
          msg = 'Chưa nghe thấy giọng nói. Anh chạm nút Micro và nói luôn nhé!';
        } else if (code === 'network') {
          msg = 'Nhận diện giọng nói cần kết nối mạng ổn định trên Chrome/Safari.';
        }
        playMicCancelTone();
        delivered = true;
        onError?.(msg);
        deliverOnce(null);
      };

      targetRec.onend = () => {
        if (sessionId !== this._listenSessionId || ended) return;

        // Bank everything spoken in this segment before deciding whether to resume or finalize
        const segText = joinClean(sessionFinal, sessionInterim);
        if (segText) {
          committedPrefix = joinClean(committedPrefix, segText);
          latestInterim = committedPrefix;
          sessionFinal = '';
          sessionInterim = '';
        }

        // Seamless auto-resume when iOS Safari stops prematurely mid-sentence!
        const now = performance.now();
        const elapsedTotal = now - speechStartTs;
        const sinceLastWord = lastSpeechTs ? now - lastSpeechTs : elapsedTotal;
        const wc = committedPrefix.split(/\s+/).filter(Boolean).length;
        const graceLimit = isManualMode ? 120000 : wc <= 2 ? Math.max(baseSilenceMs, shortGraceMs) : baseSilenceMs;
        const maxResumes = isManualMode ? 10 : 4;
        const shouldResume =
          !stopRequested &&
          !delivered &&
          resumeCount < maxResumes &&
          elapsedTotal < 120000 &&
          (isManualMode || (committedPrefix ? sinceLastWord < graceLimit - 250 : elapsedTotal < 6500));

        if (shouldResume) {
          resumeCount += 1;
          resumeTimer = setTimeout(() => {
            resumeTimer = null;
            if (stopRequested || delivered || ended || sessionId !== this._listenSessionId) return;
            try {
              rec.start();
              if (committedPrefix) scheduleAdaptiveSilence(committedPrefix);
            } catch (_) {
              // If iOS blocks auto-restart, cleanly deliver what anh already spoke
              if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
                this._stopMicCapture().then((recordingUrl) => deliverOnce(recordingUrl, { notifyEmpty: true }));
              } else {
                deliverOnce(null, { notifyEmpty: true });
              }
            }
          }, 80);
          return;
        }

        clearTimers();
        this.isListening = false;
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
          this._stopMicCapture().then((recordingUrl) => {
            deliverOnce(recordingUrl, { notifyEmpty: true });
          });
        } else {
          deliverOnce(null, { notifyEmpty: true });
        }
      };
    };

    this.recognition = rec;
    this._activeFlushStop = () => {
      if (ended || sessionId !== this._listenSessionId) return;
      if (stopRequested) {
        forceResetAndDeliver();
        return;
      }
      stopRequested = true;
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
          this._stopMicCapture().then((recordingUrl) => deliverOnce(recordingUrl, { notifyEmpty: true }));
        } else {
          deliverOnce(null, { notifyEmpty: true });
        }
        return;
      }
      try {
        rec.stop();
      } catch (_) {
        forceResetAndDeliver();
        return;
      }
      if (!flushTimer) {
        const waitMs = getBestTranscript() ? 160 : 500;
        flushTimer = setTimeout(() => {
          flushTimer = null;
          forceResetAndDeliver();
        }, waitMs);
      }
    };

    this._activeAbortStop = () => {
      delivered = true;
      ended = true;
      stopRequested = true;
      clearTimers();
      this._setStudioRecordingFlag(false);
      this._clearRecognitionHandlers(rec);
      try {
        rec.abort();
      } catch (_) {}
      this._recWedged = true;
      if (this._sharedRec === rec) this._sharedRec = null;
      if (this.recognition === rec) this.recognition = null;
      this.isListening = false;
      this._stopMicCapture();
    };

    bindHandlers(rec);

    // Khởi động SpeechRecognition ĐỒNG BỘ ngay trong thao tác chạm (0ms delay, không bị iOS chặn user gesture!)
    try {
      this.isListening = true;
      rec.start();
    } catch (_) {
      // Nếu instance tái sử dụng bị kẹt trên Safari/iOS, tạo instance mới và thử lại 1 lần
      this._clearRecognitionHandlers(rec);
      try {
        rec.abort();
      } catch (_e) {}
      this._sharedRec = this._createRecognitionInstance(SpeechRec);
      rec = this._sharedRec;
      this._recWedged = false;
      bindHandlers(rec);
      this.recognition = rec;
      try {
        this.isListening = true;
        rec.start();
      } catch (_e2) {
        this._clearRecognitionHandlers(rec);
        this._sharedRec = null;
        this.recognition = null;
        this._activeFlushStop = null;
        this._activeAbortStop = null;
        this.isListening = false;
        this._stopMicCapture();
        onError?.('Không thể khởi động Micro. Anh thử chạm lại nhé.');
        return false;
      }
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
    this._listenSessionId += 1;
    if (typeof this._activeAbortStop === 'function') {
      const fn = this._activeAbortStop;
      this._activeAbortStop = null;
      this._activeFlushStop = null;
      fn();
      return;
    }
    this._activeFlushStop = null;
    if (this.recognition) {
      const oldRec = this.recognition;
      this.recognition = null;
      this._clearRecognitionHandlers(oldRec);
      try {
        oldRec.abort();
      } catch (_) {}
      this._recWedged = true;
      if (this._sharedRec === oldRec) this._sharedRec = null;
    }
    this.isListening = false;
  }

  stopListening({ abort = false } = {}) {
    if (abort) {
      this._abortActiveRecognitionOnly();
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
      } catch (_) {}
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
    this.playRecordingUrl(src, { onEnd });
    return this._sharedAudioEl;
  }
}

export const speechEngine = new SpeechEngine();

