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

// Subtle Apple/ELSA-style studio earcons for voice recording (zero harshness, 100% Web Audio)
export function playMicStartChime() {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(12);
    playTone(587.33, 0, 0.075, 'sine', 0.075); // D5
    playTone(880.0, 0.055, 0.11, 'sine', 0.085); // A5
  } catch (_) {}
}

export function playMicDoneChime() {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(15);
    playTone(783.99, 0, 0.07, 'sine', 0.075); // G5
    playTone(1046.5, 0.05, 0.11, 'sine', 0.08); // C6
  } catch (_) {}
}

export function playMicCancelTone() {
  try {
    playTone(349.23, 0, 0.08, 'sine', 0.055); // F4
  } catch (_) {}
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

// ==================== IMMERSION STUDIO v52 MUSICAL EARCONS ====================
const PENTATONIC_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export function playComboChime(comboCount = 1) {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([12, 24, 18]);
    }
    const step = Math.min(PENTATONIC_SCALE.length - 3, Math.max(0, (Number(comboCount) || 1) - 1));
    const n1 = PENTATONIC_SCALE[step];
    const n2 = PENTATONIC_SCALE[step + 1];
    const n3 = PENTATONIC_SCALE[step + 2];
    playTone(n1, 0, 0.14, 'triangle', 0.12);
    playTone(n1 * 2, 0, 0.12, 'sine', 0.035);
    playTone(n2, 0.065, 0.16, 'triangle', 0.13);
    playTone(n3, 0.13, 0.28, 'sine', 0.14);
    playTone(n3 * 2, 0.13, 0.22, 'sine', 0.04);
  } catch (_) {}
}

export function playCountdownBeat(isGo = false) {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(isGo ? 18 : 8);
    }
    if (isGo) {
      playTone(880.0, 0, 0.14, 'sine', 0.11);
      playTone(1318.51, 0.015, 0.16, 'sine', 0.07);
    } else {
      playTone(330.0, 0, 0.07, 'triangle', 0.09);
    }
  } catch (_) {}
}

export function playEpisodeCompleteFanfare() {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([18, 30, 18, 30, 28]);
    }
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, idx) => {
      const start = idx * 0.085;
      const dur = idx === notes.length - 1 ? 0.52 : 0.22;
      playTone(freq, start, dur, idx === notes.length - 1 ? 'sine' : 'triangle', 0.13);
      playTone(freq * 2, start, dur * 0.75, 'sine', 0.035);
    });
  } catch (_) {}
}

export function playSoftTap() {
  try {
    playTone(440.0, 0, 0.045, 'sine', 0.04);
  } catch (_) {}
}


