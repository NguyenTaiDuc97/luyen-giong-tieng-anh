// HuaSpeak Daily — Bộ chấm điểm phát âm Tiếng Trung Giản Thể theo từng chữ Hán & thanh điệu

function extractHanziChars(str) {
  return String(str || '')
    .replace(/[\s，。！？、；：“”‘’（）《》【】—…·,.!?;:'"()\-]/g, '')
    .trim();
}

function stripToneMarks(pinyin) {
  return String(pinyin || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'v')
    .replace(/[^a-z0-9]/g, '');
}

// Bảng đồng âm / gần âm hay bị nhận diện thay nhau trong tiếng Trung (ví dụ 他/她/它, 的/得/地, 哪/那, 在/再)
const NEAR_HOMOPHONE_GROUPS = [
  '他她它',
  '的得地',
  '在再',
  '做作',
  '哪那',
  '吗嘛',
  '呀啊',
  '呢呐',
  '吧把',
  '么吗',
  '点儿点',
  '块快',
  '买卖',
  '请清',
  '谢写',
  '两俩',
  '一壹',
  '二两',
  '四是',
  '十是',
  '不布',
];

function isNearHomophone(a, b) {
  if (a === b) return true;
  for (const grp of NEAR_HOMOPHONE_GROUPS) {
    if (grp.includes(a) && grp.includes(b)) return true;
  }
  return false;
}

function alignChars(targetChars, spokenChars) {
  const m = targetChars.length;
  const n = spokenChars.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = targetChars[i - 1] === spokenChars[j - 1]
        ? 0
        : isNearHomophone(targetChars[i - 1], spokenChars[j - 1])
          ? 0.45
          : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  const results = [];
  let i = m;
  let j = n;
  while (i > 0) {
    if (
      j > 0 &&
      dp[i][j] ===
        dp[i - 1][j - 1] +
          (targetChars[i - 1] === spokenChars[j - 1]
            ? 0
            : isNearHomophone(targetChars[i - 1], spokenChars[j - 1])
              ? 0.45
              : 1)
    ) {
      const exact = targetChars[i - 1] === spokenChars[j - 1];
      const near = !exact && isNearHomophone(targetChars[i - 1], spokenChars[j - 1]);
      results.unshift({
        word: targetChars[i - 1],
        spoken: spokenChars[j - 1],
        score: exact ? 100 : near ? 76 : 38,
        status: exact ? 'good' : near ? 'fair' : 'poor',
      });
      i--;
      j--;
    } else if (j > 0 && dp[i][j] === dp[i][j - 1] + 1) {
      j--;
    } else {
      results.unshift({
        word: targetChars[i - 1],
        spoken: '',
        score: 0,
        status: 'poor',
      });
      i--;
    }
  }

  return results;
}

export function scoreMandarinSpeech(targetHanzi, recognitionAlternatives, targetPinyin = '') {
  const targetClean = extractHanziChars(targetHanzi);
  const targetChars = Array.from(targetClean);

  const alts = Array.isArray(recognitionAlternatives) && recognitionAlternatives.length
    ? recognitionAlternatives
    : [{ transcript: '', confidence: 0.8 }];

  let best = null;

  for (const alt of alts) {
    const rawTranscript = String(alt.transcript || '').trim();
    const spokenClean = extractHanziChars(rawTranscript);
    const spokenChars = Array.from(spokenClean);

    // Nếu người học gõ Pinyin không dấu để luyện tập (trường hợp không dùng mic)
    const isLatinInput = /^[a-z0-9\s,.!?'-]+$/i.test(rawTranscript) && targetPinyin;
    if (isLatinInput) {
      const targetPy = stripToneMarks(targetPinyin);
      const userPy = stripToneMarks(rawTranscript);
      let matches = 0;
      const len = Math.max(targetPy.length, userPy.length, 1);
      const minL = Math.min(targetPy.length, userPy.length);
      for (let k = 0; k < minL; k++) {
        if (targetPy[k] === userPy[k]) matches++;
      }
      const pyRatio = Math.min(1, matches / len);
      const overall = Math.round(pyRatio * 100);
      const wordResults = targetChars.map((ch) => ({
        word: ch,
        spoken: ch,
        score: overall,
        status: overall >= 80 ? 'good' : overall >= 58 ? 'fair' : 'poor',
      }));
      const cand = {
        overall,
        accuracy: overall,
        completeness: overall,
        fluency: Math.min(100, overall + 4),
        bestTranscript: rawTranscript,
        wordResults,
        weakWords: wordResults.filter((w) => w.status === 'poor').map((w) => w.word),
      };
      if (!best || cand.overall > best.overall) best = cand;
      continue;
    }

    const wordResults = alignChars(targetChars, spokenChars);
    const totalChars = Math.max(1, targetChars.length);
    const accuracy = Math.round(wordResults.reduce((s, r) => s + r.score, 0) / totalChars);
    const matchedCount = wordResults.filter((r) => r.status !== 'poor').length;
    const completeness = Math.round((matchedCount / totalChars) * 100);
    const confidenceBoost = Math.round((alt.confidence || 0.85) * 100);
    const fluency = Math.round(accuracy * 0.65 + confidenceBoost * 0.35);
    const overall = Math.min(100, Math.round(accuracy * 0.55 + completeness * 0.3 + fluency * 0.15));

    const cand = {
      overall,
      accuracy,
      completeness,
      fluency,
      bestTranscript: rawTranscript || '(Chưa nghe rõ)',
      wordResults,
      weakWords: wordResults.filter((w) => w.status === 'poor').map((w) => w.word),
    };

    if (!best || cand.overall > best.overall) {
      best = cand;
    }
  }

  const tips = [];
  if (best.overall >= 90) {
    tips.push('Phát âm & 4 thanh điệu rất chuẩn Bắc Kinh! Chị giữ ngữ điệu tự nhiên như vậy nhé.');
  } else if (best.overall >= 76) {
    tips.push('Khá rõ ràng và dễ hiểu! Chị nhấn rõ hơn thanh 3 (hạ thấp giọng rồi lên nhẹ) và thanh 4 (dứt khoát) ở các chữ màu vàng/đỏ.');
  } else if (best.overall >= 50) {
    tips.push('Chị bấm nút 🐢 Nghe chậm tách thanh điệu để bắt đúng dấu thanh, rồi đọc lại chậm rãi từng cụm 2–3 chữ nhé.');
  } else {
    tips.push('Âm lượng hoặc thanh điệu hơi lệch một chút — chị nghe mẫu 1 lần rồi nói to, rõ hơn vào Micro nhé!');
  }

  if (best.weakWords.length) {
    tips.push(`Các chữ cần luyện kỹ thanh điệu: ${[...new Set(best.weakWords)].slice(0, 5).join(' · ')}.`);
  }

  return { ...best, tips };
}
