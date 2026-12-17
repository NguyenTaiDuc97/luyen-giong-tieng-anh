// USpeak Daily — American English (en-US) Voice Synthesis, Speech Recognition & Live Waveform Engine

const US_VOICE_PRIORITY = [
  /Google US English/i,
  /Microsoft Aria Online/i,
  /Microsoft Jenny Online/i,
  /Microsoft Guy Online/i,
  /Microsoft Ana Online/i,
  /Ava.*Premium|Ava.*Enhanced|Ava/i,
  /Samantha.*Enhanced|Samantha/i,
  /Allison/i,
  /Alex/i,
  /Zira/i,
  /David/i,
  /en[-_]US/i,
];

class SpeechEngine {
  constructor() {
    this.voices = [];
    this.usVoices = [];
    this.selectedVoiceName = null;
    this.isSpeaking = false;
    this.isListening = false;
    this.recognition = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.lastRecordingUrl = null;
    this.audioCtx = null;
    this.analyser = null;
    this.micStream = null;
    this.waveAnimId = null;
    this.onVoicesReadyCallbacks = [];

    if ('speechSynthesis' in window) {
      this._loadVoices();
      window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
    }
  }

  _loadVoices() {
    const all = window.speechSynthesis.getVoices() || [];
    if (!all.length) return;
    this.voices = all;

    // Filter en-US voices (with en fallback if device has no explicit en-US tag)
    let us = all.filter((v) => /^en[-_]US/i.test(v.lang));
    if (!us.length) {
      us = all.filter((v) => /^en/i.test(v.lang));
    }

    // Rank by naturalness & American clarity
    us.sort((a, b) => {
      const rank = (v) => {
        const idx = US_VOICE_PRIORITY.findIndex((rx) => rx.test(v.name) || rx.test(v.lang));
        return idx === -1 ? 99 : idx;
      };
      return rank(a) - rank(b);
    });

    this.usVoices = us;
    if (!this.selectedVoiceName && us.length) {
      this.selectedVoiceName = us[0].name;
    }

    this.onVoicesReadyCallbacks.forEach((cb) => cb(this.usVoices));
  }

  onVoicesReady(cb) {
    this.onVoicesReadyCallbacks.push(cb);
    if (this.usVoices.length) cb(this.usVoices);
  }

  getUSVoices() {
    return this.usVoices;
  }

  setVoiceByName(name) {
    if (!name) return;
    this.selectedVoiceName = name;
  }

  getActiveVoice() {
    if (!this.usVoices.length) this._loadVoices();
    const match = this.usVoices.find((v) => v.name === this.selectedVoiceName);
    return match || this.usVoices[0] || null;
  }

  stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
  }

  speak(text, { rate = 0.96, pitch = 1.0, onStart, onEnd, onError } = {}) {
    if (!('speechSynthesis' in window)) {
      if (onError) onError('Trình duyệt không hỗ trợ đọc giọng nói.');
      return;
    }
    this.stopSpeaking();

    const cleanText = String(text || '').trim();
    if (!cleanText) return;

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'en-US';
    utter.rate = rate;
    utter.pitch = pitch;

    const voice = this.getActiveVoice();
    if (voice) {
      utter.voice = voice;
    }

    utter.onstart = () => {
      this.isSpeaking = true;
      if (onStart) onStart();
    };
    utter.onend = () => {
      this.isSpeaking = false;
      if (onEnd) onEnd();
    };
    utter.onerror = (e) => {
      this.isSpeaking = false;
      if (onError) onError(e);
    };

    // Chrome bug workaround: brief resume before speak
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utter);
  }

  speakSlow(text, callbacks = {}) {
    this.speak(text, { rate: 0.7, pitch: 1.0, ...callbacks });
  }

  supportsRecognition() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  async startListening({ canvas = null, onInterim, onResult, onError, onEnd } = {}) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (onError) {
        onError('Trình duyệt này chưa hỗ trợ nhận diện giọng nói trực tiếp. Anh hãy mở bằng Chrome, Edge hoặc Safari nhé — hoặc dùng ô gõ câu bên dưới để chấm điểm!');
      }
      return false;
    }

    this.stopSpeaking();
    this.stopListening();

    // Start microphone waveform + MediaRecorder for "Compare your voice vs Native US"
    await this._startMicCapture(canvas);

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 5;

    let finalAlternatives = [];
    let latestInterim = '';

    rec.onstart = () => {
      this.isListening = true;
    };

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          finalAlternatives = [];
          for (let j = 0; j < res.length; j++) {
            finalAlternatives.push({
              transcript: res[j].transcript.trim(),
              confidence: res[j].confidence || 0.85,
            });
          }
        } else {
          interim += res[0].transcript;
        }
      }
      if (interim) {
        latestInterim = interim.trim();
        if (onInterim) onInterim(latestInterim);
      }
    };

    rec.onerror = (event) => {
      const code = event.error;
      let msg = 'Không nghe rõ giọng nói. Anh thử nói gần micro hơn một chút nhé.';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        msg = 'Trình duyệt chưa được cấp quyền Micro. Anh hãy nhấn biểu tượng ổ khóa trên thanh địa chỉ và chọn "Cho phép Micro".';
      } else if (code === 'no-speech') {
        msg = 'Chưa nghe thấy giọng nói. Anh nhấn nút Micro và đọc to rõ câu tiếng Anh nhé!';
      } else if (code === 'network') {
        msg = 'Nhận diện giọng nói cần kết nối mạng ổn định trên Chrome/Safari.';
      }
      if (code !== 'aborted' && onError) {
        onError(msg);
      }
    };

    rec.onend = () => {
      this.isListening = false;
      this._stopMicCapture().then((recordingUrl) => {
        if (finalAlternatives.length) {
          if (onResult) {
            onResult({
              transcript: finalAlternatives[0].transcript,
              alternatives: finalAlternatives,
              recordingUrl,
            });
          }
        } else if (latestInterim) {
          if (onResult) {
            onResult({
              transcript: latestInterim,
              alternatives: [{ transcript: latestInterim, confidence: 0.78 }],
              recordingUrl,
            });
          }
        }
        if (onEnd) onEnd();
      });
    };

    this.recognition = rec;
    try {
      rec.start();
      return true;
    } catch (err) {
      this._stopMicCapture();
      if (onError) onError('Không thể khởi động Micro. Anh thử lại nhé.');
      return false;
    }
  }

  stopListening() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (_) {
        // ignore
      }
      this.recognition = null;
    }
    this.isListening = false;
  }

  async _startMicCapture(canvas) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.micStream = stream;

      // Record user voice for side-by-side playback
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

      // Live audio waveform visualization
      if (canvas) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.audioCtx = new AudioCtx();
          const source = this.audioCtx.createMediaStreamSource(stream);
          this.analyser = this.audioCtx.createAnalyser();
          this.analyser.fftSize = 128;
          source.connect(this.analyser);
          this._drawWaveform(canvas);
        }
      }
    } catch (_) {
      // Mic visualization optional if recognition still runs or permission denied
    }
  }

  _drawWaveform(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx || !this.analyser) return;
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!this.analyser) return;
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
      if (this.audioCtx) {
        try {
          this.audioCtx.close();
        } catch (_) {}
        this.audioCtx = null;
        this.analyser = null;
      }

      const finishStream = () => {
        if (this.micStream) {
          this.micStream.getTracks().forEach((t) => t.stop());
          this.micStream = null;
        }
      };

      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        const mr = this.mediaRecorder;
        this.mediaRecorder = null;
        mr.onstop = () => {
          finishStream();
          if (this.recordedChunks.length) {
            if (this.lastRecordingUrl) URL.revokeObjectURL(this.lastRecordingUrl);
            const blob = new Blob(this.recordedChunks, { type: mr.mimeType || 'audio/webm' });
            this.lastRecordingUrl = URL.createObjectURL(blob);
            resolve(this.lastRecordingUrl);
          } else {
            resolve(null);
          }
        };
        try {
          mr.stop();
        } catch (_) {
          finishStream();
          resolve(null);
        }
      } else {
        finishStream();
        resolve(null);
      }
    });
  }

  playUserRecording(url) {
    const src = url || this.lastRecordingUrl;
    if (!src) return null;
    const audio = new Audio(src);
    audio.play().catch(() => {});
    return audio;
  }
}

export const speechEngine = new SpeechEngine();
