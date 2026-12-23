// USpeak Daily — Engine cho 7 Tính năng Nâng Cấp Giao Tiếp (Ngày 0 -> Ngày 6 tự mở lúc 8:00 sáng)
import { analyzeTeacherCorrectionOffline } from './ai-teacher.js';

// ==================== NGÀY 0: KHỞI ĐỘNG 60 GIÂY — DIỆT LỖI NÓI CÁ NHÂN ====================
export const DEFAULT_MISTAKE_DRILLS = [
  {
    id: 'mk-vehicle',
    word: 'electric vehicle',
    sentence: 'Our new electric vehicle delivers strong battery range.',
    ipa: '/ɪˈlek.trɪk ˈviː.ə.kəl/',
    trapVi: 'Chữ H trong "vehicle" CÂM hoàn toàn — đọc "VEE-ə-kəl", KHÔNG đọc "ve-hi-cồ"!',
  },
  {
    id: 'mk-margin',
    word: 'gross margin',
    sentence: 'We protected our gross margin while scaling showroom sales.',
    ipa: '/ɡroʊs ˈmɑːr.dʒɪn/',
    trapVi: 'Bật rõ âm /s/ ở cuối "gross" và /dʒ/ ở "margin", đừng nuốt âm cuối!',
  },
  {
    id: 'mk-schedule',
    word: 'schedule',
    sentence: 'Let me check my schedule and confirm before five.',
    ipa: '/ˈskedʒ.uːl/',
    trapVi: 'Giọng Mỹ đọc "SKED-jool" (âm /sk/), bật rõ âm /l/ cuối lưỡi chạm chân răng trên.',
  },
  {
    id: 'mk-agree',
    word: 'I totally agree',
    sentence: 'I totally agree with your timeline for the charging rollout.',
    ipa: '/aɪ ˈtoʊ.ɾə.li əˈɡriː/',
    trapVi: 'Tránh lỗi dịch Việt-Anh "I very agree" — người Mỹ luôn nói "I totally agree"!',
  },
  {
    id: 'mk-warranty',
    word: 'battery warranty',
    sentence: 'Every fleet vehicle includes a ten-year battery warranty.',
    ipa: '/ˈbæɾ.ə.ri ˈwɔːr.ən.ti/',
    trapVi: 'Dùng Flap-T chuẩn Mỹ cho "battery" (BA-də-ree) và nhấn âm 1 của "WOR-ən-tee".',
  },
  {
    id: 'mk-focus',
    word: 'focus on',
    sentence: 'Let us focus on customer experience and fast delivery.',
    ipa: '/ˈfoʊ.kəs ɑːn/',
    trapVi: 'Nối mượt /s/ sang "on" → "FO-kə-son", giữ âm /oʊ/ tròn môi.',
  },
];

export function buildPersonalWarmupDrills(storage) {
  const weakWords = storage.getTopWeakWords(6) || [];
  const customDrills = weakWords.slice(0, 3).map((w, idx) => ({
    id: `weak-${w.word}-${idx}`,
    word: w.word,
    sentence: `Let's practice ${w.word} clearly in a natural American sentence.`,
    ipa: `Điểm lần trước: ${w.lastScore}% · Sai ${w.count} lần`,
    trapVi: `Từ "${w.word}" từng bị chấm ${w.lastScore}% — đọc chậm tách rõ trọng âm & âm cuối để đạt ≥ 85% và xóa khỏi sổ lỗi!`,
    isPersonal: true,
  }));

  const needed = Math.max(0, 3 - customDrills.length);
  const filler = DEFAULT_MISTAKE_DRILLS.filter(
    (d) => !customDrills.some((c) => c.word.toLowerCase() === d.word.toLowerCase())
  ).slice(0, needed);

  return [...customDrills, ...filler];
}

// ==================== NGÀY 1: PHẢN XẠ 2 GIÂY (ZERO-HESITATION DRILL) ====================
export const AMERICAN_STALL_OPENERS = [
  { en: "That's a great question — from our side...", vi: 'Câu hỏi rất hay — về phía bên tôi...' },
  { en: 'Let me break that down quickly:', vi: 'Để tôi phân tích gọn ý đó thành vài điểm:' },
  { en: 'Honestly, the short answer is...', vi: 'Nói thẳng thì câu trả lời ngắn gọn là...' },
  { en: 'Great point — here is how we see it:', vi: 'Ý rất chuẩn — góc nhìn của tụi tôi thế này:' },
  { en: 'Let me walk you through the numbers:', vi: 'Để tôi điểm nhanh các con số cho anh nhé:' },
  { en: 'To be totally transparent with you...', vi: 'Chia sẻ thật minh bạch với anh luôn...' },
];

export const TWO_SECOND_CHALLENGES = [
  {
    id: 'r2-1',
    partnerEn: 'Why should we choose your EV fleet over diesel vans right now?',
    partnerVi: 'Tại sao chúng tôi nên chọn đội xe điện bên anh thay vì xe dầu ngay lúc này?',
    starterEn: "That's a great question — from our side, lower fuel and maintenance costs pay back in under three years.",
  },
  {
    id: 'r2-2',
    partnerEn: 'Can your team cut delivery lead time from four weeks to two?',
    partnerVi: 'Team anh có rút thời gian giao xe từ 4 tuần xuống 2 tuần được không?',
    starterEn: 'To be totally transparent with you, we can ship the first batch in two weeks from our regional hub.',
  },
  {
    id: 'r2-3',
    partnerEn: 'What happened to showroom conversion rate last month?',
    partnerVi: 'Chuyện gì xảy ra với tỷ lệ chốt đơn showroom tháng vừa rồi vậy?',
    starterEn: 'Let me break that down quickly: foot traffic stayed high, and we are speeding up financing approval this month.',
  },
  {
    id: 'r2-4',
    partnerEn: 'How reliable is your battery warranty after five years?',
    partnerVi: 'Bảo hành pin bên anh đáng tin cỡ nào sau 5 năm sử dụng?',
    starterEn: 'Honestly, the short answer is every vehicle comes with a ten-year battery warranty and nationwide service centers.',
  },
  {
    id: 'r2-5',
    partnerEn: 'What is your biggest priority for Q3 growth?',
    partnerVi: 'Ưu tiên lớn nhất của anh cho tăng trưởng Quý 3 là gì?',
    starterEn: 'Great point — here is how we see it: expanding fast-charging coverage and lifting test-drive conversion.',
  },
  {
    id: 'r2-6',
    partnerEn: 'Are you free to grab a quick coffee after the conference?',
    partnerVi: 'Họp hội nghị xong anh có rảnh đi uống cà phê nhanh không?',
    starterEn: 'I would love to! Give me five minutes to wrap up an email and I will meet you in the lobby.',
  },
];

export function evaluateZeroHesitation(transcript, latencyMs = 2000) {
  const clean = String(transcript || '').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const fillerMatches = clean.match(/\b(um+|uh+|er+|ah+|hmm+)\b/gi) || [];
  const usedProOpener = /(great question|break that down|short answer|great point|walk you through|transparent|honestly|from our side|i would love)/i.test(clean);
  const speedBonus = latencyMs <= 2500 ? 15 : latencyMs <= 4000 ? 8 : 0;
  const base = Math.min(75, words.length * 6) + speedBonus + (usedProOpener ? 12 : 0) - fillerMatches.length * 10;
  const score = Math.max(35, Math.min(98, base));
  return {
    score,
    wordCount: words.length,
    fillerCount: fillerMatches.length,
    usedProOpener,
    latencySec: (latencyMs / 1000).toFixed(1),
    verdict:
      score >= 85
        ? '⚡ Bật miệng cực nhanh & chuẩn Giám đốc Mỹ!'
        : score >= 68
          ? '👍 Phản xạ ổn — thử mở đầu bằng cụm câu giờ Mỹ để mượt hơn nữa!'
          : '🔥 Hơi ngập ngừng — bấm nghe mẫu cụm câu giờ rồi bật miệng ngay trong 2 giây nhé!',
  };
}

// ==================== NGÀY 2: NHẬT KÝ NÓI 60 GIÂY CUỐI NGÀY ====================
export function upgradeVoiceDiaryEntry(rawText) {
  const text = String(rawText || '').trim();
  const correction = analyzeTeacherCorrectionOffline(text, '');
  const baseFixed = (correction?.correctedSentence || text)
    .replace(/\bi\b/g, 'I')
    .replace(/\s+/g, ' ')
    .trim();

  const casualUS = baseFixed.startsWith('Today') || baseFixed.startsWith('I ')
    ? `${baseFixed}${/[.!?]$/.test(baseFixed) ? '' : '.'}`
    : `Honestly, today went pretty well — ${baseFixed}${/[.!?]$/.test(baseFixed) ? '' : '.'}`;

  const execUS = `Quick recap from today: ${baseFixed.charAt(0).toLowerCase()}${baseFixed.slice(1)}${/[.!?]$/.test(baseFixed) ? '' : '.'} Looking ahead, our top priority tomorrow is keeping momentum high.`;

  return {
    original: text,
    correction,
    casualUS,
    execUS,
    wordCount: text.split(/\s+/).filter(Boolean).length,
    date: new Date().toLocaleDateString('vi-VN'),
  };
}

// ==================== NGÀY 4: DỊCH Ý VIỆT -> 3 CÂU CHUẨN MỸ TRONG 1 GIÂY ====================
export const VI_TO_US_TEMPLATES = [
  {
    keywords: ['giao xe', 'tiến độ', 'cuối tháng', 'lô xe', 'kịp'],
    intentLabel: 'Chốt tiến độ giao lô xe',
    friendly: "Hey! Let's aim to get this EV batch delivered before the end of the month, okay?",
    polite: 'Could we align on a schedule to finalize delivery of this vehicle batch before month-end?',
    executive: 'We need to lock in delivery for this entire fleet batch before month-end — let us confirm milestones today.',
  },
  {
    keywords: ['giá', 'chiết khấu', 'giảm giá', 'đắt', 'ngân sách', 'margin'],
    intentLabel: 'Thương lượng giá & bảo vệ biên lợi nhuận',
    friendly: "I hear you on the price! Let's see how we can add extra charging perks to make it a great deal.",
    polite: 'While our base pricing is structured to protect quality, we can include complimentary maintenance and charging credits.',
    executive: 'We hold firm on sticker price to protect resale value, and instead deliver stronger TCO through our warranty and charging package.',
  },
  {
    keywords: ['họp', 'lịch', 'dời', 'trễ', 'bận', 'gặp'],
    intentLabel: 'Đặt / dời lịch họp chuyên nghiệp',
    friendly: "Hey, any chance we could push our meeting back by thirty minutes? I'm wrapping up another call.",
    polite: 'Would it be possible to reschedule our call to tomorrow morning so we can review the full numbers?',
    executive: 'Let us move our review to 9 AM tomorrow so both teams come ready to sign off on final action items.',
  },
  {
    keywords: ['pin', 'sạc', 'trạm sạc', 'bảo hành', 'quãng đường'],
    intentLabel: 'Tư vấn Pin, Trạm sạc & Bảo hành',
    friendly: 'No need to stress about charging — a quick twenty-eight minute coffee stop gets you back to eighty percent!',
    polite: 'Our vehicles offer over four hundred kilometers of range, backed by a ten-year battery warranty and fast-charging hubs.',
    executive: 'Between our liquid-cooled LFP battery, ten-year warranty, and expanding DC fast network, range anxiety is completely solved.',
  },
  {
    keywords: ['xin lỗi', 'lỗi', 'khiếu nại', 'khách', 'vip', 'chậm'],
    intentLabel: 'Xử lý khiếu nại & Giữ chân khách VIP',
    friendly: "I'm really sorry for the hassle — I'm jumping on this personally right now to get it sorted for you.",
    polite: 'I sincerely apologize for the delay. I have escalated your case to our senior team and will update you within two hours.',
    executive: 'I take full ownership of this delay. We are dispatching a priority replacement today along with a complimentary courtesy EV.',
  },
  {
    keywords: ['cảm ơn', 'hợp tác', 'đối tác', 'tuyệt vời', 'chào'],
    intentLabel: 'Cảm ơn & Kết nối đối tác Mỹ',
    friendly: 'Thanks a ton for making time today — really excited about what we are building together!',
    polite: 'Thank you for a very productive discussion today. I will follow up with our next steps shortly.',
    executive: 'I truly appreciate your partnership. Let us execute on Q3 targets and build long-term momentum together.',
  },
];

export function convertVietnameseTo3USTones(viText) {
  const input = String(viText || '').trim();
  const lower = input.toLowerCase();
  const matched =
    VI_TO_US_TEMPLATES.find((tpl) => tpl.keywords.some((kw) => lower.includes(kw))) || null;

  if (matched) {
    return {
      input,
      matchedTitle: matched.intentLabel,
      friendly: matched.friendly,
      polite: matched.polite,
      executive: matched.executive,
      source: 'instant',
    };
  }

  return {
    input,
    matchedTitle: 'Chuyển ý giao tiếp chuẩn Mỹ (3 sắc thái)',
    friendly: `Hey, quick thought on "${input}" — let's chat for a minute and figure out the easiest way forward!`,
    polite: `I wanted to follow up regarding "${input}" — could we align on the best next step this week?`,
    executive: `To keep momentum strong on "${input}", let us confirm the key owner, target KPI, and deadline today.`,
    source: 'template',
  };
}

export async function convertVietnameseWithAIOrOffline(viText, geminiApiKey = '') {
  const fallback = convertVietnameseTo3USTones(viText);
  const key = String(geminiApiKey || '').trim();
  if (!key || !viText.trim()) return fallback;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`;
    const prompt = `You are an American executive English coach. Convert this Vietnamese business/daily intent into 3 natural, idiomatic American English spoken sentences (NO stiff textbook English).
Vietnamese intent: "${viText}"
Return STRICT JSON only:
{"matchedTitle":"short Vietnamese label","friendly":"casual friendly American spoken version","polite":"warm professional American version","executive":"sharp CEO/Director American version"}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 320 },
      }),
    });
    if (!res.ok) return fallback;
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return fallback;
    const parsed = JSON.parse(jsonMatch[0]);
    if (parsed.friendly && parsed.polite && parsed.executive) {
      return {
        input: viText,
        matchedTitle: parsed.matchedTitle || 'AI chuyển ý chuẩn Mỹ',
        friendly: parsed.friendly,
        polite: parsed.polite,
        executive: parsed.executive,
        source: 'gemini',
      };
    }
    return fallback;
  } catch (_) {
    return fallback;
  }
}

// ==================== NGÀY 5: PHÒNG CHẤT VẤN ÁP LỰC CAO (TOUGH Q&A) ====================
export const PRESSURE_QA_ROUNDS = [
  {
    id: 'pqa-1',
    role: '🔥 CFO Khó tính',
    askEn: "Cut the fluff — why should I approve half a million dollars for new charging hubs when payback takes over two years?",
    askVi: 'Bỏ rào đón đi — tại sao tôi phải duyệt nửa triệu đô xây trạm sạc mới khi thời gian hoàn vốn mất hơn 2 năm?',
    strategyVi: 'Giữ bình tĩnh → Ghi nhận góc nhìn CFO → Đưa 2 con số lợi ích (kéo doanh số xe + doanh thu sạc lặp lại).',
    sampleEn: "Fair challenge. Beyond station revenue itself, each hub lifts nearby showroom sales by thirty percent, cutting total company payback to fourteen months.",
  },
  {
    id: 'pqa-2',
    role: '⚡ Khách VIP Bức xúc',
    askEn: "I paid top dollar for a flagship EV and my car has been in the shop for five days! Why shouldn't I post this online?",
    askVi: 'Tôi bỏ tiền mua mẫu xe điện cao cấp nhất mà xe nằm xưởng 5 ngày rồi! Sao tôi không đăng lên mạng luôn đi?',
    strategyVi: 'Không đôi co → Xin lỗi & nhận trách nhiệm trực tiếp → Đưa giải pháp ngay lập tức (xe mượn VIP + lịch giao giờ chính xác).',
    sampleEn: "You have every right to be upset, and I take personal ownership. I am sending a flagship loaner EV to your door within two hours and overseeing your repair directly.",
  },
  {
    id: 'pqa-3',
    role: '🤝 Đối tác Ép giá Lô xe',
    askEn: "Look, either you drop the fleet price by twelve percent today, or we're signing with your rival tomorrow morning.",
    askVi: 'Nói thẳng luôn, hoặc anh giảm giá lô xe 12% hôm nay, hoặc sáng mai chúng tôi ký với đối thủ.',
    strategyVi: 'Không hoảng loạn giảm giá phá biên → Chuyển sang Tổng chi phí sở hữu (TCO) + gói giá trị cộng thêm.',
    sampleEn: "I respect your deadline. Cutting twelve percent would compromise service quality, so instead let me add three years of free maintenance and priority mobile support — saving you fifteen percent over the lease.",
  },
  {
    id: 'pqa-4',
    role: '🏛 Hội đồng Quản trị',
    askEn: "Your competitor just slashed prices across all trims — are we losing market share this quarter?",
    askVi: 'Đối thủ vừa đại hạ giá toàn bộ phiên bản — quý này mình có đang bị mất thị phần không?',
    strategyVi: 'Trả lời thẳng có/không → Cho thấy số liệu test-drive & giữ chân khách → Khẳng định chiến lược giá trị.',
    sampleEn: "We saw a brief two-week dip in inquiries, then rebounded strongly. Our test-drive conversion is actually up eighteen percent because buyers prioritize warranty and charging reliability over deep discounts.",
  },
  {
    id: 'pqa-5',
    role: '🎤 Nhà báo Công nghệ',
    askEn: "Critics say electric vehicles still aren't practical for long family road trips. What's your honest response?",
    askVi: 'Giới phê bình nói xe điện vẫn chưa thực tế cho các chuyến đi xa cùng gia đình. Anh trả lời thẳng thắn sao?',
    strategyVi: 'Đồng cảm nhẹ → Đưa trải nghiệm thật (sạc 28 phút nghỉ uống cà phê) → Mời trải nghiệm thực tế.',
    sampleEn: "Five years ago that was true, but today our SUV covers over four hundred kilometers and charges from ten to eighty percent in twenty-eight minutes — right in the time a family grabs coffee.",
  },
  {
    id: 'pqa-6',
    role: '💼 Ứng viên Quản lý Đòi lương cao',
    askEn: "Your base salary offer is twenty percent below what another automaker offered me. Why should I join your team?",
    askVi: 'Mức lương cứng bên anh thấp hơn hãng xe khác 20%. Tại sao tôi nên về đội của anh?',
    strategyVi: 'Công nhận năng lực ứng viên → Bán tầm nhìn tăng trưởng + thưởng KPI không trần + quyền tự chủ.',
    sampleEn: "I love that you know your value. While our base is disciplined, our uncapped quarterly performance bonus puts top managers thirty percent above market, plus you will build a flagship region from day one.",
  },
];
