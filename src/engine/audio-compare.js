// USpeak Daily — A/B Voice Waveform & American Stress Curve Comparator
// Extracts real amplitude envelopes from recorded user audio and aligns them visually with American sentence stress peaks.

const FUNCTION_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'for', 'with', 'by', 'from', 'as', 'is', 'am', 'are', 'was', 'were',
  'be', 'been', 'it', 'we', 'i', 'you', 'he', 'she', 'they', 'our', 'my', 'your', 'and', 'or', 'but', 'that', 'this',
  'can', 'will', 'would', 'should', 'have', 'has', 'had', 'do', 'does', 'did',
]);

// Build a natural American rhythm & stress envelope (48 bins) where content words rise cleanly and function words reduce
export function buildNativeStressCurve(targetText, bins = 48) {
  const words = String(targetText || '')
    .replace(/[^a-zA-Z0-9'\s-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!words.length) return new Array(bins).fill(0.35);

  const curve = new Array(bins).fill(0.14);
  const perWord = bins / words.length;
  const isQuestion = String(targetText || '').trim().endsWith('?');

  words.forEach((raw, idx) => {
    const clean = raw.toLowerCase();
    const isContent = !FUNCTION_WORDS.has(clean) || clean.length >= 5;
    const baseAmp = isContent ? 0.84 : 0.36;
    const start = Math.floor(idx * perWord);
    const end = Math.min(bins - 1, Math.ceil((idx + 1) * perWord) - 1);
    const span = Math.max(1, end - start);

    for (let i = start; i <= end; i++) {
      const t = (i - start) / span; // 0..1 within word
      // American primary stress leans slightly earlier on content words, rising at end for yes/no questions
      const peakPos = idx === words.length - 1 && isQuestion ? 0.72 : 0.38;
      const bell = Math.exp(-Math.pow((t - peakPos) / 0.38, 2));
      const val = Math.min(0.98, 0.14 + baseAmp * bell);
      curve[i] = Math.max(curve[i], val);
    }
  });

  return curve;
}

// Decode user's real recorded audio URL/Blob into a normalized 48-bin amplitude envelope
export async function extractAudioEnvelope(audioUrl, bins = 48) {
  if (!audioUrl) return null;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    const res = await fetch(audioUrl);
    const arrayBuf = await res.arrayBuffer();
    const ctx = new AudioCtx();
    const audioBuf = await ctx.decodeAudioData(arrayBuf);
    const channel = audioBuf.getChannelData(0);
    ctx.close().catch(() => {});

    if (!channel || !channel.length) return null;

    // Trim leading/trailing silence so user curve aligns cleanly with native target
    let first = 0;
    let last = channel.length - 1;
    const threshold = 0.015;
    while (first < last && Math.abs(channel[first]) < threshold) first++;
    while (last > first && Math.abs(channel[last]) < threshold) last--;
    if (last - first < bins) {
      first = 0;
      last = channel.length - 1;
    }

    const sliceLen = Math.max(1, last - first);
    const step = Math.max(1, Math.floor(sliceLen / bins));
    const envelope = [];
    let maxVal = 0.001;

    for (let b = 0; b < bins; b++) {
      const start = first + b * step;
      const end = Math.min(last, start + step);
      let sumSq = 0;
      let count = 0;
      for (let i = start; i < end; i++) {
        sumSq += channel[i] * channel[i];
        count++;
      }
      const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
      envelope.push(rms);
      if (rms > maxVal) maxVal = rms;
    }

    return envelope.map((v) => Math.max(0.12, Math.min(0.96, v / maxVal)));
  } catch (_) {
    return null;
  }
}

// Fallback visual envelope when user practiced via keyboard/text without mic capture
export function buildSimulatedUserCurve(targetCurve, overallScore = 80) {
  const factor = Math.max(0.45, Math.min(1.0, overallScore / 100));
  return targetCurve.map((v, i) => {
    const jitter = Math.sin(i * 0.9) * (1 - factor) * 0.25;
    return Math.max(0.14, Math.min(0.95, v * (0.65 + 0.35 * factor) + jitter));
  });
}

// Render crisp dual-track A/B Comparison Canvas (Top = Native US Stress Rhythm, Bottom = User Voice)
export function drawABComparisonCanvas(canvas, { targetText, userEnvelope = null, overallScore = 82 } = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 320;
  const h = canvas.clientHeight || 104;
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const bins = 48;
  const nativeCurve = buildNativeStressCurve(targetText, bins);
  const userCurve = userEnvelope && userEnvelope.length === bins ? userEnvelope : buildSimulatedUserCurve(nativeCurve, overallScore);

  const midY = h / 2;
  const maxBarH = midY - 12;
  const slotW = w / bins;
  const barW = Math.max(2, slotW - 2.2);

  // Center horizon line
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, midY);
  ctx.lineTo(w, midY);
  ctx.stroke();

  // Top track: Native US Stress Curve (Sky Blue -> Indigo)
  for (let i = 0; i < bins; i++) {
    const x = i * slotW + 1;
    const bh = Math.max(3, nativeCurve[i] * maxBarH);
    ctx.fillStyle = nativeCurve[i] > 0.65 ? '#38bdf8' : 'rgba(56, 189, 248, 0.45)';
    ctx.beginPath();
    ctx.roundRect(x, midY - bh - 2, barW, bh, 2);
    ctx.fill();
  }

  // Bottom track: User Recorded Voice (Emerald if >=80, Coral otherwise)
  const userStrong = overallScore >= 80 ? '#34d399' : '#fb7185';
  const userSoft = overallScore >= 80 ? 'rgba(52, 211, 153, 0.48)' : 'rgba(251, 113, 133, 0.48)';
  for (let i = 0; i < bins; i++) {
    const x = i * slotW + 1;
    const bh = Math.max(3, userCurve[i] * maxBarH);
    ctx.fillStyle = userCurve[i] > 0.6 ? userStrong : userSoft;
    ctx.beginPath();
    ctx.roundRect(x, midY + 2, barW, bh, 2);
    ctx.fill();
  }
}
