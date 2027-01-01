// USpeak Daily — ELSA-Style Feature Suite Data & Pure Analytics/Scoring Engines
// Covers: Chapter Roadmap, Spoken Grammar Tutor, Short Video Clips, Shadowing,
// Speech Analyzer (5-axis), Speaking Dictionary, Meeting Recorder, Study Sets,
// Explore Courses, Achievements, Leaderboard, and CEFR/IELTS/GSE Journey Calculator.
import {
  SHORT_VIDEO_CLIPS_EXTRA,
  GRAMMAR_TUTOR_LESSONS_EXTRA,
  STUDY_SETS_EXTRA,
} from './elsa-suite-expansion.js';

// ==================== 1. DAILY MISSIONS ====================
export const DAILY_MISSIONS = [
  {
    id: 'phoneme',
    icon: '📖',
    title: 'Luyện tập các âm /tʃ/ /dʒ/ /ʃ/ /ʒ/',
    subtitle: 'Hoàn thành 1 câu luyện phát âm chuẩn Mỹ',
    rewardGems: 5,
    rewardXp: 30,
    action: 'open-mission-phoneme',
  },
  {
    id: 'roleplay',
    icon: '🎭',
    title: 'Hoàn thành một Roleplay',
    subtitle: 'Trò chuyện thực chiến 1–1 cùng Coach Emma',
    rewardGems: 8,
    rewardXp: 45,
    action: 'open-mission-roleplay',
  },
  {
    id: 'grammar',
    icon: '📐',
    title: 'Luyện ngữ pháp nói',
    subtitle: 'Sửa 1 lỗi ngữ pháp phổ biến bằng giọng nói',
    rewardGems: 5,
    rewardXp: 30,
    action: 'open-mission-grammar',
  },
];

// ==================== 2. AI TOOLS SUITE (6 ELSA TOOLS) ====================
export const AI_TOOLS_SUITE = [
  {
    id: 'numbers-lab',
    title: 'Luyện Đọc Số & Số Liệu',
    desc: 'Bí kíp cắt cụm 3 số (1K→1B), bẫy 13/30, % thập phân, giá USD & máy giải mã số bất kỳ.',
    badge: 'MỚI',
    accent: 'amber',
    icon: '🔢',
  },
  {
    id: 'speech-analyzer',
    title: 'Phân tích giọng nói',
    desc: 'Ghi âm tự do và chấm điểm 5 trục Phát âm, Lưu loát, Ngữ điệu, Ngữ pháp, Từ vựng.',
    badge: 'PRO',
    accent: 'violet',
    icon: '🎙',
  },
  {
    id: 'voice-coach',
    title: 'Điều chỉnh giọng nói',
    desc: 'Học cách phát âm tiếng Anh chuẩn Mỹ rõ ràng từng âm vị /θ/ /tʃ/ /r/.',
    badge: '',
    accent: 'cyan',
    icon: '🗣',
  },
  {
    id: 'dictionary',
    title: 'Từ điển luyện nói',
    desc: 'Tìm bất kỳ từ hoặc cụm từ tiếng Anh nào để nghe chuẩn Mỹ & chấm phát âm ngay.',
    badge: '',
    accent: 'blue',
    icon: '📚',
  },
  {
    id: 'short-videos',
    title: 'Video ngắn',
    desc: 'Xem tình huống ngắn đời thực và nói lại cụm từ đắt giá như người bản xứ.',
    badge: 'BETA',
    accent: 'indigo',
    icon: '🎬',
  },
  {
    id: 'shadowing',
    title: 'Nói đuổi (Shadowing)',
    desc: 'Nói đuổi theo giọng Mỹ ở tốc độ 0.85x – 1.15x để luyện nhịp điệu & nhận phản hồi ngay.',
    badge: '',
    accent: 'teal',
    icon: '⚡',
  },
  {
    id: 'meeting-recorder',
    title: 'Ghi âm cuộc họp',
    desc: 'Ghi âm cuộc họp trực tiếp, chép lời tự động và nhận báo cáo nâng cấp tiếng Anh Giám đốc.',
    badge: 'PRO',
    accent: 'amber',
    icon: '🎧',
  },
];

// ==================== 3. STRUCTURED CHAPTER ROADMAP (TAB HỌC) ====================
export const CHAPTER_ROADMAP = [
  {
    id: 'ch-1',
    num: 1,
    cefr: 'B1 → B2',
    title: 'Nền tảng Giao tiếp & Phát âm Chuẩn Mỹ',
    subtitle: 'Sửa âm cuối, trọng âm từ và phản xạ mở lời tự tin',
    lessons: [
      { id: 'ch1-l1', type: 'Từ vựng', typeKey: 'vocab', icon: '📘', title: 'Từ vựng EV & Quản lý Cốt lõi', desc: '10 thuật ngữ Giám đốc dùng mỗi ngày', route: { tab: 'vocab' } },
      { id: 'ch1-l2', type: 'Phát âm', typeKey: 'pronunciation', icon: '🔊', title: 'Cụm âm /tʃ/ /dʒ/ /ʃ/ /ʒ/', desc: 'Phân biệt rõ charge, range, showroom, vision', route: { tab: 'pronunciation', drillIdx: 2 } },
      { id: 'ch1-l3', type: 'Ngữ pháp', typeKey: 'grammar', icon: '📐', title: 'Tránh lỗi mất đuôi -s & thì quá khứ', desc: 'Nói chuẩn ngay câu báo cáo công việc', route: { tool: 'grammar-tutor', idx: 0 } },
      { id: 'ch1-l4', type: 'Hội thoại', typeKey: 'roleplay', icon: '💬', title: 'Chào hỏi & Bắt chuyện tự nhiên', desc: 'Nhập vai 1–1 cùng Coach Emma', route: { tab: 'conversation', mode: 'classroom', classIdx: 0 } },
      { id: 'ch1-l5', type: 'Nói đuổi', typeKey: 'shadowing', icon: '⚡', title: 'Shadowing nhịp điệu câu Mỹ', desc: 'Nói đuổi mượt mà không bị ngắt hơi', route: { tool: 'shadowing', idx: 0 } },
      { id: 'ch1-l6', type: 'Video ngắn', typeKey: 'video', icon: '🎬', title: 'Cụm từ vàng khi tiếp khách VIP', desc: 'Nghe clip ngắn & lặp lại chuẩn ngữ điệu', route: { tool: 'short-videos', idx: 0 } },
    ],
  },
  {
    id: 'ch-2',
    num: 2,
    cefr: 'B2',
    title: 'Điều hành Showroom, Doanh số & Xe điện',
    subtitle: 'Họp giao ban, giải thích pin LFP, trạm sạc và chốt đơn',
    lessons: [
      { id: 'ch2-l1', type: 'Phát âm', typeKey: 'pronunciation', icon: '🔊', title: 'Âm /θ/ /ð/ & Flap T giọng Mỹ', desc: 'Đọc mượt battery, water, thirty, thousand', route: { tab: 'pronunciation', drillIdx: 0 } },
      { id: 'ch2-l1b', type: 'Số liệu', typeKey: 'pronunciation', icon: '🔢', title: 'Đọc Số 13–90, Tiền USD & Báo Cáo KPI', desc: 'Cắt cụm 3 số (1K→1B), bẫy -teen/-ty, % thập phân & thông số EV', route: { tool: 'numbers-lab' } },
      { id: 'ch2-l2', type: 'Ngữ pháp', typeKey: 'grammar', icon: '📐', title: 'Câu đề nghị lịch sự cấp Quản lý', desc: 'Would you mind / Could we align on...', route: { tool: 'grammar-tutor', idx: 3 } },
      { id: 'ch2-l3', type: 'Hội thoại', typeKey: 'roleplay', icon: '💬', title: 'Họp cập nhật doanh số Q4 với đối tác', desc: 'Thực chiến trình bày KPI & biên lợi nhuận', route: { tab: 'conversation', mode: 'classroom', classIdx: 1 } },
      { id: 'ch2-l4', type: 'Video ngắn', typeKey: 'video', icon: '🎬', title: 'Xử lý phàn nàn thời gian giao xe', desc: 'Giữ bình tĩnh & chốt phương án chuyên nghiệp', route: { tool: 'short-videos', idx: 2 } },
      { id: 'ch2-l5', type: 'Phân tích AI', typeKey: 'analyzer', icon: '🎙', title: 'Bài nói 30 giây: Tầm nhìn Xe điện', desc: 'Chấm điểm 5 trục & đo CEFR thực tế', route: { tool: 'speech-analyzer', idx: 0 } },
      { id: 'ch2-l6', type: 'Ghi âm họp', typeKey: 'meeting', icon: '🎧', title: 'Thực hành ghi âm cuộc họp giao ban', desc: 'Lọc từ thừa um/uh & nâng cấp câu chữ', route: { tool: 'meeting-recorder' } },
    ],
  },
  {
    id: 'ch-3',
    num: 3,
    cefr: 'B2 → C1',
    title: 'Đàm phán, Phản xạ Nghe nhanh & Lãnh đạo',
    subtitle: 'Nghe hiểu nối âm tốc độ bản xứ và trả lời sắc bén dưới áp lực',
    lessons: [
      { id: 'ch3-l1', type: 'Nghe phản xạ', typeKey: 'listening', icon: '👂', title: 'Giải mã nối âm trong cuộc họp nhanh', desc: 'Luyện nghe gợi ý bậc 1→4 để bật trả lời ngay', route: { tab: 'conversation', mode: 'listening' } },
      { id: 'ch3-l2', type: 'Ngữ pháp', typeKey: 'grammar', icon: '📐', title: 'Câu điều kiện trong Đàm phán hợp đồng', desc: 'If we lock in volume, we can optimize cost', route: { tool: 'grammar-tutor', idx: 6 } },
      { id: 'ch3-l3', type: 'Nói đuổi', typeKey: 'shadowing', icon: '⚡', title: 'Shadowing tốc độ 1.15x bản xứ', desc: 'Đuổi kịp nhịp điệu thuyết trình CEO Mỹ', route: { tool: 'shadowing', idx: 4 } },
      { id: 'ch3-l4', type: 'Hội thoại', typeKey: 'roleplay', icon: '💬', title: 'Đàm phán chiết khấu & tiến độ cung ứng', desc: 'Bảo vệ biên lợi nhuận mà vẫn giữ quan hệ', route: { tab: 'conversation', mode: 'scenarios' } },
      { id: 'ch3-l5', type: 'Video ngắn', typeKey: 'video', icon: '🎬', title: 'Chốt lại cuộc họp & phân công đầu việc', desc: 'Cách kết thúc buổi họp gọn, sắc nét kiểu Mỹ', route: { tool: 'short-videos', idx: 4 } },
      { id: 'ch3-l6', type: 'Phân tích AI', typeKey: 'analyzer', icon: '🎙', title: 'Kiểm tra trình độ C1 (Free Speech)', desc: 'Nói tự do 45 giây & nhận đánh giá IELTS/CEFR', route: { tool: 'speech-analyzer', idx: 3 } },
    ],
  },
];

// ==================== 4. SPOKEN GRAMMAR TUTOR (GIA SƯ NGỮ PHÁP) ====================
export const GRAMMAR_TUTOR_LESSONS = [
  {
    id: 'gram-1',
    category: 'Lỗi hay mắc',
    cefr: 'B1',
    title: 'Không dùng "discuss about"',
    wrongExample: 'We need to discuss about the Q4 EV sales target.',
    correctSentence: 'We need to discuss the Q4 EV sales target.',
    ipa: '/wiː niːd tuː dɪˈskʌs ðə kjuː fɔːr iː-viː seɪlz ˈtɑːrɡɪt/',
    ruleVi: 'Động từ "discuss" đã mang nghĩa "thảo luận về", tuyệt đối KHÔNG thêm "about" phía sau.',
    viMeaning: 'Chúng ta cần thảo luận về mục tiêu doanh số xe điện Quý 4.',
  },
  {
    id: 'gram-2',
    category: 'Thì động từ',
    cefr: 'B1',
    title: 'Quá khứ đơn khi có mốc thời gian rõ',
    wrongExample: 'Yesterday we deliver twelve electric SUVs to clients.',
    correctSentence: 'Yesterday we delivered twelve electric SUVs to clients.',
    ipa: '/ˈjɛstərdeɪ wiː dɪˈlɪvərd twɛlv ɪˈlɛktrɪk ɛs-juː-ˈviːz tuː ˈklaɪənts/',
    ruleVi: 'Có "yesterday / last week / last month" phải chia động từ quá khứ (-ed). Người Việt rất hay đọc nuốt đuôi /d/.',
    viMeaning: 'Hôm qua chúng tôi đã bàn giao 12 chiếc SUV điện cho khách hàng.',
  },
  {
    id: 'gram-3',
    category: 'Tự nhiên kiểu Mỹ',
    cefr: 'B1',
    title: 'Đổi "very like" thành "really enjoy"',
    wrongExample: 'Our customers very like the fast charging experience.',
    correctSentence: 'Our customers really enjoy the fast charging experience.',
    ipa: '/ˈaʊər ˈkʌstəmərz ˈrɪəli ɪnˈdʒɔɪ ðə fæst ˈtʃɑːrdʒɪŋ ɪkˈspɪriəns/',
    ruleVi: 'Trong tiếng Anh KHÔNG có "very like". Hãy dùng "really like", "really enjoy", hoặc "love".',
    viMeaning: 'Khách hàng của chúng tôi thực sự rất thích trải nghiệm sạc nhanh.',
  },
  {
    id: 'gram-4',
    category: 'Giao tiếp Giám đốc',
    cefr: 'B2',
    title: 'Đề nghị lịch sự với "Could we..."',
    wrongExample: 'You must send me the pricing deck before Friday.',
    correctSentence: 'Could we finalize the pricing deck before Friday?',
    ipa: '/kʊd wiː ˈfaɪnəlaɪz ðə ˈpraɪsɪŋ dɛk bɪˈfɔːr ˈfraɪdeɪ/',
    ruleVi: 'Dùng "Could we..." thay vì "You must..." giúp câu nói cấp lãnh đạo vừa quyết đoán vừa chuyên nghiệp, tạo hợp tác.',
    viMeaning: 'Chúng ta có thể chốt bản báo giá trước thứ Sáu được không?',
  },
  {
    id: 'gram-5',
    category: 'Giới từ',
    cefr: 'B2',
    title: 'Dùng "on schedule" chứ không phải "in schedule"',
    wrongExample: 'Our battery rollout is still in schedule for next quarter.',
    correctSentence: 'Our battery rollout is still on schedule for next quarter.',
    ipa: '/ˈaʊər ˈbætəri ˈroʊlaʊt ɪz stɪl ɑːn ˈskɛdʒuːl fɔːr nɛkst ˈkwɔːrtər/',
    ruleVi: 'Cụm cố định trong kinh doanh: "on schedule" (đúng tiến độ), "ahead of schedule" (vượt tiến độ), "behind schedule" (trễ tiến độ).',
    viMeaning: 'Kế hoạch triển khai pin của chúng ta vẫn đúng tiến độ cho quý tới.',
  },
  {
    id: 'gram-6',
    category: 'Chủ ngữ - Động từ',
    cefr: 'B1',
    title: 'Chia động từ số ít cho danh từ không đếm được',
    wrongExample: 'The feedback from our showroom visitors are very positive.',
    correctSentence: 'The feedback from our showroom visitors is very positive.',
    ipa: '/ðə ˈfiːdbæk frʌm ˈaʊər ˈʃoʊruːm ˈvɪzɪtərz ɪz ˈvɛri ˈpɑːzətɪv/',
    ruleVi: '"Feedback", "information", "equipment", "progress" luôn là danh từ KHÔNG đếm được → luôn đi với động từ số ít ("is / has").',
    viMeaning: 'Phản hồi từ khách tham quan showroom của chúng ta rất tích cực.',
  },
  {
    id: 'gram-7',
    category: 'Đàm phán C1',
    cefr: 'C1',
    title: 'Câu điều kiện loại 1 trong thương lượng',
    wrongExample: 'If we will order more units, can you lower the price?',
    correctSentence: 'If we commit to higher volume, can you sharpen the pricing?',
    ipa: '/ɪf wiː kəˈmɪt tuː ˈhaɪər ˈvɑːljuːm kæn juː ˈʃɑːrpən ðə ˈpraɪsɪŋ/',
    ruleVi: 'KHÔNG dùng "will" ngay sau "If" trong câu điều kiện hiện tại. "Sharpen the pricing" là cách nói cực chuẩn của Giám đốc Mỹ!',
    viMeaning: 'Nếu chúng tôi cam kết sản lượng lớn hơn, bên anh có thể tối ưu giá tốt hơn không?',
  },
  {
    id: 'gram-8',
    category: 'Họp & Báo cáo',
    cefr: 'B2',
    title: 'Dùng "look forward to + V-ing"',
    wrongExample: 'I look forward to meet your engineering team tomorrow.',
    correctSentence: 'I look forward to meeting your engineering team tomorrow.',
    ipa: '/aɪ lʊk ˈfɔːrwərd tuː ˈmiːtɪŋ jʊr ˌɛndʒəˈnɪrɪŋ tiːm təˈmɑːroʊ/',
    ruleVi: 'Sau cụm "look forward to", chữ "to" là giới từ nên động từ theo sau BẮT BUỘC thêm "-ing" (meeting, working, seeing).',
    viMeaning: 'Tôi rất mong được gặp đội ngũ kỹ thuật của anh vào ngày mai.',
  },
  {
    id: 'gram-9',
    category: 'Phản hồi khéo',
    cefr: 'B2',
    title: 'Dùng "suggest + V-ing" (không dùng suggest + to V)',
    wrongExample: 'I suggest to launch a weekend test-drive campaign.',
    correctSentence: 'I suggest launching a weekend test-drive campaign.',
    ipa: '/aɪ səɡˈdʒɛst ˈlɔːntʃɪŋ ə ˈwiːkɛnd ˈtɛst draɪv kæmˈpeɪn/',
    ruleVi: 'Sau "suggest" hoặc "recommend", dùng trực tiếp V-ing (suggest launching) hoặc "suggest that we launch".',
    viMeaning: 'Tôi đề xuất triển khai chiến dịch lái thử xe vào cuối tuần.',
  },
  {
    id: 'gram-10',
    category: 'Tự nhiên kiểu Mỹ',
    cefr: 'B2',
    title: 'Phân biệt "make a decision" và "do a decision"',
    wrongExample: 'Let us take five minutes to do a final decision.',
    correctSentence: 'Let us take five minutes to make a final decision.',
    ipa: '/lɛt ʌs teɪk faɪv ˈmɪnɪts tuː meɪk ə ˈfaɪnəl dɪˈsɪʒən/',
    ruleVi: 'Collocation chuẩn Mỹ: "make a decision", "make progress", "make a deal" — không dùng "do".',
    viMeaning: 'Hãy dành 5 phút để đưa ra quyết định cuối cùng nhé.',
  },
];

// ==================== 5. SHORT VIDEO CLIPS (VIDEO NGẮN BETA) ====================
export const SHORT_VIDEO_CLIPS = [
  {
    id: 'vid-1',
    tag: 'EV Showroom · VIP Guest',
    duration: '0:18',
    sceneEmoji: '🚘✨',
    bgGradient: 'linear-gradient(135deg, #1E3A8A 0%, #312E81 55%, #0F172A 100%)',
    speaker: 'Alex · US Partner',
    contextVi: 'Đối tác Mỹ bước vào showroom và hỏi nhanh về tốc độ sạc pin thực tế.',
    setupLine: 'The cabin feels super quiet! How fast does it charge on a road trip?',
    setupVi: 'Khoang lái êm thật đấy! Đi đường dài thì xe này sạc nhanh cỡ nào anh?',
    targetPhrase: 'It charges from ten to seventy percent in under thirty minutes.',
    ipa: '/ɪt ˈtʃɑːrdʒɪz frʌm tɛn tuː ˈsɛvənti pərˈsɛnt ɪn ˈʌndər ˈθɜːrti ˈmɪnɪts/',
    targetVi: 'Xe sạc từ 10 lên 70 phần trăm chỉ trong chưa đầy 30 phút.',
    tipVi: 'Nhấn mạnh vào "ten", "seventy", và "under thirty minutes" để nghe cực thuyết phục.',
  },
  {
    id: 'vid-2',
    tag: 'Boardroom · Alignment',
    duration: '0:15',
    sceneEmoji: '📊🤝',
    bgGradient: 'linear-gradient(135deg, #0F766E 0%, #1E3A8A 60%, #0B1120 100%)',
    speaker: 'Sarah · VP of Sales',
    contextVi: 'Trong cuộc họp, sếp Mỹ hỏi xem cả nhóm đã thống nhất mục tiêu tháng này chưa.',
    setupLine: 'Before we wrap up, are we all aligned on the rollout timeline?',
    setupVi: 'Trước khi kết thúc, mọi người đã thống nhất lịch triển khai hết chưa?',
    targetPhrase: 'Yes, we are completely on the same page and ready to execute.',
    ipa: '/jɛs wiː ɑːr kəmˈpliːtli ɑːn ðə seɪm peɪdʒ ænd ˈrɛdi tuː ˈɛksɪkjuːt/',
    targetVi: 'Rồi, chúng tôi hoàn toàn thống nhất và sẵn sàng triển khai ngay.',
    tipVi: 'Cụm "on the same page" là thành ngữ công sở Mỹ siêu tự nhiên — đọc nối "page-and".',
  },
  {
    id: 'vid-3',
    tag: 'Customer Care · Calm Fix',
    duration: '0:20',
    sceneEmoji: '🛠💬',
    bgGradient: 'linear-gradient(135deg, #4338CA 0%, #1D4ED8 55%, #0F172A 100%)',
    speaker: 'David · Fleet Buyer',
    contextVi: 'Khách mua lô xe lo lắng tiến độ giao hàng bị trễ vài ngày.',
    setupLine: 'My operations team is worried the shipment might slip by a week.',
    setupVi: 'Đội vận hành bên tôi hơi lo lô xe có thể bị trễ mất một tuần.',
    targetPhrase: 'I hear your concern, and I will personally oversee the delivery.',
    ipa: '/aɪ hɪr jʊr kənˈsɜːrn ænd aɪ wɪl ˈpɜːrsənəli ˌoʊvərˈsiː ðə dɪˈlɪvəri/',
    targetVi: 'Tôi hiểu lo lắng của anh, và tôi sẽ đích thân giám sát việc bàn giao.',
    tipVi: 'Giọng trầm ấm, nhấn nhẹ chữ "personally" để tạo sự tin cậy tuyệt đối của Giám đốc.',
  },
  {
    id: 'vid-4',
    tag: 'Coffee Small Talk · US',
    duration: '0:14',
    sceneEmoji: '☕️🌆',
    bgGradient: 'linear-gradient(135deg, #3730A3 0%, #6D28D9 55%, #0F172A 100%)',
    speaker: 'Emma · Colleague',
    contextVi: 'Bắt chuyện nhẹ nhàng với đồng nghiệp Mỹ trước giờ họp sáng.',
    setupLine: 'Morning! How was your weekend? Did you get any rest?',
    setupVi: 'Chào buổi sáng! Cuối tuần của anh thế nào, có nghỉ ngơi được chút nào không?',
    targetPhrase: 'It was great, I recharged with my family and feel ready for the week.',
    ipa: '/ɪt wʌz ɡreɪt aɪ riːˈtʃɑːrdʒd wɪð maɪ ˈfæməli ænd fiːl ˈrɛdi fɔːr ðə wiːk/',
    targetVi: 'Tuyệt lắm, tôi nạp lại năng lượng cùng gia đình và sẵn sàng cho tuần mới.',
    tipVi: 'Chơi chữ "recharged" (nạp pin / nạp năng lượng) cực duyên với người làm ngành xe điện!',
  },
  {
    id: 'vid-5',
    tag: 'Meeting Close · Action',
    duration: '0:16',
    sceneEmoji: '✅🚀',
    bgGradient: 'linear-gradient(135deg, #1E40AF 0%, #0369A1 55%, #0B1120 100%)',
    speaker: 'Mark · Regional Director',
    contextVi: 'Chốt gọn cuộc họp và gửi tóm tắt đầu việc ngay sau khi rời phòng.',
    setupLine: 'We have two minutes left. What is our immediate next step?',
    setupVi: 'Còn 2 phút nữa thôi. Bước tiếp theo ngay lập tức của chúng ta là gì?',
    targetPhrase: 'I will send a quick recap with clear owners by five PM today.',
    ipa: '/aɪ wɪl sɛnd ə kwɪk ˈriːkæp wɪð klɪr ˈoʊnərz baɪ faɪv piː-ɛm təˈdeɪ/',
    targetVi: 'Tôi sẽ gửi bản tóm tắt nhanh kèm người phụ trách rõ ràng trước 5 giờ chiều nay.',
    tipVi: 'Đọc nối "send-a quick recap" gọn gàng, rõ âm /p/ ở cuối "recap".',
  },
  {
    id: 'vid-6',
    tag: 'Airport & Travel · Smooth',
    duration: '0:15',
    sceneEmoji: '✈️🧳',
    bgGradient: 'linear-gradient(135deg, #0E7490 0%, #1D4ED8 60%, #0B1120 100%)',
    speaker: 'Gate Agent · LAX',
    contextVi: 'Làm thủ tục tại sân bay Mỹ và xin đổi ghế gần lối đi.',
    setupLine: 'Welcome aboard! Is there anything I can help you with today?',
    setupVi: 'Chào mừng quý khách! Hôm nay tôi có thể hỗ trợ gì cho anh ạ?',
    targetPhrase: 'Would it be possible to switch to an aisle seat near the front?',
    ipa: '/wʊd ɪt biː ˈpɑːsəbəl tuː swɪtʃ tuː æn aɪl siːt nɪr ðə frʌnt/',
    targetVi: 'Có thể giúp tôi đổi sang ghế gần lối đi ở phía trên được không?',
    tipVi: 'Chú ý "aisle" đọc là /aɪl/ (âm s câm!), nối mượt "an-aisle seat".',
  },
];

// ==================== 6. SHADOWING PACKS (NÓI ĐUỔI) ====================
export const SHADOWING_PACKS = [
  {
    id: 'sh-1',
    level: 'B1',
    tag: 'Giao tiếp hàng ngày',
    text: 'Thanks for making time today. Let us dive right into the key updates.',
    ipa: '/θæŋks fɔːr ˈmeɪkɪŋ taɪm təˈdeɪ · lɛt ʌs daɪv raɪt ˈɪntuː ðə kiː ˈʌpdeɪts/',
    vi: 'Cảm ơn đã dành thời gian hôm nay. Hãy đi thẳng vào các cập nhật chính nhé.',
    focus: 'Nối âm "dive right-into" · Nhấn "making time" & "key updates"',
  },
  {
    id: 'sh-2',
    level: 'B2',
    tag: 'EV Executive',
    text: 'Our electric SUV delivers both impressive range and an ultra-quiet ride.',
    ipa: '/ˈaʊər ɪˈlɛktrɪk ɛs-juː-ˈviː dɪˈlɪvərz boʊθ ɪmˈprɛsɪv reɪndʒ ænd æn ˈʌltrə ˈkwaɪət raɪd/',
    vi: 'Mẫu SUV điện của chúng tôi mang lại cả tầm di chuyển ấn tượng lẫn độ êm vượt trội.',
    focus: 'Phát âm rõ /dʒ/ cuối từ "range" và âm /r/ cong lưỡi trong "ride"',
  },
  {
    id: 'sh-3',
    level: 'B2',
    tag: 'Đàm phán & Sales',
    text: 'If we look at the total cost of ownership, switching to electric saves a lot.',
    ipa: '/ɪf wiː lʊk æt ðə ˈtoʊtəl kɑːst ʌv ˈoʊnərʃɪp · ˈswɪtʃɪŋ tuː ɪˈlɛktrɪk seɪvz ə lɑːt/',
    vi: 'Nếu xét tổng chi phí sở hữu, chuyển sang xe điện tiết kiệm rất đáng kể.',
    focus: 'Flap T trong "total" (/ˈtoʊɾəl/) · Ngắt nhịp tự nhiên sau "ownership"',
  },
  {
    id: 'sh-4',
    level: 'B2',
    tag: 'Lãnh đạo đội ngũ',
    text: 'Great job hitting the monthly target. Now let us focus on customer retention.',
    ipa: '/ɡreɪt dʒɑːb ˈhɪtɪŋ ðə ˈmʌnθli ˈtɑːrɡɪt · naʊ lɛt ʌs ˈfoʊkəs ɑːn ˈkʌstəmər rɪˈtɛnʃən/',
    vi: 'Làm tốt lắm khi đã đạt chỉ tiêu tháng. Giờ hãy tập trung vào giữ chân khách hàng.',
    focus: 'Âm /θ/ trong "monthly" · Trọng âm rơi vào "-ten-" trong "retention"',
  },
  {
    id: 'sh-5',
    level: 'C1',
    tag: 'Tốc độ bản xứ',
    text: 'Honestly, what sets us apart is our fast charging network and after-sales service.',
    ipa: '/ˈɑːnɪstli wʌt sɛts ʌs əˈpɑːrt ɪz ˈaʊər fæst ˈtʃɑːrdʒɪŋ ˈnɛtwɜːrk ænd ˈæftər seɪlz ˈsɜːrvɪs/',
    vi: 'Thật lòng mà nói, điều tạo nên khác biệt của chúng tôi là mạng lưới sạc nhanh và hậu mãi.',
    focus: 'Đọc lướt "sets-us apart" · Rõ đuôi /s/ trong "sales service"',
  },
  {
    id: 'sh-6',
    level: 'C1',
    tag: 'Chốt cuộc họp',
    text: 'That sounds like a solid plan. Keep me posted if any blockers come up.',
    ipa: '/ðæt saʊndz laɪk ə ˈsɑːlɪd plæn · kiːp miː ˈpoʊstɪd ɪf ˈɛni ˈblɑːkərz kʌm ʌp/',
    vi: 'Nghe như một kế hoạch rất chắc chắn đấy. Cứ cập nhật cho tôi nếu có vướng mắc gì nhé.',
    focus: 'Nối "sounds like-a" · Giọng đi xuống dứt khoát ở "come up"',
  },
];

// ==================== 7. SPEECH ANALYZER PROMPTS (PHÂN TÍCH GIỌNG NÓI) ====================
export const SPEECH_ANALYZER_PROMPTS = [
  {
    id: 'sa-1',
    tag: 'EV Executive',
    title: 'Giới thiệu bản thân & vai trò Giám đốc (30 giây)',
    promptEn: 'Introduce yourself, your leadership role in the electric vehicle industry, and one goal you are excited about this quarter.',
    promptVi: 'Hãy nói tự do bằng tiếng Anh: giới thiệu bản thân, vai trò quản lý/kinh doanh xe điện và 1 mục tiêu quý này anh đang hào hứng.',
    hintStarters: ['Hi, I am Duc, and I lead...', 'My main focus this quarter is...', 'What excites me most about EVs is...'],
    sampleNative: 'Hi, I am Duc, and I manage electric vehicle sales and customer experience. This quarter, my main goal is to boost showroom conversions by making test drives effortless and highlighting our fast-charging network.',
  },
  {
    id: 'sa-2',
    tag: 'Thuyết phục khách hàng',
    title: 'Giải thích tại sao nên chuyển sang xe điện',
    promptEn: 'Explain to a skeptical driver why switching to an electric vehicle makes financial and lifestyle sense.',
    promptVi: 'Thuyết phục một khách hàng còn phân vân lý do nên chuyển sang xe điện (tiết kiệm chi phí, vận hành êm, sạc tiện lợi).',
    hintStarters: ['At first, many drivers worry about...', 'When you look at daily running costs...', 'Once you experience the quiet cabin...'],
    sampleNative: 'Many drivers initially worry about charging, but once you look at total ownership costs, an EV saves significantly on fuel and maintenance while offering a smoother, quieter daily drive.',
  },
  {
    id: 'sa-3',
    tag: 'Họp giao ban',
    title: 'Cập nhật nhanh tiến độ tuần cho sếp / đối tác',
    promptEn: 'Give a 30-second weekly update covering one big win, one challenge, and your next step.',
    promptVi: 'Báo cáo ngắn 30 giây: 1 kết quả tốt tuần qua, 1 khó khăn đang xử lý và bước tiếp theo của anh.',
    hintStarters: ['This week we hit a great milestone...', 'One challenge we are addressing is...', 'Our immediate next step is to...'],
    sampleNative: 'This week our team exceeded our test-drive target by twenty percent. One bottleneck is delivery scheduling for our flagship model, so next week we are streamlining handovers with the logistics team.',
  },
  {
    id: 'sa-4',
    tag: 'Giao tiếp tự nhiên',
    title: 'Kể về 1 ngày cuối tuần lý tưởng của anh',
    promptEn: 'Describe how you like to spend a relaxing weekend with your family and recharge for work.',
    promptVi: 'Kể tự nhiên về cách anh dành cuối tuần thư giãn cùng gia đình để nạp lại năng lượng cho tuần làm việc mới.',
    hintStarters: ['On weekends, I love to unwind by...', 'Usually my family and I...', 'It helps me recharge and stay sharp...'],
    sampleNative: 'On weekends, I like to slow down and spend quality time with my family. We usually grab coffee in the morning, take a short drive out of the city, and enjoy a relaxed dinner together.',
  },
];

// ==================== 8. EXPLORE: STUDY SETS & COURSES (TAB KHÁM PHÁ) ====================
export const STUDY_SETS = [
  {
    id: 'set-ielts-pron',
    badge: 'IELTS',
    badgeColor: '#E11D48',
    icon: '🎯',
    title: 'Phát âm chuẩn Mỹ',
    author: 'USpeak Studio',
    likes: '41.3K',
    category: 'pronunciation',
    phrases: [
      { text: 'Particularly impressive charging infrastructure.', ipa: '/pərˈtɪkjələrli ɪmˈprɛsɪv ˈtʃɑːrdʒɪŋ ˈɪnfrəstrʌktʃər/', vi: 'Hạ tầng trạm sạc đặc biệt ấn tượng.' },
      { text: 'Schedule a thorough review for Thursday.', ipa: '/ˈskɛdʒuːl ə ˈθɜːroʊ rɪˈvjuː fɔːr ˈθɜːrzdeɪ/', vi: 'Lên lịch rà soát kỹ lưỡng vào thứ Năm.' },
      { text: 'Sustainable growth requires clear strategy.', ipa: '/səˈsteɪnəbəl ɡroʊθ rɪˈkwaɪərz klɪr ˈstrætədʒi/', vi: 'Tăng trưởng bền vững đòi hỏi chiến lược rõ ràng.' },
      { text: 'We value transparent communication.', ipa: '/wiː ˈvæljuː trænsˈpærənt kəˌmjuːnɪˈkeɪʃən/', vi: 'Chúng tôi đề cao giao tiếp minh bạch.' },
    ],
  },
  {
    id: 'set-ev-exec',
    badge: 'EV PRO',
    badgeColor: '#2563EB',
    icon: '⚡',
    title: 'EV & Ban Giám đốc',
    author: 'Coach Emma',
    likes: '28.9K',
    category: 'business',
    phrases: [
      { text: 'Our flagship SUV offers over four hundred kilometers of range.', ipa: '/ˈaʊər ˈflæɡʃɪp ɛs-juː-ˈviː ˈɑːfərz ˈoʊvər fɔːr ˈhʌndrəd kɪˈlɑːmɪtərz ʌv reɪndʒ/', vi: 'Mẫu SUV chủ lực của chúng tôi đi được hơn 400km mỗi lần sạc.' },
      { text: 'Battery warranty gives buyers complete peace of mind.', ipa: '/ˈbætəri ˈwɔːrənti ɡɪvz ˈbaɪərz kəmˈpliːt piːs ʌv maɪnd/', vi: 'Bảo hành pin mang lại sự yên tâm tuyệt đối cho người mua.' },
      { text: 'Let us optimize showroom conversion rates this quarter.', ipa: '/lɛt ʌs ˈɑːptɪmaɪz ˈʃoʊruːm kənˈvɜːrʒən reɪts ðɪs ˈkwɔːrtər/', vi: 'Hãy tối ưu tỷ lệ chốt đơn tại showroom trong quý này.' },
      { text: 'Fast charging turns range anxiety into pure convenience.', ipa: '/fæst ˈtʃɑːrdʒɪŋ tɜːrnz reɪndʒ æŋˈzaɪəti ˈɪntuː pjʊr kənˈviːniəns/', vi: 'Sạc nhanh biến nỗi lo hết pin thành sự tiện lợi tối đa.' },
    ],
  },
  {
    id: 'set-tongue',
    badge: 'FUN',
    badgeColor: '#7C3AED',
    icon: '🌀',
    title: 'Tongue Twisters',
    author: 'Call me Val',
    likes: '16.1K',
    category: 'pronunciation',
    phrases: [
      { text: 'She sells seashells by the seashore.', ipa: '/ʃiː sɛlz ˈsiːʃɛlz baɪ ðə ˈsiːʃɔːr/', vi: 'Luyện âm /ʃ/ và /s/ siêu dẻo miệng!' },
      { text: 'Red lorry, yellow lorry, red lorry, yellow lorry.', ipa: '/rɛd ˈlɔːri ˈjɛloʊ ˈlɔːri/', vi: 'Luyện âm /r/ và /l/ không bị lẫn!' },
      { text: 'Thirty-three thirsty thinkers thanked the third team.', ipa: '/ˈθɜːrti θriː ˈθɜːrsti ˈθɪŋkərz θæŋkt ðə θɜːrd tiːm/', vi: 'Luyện âm /θ/ chuẩn Mỹ không biến thành âm thờ Việt!' },
      { text: 'Fresh French fried fish for five friends.', ipa: '/frɛʃ frɛntʃ fraɪd fɪʃ fɔːr faɪv frɛndz/', vi: 'Luyện âm /f/ và cụm phụ âm /fr/ cực rõ!' },
    ],
  },
  {
    id: 'set-food',
    badge: 'DAILY',
    badgeColor: '#059669',
    icon: '🍔',
    title: 'Ẩm thực & Tiếp khách',
    author: 'Daily US',
    likes: '22.2K',
    category: 'daily',
    phrases: [
      { text: 'Could we get a table for four near the window?', ipa: '/kʊd wiː ɡɛt ə ˈteɪbəl fɔːr fɔːr nɪr ðə ˈwɪndoʊ/', vi: 'Cho chúng tôi một bàn 4 người gần cửa sổ được không?' },
      { text: 'What would you recommend as your signature dish?', ipa: '/wʌt wʊd juː ˌrɛkəˈmɛnd æz jʊr ˈsɪɡnətʃər dɪʃ/', vi: 'Bạn gợi ý món đặc trưng nào của nhà hàng?' },
      { text: 'Everything tastes amazing, thank you for hosting us.', ipa: '/ˈɛvriθɪŋ teɪsts əˈmeɪzɪŋ θæŋk juː fɔːr ˈhoʊstɪŋ ʌs/', vi: 'Mọi món đều rất tuyệt, cảm ơn anh đã tiếp đón chúng tôi.' },
    ],
  },
  {
    id: 'set-meetings',
    badge: 'WORK',
    badgeColor: '#0284C7',
    icon: '💼',
    title: 'Câu mở lời Họp Mỹ',
    author: 'Exec English',
    likes: '19.4K',
    category: 'business',
    phrases: [
      { text: 'Let me jump in here with a quick point.', ipa: '/lɛt miː dʒʌmp ɪn hɪr wɪð ə kwɪk pɔɪnt/', vi: 'Cho tôi góp ý nhanh một điểm ở đây nhé.' },
      { text: 'To build on what you just said, we should test this first.', ipa: '/tuː bɪld ɑːn wʌt juː dʒʌst sɛd wiː ʃʊd tɛst ðɪs fɜːrst/', vi: 'Bổ sung thêm ý anh vừa nói, chúng ta nên thử nghiệm trước.' },
      { text: 'Let us take this offline and align after the call.', ipa: '/lɛt ʌs teɪk ðɪs ˈɔːflaɪn ænd əˈlaɪn ˈæftər ðə kɔːl/', vi: 'Hãy bàn riêng chi tiết này sau cuộc họp nhé.' },
    ],
  },
];

export const FEATURED_COURSES = [
  {
    id: 'course-ev-leader',
    title: 'Giao tiếp Giám đốc & Xe điện',
    lessonsCount: 16,
    level: 'B2 · Chuyên nghiệp',
    emoji: '🚘',
    gradient: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
    desc: '16 buổi lớp 1–1 trực tiếp với Coach Emma về bán hàng EV, đàm phán & điều hành.',
    route: { tab: 'conversation', mode: 'classroom' },
  },
  {
    id: 'course-blind-ear',
    title: 'Phá băng Nghe-Nói Phản xạ',
    lessonsCount: 430,
    level: 'B1 → C1 · 30 ngày',
    emoji: '👂',
    gradient: 'linear-gradient(135deg, #312E81, #7C3AED)',
    desc: '430 tình huống nghe ẩn chữ tăng dần + gợi ý trả lời giúp anh bật phản xạ ngay lập tức.',
    route: { tab: 'conversation', mode: 'listening' },
  },
  {
    id: 'course-us-accent',
    title: 'Chuẩn hóa Giọng Mỹ trong 28 ngày',
    lessonsCount: 28,
    level: 'Mọi trình độ',
    emoji: '🇺🇸',
    gradient: 'linear-gradient(135deg, #0F766E, #0284C7)',
    desc: 'Sửa triệt để âm cuối, /θ/ /ð/, /tʃ/ /ʃ/, Flap T và luyện game vượt ải phát âm.',
    route: { tab: 'pronunciation' },
  },
  {
    id: 'course-grammar-speak',
    title: 'Ngữ pháp Nói Không Vấp',
    lessonsCount: 10,
    level: 'B1 → C1',
    emoji: '📐',
    gradient: 'linear-gradient(135deg, #4338CA, #2563EB)',
    desc: 'Chữa dứt điểm 10 lỗi ngữ pháp người Việt hay mắc nhất bằng phương pháp nói thành tiếng.',
    route: { tool: 'grammar-tutor' },
  },
];

export const EXPLORE_TOPICS = [
  { id: 'top-ev', icon: '⚡', label: 'Xe điện & Pin', count: '45 mẫu câu', route: { tab: 'vocab' } },
  { id: 'top-negotiation', icon: '🤝', label: 'Đàm phán & Sales', count: '18 tình huống', route: { tab: 'conversation', mode: 'scenarios' } },
  { id: 'top-meetings', icon: '📊', label: 'Họp & Thuyết trình', count: 'AI Ghi âm họp', route: { tool: 'meeting-recorder' } },
  { id: 'top-pron', icon: '🎙', label: 'Chuẩn hóa âm Mỹ', count: 'Game & Studio', route: { tab: 'pronunciation' } },
  { id: 'top-travel', icon: '✈️', label: 'Công tác & Sân bay', count: 'Video ngắn', route: { tool: 'short-videos', idx: 5 } },
  { id: 'top-smalltalk', icon: '☕️', label: 'Giao tiếp Tự nhiên', count: 'Nói đuổi', route: { tool: 'shadowing' } },
];

// ==================== 9. ACHIEVEMENTS & LEADERBOARD ====================
export const ACHIEVEMENTS_CATALOG = [
  { id: 'ach-first-speak', icon: '🎙', title: 'Cất giọng lần đầu', desc: 'Hoàn thành ít nhất 5 lượt nói tiếng Anh', target: 5, metric: 'totalSpokenTurns' },
  { id: 'ach-streak-3', icon: '🔥', title: 'Giữ nhịp 3 ngày', desc: 'Duy trì chuỗi luyện tập 3 ngày liên tiếp', target: 3, metric: 'bestStreak' },
  { id: 'ach-streak-7', icon: '⚡', title: 'Kỷ luật thép 7 ngày', desc: 'Học tiếng Anh đều đặn 7 ngày không nghỉ', target: 7, metric: 'bestStreak' },
  { id: 'ach-analyzer', icon: '🧠', title: 'Nhà phân tích giọng nói', desc: 'Hoàn thành 1 lần Phân tích giọng nói 5 trục', target: 1, metric: 'speechAnalysesCount' },
  { id: 'ach-grammar', icon: '📐', title: 'Nói chuẩn ngữ pháp', desc: 'Hoàn thành 3 bài Gia sư Ngữ pháp', target: 3, metric: 'completedGrammarCount' },
  { id: 'ach-ev-exec', icon: '🚘', title: 'Giám đốc EV Toàn cầu', desc: 'Đạt 500 XP trở lên trên USpeak Daily', target: 500, metric: 'totalXp' },
  { id: 'ach-master-1000', icon: '🏆', title: 'Chinh phục 1.000 XP', desc: 'Tích lũy 1.000 điểm kinh nghiệm giao tiếp', target: 1000, metric: 'totalXp' },
  { id: 'ach-meeting', icon: '🎧', title: 'Chuyên gia Họp Quốc tế', desc: 'Dùng Ghi âm cuộc họp & phân tích 1 phiên', target: 1, metric: 'savedMeetingsCount' },
];

export const LEADERBOARD_PEERS = [
  { name: 'Minh Khoa · Director', xp: 4820, badge: 'C1', avatar: '🧑‍💼' },
  { name: 'Thảo Vy · Product Lead', xp: 3490, badge: 'B2', avatar: '👩‍💻' },
  { name: 'Hoàng Nam · EV Sales', xp: 2150, badge: 'B2', avatar: '🚗' },
  { name: 'Lan Anh · Operations', xp: 1240, badge: 'B1', avatar: '🌟' },
  { name: 'Quốc Bảo · Manager', xp: 620, badge: 'B1', avatar: '📊' },
  { name: 'Hải Yến · Marketing', xp: 240, badge: 'A2', avatar: '🎯' },
];

// ==================== 10. CEFR / IELTS / GSE JOURNEY CALCULATOR ====================
export function computeCEFRJourney(state, radarMetrics) {
  const axes = radarMetrics?.axes || [];
  const pron = axes.find((a) => a.key === 'pronunciation')?.score ?? 64;
  const fluency = axes.find((a) => a.key === 'fluency')?.score ?? 58;
  const intonation = axes.find((a) => a.key === 'intonation')?.score ?? 60;
  const listening = axes.find((a) => a.key === 'listening')?.score ?? 56;
  const vocab = axes.find((a) => a.key === 'execVocab')?.score ?? 62;

  const grammarArr = state?.skills?.grammar || [];
  const grammar = grammarArr.length
    ? Math.round(grammarArr.slice(-10).reduce((a, b) => a + b, 0) / Math.min(10, grammarArr.length))
    : Math.max(52, Math.round((pron + vocab) / 2 - 4));

  const xpBonus = Math.min(12, Math.floor((state?.stats?.totalXp || 0) / 350));
  const rawOverall = Math.round((pron * 0.24 + fluency * 0.22 + intonation * 0.18 + grammar * 0.18 + vocab * 0.18) + xpBonus * 0.5);
  const overall = Math.max(30, Math.min(98, rawOverall));

  let cefr = 'B1';
  let nextCefr = 'B2';
  let levelVi = 'Trung cấp';
  let ielts = '5.5';
  let gse = 55;
  let bandMin = 48;
  let bandMax = 65;
  let monthsEstimate = 3;

  if (overall < 48) {
    cefr = 'A2';
    nextCefr = 'B1';
    levelVi = 'Sơ trung cấp';
    ielts = '4.5';
    gse = Math.round(36 + (overall / 48) * 14);
    bandMin = 25;
    bandMax = 48;
    monthsEstimate = 2;
  } else if (overall < 65) {
    cefr = 'B1';
    nextCefr = 'B2';
    levelVi = 'Trung cấp';
    ielts = overall >= 58 ? '6.0' : '5.5';
    gse = Math.round(50 + ((overall - 48) / 17) * 15);
    bandMin = 48;
    bandMax = 65;
    monthsEstimate = 3;
  } else if (overall < 82) {
    cefr = 'B2';
    nextCefr = 'C1';
    levelVi = 'Thượng trung cấp';
    ielts = overall >= 74 ? '7.0' : '6.5';
    gse = Math.round(66 + ((overall - 65) / 17) * 14);
    bandMin = 65;
    bandMax = 82;
    monthsEstimate = 4;
  } else {
    cefr = 'C1';
    nextCefr = 'C2';
    levelVi = 'Cao cấp';
    ielts = overall >= 90 ? '8.0' : '7.5';
    gse = Math.round(81 + ((overall - 82) / 16) * 12);
    bandMin = 82;
    bandMax = 98;
    monthsEstimate = 3;
  }

  const percent = Math.max(8, Math.min(96, Math.round(((overall - bandMin) / Math.max(1, bandMax - bandMin)) * 100)));

  return {
    overall,
    cefr,
    nextCefr,
    levelVi,
    ielts,
    gse,
    percent,
    monthsEstimate,
    fiveAxes: [
      { key: 'pronunciation', label: 'Phát âm', score: pron },
      { key: 'fluency', label: 'Lưu loát', score: fluency },
      { key: 'intonation', label: 'Ngữ điệu', score: intonation },
      { key: 'grammar', label: 'Ngữ pháp', score: grammar },
      { key: 'vocabulary', label: 'Từ vựng', score: vocab },
    ],
    listeningScore: listening,
  };
}

// ==================== 11. FREE-SPEECH 5-AXIS ANALYZER ====================
const FILLER_REGEX = /\b(um+|uh+|er+|ah+|like|you know|actually|basically|literally)\b/gi;
const GRAMMAR_CHECKS = [
  { regex: /\bdiscuss about\b/i, fix: 'discuss (bỏ "about")', example: 'discuss the plan' },
  { regex: /\bvery like\b/i, fix: 'really like / really enjoy', example: 'really enjoy this' },
  { regex: /\bsuggest to\b/i, fix: 'suggest + V-ing', example: 'suggest launching' },
  { regex: /\blook forward to (meet|see|work|hear|talk)\b/i, fix: 'look forward to + V-ing', example: 'look forward to meeting' },
  { regex: /\bin schedule\b/i, fix: 'on schedule', example: 'on schedule' },
  { regex: /\bdo a decision\b/i, fix: 'make a decision', example: 'make a decision' },
  { regex: /\bfeedbacks\b/i, fix: 'feedback (không có s)', example: 'great feedback' },
  { regex: /\binformations\b/i, fix: 'information (không có s)', example: 'useful information' },
  { regex: /\bi am agree\b/i, fix: 'I agree (không dùng am)', example: 'I completely agree' },
  { regex: /\byesterday [a-z]+ (go|deliver|meet|make|send|have)\b/i, fix: 'chia quá khứ sau "yesterday"', example: 'yesterday we delivered / met' },
];

const ADVANCED_WORDS = new Set([
  'strategy', 'strategic', 'sustainable', 'infrastructure', 'efficiency', 'conversion',
  'alignment', 'aligned', 'optimize', 'streamline', 'milestone', 'retention', 'flagship',
  'experience', 'ownership', 'warranty', 'revenue', 'margin', 'forecast', 'accelerate',
  'deliver', 'delivering', 'customer', 'customers', 'charging', 'network', 'electric',
  'vehicle', 'vehicles', 'executive', 'quarterly', 'priority', 'priorities', 'solution',
  'seamless', 'impressive', 'significant', 'significantly', 'confident', 'feedback',
  'perspective', 'opportunity', 'collaboration', 'schedule', 'timeline', 'personally',
]);

export function analyzeFreeSpeech(transcript, durationSec = 15, promptObj = null) {
  const clean = String(transcript || '').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const safeDuration = Math.max(4, Number(durationSec) || Math.max(6, Math.round(wordCount / 2)));
  const wpm = Math.round((wordCount / safeDuration) * 60);

  // Detect filler words
  const fillerMatches = clean.match(FILLER_REGEX) || [];
  const fillerCount = fillerMatches.length;

  // Detect grammar issues
  const issues = [];
  for (const rule of GRAMMAR_CHECKS) {
    if (rule.regex.test(clean)) {
      issues.push(`Sửa "${clean.match(rule.regex)?.[0]}" → ${rule.fix} (VD: "${rule.example}")`);
    }
  }
  if (wordCount > 0 && wordCount < 8) {
    issues.push('Câu trả lời còn hơi ngắn — anh hãy mở rộng thêm 1–2 ý lý do hoặc ví dụ cụ thể (khoảng 20–40 từ).');
  }
  if (fillerCount >= 2) {
    issues.push(`Có ${fillerCount} từ đệm (${[...new Set(fillerMatches.map((m) => m.toLowerCase()))].join(', ')}) — hãy ngắt nghỉ 0.5 giây thay vì đệm "um/uh".`);
  }

  // Vocabulary richness
  const normalized = words.map((w) => w.toLowerCase().replace(/[^a-z'-]/g, '')).filter(Boolean);
  const uniqueSet = new Set(normalized);
  const uniqueRatio = wordCount ? uniqueSet.size / wordCount : 0;
  const advHits = [...uniqueSet].filter((w) => ADVANCED_WORDS.has(w)).length;

  // 5-Axis ELSA Scores
  const lengthFactor = Math.min(1, wordCount / 18);
  const wpmTargetDiff = Math.abs(wpm - 125);
  const fluency = Math.max(45, Math.min(96, Math.round(86 - wpmTargetDiff * 0.28 - fillerCount * 5 - (1 - lengthFactor) * 18)));
  const pronunciation = Math.max(52, Math.min(96, Math.round(76 + lengthFactor * 12 - fillerCount * 2 + Math.min(6, advHits * 2))));
  const intonation = Math.max(50, Math.min(95, Math.round(72 + (clean.includes(',') || wordCount >= 14 ? 10 : 0) + (wpm >= 95 && wpm <= 155 ? 8 : 0) - fillerCount * 3)));
  const grammar = Math.max(48, Math.min(96, Math.round(88 - issues.filter((i) => i.startsWith('Sửa')).length * 11 - (wordCount < 6 ? 12 : 0))));
  const vocabulary = Math.max(50, Math.min(97, Math.round(62 + uniqueRatio * 18 + Math.min(16, advHits * 4) + lengthFactor * 6)));

  const overall = Math.round((pronunciation + fluency + intonation + grammar + vocabulary) / 5);
  const cefr = overall >= 84 ? 'C1' : overall >= 70 ? 'B2' : overall >= 56 ? 'B1' : 'A2';

  let nativeUpgrade = promptObj?.sampleNative || '';
  if (!nativeUpgrade && clean) {
    nativeUpgrade = clean
      .replace(/\bdiscuss about\b/gi, 'discuss')
      .replace(/\bvery like\b/gi, 'really enjoy')
      .replace(/\bi am agree\b/gi, 'I completely agree')
      .replace(/\bdo a decision\b/gi, 'make a decision')
      .replace(/\bin schedule\b/gi, 'on schedule');
    if (nativeUpgrade.toLowerCase() === clean.toLowerCase()) {
      nativeUpgrade = `To build on that clearly: "${clean.charAt(0).toUpperCase() + clean.slice(1)}${/[.!?]$/.test(clean) ? '' : '.'}" — Great clarity!`;
    }
  }

  let summaryVi = '';
  if (overall >= 82) {
    summaryVi = `Giọng nói rất tự tin và mạch lạc (${wpm} từ/phút · CEFR ${cefr})! Nhịp điệu đã tiệm cận phong thái quản lý bản xứ.`;
  } else if (overall >= 68) {
    summaryVi = `Khá tốt (${wpm} từ/phút · CEFR ${cefr})! Anh đã truyền đạt được ý rõ ràng — chỉ cần giảm ngập ngừng và dùng thêm cụm từ đắt giá là lên C1 ngay.`;
  } else {
    summaryVi = `Bước khởi đầu tốt (${wpm} từ/phút · CEFR ${cefr})! Hãy thử nói dài hơn 20–30 từ và bám theo câu mẫu nâng cấp bên dưới để tăng độ trôi chảy.`;
  }

  return {
    id: `sa-${Date.now()}`,
    createdAt: new Date().toISOString(),
    promptTitle: promptObj?.title || 'Nói tự do (Free Speech)',
    transcript: clean,
    wordCount,
    durationSec: safeDuration,
    wpm,
    fillerCount,
    overall,
    cefr,
    scores: { pronunciation, fluency, intonation, grammar, vocabulary },
    issues: issues.length ? issues : ['Không phát hiện lỗi ngữ pháp cơ bản nào — rất chuẩn xác!'],
    nativeUpgrade,
    summaryVi,
  };
}

// ==================== 12. LIVE MEETING RECORDER ANALYZER ====================
export function analyzeMeetingTranscript(entries = [], durationSec = 30) {
  const texts = (entries || []).map((e) => (typeof e === 'string' ? e : e.text || '')).filter(Boolean);
  const fullText = texts.join(' ').trim();
  const base = analyzeFreeSpeech(fullText, durationSec, null);

  const executiveUpgrades = [];
  if (/\bi think\b/i.test(fullText)) {
    executiveUpgrades.push('Đổi "I think..." → "From my perspective..." hoặc "My recommendation is..." để nghe quyết đoán hơn.');
  }
  if (/\bproblem\b/i.test(fullText)) {
    executiveUpgrades.push('Đổi "problem" → "bottleneck / key challenge" (ngôn ngữ họp điều hành chuẩn Mỹ).');
  }
  if (/\bvery good\b|\bgood\b/i.test(fullText)) {
    executiveUpgrades.push('Đổi "very good" → "strong / impressive / on track" để nâng tầm báo cáo.');
  }
  if (/\bmaybe\b/i.test(fullText)) {
    executiveUpgrades.push('Hạn chế "maybe" trong cuộc họp → dùng "One strong option is..." hoặc "We can evaluate...".');
  }
  if (!executiveUpgrades.length) {
    executiveUpgrades.push('Cách diễn đạt của anh gọn gàng và chuyên nghiệp! Có thể thêm câu chốt "Let us align on next steps and owners" cuối cuộc họp.');
  }

  return {
    id: `mtg-${Date.now()}`,
    createdAt: new Date().toISOString(),
    durationSec: Math.max(5, Math.round(durationSec || 0)),
    segmentCount: texts.length,
    wordCount: base.wordCount,
    wpm: base.wpm,
    fillerCount: base.fillerCount,
    overall: base.overall,
    cefr: base.cefr,
    scores: base.scores,
    issues: base.issues,
    executiveUpgrades,
    fullTranscript: fullText,
  };
}

// ==================== 13. INTERACTIVE SPEAKING DICTIONARY LOOKUP ====================
const EXTRA_EXEC_DICTIONARY = {
  executive: { word: 'executive', ipa: '/ɪɡˈzɛkjətɪv/', pos: 'noun / adj', vi: 'Giám đốc điều hành, cấp lãnh đạo', example: 'She leads the executive review every Monday morning.', tip: 'Nhấn âm 2: ig-ZEK-yuh-tiv.' },
  negotiate: { word: 'negotiate', ipa: '/nɪˈɡoʊʃieɪt/', pos: 'verb', vi: 'Đàm phán, thương lượng', example: 'We need to negotiate better battery supply terms.', tip: 'Âm giữa đọc là /ʃi/ (nuh-GOH-shee-ayt).' },
  charging: { word: 'charging', ipa: '/ˈtʃɑːrdʒɪŋ/', pos: 'noun / verb', vi: 'Sạc pin (xe điện)', example: 'Fast charging adds 200 kilometers in fifteen minutes.', tip: 'Bật rõ âm /tʃ/ đầu và /dʒ/ giữa.' },
  battery: { word: 'battery', ipa: '/ˈbætəri/', pos: 'noun', vi: 'Pin / ắc-quy xe điện', example: 'Our LFP battery pack comes with a ten-year warranty.', tip: 'Giọng Mỹ đọc lướt Flap T: "BA-duh-ree".' },
  schedule: { word: 'schedule', ipa: '/ˈskɛdʒuːl/', pos: 'noun / verb', vi: 'Lịch trình, tiến độ', example: 'Everything is on schedule for the showroom launch.', tip: 'Giọng Mỹ đọc là SKEH-jool (không đọc kiểu Anh "shed-yool").' },
  revenue: { word: 'revenue', ipa: '/ˈrɛvənuː/', pos: 'noun', vi: 'Doanh thu', example: 'Quarterly revenue grew twenty-five percent year over year.', tip: 'Nhấn âm 1: REV-uh-noo.' },
  strategy: { word: 'strategy', ipa: '/ˈstrætədʒi/', pos: 'noun', vi: 'Chiến lược', example: 'Our strategy focuses on premium customer experience.', tip: 'Flap T nhẹ: STRA-duh-jee.' },
  deliver: { word: 'deliver', ipa: '/dɪˈlɪvər/', pos: 'verb', vi: 'Giao xe, bàn giao, mang lại kết quả', example: 'We plan to deliver fifty vehicles this month.', tip: 'Nhấn âm 2: dih-LIV-er, cong lưỡi âm /r/ cuối.' },
  warranty: { word: 'warranty', ipa: '/ˈwɔːrənti/', pos: 'noun', vi: 'Chế độ bảo hành', example: 'Every vehicle includes a comprehensive warranty.', tip: 'Nhấn âm 1: WOR-uhn-tee.' },
  sustainable: { word: 'sustainable', ipa: '/səˈsteɪnəbəl/', pos: 'adjective', vi: 'Bền vững, thân thiện môi trường', example: 'Electric mobility is the future of sustainable transport.', tip: 'Nhấn âm 2: suh-STAY-nuh-buhl.' },
  alignment: { word: 'alignment', ipa: '/əˈlaɪnmənt/', pos: 'noun', vi: 'Sự thống nhất, đồng bộ mục tiêu', example: 'Let us make sure we have full alignment before launch.', tip: 'Nhấn âm 2: uh-LINE-muhnt.' },
  showroom: { word: 'showroom', ipa: '/ˈʃoʊruːm/', pos: 'noun', vi: 'Phòng trưng bày xe', example: 'Weekend foot traffic at our flagship showroom doubled.', tip: 'Tròn môi rõ âm /ʃ/ đầu: SHOH-room.' },
  colleague: { word: 'colleague', ipa: '/ˈkɑːliːɡ/', pos: 'noun', vi: 'Đồng nghiệp', example: 'Let me introduce you to my colleague from engineering.', tip: 'Nhấn âm 1: KAH-leeg (đừng nhầm với "college"!).' },
  comfortable: { word: 'comfortable', ipa: '/ˈkʌmfərtəbəl/', pos: 'adjective', vi: 'Thoải mái, êm ái', example: 'The rear seats are super comfortable on long trips.', tip: 'Người Mỹ đọc gọn 3 âm tiết: KUMF-ter-buhl!' },
};

export async function lookupDictionaryTerm(rawQuery, localVocabList = []) {
  const query = String(rawQuery || '').trim();
  if (!query) return null;
  const lower = query.toLowerCase();

  // 1. Exact or partial match in built-in EV/Curriculum vocabulary
  const localExact = (localVocabList || []).find((v) => String(v.word || '').toLowerCase() === lower);
  if (localExact) {
    return {
      word: localExact.word,
      ipa: localExact.ipa || '/.../',
      pos: localExact.pos || 'phrase',
      vi: localExact.vi || '',
      enDef: '',
      example: localExact.example || `Let us practice "${localExact.word}" in a real conversation.`,
      tip: localExact.tip || 'Nghe giọng Mỹ rồi đọc lại thật rõ âm cuối và trọng âm.',
      source: 'local',
    };
  }

  // 2. Match in extra executive dictionary
  if (EXTRA_EXEC_DICTIONARY[lower]) {
    return { ...EXTRA_EXEC_DICTIONARY[lower], enDef: '', source: 'local' };
  }

  // 3. Partial match in local vocab if single word
  const partialLocal = (localVocabList || []).find((v) => String(v.word || '').toLowerCase().includes(lower));

  // 4. Online Free Dictionary API for single English words (with short 3.5s timeout)
  const isSingleWord = /^[a-zA-Z'-]+$/.test(query);
  if (isSingleWord && typeof fetch === 'function') {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lower)}`, {
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        const entry = Array.isArray(data) ? data[0] : null;
        if (entry) {
          const phon = entry.phonetic || (entry.phonetics || []).find((p) => p.text)?.text || '/.../';
          const meaning = (entry.meanings || [])[0] || {};
          const defObj = (meaning.definitions || [])[0] || {};
          return {
            word: entry.word || query,
            ipa: phon,
            pos: meaning.partOfSpeech || 'word',
            vi: partialLocal && partialLocal.word.toLowerCase() === lower ? partialLocal.vi : '',
            enDef: defObj.definition || '',
            example: defObj.example || `I use the word "${entry.word || query}" confidently in English.`,
            tip: 'Nghe chuẩn giọng Mỹ, chú ý dấu nhấn (ˈ) trong phiên âm IPA rồi bấm Mic để chấm điểm!',
            source: 'api',
          };
        }
      }
    } catch (_) {
      // Graceful offline fallback below
    }
  }

  if (partialLocal) {
    return {
      word: partialLocal.word,
      ipa: partialLocal.ipa || '/.../',
      pos: partialLocal.pos || 'phrase',
      vi: partialLocal.vi || '',
      enDef: '',
      example: partialLocal.example || `Let us use "${partialLocal.word}" in context.`,
      tip: partialLocal.tip || 'Nghe giọng Mỹ và nhấn đúng trọng âm.',
      source: 'local',
    };
  }

  // 5. Universal custom phrase fallback — works for ANY English sentence or phrase!
  return {
    word: query,
    ipa: '/US Native Audio Ready/',
    pos: query.includes(' ') ? 'cụm từ / câu' : 'từ tiếng Anh',
    vi: 'Cụm từ anh tự nhập — sẵn sàng nghe mẫu giọng Mỹ & chấm phát âm ngay!',
    enDef: '',
    example: query.includes(' ') ? query : `Let us practice saying "${query}" clearly in American English.`,
    tip: 'Bấm 🔊 Nghe giọng Mỹ chậm (0.8x) rồi bấm 🎙 Nói để USpeak chấm điểm chuẩn xác từng từ!',
    source: 'custom',
  };
}

SHORT_VIDEO_CLIPS.push(...SHORT_VIDEO_CLIPS_EXTRA);
GRAMMAR_TUTOR_LESSONS.push(...GRAMMAR_TUTOR_LESSONS_EXTRA);
STUDY_SETS.push(...STUDY_SETS_EXTRA);
