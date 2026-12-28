// USpeak Daily — Live AI Online Teacher Engine + Real-time Vietnamese-to-English Spoken Grammar/Mistake Auto-Corrector

import { generateFreeTalkReply } from '../data/conversations.js';

export function computeFluencyMetrics(transcript, durationMs = 0) {
  const words = String(transcript || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const wordCount = words.length;

  let wpm = null;
  let paceLabel = 'Nhịp tự nhiên';
  let paceTip = 'Giữ nhịp nhấn cao ở từ khóa chính để giọng Mỹ nghe có chiều sâu.';

  if (durationMs > 900 && wordCount >= 3) {
    wpm = Math.round((wordCount / (durationMs / 1000)) * 60);
    if (wpm < 85) {
      paceLabel = 'Hơi chậm — còn ngập ngừng';
      paceTip = 'Anh đang nói khoảng ' + wpm + ' từ/phút. Thử nói liền theo cụm 3–4 từ thay vì ngắt từng từ đơn nhé!';
    } else if (wpm <= 165) {
      paceLabel = 'Chuẩn nhịp giao tiếp Mỹ!';
      paceTip = 'Tốc độ ' + wpm + ' từ/phút nằm đúng vùng vàng giao tiếp của người Mỹ (100–155 từ/phút).';
    } else {
      paceLabel = 'Hơi nhanh — chú ý âm cuối';
      paceTip = 'Anh nói khá nhanh (' + wpm + ' từ/phút). Thử chậm lại 10% để bật rõ âm cuối /s/, /t/, /d/ nhé!';
    }
  }

  return { wordCount, wpm, paceLabel, paceTip };
}

// ==================== BỘ QUY TẮC TỰ ĐỘNG SỬA LỖI NÓI TIẾNG ANH CHO NGƯỜI VIỆT ====================
const ENGLISH_SPOKEN_RULES = [
  {
    type: 'Lỗi dịch Việt-Anh',
    re: /\b(i|we|they|you)\s+very\s+(like|love|enjoy|want|need|appreciate)\b/gi,
    replace: '$1 really $2',
    reasonVi: 'Không đặt "very" trước động từ! Phải dùng "really like / really love / really appreciate".',
  },
  {
    type: 'Thừa động từ to-be',
    re: /\b(i am|i'm|we are|they are)\s+agree\b/gi,
    replace: (m, p1) => (p1.toLowerCase().startsWith('i') ? 'I agree' : p1.split(' ')[0] + ' agree'),
    reasonVi: '"Agree" đã là động từ thường, KHÔNG nói "I am agree" — nói thẳng "I agree" (hoặc "I totally agree")!',
  },
  {
    type: 'Thừa từ nối',
    re: /\b(because)\b([^,.!?]{2,60}),?\s*\bso\b\s+/gi,
    replace: '$1$2, ',
    reasonVi: 'Lỗi kinh điển của người Việt: trong tiếng Anh đã có "Because" thì tuyệt đối KHÔNG thêm "so" ở vế sau!',
  },
  {
    type: 'Thừa từ nối',
    re: /\b(although|though)\b([^,.!?]{2,60}),?\s*\bbut\b\s+/gi,
    replace: '$1$2, ',
    reasonVi: 'Đã dùng "Although / Though" thì KHÔNG dùng thêm "but" ở vế sau — chỉ chọn 1 trong 2!',
  },
  {
    type: 'Thừa giới từ',
    re: /\bdiscuss\s+about\b/gi,
    replace: 'discuss',
    reasonVi: '"Discuss" đã mang nghĩa "thảo luận về", KHÔNG đi kèm "about" — nói thẳng "discuss the plan"!',
  },
  {
    type: 'Thiếu giới từ',
    re: /\bexplain\s+(me|him|her|us|them)\b/gi,
    replace: 'explain to $1',
    reasonVi: 'Phải có "to" trước người nghe: "explain to me" (hoặc "explain the plan to me").',
  },
  {
    type: 'Sai giới từ',
    re: /\bdepend(s|ed|ing)?\s+of\b/gi,
    replace: 'depend$1 on',
    reasonVi: '"Depend" luôn đi với giới từ "on" ("It depends on the budget"), không dùng "of".',
  },
  {
    type: 'Sai giới từ thời gian',
    re: /\bin\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/gi,
    replace: 'on $1',
    reasonVi: 'Trước các thứ trong tuần luôn dùng "on" ("on Monday", "on Friday"), không dùng "in".',
  },
  {
    type: 'Chia động từ',
    re: /\b(he|she|it)\s+don't\b/gi,
    replace: "$1 doesn't",
    reasonVi: 'Chủ ngữ số ít "he / she / it" phải đi với "doesn\'t", không dùng "don\'t".',
  },
  {
    type: 'So sánh hơn thừa "more"',
    re: /\bmore\s+(better|faster|easier|cheaper|bigger|higher|lower|stronger)\b/gi,
    replace: 'much $1',
    reasonVi: '"better / faster / easier" đã ở dạng so sánh hơn rồi — muốn nhấn mạnh phải dùng "much better / way faster"!',
  },
  {
    type: 'Sai cấu trúc Suggest',
    re: /\bsuggest\s+(you|him|her|them|us)\s+to\b/gi,
    replace: 'suggest that $1',
    reasonVi: '"Suggest" không dùng "suggest + người + to V" — hãy nói "suggest that you..." hoặc "suggest V-ing"!',
  },
  {
    type: 'Danh từ không đếm được',
    re: /\bmany\s+(money|information|feedback|experience|equipment|traffic|advice)\b/gi,
    replace: 'a lot of $1',
    reasonVi: 'Money / information / feedback / traffic là danh từ không đếm được — dùng "a lot of" hoặc "much", không dùng "many"!',
  },
  {
    type: 'Cụm hay dùng sai',
    re: /\blook(ing)?\s+forward\s+to\s+(meet|see|work|hear|talk|visit)\b/gi,
    replace: (m, p1, p2) => `look${p1 || ''} forward to ${p2.endsWith('e') && p2 !== 'see' ? p2.slice(0, -1) + 'ing' : p2 + 'ing'}`,
    reasonVi: 'Sau "look forward to" là danh động từ V-ing ("looking forward to meeting / working with you")!',
  },
  {
    type: 'Nhầm -ing / -ed',
    re: /\b(i am|i'm)\s+(boring|interesting|exciting|tiring)\b/gi,
    replace: (m, p1, p2) => {
      const map = { boring: 'bored', interesting: 'interested', exciting: 'excited', tiring: 'tired' };
      return `${p1} ${map[p2.toLowerCase()] || p2}`;
    },
    reasonVi: 'Nói về cảm xúc của bản thân phải dùng đuôi -ED ("I\'m excited / I\'m interested"), đuôi -ING là mô tả sự vật!',
  },
  {
    type: 'Dịch thẳng từ tiếng Việt',
    re: /\bopen\s+the\s+(light|lights|air conditioner|ac|tv|computer)\b/gi,
    replace: 'turn on the $1',
    reasonVi: 'Bật thiết bị điện/đèn trong tiếng Anh dùng "turn on", không dịch thẳng "open"!',
  },
  {
    type: 'Dịch thẳng từ tiếng Việt',
    re: /\btoo\s+much\s+(expensive|cheap|fast|slow|big|small|busy|hard|difficult)\b/gi,
    replace: 'way too $1',
    reasonVi: 'Trước tính từ dùng "way too expensive" hoặc "much too expensive", không dùng "too much expensive".',
  },
  {
    type: 'Cụm từ tự nhiên hơn',
    re: /\bi\s+have\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+years\s+experience\b/gi,
    replace: 'I have $1 years of experience',
    reasonVi: 'Thêm giới từ "of" ("five years of experience") nghe chuẩn xác và tự nhiên hơn hẳn!',
  },
];

// Local smart grammar, spoken-error & naturalness teacher correction (works 100% offline with zero API key)
export function analyzeTeacherCorrectionOffline(userText, suggestedUpgrade = '') {
  const original = String(userText || '').trim();
  let fixed = original;
  const mistakes = [];

  for (const rule of ENGLISH_SPOKEN_RULES) {
    rule.re.lastIndex = 0;
    const match = rule.re.exec(fixed);
    if (match) {
      const wrongSnippet = match[0];
      rule.re.lastIndex = 0;
      const nextFixed = fixed.replace(rule.re, rule.replace);
      if (nextFixed !== fixed) {
        const rightSnippet = wrongSnippet.replace(new RegExp(rule.re.source, 'i'), rule.replace);
        mistakes.push({
          type: rule.type,
          wrong: wrongSnippet,
          right: rightSnippet,
          reasonVi: rule.reasonVi,
        });
        fixed = nextFixed;
      }
    }
  }

  const lower = fixed.toLowerCase();
  let nativeUpgrade = suggestedUpgrade || fixed;
  let whyVi = mistakes.length
    ? mistakes.length === 1
      ? mistakes[0].reasonVi
      : `Cô Emma đã tự động phát hiện & sửa ${mistakes.length} lỗi ngữ pháp tiếng Anh trong câu anh vừa nói!`
    : 'Cách diễn đạt của anh không sai ngữ pháp! Dưới đây là bản nâng cấp tự nhiên hơn theo văn phong người Mỹ.';
  let keyExpr = '';

  if (/\bi am fine\b|\bi'm fine\b/.test(lower)) {
    nativeUpgrade = "I'm doing pretty well, thanks! How about you?";
    whyVi = 'Người Mỹ hiếm khi trả lời "I am fine" vì nghe hơi khách sáo. Đổi sang "Doing pretty well, thanks!" thân thiện hơn nhiều.';
    keyExpr = 'Doing pretty well, thanks!';
  } else if (/\bi am a (manager|director)\b/.test(lower)) {
    nativeUpgrade = 'I oversee our regional EV business and lead the sales team.';
    whyVi = 'Dùng động từ chủ động "I oversee..." (tôi phụ trách điều hành) nghe phong thái Giám đốc Mỹ sắc nét hơn hẳn.';
    keyExpr = 'I oversee... and lead...';
  } else if (/\bvery (good|nice|happy|big|fast|busy)\b/.test(lower)) {
    const map = {
      good: 'awesome / super solid',
      nice: 'fantastic / really smooth',
      happy: 'thrilled / super glad',
      big: 'huge / major',
      fast: 'super quick / rapid',
      busy: 'pretty packed / productive',
    };
    const m = lower.match(/\bvery (good|nice|happy|big|fast|busy)\b/);
    const replacement = m ? map[m[1]] : 'awesome';
    nativeUpgrade = suggestedUpgrade || fixed.replace(/\bvery (good|nice|happy|big|fast|busy)\b/i, replacement.split(' / ')[0]);
    if (!mistakes.length) {
      whyVi = `Thay cụm "very ${m?.[1]}" bằng "${replacement}" giúp tiếng Anh của anh nghe bản xứ và giàu sức nặng hơn.`;
    }
    keyExpr = replacement;
  } else if (/\bi want to\b/.test(lower)) {
    nativeUpgrade = suggestedUpgrade || fixed.replace(/\bi want to\b/i, "I'd love to");
    if (!mistakes.length) {
      whyVi = 'Trong giao tiếp lịch sự kiểu Mỹ, "I\'d love to..." mềm mại và chuyên nghiệp hơn "I want to...".';
    }
    keyExpr = "I'd love to...";
  } else if (mistakes.length) {
    nativeUpgrade = fixed;
    keyExpr = suggestedUpgrade ? suggestedUpgrade.split(/[,.!?—]/)[0].trim() : fixed;
  } else if (fixed.split(/\s+/).length < 5 && suggestedUpgrade) {
    nativeUpgrade = suggestedUpgrade;
    whyVi = 'Câu anh nói đúng ý nhưng hơi ngắn. Thử mở rộng thêm 1 vế như mẫu bảng trắng để tập giữ hơi nói dài hơn!';
    keyExpr = suggestedUpgrade.split(/[,.!?]/)[0];
  } else if (suggestedUpgrade) {
    nativeUpgrade = suggestedUpgrade;
    keyExpr = suggestedUpgrade.split(/[,.!?—]/)[0].trim();
  } else {
    nativeUpgrade = fixed;
    whyVi = 'Không có lỗi ngữ pháp — câu trả lời rất rõ ràng và tự nhiên! Cứ giữ nhịp tự tin này và nhớ nhấn cao ở từ khóa chính.';
    keyExpr = 'Giữ nhịp nhấn trọng âm rõ!';
  }

  return {
    whatYouSaid: original,
    correctedSentence: fixed,
    hasMistakes: mistakes.length > 0,
    mistakes,
    nativeUpgrade,
    whyVi,
    keyExpr,
  };
}

let _enLlmCooldownUntil = 0;
let _enLlmLastKey = '';
let _enLlmFailStreak = 0;
let _enPreferFallbackModel = false;

export function resetEnTeacherCooldown() {
  _enLlmCooldownUntil = 0;
  _enLlmFailStreak = 0;
  _enPreferFallbackModel = false;
}

function parseLooseJsonEn(rawText) {
  const cleaned = String(rawText || '').replace(/^```json\s*|\s*```$/gi, '').trim();
  if (!cleaned) return null;
  try {
    return JSON.parse(cleaned);
  } catch {}
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start !== -1 && end > start) {
    try {
      return JSON.parse(cleaned.slice(start, end + 1));
    } catch {}
  }
  const grab = (key) => {
    const m = cleaned.match(new RegExp(`"${key}"\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"`));
    if (!m) return '';
    try {
      return JSON.parse(`"${m[1]}"`);
    } catch {
      return m[1].replace(/\\"/g, '"').replace(/\\n/g, ' ');
    }
  };
  const teacherReplyEn = grab('teacherReplyEn');
  if (!teacherReplyEn) return null;
  return {
    teacherReplyEn,
    teacherReplyVi: grab('teacherReplyVi'),
    correctedSentence: grab('correctedSentence'),
    nativeUpgrade: grab('nativeUpgrade'),
    whyVi: grab('whyVi'),
    keyExpr: grab('keyExpr'),
    mistakes: [],
    nextHints: [],
  };
}

// Optional Real Gemini AI Online Teacher (uses user's free Google AI Studio key stored locally in browser)
export async function askLiveAITeacher({
  apiKey,
  geminiApiKey,
  userText,
  history = [],
  classTitle = 'Open Live Coaching',
  roleContext = '',
  fallbackTurnIndex = 0,
  suggestedUpgrade = '',
}) {
  const key = String(apiKey || geminiApiKey || '').trim();
  const offlineCorrection = analyzeTeacherCorrectionOffline(userText, suggestedUpgrade);

  const fallbackResult = (source) => {
    const offlineReply = generateFreeTalkReply(userText, fallbackTurnIndex, history);
    return {
      source,
      teacherReplyEn: offlineReply.coach,
      teacherReplyVi: offlineReply.vi,
      correction: offlineCorrection,
      hints: offlineReply.hints || [],
    };
  };

  if (!key) return fallbackResult('offline');

  if (key !== _enLlmLastKey) {
    _enLlmLastKey = key;
    resetEnTeacherCooldown();
  }
  if (Date.now() < _enLlmCooldownUntil) {
    return fallbackResult('offline-cooldown');
  }

  const recentDialogue = history
    .slice(-4)
    .map((m) => `${m.role === 'coach' ? 'Teacher Emma' : 'Student'}: ${m.text}`)
    .join('\n');

  const systemPrompt = `Coach Emma, warm American speaking coach chatting 1-on-1 with a Vietnamese EV Director.
Topic: ${classTitle}. Context: ${roleContext || 'Open spoken English chat.'}
React warmly first ("Oh totally!", "Haha fair point!"), use contractions, 1-2 short spoken sentences + 1 follow-up question. Fix key grammar/wording mistakes briefly.
Return ONLY valid JSON:
{"teacherReplyEn":"short spoken reply","teacherReplyVi":"Vietnamese translation","correctedSentence":"fixed student sentence","mistakes":[{"type":"Ngữ pháp/Giới từ/Từ vựng","wrong":"wrong","right":"right","reasonVi":"short VI"}],"nativeUpgrade":"crisp American phrasing","whyVi":"1 short VI sentence","keyExpr":"3-6 word phrase","nextHints":["simple reply","confident reply"]}`;

  const payloadBody = JSON.stringify({
    contents: [
      {
        role: 'user',
        parts: [{ text: `${systemPrompt}\n\nRecent:\n${recentDialogue}\n\nStudent: "${userText}"` }],
      },
    ],
    generationConfig: {
      temperature: 0.72,
      maxOutputTokens: 480,
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: 'application/json',
    },
  });

  const callModel = async (modelName, timeoutMs) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(key)}`;
      return await fetch(endpoint, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: payloadBody,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  try {
    const primaryModel = _enPreferFallbackModel ? 'gemini-2.5-flash' : 'gemini-2.5-flash-lite';
    const startedAt = Date.now();
    let res = await callModel(primaryModel, 2800);

    if (res.status === 404 && primaryModel === 'gemini-2.5-flash-lite') {
      _enPreferFallbackModel = true;
      const remainMs = Math.max(900, 2800 - (Date.now() - startedAt));
      res = await callModel('gemini-2.5-flash', remainMs);
    }

    if (!res.ok) {
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        _enLlmCooldownUntil = Date.now() + 10 * 60 * 1000;
      } else if (res.status === 429) {
        _enLlmCooldownUntil = Date.now() + 90 * 1000;
      } else {
        _enLlmFailStreak += 1;
        if (_enLlmFailStreak >= 2) _enLlmCooldownUntil = Date.now() + 45 * 1000;
      }
      throw new Error(`Gemini HTTP ${res.status}`);
    }

    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = parseLooseJsonEn(raw);
    if (!parsed?.teacherReplyEn) {
      _enLlmFailStreak += 1;
      if (_enLlmFailStreak >= 2) _enLlmCooldownUntil = Date.now() + 45 * 1000;
      throw new Error('Invalid AI payload');
    }

    _enLlmFailStreak = 0;
    _enLlmCooldownUntil = 0;

    const aiMistakes = Array.isArray(parsed.mistakes)
      ? parsed.mistakes.filter((m) => m && m.wrong && m.right)
      : offlineCorrection.mistakes;

    return {
      source: 'gemini',
      teacherReplyEn: parsed.teacherReplyEn,
      teacherReplyVi: parsed.teacherReplyVi || '',
      correction: {
        whatYouSaid: userText,
        correctedSentence: parsed.correctedSentence || offlineCorrection.correctedSentence,
        hasMistakes: aiMistakes.length > 0,
        mistakes: aiMistakes,
        nativeUpgrade: parsed.nativeUpgrade || offlineCorrection.nativeUpgrade,
        whyVi: parsed.whyVi || offlineCorrection.whyVi,
        keyExpr: parsed.keyExpr || offlineCorrection.keyExpr,
      },
      hints: (Array.isArray(parsed.nextHints) ? parsed.nextHints : []).map((t, i) => ({
        level: i === 0 ? 'Tự nhiên' : 'Chuẩn Mỹ',
        text: t,
      })),
    };
  } catch (_) {
    if (Date.now() >= _enLlmCooldownUntil) {
      _enLlmFailStreak += 1;
      if (_enLlmFailStreak >= 2) _enLlmCooldownUntil = Date.now() + 45 * 1000;
    }
    return fallbackResult('offline-fallback');
  }
}

// ==================== GÓI 2: PHÂN TÍCH GIỌNG THẬT (GEMINI AUDIO) + SOI LỖI ÂM VỊ & TRỌNG ÂM ====================
const PHONEME_STRESS_TRAPS = {
  vehicle: { stress: 'VE-hi-cle', sound: 'Âm câm "h"', tip: 'Chữ "h" hoàn toàn câm — đọc /ˈviː.ə.kəl/, nhấn mạnh âm 1 "VEE"!' },
  negotiate: { stress: 'ne-GO-ti-ate', sound: '/ʃ/ & trọng âm 2', tip: 'Nhấn mạnh âm 2 "GO", đuôi đọc /ʃi.eɪt/ ("nơ-GÔU-si-ây-t")!' },
  schedule: { stress: 'SCHE-dule', sound: '/sk/ kiểu Mỹ', tip: 'Giọng Mỹ đọc /ˈskedʒ.uːl/ ("SKE-dùl"), không đọc "sê-điu"!' },
  warranty: { stress: 'WAR-ran-ty', sound: '/ɔːr/ & Flap T', tip: 'Uốn lưỡi chữ R Mỹ và bật nhẹ âm cuối /ti/ ("WÓR-rần-ty")!' },
  infrastructure: { stress: 'IN-fra-struc-ture', sound: 'Trọng âm 1 + /tʃər/', tip: 'Nhấn âm 1 "IN", đuôi "-ture" đọc gọn /tʃər/ ("chờr")!' },
  sustainable: { stress: 'sus-TAIN-a-ble', sound: 'Trọng âm 2', tip: 'Nhấn rõ âm 2 "TAIN" (/eɪ/), không đọc ngang bằng!' },
  entrepreneur: { stress: 'en-tre-pre-NEUR', sound: 'Trọng âm cuối', tip: 'Nhấn mạnh âm cuối "NEUR" (/nɜːr/), uốn lưỡi chữ R chuẩn Mỹ!' },
  electric: { stress: 'e-LEC-tric', sound: 'Trọng âm 2 + /k/', tip: 'Nhấn mạnh "LEC" và bật rõ âm /k/ cuối từ!' },
  reliable: { stress: 're-LI-a-ble', sound: '/r/ & trọng âm 2', tip: 'Môi hơi tròn khi mở chữ R Mỹ, nhấn cao ở "LI" (/laɪ/)!' },
  develop: { stress: 'de-VEL-op', sound: 'Trọng âm 2', tip: 'Nhấn âm 2 "VEL", KHÔNG nhấn "DE"! Đọc /dɪˈvel.əp/.' },
  battery: { stress: 'BAT-ter-y', sound: 'Flap T kiểu Mỹ', tip: 'Giọng Mỹ nối nhanh thành 2.5 âm "BÁ-đờ-ri" (T kẹp nguyên âm biến thành D nhẹ).' },
  charging: { stress: 'CHAR-ging', sound: '/tʃ/ + /r/', tip: 'Bật hơi mạnh âm "CH" và uốn lưỡi R ở giữa: /ˈtʃɑːr.dʒɪŋ/.' },
  strategy: { stress: 'STRA-te-gy', sound: 'Cụm /str/ + Flap T', tip: 'Đọc liền cụm "str", nhấn âm 1 "STRÁ-đờ-ji"!' },
  budget: { stress: 'BUD-get', sound: '/ʌ/ & /dʒ/', tip: 'Nhấn âm 1 "BẤT", bật rõ âm /t/ cuối nhẹ.' },
  delivery: { stress: 'de-LIV-er-y', sound: 'Trọng âm 2', tip: 'Nhấn cao ở "LIV", không đọc đều "đê-li-vơ-ri"!' },
  revenue: { stress: 'REV-e-nue', sound: 'Trọng âm 1 + /v/', tip: 'Răng trên chạm môi dưới cho âm /v/, nhấn âm 1 "RÉV"!' },
  partner: { stress: 'PART-ner', sound: 'Âm R Mỹ', tip: 'Uốn lưỡi sâu chữ R ở "PART", giữ rõ nhịp 2 âm tiết!' },
  thousand: { stress: 'THOU-sand', sound: '/θ/ đặt lưỡi', tip: 'Đặt đầu lưỡi giữa 2 hàm răng thổi hơi ra cho âm "TH", không đọc thành "th" Việt!' },
  think: { stress: 'THINK', sound: '/θ/ & âm cuối /k/', tip: 'Đặt lưỡi giữa hai răng thổi hơi nhẹ, bật gọn chữ /k/ cuối!' },
  through: { stress: 'THROUGH', sound: '/θr/', tip: 'Thổi hơi "TH" rồi cuộn lưỡi ngay vào chữ R: /θruː/!' },
};

export function analyzePhonemesOffline(targetText, wordScores = [], overall = 82) {
  const words = String(targetText || '')
    .replace(/[^a-zA-Z0-9'\s-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const issues = [];
  const seen = new Set();

  for (const raw of words) {
    const clean = raw.toLowerCase().replace(/[^a-z]/g, '');
    if (!clean || seen.has(clean)) continue;
    const scoreItem = wordScores.find((w) => (w.normalized || '').toLowerCase() === clean);
    const wordScore = scoreItem ? scoreItem.score : overall;

    if (PHONEME_STRESS_TRAPS[clean] && (wordScore < 92 || issues.length < 2)) {
      seen.add(clean);
      const t = PHONEME_STRESS_TRAPS[clean];
      issues.push({
        word: raw,
        stress: t.stress,
        sound: t.sound,
        severity: wordScore < 72 ? 'fix' : 'tip',
        mouthTipVi: t.tip,
      });
    } else if (/th/i.test(clean) && wordScore < 85 && issues.length < 4) {
      seen.add(clean);
      issues.push({
        word: raw,
        stress: raw.toUpperCase(),
        sound: 'Âm /θ/ hoặc /ð/',
        severity: 'fix',
        mouthTipVi: 'Đặt nhẹ đầu lưỡi giữa 2 hàm răng rồi thổi hơi ra — tránh đọc thành "t/d/s" tiếng Việt!',
      });
    } else if (/(ed|ts|ks|ps|st|nd|ld)$/.test(clean) && clean.length >= 4 && wordScore < 86 && issues.length < 4) {
      seen.add(clean);
      issues.push({
        word: raw,
        stress: raw,
        sound: `Âm cuối -${clean.slice(-2)}`,
        severity: 'fix',
        mouthTipVi: `Giữ hơi bật nhẹ đuôi "-${clean.slice(-2)}" ở cuối từ "${raw}" — người Mỹ dựa vào âm cuối để phân biệt thì & số nhiều!`,
      });
    }
  }

  const base = Math.max(48, Math.min(98, Number(overall) || 80));
  return {
    source: 'offline-phoneme',
    overall: base,
    pronunciation: base,
    intonation: Math.max(55, Math.min(97, base - 3)),
    stress: Math.max(54, Math.min(98, base - (issues.filter((i) => i.severity === 'fix').length * 4))),
    endingSounds: Math.max(52, Math.min(98, base - 2)),
    fluency: Math.max(58, Math.min(98, base + 2)),
    phonemeIssues: issues.slice(0, 4),
    coachingVi:
      issues.length > 0
        ? `Tập trung sửa ${issues.length} điểm vàng bên dưới (đặc biệt trọng âm & âm cuối), rồi bấm nút So sánh A/B để nghe giọng Mỹ ↔ giọng anh liền nhau nhé!`
        : 'Khẩu hình và độ rõ từng từ rất tốt! Thử bật nút So sánh A/B để kiểm tra xem ngữ điệu lên–xuống đã mềm như người Mỹ chưa nhé.',
  };
}

// Send REAL recorded audio (base64) directly to Gemini Multimodal when API key is configured; otherwise run offline phoneme & stress engine
export async function analyzeVoiceAudioWithAI({
  base64Audio = null,
  mimeType = 'audio/webm',
  targetText = '',
  transcript = '',
  wordScores = [],
  overall = 80,
  geminiApiKey = '',
} = {}) {
  const offline = analyzePhonemesOffline(targetText, wordScores, overall);

  if (!geminiApiKey || !geminiApiKey.trim() || !base64Audio) {
    return offline;
  }

  const prompt = `You are an elite American English accent coach (better than ELSA Speak) evaluating a Vietnamese business executive's REAL voice recording.
Target American English sentence: "${targetText}"
Browser speech-to-text hint: "${transcript}"

Listen carefully to the attached audio recording and evaluate REAL pronunciation, word stress, ending consonants (/s/, /z/, /t/, /d/, /k/), American flap-T / R-coloring, and natural sentence intonation.
Respond strictly in valid JSON (no markdown fences):
{
  "overall": 0-100,
  "pronunciation": 0-100,
  "intonation": 0-100,
  "stress": 0-100,
  "endingSounds": 0-100,
  "fluency": 0-100,
  "phonemeIssues": [
    { "word": "exact word", "stress": "CAP-stress-form", "sound": "e.g. /θ/ or ending -s", "severity": "fix", "mouthTipVi": "Clear, practical Vietnamese mouth/tongue coaching tip" }
  ],
  "coachingVi": "1-2 encouraging sentences in Vietnamese addressing 'anh' praising what sounded natural and giving 1 highest-impact American accent fix."
}`;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      geminiApiKey.trim()
    )}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: mimeType || 'audio/webm',
                  data: base64Audio,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.35,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!res.ok) throw new Error(`Gemini Audio HTTP ${res.status}`);
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw.replace(/^```json\s*|\s*```$/g, '').trim());

    const clamp = (v, fb) => (typeof v === 'number' && !Number.isNaN(v) ? Math.max(0, Math.min(100, Math.round(v))) : fb);

    return {
      source: 'gemini-audio',
      overall: clamp(parsed.overall, offline.overall),
      pronunciation: clamp(parsed.pronunciation, offline.pronunciation),
      intonation: clamp(parsed.intonation, offline.intonation),
      stress: clamp(parsed.stress, offline.stress),
      endingSounds: clamp(parsed.endingSounds, offline.endingSounds),
      fluency: clamp(parsed.fluency, offline.fluency),
      phonemeIssues:
        Array.isArray(parsed.phonemeIssues) && parsed.phonemeIssues.length
          ? parsed.phonemeIssues.slice(0, 4)
          : offline.phonemeIssues,
      coachingVi: parsed.coachingVi || offline.coachingVi,
    };
  } catch (_) {
    return offline;
  }
}

