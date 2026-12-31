// USpeak & HuaSpeak — Daily-Evolving Free-Talk & Auto-Skip-Passed Chat Engine (v74)
// Rotates conversation openers automatically every Vietnam calendar day (UTC+7),
// remembers every prompt & opener the user has PASSED across days so passed questions
// are skipped automatically instead of repeating the same sentence every day!

import { getVnDateKey } from './daily-rotation.js';

const STORAGE_KEYS = {
  en: 'uspeak_chat_evolution_v1_en',
  zh: 'huaspeak_chat_evolution_v1_zh',
};

function dateHash(dateKey) {
  let h = 0;
  const s = String(dateKey || '2026-01-01');
  for (let i = 0; i < s.length; i += 1) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

// 24 Rich Daily English Free-Talk Openers (changes every day & auto-skips passed topics!)
export const EN_DAILY_FREETALK_OPENERS = [
  {
    id: 'en-ft-01',
    topicTag: '⚡ Nhịp độ Showroom EV',
    coach: "Hey! How's showroom foot traffic looking this week — are more customers coming in curious about EVs?",
    vi: 'Chào anh! Tuần này lượng khách ghé showroom thế nào rồi — có nhiều khách tới tìm hiểu xe điện hơn không?',
    hints: [
      { level: 'Cơ bản', text: 'Yes, more customers are visiting our showroom to see our electric cars.' },
      { level: 'Tự nhiên', text: "Traffic's been picking up nicely — people are super curious about fast charging." },
      { level: 'Chuẩn Mỹ', text: "Showroom momentum is strong this week! Once people try a quick test drive, they're hooked." },
    ],
  },
  {
    id: 'en-ft-02',
    topicTag: '☕ Khởi động buổi sáng',
    coach: "Morning! Did you get a chance to grab your Vietnamese iced coffee yet, or are you jumping straight into meetings?",
    vi: 'Chào anh! Anh đã kịp làm ly cà phê sữa đá chưa, hay phải lao thẳng vào các cuộc họp luôn rồi?',
    hints: [
      { level: 'Cơ bản', text: 'I already had my iced coffee before starting work today.' },
      { level: 'Tự nhiên', text: "Always coffee first! I can't survive morning meetings without a strong cup." },
      { level: 'Chuẩn Mỹ', text: "Got my iced coffee right next to me — now I'm locked in and ready for a packed schedule." },
    ],
  },
  {
    id: 'en-ft-03',
    topicTag: '🎯 Mục tiêu lớn tuần này',
    coach: "Quick check-in! If you could knock out just ONE big win at work this week, what would it be?",
    vi: 'Hỏi nhanh nha! Nếu tuần này anh chỉ cần chốt gọn đúng MỘT mục tiêu lớn nhất trong công việc thì đó là gì?',
    hints: [
      { level: 'Cơ bản', text: 'I want to close a big fleet deal with our corporate partner.' },
      { level: 'Tự nhiên', text: "Definitely hitting our monthly sales target and helping two branches speed up deliveries." },
      { level: 'Chuẩn Mỹ', text: "Locking in our Q4 dealer expansion plan — if we nail that, the rest of the quarter flows smoothly." },
    ],
  },
  {
    id: 'en-ft-04',
    topicTag: '🤝 Xử lý khách khó tính',
    coach: "Random question: what's the trickiest objection a skeptical car buyer has thrown at your team lately?",
    vi: 'Hỏi bất ngờ chút: lời từ chối hóc búa nhất mà một khách mua xe khó tính đưa ra cho đội anh gần đây là gì?',
    hints: [
      { level: 'Cơ bản', text: 'Many customers worry about battery life and finding charging stations.' },
      { level: 'Tự nhiên', text: "Usually they ask how long charging takes on long highway road trips." },
      { level: 'Chuẩn Mỹ', text: "Hands down, resale value and charging anxiety — once we walk them through the numbers, they relax fast." },
    ],
  },
  {
    id: 'en-ft-05',
    topicTag: '🍽️ Ẩm thực & Bữa trưa',
    coach: "Hey! What did you have — or what are you craving — for lunch today? Tell me like we're picking a spot together!",
    vi: 'Này anh! Hôm nay anh ăn gì — hay đang thèm món gì — cho bữa trưa? Kể như tụi mình đang chọn quán đi ăn cùng nhau nha!',
    hints: [
      { level: 'Cơ bản', text: 'I really feel like having a hot bowl of pho or grilled pork with rice.' },
      { level: 'Tự nhiên', text: "Honestly, I'm craving bun cha or a quick light lunch with my team near the office." },
      { level: 'Chuẩn Mỹ', text: "I'm starving for a solid bowl of pho right now — nothing beats warm broth on a busy workday." },
    ],
  },
  {
    id: 'en-ft-06',
    topicTag: '✈️ Chuyến công tác mơ ước',
    coach: "If you had to hop on a flight tomorrow for a business trip or quick getaway, where would you love to go?",
    vi: 'Nếu ngày mai anh lên máy bay đi công tác kết hợp nghỉ ngắn ngày, anh thích bay tới đâu nhất?',
    hints: [
      { level: 'Cơ bản', text: 'I would love to visit Da Nang or Phu Quoc to relax by the beach.' },
      { level: 'Tự nhiên', text: "Probably Singapore for business inspiration, or Da Lat for cool mountain air." },
      { level: 'Chuẩn Mỹ', text: "I'd head straight to California — great EV culture, awesome weather, and killer coffee shops." },
    ],
  },
  {
    id: 'en-ft-07',
    topicTag: '👥 Dẫn dắt đội ngũ',
    coach: "Leadership talk! When one of your managers hits a slump, how do you usually fire them back up?",
    vi: 'Chuyện lãnh đạo chút nha! Khi một quản lý dưới quyền bị chững lại, anh thường vực tinh thần họ lên thế nào?',
    hints: [
      { level: 'Cơ bản', text: 'I sit down with them, listen to their problems, and make a clear plan.' },
      { level: 'Tự nhiên', text: "I grab a casual coffee with them first — no pressure, just honest coaching." },
      { level: 'Chuẩn Mỹ', text: "I strip away the noise, focus on one quick win together, and rebuild their confidence step by step." },
    ],
  },
  {
    id: 'en-ft-08',
    topicTag: '🔋 Tương lai xe điện & AI',
    coach: "Tech check! What smart feature inside a modern electric car impresses you the most right now?",
    vi: 'Góc công nghệ chút nha! Tính năng thông minh nào trên xe điện hiện đại khiến anh ấn tượng nhất hiện nay?',
    hints: [
      { level: 'Cơ bản', text: 'I really like the voice assistant and automatic parking system.' },
      { level: 'Tự nhiên', text: "Smart driver assistance and over-the-air software updates are total game changers." },
      { level: 'Chuẩn Mỹ', text: "Honestly, instant torque combined with AI voice controls makes gas cars feel like flip phones!" },
    ],
  },
  {
    id: 'en-ft-09',
    topicTag: '🏋️ Nạp năng lượng & Thể thao',
    coach: "Energy check! How are you keeping your stamina up these days — gym, running, or chasing good sleep?",
    vi: 'Kiểm tra năng lượng nào! Dạo này anh giữ thể lực bằng cách nào — tập gym, chạy bộ hay ưu tiên ngủ đủ giấc?',
    hints: [
      { level: 'Cơ bản', text: 'I try to walk every evening and sleep earlier when I can.' },
      { level: 'Tự nhiên', text: "I squeeze in quick workouts a few times a week so my head stays sharp." },
      { level: 'Chuẩn Mỹ', text: "Trying to stay consistent with morning workouts — when I move my body, my whole day runs smoother." },
    ],
  },
  {
    id: 'en-ft-10',
    topicTag: '🏡 Cuối tuần bên gia đình',
    coach: "Weekend vibes! What's your ideal Sunday with your wife and family when work finally slows down?",
    vi: 'Không khí cuối tuần nào! Chủ Nhật lý tưởng bên vợ và gia đình khi công việc lắng xuống của anh trông ra sao?',
    hints: [
      { level: 'Cơ bản', text: 'We like to have breakfast together, drink coffee, and relax at home.' },
      { level: 'Tự nhiên', text: "Sleeping in a little, taking a nice drive, and having a cozy dinner together." },
      { level: 'Chuẩn Mỹ', text: "Zero work emails, a relaxed family brunch, and maybe a spontaneous road trip out of the city!" },
    ],
  },
  {
    id: 'en-ft-11',
    topicTag: '📈 Đọc số liệu & Chiến lược',
    coach: "Director hat on! When you look at a monthly sales report, what's the very first metric your eyes jump to?",
    vi: 'Đội mũ Giám đốc lên nha! Khi mở báo cáo kinh doanh tháng, chỉ số đầu tiên mắt anh nhìn vào là gì?',
    hints: [
      { level: 'Cơ bản', text: 'I always check total revenue and the number of cars delivered first.' },
      { level: 'Tự nhiên', text: "Lead-to-test-drive conversion rate — it tells me immediately how healthy our funnel is." },
      { level: 'Chuẩn Mỹ', text: "Showroom conversion and net margin! Top-line volume is great, but profitable growth is what counts." },
    ],
  },
  {
    id: 'en-ft-12',
    topicTag: '⏳ Xử lý sự cố & Chậm tiến độ',
    coach: "Imagine a VIP customer's car delivery is delayed by three days. How would you break the news smoothly in English?",
    vi: 'Thử tưởng tượng xe của khách VIP bị trễ giao 3 ngày. Anh sẽ báo tin khéo léo bằng tiếng Anh thế nào?',
    hints: [
      { level: 'Cơ bản', text: 'I sincerely apologize for the delay and will update you every day.' },
      { level: 'Tự nhiên', text: "I'd call them proactively, own the delay, and offer a complimentary loaner car." },
      { level: 'Chuẩn Mỹ', text: "I'd be upfront right away, apologize sincerely, and upgrade their handover experience so they still feel valued." },
    ],
  },
  {
    id: 'en-ft-13',
    topicTag: '🌍 Giao tiếp đối tác quốc tế',
    coach: "You're at an international EV conference and an American executive walks up to your booth. How do you kick off the chat?",
    vi: 'Anh đang ở hội chợ xe điện quốc tế và một sếp Mỹ bước tới gian hàng. Anh mở lời bắt chuyện thế nào?',
    hints: [
      { level: 'Cơ bản', text: 'Welcome to our booth! Would you like to learn about our newest electric SUV?' },
      { level: 'Tự nhiên', text: "Hey, great to meet you! Are you checking out the new compact EV lineup today?" },
      { level: 'Chuẩn Mỹ', text: "Welcome in! How's the show treating you so far? Let me give you a quick two-minute walkaround." },
    ],
  },
  {
    id: 'en-ft-14',
    topicTag: '🎬 Giải trí & Phim ảnh',
    coach: "Unwind time! Have you watched any great movies, YouTube channels, or podcasts lately that actually hooked you?",
    vi: 'Giờ giải trí! Gần đây anh có xem bộ phim, kênh YouTube hay podcast nào hay đến mức cuốn không dứt được không?',
    hints: [
      { level: 'Cơ bản', text: 'I enjoy watching car review videos and business podcasts on YouTube.' },
      { level: 'Tự nhiên', text: "Mostly EV tech reviews and short English clips so I can learn while relaxing." },
      { level: 'Chuẩn Mỹ', text: "I've been hooked on founder interviews — great stories and awesome real-world English listening practice." },
    ],
  },
  {
    id: 'en-ft-15',
    topicTag: '📱 Thói quen hiệu suất cao',
    coach: "Productivity talk! What's one morning or evening habit that keeps you ahead of a chaotic schedule?",
    vi: 'Chuyện hiệu suất cá nhân! Có một thói quen sáng hoặc tối nào giúp anh làm chủ lịch trình bận rộn không?',
    hints: [
      { level: 'Cơ bản', text: 'I write down my top three priorities every morning before checking messages.' },
      { level: 'Tự nhiên', text: "Reviewing my calendar the night before so I wake up knowing exactly what matters." },
      { level: 'Chuẩn Mỹ', text: "Blocking my first thirty minutes for deep thinking and English practice before the phone starts blowing up." },
    ],
  },
  {
    id: 'en-ft-16',
    topicTag: '🌧️ Thời tiết & Tâm trạng',
    coach: "Quick vibe check! How's the weather where you are today — sunny cruising weather or stay-inside-with-coffee weather?",
    vi: 'Hỏi nhanh thời tiết! Chỗ anh hôm nay trời thế nào — nắng đẹp để lái xe vi vu hay mưa ngồi uống cà phê?',
    hints: [
      { level: 'Cơ bản', text: 'It is pretty warm today, so I prefer staying inside with air conditioning.' },
      { level: 'Tự nhiên', text: "A bit unpredictable lately — sunny in the morning and sudden rain in the afternoon." },
      { level: 'Chuẩn Mỹ', text: "Total iced-coffee weather! Warm outside, so hopping into a cool, quiet EV feels amazing." },
    ],
  },
  {
    id: 'en-ft-17',
    topicTag: '💬 Bắt chuyện tự nhiên (Small Talk)',
    coach: "Imagine you're waiting at an airport lounge and someone next to you says, 'Long flight ahead?' — how do you reply?",
    vi: 'Tưởng tượng anh đang ngồi phòng chờ sân bay và người bên cạnh hỏi "Bay chuyến dài hả anh?" — anh đáp lại thế nào?',
    hints: [
      { level: 'Cơ bản', text: 'Not too long, just a couple of hours for a business meeting.' },
      { level: 'Tự nhiên', text: "Pretty short actually — heading out for a quick client visit. How about you?" },
      { level: 'Chuẩn Mỹ', text: "Thankfully just a quick hop! Always trying to get in and out before the weekend. Where are you headed?" },
    ],
  },
  {
    id: 'en-ft-18',
    topicTag: '💡 Quyết định táo bạo',
    coach: "Career reflection! What's one bold decision you made in your career that really paid off in the long run?",
    vi: 'Nhìn lại sự nghiệp chút nha! Có quyết định táo bạo nào anh từng đưa ra mà về sau mang lại trái ngọt cực lớn không?',
    hints: [
      { level: 'Cơ bản', text: 'Joining the electric vehicle industry early was a very smart move for me.' },
      { level: 'Tự nhiên', text: "Stepping into a leadership role before I felt 100% ready pushed me to grow fast." },
      { level: 'Chuẩn Mỹ', text: "Betting my career on the EV transition — it's intense, fast-paced, and never boring for a second." },
    ],
  },
  {
    id: 'en-ft-19',
    topicTag: '🏨 Nhận phòng khách sạn quốc tế',
    coach: "Roleplay twist! Pretend I'm the front desk at a New York hotel — you just landed tired and want an early check-in. Go!",
    vi: 'Đổi gió nhập vai nhanh! Coi như mình là lễ tân khách sạn ở New York — anh vừa hạ cánh khá mệt và muốn nhận phòng sớm. Nói thử xem!',
    hints: [
      { level: 'Cơ bản', text: 'Hi, I have a reservation under Duc Nguyen. Could I check in early, please?' },
      { level: 'Tự nhiên', text: "Hey there! I just got off a long flight — any chance my room is ready a bit early?" },
      { level: 'Chuẩn Mỹ', text: "Hi! I know I'm a couple hours early, but I'd really appreciate it if you have a quiet room available now." },
    ],
  },
  {
    id: 'en-ft-20',
    topicTag: '🎉 Ăn mừng chiến thắng',
    coach: "Good news moment! Suppose your region just smashed its quarterly EV record — how would you congratulate your team?",
    vi: 'Khoảnh khắc ăn mừng! Giả sử khu vực anh vừa phá kỷ lục doanh số xe điện quý — anh sẽ chúc mừng đội ngũ thế nào?',
    hints: [
      { level: 'Cơ bản', text: 'Great job everyone! Thank you for all your hard work this quarter.' },
      { level: 'Tự nhiên', text: "Huge congrats team! You crushed our target — dinner's on me this Friday!" },
      { level: 'Chuẩn Mỹ', text: "I couldn't be prouder of this crew! Breaking this record took grit, teamwork, and zero excuses — let's celebrate!" },
    ],
  },
  {
    id: 'en-ft-21',
    topicTag: '💰 Đàm phán khéo léo',
    coach: "Negotiation warm-up! A big partner asks for a 10% discount you can't approve. How do you say 'no' while keeping the deal warm?",
    vi: 'Khởi động đàm phán! Một đối tác lớn đòi chiết khấu 10% mà anh không duyệt được. Anh từ chối khéo mà vẫn giữ kèo thế nào?',
    hints: [
      { level: 'Cơ bản', text: 'We cannot offer ten percent off, but we can include free maintenance.' },
      { level: 'Tự nhiên', text: "Ten percent is above our margin, so let's look at a charging package that adds real value." },
      { level: 'Chuẩn Mỹ', text: "I want to make this work for both of us — I can't move on base price, but I can bundle priority fleet support." },
    ],
  },
  {
    id: 'en-ft-22',
    topicTag: '📚 Học tiếng Anh mỗi ngày',
    coach: "Honest feedback time! Looking back over the past few weeks, what English situation feels WAY easier for you now?",
    vi: 'Chia sẻ thật lòng nha! Nhìn lại vài tuần vừa qua, tình huống tiếng Anh nào anh thấy giờ nhẹ tênh hơn hẳn trước đây?',
    hints: [
      { level: 'Cơ bản', text: 'I feel more comfortable introducing myself and talking about my work.' },
      { level: 'Tự nhiên', text: "My pronunciation sounds cleaner, and I don't freeze up as much when replying." },
      { level: 'Chuẩn Mỹ', text: "Honestly, I catch native rhythm much faster now — I'm translating less in my head and just speaking!" },
    ],
  },
  {
    id: 'en-ft-23',
    topicTag: '🚘 Trải nghiệm lái xe',
    coach: "Car guy question! What makes a drive truly enjoyable for you — quiet cabin, great music, or open highway views?",
    vi: 'Câu hỏi cho dân mê xe! Điều gì khiến một chuyến lái xe trở nên cực kỳ đã với anh — khoang lái êm ru, nhạc hay, hay đường cao tốc thoáng đãng?',
    hints: [
      { level: 'Cơ bản', text: 'I love a quiet car with good music and smooth acceleration.' },
      { level: 'Tự nhiên', text: "Definitely a silent electric cabin, great playlist, and zero city traffic!" },
      { level: 'Chuẩn Mỹ', text: "Give me an open coastal road, a whisper-quiet EV cabin, and my favorite playlist — pure therapy." },
    ],
  },
  {
    id: 'en-ft-24',
    topicTag: '🌟 Kế hoạch 6 tháng tới',
    coach: "Big-picture check! Six months from today, what's one thing you'll be super proud to look back on?",
    vi: 'Góc nhìn đường dài! 6 tháng tính từ hôm nay, có một điều gì anh sẽ cực kỳ tự hào khi nhìn lại?',
    hints: [
      { level: 'Cơ bản', text: 'Speaking English fluently in business meetings without feeling nervous.' },
      { level: 'Tự nhiên', text: "Leading our region to top EV growth while speaking English naturally with global partners." },
      { level: 'Chuẩn Mỹ', text: "Walking into any international boardroom, pitching with total confidence, and crushing our annual goals!" },
    ],
  },
];

// 18 Rich Daily Chinese Free-Talk Openers for Vi (changes every day & auto-skips passed topics!)
export const ZH_DAILY_FREETALK_OPENERS = [
  {
    id: 'zh-ft-01',
    topicTag: '☀️ Mở đầu ngày mới',
    hanzi: '早呀！今天心情怎么样？有没有先喝杯咖啡或者奶茶开启元气满满的一天？',
    pinyin: 'Zǎo ya! Jīntiān xīnqíng zěnmeyàng? Yǒu méiyǒu xiān hē bēi kāfēi huòzhě nǎichá kāiqǐ yuánqì mǎnmǎn de yìtiān?',
    vi: 'Chào chị nha! Hôm nay tâm trạng thế nào? Chị đã kịp làm ly cà phê hay trà sữa mở đầu ngày mới tràn đầy năng lượng chưa?',
    hints: [
      { hanzi: '今天心情很好，我已经喝了一杯冰咖啡啦！', pinyin: 'Jīntiān xīnqíng hěn hǎo, wǒ yǐjīng hē le yì bēi bīng kāfēi la!', vi: 'Hôm nay tâm trạng rất vui, mình đã uống một ly cà phê đá rồi!' },
      { hanzi: '虽然有点儿忙，但是喝完奶茶立马精神多了。', pinyin: 'Suīrán yǒudiǎnr máng, dànshì hē wán nǎichá lìmǎ jīngshen duō le.', vi: 'Tuy hơi bận chút nhưng uống xong trà sữa thấy tỉnh táo hẳn.' },
      { hanzi: '今天状态超棒，准备把重要的事情都安排妥当！', pinyin: 'Jīntiān zhuàngtài chāo bàng, zhǔnbèi bǎ zhòngyào de shìqing dōu ānpái tuǒdang!', vi: 'Hôm nay phong độ siêu tốt, chuẩn bị xử lý gọn gàng mọi việc quan trọng!' },
    ],
  },
  {
    id: 'zh-ft-02',
    topicTag: '🍜 Món ngon hôm nay',
    hanzi: '姐妹，今天中午你想吃点儿什么好吃的呀？平时你最偏爱哪种口味的菜？',
    pinyin: 'Jiěmèi, jīntiān zhōngwǔ nǐ xiǎng chī diǎnr shénme hǎochī de ya? Píngshí nǐ zuì piān\'ài nǎ zhǒng kǒuwèi de cài?',
    vi: 'Chị ơi, trưa nay chị muốn ăn món gì ngon nào? Bình thường chị mê hương vị món ăn kiểu nào nhất?',
    hints: [
      { hanzi: '我特别喜欢吃清淡一点儿的越南菜或者中餐。', pinyin: 'Wǒ tèbié xǐhuan chī qīngdàn yìdiǎnr de Yuènán cài huòzhě Zhōngcān.', vi: 'Mình cực thích ăn món Việt thanh đạm hoặc đồ ăn Trung.' },
      { hanzi: '今天好想吃一碗热腾腾的河粉，再来杯冰茶！', pinyin: 'Jīntiān hǎo xiǎng chī yì wǎn rèténgténg de héfěn, zài lái bēi bīngchá!', vi: 'Hôm nay thèm một tô phở nóng hổi, thêm ly trà đá nữa!' },
      { hanzi: '我无辣不欢，周末最爱约朋友去吃火锅！', pinyin: 'Wǒ wú là bù huān, zhōumò zuì ài yuē péngyou qù chī huǒguō!', vi: 'Mình mê ăn cay, cuối tuần thích nhất rủ bạn đi ăn lẩu!' },
    ],
  },
  {
    id: 'zh-ft-03',
    topicTag: '🛍️ Mua sắm thông minh',
    hanzi: '最近有没有在网上买到什么特别实用、让你觉得超值的好东西呀？',
    pinyin: 'Zuìjìn yǒu méiyǒu zài wǎngshàng mǎidào shénme tèbié shíyòng, ràng nǐ juéde chāozhí de hǎo dōngxi ya?',
    vi: 'Gần đây chị có mua online được món gì vừa thực dụng vừa thấy siêu hời không?',
    hints: [
      { hanzi: '我刚买了一件质量很好的衣服，既舒服又百搭！', pinyin: 'Wǒ gāng mǎi le yí jiàn zhìliàng hěn hǎo de yīfu, jì shūfu yòu bǎidā!', vi: 'Mình mới mua một chiếc áo chất lượng rất tốt, vừa thoải mái vừa dễ phối đồ!' },
      { hanzi: '我网购前一定会先看评价，只买对的不买贵的。', pinyin: 'Wǒ wǎnggòu qián yídìng huì xiān kàn píngjià, zhǐ mǎi duì de bù mǎi guì de.', vi: 'Trước khi mua online mình nhất định xem đánh giá trước, chỉ mua đúng chứ không mua đắt.' },
      { hanzi: '前几天抢到打折的护肤品，划算得不得了！', pinyin: 'Qián jǐ tiān qiǎngdào dǎzhé de hùfūpǐn, huásuàn de bùdéliǎo!', vi: 'Mấy hôm trước săn được mỹ phẩm giảm giá, hời không tưởng luôn!' },
    ],
  },
  {
    id: 'zh-ft-04',
    topicTag: '✈️ Du lịch mơ ước',
    hanzi: '如果下个月有一周长假，你最想飞去中国哪座城市或者哪个地方放松一下呀？',
    pinyin: 'Rúguǒ xià gè yuè yǒu yì zhōu chángjià, nǐ zuì xiǎng fēi qù Zhōngguó nǎ zuò chéngshì huòzhě nǎge dìfang fàngsōng yíxià ya?',
    vi: 'Nếu tháng sau có một tuần nghỉ dài, chị muốn bay tới thành phố nào của Trung Quốc hay đi đâu thư giãn nhất?',
    hints: [
      { hanzi: '我一直很想去上海和杭州，顺便品尝当地美食！', pinyin: 'Wǒ yìzhí hěn xiǎng qù Shànghǎi hé Hángzhōu, shùnbiàn pǐncháng dāngdì měishí!', vi: 'Mình luôn muốn đi Thượng Hải và Hàng Châu, tiện thưởng thức ẩm thực địa phương!' },
      { hanzi: '我想去云南丽江，那边风景如画，空气也特别好。', pinyin: 'Wǒ xiǎng qù Yúnnán Lìjiāng, nàbiān fēngjǐng rúhuà, kōngqì yě tèbié hǎo.', vi: 'Mình muốn đi Lệ Giang Vân Nam, phong cảnh như tranh mà không khí lại siêu trong lành.' },
      { hanzi: '我想和家人一起去海边度假，彻底放松几天！', pinyin: 'Wǒ xiǎng hé jiārén yìqǐ qù hǎibiān dùjià, chèdǐ fàngsōng jǐ tiān!', vi: 'Mình muốn đi nghỉ dưỡng ở biển cùng gia đình, xả hơi trọn vẹn vài ngày!' },
    ],
  },
  {
    id: 'zh-ft-05',
    topicTag: '💼 Công việc & Mục tiêu',
    hanzi: '这周工作节奏快吗？有没有遇到什么让你特别有成就感的小瞬间？',
    pinyin: 'Zhè zhōu gōngzuò jiézòu kuài ma? Yǒu méiyǒu yùdào shénme ràng nǐ tèbié yǒu chéngjiùgǎn de xiǎo shùnjiān?',
    vi: 'Tuần này nhịp công việc có nhanh không chị? Có khoảnh khắc nhỏ nào khiến chị thấy cực kỳ tự hào và mãn nguyện không?',
    hints: [
      { hanzi: '这周虽然事情多，但提前完成了任务特别开心！', pinyin: 'Zhè zhōu suīrán shìqing duō, dàn tíqián wánchéng le rènwu tèbié kāixīn!', vi: 'Tuần này tuy nhiều việc nhưng hoàn thành sớm nhiệm vụ nên vui lắm!' },
      { hanzi: '我每天都按重要顺序安排工作，效率高了不少。', pinyin: 'Wǒ měitiān dōu àn zhòngyào shùnxù ānpái gōngzuò, xiàolǜ gāo le bùshǎo.', vi: 'Mỗi ngày mình đều sắp xếp việc theo thứ tự ưu tiên nên hiệu suất tăng hẳn.' },
      { hanzi: '只要保持好心态，再难的项目也能一步步搞定！', pinyin: 'Zhǐyào bǎochí hǎo xīntài, zài nán de xiàngmù yě néng yíbùbù gǎodìng!', vi: 'Chỉ cần giữ tâm thế vững thì dự án khó mấy cũng giải quyết từng bước được!' },
    ],
  },
  {
    id: 'zh-ft-06',
    topicTag: '🏡 Cuối tuần thảnh thơi',
    hanzi: '一想到周末就开心！你最理想的周末安排是宅家充电，还是出门逛逛呀？',
    pinyin: 'Yì xiǎngdào zhōumò jiù kāixīn! Nǐ zuì lǐxiǎng de zhōumò ānpái shì zháijiā chōngdiàn, háishi chūmén guàngguang ya?',
    vi: 'Cứ nghĩ tới cuối tuần là thấy vui! Cuối tuần lý tưởng nhất của chị là ở nhà nạp năng lượng hay ra ngoài dạo chơi?',
    hints: [
      { hanzi: '我喜欢周六跟家人吃顿大餐，周日在家安静看书。', pinyin: 'Wǒ xǐhuan zhōuliù gēn jiārén chī dùn dàcān, zhōurì zàijiā ānjìng kànshū.', vi: 'Mình thích thứ Bảy ăn bữa lớn cùng gia đình, Chủ Nhật ở nhà đọc sách yên tĩnh.' },
      { hanzi: '天气好的话，我更想约朋友去咖啡馆拍拍照聊聊天！', pinyin: 'Tiānqì hǎo de huà, wǒ gèng xiǎng yuē péngyou qù kāfēiguǎn pāipai zhào liáoliao tiān!', vi: 'Trời đẹp thì mình muốn rủ bạn đi quán cà phê chụp ảnh tán gẫu hơn!' },
      { hanzi: '睡到自然醒，再慢慢吃个早午餐简直太幸福啦！', pinyin: 'Shuì dào zìránxǐng, zài mànmàn chī ge zǎowǔcān jiǎnzhí tài xìngfú la!', vi: 'Ngủ tới khi tự tỉnh rồi thong thả ăn brunch đúng là hạnh phúc hết nấc!' },
    ],
  },
  {
    id: 'zh-ft-07',
    topicTag: '🧋 Đam mê trà sữa',
    hanzi: '突然好想喝奶茶呀！如果现在请你喝一杯，你会点什么口味、几分糖？',
    pinyin: 'Tūrán hǎo xiǎng hē nǎichá ya! Rúguǒ xiànzài qǐng nǐ hē yì bēi, nǐ huì diǎn shénme kǒuwèi, jǐ fēn táng?',
    vi: 'Tự nhiên thèm trà sữa quá chị ơi! Nếu giờ mời chị một ly, chị sẽ gọi vị gì và mấy phần đường?',
    hints: [
      { hanzi: '我要一杯乌龙奶茶，三分糖去冰，谢谢啦！', pinyin: 'Wǒ yào yì bēi wūlóng nǎichá, sānfēn táng qù bīng, xièxie la!', vi: 'Cho mình một ly trà sữa ô long, 30% đường không đá nha, cảm ơn!' },
      { hanzi: '我偏爱水果茶，喝起来清爽又不腻！', pinyin: 'Wǒ piān\'ài shuǐguǒchá, hē qǐlái qīngshuǎng yòu bú nì!', vi: 'Mình thích trà trái cây hơn, uống vừa mát vừa không bị ngán!' },
      { hanzi: '点杯少糖珍珠奶茶解解馋，偶尔奖励下自己嘛！', pinyin: 'Diǎn bēi shǎo táng zhēnzhū nǎichá jiějie chán, ǒu\'ěr jiǎnglì xià zìjǐ ma!', vi: 'Gọi ly trà sữa trân châu ít đường cho đỡ thèm, lâu lâu tự thưởng chút mà!' },
    ],
  },
  {
    id: 'zh-ft-08',
    topicTag: '🎬 Phim ảnh & Nhạc Hoa',
    hanzi: '最近有没有追什么好看的华语剧、电影，或者单曲循环的中文歌呀？',
    pinyin: 'Zuìjìn yǒu méiyǒu zhuī shénme hǎokàn de Huáyǔ jù, diànyǐng, huòzhě dānqǔ xúnhuán de Zhōngwén gē ya?',
    vi: 'Gần đây chị có cày bộ phim Hoa ngữ nào hay, hay nghe lặp đi lặp lại bài nhạc Trung nào không?',
    hints: [
      { hanzi: '我最近在看现代都市剧，顺便练练听力特别有效！', pinyin: 'Wǒ zuìjìn zài kàn xiàndài dūshì jù, shùnbiàn liànlian tīnglì tèbié yǒuxiào!', vi: 'Gần đây mình xem phim đô thị hiện đại, tiện luyện nghe cực hiệu quả!' },
      { hanzi: '我超爱听周杰伦的歌，旋律好听又能学不少歌词。', pinyin: 'Wǒ chāo ài tīng Zhōu Jiélún de gē, xuánlǜ hǎotīng yòu néng xué bùshǎo gēcí.', vi: 'Mình cực mê nhạc Châu Kiệt Luân, giai điệu hay lại học được nhiều lời!' },
      { hanzi: '平时晚上看一集轻松的喜剧，压力一下子就没啦！', pinyin: 'Píngshí wǎnshang kàn yì jí qīngsōng de xǐjù, yālì yíxiàzi jiù méi la!', vi: 'Tối xem một tập phim hài nhẹ nhàng là áp lực bay biến ngay!' },
    ],
  },
  {
    id: 'zh-ft-09',
    topicTag: '🧘 Sức khỏe & Dưỡng sinh',
    hanzi: '平时工作再忙也要照顾好身体哦！你最近有没有坚持什么运动或者养生小习惯？',
    pinyin: 'Píngshí gōngzuò zài máng yě yào zhàogù hǎo shēntǐ o! Nǐ zuìjìn yǒu méiyǒu jiānchí shénme yùndòng huòzhě yǎngshēng xiǎo xíguàn?',
    vi: 'Bình thường bận mấy cũng nhớ chăm sóc sức khỏe nha chị! Gần đây chị có duy trì thói quen tập thể dục hay dưỡng sinh nào không?',
    hints: [
      { hanzi: '我每天坚持多喝温水，尽量十一点前睡觉。', pinyin: 'Wǒ měitiān jiānchí duō hē wēnshuǐ, jǐnliàng shíyī diǎn qián shuìjiào.', vi: 'Mỗi ngày mình đều cố uống nhiều nước ấm và ngủ trước 11 giờ.' },
      { hanzi: '每周练三次瑜伽，感觉整个人都更有活力了！', pinyin: 'Měi zhōu liàn sāncì yújiā, gǎnjué zhěnggè rén dōu gèng yǒu huólì le!', vi: 'Mỗi tuần tập yoga 3 buổi thấy cả người tràn đầy sức sống hẳn!' },
      { hanzi: '晚饭后散散步既助消化，又能让心情变轻松。', pinyin: 'Wǎnfàn hòu sànsan bù jì zhù xiāohuà, yòu néng ràng xīnqíng biàn qīngsōng.', vi: 'Sau bữa tối đi dạo vừa dễ tiêu vừa giúp tinh thần thoải mái.' },
    ],
  },
  {
    id: 'zh-ft-10',
    topicTag: '🗣️ Bí quyết nói tiếng Trung',
    hanzi: '悄悄问一下，你觉得学中文到目前为止，哪一部分让你进步最快、最有成就感？',
    pinyin: 'Qiāoqiāo wèn yíxià, nǐ juéde xué Zhōngwén dào mùqián wéizhǐ, nǎ yí bùfen ràng nǐ jìnbù zuì kuài, zuì yǒu chéngjiùgǎn?',
    vi: 'Hỏi nhỏ chút nha, học tiếng Trung tới giờ chị thấy phần nào giúp chị tiến bộ nhanh nhất và thấy tự hào nhất?',
    hints: [
      { hanzi: '我觉得每天开口跟AI对话，口语反应快了好多！', pinyin: 'Wǒ juéde měitiān kāikǒu gēn AI duìhuà, kǒuyǔ fǎnyìng kuài le hǎoduō!', vi: 'Mình thấy mỗi ngày mở miệng trò chuyện với AI giúp phản xạ nói nhanh hơn hẳn!' },
      { hanzi: '现在看中文字幕已经能听懂大部分意思了，超开心！', pinyin: 'Xiànzài kàn Zhōngwén zìmù yǐjīng néng tīngdǒng dàbùfen yìsi le, chāo kāixīn!', vi: 'Giờ xem phụ đề tiếng Trung đã nghe hiểu phần lớn ý rồi, siêu vui!' },
      { hanzi: '掌握了常用句型以后，自己造句越来越顺口啦！', pinyin: 'Zhǎngwò le chángyòng jùxíng yǐhòu, zìjǐ zàojù yuèláiyuè shùnkǒu la!', vi: 'Nắm chắc các mẫu câu thông dụng xong tự đặt câu ngày càng trôi chảy!' },
    ],
  },
  {
    id: 'zh-ft-11',
    topicTag: '🌦️ Thời tiết & Trang phục',
    hanzi: '今天你那边天气怎么样呀？出门穿什么衣服最舒服？',
    pinyin: 'Jīntiān nǐ nàbiān tiānqì zěnmeyàng ya? Chūmén chuān shénme yīfu zuì shūfu?',
    vi: 'Hôm nay chỗ chị thời tiết thế nào? Ra ngoài mặc đồ kiểu gì là dễ chịu nhất?',
    hints: [
      { hanzi: '今天有点儿热，穿轻薄透气的衣服最合适。', pinyin: 'Jīntiān yǒudiǎnr rè, chuān qīngbó tòuqì de yīfu zuì héshì.', vi: 'Hôm nay hơi nóng, mặc đồ mỏng nhẹ thoáng mát là hợp nhất.' },
      { hanzi: '下午可能会下阵雨，出门记得带把伞以防万一！', pinyin: 'Xiàwǔ kěnéng huì xià zhènyǔ, chūmén jìde dài bǎ sǎn yǐfáng wànyī!', vi: 'Chiều có thể mưa rào, ra ngoài nhớ mang ô đề phòng nhé!' },
      { hanzi: '天气凉爽宜人，穿件薄外套刚刚好！', pinyin: 'Tiānqì liángshuǎng yírén, chuān jiàn báo wàitào gānggāng hǎo!', vi: 'Thời tiết mát mẻ dễ chịu, khoác thêm áo mỏng là vừa đẹp!' },
    ],
  },
  {
    id: 'zh-ft-12',
    topicTag: '🎁 Quà tặng & Bất ngờ',
    hanzi: '如果给好朋友或者家人挑一份贴心的小礼物，你一般会选什么呀？',
    pinyin: 'Rúguǒ gěi hǎo péngyou huòzhě jiārén tiāo yí fèn tiēxīn de xiǎo lǐwù, nǐ yìbān huì xuǎn shénme ya?',
    vi: 'Nếu chọn một món quà nhỏ tinh tế tặng bạn thân hay người nhà, chị thường chọn gì?',
    hints: [
      { hanzi: '我会选既实用又有纪念意义的礼物，比如香薰或茶具。', pinyin: 'Wǒ huì xuǎn jì shíyòng yòu yǒu jìniàn yìyì de lǐwù, bǐrú xiāngxūn huò chájù.', vi: 'Mình sẽ chọn quà vừa thiết thực vừa ý nghĩa, ví dụ nến thơm hoặc bộ trà.' },
      { hanzi: '我觉得最重要的是心意，亲手写张卡片特别温暖！', pinyin: 'Wǒ juéde zuì zhòngyào de shì xīnyì, qīnshǒu xiě zhāng kǎpiàn tèbié wēnnuǎn!', vi: 'Mình thấy quan trọng nhất là tấm lòng, tự tay viết tấm thiệp rất ấm áp!' },
      { hanzi: '我会提前观察对方平时喜欢什么，这样送礼绝不会出错！', pinyin: 'Wǒ huì tíqián guānchá duìfāng píngshí xǐhuan shénme, zhèyàng sònglǐ jué búhuì chūcuò!', vi: 'Mình hay để ý trước xem đối phương thích gì, tặng kiểu đó không bao giờ sai!' },
    ],
  },
  {
    id: 'zh-ft-13',
    topicTag: '📱 Công nghệ & Đời sống',
    hanzi: '现在手机App太方便了！你每天用得最多、离都离不开的App是哪个呀？',
    pinyin: 'Xiànzài shǒujī App tài fāngbiàn le! Nǐ měitiān yòng de zuì duō, lí dōu líbukāi de App shì nǎge ya?',
    vi: 'Giờ ứng dụng điện thoại tiện quá trời! Ứng dụng nào mỗi ngày chị dùng nhiều nhất, không thể thiếu được?',
    hints: [
      { hanzi: '除了聊天软件，我每天都会打开这个App练习中文！', pinyin: 'Chúle liáotiān ruǎnjiàn, wǒ měitiān dōu huì dǎkāi zhège App liànxí Zhōngwén!', vi: 'Ngoài app nhắn tin thì ngày nào mình cũng mở app này luyện tiếng Trung!' },
      { hanzi: '我经常用手机听播客、查资料，碎片时间也能学习。', pinyin: 'Wǒ jīngcháng yòng shǒujī tīng bōkè, chá zīliào, suìpiàn shíjiān yě néng xuéxí.', vi: 'Mình hay dùng điện thoại nghe podcast, tra tài liệu, tận dụng thời gian rảnh học luôn.' },
      { hanzi: '外卖和打车软件真的帮我省了好多宝贵的时间！', pinyin: 'Wàimài hé dǎchē ruǎnjiàn zhēnde bāng wǒ shěng le hǎoduō bǎoguì de shíjiān!', vi: 'App đặt đồ ăn với gọi xe thực sự giúp mình tiết kiệm bao nhiêu thời gian quý giá!' },
    ],
  },
  {
    id: 'zh-ft-14',
    topicTag: '🤝 Kết bạn & Giao tiếp',
    hanzi: '你在聚会上刚认识一位很有趣的新朋友，一般会用什么话题打破尴尬呀？',
    pinyin: 'Nǐ zài jùhuì shàng gāng rènshi yí wèi hěn yǒuqù de xīn péngyou, yìbān huì yòng shénme huàtí dǎpò gāngà ya?',
    vi: 'Ở buổi tiệc mới quen một người bạn mới rất thú vị, chị thường dùng chủ đề gì để phá băng tự nhiên?',
    hints: [
      { hanzi: '我会先夸一下对方的穿搭，再聊聊美食或旅行！', pinyin: 'Wǒ huì xiān kuā yíxià duìfāng de chuāndā, zài liáoliao měishí huò lǚxíng!', vi: 'Mình sẽ khen phong cách ăn mặc trước, rồi tám chuyện ẩm thực hoặc du lịch!' },
      { hanzi: '从共同兴趣聊起最容易拉近彼此的距离啦。', pinyin: 'Cóng gòngtóng xìngqù liáoqǐ zuì róngyì lājìn bǐcǐ de jùlí la.', vi: 'Bắt đầu từ sở thích chung là dễ kéo gần khoảng cách nhất!' },
      { hanzi: '微笑打个招呼，真诚地倾听对方说话，气氛马上就好起来！', pinyin: 'Wēixiào dǎ ge zhāohu, zhēnchéng de qīngtīng duìfāng shuōhuà, qìfēn mǎshàng jiù hǎo qǐlái!', vi: 'Cười chào một tiếng rồi lắng nghe chân thành là không khí ấm lên ngay!' },
    ],
  },
  {
    id: 'zh-ft-15',
    topicTag: '🍳 Nấu ăn tại nhà',
    hanzi: '你平时喜欢自己下厨吗？有没有一道拿手菜是家人每次吃了都赞不绝口的？',
    pinyin: 'Nǐ píngshí xǐhuan zìjǐ xiàchú ma? Yǒu méiyǒu yí dào náshǒucài shì jiārén měicì chī le dōu zànbùjuékǒu de?',
    vi: 'Bình thường chị có thích tự vào bếp không? Có món tủ nào mà cả nhà ăn lần nào cũng khen nức nở không?',
    hints: [
      { hanzi: '我周末偶尔会下厨，做一顿家常菜感觉特别温馨！', pinyin: 'Wǒ zhōumò ǒu\'ěr huì xiàchú, zuò yí dùn jiāchángcài gǎnjué tèbié wēnxīn!', vi: 'Cuối tuần thỉnh thoảng mình nấu một bữa cơm nhà, thấy ấm cúng lắm!' },
      { hanzi: '我最拿手的是红烧肉和番茄炒蛋，大家都说超下饭！', pinyin: 'Wǒ zuì náshǒu de shì hóngshāoròu hé fānqié chǎodàn, dàjiā dōu shuō chāo xiàfàn!', vi: 'Món tủ của mình là thịt kho tàu với trứng xào cà chua, ai cũng khen tốn cơm!' },
      { hanzi: '平时太忙很少做饭，不过我很爱研究简单又健康的食谱！', pinyin: 'Píngshí tài máng hěnshǎo zuòfàn, búguò wǒ hěn ài yánjiū jiǎndān yòu jiànkāng de shípǔ!', vi: 'Ngày thường bận ít nấu nhưng mình rất thích tìm công thức đơn giản mà lành mạnh!' },
    ],
  },
  {
    id: 'zh-ft-16',
    topicTag: '🌿 Xả stress cực nhanh',
    hanzi: '如果有一天觉得压力山大、有点儿烦躁，你最常用的解压妙招是什么呀？',
    pinyin: 'Rúguǒ yǒu yìtiān juéde yālì shāndà, yǒudiǎnr fánzào, nǐ zuì chángyòng de jiěyā miàozhāo shì shénme ya?',
    vi: 'Nếu một ngày thấy áp lực ngập đầu, hơi bực bội, bí kíp xả stress chị hay dùng nhất là gì?',
    hints: [
      { hanzi: '我会听点轻音乐，喝杯热茶，让自己慢慢静下来。', pinyin: 'Wǒ huì tīng diǎn qīng yīnyuè, hē bēi rèchá, ràng zìjǐ mànmàn jìng xiàlái.', vi: 'Mình nghe chút nhạc nhẹ, uống tách trà nóng để bản thân lắng lại từ từ.' },
      { hanzi: '去户外呼吸新鲜空气或者跟另一半聊聊，立马舒服多了！', pinyin: 'Qù hùwài hūxī xīnxiān kōngqì huòzhě gēn lìng yíbàn liáoliao, lìmǎ shūfu duō le!', vi: 'Ra ngoài hít thở không khí trong lành hoặc tâm sự với chồng là nhẹ lòng ngay!' },
      { hanzi: '好好睡一觉什么烦恼都忘光，明天又是全新的一天！', pinyin: 'Hǎohāo shuì yí jiào shénme fánnǎo dōu wàngguāng, míngtiān yòu shì quánxīn de yìtiān!', vi: 'Ngủ một giấc thật ngon là quên hết muộn phiền, mai lại là ngày mới!' },
    ],
  },
  {
    id: 'zh-ft-17',
    topicTag: '📚 Thói quen tốt',
    hanzi: '今年你最想养成的一个好习惯是什么？现在坚持得怎么样啦？',
    pinyin: 'Jīnnián nǐ zuì xiǎng yǎngchéng de yí gè hǎo xíguàn shì shénme? Xiànzài jiānchí de zěnmeyàng la?',
    vi: 'Năm nay thói quen tốt nào chị muốn rèn luyện nhất? Giờ duy trì được tới đâu rồi?',
    hints: [
      { hanzi: '我想坚持每天学十五分钟中文，已经越来越顺手啦！', pinyin: 'Wǒ xiǎng jiānchí měitiān xué shíwǔ fēnzhōng Zhōngwén, yǐjīng yuèláiyuè shùnshǒu la!', vi: 'Mình muốn duy trì học 15 phút tiếng Trung mỗi ngày, giờ ngày càng quen tay rồi!' },
      { hanzi: '早睡早起加规律运动，虽然偶尔会偷懒但一直在努力！', pinyin: 'Zǎoshuì zǎoqǐ jiā guīlǜ yùndòng, suīrán ǒu\'ěr huì tōulǎn dàn yìzhí zài nǔlì!', vi: 'Ngủ sớm dậy sớm kèm tập đều, tuy thỉnh thoảng hơi lười nhưng vẫn đang cố!' },
      { hanzi: '每天抽空读几页书，长期积累下来收获真的很大。', pinyin: 'Měitiān chōukòng dú jǐ yè shū, chángqī jīlěi xiàlái shōuhuò zhēnde hěn dà.', vi: 'Mỗi ngày tranh thủ đọc vài trang sách, tích tiểu thành đại thu hoạch lớn lắm.' },
    ],
  },
  {
    id: 'zh-ft-18',
    topicTag: '🌟 Ước mơ nửa năm tới',
    hanzi: '半年后的你，最希望自己在中文口语或者生活上实现哪个小目标呀？',
    pinyin: 'Bànnián hòu de nǐ, zuì xīwàng zìjǐ zài Zhōngwén kǒuyǔ huòzhě shēnghuó shàng shíxiàn nǎge xiǎo mùbiāo ya?',
    vi: 'Nửa năm nữa chị mong bản thân sẽ chạm tới mục tiêu nhỏ nào nhất trong giao tiếp tiếng Trung hoặc cuộc sống?',
    hints: [
      { hanzi: '我希望去中国旅游时能全程自信地用中文交流！', pinyin: 'Wǒ xīwàng qù Zhōngguó lǚyóu shí néng quánchéng zìxìn de yòng Zhōngwén jiāoliú!', vi: 'Mình hy vọng khi đi du lịch Trung Quốc có thể tự tin giao tiếp tiếng Trung suốt chuyến!' },
      { hanzi: '希望能顺利突破更高级别，说话像本地人一样自然！', pinyin: 'Xīwàng néng shùnlì tūpò gèng gāo jíbié, shuōhuà xiàng běndìrén yíyàng zìrán!', vi: 'Mong vượt qua cấp độ cao hơn, nói chuyện tự nhiên như người bản xứ!' },
      { hanzi: '工作顺心、家人健康，还能每天享受学习的快乐！', pinyin: 'Gōngzuò shùnxīn, jiārén jiànkāng, hái néng měitiān xiǎngshòu xuéxí de kuàilè!', vi: 'Công việc thuận lợi, gia đình mạnh khỏe và mỗi ngày đều thấy vui khi học!' },
    ],
  },
];

function getOpenerBank(lang) {
  return lang === 'zh' ? ZH_DAILY_FREETALK_OPENERS : EN_DAILY_FREETALK_OPENERS;
}

function defaultEvolutionState(nowMs = Date.now()) {
  return {
    dateKey: getVnDateKey(nowMs),
    passedOpenerIds: [],
    passedPromptTexts: [],
    cycleCount: 0,
    todayPassedCount: 0,
  };
}

function loadEvolutionState(lang = 'en', nowMs = Date.now()) {
  const key = STORAGE_KEYS[lang] || STORAGE_KEYS.en;
  const todayKey = getVnDateKey(nowMs);
  let st = defaultEvolutionState(nowMs);
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        st = {
          dateKey: typeof parsed.dateKey === 'string' ? parsed.dateKey : todayKey,
          passedOpenerIds: Array.isArray(parsed.passedOpenerIds) ? parsed.passedOpenerIds : [],
          passedPromptTexts: Array.isArray(parsed.passedPromptTexts) ? parsed.passedPromptTexts : [],
          cycleCount: Math.max(0, Number(parsed.cycleCount) || 0),
          todayPassedCount: Math.max(0, Number(parsed.todayPassedCount) || 0),
        };
      }
    }
  } catch {
    st = defaultEvolutionState(nowMs);
  }
  if (st.dateKey !== todayKey) {
    st.dateKey = todayKey;
    st.todayPassedCount = 0;
    saveEvolutionState(lang, st);
  }
  return st;
}

function saveEvolutionState(lang, st) {
  const key = STORAGE_KEYS[lang] || STORAGE_KEYS.en;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(st));
    }
  } catch {}
  return st;
}

export function getPassedChatPromptTexts(lang = 'en', nowMs = Date.now()) {
  const st = loadEvolutionState(lang, nowMs);
  return st.passedPromptTexts || [];
}

export function markChatPromptPassed(lang = 'en', { openerId = null, coachText = '' } = {}, nowMs = Date.now()) {
  const st = loadEvolutionState(lang, nowMs);
  let newlyPassedOpener = false;
  if (openerId && !st.passedOpenerIds.includes(openerId)) {
    st.passedOpenerIds.push(openerId);
    newlyPassedOpener = true;
  }
  const cleanText = String(coachText || '').trim();
  let newlyPassedPrompt = false;
  if (cleanText && !st.passedPromptTexts.includes(cleanText)) {
    st.passedPromptTexts.push(cleanText);
    if (st.passedPromptTexts.length > 260) {
      st.passedPromptTexts = st.passedPromptTexts.slice(-260);
    }
    newlyPassedPrompt = true;
  }
  if (newlyPassedOpener || newlyPassedPrompt) {
    st.todayPassedCount = (st.todayPassedCount || 0) + 1;
  }
  saveEvolutionState(lang, st);
  return { state: st, newlyPassedOpener, newlyPassedPrompt };
}

/**
 * Picks a fresh Free-Talk opener for today (Vietnam UTC+7 date seed) while
 * automatically skipping every opener the user has ALREADY PASSED.
 */
export function pickDailyFreshOpener(lang = 'en', { excludeIds = [], nowMs = Date.now() } = {}) {
  const bank = getOpenerBank(lang);
  const st = loadEvolutionState(lang, nowMs);
  const excludeSet = new Set(excludeIds || []);
  let passedSet = new Set(st.passedOpenerIds || []);

  // If the user has passed ALL openers in the bank, start a fresh mastery cycle!
  let cycled = false;
  if (passedSet.size >= bank.length) {
    st.passedOpenerIds = [];
    st.cycleCount = (st.cycleCount || 0) + 1;
    saveEvolutionState(lang, st);
    passedSet = new Set();
    cycled = true;
  }

  let unpassed = bank.filter((item) => !passedSet.has(item.id) && !excludeSet.has(item.id));
  if (!unpassed.length) {
    unpassed = bank.filter((item) => !passedSet.has(item.id));
  }
  if (!unpassed.length) {
    unpassed = bank.filter((item) => !excludeSet.has(item.id));
  }
  if (!unpassed.length) {
    unpassed = bank;
  }

  // Daily deterministic offset so each new day rotates cleanly to a fresh topic
  const offset = dateHash(`${lang}:${st.dateKey}:${st.cycleCount}`) % unpassed.length;
  const chosen = unpassed[offset];
  return {
    opener: chosen,
    passedCount: passedSet.size,
    totalCount: bank.length,
    todayPassedCount: st.todayPassedCount || 0,
    cycleCount: st.cycleCount || 0,
    cycled,
    dateKey: st.dateKey,
  };
}

export function getChatEvolutionSummary(lang = 'en', nowMs = Date.now()) {
  const bank = getOpenerBank(lang);
  const st = loadEvolutionState(lang, nowMs);
  return {
    passedCount: Math.min(bank.length, (st.passedOpenerIds || []).length),
    totalCount: bank.length,
    todayPassedCount: st.todayPassedCount || 0,
    cycleCount: st.cycleCount || 0,
    dateKey: st.dateKey,
  };
}

/**
 * Finds the next structured roleplay scenario the user has NOT passed yet.
 */
export function pickNextUnpassedScenario(scenarios = [], passedIds = [], currentId = null) {
  const passed = new Set(passedIds || []);
  const roleplays = (scenarios || []).filter((s) => s && s.mode !== 'freetalk' && !s.isFreeTalk);
  if (!roleplays.length) return null;
  const fresh = roleplays.filter((s) => !passed.has(s.id) && s.id !== currentId);
  if (fresh.length) return fresh[0];
  const anyOther = roleplays.filter((s) => s.id !== currentId);
  return anyOther[0] || roleplays[0];
}
