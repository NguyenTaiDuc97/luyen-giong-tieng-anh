// USpeak Daily — ELSA-inspired Pronunciation & Phoneme Scoring Engine
// Chấm điểm phát âm từng từ, phát hiện lỗi phát âm đặc thù của người Việt & gợi ý chỉnh khẩu hình Mỹ
import { normalizeNumbersInText } from '../data/numbers-mastery-pack.js';

const CONTRACTION_EXPANSIONS = {
  "i'm": 'i am',
  "you're": 'you are',
  "we're": 'we are',
  "they're": 'they are',
  "it's": 'it is',
  "that's": 'that is',
  "what's": 'what is',
  "how's": 'how is',
  "let's": 'let us',
  "don't": 'do not',
  "doesn't": 'does not',
  "didn't": 'did not',
  "can't": 'cannot',
  "won't": 'will not',
  "wouldn't": 'would not',
  "couldn't": 'could not',
  "shouldn't": 'should not',
  "i'll": 'i will',
  "we'll": 'we will',
  "you'll": 'you will',
  "i've": 'i have',
  "we've": 'we have',
  "i'd": 'i would',
  "gonna": 'going to',
  "wanna": 'want to',
  "gotta": 'got to',
  "kinda": 'kind of',
};

function normalizeText(str) {
  let clean = normalizeNumbersInText(String(str || ''))
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Normalize common Safari/Chrome ASR variants for EV & business abbreviations (e.g. "Q 4" / "q for" -> "q4", "e v" -> "ev")
  clean = clean
    .replace(/\b(?:q|queue|cue)\s*(?:1|one|won)\b/g, 'q1')
    .replace(/\b(?:q|queue|cue)\s*(?:2|two|to|too)\b/g, 'q2')
    .replace(/\b(?:q|queue|cue)\s*(?:3|three)\b/g, 'q3')
    .replace(/\b(?:q|queue|cue)\s*(?:4|four|for)\b/g, 'q4')
    .replace(/\be\s+v\b/g, 'ev')
    .replace(/\bs\s+u\s+v\b/g, 'suv')
    .replace(/\ba\s+i\b/g, 'ai')
    .replace(/\bv\s+i\s+p\b/g, 'vip')
    .replace(/\bk\s+p\s+i\b/g, 'kpi')
    .replace(/\bc\s+e\s+o\b/g, 'ceo')
    .replace(/\bb\s*(?:2|two|to)\s*b\b/g, 'b2b');

  // Expand contractions so "I'm" matches "I am" fairly
  const tokens = clean.split(' ').flatMap((tok) => {
    if (CONTRACTION_EXPANSIONS[tok]) {
      return CONTRACTION_EXPANSIONS[tok].split(' ');
    }
    return [tok.replace(/^'+|'+$/g, '')];
  });

  return tokens.filter(Boolean);
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

// Coarse phonetic key for forgiving homophones / close American sounds
function phoneticKey(word) {
  return word
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .replace(/ph/g, 'f')
    .replace(/ck/g, 'k')
    .replace(/qu/g, 'kw')
    .replace(/ce|ci|cy/g, 's')
    .replace(/c/g, 'k')
    .replace(/z/g, 's')
    .replace(/(.)\1+/g, '$1');
}

function wordSimilarity(target, spoken) {
  if (!spoken) return 0;
  if (target === spoken) return 100;
  if (phoneticKey(target) === phoneticKey(spoken)) return 92;

  const dist = levenshtein(target, spoken);
  const maxLen = Math.max(target.length, spoken.length);
  const charScore = Math.max(0, Math.round((1 - dist / maxLen) * 100));

  // Bonus if stems match (e.g., plural -s / -ed ending slightly missed -> amber 68% instead of red)
  if (
    target.startsWith(spoken) &&
    target.length - spoken.length <= 2 &&
    /(s|es|d|ed|t)$/.test(target)
  ) {
    return Math.max(charScore, 68);
  }
  return charScore;
}

// Detect Vietnamese-learner phonetic coaching tip for a missed/amber word
function getArticulationTip(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (/th/.test(w)) {
    return `Từ "${word}": Đặt nhẹ đầu lưỡi giữa hai hàm răng cho âm TH (/θ/ hoặc /ð/), tránh đọc thành "th" hay "đ" tiếng Việt.`;
  }
  if (/(ed|ts|ks|st|sk|kt|nt|nd|s|z)$/.test(w) && w.length > 3) {
    return `Từ "${word}": Bật rõ âm cuối (${w.slice(-2)}) — đây là chi tiết quan trọng để giọng Mỹ nghe sắc nét.`;
  }
  if (/[aeiou](tt|t)[aeiouy]/.test(w)) {
    return `Từ "${word}": Áp dụng Flap-T — chạm lưỡi cực nhanh tạo âm /d/ nhẹ giữa hai nguyên âm chuẩn Mỹ.`;
  }
  if (/r/.test(w)) {
    return `Từ "${word}": Cuộn nhẹ đầu lưỡi vào trong (không chạm vòm miệng) để tạo âm /r/ dày chuẩn Mỹ.`;
  }
  if (/sh|ch|tion|sian/.test(w)) {
    return `Từ "${word}": Hơi chu tròn môi đẩy hơi cho âm /ʃ/ hoặc /tʃ/.`;
  }
  if (/v|f/.test(w)) {
    return `Từ "${word}": Chạm nhẹ răng cửa trên vào môi dưới cho âm /v/ hoặc /f/.`;
  }
  return `Từ "${word}": Bấm trực tiếp vào từ để nghe giọng Mỹ chậm (0.7x), chú ý trọng âm và độ dài nguyên âm.`;
}

function alignWords(targetRawWords, spokenTokens) {
  const results = [];
  let cursor = 0;

  for (let i = 0; i < targetRawWords.length; i++) {
    const display = targetRawWords[i];
    const normTokens = normalizeText(display);
    const subTokens = normTokens.length
      ? normTokens
      : [display.toLowerCase().replace(/[^a-z0-9]/g, '')].filter(Boolean);

    if (!subTokens.length) {
      results.push({ display, score: 100, status: 'good', matched: '' });
      continue;
    }

    let totalSubScore = 0;
    const matchedParts = [];

    for (const normWord of subTokens) {
      let bestScore = 0;
      let bestIdx = -1;
      let bestSpoken = '';

      const searchStart = Math.max(0, cursor - 1);
      const searchEnd = Math.min(spokenTokens.length, cursor + 6);

      for (let j = searchStart; j < searchEnd; j++) {
        const sim = wordSimilarity(normWord, spokenTokens[j]);
        const penalty = Math.max(0, j - cursor) * 4;
        if (sim - penalty > bestScore - (bestIdx >= 0 ? Math.max(0, bestIdx - cursor) * 4 : 0)) {
          bestScore = sim;
          bestIdx = j;
          bestSpoken = spokenTokens[j];
        }
      }

      if (bestIdx >= 0 && bestScore >= 45) {
        cursor = bestIdx + 1;
      }
      totalSubScore += bestScore;
      if (bestSpoken) matchedParts.push(bestSpoken);
    }

    const avgScore = Math.round(totalSubScore / subTokens.length);
    const status = avgScore >= 85 ? 'good' : avgScore >= 60 ? 'fair' : 'poor';
    results.push({
      display,
      normalized: subTokens.join(' '),
      matched: matchedParts.join(' '),
      score: avgScore,
      status,
      tip: status !== 'good' ? getArticulationTip(display.replace(/[^a-zA-Z'-]/g, '')) : null,
    });
  }

  return results;
}

export function scorePronunciation(targetSentence, spokenTranscript, alternatives = []) {
  // Defensive unwrap: if caller passes speechEngine's { transcript, alternatives } object directly, extract safely!
  let primarySpoken = spokenTranscript;
  let altList = Array.isArray(alternatives) ? alternatives : [];
  if (spokenTranscript && typeof spokenTranscript === 'object') {
    primarySpoken = spokenTranscript.transcript || '';
    if (!altList.length && Array.isArray(spokenTranscript.alternatives)) {
      altList = spokenTranscript.alternatives;
    }
  }

  const targetRawWords = String(targetSentence || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const candidates = [
    String(primarySpoken || '').trim(),
    ...altList.map((a) => (typeof a === 'string' ? a : a?.transcript || '')),
  ].filter(Boolean);

  if (!candidates.length || !targetRawWords.length) {
    return {
      overall: 0,
      accuracy: 0,
      endingSounds: 0,
      fluency: 0,
      bestTranscript: '',
      words: targetRawWords.map((display) => ({ display, score: 0, status: 'poor' })),
      tips: ['Chưa nhận được giọng nói. Anh thử nói to, rõ và giữ khoảng cách 15–20cm tới micro nhé.'],
      verdict: 'Cần thử lại',
    };
  }

  // Evaluate all recognition alternatives and pick the fairest best-aligned result
  let bestEval = null;
  for (const cand of candidates) {
    const spokenTokens = normalizeText(cand);
    const words = alignWords(targetRawWords, spokenTokens);
    const avg = Math.round(words.reduce((acc, w) => acc + w.score, 0) / words.length);
    if (!bestEval || avg > bestEval.accuracy) {
      bestEval = { cand, words, accuracy: avg, spokenCount: spokenTokens.length };
    }
  }

  const { cand, words, accuracy, spokenCount } = bestEval;

  // Ending sounds metric: check words that have crisp ending consonants
  const endingWords = words.filter((w) =>
    /(s|z|t|d|k|p|f|v|sh|ch|ed|th)$/.test((w.normalized || '').toLowerCase())
  );
  const endingSounds = endingWords.length
    ? Math.round(endingWords.reduce((a, w) => a + w.score, 0) / endingWords.length)
    : accuracy;

  // Fluency metric: completeness & rhythm ratio
  const coverage = Math.min(1, spokenCount / Math.max(1, targetRawWords.length));
  const goodRatio = words.filter((w) => w.status === 'good').length / words.length;
  const fluency = Math.min(100, Math.round(coverage * 45 + goodRatio * 40 + accuracy * 0.15));

  const overall = Math.min(100, Math.round(accuracy * 0.55 + endingSounds * 0.25 + fluency * 0.2));

  // Gather top 2–3 specific articulation tips for weakest words
  const tips = [];
  const weakWords = words
    .filter((w) => w.status !== 'good' && w.tip)
    .sort((a, b) => a.score - b.score);

  const seenTips = new Set();
  for (const w of weakWords) {
    if (!seenTips.has(w.tip) && tips.length < 3) {
      seenTips.add(w.tip);
      tips.push(w.tip);
    }
  }

  if (!tips.length) {
    tips.push('Tuyệt vời! Khẩu hình, âm cuối và nhịp giọng Mỹ của anh rất rõ ràng và tự nhiên.');
  }

  let verdict = 'Tiếp tục luyện nhé';
  if (overall >= 90) verdict = 'Xuất sắc — Rất chuẩn Mỹ!';
  else if (overall >= 80) verdict = 'Khá chuẩn — Gần như bản xứ!';
  else if (overall >= 65) verdict = 'Tốt — Chỉnh nhẹ vài âm là đẹp!';
  else if (overall >= 45) verdict = 'Đang tiến bộ — Nghe chậm 0.7x rồi đọc lại nhé!';

  return {
    overall,
    accuracy,
    endingSounds,
    fluency,
    bestTranscript: cand,
    words,
    tips,
    verdict,
  };
}

// Score open-ended spoken conversation replies (for Free-Talk & Roleplay where user speaks freely)
export function scoreOpenSpeech(spokenTranscript, referenceHints = []) {
  const tokens = normalizeText(spokenTranscript);
  const wordCount = tokens.length;

  // If user closely followed one of the hints, score against that hint for exact word feedback
  let bestHintScore = null;
  for (const hint of referenceHints) {
    const text = typeof hint === 'string' ? hint : hint.text;
    const ev = scorePronunciation(text, spokenTranscript);
    if (!bestHintScore || ev.overall > bestHintScore.overall) {
      bestHintScore = ev;
    }
  }

  if (bestHintScore && bestHintScore.overall >= 58) {
    return bestHintScore;
  }

  // Otherwise evaluate free-form English communication quality
  const fluency = Math.min(96, Math.max(55, 55 + wordCount * 5));
  const clarity = wordCount >= 4 ? 86 : 74;
  const overall = Math.round(fluency * 0.5 + clarity * 0.5);

  return {
    overall,
    accuracy: clarity,
    endingSounds: Math.min(95, clarity + 2),
    fluency,
    bestTranscript: spokenTranscript,
    words: String(spokenTranscript || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((display) => ({ display, score: clarity, status: 'good' })),
    tips: [
      wordCount >= 6
        ? 'Phản xạ giao tiếp rất tự nhiên! Hãy giữ nhịp nhấn giọng rõ ở các từ khóa chính.'
        : 'Anh trả lời rõ ý rồi! Thử mở rộng thêm 1 vế câu nữa để luyện hơi thở và nối âm Mỹ nhé.',
    ],
    verdict: overall >= 85 ? 'Giao tiếp rất tự nhiên!' : 'Phản xạ tốt!',
  };
}
