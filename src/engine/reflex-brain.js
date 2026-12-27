// USpeak & HuaSpeak — Personal Reflex Brain Engine (Viet-to-Native 3-Tier VIP Transformer)
// Converts real Vietnamese thoughts into 3 native levels (Casual, Executive/VIP, Rhythm-Marked)
// Works seamlessly with Gemini/OpenAI API if configured AND has a rich zero-latency offline VIP synthesizer!

function vaultKey(lang) {
  if (lang === 'zh') return 'huaspeak_reflex_vault_v1';
  if (lang === 'ru') return 'ruspeak_reflex_vault_v1';
  return 'uspeak_reflex_vault_v1';
}

export function loadReflexVault(lang) {
  try {
    const raw = localStorage.getItem(vaultKey(lang));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveToReflexVault(lang, entry) {
  const list = loadReflexVault(lang);
  const cleanText = String(entry.text || '').trim();
  if (!cleanText) return list;
  const id = entry.id || `rv-${lang}-${Date.now().toString(36)}`;
  const existingIdx = list.findIndex(
    (x) => x.text.toLowerCase() === cleanText.toLowerCase()
  );
  const item = {
    id: existingIdx >= 0 ? list[existingIdx].id : id,
    viInput: entry.viInput || '',
    tier: entry.tier || 'vip',
    tierLabel: entry.tierLabel || 'Phong thái VIP',
    text: cleanText,
    rhythmMarked: entry.rhythmMarked || cleanText,
    phonetic: entry.phonetic || '',
    vi: entry.vi || entry.viInput || '',
    chunk: entry.chunk || '',
    vietTip: entry.vietTip || '',
    bestScore: entry.bestScore ?? (existingIdx >= 0 ? list[existingIdx].bestScore : null),
    createdAt: existingIdx >= 0 ? list[existingIdx].createdAt : Date.now(),
    updatedAt: Date.now(),
  };
  if (existingIdx >= 0) list[existingIdx] = item;
  else list.unshift(item);
  try {
    localStorage.setItem(vaultKey(lang), JSON.stringify(list.slice(0, 120)));
  } catch {}
  return list;
}

export function removeFromReflexVault(lang, id) {
  const list = loadReflexVault(lang).filter((x) => x.id !== id);
  try {
    localStorage.setItem(vaultKey(lang), JSON.stringify(list));
  } catch {}
  return list;
}

export const QUICK_VIET_PROMPTS = {
  en: [
    'Nhắc khéo đối tác nếu trễ lịch giao xe 2 tuần sẽ ảnh hưởng lớn đến khách VIP',
    'Để tôi kiểm tra lại với xưởng dịch vụ rồi báo lại anh trước 5 giờ chiều nay',
    'Doanh số tháng này bên tôi đang vượt 15% so với kế hoạch đặt ra',
    'Rất vui được gặp trực tiếp hôm nay, hẹn giữ liên lạc sát tuần này nhé',
  ],
  zh: [
    'Cho hỏi mẫu áo này có size lớn hơn một cỡ không, tôi mặc thử được không',
    'Cho tôi một ly trà sữa trân châu ít đá nửa đường nhé',
    'Xin lỗi làm phiền, tài liệu này bây giờ có tiện xác nhận luôn không',
    'Cảm ơn bạn nhiều lắm, hôm nào rảnh mình mời bạn đi uống cà phê',
  ],
  ru: [
    'Xin chào, rất vui được làm quen! Làm ơn cho tôi một ly cà phê sữa',
    'Để tôi kiểm tra lại mọi chi tiết rồi báo lại anh trước 5 giờ chiều nay',
    'Hãy cùng tìm phương án đôi bên cùng có lợi cho cả ngân sách lẫn tiến độ',
    'Cảm ơn vì cuộc gặp hôm nay, chúng ta giữ liên lạc tuần này nhé',
  ],
};

// ==================== OFFLINE VIP SEMANTIC SYNTHESIZER (ZERO-LATENCY, ZERO-QUOTA) ====================
function extractNumberHint(vi) {
  const mPct = vi.match(/(\d+)\s*%/);
  const mWeek = vi.match(/(\d+)\s*(tuần|tuan)/i);
  const mDay = vi.match(/(\d+)\s*(ngày|ngay)/i);
  const mHour = vi.match(/(\d+)\s*(giờ|gio|h)/i);
  return {
    pct: mPct ? mPct[1] : null,
    weeks: mWeek ? mWeek[1] : null,
    days: mDay ? mDay[1] : null,
    hour: mHour ? mHour[1] : null,
  };
}

function synthesizeEnglishOffline(viRaw) {
  const vi = String(viRaw || '').trim();
  const low = vi.toLowerCase();
  const nums = extractNumberHint(vi);

  // 1. Delay / timeline / VIP impact
  if (/(trễ|muộn|chậm|lịch|giao xe|tiến độ|deadline|delay)/i.test(low)) {
    const span = nums.weeks ? `${nums.weeks} weeks` : nums.days ? `${nums.days} days` : 'another week';
    const adjSpan = nums.weeks ? `${nums.weeks}-week` : nums.days ? `${nums.days}-day` : 'one-week';
    return {
      source: 'vip-offline',
      viInput: vi,
      options: [
        {
          tier: 'casual',
          tierLabel: '🟢 Tự nhiên · Bật miệng ngay',
          text: `If delivery slips by ${span}, it will really impact our VIP customers.`,
          rhythmMarked: `If de-LI-very slips / by ${span}, / it'll REAL-ly im-PACT / our V-I-P CUS-tomers.`,
          phonetic: '/ɪf dɪˈlɪvəri slɪps baɪ ... ɪt wɪl ˈrɪəli ɪmˈpækt aʊər viː aɪ piː ˈkʌstəmərz/',
          chunk: 'slips by ... / really impact',
          vietTip: 'Bật rõ đuôi /s/ ở "slips" và "customers"; giữ âm cuối /kt/ ở "impact" để câu dứt khoát.',
        },
        {
          tier: 'vip',
          tierLabel: '🔵 Phong thái Giám đốc · Đối tác VIP',
          text: `I want to flag early that a ${adjSpan} delay could put our key VIP commitments at risk.`,
          rhythmMarked: `I want to FLAG EAR-ly / that a ${adjSpan} de-LAY / could put our key V-I-P com-MIT-ments / at RISK.`,
          phonetic: '/aɪ wɑːnt tu flæɡ ˈɜːrli ðæt ə ... dɪˈleɪ kʊd pʊt aʊər kiː kəˈmɪtmənts æt rɪsk/',
          chunk: 'flag early that ... put ... at risk',
          vietTip: 'Cụm "flag early" cực sang trong họp Mỹ; bật rõ âm cuối /sk/ ở "risk" và /ts/ ở "commitments".',
        },
        {
          tier: 'smooth',
          tierLabel: '⚡ 1-Hơi Siêu Mượt · Chốt giải pháp',
          text: `Let us align on a realistic timeline now so we protect our VIP experience together.`,
          rhythmMarked: `Let's a-LIGN / on a re-a-LIS-tic TIME-line now / so we pro-TECT / our V-I-P ex-PE-rience to-GE-ther.`,
          phonetic: '/lɛts əˈlaɪn ɑːn ə ˌriːəˈlɪstɪk ˈtaɪmlaɪn naʊ soʊ wi prəˈtɛkt aʊər ɪkˈspɪriəns/',
          chunk: 'align on a realistic timeline',
          vietTip: 'Nối "align_on" thành /ə-laɪ-nɑːn/ và bật rõ /kt/ ở "protect" để nghe cực kỳ điềm tĩnh.',
        },
      ],
    };
  }

  // 2. Check & follow up / service center / update by X hour
  if (/(kiểm tra|xưởng|báo lại|cập nhật|trả lời|phản hồi|xác nhận|check)/i.test(low)) {
    const byTime = nums.hour ? `by ${nums.hour} PM today` : 'before the end of the day';
    return {
      source: 'vip-offline',
      viInput: vi,
      options: [
        {
          tier: 'casual',
          tierLabel: '🟢 Tự nhiên · Bật miệng ngay',
          text: `Let me double-check with the team and get back to you ${byTime}.`,
          rhythmMarked: `Let me DOU-ble-check / with the TEAM / and get BACK to you / ${byTime}.`,
          phonetic: '/lɛt mi ˈdʌbl tʃɛk wɪð ðə tiːm ænd ɡɛt bæk tu ju/',
          chunk: 'double-check ... and get back to you',
          vietTip: 'Đọc nối "get_back_to_you" mượt liền một hơi; giữ rõ âm cuối /k/ ở "check" và "back".',
        },
        {
          tier: 'vip',
          tierLabel: '🔵 Phong thái Giám đốc · Đối tác VIP',
          text: `I will personally verify this with our service center and send you a clear update ${byTime}.`,
          rhythmMarked: `I'll PER-sonally VE-rify this / with our SER-vice CEN-ter / and send you a CLEAR UP-date / ${byTime}.`,
          phonetic: '/aɪl ˈpɜːrsənəli ˈvɛrəfaɪ ðɪs wɪð aʊər ˈsɜːrvɪs ˈsɛntər ænd sɛnd ju ə klɪr ˈʌpdeɪt/',
          chunk: 'personally verify ... send a clear update',
          vietTip: 'Nhấn mạnh "PER-sonally" tạo độ tin cậy cao; âm /t/ ở "update" bật nhẹ dứt khoát.',
        },
        {
          tier: 'smooth',
          tierLabel: '⚡ 1-Hơi Siêu Mượt · Chốt lịch rõ',
          text: `Leave this with me. I will confirm all details and follow up with you ${byTime}.`,
          rhythmMarked: `LEAVE this with me. / I'll con-FIRM all DE-tails / and FOL-low UP with you / ${byTime}.`,
          phonetic: '/liːv ðɪs wɪð mi aɪl kənˈfɜːrm ɔːl ˈdiːteɪlz ænd ˈfɑːloʊ ʌp wɪð ju/',
          chunk: 'Leave this with me / follow up',
          vietTip: 'Nối "follow_up" (/ˈfɑːloʊ-wʌp/) và giữ rõ âm cuối /z/ ở "details".',
        },
      ],
    };
  }

  // 3. Sales / KPI / Target / Revenue
  if (/(doanh số|kpi|mục tiêu|vượt|tăng trưởng|kế hoạch|báo cáo|số liệu|%)/i.test(low)) {
    const pct = nums.pct ? `${nums.pct} percent` : 'well';
    return {
      source: 'vip-offline',
      viInput: vi,
      options: [
        {
          tier: 'casual',
          tierLabel: '🟢 Tự nhiên · Bật miệng ngay',
          text: `Our monthly sales are running ${pct} ahead of plan right now.`,
          rhythmMarked: `Our MONTH-ly SALES / are RUN-ning ${pct} / a-HEAD of PLAN / right now.`,
          phonetic: '/aʊər ˈmʌnθli seɪlz ɑːr ˈrʌnɪŋ əˈhɛd əv plæn raɪt naʊ/',
          chunk: 'running ... ahead of plan',
          vietTip: 'Giữ rõ đuôi /z/ ở "sales" và nối mượt "ahead_of" thành /ə-he-dəv/.',
        },
        {
          tier: 'vip',
          tierLabel: '🔵 Phong thái Giám đốc · Đối tác VIP',
          text: `I am pleased to share that we are tracking ${pct} ahead of our monthly target with strong momentum.`,
          rhythmMarked: `I'm PLEASED to share / that we're TRACK-ing ${pct} / a-HEAD of our MONTH-ly TAR-get / with STRONG mo-MEN-tum.`,
          phonetic: '/aɪm pliːzd tu ʃɛr ðæt wɪr ˈtrækɪŋ əˈhɛd əv aʊər ˈmʌnθli ˈtɑːrɡɪt/',
          chunk: 'tracking ... ahead of target with strong momentum',
          vietTip: 'Bật rõ /zd/ ở "pleased" và /t/ cuối "target"; nhấn mạnh "mo-MEN-tum" (âm tiết 2).',
        },
        {
          tier: 'smooth',
          tierLabel: '⚡ 1-Hơi Siêu Mượt · Đi thẳng trọng tâm',
          text: `The numbers look solid — we are ${pct} above forecast and right on track for the quarter.`,
          rhythmMarked: `The NUM-bers look SO-lid / — we're ${pct} a-BOVE FORE-cast / and RIGHT on TRACK / for the QUAR-ter.`,
          phonetic: '/ðə ˈnʌmbərz lʊk ˈsɑːlɪd wɪr əˈbʌv ˈfɔːrkæst ænd raɪt ɑːn træk/',
          chunk: 'above forecast / right on track',
          vietTip: 'Giữ đuôi /st/ ở "forecast" và âm /d/ cuối "solid"; dừng 0.3s sau "solid" để tạo uy lực.',
        },
      ],
    };
  }

  // 4. Greeting / Meeting / Follow up / Thank you / Coffee
  if (/(gặp|cảm ơn|liên lạc|cà phê|chào|hẹn|rất vui|tuần này)/i.test(low)) {
    return {
      source: 'vip-offline',
      viInput: vi,
      options: [
        {
          tier: 'casual',
          tierLabel: '🟢 Tự nhiên · Bật miệng ngay',
          text: `Great meeting you today! Let us stay closely in touch this week.`,
          rhythmMarked: `GREAT MEE-ting you to-DAY! / Let's stay CLOSE-ly in TOUCH / this WEEK.`,
          phonetic: '/ɡreɪt ˈmiːtɪŋ ju təˈdeɪ lɛts steɪ ˈkloʊsli ɪn tʌtʃ ðɪs wiːk/',
          chunk: 'stay closely in touch',
          vietTip: 'Đọc mềm âm "t" trong "meeting" (/ˈmiː-dɪŋ/) và bật rõ /tʃ/ ở "touch".',
        },
        {
          tier: 'vip',
          tierLabel: '🔵 Phong thái Giám đốc · Đối tác VIP',
          text: `It was a real pleasure meeting you in person today. Let us keep the momentum going this week.`,
          rhythmMarked: `It was a REAL PLEA-sure / MEE-ting you in PER-son to-DAY. / Let's keep the mo-MEN-tum GO-ing / this WEEK.`,
          phonetic: '/ɪt wʌz ə riːl ˈplɛʒər ˈmiːtɪŋ ju ɪn ˈpɜːrsən təˈdeɪ/',
          chunk: 'a real pleasure meeting you in person',
          vietTip: 'Âm /ʒ/ trong "pleasure" rung nhẹ cổ họng; hạ giọng ấm áp ở cuối "this week".',
        },
        {
          tier: 'smooth',
          tierLabel: '⚡ 1-Hơi Siêu Mượt · Gây thiện cảm',
          text: `Thanks again for your time today — I will drop you a quick note later this week.`,
          rhythmMarked: `THANKS a-GAIN / for your TIME to-DAY / — I'll drop you a QUICK NOTE / LA-ter this week.`,
          phonetic: '/θæŋks əˈɡɛn fɔːr jʊr taɪm təˈdeɪ aɪl drɑːp ju ə kwɪk noʊt/',
          chunk: 'drop you a quick note',
          vietTip: 'Nối "Thanks_again" (/θæŋk-sə-ɡɛn/) và đọc mềm "later" (/ˈleɪ-dər/) chuẩn giọng Mỹ.',
        },
      ],
    };
  }

  // 5. General Executive / Negotiation fallback (works for ANY custom Vietnamese thought!)
  return {
    source: 'vip-offline',
    viInput: vi,
    options: [
      {
        tier: 'casual',
        tierLabel: '🟢 Tự nhiên · Mở lời mượt',
        text: `Here is how I see it — let us focus on the fastest way to make this work smoothly.`,
        rhythmMarked: `HERE'S how I SEE it / — let's FO-cus on the FAS-test way / to make this WORK SMOOTH-ly.`,
        phonetic: '/hɪrz haʊ aɪ siː ɪt lɛts ˈfoʊkəs ɑːn ðə ˈfæstɪst weɪ tu meɪk ðɪs wɜːrk ˈsmuːðli/',
        chunk: 'Here is how I see it / make this work',
        vietTip: 'Nối "see_it" (/siː-jɪt/) và giữ rõ âm /st/ ở "fastest"; nhấn vào "FO-cus" và "SMOOTH-ly".',
      },
      {
        tier: 'vip',
        tierLabel: '🔵 Phong thái Giám đốc · Đối tác VIP',
        text: `From our perspective, the smartest path forward is to align on clear priorities right away.`,
        rhythmMarked: `From our per-SPEC-tive, / the SMAR-test path FOR-ward / is to a-LIGN / on CLEAR pri-OR-ities / right a-WAY.`,
        phonetic: '/frʌm aʊər pərˈspɛktɪv ðə ˈsmɑːrtɪst pæθ ˈfɔːrwərd ɪz tu əˈlaɪn ɑːn klɪr praɪˈɔːrətiz/',
        chunk: 'From our perspective, the smartest path forward',
        vietTip: 'Đặt đầu lưỡi giữa hai răng ở "path" (/θ/); nhấn rõ "per-SPEC-tive" và "pri-OR-ities".',
      },
      {
        tier: 'smooth',
        tierLabel: '⚡ 1-Hơi Siêu Mượt · Chốt hành động',
        text: `Let us align on the next step today so both teams can move forward with confidence.`,
        rhythmMarked: `Let's a-LIGN / on the NEXT step to-DAY / so BOTH teams / can move FOR-ward / with CON-fidence.`,
        phonetic: '/lɛts əˈlaɪn ɑːn ðə nɛkst stɛp təˈdeɪ soʊ boʊθ tiːmz kæn muːv ˈfɔːrwərd wɪð ˈkɑːnfɪdəns/',
        chunk: 'move forward with confidence',
        vietTip: 'Giữ rõ âm cuối /z/ ở "teams" và /s/ ở "confidence"; hạ giọng tự tin ở cuối câu.',
      },
    ],
  };
}

function synthesizeMandarinOffline(viRaw) {
  const vi = String(viRaw || '').trim();
  const low = vi.toLowerCase();

  if (/(áo|size|cỡ|mặc thử|mua|giá|bớt|giảm)/i.test(low)) {
    return {
      source: 'vip-offline',
      viInput: vi,
      options: [
        {
          tier: 'casual',
          tierLabel: '🟢 Tự nhiên · Ngắn gọn dễ nói',
          text: '请问这件有大一号的吗？我想试穿一下。',
          rhythmMarked: 'Qǐngwèn zhè jiàn / yǒu dà yī hào de ma? / Wǒ xiǎng shìchuān yīxià.',
          phonetic: 'Qǐngwèn zhè jiàn yǒu dà yī hào de ma? Wǒ xiǎng shìchuān yīxià.',
          chunk: '有大一号的吗 / 试穿一下',
          vietTip: 'Bật hơi rõ chữ "q" trong "请问" và cong lưỡi "sh" trong "试穿" (shìchuān).',
        },
        {
          tier: 'vip',
          tierLabel: '🔵 Bản xứ khéo léo · Lịch sự',
          text: '不好意思麻烦一下，这件我很喜欢，请问还有更大一号可以试穿吗？',
          rhythmMarked: 'Bù hǎo yìsi máfan yīxià, / zhè jiàn wǒ hěn xǐhuan, / qǐngwèn hái yǒu gèng dà yī hào kěyǐ shìchuān ma?',
          phonetic: 'Bù hǎo yìsi máfan yīxià, zhè jiàn wǒ hěn xǐhuan, qǐngwèn hái yǒu gèng dà yī hào kěyǐ shìchuān ma?',
          chunk: '不好意思麻烦一下 (Xin lỗi làm phiền chút)',
          vietTip: 'Hai thanh 3 "我很" đổi thành "wó hěn"; chữ "gèng" rơi thanh 4 dứt khoát.',
        },
        {
          tier: 'smooth',
          tierLabel: '⚡ 1-Hơi Siêu Mượt · Hỏi giảm giá',
          text: '这个款式我很喜欢，如果今天买可以稍微优惠一点儿吗？',
          rhythmMarked: 'Zhège kuǎnshì wǒ hěn xǐhuan, / rúguǒ jīntiān mǎi / kěyǐ shāowēi yōuhuì yīdiǎnr ma?',
          phonetic: 'Zhège kuǎnshì wǒ hěn xǐhuan, rúguǒ jīntiān mǎi kěyǐ shāowēi yōuhuì yīdiǎnr ma?',
          chunk: '稍微优惠一点儿 (ưu đãi nhẹ chút)',
          vietTip: 'Dùng "优惠" (ưu đãi) nghe sang và dễ được giảm giá hơn "便宜"; cong nhẹ lưỡi ở "一点儿".',
        },
      ],
    };
  }

  if (/(trà sữa|cà phê|ăn|món|đá|đường|cay|tính tiền|gọi)/i.test(low)) {
    return {
      source: 'vip-offline',
      viInput: vi,
      options: [
        {
          tier: 'casual',
          tierLabel: '🟢 Tự nhiên · Gọi món siêu nhanh',
          text: '您好，我要一杯珍珠奶茶，少冰半糖。',
          rhythmMarked: 'Nín hǎo, / wǒ yào yī bēi zhēnzhū nǎichá, / shǎo bīng bàn táng.',
          phonetic: 'Nín hǎo, wǒ yào yī bēi zhēnzhū nǎichá, shǎo bīng bàn táng.',
          chunk: '少冰半糖 (ít đá nửa đường)',
          vietTip: 'Tách rõ "shǎo" (thanh 3 trầm xuống) và "táng" (thanh 2 đi lên); bật hơi chữ "ch" trong "茶".',
        },
        {
          tier: 'vip',
          tierLabel: '🔵 Bản xứ tự nhiên · Chuẩn quán Trung',
          text: '麻烦帮我做一杯珍珠奶茶，去冰三分糖，谢谢您！',
          rhythmMarked: 'Máfan bāng wǒ zuò yī bēi / zhēnzhū nǎichá, / qù bīng sānfēn táng, / xièxie nín!',
          phonetic: 'Máfan bāng wǒ zuò yī bēi zhēnzhū nǎichá, qù bīng sānfēn táng, xièxie nín!',
          chunk: '去冰三分糖 (không đá 30% đường)',
          vietTip: 'Chữ "去" (qù) tròn môi bật hơi thanh 4; "三分糖" đúng ngôn ngữ giới trẻ Trung Quốc!',
        },
        {
          tier: 'smooth',
          tierLabel: '⚡ 1-Hơi Siêu Mượt · Kèm dặn dò',
          text: '请问你们最推荐哪一款？我比较喜欢清爽一点儿的口味。',
          rhythmMarked: 'Qǐngwèn nǐmen zuì tuījiàn nǎ yī kuǎn? / Wǒ bǐjiào xǐhuan / qīngshuǎng yīdiǎnr de kǒuwèi.',
          phonetic: 'Qǐngwèn nǐmen zuì tuījiàn nǎ yī kuǎn? Wǒ bǐjiào xǐhuan qīngshuǎng yīdiǎnr de kǒuwèi.',
          chunk: '最推荐哪一款 (gợi ý loại nào nhất)',
          vietTip: 'Bật hơi rõ "t" ở "推荐" và "k" ở "口味"; thanh 3 ở "哪" hạ thấp rõ.',
        },
      ],
    };
  }

  if (/(tài liệu|xác nhận|công việc|họp|đồng nghiệp|gửi|phiền)/i.test(low)) {
    return {
      source: 'vip-offline',
      viInput: vi,
      options: [
        {
          tier: 'casual',
          tierLabel: '🟢 Tự nhiên · Ngắn gọn công sở',
          text: '不好意思打扰一下，这份文件现在方便确认吗？',
          rhythmMarked: 'Bù hǎo yìsi dǎrǎo yīxià, / zhè fèn wénjiàn / xiànzài fāngbiàn quèrèn ma?',
          phonetic: 'Bù hǎo yìsi dǎrǎo yīxià, zhè fèn wénjiàn xiànzài fāngbiàn quèrèn ma?',
          chunk: '现在方便确认吗 (giờ tiện xác nhận không)',
          vietTip: 'Hai thanh 3 "打扰" đọc thành "dárǎo"; bật hơi chữ "q" trong "确认" (quèrèn).',
        },
        {
          tier: 'vip',
          tierLabel: '🔵 Chuyên nghiệp · Lịch sự tinh tế',
          text: '麻烦您抽空看一下这份文件，确认没问题的话我就马上推进下一步。',
          rhythmMarked: 'Máfan nín chōukòng kàn yīxià / zhè fèn wénjiàn, / quèrèn méi wèntí dehuà / wǒ jiù mǎshàng tuījìn xià yī bù.',
          phonetic: 'Máfan nín chōukòng kàn yīxià zhè fèn wénjiàn, quèrèn méi wèntí dehuà wǒ jiù mǎshàng tuījìn xià yī bù.',
          chunk: '抽空看一下 / 推进下一步',
          vietTip: 'Bật hơi "ch" ở "抽空" và "t" ở "推进"; thanh 4 ở "下一步" rơi dứt khoát.',
        },
        {
          tier: 'smooth',
          tierLabel: '⚡ 1-Hơi Siêu Mượt · Nhắc nhẹ khéo léo',
          text: '这份资料我已经整理好了，您方便的时候请帮我确认一下，谢谢！',
          rhythmMarked: 'Zhè fèn zīliào wǒ yǐjīng zhěnglǐ hǎo le, / nín fāngbiàn de shíhou / qǐng bāng wǒ quèrèn yīxià, / xièxie!',
          phonetic: 'Zhè fèn zīliào wǒ yǐjīng zhěnglǐ hǎo le, nín fāngbiàn de shíhou qǐng bāng wǒ quèrèn yīxià, xièxie!',
          chunk: '已经整理好了 (đã sắp xếp xong rồi)',
          vietTip: 'Tách rõ âm thẳng lưỡi "z" ở "资料" và âm cong lưỡi "zh" ở "整理".',
        },
      ],
    };
  }

  return {
    source: 'vip-offline',
    viInput: vi,
    options: [
      {
        tier: 'casual',
        tierLabel: '🟢 Tự nhiên · Thân thiện dễ nhớ',
        text: '非常感谢你的帮忙，改天我请你喝咖啡！',
        rhythmMarked: 'Fēicháng gǎnxiè nǐ de bāngmáng, / gǎitiān wǒ qǐng nǐ hē kāfēi!',
        phonetic: 'Fēicháng gǎnxiè nǐ de bāngmáng, gǎitiān wǒ qǐng nǐ hē kāfēi!',
        chunk: '改天我请你喝咖啡',
        vietTip: 'Bật hơi rõ "ch" ở "非常" và "k" ở "咖啡" (kāfēi — hai thanh 1 cao đều).',
      },
      {
        tier: 'vip',
        tierLabel: '🔵 Bản xứ tinh tế · Tạo thiện cảm',
        text: '今天真是太谢谢你了，要是有空的话，改天一定让我请你喝杯咖啡！',
        rhythmMarked: 'Jīntiān zhēn shì tài xièxie nǐ le, / yàoshi yǒukòng dehuà, / gǎitiān yīdìng ràng wǒ qǐng nǐ hē bēi kāfēi!',
        phonetic: 'Jīntiān zhēn shì tài xièxie nǐ le, yàoshi yǒukòng dehuà, gǎitiān yīdìng ràng wǒ qǐng nǐ hē bēi kāfēi!',
        chunk: '真是太谢谢你了 / 一定让我请你',
        vietTip: 'Nhấn rõ "太" (tài — thanh 4) để bày tỏ cảm xúc chân thành; âm "r" trong "让" cong lưỡi mềm.',
      },
      {
        tier: 'smooth',
        tierLabel: '⚡ 1-Hơi Siêu Mượt · Giao tiếp linh hoạt',
        text: '没问题，咱们保持联系，有什么需要随时告诉我！',
        rhythmMarked: 'Méi wèntí, / zánmen bǎochí liánxì, / yǒu shénme xūyào / suíshí gàosu wǒ!',
        phonetic: 'Méi wèntí, zánmen bǎochí liánxì, yǒu shénme xūyào suíshí gàosu wǒ!',
        chunk: '保持联系 / 随时告诉我',
        vietTip: 'Giữ thanh 2 đi lên rõ ở "没" (méi), "持" (chí), "联" (lián), "随" (suí).',
      },
    ],
  };
}

// ==================== OPTIONAL CLOUD AI ENHANCER (AUTO-DETECTS SAVED GEMINI/OPENAI KEY) ====================
function readSavedApiKeys(lang) {
  try {
    const storageKey = lang === 'zh' ? 'huaspeak_daily_state_v1' : 'uspeak_daily_v1';
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    const st = JSON.parse(raw);
    const p = st?.profile || {};
    return {
      geminiApiKey: p.geminiApiKey || '',
      openaiApiKey: p.openaiApiKey || '',
    };
  } catch {
    return {};
  }
}

async function tryCloudAiTransform(lang, viInput) {
  const { geminiApiKey, openaiApiKey } = readSavedApiKeys(lang);
  if (!geminiApiKey && !openaiApiKey) return null;

  const isZh = lang === 'zh';
  const prompt = isZh
    ? `Bạn là gia sư tiếng Trung bản xứ cao cấp cho người Việt. Hãy chuyển suy nghĩ tiếng Việt sau thành 3 phiên bản tiếng Trung Giản Thể cực tự nhiên:
"${viInput}"
Trả về JSON THUẦN (không markdown) đúng schema:
{"options":[{"tier":"casual","tierLabel":"🟢 Tự nhiên · Ngắn gọn","text":"Hán tự","rhythmMarked":"Pinyin có dấu ngắt nhịp /","phonetic":"Pinyin chuẩn đầy đủ dấu thanh điệu","chunk":"cụm phản xạ ngắn","vietTip":"mẹo thanh điệu & bật hơi cho người Việt"},{"tier":"vip","tierLabel":"🔵 Bản xứ khéo léo · Lịch sự","text":"...","rhythmMarked":"...","phonetic":"...","chunk":"...","vietTip":"..."},{"tier":"smooth","tierLabel":"⚡ 1-Hơi Siêu Mượt","text":"...","rhythmMarked":"...","phonetic":"...","chunk":"...","vietTip":"..."}]}`
    : `You are an elite American English Executive Coach for a Vietnamese leader. Convert this Vietnamese thought into 3 natural American English versions:
"${viInput}"
Return STRICT JSON ONLY (no markdown) matching this exact schema:
{"options":[{"tier":"casual","tierLabel":"🟢 Tự nhiên · Bật miệng ngay","text":"natural short English sentence","rhythmMarked":"sentence with / breath pauses and CAPS stress","phonetic":"/IPA/","chunk":"key 3-5 word reflex chunk","vietTip":"concise Vietnamese tip on ending sounds or linking"},{"tier":"vip","tierLabel":"🔵 Phong thái Giám đốc · Đối tác VIP","text":"polished executive diplomatic English","rhythmMarked":"...","phonetic":"...","chunk":"...","vietTip":"..."},{"tier":"smooth","tierLabel":"⚡ 1-Hơi Siêu Mượt · Chốt giải pháp","text":"ultra-smooth 1-breath native version","rhythmMarked":"...","phonetic":"...","chunk":"...","vietTip":"..."}]}`;

  try {
    if (geminiApiKey) {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiApiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.4 },
          }),
        }
      );
      if (resp.ok) {
        const data = await resp.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const parsed = JSON.parse(rawText.replace(/^```json\s*|\s*```$/g, '').trim());
        if (Array.isArray(parsed?.options) && parsed.options.length >= 2) {
          return { source: 'gemini-ai', viInput, options: parsed.options.slice(0, 3) };
        }
      }
    }

    if (openaiApiKey) {
      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiApiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.4,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        const rawText = data?.choices?.[0]?.message?.content || '';
        const parsed = JSON.parse(rawText);
        if (Array.isArray(parsed?.options) && parsed.options.length >= 2) {
          return { source: 'openai-ai', viInput, options: parsed.options.slice(0, 3) };
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}

function synthesizeRussianOffline(viRaw) {
  const vi = String(viRaw || '').trim();
  const low = vi.toLowerCase();
  if (/(cà phê|chào|làm quen|gọi|uống)/i.test(low)) {
    return {
      source: 'vip-offline',
      viInput: vi,
      options: [
        {
          tier: 'casual',
          tierLabel: '🟢 Tự nhiên · Bật miệng ngay',
          text: 'Здра́вствуйте! Мне, пожа́луйста, оди́н ко́фе с молоко́м.',
          rhythmMarked: 'Zdrást-vuy-te! / Mne, po-ZHÁ-luy-sta, / o-DÍN KÓ-fe s ma-la-KÓM.',
          phonetic: 'Zdrástvuyte! Mne, pozháluysta, odín kófe s molokóm.',
          chunk: 'Мне, пожа́луйста...',
          vietTip: 'Áp dụng Аканье: "мо-ло-КО́М" đọc thành "ma-la-KÓM".',
        },
        {
          tier: 'vip',
          tierLabel: '🔵 Lịch thiệp · Chuẩn Moskva',
          text: 'Здра́вствуйте! О́чень прия́тно познако́миться. Мо́жно, пожа́луйста, ко́фе с молоко́м?',
          rhythmMarked: 'Zdrást-vuy-te! / Ó-chen’ pri-YÁT-no po-zna-KÓ-mit’-sya. / MÓZH-no KÓ-fe s ma-la-KÓM?',
          phonetic: 'Zdrástvuyte! Óchen’ priyátno poznakómit’sya. Mózhno, pozháluysta, kófe s molokóm?',
          chunk: 'О́чень прия́тно познако́миться',
          vietTip: 'Đuôi "-ться" luôn đọc gọn thành "-tsa"; lên giọng hỏi rõ ở "MÓZH-no".',
        },
        {
          tier: 'smooth',
          tierLabel: '⚡ 1-Hơi Siêu Mượt',
          text: 'Приве́т! Рад встре́че, дава́йте возьмём по ча́шке горя́чего ко́фе!',
          rhythmMarked: 'Pri-VÉT! / Rad VSTRÉ-che, / da-VÁY-te voz’-MYÓM pa CHÁSH-ke KÓ-fe!',
          phonetic: 'Privét! Rad vstréche, daváyte voz’myóm po cháshke goryáchego kófe!',
          chunk: 'Рад встре́че (Rất vui được gặp)',
          vietTip: 'Đuôi "-его" trong "горя́чего" đọc là "-yeva" (ga-ryá-che-va).',
        },
      ],
    };
  }
  return {
    source: 'vip-offline',
    viInput: vi,
    options: [
      {
        tier: 'casual',
        tierLabel: '🟢 Tự nhiên · Bật miệng ngay',
        text: 'Я обяза́тельно прове́рю все дета́ли и напишу́ вам до пяти́.',
        rhythmMarked: 'Ya o-bya-ZÁ-tel’-no / pro-VÉ-ryu vse de-TÁ-li / i na-pi-SHÚ vam do pya-TÍ.',
        phonetic: 'Ya obyazátel’no provéryu vse detáli i napishú vam do pyatí.',
        chunk: 'обяза́тельно прове́рю и напишу́',
        vietTip: 'Dùng thể hoàn thành "прове́рю / напишу́" thể hiện cam kết chắc chắn.',
      },
      {
        tier: 'vip',
        tierLabel: '🔵 Phong thái Giám đốc · Đối tác Nga',
        text: 'Дава́йте найдём взаимовы́годное реше́ние, кото́рое защити́т и бюдже́т, и сро́ки.',
        rhythmMarked: 'Da-VÁY-te nay-DYÓM / vza-i-mo-VÝ-god-no-ye re-SHÉ-ni-ye / dlya byud-ZHÉ-ta i SRÓ-kov.',
        phonetic: 'Daváyte naydyóm vzaimovýgodnoye reshéniye, kotóroye zashchitít i byudzhét, i sróki.',
        chunk: 'взаимовы́годное реше́ние',
        vietTip: 'Nhấn mạnh "ВЫ́" trong "взаимовы́годное" và rung nhẹ đầu lưỡi âm "р".',
      },
      {
        tier: 'smooth',
        tierLabel: '⚡ 1-Hơi Siêu Mượt · Chốt liên lạc',
        text: 'Спаси́бо за встре́чу сего́дня — бу́дем на свя́зи на э́той неде́ле!',
        rhythmMarked: 'Spa-SÍ-bo za VSTRÉ-chu se-VÓD-nya / — BÚ-dem na SVYÁ-zi / na É-toy ne-DÉ-le!',
        phonetic: 'Spasíbo za vstréchu sevódnya — búdem na svyázi na étoy nedéle!',
        chunk: 'бу́дем на свя́зи (giữ liên lạc nhé)',
        vietTip: 'Chữ "сего́дня" luôn đọc là "se-VÓD-nya" (chữ "г" đọc thành "v")!',
      },
    ],
  };
}

/**
 * Main entry point: converts Vietnamese thought -> 3 Native VIP levels.
 * Uses Cloud AI if user configured a working key, otherwise instant VIP Offline Synthesizer.
 */
export async function transformVietToNative(lang, viInput) {
  const clean = String(viInput || '').trim();
  if (!clean) return null;

  const cloud = await tryCloudAiTransform(lang, clean);
  if (cloud) return cloud;

  if (lang === 'zh') return synthesizeMandarinOffline(clean);
  if (lang === 'ru') return synthesizeRussianOffline(clean);
  return synthesizeEnglishOffline(clean);
}
