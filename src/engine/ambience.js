// USpeak Daily — Real-World Acoustic Ambience Synthesizer (100% Web Audio API, zero external MP3s)
// Helps train ears to understand natural American English in meetings, cafes, and airports.

export const AMBIENCE_PRESETS = [
  { id: 'quiet', label: '🔇 Phòng thu (Yên tĩnh)', desc: 'Âm thanh sạch hoàn toàn để bắt từng âm vị' },
  { id: 'meeting', label: '🏢 Phòng họp', desc: 'Tiếng điều hòa & không gian phòng họp thực tế' },
  { id: 'cafe', label: '☕ Quán cà phê', desc: 'Tiếng nền quán cà phê ấm nhẹ như khi tiếp khách' },
  { id: 'airport', label: '✈️ Sân bay / Đường phố', desc: 'Tiếng ồn rộng thử thách độ "lì đòn" của tai' },
];

class AmbienceEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sourceNode = null;
    this.modOsc = null;
    this.currentMode = 'quiet';
    this.isPlaying = false;
  }

  _ensureCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _createNoiseBuffer(ctx, type = 'pink') {
    const length = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const out = buffer.getChannelData(0);

    if (type === 'brown') {
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        out[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = out[i];
        out[i] *= 2.8;
      }
    } else {
      // Warm pink noise (Paul Kellet's filter)
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.09;
        b6 = white * 0.115926;
      }
    }
    return buffer;
  }

  start(mode = 'meeting') {
    this.stop();
    this.currentMode = mode;
    if (!mode || mode === 'quiet') return;

    const ctx = this._ensureCtx();
    if (!ctx) return;

    const source = ctx.createBufferSource();
    source.buffer = this._createNoiseBuffer(ctx, mode === 'meeting' ? 'brown' : 'pink');
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    let targetGain = 0.05;
    if (mode === 'meeting') {
      filter.type = 'lowpass';
      filter.frequency.value = 360;
      targetGain = 0.065;
    } else if (mode === 'cafe') {
      filter.type = 'bandpass';
      filter.frequency.value = 780;
      filter.Q.value = 0.65;
      targetGain = 0.095;
    } else if (mode === 'airport') {
      filter.type = 'bandpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.45;
      targetGain = 0.11;
    }

    // Subtle slow volume modulation so cafe/airport feels organically alive
    if (mode === 'cafe' || mode === 'airport') {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = mode === 'cafe' ? 0.32 : 0.18;
      lfoGain.gain.value = targetGain * 0.25;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();
      this.modOsc = lfo;
    }

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(targetGain, ctx.currentTime + 0.35);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();

    this.sourceNode = source;
    this.masterGain = gain;
    this.isPlaying = true;
  }

  stop() {
    if (this.modOsc) {
      try { this.modOsc.stop(); } catch (_) {}
      this.modOsc = null;
    }
    if (this.sourceNode) {
      try { this.sourceNode.stop(); } catch (_) {}
      this.sourceNode = null;
    }
    if (this.masterGain) {
      try { this.masterGain.disconnect(); } catch (_) {}
      this.masterGain = null;
    }
    this.isPlaying = false;
  }
}

export const ambienceEngine = new AmbienceEngine();
