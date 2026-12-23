// USpeak Daily — GÓI 3: Instant 3-Minute Executive Meeting Prep Engine
// Turns any 1-line Vietnamese/English meeting brief into 5 power phrases + 3 executive scripts + 4-turn live roleplay rehearsal.

export const MEETING_PREP_PRESETS = [
  {
    id: 'delay-charging',
    label: '⚡ Trễ tiến độ trạm sạc & giữ nguyên giá',
    brief: 'Mai họp với đối tác về việc trễ tiến độ trạm sạc 2 tuần do chuỗi cung ứng và đàm phán giữ nguyên giá hợp đồng.',
  },
  {
    id: 'dealer-discount',
    label: '💰 Đàm phán chiết khấu đại lý xe điện',
    brief: 'Họp với đối tác đại lý lớn đòi tăng chiết khấu thêm 5%, anh muốn giữ biên lợi nhuận và đổi sang thưởng theo doanh số.',
  },
  {
    id: 'board-kpi',
    label: '📊 Báo cáo KPI Quý trước Ban Giám đốc',
    brief: 'Thuyết trình báo cáo doanh số xe điện Quý này trước Ban Giám đốc, chỉ ra điểm nghẽn và kế hoạch bứt tốc Quý sau.',
  },
  {
    id: 'vip-partner',
    label: '🤝 Tiếp đón & ký kết đối tác quốc tế',
    brief: 'Gặp gỡ trực tiếp đối tác quốc tế sang thăm showroom và thống nhất lộ trình hợp tác chiến lược 2027.',
  },
];

const OFFLINE_TEMPLATES = {
  delay: {
    badge: 'Xử lý tiến độ & Giữ giá',
    powerPhrases: [
      { word: 'supply chain bottleneck', ipa: '/səˈplaɪ tʃeɪn ˈbɑːt.əl.nek/', vi: 'điểm nghẽn chuỗi cung ứng' },
      { word: 'revised timeline', ipa: '/rɪˈvaɪzd ˈtaɪm.laɪn/', vi: 'tiến độ điều chỉnh lại' },
      { word: 'mitigation plan', ipa: '/ˌmɪt.ɪˈɡeɪ.ʃən plæn/', vi: 'phương án khắc phục / giảm thiểu rủi ro' },
      { word: 'hold our pricing', ipa: '/hoʊld aʊr ˈpraɪ.sɪŋ/', vi: 'giữ nguyên mức giá đã chốt' },
      { word: 'zero compromise on quality', ipa: '/ˈzɪr.oʊ ˈkɑːm.prə.maɪz/', vi: 'không đánh đổi chất lượng' },
    ],
    scripts: [
      {
        stage: '1. Mở đầu thẳng thắn, chuyên nghiệp',
        en: "Thanks for making time today. I want to be transparent upfront about a two-week shift in our charging station rollout and walk you through our recovery plan.",
        vi: 'Cảm ơn đã dành thời gian hôm nay. Tôi muốn minh bạch ngay từ đầu về việc dịch chuyển 2 tuần ở tiến độ trạm sạc và trình bày kế hoạch bù tiến độ của chúng tôi.',
      },
      {
        stage: '2. Xử lý phản đối & giữ nguyên giá',
        en: "The delay comes strictly from a component bottleneck, not execution. That's why we're holding our agreed pricing while absorbing the expedited shipping costs ourselves.",
        vi: 'Việc trễ thuần túy do điểm nghẽn linh kiện chứ không phải năng lực triển khai. Vì vậy chúng tôi giữ nguyên giá đã thống nhất và tự chịu chi phí vận chuyển nhanh.',
      },
      {
        stage: '3. Chốt cam kết & hành động tiếp theo',
        en: "Let's lock in the revised milestone for the 15th, and I'll send you weekly progress dashboards every Friday morning.",
        vi: 'Hãy chốt mốc tiến độ điều chỉnh vào ngày 15, và tôi sẽ gửi báo cáo cập nhật tiến độ vào mỗi sáng thứ Sáu.',
      },
    ],
    roleplay: [
      {
        partnerEn: "Thanks for joining. Honestly, a two-week delay puts pressure on our launch schedule. What exactly caused this?",
        partnerVi: 'Cảm ơn anh đã tham gia. Thật lòng mà nói, trễ 2 tuần tạo áp lực lên lịch ra mắt của chúng tôi. Chính xác nguyên nhân là gì?',
        hintVi: 'Nhận trách nhiệm minh bạch, nêu ngắn gọn điểm nghẽn chuỗi cung ứng & nhấn mạnh không đánh đổi chất lượng.',
        sampleEn: "I completely understand the pressure. It's a temporary supply chain bottleneck on fast-charging modules, and we refused to compromise on safety standards.",
      },
      {
        partnerEn: "If we accept the two-week shift, our team will ask for a price reduction. Can you offer a discount?",
        partnerVi: 'Nếu chúng tôi chấp nhận lùi 2 tuần, đội ngũ sẽ yêu cầu giảm giá. Anh có thể chiết khấu không?',
        hintVi: 'Từ chối giảm giá khéo léo bằng giá trị bù đắp (tự chịu phí ship nhanh / tăng hỗ trợ kỹ thuật).',
        sampleEn: "We need to hold our current pricing, but to make it right, we'll cover all expedited shipping costs and add priority on-site engineering support.",
      },
      {
        partnerEn: "Fair enough. How can we be sure it won't slip another two weeks?",
        partnerVi: 'Nghe cũng hợp lý. Làm sao chúng tôi chắc chắn sẽ không bị trễ thêm 2 tuần nữa?',
        hintVi: 'Đưa mốc kiểm soát cụ thể và cam kết báo cáo minh bạch hàng tuần.',
        sampleEn: "We've already secured a backup supplier and locked in daily tracking. You'll receive a live status update from me every Friday morning.",
      },
      {
        partnerEn: "Alright, that gives me confidence. What's our immediate next step after this call?",
        partnerVi: 'Được rồi, điều đó giúp tôi yên tâm hơn. Bước tiếp theo ngay sau cuộc họp này là gì?',
        hintVi: 'Chốt gọn hành động và thời hạn gửi email xác nhận.',
        sampleEn: "I'll send over the updated rollout schedule by 5 PM today so both teams stay fully aligned on the same page.",
      },
    ],
  },

  negotiation: {
    badge: 'Đàm phán Giá & Chiết khấu',
    powerPhrases: [
      { word: 'protect our margins', ipa: '/prəˈtekt aʊr ˈmɑːr.dʒɪnz/', vi: 'bảo vệ biên lợi nhuận' },
      { word: 'volume-based rebate', ipa: '/ˈvɑːl.juːm beɪst ˈriː.beɪt/', vi: 'thưởng chiết khấu theo sản lượng' },
      { word: 'win-win structure', ipa: '/wɪn wɪn ˈstrʌk.tʃər/', vi: 'cơ cấu đôi bên cùng có lợi' },
      { word: 'meet you halfway', ipa: '/miːt juː ˈhæf.weɪ/', vi: 'nhượng bộ đi đến điểm giữa' },
      { word: 'sign off on the terms', ipa: '/saɪn ɔːf ɑːn ðə tɜːrmz/', vi: 'ký chốt các điều khoản' },
    ],
    scripts: [
      {
        stage: '1. Mở đầu tạo thiện chí hợp tác',
        en: "We truly value your dealership network, and we want to build a commercial structure that helps both of us scale EV volume fast this year.",
        vi: 'Chúng tôi thực sự trân trọng hệ thống đại lý của anh, và muốn xây dựng chính sách thương mại giúp cả hai tăng nhanh sản lượng xe điện năm nay.',
      },
      {
        stage: '2. Đổi chiết khấu cứng sang thưởng theo doanh số',
        en: "An upfront five-percent cut would hurt our margins, so instead of discounting base price, let's tie that extra five percent to quarterly sales milestones.",
        vi: 'Cắt thẳng 5% giá gốc sẽ ảnh hưởng biên lợi nhuận, nên thay vì giảm giá cứng, hãy gắn 5% đó vào mốc thưởng doanh số theo quý.',
      },
      {
        stage: '3. Chốt điều khoản & ký kết',
        en: "If this tiered rebate structure works for your team, we can finalize the addendum this week and kick off the Q2 marketing push right away.",
        vi: 'Nếu cơ cấu thưởng bậc thang này phù hợp với đội ngũ bên anh, mình có thể chốt phụ lục tuần này và chạy chiến dịch Q2 ngay.',
      },
    ],
    roleplay: [
      {
        partnerEn: "Let's get straight to the point — our competitors are offering higher dealer margins. We need an extra five percent off the base price.",
        partnerVi: 'Vào thẳng vấn đề nhé — đối thủ đang chiết khấu đại lý cao hơn. Chúng tôi cần giảm thêm 5% trên giá gốc.',
        hintVi: 'Ghi nhận áp lực thị trường, nhấn mạnh giá trị thương hiệu & hậu mãi thay vì đua giảm giá.',
        sampleEn: "I hear you, and we want your dealerships to be super profitable. That said, our base pricing already includes stronger warranty and charging support than competitors.",
      },
      {
        partnerEn: "Still, five percent makes a huge difference to our cash flow. Can you meet us halfway?",
        partnerVi: 'Dù vậy, 5% tạo khác biệt lớn cho dòng tiền của chúng tôi. Anh có thể nhượng bộ một nửa không?',
        hintVi: 'Đề xuất cơ chế thưởng bậc thang theo sản lượng (volume-based rebate) — win-win!',
        sampleEn: "Here's how we can meet halfway: we keep the base price firm, and once you hit 50 units a quarter, we unlock a five-percent volume-based rebate.",
      },
      {
        partnerEn: "Interesting. What about co-marketing budget to help us reach those 50 units?",
        partnerVi: 'Thú vị đấy. Thế còn ngân sách marketing đồng tài trợ để giúp chúng tôi đạt mốc 50 xe thì sao?',
        hintVi: 'Sẵn sàng hỗ trợ marketing/lái thử (test-drive events) gắn với cam kết doanh số.',
        sampleEn: "Great point. We're happy to co-fund two local EV test-drive events this quarter so your sales team can close leads faster.",
      },
      {
        partnerEn: "That actually sounds like a fair deal. When can we get this in writing?",
        partnerVi: 'Nghe thực sự là một thỏa thuận công bằng. Khi nào mình có thể đưa vào văn bản?',
        hintVi: 'Chốt lịch gửi bản nháp hợp đồng & ngày ký.',
        sampleEn: "Awesome! I'll have our legal team send over the revised terms by tomorrow noon so we can sign off by Friday.",
      },
    ],
  },

  board: {
    badge: 'Báo cáo Ban Giám đốc & KPI',
    powerPhrases: [
      { word: 'executive summary', ipa: '/ɪɡˈzek.jə.tɪv ˈsʌm.ər.i/', vi: 'tóm tắt điều hành cốt lõi' },
      { word: 'quarter-over-quarter growth', ipa: '/ˈkwɔːr.tər ˈoʊ.vər ˈkwɔːr.tər/', vi: 'tăng trưởng so với quý trước' },
      { word: 'key takeaway', ipa: '/kiː ˈteɪk.ə.weɪ/', vi: 'điểm mấu chốt cần nhớ' },
      { word: 'root cause', ipa: '/ruːt kɔːz/', vi: 'nguyên nhân gốc rễ' },
      { word: 'actionable roadmap', ipa: '/ˈæk.ʃən.ə.bəl ˈroʊd.mæp/', vi: 'lộ trình hành động cụ thể' },
    ],
    scripts: [
      {
        stage: '1. Mở đầu kiểu Executive (Đi thẳng kết luận)',
        en: "Good morning everyone. To start with the key takeaway: our EV revenue grew 18 percent quarter-over-quarter, and we have a clear plan to fix our delivery bottleneck next month.",
        vi: 'Chào buổi sáng mọi người. Đi thẳng vào điểm chính: doanh thu xe điện tăng 18% so với quý trước, và chúng ta có kế hoạch rõ ràng xử lý điểm nghẽn giao xe tháng tới.',
      },
      {
        stage: '2. Phân tích nguyên nhân gốc rễ',
        en: "When we dug into the root cause of the slowdown in Region South, 70 percent came down to charger installation lead times rather than customer demand.",
        vi: 'Khi mổ xẻ nguyên nhân gốc rễ việc chững lại ở khu vực phía Nam, 70% đến từ thời gian lắp trạm sạc chứ không phải thiếu nhu cầu khách hàng.',
      },
      {
        stage: '3. Chốt đề xuất phê duyệt từ Ban Giám đốc',
        en: "To hit our Q2 target, I'm asking the board to approve two additional installation crews, which will pay back within 60 days.",
        vi: 'Để đạt mục tiêu Q2, tôi đề xuất Ban Giám đốc phê duyệt bổ sung 2 đội lắp đặt, khoản này sẽ hoàn vốn trong vòng 60 ngày.',
      },
    ],
    roleplay: [
      {
        partnerEn: "We only have 15 minutes for this review. Give us the bottom line first — are we on track for the annual target?",
        partnerVi: 'Chúng ta chỉ có 15 phút cho buổi họp này. Nói thẳng kết quả cốt lõi trước — chúng ta có đang bám sát mục tiêu năm không?',
        hintVi: 'Trả lời thẳng Yes/On track + 1 con số nổi bật + 1 rủi ro đang kiểm soát.',
        sampleEn: "Yes, we're on track. Revenue is up 18 percent quarter-over-quarter, and the only bottleneck we're actively resolving is charger installation speed.",
      },
      {
        partnerEn: "Why did conversion drop slightly last month despite higher showroom traffic?",
        partnerVi: 'Tại sao tỷ lệ chốt đơn giảm nhẹ tháng trước dù lượng khách ghé showroom tăng?',
        hintVi: 'Nêu nguyên nhân gốc rễ cụ thể dựa trên dữ liệu và giải pháp đã triển khai.',
        sampleEn: "The root cause was longer wait times for home charger setup. We've now partnered with two local contractors to cut installation time in half.",
      },
      {
        partnerEn: "What's the budget impact if we approve your Q2 expansion plan?",
        partnerVi: 'Tác động ngân sách thế nào nếu chúng tôi duyệt kế hoạch mở rộng Q2 của anh?',
        hintVi: 'Nói rõ chi phí nằm trong ngân sách và nhấn mạnh thời gian hoàn vốn (ROI).',
        sampleEn: "It stays completely within our approved capex, and based on current demand, the extra capacity will pay for itself in under 60 days.",
      },
      {
        partnerEn: "Sounds solid. What's the one metric we should track next month to confirm this works?",
        partnerVi: 'Nghe rất chắc chắn. Chỉ số nào chúng ta nên theo dõi tháng tới để chắc chắn phương án hiệu quả?',
        hintVi: 'Chốt 1 KPI sắc bén nhất (thời gian giao xe / tỷ lệ chuyển đổi).',
        sampleEn: "Watch our lead-to-delivery cycle time — our goal is to bring it from 14 days down to 7 days by the end of next month.",
      },
    ],
  },

  partner: {
    badge: 'Đón tiếp & Hợp tác Quốc tế',
    powerPhrases: [
      { word: 'strategic alignment', ipa: '/strəˈtiː.dʒɪk əˈlaɪn.mənt/', vi: 'đồng thuận chiến lược' },
      { word: 'long-term partnership', ipa: '/lɔːŋ tɜːrm ˈpɑːrt.nər.ʃɪp/', vi: 'quan hệ đối tác dài hạn' },
      { word: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'cùng chung quan điểm / hiểu ý nhau' },
      { word: 'pilot program', ipa: '/ˈpaɪ.lət ˈproʊ.ɡræm/', vi: 'chương trình thí điểm' },
      { word: 'move the needle', ipa: '/muːv ðə ˈniː.dəl/', vi: 'tạo ra bước ngoặt / tác động rõ rệt' },
    ],
    scripts: [
      {
        stage: '1. Chào đón nồng hậu, tạo phong thái lãnh đạo',
        en: "Welcome to Vietnam! It's great to finally meet in person. How was your flight, and are you settling in comfortably?",
        vi: 'Chào mừng anh đến Việt Nam! Thật tuyệt khi cuối cùng được gặp trực tiếp. Chuyến bay của anh ổn chứ, anh đã nghỉ ngơi thoải mái chưa?',
      },
      {
        stage: '2. Dẫn dắt vào tầm nhìn hợp tác',
        en: "We see massive potential in combining your technology with our local EV distribution network — together we can really move the needle in this market.",
        vi: 'Chúng tôi thấy tiềm năng khổng lồ khi kết hợp công nghệ của anh với mạng lưới phân phối xe điện tại Việt Nam của chúng tôi — cùng nhau mình có thể tạo bước ngoặt.',
      },
      {
        stage: '3. Chốt bước đi thí điểm thực tế',
        en: "Let's kick off with a focused 90-day pilot program in two flagship cities so both teams can validate results quickly before scaling nationwide.",
        vi: 'Hãy khởi động bằng chương trình thí điểm 90 ngày tại 2 thành phố trọng điểm để cả hai bên kiểm chứng kết quả trước khi nhân rộng toàn quốc.',
      },
    ],
    roleplay: [
      {
        partnerEn: "Thanks so much for the warm welcome! Your showroom looks impressive. How has the EV market been growing here recently?",
        partnerVi: 'Cảm ơn sự đón tiếp nồng hậu! Showroom của anh rất ấn tượng. Thị trường xe điện gần đây tăng trưởng thế nào?',
        hintVi: 'Tự tin chia sẻ đà tăng trưởng mạnh của thị trường và lợi thế hạ tầng sạc.',
        sampleEn: "Thank you! Demand is accelerating rapidly — customers love the lower running costs, and our expanding charging network is removing range anxiety.",
      },
      {
        partnerEn: "What makes a partnership with our company a priority for your roadmap right now?",
        partnerVi: 'Điều gì khiến việc hợp tác với công ty chúng tôi trở thành ưu tiên trong lộ trình của anh lúc này?',
        hintVi: 'Nêu rõ sự bổ trợ giữa 2 bên (công nghệ/chất lượng của họ + mạng lưới địa phương của mình).',
        sampleEn: "Your hardware reliability combined with our local dealer footprint creates a huge advantage — together we can scale twice as fast.",
      },
      {
        partnerEn: "We'd love to explore this further. How do you suggest we start without taking on too much risk?",
        partnerVi: 'Chúng tôi rất muốn đi sâu hơn. Anh đề xuất bắt đầu thế nào để kiểm soát rủi ro?',
        hintVi: 'Đề xuất chương trình thí điểm 90 ngày với KPI rõ ràng.',
        sampleEn: "Let's launch a 90-day pilot program across two flagship locations with clear KPIs, then review the numbers together before scaling up.",
      },
      {
        partnerEn: "That makes complete sense. Are you free for dinner tonight so we can align on the final details?",
        partnerVi: 'Hoàn toàn hợp lý. Tối nay anh rảnh đi ăn tối để mình chốt các chi tiết cuối cùng không?',
        hintVi: 'Nhận lời nhiệt tình và xác nhận thời gian địa điểm.',
        sampleEn: "I'd love to! I've already booked a great Vietnamese restaurant nearby for 7 PM — looking forward to continuing our conversation there.",
      },
    ],
  },
};

function pickOfflineTemplate(brief) {
  const s = String(brief || '').toLowerCase();
  if (/trễ|chậm|delay|tiến độ|sự cố|khủng hoảng|lỗi|khiếu nại|bảo hành|trạm sạc/.test(s)) return OFFLINE_TEMPLATES.delay;
  if (/giá|chiết khấu|discount|margin|lợi nhuận|hợp đồng|đàm phán|đại lý|deal|price/.test(s)) return OFFLINE_TEMPLATES.negotiation;
  if (/báo cáo|giám đốc|board|kpi|quý|doanh số|ngân sách|budget|thuyết trình|report/.test(s)) return OFFLINE_TEMPLATES.board;
  return OFFLINE_TEMPLATES.partner;
}

// Generate a complete 3-minute meeting prep pack (uses Gemini AI when key is present, instant smart offline engine otherwise)
export async function generateMeetingPrepPack(brief, geminiApiKey = '') {
  const cleanBrief = String(brief || '').trim();
  if (!cleanBrief) {
    throw new Error('Anh hãy nhập 1 dòng mô tả cuộc họp ngày mai trước nhé!');
  }

  const fallbackTpl = pickOfflineTemplate(cleanBrief);
  const buildResult = (data, source) => ({
    id: `mp_${Date.now()}`,
    brief: cleanBrief,
    source,
    badge: data.badge || fallbackTpl.badge,
    powerPhrases: (data.powerPhrases || fallbackTpl.powerPhrases).slice(0, 5),
    scripts: (data.scripts || fallbackTpl.scripts).slice(0, 3),
    roleplay: (data.roleplay || fallbackTpl.roleplay).slice(0, 4),
  });

  if (!geminiApiKey || !geminiApiKey.trim()) {
    return buildResult(fallbackTpl, 'offline-smart');
  }

  const prompt = `You are an elite American English executive speaking coach preparing a Vietnamese Director/Manager (EV & business industry) for a real upcoming meeting in 3 minutes.
User's meeting brief: "${cleanBrief}"

Generate a tailored, practical, natural American English meeting prep pack in STRICT JSON (no markdown):
{
  "badge": "Short Vietnamese tag (3-5 words)",
  "powerPhrases": [
    { "word": "natural English phrase", "ipa": "/IPA/", "vi": "Vietnamese meaning" }
  ],
  "scripts": [
    { "stage": "1. Mở đầu tự tin", "en": "Natural American executive sentence", "vi": "Vietnamese translation" },
    { "stage": "2. Xử lý điểm khó / Trọng tâm", "en": "...", "vi": "..." },
    { "stage": "3. Chốt hành động & bước tiếp theo", "en": "...", "vi": "..." }
  ],
  "roleplay": [
    { "partnerEn": "Realistic question from foreign partner/board", "partnerVi": "Vietnamese translation", "hintVi": "Short strategy tip in Vietnamese", "sampleEn": "Natural American executive answer" }
  ]
}
Requirements: exactly 5 powerPhrases, 3 scripts, 4 roleplay turns. Keep English idiomatic, concise, American business style.`;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      geminiApiKey.trim()
    )}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.6,
          responseMimeType: 'application/json',
        },
      }),
    });
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const payload = await res.json();
    const raw = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw.replace(/^```json\s*|\s*```$/g, '').trim());
    if (!Array.isArray(parsed.scripts) || !Array.isArray(parsed.roleplay)) throw new Error('Invalid JSON');
    return buildResult(parsed, 'gemini');
  } catch (_) {
    return buildResult(fallbackTpl, 'offline-smart');
  }
}
