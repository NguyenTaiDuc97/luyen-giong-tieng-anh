// USpeak Daily — Engine Tự Động Hóa & 24 Công Cụ Tiến Hóa (Ngày 7 -> Ngày 30) + Bootcamp 15p Tự Động
import { analyzeTeacherCorrectionOffline } from './ai-teacher.js';

// ==================== SPECIALIZED INTERACTIVE DATASETS (DAYS 7 -> 30) ====================

export const LINKING_LAB_ITEMS = [
  { slow: 'What are you doing?', fast: 'Whatcha doin’?', ipa: '/ˈwʌtʃə ˈduːɪn/', vi: 'Anh đang làm gì đấy?', example: "Whatcha working on right now? Got a sec?" },
  { slow: 'Did you get a chance?', fast: 'Didja getta chance?', ipa: '/ˈdɪdʒə ˈɡeɾə tʃæns/', vi: 'Anh đã kịp có cơ hội chưa?', example: "Didja getta chance to review our Q4 EV forecast?" },
  { slow: 'I am going to tell them.', fast: "I'm gonna tell 'em.", ipa: '/aɪm ˈɡʌnə ˈteləm/', vi: 'Tôi sẽ báo cho họ biết.', example: "I'm gonna tell 'em the delivery is locked for Friday." },
  { slow: 'Could you give me a minute?', fast: 'Couldja gimme a sec?', ipa: '/ˈkʊdʒə ˈɡɪmi ə sek/', vi: 'Anh cho tôi một chút được không?', example: "Couldja gimme a sec to pull up the pricing sheet?" },
  { slow: 'We would have closed it.', fast: "We woulda closed it.", ipa: '/wi ˈwʊdə kloʊzd ɪt/', vi: 'Lẽ ra mình đã chốt xong rồi.', example: "We woulda closed it Friday if legal signed on time." },
  { slow: 'We are out of stock.', fast: "We're outta stock.", ipa: '/wɪr ˈaʊɾə stɑːk/', vi: 'Bên em hết hàng rồi.', example: "We're outta stock on midnight blue, but pearl white is ready." },
  { slow: 'I kind of agree with you.', fast: "I kinda agree with ya.", ipa: '/aɪ ˈkaɪndə əˈɡriː wɪθ jə/', vi: 'Tôi cũng khá đồng ý với anh.', example: "I kinda think launching before the holidays is smarter." },
  { slow: 'You ought to check it out.', fast: 'Ya oughta checkit out.', ipa: '/jə ˈɔːɾə ˈtʃekɪɾaʊt/', vi: 'Anh nên xem thử đi.', example: "Ya oughta check out our new 250-kilowatt charging hub!" },
];

export const NUMBER_TRAP_QUIZ = [
  { audio: "Our Q2 revenue target is fourteen point five million dollars, not forty-five million.", question: "Mục tiêu doanh thu Q2 chính xác là bao nhiêu?", options: ["$14.5 triệu", "$45 triệu", "$4.5 triệu"], correct: 0, tip: "four-TEEN nhấn đuôi (14), FOR-ty nhấn đầu (40)!" },
  { audio: "The board dinner is reserved for Thursday the thirteenth at seven-fifteen PM.", question: "Tiệc tối đặt vào ngày và giờ nào?", options: ["Thứ Năm ngày 30 · 7:50 PM", "Thứ Năm ngày 13 · 7:15 PM", "Thứ Ba ngày 13 · 7:50 PM"], correct: 1, tip: "thir-TEENTH (13) & fif-TEEN (15) đều nhấn âm thứ 2!" },
  { audio: "Please call me back at extension three-oh-eight before five-fifty.", question: "Số máy lẻ và hạn giờ gọi lại là gì?", options: ["Máy lẻ 380 trước 5:15", "Máy lẻ 308 trước 5:50", "Máy lẻ 318 trước 5:50"], correct: 1, tip: "Người Mỹ đọc số 0 là 'oh' (three-oh-eight = 308)!" },
  { audio: "Fleet financing just dropped from eight point nine percent down to five point four percent.", question: "Lãi suất vay mới hiện tại là bao nhiêu?", options: ["5.4%", "8.9%", "4.5%"], correct: 0, tip: "Nghe chữ 'down to' → con số ngay sau là mức mới!" },
  { audio: "We need eighty units delivered by May sixteenth and one hundred twenty by June thirtieth.", question: "Đợt 1 giao bao nhiêu xe và vào ngày nào?", options: ["18 xe · 16/5", "80 xe · 16/5", "120 xe · 30/6"], correct: 1, tip: "EIGH-ty (80) nhấn đầu, six-TEENTH (16) nhấn đuôi!" },
  { audio: "Fast charging costs thirteen cents off-peak versus thirty-two cents during rush hour.", question: "Giá sạc giờ thấp điểm (off-peak) là bao nhiêu?", options: ["32 xu", "30 xu", "13 xu"], correct: 2, tip: "thir-TEEN (13) vs THIR-ty-two (32)!" },
];

export const MINI_PODCAST_DIALOGUES = [
  {
    title: '🎙 Tập 1 · Tại sao khách doanh nghiệp chuyển sang đội xe điện?',
    lines: [
      { speaker: 'Alex (Nam Mỹ)', voiceOffset: 1, text: "Hey Maya, quick question — why are corporate fleets switching to EVs so fast this year?" },
      { speaker: 'Maya (Nữ Mỹ)', voiceOffset: 0, text: "Honestly, it comes down to two numbers: forty percent lower fuel costs and predictable maintenance." },
      { speaker: 'Alex (Nam Mỹ)', voiceOffset: 1, text: "Makes total sense — plus it helps them hit their annual ESG Net-Zero targets automatically!" },
    ],
    summaryPromptVi: 'Tóm tắt lại bằng 1–2 câu tiếng Anh: Tại sao các đội xe doanh nghiệp đang chuyển nhanh sang xe điện?',
    sampleSummary: 'Corporate fleets are switching to EVs because they cut fuel costs by forty percent, simplify maintenance, and help meet ESG Net-Zero goals.',
  },
  {
    title: '🎙 Tập 2 · Bí mật biến khách lái thử thành đơn hàng trong 20 phút',
    lines: [
      { speaker: 'David (Nam Mỹ)', voiceOffset: 1, text: "Our top showroom doubled closing rates last month — what did they change?" },
      { speaker: 'Emma (Nữ Mỹ)', voiceOffset: 0, text: "They cut trade-in valuation down to fifteen minutes and followed up with every test-drive guest within two hours." },
      { speaker: 'David (Nam Mỹ)', voiceOffset: 1, text: "Speed and transparency win every single time! Let's roll that playbook out nationwide." },
    ],
    summaryPromptVi: 'Tóm tắt bằng tiếng Anh: Showroom xuất sắc nhất đã thay đổi 2 điều gì để nhân đôi tỷ lệ chốt đơn?',
    sampleSummary: 'They sped up trade-in appraisals to fifteen minutes and followed up with test-drive customers within two hours.',
  },
  {
    title: '🎙 Tập 3 · Bỏ thói quen dịch từng chữ để nghe Mỹ tốc độ thật',
    lines: [
      { speaker: 'Chris (Nam Mỹ)', voiceOffset: 1, text: "I used to freeze whenever Americans spoke fast on Zoom calls." },
      { speaker: 'Sarah (Nữ Mỹ)', voiceOffset: 0, text: "Same! Everything clicked when I stopped translating word by word and just focused on three keywords." },
      { speaker: 'Chris (Nam Mỹ)', voiceOffset: 1, text: "Yes! Catch the core intent, use a two-second opener, and answer with confidence." },
    ],
    summaryPromptVi: 'Tóm tắt bằng tiếng Anh: Làm sao để nghe kịp và trả lời tự tin trên các cuộc gọi Zoom tốc độ nhanh?',
    sampleSummary: 'Stop translating word by word, listen for three core keywords to catch the intent, and answer confidently using a quick opener.',
  },
];

export const SURPRISE_CALL_SCENARIOS = [
  {
    caller: '📞 VIP Fleet Director (Austin, TX)',
    urgentLineEn: "Hey! Sorry for the sudden call — our CEO just moved the EV presentation up to 2 PM today. Can you confirm your ten-year battery warranty and delivery timeline in twenty seconds?",
    urgentLineVi: 'Chào anh! Xin lỗi gọi đột xuất — CEO bên tôi vừa đẩy buổi thuyết trình xe điện lên 2 giờ chiều nay. Anh xác nhận nhanh bảo hành pin 10 năm và tiến độ giao xe trong 20 giây được không?',
    sampleEn: "No problem at all! Every fleet vehicle carries a ten-year battery warranty, and we can deliver your first thirty units within two weeks of sign-off.",
  },
  {
    caller: '📞 Flagship Showroom Manager',
    urgentLineEn: "Boss, quick emergency — a VIP family arrived early for their SUV handover and the charging card isn't pairing on the app yet. What should I tell them?",
    urgentLineVi: 'Sếp ơi gấp chút — gia đình khách VIP tới sớm nhận xe SUV mà thẻ sạc chưa ghép xong trên app. Em báo khách sao đây ạ?',
    sampleEn: "Welcome them to the VIP lounge with espresso right away, activate a complimentary remote charge from our desk, and I will personally confirm their app setup in five minutes!",
  },
  {
    caller: '📞 CFO (Regional HQ)',
    urgentLineEn: "Quick call between flights — why did showroom marketing spend jump twelve percent this month? Give me the short answer!",
    urgentLineVi: 'Gọi nhanh giữa hai chuyến bay — tại sao chi phí marketing showroom tháng này tăng 12%? Cho tôi câu trả lời ngắn gọn!',
    sampleEn: "Short answer: we ran three weekend mall test-drive events that doubled showroom bookings and actually lowered our cost per order by eighteen percent!",
  },
];

export const PREP_CEO_PROMPTS = [
  {
    topic: 'Đề xuất mở thêm 5 trạm sạc nhanh tại trung tâm thương mại',
    p: 'Point (Chốt ý): I recommend launching five fast-charging hubs at top malls this quarter.',
    r: 'Reason (Lý do): High-traffic malls attract daily EV buyers and cut station payback to 14 months.',
    e: 'Example (Ví dụ): Our pilot mall hub lifted nearby showroom test drives by thirty percent.',
    p2: 'Point (Chốt lại): Approving these five hubs today will accelerate both sales and recurring revenue.',
  },
  {
    topic: 'Bảo vệ giá bán — Không chạy đua giảm giá phá biên lợi nhuận',
    p: 'Point (Chốt ý): We should hold our sticker price firm instead of matching competitor discounts.',
    r: 'Reason (Lý do): Deep discounts hurt brand prestige and destroy resale value for existing owners.',
    e: 'Example (Ví dụ): Last quarter, offering free charging credits closed twenty percent more deals at higher margin.',
    p2: 'Point (Chốt lại): Let us compete on warranty, charging convenience, and VIP service.',
  },
  {
    topic: 'Đào tạo đội ngũ bán hàng tư vấn theo TCO (Tổng chi phí sở hữu)',
    p: 'Point (Chốt ý): Every showroom rep should lead customer conversations with five-year TCO.',
    r: 'Reason (Lý do): Once buyers see fuel and maintenance savings, upfront price objections disappear.',
    e: 'Example (Ví dụ): Showroom A adopted our TCO calculator and outperformed other stores by thirty percent.',
    p2: 'Point (Chốt lại): Rolling this training out this week is our fastest lever for Q3 conversion.',
  },
];

export const OBJECTION_CRUSHER_CARDS = [
  { pushback: "Your EV costs more upfront than a gas SUV!", vi: "Xe điện bên anh giá mua ban đầu đắt hơn SUV xăng!", model: "Upfront price is only half the story — factor in zero oil changes and cheap home electricity, and our EV actually saves you over four thousand dollars in five years." },
  { pushback: "What if I run out of battery on a long family road trip?", vi: "Nhỡ hết pin giữa đường khi cả nhà đi chơi xa thì sao?", model: "Our in-car navigation maps fast chargers automatically, and a quick twenty-eight minute coffee stop restores eighty percent range — plus 24/7 roadside rescue has your back." },
  { pushback: "I'll wait two years for newer battery technology.", vi: "Tôi chờ thêm 2 năm nữa xem công nghệ pin mới ra sao.", model: "Waiting two years means spending thousands more on fuel and maintenance today, while our LFP battery already lasts over three thousand cycles with a ten-year warranty." },
  { pushback: "Your competitor offered me a $3,000 cash discount!", vi: "Đối thủ vừa chào giảm thẳng 3.000 đô tiền mặt!", model: "Deep discounts hurt resale value fast. Instead, we protect your investment with a ten-year battery warranty, two years of complimentary fast charging, and VIP valet service." },
  { pushback: "We don't have time to retrain our entire fleet team.", vi: "Bên tôi không có thời gian đào tạo lại cả đội tài xế.", model: "Our onboarding team runs a simple two-hour hands-on session right at your depot — drivers pick it up in ten minutes and love how quiet and effortless the vans feel." },
];

export const KPI_SPEAKER_DRILLS = [
  { metric: '+22% YoY Revenue', text: 'Revenue climbed twenty-two percent year over year, outpacing the broader auto market by nine points.', vi: 'Doanh thu tăng 22% so với cùng kỳ năm ngoái, vượt toàn thị trường 9 điểm phần trăm.' },
  { metric: '+180 bps Gross Margin', text: 'Gross margin expanded by one hundred eighty basis points quarter over quarter thanks to lower battery costs.', vi: 'Biên lợi nhuận gộp tăng thêm 180 điểm cơ bản (1,8%) so với quý trước nhờ chi phí pin giảm.' },
  { metric: 'Churn < 3%', text: 'Customer churn dropped below three percent while referral orders now account for one in four deliveries.', vi: 'Tỷ lệ khách rời bỏ xuống dưới 3% trong khi đơn hàng giới thiệu chiếm 1 trên 4 xe giao.' },
  { metric: '26-Min Fast Charge', text: 'Average charging duration fell to twenty-six minutes across our one-hundred-fifty kilowatt hubs.', vi: 'Thời lượng sạc trung bình giảm còn 26 phút trên các trạm sạc nhanh 150 kW.' },
  { metric: '14-Month Payback', text: 'Our flagship charging hubs hit cash-flow positive in fourteen months with twenty-eight percent IRR.', vi: 'Các trạm sạc lớn đạt dòng tiền dương sau 14 tháng với tỷ suất IRR 28%.' },
];

export const SMALL_TALK_DECK = [
  { tag: '🌤 Thời tiết', opener: "Can you believe this weather? It was pouring an hour ago and now it's gorgeous!", vi: 'Tin nổi thời tiết này không? Một tiếng trước mưa tầm tã giờ nắng đẹp luôn!' },
  { tag: '☕ Cà phê', opener: "I'm a huge coffee fan — have you found any great local coffee spots near the office?", vi: 'Tôi mê cà phê lắm — anh có biết quán nào ngon gần văn phòng không?' },
  { tag: '✈️ Công tác', opener: "How are you holding up with the jet lag? That twelve-hour flight is no joke!", vi: 'Anh xoay xở với lệch múi giờ ổn không? Chuyến bay 12 tiếng không đùa được đâu!' },
  { tag: '🍖 Ẩm thực', opener: "If you're ever in Vietnam, you've gotta try authentic bun cha and iced coffee — life-changing!", vi: 'Khi nào sang Việt Nam anh nhất định phải thử bún chả và cà phê sữa đá — ngon xuất sắc!' },
  { tag: '🏃 Sức khỏe', opener: "I'm trying to hit a quick morning run before work — how do you usually unwind after a busy week?", vi: 'Tôi hay chạy bộ sáng trước giờ làm — cuối tuần bận rộn anh thường xả stress thế nào?' },
  { tag: '🎉 Cuối tuần', opener: "Hey, how was your weekend? Did you get away with the family or just take it easy?", vi: 'Cuối tuần rồi thế nào? Anh có đi chơi với gia đình hay nghỉ ngơi thư giãn thôi?' },
];

export const NATIVE_UPGRADE_PAIRS = [
  { stiff: 'I very agree with your idea.', native: "I'm totally on board with that idea!", why: 'Không bao giờ dùng "very" trước động từ "agree" — người Mỹ dùng "totally agree" hoặc "totally on board"!' },
  { stiff: 'Please wait me five minutes.', native: 'Hang on just five minutes, please!', why: 'Bỏ chữ "me" sau "wait" (phải là "wait for me") hoặc dùng "Hang on" tự nhiên hơn nhiều!' },
  { stiff: 'Because traffic was heavy, so I am late.', native: 'Because traffic was heavy, I ran a little late.', why: 'Tiếng Anh cấm dùng cả "Because" lẫn "so" trong cùng 1 câu!' },
  { stiff: 'How do you think about our new EV?', native: 'What do you think of our new EV?', why: 'Luôn hỏi "WHAT do you think of..." chứ không dùng "How do you think"!' },
  { stiff: 'I will inform you tomorrow.', native: "I'll keep you posted tomorrow.", why: '"Keep you posted" / "circle back" nghe đẳng cấp giám đốc Mỹ hơn hẳn "inform you"!' },
  { stiff: 'Please speak slowly.', native: 'Mind slowing down just a tiny bit for me?', why: '"Mind + V-ing" cực lịch sự, tự tin và không làm cuộc hội thoại bị gượng.' },
];

export const US_OFFICE_IDIOMS = [
  { idiom: 'On the same page', vi: 'Cùng chung quan điểm / hiểu thống nhất', sentence: "Let's make sure we're all on the same page before sending the contract." },
  { idiom: 'Ballpark figure', vi: 'Con số ước lượng gần đúng', sentence: 'Can you give me a rough ballpark figure for fitting out the showroom?' },
  { idiom: 'Game changer', vi: 'Yếu tố xoay chuyển cục diện', sentence: 'Fifteen-minute ultra-fast charging is a total game changer for taxi fleets.' },
  { idiom: 'Touch base', vi: 'Liên hệ trao đổi cập nhật nhanh', sentence: "Let's touch base Monday morning once legal reviews the lease." },
  { idiom: 'Get the ball rolling', vi: 'Khởi động bắt tay vào làm ngay', sentence: "To get the ball rolling, I'll send the pilot fleet specs right after lunch." },
  { idiom: 'Low-hanging fruit', vi: 'Mục tiêu dễ chốt thắng nhanh nhất', sentence: "Our low-hanging fruit this month is following up with warm test-drive leads." },
  { idiom: 'Go the extra mile', vi: 'Nỗ lực tận tâm vượt mong đợi', sentence: 'Our service team went the extra mile to deliver that VIP car on Sunday.' },
  { idiom: 'Meet in the middle', vi: 'Nhượng bộ đôi bên cùng thắng', sentence: "Let's meet in the middle — guarantee delivery by the fifteenth and we sign today." },
];

export const SMART_DEBATE_TOPICS = [
  {
    topic: 'Showroom Vật lý vs Bán Xe Điện 100% Online',
    emmaCounter: "I'll play devil's advocate: why spend millions on physical showrooms when buyers compare specs online anyway?",
    vi: 'Cô Emma phản biện: Tại sao phải tốn hàng triệu đô mở showroom vật lý khi khách so sánh thông số online hết rồi?',
    sampleDefense: 'Buyers research online, yet for a major family EV purchase they still want to sit in the cabin, take a quiet test drive, and trust a real local service team.',
  },
  {
    topic: 'Giữ Giá Thương Hiệu vs Chạy Đua Giảm Giá',
    emmaCounter: "Counterpoint: if rivals slash prices by ten percent, won't holding sticker price cost us market share?",
    vi: 'Cô Emma phản biện: Nếu đối thủ giảm giá 10%, mình giữ nguyên giá niêm yết chẳng phải sẽ mất thị phần sao?',
    sampleDefense: 'Short-term discounts destroy resale value and customer trust; winning with ten-year battery warranty, zero-percent financing, and fast charging builds durable market share.',
  },
  {
    topic: 'AI Tự Động Hóa vs Con Người Trong Kinh Doanh EV',
    emmaCounter: "Will AI assistants eventually replace dealership sales advisors completely?",
    vi: 'Cô Emma phản biện: Liệu trợ lý AI có sớm thay thế hoàn toàn nhân viên tư vấn showroom không?',
    sampleDefense: 'AI excels at 24/7 specs and booking, while skilled human advisors build real empathy, handle complex trade-ins, and close high-value VIP relationships.',
  },
];

export const US_TRIP_STAGES = [
  { stage: '1/4 · 🛂 Hải quan San Francisco', askEn: "Welcome to San Francisco! What's the purpose of your visit and how long are you staying?", askVi: 'Chào mừng tới San Francisco! Mục đích chuyến đi của anh là gì và anh ở lại bao lâu?', sample: 'I am here for business meetings with our EV and charging partners, staying for five days.' },
  { stage: '2/4 · 🏨 Check-in Khách sạn Hyatt', askEn: "Welcome to Hyatt! May I see your passport and a card for incidentals? Any room preference?", askVi: 'Chào mừng tới Hyatt! Cho em mượn hộ chiếu và thẻ đặt cọc phụ phí nhé? Anh có yêu cầu phòng gì không?', sample: 'Here is my passport and corporate card — a quiet room on a high floor away from the elevator would be great!' },
  { stage: '3/4 · 🥩 Tiệc tối Đối tác Mỹ', askEn: "Can I start you off with sparkling or still water? And how would you like your ribeye cooked?", askVi: 'Anh dùng nước có ga hay nước suối thường? Và anh muốn bít tết ribeye chín mức nào?', sample: 'Still water with lemon, please — and I will have the ribeye cooked medium-rare!' },
  { stage: '4/4 · 🏛 Phòng họp Đối tác Detroit', askEn: "Thanks for flying all the way out! Before we dive in, give us your thirty-second headline on Vietnam EV growth!", askVi: 'Cảm ơn anh bay đường dài tới đây! Trước khi vào việc, cho tụi tôi 30 giây tổng quan tăng trưởng xe điện Việt Nam nhé!', sample: 'Thrilled to be here! Vietnam EV adoption is surging over thirty percent YoY, driven by expanding fast chargers and strong corporate fleet demand.' },
];

export const INTONATION_MIRROR_DRILLS = [
  { pattern: 'Câu hỏi Yes/No → LÊN giọng cuối (↗)', display: 'Did you get a chance to check the P&L ↗ ?', text: 'Did you get a chance to check the P&L?', tip: 'Nâng nhẹ cao độ ở chữ "P&L" cuối câu!' },
  { pattern: 'Câu hỏi Wh- → XUỐNG giọng dứt khoát (↘)', display: 'WHERE do we see the biggest UPSIDE next quarter ↘ ?', text: 'Where do we see the biggest upside next quarter?', tip: 'Nhấn mạnh WHERE và UPSIDE, hạ giọng dứt khoát ở "quarter"!' },
  { pattern: 'Lựa chọn A hay B → LÊN A (↗) · XUỐNG B (↘)', display: 'Are we launching in APRIL ↗ , or pushing to MAY ↘ ?', text: 'Are we launching in April, or pushing to May?', tip: 'APRIL lên giọng nhẹ, MAY xuống giọng chốt gọn!' },
  { pattern: 'Nhấn đối lập kiểu Giám đốc (Emphasis)', display: "It's not JUST an electric car — it's a SMART mobile workspace ↘ .", text: "It is not just an electric car — it is a smart mobile workspace.", tip: 'Nhấn mạnh JUST, ngưng 0.5 giây ở gạch ngang rồi nhấn SMART!' },
];

export const UNSCRIPTED_NEGO_TURNS = [
  { turn: 'Vòng 1 · Mở kèo 100 xe', partner: "If we commit to one hundred EVs over twelve months, what's the sharpest fleet pricing you can offer?", vi: 'Nếu bên tôi cam kết 100 xe trong 12 tháng, giá tốt nhất anh đưa được là bao nhiêu?', sample: 'At one hundred units, you unlock our Platinum Fleet tier with a six percent volume incentive plus complimentary charger setup.' },
  { turn: 'Vòng 2 · Ép hạn thanh toán 90 ngày', partner: "Pricing works, but sixty-day terms hurt our cash flow — we need ninety days to sign.", vi: 'Giá ổn rồi, nhưng hạn 60 ngày căng dòng tiền — bên tôi cần 90 ngày mới ký.', sample: 'With a twenty percent deposit at order, our corporate bank partner can extend ninety-day terms at zero extra fee to you.' },
  { turn: 'Vòng 3 · Đòi đào tạo thợ nội bộ', partner: "Throw in on-site EV training for our internal mechanics and you're close to a deal.", vi: 'Tặng kèm khóa đào tạo kỹ thuật viên xe điện tại chỗ cho thợ bên tôi là gần chốt rồi đấy.', sample: 'Done! Including a three-day certified EV safety and maintenance training for your mechanics is a win-win for uptime.' },
  { turn: 'Vòng 4 · Điều khoản phạt giao trễ', partner: "What's your guarantee if any batch slips past thirty days?", vi: 'Anh cam kết thế nào nếu có lô nào giao trễ quá 30 ngày?', sample: 'If any confirmed batch slips past thirty days, we immediately provide free courtesy EVs so your operations never pause.' },
  { turn: 'Vòng 5 · Chốt ký Win-Win', partner: "Meet me in the middle: confirm batch one by the fifteenth and I'll sign the full-year contract today!", vi: 'Gặp nhau ở giữa: cam kết lô 1 trước ngày 15 và tôi ký hợp đồng cả năm ngay hôm nay!', sample: 'You have got yourself a deal! Batch one is locked for the fifteenth — sending the signature link right now!' },
];

export function formatSpokenToExecutiveEmail(rawSpoken) {
  const clean = String(rawSpoken || '').trim();
  const fixed = analyzeTeacherCorrectionOffline(clean, '')?.correctedSentence || clean;
  const bodyLine = fixed.charAt(0).toUpperCase() + fixed.slice(1) + (/[.!?]$/.test(fixed) ? '' : '.');
  let subject = 'Quick Follow-Up & Next Steps';
  if (/deliver|batch|shipment|giao/i.test(clean)) subject = 'Action Required: EV Fleet Delivery Schedule Confirmation';
  else if (/price|quote|margin|budget|discount/i.test(clean)) subject = 'Revised EV Pricing & TCO Breakdown';
  else if (/meeting|call|reschedule|tomorrow/i.test(clean)) subject = 'Confirming Our Upcoming Call & Agenda';
  else if (/charge|battery|warranty/i.test(clean)) subject = 'EV Battery Warranty & Fast-Charging Overview';

  const emailText = `Subject: ${subject}\n\nHi team,\n\nThanks again for the productive discussion.\n\n${bodyLine}\n\nPlease let me know if you have any quick questions — happy to jump on a brief call anytime.\n\nBest regards,\nDirector`;
  return { subject, emailText, bodyLine };
}

export function buildAutoCoachPrescription(storage) {
  const radar = storage.getSkillRadarMetrics();
  const sorted = [...(radar.axes || [])].sort((a, b) => a.score - b.score);
  const weakest = sorted[0] || { key: 'listening', label: 'Nghe Ẩn Chữ', score: 65 };
  const weakWords = storage.getTopWeakWords(5) || [];

  const mapAction = {
    pronunciation: { mode: 'upgrades', feature: 'warmup60', tab: 'conversation', cta: '🔥 Vào Diệt Lỗi Phát Âm 60s →', advice: 'Điểm Phát âm đang thấp nhất — ưu tiên đọc lại 3 từ yếu đạt ≥ 85% trước!' },
    listening: { mode: 'listening', feature: null, tab: 'conversation', cta: '🎧 Vào Nghe Ẩn Chữ (Điện thoại/Zoom) →', advice: 'Điểm Nghe đang là nút thắt lớn nhất — làm ngay 5 bài Nghe không phụ đề bật nền ồn!' },
    fluency: { mode: 'upgrades', feature: 'reflex2s', tab: 'conversation', cta: '⏱ Vào Đấu Trường Phản Xạ 2 Giây →', advice: 'Tập bật miệng trong 2 giây với 6 cụm câu giờ Mỹ để hết đứng hình!' },
    intonation: { mode: 'upgrades', feature: 'intonationMirror', tab: 'conversation', cta: '🎵 Luyện Nhịp Ngữ Điệu Mỹ →', advice: 'Luyện lên/xuống giọng cuối câu và nhấn trọng âm từ khóa Giám đốc!' },
    vocabulary: { mode: null, feature: null, tab: 'vocab', cta: '📚 Ôn 10 Từ Vựng EV Cần Ôn →', advice: 'Ôn lại nhóm từ vựng Giám đốc & Tài chính EV để bật từ nhanh khi họp!' },
  };

  return {
    overall: radar.overall,
    weakest,
    weakWords,
    plan: mapAction[weakest.key] || mapAction.listening,
  };
}
