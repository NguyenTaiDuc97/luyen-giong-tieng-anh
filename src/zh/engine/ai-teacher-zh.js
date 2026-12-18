// HuaSpeak Daily — Gia sư AI Tiếng Trung Giản Thể (Cô Linh · 林老师) & Chấm nhịp nói chữ/phút

export function computeMandarinFluency(text, durationMs = 0) {
  const chars = Array.from(String(text || '').replace(/[\s，。！？、；：“”‘’（）,.!?;:'"()\-]/g, ''));
  const charCount = chars.length;

  let cpm = null;
  let paceLabel = 'Tự nhiên';
  if (durationMs >= 700 && charCount >= 2) {
    cpm = Math.round((charCount / (durationMs / 1000)) * 60);
    if (cpm < 95) paceLabel = 'Hơi chậm — thử nối liền cụm từ tự tin hơn';
    else if (cpm <= 210) paceLabel = 'Nhịp nói chuẩn người bản xứ!';
    else paceLabel = 'Hơi nhanh — thả chậm chút để rõ 4 thanh điệu';
  }

  return { charCount, cpm, paceLabel };
}

// Bộ sửa câu ngoại tuyến thông minh giúp người mới nói tiếng Trung mềm mại, đúng khẩu ngữ Trung Quốc
const OFFLINE_ZH_UPGRADES = [
  {
    re: /多少钱/u,
    upgrade: '请问这个怎么卖？能便宜一点儿吗？',
    pinyin: 'Qǐngwèn zhège zěnme mài? Néng piányi yìdiǎnr ma?',
    whyVi: 'Thêm "请问" (xin hỏi) và "怎么卖" nghe lịch sự, thân thiện và đúng khẩu ngữ mua sắm tại Trung Quốc hơn nói cộc "多少钱".',
    keyExpr: '请问这个怎么卖？ (Xin hỏi cái này bán thế nào?)',
  },
  {
    re: /我要|我想买|给我/u,
    upgrade: '麻烦帮我拿一下这个，谢谢！',
    pinyin: 'Máfán bāng wǒ ná yíxià zhège, xièxie!',
    whyVi: 'Dùng "麻烦帮我..." (phiền bạn giúp tôi...) khiến người Trung Quốc rất quý và phục vụ nhiệt tình hơn hẳn "我要".',
    keyExpr: '麻烦帮我... (Phiền bạn giúp tôi...)',
  },
  {
    re: /很好吃|喜欢吃/u,
    upgrade: '这道菜太好吃了，味道特别正宗！',
    pinyin: 'Zhè dào cài tài hǎochī le, wèidao tèbié zhèngzōng!',
    whyVi: 'Cấu trúc "太...了" + "特别正宗" (cực kỳ chuẩn vị) là cách khen món ăn cực tự nhiên của người Trung.',
    keyExpr: '太好吃了！(Ngon quá trời luôn!)',
  },
  {
    re: /不知道|不懂|听不懂/u,
    upgrade: '不好意思，我没太听清楚，可以再说慢一点儿吗？',
    pinyin: 'Bù hǎoyìsi, wǒ méi tài tīng qīngchu, kěyǐ zài shuō màn yìdiǎnr ma?',
    whyVi: 'Câu "cứu cánh" siêu lịch sự khi nghe người Trung nói nhanh — dùng được trong mọi tình huống!',
    keyExpr: '可以再说慢一点儿吗？ (Có thể nói chậm lại chút được không?)',
  },
  {
    re: /谢谢|感谢/u,
    upgrade: '真的太谢谢你了，麻烦你了！',
    pinyin: 'Zhēnde tài xièxie nǐ le, máfán nǐ le!',
    whyVi: 'Thêm "真的太...了" (thật sự cảm ơn quá) tạo cảm giác ấm áp, gần gũi hơn hẳn chỉ nói "谢谢".',
    keyExpr: '真的太谢谢你了！(Thật sự cảm ơn bạn nhiều lắm!)',
  },
  {
    re: /你好|认识你/u,
    upgrade: '你好呀！很高兴认识你，我叫小兰，来自越南。',
    pinyin: 'Nǐ hǎo ya! Hěn gāoxìng rènshi nǐ, wǒ jiào Xiǎolán, láizì Yuènán.',
    whyVi: 'Thêm trợ từ ngữ khí "呀 (ya)" sau "你好" nghe nhẹ nhàng, dễ thương và tự nhiên hơn rất nhiều.',
    keyExpr: '你好呀！很高兴认识你 (Chào bạn nhé! Rất vui được quen bạn)',
  },
  {
    re: /去|怎么走|在哪/u,
    upgrade: '请问一下，去地铁站怎么走比较方便？',
    pinyin: 'Qǐngwèn yíxià, qù dìtiězhàn zěnme zǒu bǐjiào fāngbiàn?',
    whyVi: 'Cụm "请问一下...怎么走比较方便" là câu hỏi đường chuẩn bản xứ, lịch sự và dễ nhận được chỉ dẫn chi tiết.',
    keyExpr: '请问一下...怎么走？ (Cho hỏi chút... đi thế nào?)',
  },
];

export function offlineMandarinCorrection(userText, fallbackUpgrade = null) {
  const clean = String(userText || '').trim();
  for (const rule of OFFLINE_ZH_UPGRADES) {
    if (rule.re.test(clean)) {
      return {
        whatYouSaid: clean,
        nativeUpgrade: rule.upgrade,
        nativePinyin: rule.pinyin,
        whyVi: rule.whyVi,
        keyExpr: rule.keyExpr,
      };
    }
  }

  if (fallbackUpgrade) {
    return {
      whatYouSaid: clean,
      nativeUpgrade: fallbackUpgrade.hanzi,
      nativePinyin: fallbackUpgrade.pinyin,
      whyVi: fallbackUpgrade.whyVi || 'Cô Linh nâng cấp câu của chị sang khẩu ngữ tự nhiên hay dùng tại Bắc Kinh / Thượng Hải nhé!',
      keyExpr: fallbackUpgrade.keyExpr || '',
    };
  }

  return {
    whatYouSaid: clean,
    nativeUpgrade: '说得很不错！你可以试着加上“呢、吧、呀”让语气更自然。',
    nativePinyin: 'Shuō de hěn búcuò! Nǐ kěyǐ shìzhe jiāshàng "ne, ba, ya" ràng yǔqì gèng zìrán.',
    whyVi: 'Ý của chị đã rõ ràng rồi! Khi giao tiếp đời thường, thêm trợ từ ngữ khí cuối câu sẽ giúp giọng mềm mại như người bản xứ.',
    keyExpr: '说得很不错！(Nói rất tốt!)',
  };
}

export async function askGeminiMandarinTeacher({ apiKey, classContext, history = [], userText }) {
  if (!apiKey) return null;

  const systemPrompt = [
    'Bạn là Cô Linh (林老师), giáo viên dạy tiếng Trung Giản thể (Phổ thông Bắc Kinh) 1-1 cực kỳ ấm áp, kiên nhẫn cho học viên nữ người Việt Nam.',
    'QUY TẮC TUYỆT ĐỐI: Chỉ dùng Tiếng Trung Giản thể (简体中文) + Pinyin có dấu thanh đầy đủ + giải thích bằng Tiếng Việt. TUYỆT ĐỐI KHÔNG dùng bất kỳ từ tiếng Anh nào.',
    `Bối cảnh buổi học: ${classContext}`,
    'Trả về DUY NHẤT JSON hợp lệ theo đúng cấu trúc:',
    '{"replyZh":"câu Cô Linh đáp lại ngắn gọn tự nhiên 1-2 câu bằng chữ Hán giản thể","replyPinyin":"phiên âm Pinyin có dấu thanh cho replyZh","replyVi":"dịch nghĩa tiếng Việt cho replyZh","nativeUpgrade":"phiên bản nâng cấp chuẩn khẩu ngữ Trung Quốc cho câu học viên vừa nói","nativePinyin":"Pinyin cho nativeUpgrade","whyVi":"giải thích 1 câu tiếng Việt ngắn gọn vì sao sửa như vậy hay hơn","keyExpr":"1 cụm khẩu ngữ hay nhất kèm nghĩa Việt"}',
  ].join('\n');

  const contents = [
    ...history.slice(-6).map((m) => ({
      role: m.role === 'coach' ? 'model' : 'user',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: userText }] },
  ];

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.6,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) throw new Error('Gemini API error');
  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const parsed = JSON.parse(rawText);
  return {
    replyZh: parsed.replyZh || '说得很好！你再多说一句好吗？',
    replyPinyin: parsed.replyPinyin || 'Shuō de hěn hǎo! Nǐ zài duō shuō yí jù hǎo ma?',
    replyVi: parsed.replyVi || 'Chị nói tốt lắm! Chị nói thêm một câu nữa nhé?',
    correction: {
      whatYouSaid: userText,
      nativeUpgrade: parsed.nativeUpgrade || userText,
      nativePinyin: parsed.nativePinyin || '',
      whyVi: parsed.whyVi || 'Cô đã điều chỉnh lại để câu tự nhiên đúng khẩu ngữ Trung Quốc hơn.',
      keyExpr: parsed.keyExpr || '',
    },
  };
}
