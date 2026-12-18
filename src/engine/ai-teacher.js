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

// Optional Real Gemini AI Online Teacher (uses user's free Google AI Studio key stored locally in browser)
export async function askLiveAITeacher({
  apiKey,
  userText,
  history = [],
  classTitle = 'Open Live Coaching',
  roleContext = '',
  fallbackTurnIndex = 0,
  suggestedUpgrade = '',
}) {
  const key = String(apiKey || '').trim();
  const offlineCorrection = analyzeTeacherCorrectionOffline(userText, suggestedUpgrade);

  if (!key) {
    const offlineReply = generateFreeTalkReply(userText, fallbackTurnIndex);
    return {
      source: 'offline',
      teacherReplyEn: offlineReply.coach,
      teacherReplyVi: offlineReply.vi,
      correction: offlineCorrection,
      hints: offlineReply.hints || [],
    };
  }

  const recentDialogue = history
    .slice(-6)
    .map((m) => `${m.role === 'coach' ? 'Teacher Emma' : 'Student (EV Director)'}: ${m.text}`)
    .join('\n');

  const systemPrompt = `You are Coach Emma, a warm, encouraging American English online tutor teaching a Vietnamese Director/Manager in the Electric Vehicle (EV) industry.
Current class: ${classTitle}.
Context: ${roleContext || 'Open 1-on-1 live spoken English conversation.'}

Carefully inspect the student's spoken sentence for grammar, preposition, or Vietnamese-to-English mistakes (e.g. "I very like", "because...so", "discuss about", "in Monday", "he don't", missing articles/prepositions).

Respond STRICTLY as a valid JSON object (no markdown fences) with these exact keys:
{
  "teacherReplyEn": "Your warm, natural spoken American English response (2-3 short conversational sentences, ending with 1 engaging follow-up question so the student keeps speaking).",
  "teacherReplyVi": "Natural Vietnamese translation of teacherReplyEn.",
  "correctedSentence": "The student's sentence with any grammar or wording mistakes fixed cleanly.",
  "mistakes": [{"type": "Ngữ pháp / Giới từ / Cách dùng từ", "wrong": "exact wrong phrase", "right": "exact corrected phrase", "reasonVi": "1 concise Vietnamese explanation"}],
  "nativeUpgrade": "How a confident American executive would naturally say what the student just said (1 crisp sentence).",
  "whyVi": "1-2 short, encouraging Vietnamese sentences explaining what the student did well and why nativeUpgrade sounds more natural.",
  "keyExpr": "1 short golden phrase (3-6 words) from nativeUpgrade to memorize.",
  "nextHints": ["Simple natural reply option", "Executive American reply option"]
}`;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `${systemPrompt}\n\nRecent conversation:\n${recentDialogue}\n\nStudent just spoke: "${userText}"`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.65,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw.replace(/^```json\s*|\s*```$/g, '').trim());

    if (!parsed.teacherReplyEn) throw new Error('Invalid AI payload');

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
      hints: (parsed.nextHints || []).map((t, i) => ({
        level: i === 0 ? 'Tự nhiên' : 'Chuẩn Mỹ',
        text: t,
      })),
    };
  } catch (_) {
    const offlineReply = generateFreeTalkReply(userText, fallbackTurnIndex);
    return {
      source: 'offline-fallback',
      teacherReplyEn: offlineReply.coach,
      teacherReplyVi: offlineReply.vi,
      correction: offlineCorrection,
      hints: offlineReply.hints || [],
    };
  }
}
