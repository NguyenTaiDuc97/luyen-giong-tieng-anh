// USpeak Daily — Crisp Web Audio API Sound Effects for Speak-To-Pass Game (zero external files)

let ctx = null;

function getCtx() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function playTone(freq, startOffset, duration, type = 'sine', peakGain = 0.14) {
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime + startOffset;
  const osc = ac.createOscillator();
  const gain = ac.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ac.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playPassFanfare() {
  // Uplifting major triad chime (C5 -> E5 -> G5 -> C6)
  playTone(523.25, 0, 0.18, 'triangle', 0.14);
  playTone(659.25, 0.09, 0.2, 'triangle', 0.14);
  playTone(783.99, 0.18, 0.24, 'triangle', 0.15);
  playTone(1046.5, 0.28, 0.36, 'sine', 0.16);
}

export function playFailTone() {
  // Gentle low "try again" double pulse
  playTone(260, 0, 0.16, 'sine', 0.12);
  playTone(215, 0.14, 0.22, 'sine', 0.11);
}

export function playUnlockClick() {
  playTone(698.46, 0, 0.1, 'sine', 0.08);
}

let alarmIntervalId = null;

export function playAlarmChime() {
  // Crisp, pleasant morning/study alarm arpeggio (E5 -> G#5 -> B5 -> E6, twice)
  playTone(659.25, 0.0, 0.16, 'triangle', 0.18);
  playTone(830.61, 0.11, 0.16, 'triangle', 0.18);
  playTone(987.77, 0.22, 0.18, 'triangle', 0.19);
  playTone(1318.51, 0.34, 0.3, 'sine', 0.2);

  playTone(659.25, 0.78, 0.16, 'triangle', 0.18);
  playTone(830.61, 0.89, 0.16, 'triangle', 0.18);
  playTone(987.77, 1.0, 0.18, 'triangle', 0.19);
  playTone(1318.51, 1.12, 0.34, 'sine', 0.2);
}

export function startAlarmLoop() {
  stopAlarmLoop();
  playAlarmChime();
  alarmIntervalId = setInterval(() => {
    playAlarmChime();
  }, 2200);
}

export function stopAlarmLoop() {
  if (alarmIntervalId) {
    clearInterval(alarmIntervalId);
    alarmIntervalId = null;
  }
}

