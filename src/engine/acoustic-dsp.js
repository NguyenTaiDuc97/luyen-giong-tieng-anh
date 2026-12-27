// USpeak & HuaSpeak — Real Client-Side Acoustic DSP Engine
// Zero API cost · Zero quota limit · Runs 100% locally on iPhone Safari PWA
// Algorithms:
//  1. Adaptive RMS Silence Trimming & Hesitation Pause Detector
//  2. YIN Fundamental Frequency (F0) Pitch Tracker (75Hz–420Hz) + Parabolic Interpolation
//  3. Pre-Emphasis High-Frequency Energy (>3.5kHz) & Zero-Crossing Rate (Ending Sounds & Aspiration)
//  4. EN Vietnamese Ending-Sound & Flat-Intonation Detector
//  5. ZH 4-Tone F0 Contour Matcher (Tones 1/2/3/4/5) + Aspiration Clarity

const CONTOUR_POINTS = 32;

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function median(arr) {
  if (!arr.length) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Downsample mono Float32Array to ~16kHz for fast, crisp DSP on mobile Safari.
 */
export function downsamplePCM(samples, sampleRate, targetRate = 16000) {
  if (!samples || !samples.length) return { samples: new Float32Array(0), sampleRate: targetRate };
  if (sampleRate <= targetRate * 1.1) return { samples, sampleRate };
  const ratio = sampleRate / targetRate;
  const newLen = Math.floor(samples.length / ratio);
  const out = new Float32Array(newLen);
  for (let i = 0; i < newLen; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(samples.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    for (let j = start; j < end; j++) sum += samples[j];
    out[i] = sum / Math.max(1, end - start);
  }
  return { samples: out, sampleRate: targetRate };
}

/**
 * Trim leading/trailing silence and measure internal hesitation pauses (>350ms).
 */
export function trimSilenceAndMeasurePauses(samples, sampleRate) {
  const frameLen = Math.max(160, Math.floor(sampleRate * 0.02)); // 20ms
  const numFrames = Math.floor(samples.length / frameLen);
  if (numFrames < 4) {
    return {
      trimmed: samples,
      speechDurationSec: samples.length / Math.max(1, sampleRate),
      pauseCount: 0,
      pauseRatio: 0,
      peakRms: 0,
    };
  }

  const rmsList = new Float32Array(numFrames);
  let peakRms = 0;
  for (let f = 0; f < numFrames; f++) {
    let sumSq = 0;
    const base = f * frameLen;
    for (let i = 0; i < frameLen; i++) {
      const v = samples[base + i];
      sumSq += v * v;
    }
    const r = Math.sqrt(sumSq / frameLen);
    rmsList[f] = r;
    if (r > peakRms) peakRms = r;
  }

  const thresh = Math.max(0.012, peakRms * 0.11);
  let firstActive = 0;
  while (firstActive < numFrames && rmsList[firstActive] < thresh) firstActive++;
  let lastActive = numFrames - 1;
  while (lastActive > firstActive && rmsList[lastActive] < thresh) lastActive--;

  if (lastActive <= firstActive + 2) {
    return {
      trimmed: samples,
      speechDurationSec: samples.length / Math.max(1, sampleRate),
      pauseCount: 0,
      pauseRatio: 0,
      peakRms,
    };
  }

  // Count internal hesitation pauses >= 340ms (17 frames of 20ms)
  let silentRun = 0;
  let silentFrames = 0;
  let pauseCount = 0;
  const activeSpan = Math.max(1, lastActive - firstActive + 1);
  for (let f = firstActive; f <= lastActive; f++) {
    if (rmsList[f] < thresh * 0.85) {
      silentRun++;
      silentFrames++;
    } else {
      if (silentRun >= 17) pauseCount++;
      silentRun = 0;
    }
  }

  const startSample = Math.max(0, (firstActive - 2) * frameLen);
  const endSample = Math.min(samples.length, (lastActive + 3) * frameLen);
  const trimmed = samples.subarray(startSample, endSample);

  return {
    trimmed,
    speechDurationSec: trimmed.length / sampleRate,
    pauseCount,
    pauseRatio: silentFrames / activeSpan,
    peakRms,
  };
}

/**
 * YIN Pitch Estimator on a single frame. Returns F0 in Hz or 0 if unvoiced.
 */
function yinFramePitch(frame, sampleRate, minHz = 75, maxHz = 420, threshold = 0.16) {
  const half = Math.floor(frame.length / 2);
  const minTau = Math.max(2, Math.floor(sampleRate / maxHz));
  const maxTau = Math.min(half - 1, Math.floor(sampleRate / minHz));
  if (maxTau <= minTau) return 0;

  // Quick RMS gate
  let energy = 0;
  for (let i = 0; i < frame.length; i++) energy += frame[i] * frame[i];
  if (Math.sqrt(energy / frame.length) < 0.01) return 0;

  const diff = new Float32Array(maxTau + 1);
  for (let tau = minTau; tau <= maxTau; tau++) {
    let sum = 0;
    for (let j = 0; j < half; j++) {
      const d = frame[j] - frame[j + tau];
      sum += d * d;
    }
    diff[tau] = sum;
  }

  // Cumulative mean normalized difference (CMND)
  const cmnd = new Float32Array(maxTau + 1);
  cmnd[0] = 1;
  let runningSum = 0;
  for (let tau = 1; tau <= maxTau; tau++) {
    runningSum += diff[tau];
    cmnd[tau] = runningSum > 0 ? (diff[tau] * tau) / runningSum : 1;
  }

  // Find first dip below threshold
  let bestTau = -1;
  for (let tau = minTau; tau <= maxTau; tau++) {
    if (cmnd[tau] < threshold) {
      while (tau + 1 <= maxTau && cmnd[tau + 1] < cmnd[tau]) tau++;
      bestTau = tau;
      break;
    }
  }
  if (bestTau === -1) return 0;

  // Parabolic interpolation around bestTau
  let refinedTau = bestTau;
  if (bestTau > minTau && bestTau < maxTau) {
    const s0 = cmnd[bestTau - 1];
    const s1 = cmnd[bestTau];
    const s2 = cmnd[bestTau + 1];
    const denom = 2 * (2 * s1 - s2 - s0);
    if (Math.abs(denom) > 1e-6) {
      refinedTau = bestTau + (s2 - s0) / denom;
    }
  }

  const hz = sampleRate / refinedTau;
  return hz >= minHz && hz <= maxHz ? hz : 0;
}

/**
 * Extracts normalized F0 pitch contour (in relative semitones) across the utterance.
 */
export function extractPitchContourYIN(samples, sampleRate) {
  const frameSize = sampleRate >= 24000 ? 2048 : 1024;
  const hopSize = Math.floor(frameSize / 3);
  if (samples.length < frameSize) {
    return {
      medianHz: 0,
      minHz: 0,
      maxHz: 0,
      rangeSemitones: 0,
      voicedRatio: 0,
      contour: new Array(CONTOUR_POINTS).fill(0),
      rawFrames: [],
    };
  }

  const rawHz = [];
  for (let pos = 0; pos + frameSize <= samples.length; pos += hopSize) {
    const frame = samples.subarray(pos, pos + frameSize);
    rawHz.push(yinFramePitch(frame, sampleRate));
  }

  // 3-point median smoothing on voiced frames to suppress single-frame octave glitches
  const smoothed = rawHz.map((v, i) => {
    const win = [rawHz[i - 1], v, rawHz[i + 1]].filter((x) => x && x > 0);
    if (!win.length) return 0;
    return v > 0 ? median(win) : 0;
  });

  const voiced = smoothed.filter((x) => x > 0);
  if (voiced.length < 3) {
    return {
      medianHz: 0,
      minHz: 0,
      maxHz: 0,
      rangeSemitones: 0,
      voicedRatio: 0,
      contour: new Array(CONTOUR_POINTS).fill(0),
      rawFrames: smoothed,
    };
  }

  const medHz = median(voiced);
  const sortedVoiced = [...voiced].sort((a, b) => a - b);
  // Use 10th and 90th percentiles to avoid single outlier spikes
  const p10 = sortedVoiced[Math.floor(sortedVoiced.length * 0.1)];
  const p90 = sortedVoiced[Math.min(sortedVoiced.length - 1, Math.floor(sortedVoiced.length * 0.9))];
  const rangeSemitones = p10 > 0 ? 12 * Math.log2(p90 / p10) : 0;

  // Resample to CONTOUR_POINTS in relative semitones (interpolating unvoiced gaps smoothly)
  const semiFrames = smoothed.map((hz) => (hz > 0 ? clamp(12 * Math.log2(hz / medHz), -7, 7) : null));
  // Fill unvoiced gaps via linear interpolation between nearest voiced neighbors
  let lastValid = 0;
  for (let i = 0; i < semiFrames.length; i++) {
    if (semiFrames[i] !== null) {
      lastValid = semiFrames[i];
    } else {
      let nextIdx = i + 1;
      while (nextIdx < semiFrames.length && semiFrames[nextIdx] === null) nextIdx++;
      const nextVal = nextIdx < semiFrames.length ? semiFrames[nextIdx] : lastValid;
      semiFrames[i] = (lastValid + nextVal) / 2;
    }
  }

  const contour = [];
  for (let i = 0; i < CONTOUR_POINTS; i++) {
    const idx = Math.min(semiFrames.length - 1, Math.floor((i / CONTOUR_POINTS) * semiFrames.length));
    contour.push(Number((semiFrames[idx] || 0).toFixed(2)));
  }

  return {
    medianHz: Math.round(medHz),
    minHz: Math.round(p10),
    maxHz: Math.round(p90),
    rangeSemitones: Number(rangeSemitones.toFixed(1)),
    voicedRatio: Number((voiced.length / Math.max(1, smoothed.length)).toFixed(2)),
    contour,
    rawFrames: semiFrames,
  };
}

/**
 * Measures high-frequency energy ratio (via pre-emphasis filter) & Zero-Crossing Rate
 * on N equal segments to detect EN ending consonants (/s,z,t,d,k,p,ch,sh/) and ZH aspiration.
 */
export function extractSpectralSegmentMetrics(samples, sampleRate, segmentCount) {
  const n = Math.max(1, segmentCount);
  const segLen = Math.floor(samples.length / n);
  const metrics = [];

  for (let s = 0; s < n; s++) {
    const start = s * segLen;
    const end = s === n - 1 ? samples.length : (s + 1) * segLen;
    const seg = samples.subarray(start, end);
    if (seg.length < 16) {
      metrics.push({ rms: 0, tailHfRatio: 0, headHfRatio: 0, tailZcr: 0, headZcr: 0 });
      continue;
    }

    const calcBand = (slice) => {
      if (slice.length < 4) return { rms: 0, hfRatio: 0, zcr: 0 };
      let totalE = 0;
      let hfE = 0;
      let zc = 0;
      for (let i = 1; i < slice.length; i++) {
        const cur = slice[i];
        const prev = slice[i - 1];
        totalE += cur * cur;
        const diff = cur - 0.97 * prev; // High-pass pre-emphasis
        hfE += diff * diff;
        if ((cur >= 0 && prev < 0) || (cur < 0 && prev >= 0)) zc++;
      }
      const rms = Math.sqrt(totalE / slice.length);
      const hfRatio = totalE > 1e-8 ? hfE / totalE : 0;
      const zcr = zc / slice.length;
      return { rms, hfRatio, zcr };
    };

    const headEnd = Math.max(4, Math.floor(seg.length * 0.38));
    const tailStart = Math.max(0, Math.floor(seg.length * 0.62));
    const whole = calcBand(seg);
    const head = calcBand(seg.subarray(0, headEnd));
    const tail = calcBand(seg.subarray(tailStart));

    metrics.push({
      rms: whole.rms,
      headHfRatio: head.hfRatio,
      tailHfRatio: tail.hfRatio,
      headZcr: head.zcr,
      tailZcr: tail.zcr,
    });
  }
  return metrics;
}

// ==================== ENGLISH ACOUSTIC ANALYZER ====================
const EN_ENDING_SOUND_RE = /(s|z|t|d|k|p|f|v|ch|sh|th|ge|ce|x|ed|es)$/i;
const EN_FUNCTION_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'for', 'with', 'by', 'is', 'are', 'am',
  'was', 'were', 'be', 'been', 'will', 'would', 'could', 'should', 'can', 'if', 'and', 'or',
  'that', 'this', 'it', 'we', 'i', 'you', 'our', 'your', 'my', 'us', 'as', 'from', 'into',
]);

function detectEndingLabel(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (/(ch|tch)$/.test(w)) return '/tʃ/';
  if (/sh$/.test(w)) return '/ʃ/';
  if (/th$/.test(w)) return '/θ/';
  if (/(ce|se|ss|s|x)$/.test(w)) return '/s-z/';
  if (/(t|te)$/.test(w)) return '/t/';
  if (/(d|de|ed)$/.test(w)) return '/d/';
  if (/(k|ke|ck)$/.test(w)) return '/k/';
  if (/(p|pe)$/.test(w)) return '/p/';
  if (/(f|fe|ve|v)$/.test(w)) return '/f-v/';
  if (/ge$/.test(w)) return '/dʒ/';
  return null;
}

function buildEnglishReferenceContour(targetText) {
  const isQuestion = /\?\s*$/.test(targetText.trim());
  const words = targetText
    .replace(/[^a-zA-Z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const contour = [];
  for (let i = 0; i < CONTOUR_POINTS; i++) {
    const pos = i / Math.max(1, CONTOUR_POINTS - 1);
    const wIdx = Math.min(words.length - 1, Math.floor(pos * words.length));
    const w = (words[wIdx] || '').toLowerCase();
    const isContent = w.length >= 4 && !EN_FUNCTION_WORDS.has(w);
    // Natural American declination curve + content word peaks + question/statement tail
    let base = 1.4 - pos * 2.2;
    if (isContent) base += 1.6 * Math.sin(((pos * words.length) % 1) * Math.PI);
    if (isQuestion && pos > 0.8) base += (pos - 0.8) * 14;
    if (!isQuestion && pos > 0.85) base -= (pos - 0.85) * 8;
    contour.push(Number(clamp(base, -4.5, 4.5).toFixed(2)));
  }
  return contour;
}

export function analyzeEnglishAcoustics({ samples, sampleRate, targetText, spokenText }) {
  const targetWords = String(targetText || '')
    .replace(/[^a-zA-Z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const spokenSet = new Set(
    String(spokenText || '')
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean)
  );

  const hasPcm = Boolean(samples && samples.length > 800);
  const refContour = buildEnglishReferenceContour(targetText || '');

  let pitch = {
    medianHz: 0,
    minHz: 0,
    maxHz: 0,
    rangeSemitones: 0,
    voicedRatio: 0,
    contour: new Array(CONTOUR_POINTS).fill(0),
  };
  let pauseInfo = { speechDurationSec: 0, pauseCount: 0, pauseRatio: 0 };
  let segMetrics = [];

  if (hasPcm) {
    const ds = downsamplePCM(samples, sampleRate, 16000);
    pauseInfo = trimSilenceAndMeasurePauses(ds.samples, ds.sampleRate);
    pitch = extractPitchContourYIN(pauseInfo.trimmed, ds.sampleRate);
    segMetrics = extractSpectralSegmentMetrics(pauseInfo.trimmed, ds.sampleRate, Math.max(1, targetWords.length));
  }

  const avgTailHf = segMetrics.length
    ? segMetrics.reduce((a, m) => a + m.tailHfRatio, 0) / segMetrics.length
    : 0.25;

  const wordBreakdown = [];
  let matchedWords = 0;
  let endingTargets = 0;
  let endingClear = 0;
  const tips = [];

  targetWords.forEach((rawWord, idx) => {
    const clean = rawWord.toLowerCase().replace(/[^a-z0-9']/g, '');
    const inStt = spokenSet.has(clean);
    if (inStt) matchedWords++;

    const endingLbl = EN_ENDING_SOUND_RE.test(clean) && clean.length >= 3 ? detectEndingLabel(clean) : null;
    const seg = segMetrics[idx];
    let status = inStt ? 'good' : 'bad';
    let note = inStt ? 'Chuẩn' : 'Chưa rõ / bị lướt';

    if (endingLbl) {
      endingTargets++;
      // If we have real PCM, verify high-frequency tail clarity (catches Vietnamese dropped ending sounds even when STT auto-corrected!)
      const hasCrispTail = !hasPcm
        ? inStt
        : seg && (seg.tailHfRatio >= Math.max(0.14, avgTailHf * 0.58) || seg.tailZcr >= 0.085);

      if (hasCrispTail && inStt) {
        endingClear++;
      } else if (inStt && hasPcm && !hasCrispTail) {
        status = 'warn';
        note = `Hơi nuốt âm cuối ${endingLbl}`;
        if (tips.length < 3) {
          tips.push(`Từ “${rawWord}”: bật rõ âm cuối ${endingLbl} để tránh bị nuốt đuôi.`);
        }
      } else if (!inStt) {
        note = `Thiếu hoặc mất âm ${endingLbl}`;
        if (tips.length < 3) {
          tips.push(`Từ “${rawWord}”: đọc chậm lại và giữ rõ âm ${endingLbl}.`);
        }
      }
    }

    wordBreakdown.push({ word: rawWord, status, note, endingLbl });
  });

  const wordAccuracyScore = targetWords.length
    ? clamp(Math.round((matchedWords / targetWords.length) * 100), 25, 100)
    : 75;

  const endingClarityScore = endingTargets
    ? clamp(Math.round((endingClear / endingTargets) * 100), 35, 100)
    : wordAccuracyScore;

  // Intonation score from real F0 dynamic range (natural American speech is ~4.5–9.5 semitones)
  let intonationScore = 76;
  if (hasPcm && pitch.voicedRatio > 0.15) {
    const r = pitch.rangeSemitones;
    if (r >= 4.2 && r <= 11.5) intonationScore = clamp(Math.round(82 + Math.min(18, (r - 3.5) * 3.2)), 82, 98);
    else if (r < 4.2) {
      intonationScore = clamp(Math.round(52 + r * 7.5), 48, 80);
      if (r < 3.4) {
        tips.unshift(`Ngữ điệu hơi đều (${r} bán cung) — nhấn cao giọng rõ hơn vào từ khóa chính.`);
      }
    } else {
      intonationScore = 84;
    }
  }

  // Fluency score from real pause ratio & hesitation count
  let fluencyScore = 82;
  if (hasPcm && pauseInfo.speechDurationSec > 0.4) {
    const penalty = pauseInfo.pauseCount * 9 + Math.max(0, pauseInfo.pauseRatio - 0.22) * 85;
    fluencyScore = clamp(Math.round(96 - penalty), 45, 98);
    if (pauseInfo.pauseCount >= 2) {
      tips.push(`Có ${pauseInfo.pauseCount} nhịp ngập ngừng giữa câu — thử nối cụm liền hơi hơn.`);
    }
  }

  const overallScore = clamp(
    Math.round(wordAccuracyScore * 0.42 + endingClarityScore * 0.24 + intonationScore * 0.19 + fluencyScore * 0.15),
    30,
    99
  );

  if (!tips.length) {
    tips.push('🔥 Âm cuối bật rõ và đường ngữ điệu lên xuống tự nhiên kiểu Mỹ!');
  }

  return {
    lang: 'en',
    acousticMode: hasPcm ? 'real-dsp' : 'text-fallback',
    overallScore,
    metrics: [
      { label: 'Độ rõ âm cuối', score: endingClarityScore, detail: endingTargets ? `${endingClear}/${endingTargets} từ rõ đuôi` : 'Tốt' },
      { label: 'Ngữ điệu F0', score: intonationScore, detail: hasPcm ? `Biên độ ${pitch.rangeSemitones} st` : 'Ước lượng' },
      { label: 'Nhịp trôi chảy', score: fluencyScore, detail: hasPcm ? `${pauseInfo.pauseCount} nhịp khựng` : 'Ổn định' },
      { label: 'Khớp từ vựng', score: wordAccuracyScore, detail: `${matchedWords}/${targetWords.length} từ` },
    ],
    pitch,
    referenceContour: refContour,
    breakdown: wordBreakdown,
    tips: tips.slice(0, 3),
    speechDurationSec: Number((pauseInfo.speechDurationSec || 0).toFixed(1)),
  };
}

// ==================== MANDARIN 4-TONE ACOUSTIC ANALYZER ====================
const TONE_MARK_MAP = {
  ā: 1, ē: 1, ī: 1, ō: 1, ū: 1, ǖ: 1,
  á: 2, é: 2, í: 2, ó: 2, ú: 2, ǘ: 2,
  ǎ: 3, ě: 3, ǐ: 3, ǒ: 3, ǔ: 3, ǚ: 3,
  à: 4, è: 4, ì: 4, ò: 4, ù: 4, ǜ: 4,
};
const ZH_ASPIRATED_RE = /^(p|t|k|q|ch|c)/i;

export function parsePinyinTones(pinyin) {
  const tokens = String(pinyin || '')
    .replace(/[.,!?;:，。！？；：“”"‘’'()（）]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return tokens.map((syl) => {
    let tone = 5; // neutral tone
    for (const ch of syl.toLowerCase()) {
      if (TONE_MARK_MAP[ch]) {
        tone = TONE_MARK_MAP[ch];
        break;
      }
    }
    return {
      syllable: syl,
      tone,
      aspirated: ZH_ASPIRATED_RE.test(syl),
    };
  });
}

function toneExpectedCurve(tone) {
  // Returns 3 control points [start, mid, end] in relative semitones
  if (tone === 1) return [2.4, 2.4, 2.4]; // 55 high flat
  if (tone === 2) return [-0.8, 0.8, 2.6]; // 35 rising
  if (tone === 3) return [-1.0, -3.2, -0.6]; // 214 dipping
  if (tone === 4) return [3.0, 0.4, -2.6]; // 51 sharp falling
  return [0.0, -0.2, -0.3]; // 5 neutral
}

function buildMandarinReferenceContour(tones) {
  if (!tones.length) return new Array(CONTOUR_POINTS).fill(0);
  const raw = [];
  for (const t of tones) {
    const [a, b, c] = toneExpectedCurve(t.tone);
    raw.push(a, b, c);
  }
  const contour = [];
  for (let i = 0; i < CONTOUR_POINTS; i++) {
    const idx = Math.min(raw.length - 1, Math.floor((i / CONTOUR_POINTS) * raw.length));
    contour.push(Number(raw[idx].toFixed(2)));
  }
  return contour;
}

export function analyzeMandarinAcoustics({ samples, sampleRate, targetText, pinyin, spokenText }) {
  const targetChars = [...String(targetText || '').replace(/[^\u4e00-\u9fff]/g, '')];
  const spokenChars = [...String(spokenText || '').replace(/[^\u4e00-\u9fff]/g, '')];
  const parsedTones = parsePinyinTones(pinyin || '');

  const hasPcm = Boolean(samples && samples.length > 800);
  const refContour = buildMandarinReferenceContour(parsedTones);

  let pitch = {
    medianHz: 0,
    minHz: 0,
    maxHz: 0,
    rangeSemitones: 0,
    voicedRatio: 0,
    contour: new Array(CONTOUR_POINTS).fill(0),
    rawFrames: [],
  };
  let pauseInfo = { speechDurationSec: 0, pauseCount: 0, pauseRatio: 0 };
  let segMetrics = [];

  if (hasPcm) {
    const ds = downsamplePCM(samples, sampleRate, 16000);
    pauseInfo = trimSilenceAndMeasurePauses(ds.samples, ds.sampleRate);
    pitch = extractPitchContourYIN(pauseInfo.trimmed, ds.sampleRate);
    segMetrics = extractSpectralSegmentMetrics(pauseInfo.trimmed, ds.sampleRate, Math.max(1, targetChars.length));
  }

  const spokenPool = [...spokenChars];
  const breakdown = [];
  let matchedChars = 0;
  let toneChecked = 0;
  let tonePassed = 0;
  let aspiratedTargets = 0;
  let aspiratedClear = 0;
  const tips = [];

  const frames = pitch.rawFrames || [];
  const totalChars = Math.max(1, targetChars.length);

  targetChars.forEach((ch, idx) => {
    const poolIdx = spokenPool.indexOf(ch);
    const inStt = poolIdx >= 0;
    if (inStt) {
      matchedChars++;
      spokenPool.splice(poolIdx, 1);
    }

    const pInfo = parsedTones[idx] || { syllable: '', tone: 5, aspirated: false };
    let status = inStt ? 'good' : 'bad';
    let note = pInfo.tone <= 4 ? `Thanh ${pInfo.tone}` : 'Thanh nhẹ';

    // Real F0 tone shape verification on this character's slice
    if (hasPcm && frames.length >= totalChars && pInfo.tone <= 4) {
      toneChecked++;
      const fStart = Math.floor((idx / totalChars) * frames.length);
      const fEnd = Math.max(fStart + 1, Math.floor(((idx + 1) / totalChars) * frames.length));
      const slice = frames.slice(fStart, fEnd);
      const first = slice[0] || 0;
      const mid = slice[Math.floor(slice.length / 2)] || 0;
      const last = slice[slice.length - 1] || 0;
      const slope = last - first;
      const dip = mid - Math.min(first, last);

      let toneOk = true;
      let toneHint = '';
      if (pInfo.tone === 1 && Math.abs(slope) > 2.6) {
        toneOk = false;
        toneHint = 'Thanh 1 cần giữ cao phẳng đều';
      } else if (pInfo.tone === 2 && slope < 0.25) {
        toneOk = false;
        toneHint = 'Thanh 2 cần đi lên rõ hơn';
      } else if (pInfo.tone === 3 && mid > 0.8 && dip > -0.3) {
        toneOk = false;
        toneHint = 'Thanh 3 cần hạ trầm xuống rõ hơn';
      } else if (pInfo.tone === 4 && slope > -0.3) {
        toneOk = false;
        toneHint = 'Thanh 4 cần rơi dứt khoát từ cao xuống';
      }

      if (toneOk) {
        tonePassed++;
      } else if (inStt) {
        status = 'warn';
        note = toneHint;
        if (tips.length < 3) {
          tips.push(`Chữ “${ch}” (${pInfo.syllable}): ${toneHint}.`);
        }
      }
    } else if (inStt && pInfo.tone <= 4) {
      toneChecked++;
      tonePassed++;
    }

    if (pInfo.aspirated) {
      aspiratedTargets++;
      const seg = segMetrics[idx];
      const clearAsp = !hasPcm || (seg && (seg.headHfRatio >= 0.14 || seg.headZcr >= 0.08));
      if (clearAsp) aspiratedClear++;
      else if (tips.length < 3) {
        tips.push(`Chữ “${ch}” (${pInfo.syllable}): bật hơi mạnh hơn ở đầu âm tiết.`);
      }
    }

    breakdown.push({
      word: ch,
      pinyin: pInfo.syllable,
      tone: pInfo.tone,
      status,
      note,
    });
  });

  const charAccuracyScore = targetChars.length
    ? clamp(Math.round((matchedChars / targetChars.length) * 100), 25, 100)
    : 75;

  const toneAccuracyScore = toneChecked
    ? clamp(Math.round((tonePassed / toneChecked) * 100), 38, 100)
    : charAccuracyScore;

  const aspirationScore = aspiratedTargets
    ? clamp(Math.round((aspiratedClear / aspiratedTargets) * 100), 45, 100)
    : 86;

  let fluencyScore = 84;
  if (hasPcm && pauseInfo.speechDurationSec > 0.4) {
    const penalty = pauseInfo.pauseCount * 9 + Math.max(0, pauseInfo.pauseRatio - 0.24) * 80;
    fluencyScore = clamp(Math.round(96 - penalty), 45, 98);
  }

  const overallScore = clamp(
    Math.round(charAccuracyScore * 0.4 + toneAccuracyScore * 0.32 + aspirationScore * 0.14 + fluencyScore * 0.14),
    30,
    99
  );

  if (!tips.length) {
    tips.push('🔥 4 thanh điệu lên xuống rất rõ ràng và tự nhiên chuẩn Phổ thông!');
  }

  return {
    lang: 'zh',
    acousticMode: hasPcm ? 'real-dsp' : 'text-fallback',
    overallScore,
    metrics: [
      { label: 'Chuẩn 4 thanh F0', score: toneAccuracyScore, detail: toneChecked ? `${tonePassed}/${toneChecked} thanh chuẩn` : 'Tốt' },
      { label: 'Âm bật hơi', score: aspirationScore, detail: aspiratedTargets ? `${aspiratedClear}/${aspiratedTargets} rõ hơi` : 'Tự nhiên' },
      { label: 'Nhịp điệu', score: fluencyScore, detail: hasPcm ? `${pauseInfo.pauseCount} nhịp khựng` : 'Ổn định' },
      { label: 'Khớp Hán tự', score: charAccuracyScore, detail: `${matchedChars}/${targetChars.length} chữ` },
    ],
    pitch,
    referenceContour: refContour,
    breakdown,
    tips: tips.slice(0, 3),
    speechDurationSec: Number((pauseInfo.speechDurationSec || 0).toFixed(1)),
  };
}

/**
 * High-level browser entry point: decodes user's recorded Blob/URL into PCM and runs Real Acoustic DSP.
 */
export async function analyzeRecordingAudio({ blob = null, url = null, lang = 'en', targetText = '', pinyin = '', spokenText = '' }) {
  let samples = null;
  let sampleRate = 16000;

  try {
    let arrayBuf = null;
    if (blob && typeof blob.arrayBuffer === 'function') {
      arrayBuf = await blob.arrayBuffer();
    } else if (url && typeof fetch === 'function') {
      const resp = await fetch(url);
      if (resp.ok) arrayBuf = await resp.arrayBuffer();
    }

    if (arrayBuf && arrayBuf.byteLength > 256 && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        try {
          const audioBuf = await ctx.decodeAudioData(arrayBuf.slice(0));
          samples = audioBuf.getChannelData(0);
          sampleRate = audioBuf.sampleRate || 44100;
        } finally {
          try { await ctx.close(); } catch {}
        }
      }
    }
  } catch {
    // Graceful fallback if iOS Safari blob codec couldn't decode
    samples = null;
  }

  if (lang === 'zh') {
    return analyzeMandarinAcoustics({ samples, sampleRate, targetText, pinyin, spokenText });
  }
  return analyzeEnglishAcoustics({ samples, sampleRate, targetText, spokenText });
}

/**
 * Renders an inline SVG Pitch/Tone Contour Visualizer + Interactive Word/Char Heatmap + Viet Acoustic Tips.
 */
export function renderAcousticReportHtml(report) {
  if (!report) return '';
  const isZh = report.lang === 'zh';
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const W = 300;
  const H = 76;
  const toPath = (arr) => {
    if (!arr || !arr.length) return '';
    return arr
      .map((val, i) => {
        const x = (i / Math.max(1, arr.length - 1)) * W;
        const y = H / 2 - clamp(val, -5.5, 5.5) * (H / 12.5);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const refPath = toPath(report.referenceContour);
  const userPath = toPath(report.pitch?.contour);
  const hasRealDsp = report.acousticMode === 'real-dsp';

  return `
    <div class="acoustic-report-card">
      <div class="acoustic-head">
        <span class="acoustic-badge ${hasRealDsp ? 'dsp' : ''}">
          ${hasRealDsp ? '🔬 PHÂN TÍCH ÂM HỌC THẬT (YIN F0)' : '🎙 PHÂN TÍCH PHÁT ÂM'}
        </span>
        ${hasRealDsp && report.pitch?.medianHz ? `<span class="acoustic-hz">F0 TB: ${report.pitch.medianHz} Hz · ${report.pitch.rangeSemitones} st</span>` : ''}
      </div>

      <div class="acoustic-metrics-grid">
        ${(report.metrics || []).map((m) => `
          <div class="acoustic-metric-box">
            <strong class="${m.score >= 82 ? 'good' : m.score >= 65 ? 'warn' : 'bad'}">${m.score}</strong>
            <span>${esc(m.label)}</span>
            <em>${esc(m.detail)}</em>
          </div>
        `).join('')}
      </div>

      ${hasRealDsp ? `
        <div class="acoustic-contour-box">
          <div class="acoustic-contour-legend">
            <span><i class="leg-dot ref"></i> ${isZh ? 'Đường chuẩn 4 thanh' : 'Ngữ điệu mẫu Mỹ'}</span>
            <span><i class="leg-dot user"></i> Giọng thật của ${isZh ? 'chị' : 'anh'}</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" class="acoustic-svg" preserveAspectRatio="none" aria-label="Biểu đồ đường ngữ điệu giọng nói">
            <line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke="rgba(148,163,184,0.22)" stroke-dasharray="3,3" stroke-width="1"/>
            <path d="${refPath}" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="5,4" opacity="0.85"/>
            <path d="${userPath}" fill="none" stroke="#FBBF24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      ` : ''}

      <div class="acoustic-heatmap-wrap">
        <span class="acoustic-heatmap-lbl">Chạm từng ${isZh ? 'chữ' : 'từ'} để nghe riêng:</span>
        <div class="acoustic-heatmap">
          ${(report.breakdown || []).map((b) => `
            <button type="button" class="acoustic-chip ${b.status}" data-acoustic-speak="${esc(b.word)}" title="${esc(b.note)}">
              <span>${esc(b.word)}</span>
              ${b.pinyin ? `<small>${esc(b.pinyin)}</small>` : b.endingLbl && b.status !== 'good' ? `<small>${esc(b.endingLbl)}</small>` : ''}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="acoustic-tips">
        ${(report.tips || []).map((t) => `<p>• ${esc(t)}</p>`).join('')}
      </div>
    </div>
  `;
}
