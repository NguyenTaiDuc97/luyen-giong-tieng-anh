// USpeak Daily — Live AI Online Teacher Engine (Gemini API + Smart Built-in Coach + WPM Fluency Evaluator)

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

// Local smart grammar & naturalness teacher correction (works 100% offline with zero API key)
export function analyzeTeacherCorrectionOffline(userText, suggestedUpgrade = '') {
  const clean = String(userText || '').trim();
  const lower = clean.toLowerCase();

  let nativeUpgrade = suggestedUpgrade || clean;
  let whyVi = 'Cách diễn đạt của anh đã rõ ý! Dưới đây là bản tinh chỉnh tự nhiên hơn theo văn phong người Mỹ.';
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
    nativeUpgrade = suggestedUpgrade || clean.replace(/\bvery (good|nice|happy|big|fast|busy)\b/i, replacement.split(' / ')[0]);
    whyVi = `Thay cụm "very ${m?.[1]}" bằng "${replacement}" giúp tiếng Anh của anh nghe bản xứ và giàu sức nặng hơn.`;
    keyExpr = replacement;
  } else if (/\bi think\b.*\bso\b|\bbecause\b.*\bso\b/.test(lower)) {
    nativeUpgrade = suggestedUpgrade || clean.replace(/\bso\b/i, '').replace(/\s+/g, ' ').trim();
    whyVi = 'Lỗi kinh điển của người Việt: trong tiếng Anh đã dùng "Because" thì KHÔNG dùng thêm "so" ở vế sau!';
    keyExpr = 'Because A, B (bỏ "so")';
  } else if (/\bi want to\b/.test(lower)) {
    nativeUpgrade = suggestedUpgrade || clean.replace(/\bi want to\b/i, "I'd love to");
    whyVi = 'Trong giao tiếp lịch sự kiểu Mỹ, "I\'d love to..." mềm mại và chuyên nghiệp hơn "I want to...".';
    keyExpr = "I'd love to...";
  } else if (clean.split(/\s+/).length < 5 && suggestedUpgrade) {
    nativeUpgrade = suggestedUpgrade;
    whyVi = 'Câu anh nói đúng ý nhưng hơi ngắn. Thử mở rộng thêm 1 vế như mẫu bảng trắng để tập giữ hơi nói dài hơn!';
    keyExpr = suggestedUpgrade.split(/[,.!?]/)[0];
  } else if (suggestedUpgrade) {
    nativeUpgrade = suggestedUpgrade;
    keyExpr = suggestedUpgrade.split(/[,.!?—]/)[0].trim();
  } else {
    nativeUpgrade = clean;
    whyVi = 'Câu trả lời rất rõ ràng và tự nhiên! Cứ giữ nhịp tự tin này và nhớ nhấn cao ở từ khóa chính.';
    keyExpr = 'Giữ nhịp nhấn trọng âm rõ!';
  }

  return {
    whatYouSaid: clean,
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

Respond STRICTLY as a valid JSON object (no markdown fences) with these exact keys:
{
  "teacherReplyEn": "Your warm, natural spoken American English response (2-3 short conversational sentences, ending with 1 engaging follow-up question so the student keeps speaking).",
  "teacherReplyVi": "Natural Vietnamese translation of teacherReplyEn.",
  "nativeUpgrade": "How a confident American native speaker / executive would naturally say what the student just said (1 crisp sentence).",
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
          temperature: 0.7,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw.replace(/^```json\s*|\s*```$/g, '').trim());

    if (!parsed.teacherReplyEn) throw new Error('Invalid AI payload');

    return {
      source: 'gemini',
      teacherReplyEn: parsed.teacherReplyEn,
      teacherReplyVi: parsed.teacherReplyVi || '',
      correction: {
        whatYouSaid: userText,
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
    // Seamless fallback to smart built-in teacher so the live lesson never breaks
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
