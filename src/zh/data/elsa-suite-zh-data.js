// HuaSpeak Daily — Dữ liệu & Động cơ Phân tích Bộ tính năng kiểu ELSA cho Tiếng Trung Giản Thể (100% Hán tự + Pinyin + HSK 1–9)
import {
  ZH_SHORT_VIDEO_CLIPS_EXTRA,
  ZH_GRAMMAR_TUTOR_LESSONS_EXTRA,
  ZH_STUDY_SETS_EXTRA,
} from './elsa-suite-zh-expansion.js';

// ==================== 1. NHIỆM VỤ HÔM NAY ====================
export const ZH_DAILY_MISSIONS = [
  {
    id: 'tone',
    icon: '📖',
    title: 'Luyện 4 thanh điệu & âm zh / ch / sh / r',
    subtitle: 'Hoàn thành 1 câu luyện phát âm chuẩn Bắc Kinh',
    rewardGems: 5,
    rewardXp: 30,
    action: 'open-mission-tone',
  },
  {
    id: 'roleplay',
    icon: '🎭',
    title: 'Hoàn thành một cuộc trò chuyện bản xứ',
    subtitle: 'Tám chuyện thực chiến 1–1 cùng Cô Linh',
    rewardGems: 8,
    rewardXp: 45,
    action: 'open-mission-roleplay',
  },
  {
    id: 'grammar',
    icon: '📐',
    title: 'Luyện ngữ pháp HSK 3–4 bằng giọng nói',
    subtitle: 'Sửa 1 lỗi ngữ pháp người Việt hay mắc khi nói',
    rewardGems: 5,
    rewardXp: 30,
    action: 'open-mission-grammar',
  },
];

// ==================== 2. BỘ 6 CÔNG CỤ AI TIẾNG TRUNG ====================
export const ZH_AI_TOOLS_SUITE = [
  {
    id: 'speech-analyzer',
    title: 'Phân tích giọng nói tiếng Trung',
    desc: 'Nói tự do và chấm 5 trục: Thanh điệu, Lưu loát, Ngữ điệu, Ngữ pháp HSK, Từ vựng.',
    badge: 'MỚI',
    accent: 'violet',
    icon: '🎙',
  },
  {
    id: 'voice-coach',
    title: 'Điều chỉnh 4 thanh điệu',
    desc: 'Luyện phát âm rõ ràng từng thanh điệu, âm bật hơi z/c/s và zh/ch/sh.',
    badge: '',
    accent: 'cyan',
    icon: '🗣',
  },
  {
    id: 'dictionary',
    title: 'Từ điển luyện nói Hán tự',
    desc: 'Tra bất kỳ từ Hán tự, Pinyin hay nghĩa Việt nào → nghe chuẩn & chấm phát âm ngay.',
    badge: '',
    accent: 'blue',
    icon: '📚',
  },
  {
    id: 'short-videos',
    title: 'Video ngắn',
    desc: 'Xem tình huống giao tiếp đời thực tại Trung Quốc và nói lại câu đắt giá.',
    badge: 'BETA',
    accent: 'indigo',
    icon: '🎬',
  },
  {
    id: 'shadowing',
    title: 'Nói đuổi (Shadowing)',
    desc: 'Nói đuổi theo giọng Phổ thông 0.85x – 1.15x để luyện nhịp điệu & nhận chấm điểm ngay.',
    badge: '',
    accent: 'teal',
    icon: '⚡',
  },
  {
    id: 'meeting-recorder',
    title: 'Ghi âm hội thoại & Sửa lỗi nói',
    desc: 'Ghi âm nói tiếng Trung liên tục, chép Hán tự tự động & sửa lỗi chính tả, ngữ pháp.',
    badge: 'PRO',
    accent: 'amber',
    icon: '🎧',
  },
];

// ==================== 3. LỘ TRÌNH CHƯƠNG HỌC TRỌN BỘ HSK 1 → HSK 9 CHO VI ====================
export const ZH_CHAPTER_ROADMAP = [
  {
    id: 'zh-ch0',
    num: 0,
    level: 'HSK 1–2 · Nền Tảng',
    title: 'Nền Tảng 4 Thanh Điệu, Giao Tiếp Cơ Bản & Viết Chữ Hán',
    subtitle: '20 bài HSK 1–2 (600 từ · 30 từ/bài · 5 câu đọc/bài) + Ô điền 米字格 bút thuận cơ bản cho Vi',
    lessons: [
      { id: 'zh-c0-l1', type: 'Lộ trình HSK 1', typeKey: 'pronunciation', icon: '🌱', title: '10 Bài HSK 1 Nền Tảng (300 từ)', desc: '30 từ/bài · 5 câu đọc/bài · chào hỏi, gia đình, mua sắm', route: { tab: 'roadmap', hskLevel: 'hsk1' } },
      { id: 'zh-c0-l2', type: 'Lộ trình HSK 2', typeKey: 'pronunciation', icon: '🌿', title: '10 Bài HSK 2 Sơ Trung Cấp (300 từ)', desc: '30 từ/bài · 5 câu đọc/bài · 因为...所以..., 比, V+过, 虽然...', route: { tab: 'roadmap', hskLevel: 'hsk2' } },
      { id: 'zh-c0-l3', type: 'Từ vựng 1–2', typeKey: 'vocab', icon: '📘', title: 'Thẻ từ vựng & Tập viết nét HSK 1–2', desc: 'Nghe chuẩn, đọc chấm điểm & tập viết ô điền 米字格', route: { tab: 'vocab', hskLevel: 'hsk1' } },
      { id: 'zh-c0-l4', type: 'Lớp 1–1', typeKey: 'roleplay', icon: '👩‍🏫', title: 'Lớp 1–1 HSK 1–2 cùng Cô Linh', desc: 'Luyện mở miệng tự tin chuẩn 4 thanh điệu từ gốc', route: { tab: 'conversation', mode: 'classroom', hskLevel: 'hsk2' } },
    ],
  },
  {
    id: 'zh-ch1',
    num: 1,
    level: 'HSK 3 · Nền tảng',
    title: 'Chuẩn hóa 4 Thanh điệu & Giao tiếp Đời sống',
    subtitle: 'Nói trôi chảy khi mua sắm, gọi món, hỏi đường & trò chuyện hằng ngày',
    lessons: [
      { id: 'zh-c1-l1', type: 'Từ vựng', typeKey: 'vocab', icon: '📘', title: 'Từ vựng cốt lõi HSK 3–4 mỗi ngày', desc: 'Ôn thẻ Hán tự + Pinyin + phát âm chuẩn', route: { tab: 'vocab' } },
      { id: 'zh-c1-l2', type: 'Thanh điệu', typeKey: 'pronunciation', icon: '🔊', title: '4 thanh điệu & âm cong lưỡi zh/ch/sh', desc: 'Tách rõ thanh 2 và thanh 3 không bị nhầm nghĩa', route: { tab: 'pronunciation' } },
      { id: 'zh-c1-l3', type: 'Ngữ pháp', typeKey: 'grammar', icon: '📐', title: 'Tránh lỗi câu so sánh 比 & quá khứ 了', desc: 'Nói chuẩn ngay cấu trúc HSK 3 hay thi', route: { tool: 'grammar-tutor', idx: 0 } },
      { id: 'zh-c1-l4', type: 'Hội thoại', typeKey: 'roleplay', icon: '💬', title: 'Tám chuyện tự nhiên cùng Cô Linh', desc: 'Bắt chuyện đời sống như người bản xứ', route: { tab: 'conversation', mode: 'daily-native' } },
      { id: 'zh-c1-l5', type: 'Nói đuổi', typeKey: 'shadowing', icon: '⚡', title: 'Shadowing nhịp điệu Phổ thông', desc: 'Nói đuổi mượt mà từng cụm từ tự nhiên', route: { tool: 'shadowing', idx: 0 } },
      { id: 'zh-c1-l6', type: 'Video ngắn', typeKey: 'video', icon: '🎬', title: 'Gọi trà sữa & trò chuyện quán cà phê', desc: 'Nghe tình huống ngắn & lặp lại chuẩn ngữ điệu', route: { tool: 'short-videos', idx: 0 } },
    ],
  },
  {
    id: 'zh-ch2',
    num: 2,
    level: 'HSK 3 → HSK 4',
    title: 'Phản xạ Nghe-Nói & Diễn đạt Cảm xúc Tự nhiên',
    subtitle: 'Nghe hiểu không cần nhìn chữ, dùng thành thạo câu chữ 把 và từ nối HSK 4',
    lessons: [
      { id: 'zh-c2-l1', type: 'Nghe phản xạ', typeKey: 'listening', icon: '👂', title: 'Luyện nghe bỏ chữ giải mã bẫy HSK', desc: 'Nghe xong bật miệng trả lời lại ngay', route: { tab: 'conversation', mode: 'listening' } },
      { id: 'zh-c2-l2', type: 'Ngữ pháp', typeKey: 'grammar', icon: '📐', title: 'Câu chữ 把 & bổ ngữ kết quả 完/懂', desc: 'Cách diễn đạt chuẩn người Trung bản xứ', route: { tool: 'grammar-tutor', idx: 3 } },
      { id: 'zh-c2-l3', type: 'Lớp 1–1', typeKey: 'roleplay', icon: '👩‍🏫', title: 'Lớp học 1–1 trực tuyến cùng Cô Linh', desc: 'Thực hành sửa lỗi chính tả nói trực tiếp', route: { tab: 'conversation', mode: 'classroom' } },
      { id: 'zh-c2-l4', type: 'Video ngắn', typeKey: 'video', icon: '🎬', title: 'Mua sắm, hỏi giảm giá & đổi size', desc: 'Nói câu mặc cả khéo léo cực tự nhiên', route: { tool: 'short-videos', idx: 2 } },
      { id: 'zh-c2-l5', type: 'Phân tích AI', typeKey: 'analyzer', icon: '🎙', title: 'Bài nói 30 giây: Giới thiệu sở thích & gia đình', desc: 'Chấm điểm 5 trục & đo trình độ HSK thực tế', route: { tool: 'speech-analyzer', idx: 0 } },
      { id: 'zh-c2-l6', type: 'Ghi âm nói', typeKey: 'meeting', icon: '🎧', title: 'Ghi âm kể chuyện 1 ngày của chị', desc: 'Chép Hán tự tự động & sửa lỗi câu chữ', route: { tool: 'meeting-recorder' } },
    ],
  },
  {
    id: 'zh-ch3',
    num: 3,
    level: 'HSK 4 · Tự tin',
    title: 'Giao tiếp Công sở, Du lịch & Kể chuyện Lưu loát',
    subtitle: 'Diễn đạt quan điểm mạch lạc với 虽然...但是..., 不仅...而且... và tốc độ bản xứ',
    lessons: [
      { id: 'zh-c3-l1', type: 'Ngữ pháp', typeKey: 'grammar', icon: '📐', title: 'Cặp từ nối HSK 4: 虽然...但是... / 因为...所以...', desc: 'Nói câu ghép dài mạch lạc không bị cụt', route: { tool: 'grammar-tutor', idx: 6 } },
      { id: 'zh-c3-l2', type: 'Nói đuổi', typeKey: 'shadowing', icon: '⚡', title: 'Shadowing tốc độ 1.15x bản xứ', desc: 'Bắt kịp tốc độ nói tự nhiên của người Trung', route: { tool: 'shadowing', idx: 4 } },
      { id: 'zh-c3-l3', type: 'Nhập vai', typeKey: 'roleplay', icon: '🎭', title: 'Nhập vai tình huống thực tế HSK 4', desc: 'Xử lý hẹn lịch, đặt phòng & trao đổi công việc', route: { tab: 'conversation', mode: 'scenarios' } },
      { id: 'zh-c3-l4', type: 'Video ngắn', typeKey: 'video', icon: '🎬', title: 'Hẹn bạn cuối tuần & bàn kế hoạch du lịch', desc: 'Nói mượt các tiểu từ ngữ khí 吧 / 呀 / 嘛', route: { tool: 'short-videos', idx: 4 } },
      { id: 'zh-c3-l5', type: 'Game vượt ải', typeKey: 'pronunciation', icon: '🎮', title: 'Game nói chuẩn thanh điệu qua màn', desc: 'Đọc chuẩn ≥ 80% mới mở khóa màn tiếp theo', route: { tab: 'conversation', mode: 'game' } },
      { id: 'zh-c3-l6', type: 'Phân tích AI', typeKey: 'analyzer', icon: '🎙', title: 'Đánh giá đầu ra nói lưu loát HSK 4', desc: 'Nói tự do 45 giây & nhận đánh giá 5 trục', route: { tool: 'speech-analyzer', idx: 3 } },
    ],
  },
  {
    id: 'zh-ch4',
    num: 4,
    level: 'HSK 5 · Trung Cao Cấp',
    title: 'Trình Bày Quan Điểm, Hiệu Suất & Thành Ngữ HSK 5',
    subtitle: '10 bài · 300 từ · 30 từ/bài · 5 câu đọc/bài · Làm chủ 与其...不如..., 随着..., 一举两得',
    lessons: [
      { id: 'zh-c4-l1', type: 'Từ vựng HSK 5', typeKey: 'vocab', icon: '📘', title: '300 Từ vựng cốt lõi & Thành ngữ HSK 5', desc: '30 từ/bài · 效率 · 平衡 · 针对 · 趋势 · 循序渐进', route: { tab: 'vocab', hskLevel: 'hsk5' } },
      { id: 'zh-c4-l2', type: 'Lộ trình HSK 5', typeKey: 'pronunciation', icon: '🗺', title: '10 Bài chuyên sâu HSK 5 cho Vi', desc: '30 từ & 5 câu đọc mỗi bài · hợp tác & xu hướng', route: { tab: 'roadmap', hskLevel: 'hsk5' } },
      { id: 'zh-c4-l3', type: 'Lớp 1–1', typeKey: 'roleplay', icon: '👩‍🏫', title: 'Lớp 1–1 HSK 5: Trình bày quan điểm trong họp', desc: 'Thực hành 与其...不如... cùng Cô Linh', route: { tab: 'conversation', mode: 'classroom', hskLevel: 'hsk5' } },
      { id: 'zh-c4-l4', type: 'Nghe HSK 5', typeKey: 'listening', icon: '👂', title: 'Nghe ẩn chữ giải mã bẫy HSK 5', desc: 'Bắt đúng ý chính trong câu ghép dài', route: { tab: 'conversation', mode: 'listening', hskLevel: 'hsk5' } },
    ],
  },
  {
    id: 'zh-ch5',
    num: 5,
    level: 'HSK 6 · Cao Cấp',
    title: 'Tranh Luận Sắc Bén, Ngoại Giao & Thành Ngữ 4 Chữ',
    subtitle: '10 bài · 300 từ · 30 từ/bài · 5 câu đọc/bài · Làm chủ 固然...然而..., 权衡利弊, 精益求精',
    lessons: [
      { id: 'zh-c5-l1', type: 'Từ vựng HSK 6', typeKey: 'vocab', icon: '📙', title: '300 Từ vựng & Thành ngữ đắt giá HSK 6', desc: '30 từ/bài · 毋庸置疑 · 口碑 · 权衡 · 精益求精', route: { tab: 'vocab', hskLevel: 'hsk6' } },
      { id: 'zh-c5-l2', type: 'Lộ trình HSK 6', typeKey: 'pronunciation', icon: '🗺', title: '10 Bài chuyên sâu HSK 6 cho Vi', desc: '30 từ & 5 câu đọc mỗi bài · phản biện & khủng hoảng', route: { tab: 'roadmap', hskLevel: 'hsk6' } },
      { id: 'zh-c5-l3', type: 'Lớp 1–1', typeKey: 'roleplay', icon: '👩‍🏫', title: 'Lớp 1–1 HSK 6: Phản biện chiến lược thương hiệu', desc: 'Luyện lập luận chặt chẽ cùng Cô Linh', route: { tab: 'conversation', mode: 'classroom', hskLevel: 'hsk6' } },
      { id: 'zh-c5-l4', type: 'Game HSK 6', typeKey: 'pronunciation', icon: '🎮', title: 'Vượt ải đọc chuẩn câu tranh luận HSK 6', desc: 'Chấm điểm thanh điệu F0 ≥ 82% để qua màn', route: { tab: 'conversation', mode: 'game', hskLevel: 'hsk6' } },
    ],
  },
  {
    id: 'zh-ch6',
    num: 6,
    level: 'HSK 7 · Chuyên Sâu',
    title: 'Thương Mại, Chuỗi Cung Ứng, AI & Pháp Lý Hợp Đồng',
    subtitle: '10 bài · 300 từ (30 từ/bài · 5 câu đọc/bài) · 2 lớp 1–1 · 3 kịch bản nhập vai đa lượt',
    lessons: [
      { id: 'zh-c6-l1', type: 'Từ vựng HSK 7', typeKey: 'vocab', icon: '🏛', title: '300 Từ vựng & Thành ngữ thương mại HSK 7', desc: '30 từ/bài · 纵观 · 赋能 · 迭代 · 溯源 · 权责分明', route: { tab: 'vocab', hskLevel: 'hsk7' } },
      { id: 'zh-c6-l2', type: 'Lộ trình HSK 7', typeKey: 'pronunciation', icon: '🗺', title: '10 Bài Chuyên Sâu HSK 7 (HSK 3.0)', desc: '30 từ & 5 câu đọc mỗi bài · AI, hợp đồng & dữ liệu', route: { tab: 'roadmap', hskLevel: 'hsk7' } },
      { id: 'zh-c6-l3', type: 'Lớp 1–1 HSK 7', typeKey: 'roleplay', icon: '👩‍🏫', title: '2 Lớp 1–1: Đàm phán & Chuyển đổi số AI', desc: '3 kịch bản nhập vai đa lượt thực chiến cùng Cô Linh', route: { tab: 'conversation', mode: 'classroom', hskLevel: 'hsk7' } },
      { id: 'zh-c6-l4', type: 'Nghe & Game 7', typeKey: 'listening', icon: '🎧', title: '4 Bài nghe & 10 ải Game HSK 7', desc: 'Chấm chuẩn thanh điệu & nhịp báo cáo ≥ 83%', route: { tab: 'conversation', mode: 'listening', hskLevel: 'hsk7' } },
    ],
  },
  {
    id: 'zh-ch7',
    num: 7,
    level: 'HSK 8 · Điều Hành & Học Thuật',
    title: 'Diễn Thuyết, Xử Lý Khủng Hoảng & Hùng Biện Học Thuật',
    subtitle: '10 bài · 300 từ (30 từ/bài · 5 câu đọc/bài) · 2 lớp 1–1 · 3 kịch bản hội nghị',
    lessons: [
      { id: 'zh-c7-l1', type: 'Từ vựng HSK 8', typeKey: 'vocab', icon: '🎙', title: '300 Từ học thuật & Thành ngữ điều hành HSK 8', desc: '30 từ/bài · 高屋建瓴 · 运筹帷幄 · 实证 · 公信力', route: { tab: 'vocab', hskLevel: 'hsk8' } },
      { id: 'zh-c7-l2', type: 'Lộ trình HSK 8', typeKey: 'pronunciation', icon: '🗺', title: '10 Bài Điều Hành & Học Thuật HSK 8', desc: '30 từ & 5 câu đọc mỗi bài · tài chính, luật & thẩm mỹ', route: { tab: 'roadmap', hskLevel: 'hsk8' } },
      { id: 'zh-c7-l3', type: 'Lớp 1–1 HSK 8', typeKey: 'roleplay', icon: '👩‍🏫', title: '2 Lớp 1–1: Hội nghị thượng đỉnh & Khủng hoảng', desc: 'Đối thoại bàn tròn, xử lý PR & tranh luận AI', route: { tab: 'conversation', mode: 'classroom', hskLevel: 'hsk8' } },
      { id: 'zh-c7-l4', type: 'Nhập vai 8', typeKey: 'roleplay', icon: '🎮', title: '3 Nhập vai đa lượt & 10 ải Game HSK 8', desc: 'Chấm nhịp diễn thuyết & lập luận ≥ 84%', route: { tab: 'conversation', mode: 'scenarios', hskLevel: 'hsk8' } },
    ],
  },
  {
    id: 'zh-ch8',
    num: 8,
    level: 'HSK 9 · Đỉnh Cao Bản Xứ',
    title: 'Văn Ngôn, Ẩn Ý Ngoại Giao & Phiên Dịch 信达雅',
    subtitle: '10 bài · 300 từ (30 từ/bài · 5 câu đọc/bài) · 2 lớp 1–1 VIP · 3 kịch bản C2',
    lessons: [
      { id: 'zh-c8-l1', type: 'Từ vựng HSK 9', typeKey: 'vocab', icon: '👑', title: '300 Từ Văn ngôn & Điển cố tinh hoa HSK 9', desc: '30 từ/bài · 抑或 · 岂非 · 弦外之音 · 留白 · 信达雅', route: { tab: 'vocab', hskLevel: 'hsk9' } },
      { id: 'zh-c8-l2', type: 'Lộ trình HSK 9', typeKey: 'pronunciation', icon: '🗺', title: '10 Bài Đỉnh Cao Tinh Thông HSK 9', desc: '30 từ & 5 câu đọc mỗi bài · triết lý & dịch thuật', route: { tab: 'roadmap', hskLevel: 'hsk9' } },
      { id: 'zh-c8-l3', type: 'Lớp 1–1 VIP', typeKey: 'roleplay', icon: '👩‍🏫', title: '2 Lớp 1–1 VIP: Ngoại giao & Phiên dịch 信达雅', desc: 'Bàn trà Chủ tịch & nghệ thuật nói 绵里藏针', route: { tab: 'conversation', mode: 'classroom', hskLevel: 'hsk9' } },
      { id: 'zh-c8-l4', type: 'Thử thách 9', typeKey: 'pronunciation', icon: '🏆', title: '3 Nhập vai C2 & 10 ải Game HSK 9', desc: 'Chấm chuẩn phát thanh viên & đỉnh cao C2 ≥ 86%', route: { tab: 'conversation', mode: 'game', hskLevel: 'hsk9' } },
    ],
  },
];

// ==================== 4. GIA SƯ NGỮ PHÁP NÓI HSK 3–4 ====================
export const ZH_GRAMMAR_TUTOR_LESSONS = [
  {
    id: 'zgram-1',
    category: 'Câu so sánh 比',
    level: 'HSK 3',
    title: 'Không dùng "很" trong câu so sánh 比',
    wrongExample: '今天比昨天很热。',
    correctSentence: '今天比昨天热得多。',
    pinyin: 'Jīntiān bǐ zuótiān rè de duō.',
    ruleVi: 'Trong câu so sánh A 比 B + Tính từ, tuyệt đối KHÔNG dùng 很/非常 trước tính từ. Muốn nhấn mạnh "hơn nhiều", hãy đặt 得多 hoặc 多了 ở phía sau!',
    viMeaning: 'Hôm nay nóng hơn hôm qua nhiều.',
  },
  {
    id: 'zgram-2',
    category: 'Phủ định 不 vs 没',
    level: 'HSK 3',
    title: 'Dùng 没 (không dùng 不) cho việc đã xảy ra',
    wrongExample: '昨天我不去超市买水果。',
    correctSentence: '昨天我没去超市买水果。',
    pinyin: 'Zuótiān wǒ méi qù chāoshì mǎi shuǐguǒ.',
    ruleVi: 'Phủ định hành động trong quá khứ (có 昨天, 刚才, 上周...) luôn dùng 没 / 没有, KHÔNG dùng 不 và KHÔNG thêm 了 ở cuối câu.',
    viMeaning: 'Hôm qua tôi đã không đi siêu thị mua trái cây.',
  },
  {
    id: 'zgram-3',
    category: 'Trật tự thời gian',
    level: 'HSK 3',
    title: 'Đặt địa điểm & thời gian TRƯỚC động từ',
    wrongExample: '我喝咖啡在那个咖啡馆每天。',
    correctSentence: '我每天都在那个咖啡馆喝咖啡。',
    pinyin: 'Wǒ měitiān dōu zài nàge kāfēiguǎn hē kāfēi.',
    ruleVi: 'Tiếng Trung đi theo thứ tự: Chủ ngữ + Thời gian + Địa điểm (在...) + Hành động. Không đặt "在..." ra cuối câu như tiếng Việt!',
    viMeaning: 'Mỗi ngày tôi đều uống cà phê ở quán cà phê đó.',
  },
  {
    id: 'zgram-4',
    category: 'Câu chữ 把',
    level: 'HSK 3',
    title: 'Dùng câu chữ 把 khi xử lý xong một việc',
    wrongExample: '我把作业做。',
    correctSentence: '我已经把作业做完了。',
    pinyin: 'Wǒ yǐjīng bǎ zuòyè zuò wán le.',
    ruleVi: 'Sau động từ trong câu chữ 把 luôn cần thành phần kết quả (như 完, 好, 干净, 放在桌上...) để diễn tả sự thay đổi trọn vẹn.',
    viMeaning: 'Tôi đã làm xong bài tập rồi.',
  },
  {
    id: 'zgram-5',
    category: 'Bổ ngữ kết quả',
    level: 'HSK 3',
    title: 'Dùng 听懂 / 看懂 thay vì chỉ nói 听',
    wrongExample: '老师说得太快，我不听。',
    correctSentence: '老师说得太快，我没听懂。',
    pinyin: 'Lǎoshī shuō de tài kuài, wǒ méi tīngdǒng.',
    ruleVi: '"听" chỉ là hành động nghe, còn "听懂" mới là "nghe hiểu", "没听懂" là "nghe chưa hiểu". Nói câu này khi giao tiếp cực tự nhiên!',
    viMeaning: 'Cô giáo nói nhanh quá, tôi nghe chưa hiểu.',
  },
  {
    id: 'zgram-6',
    category: 'Cấu trúc 是...的',
    level: 'HSK 3',
    title: 'Nhấn mạnh thời gian/cách thức quá khứ với 是...的',
    wrongExample: '我坐飞机来上海昨天。',
    correctSentence: '我是昨天坐飞机来上海的。',
    pinyin: 'Wǒ shì zuótiān zuò fēijī lái Shànghǎi de.',
    ruleVi: 'Khi việc đã xảy ra rồi và muốn nhấn mạnh "khi nào / bằng cách nào / ở đâu", hãy kẹp thông tin đó vào khung 是 ... 的.',
    viMeaning: 'Tôi đến Thượng Hải bằng máy bay vào hôm qua đấy.',
  },
  {
    id: 'zgram-7',
    category: 'Câu ghép HSK 4',
    level: 'HSK 4',
    title: 'Dùng trọn cặp 虽然...但是... (Tuy... nhưng...)',
    wrongExample: '虽然中文有点难，我很喜欢学。',
    correctSentence: '虽然中文有点难，但是我觉得很有意思。',
    pinyin: 'Suīrán Zhōngwén yǒudiǎn nán, dànshì wǒ juéde hěn yǒu yìsi.',
    ruleVi: 'Trong tiếng Trung, hễ mở đầu bằng 虽然 (tuy rằng) thì vế sau đi kèm 但是 hoặc 可是 (nhưng mà) giúp câu nghe chuẩn HSK 4 ngay!',
    viMeaning: 'Tuy tiếng Trung hơi khó một chút nhưng tôi thấy rất thú vị.',
  },
  {
    id: 'zgram-8',
    category: 'Lượng từ chuẩn',
    level: 'HSK 3',
    title: 'Không phải cái gì cũng dùng 个',
    wrongExample: '我想买两个衣服和两个杯咖啡。',
    correctSentence: '我想买两件衣服和两杯咖啡。',
    pinyin: 'Wǒ xiǎng mǎi liǎng jiàn yīfu hé liǎng bēi kāfēi.',
    ruleVi: 'Quần áo dùng lượng từ 件 (jiàn), đồ uống dùng 杯 (bēi) — tuyệt đối không nói "个杯"! Và số 2 trước lượng từ đọc là 两 (liǎng), không dùng 二.',
    viMeaning: 'Tôi muốn mua hai bộ quần áo và hai ly cà phê.',
  },
  {
    id: 'zgram-9',
    category: 'Cấu trúc 不仅...而且...',
    level: 'HSK 4',
    title: 'Khen tinh tế bằng 不仅...而且... (Không chỉ... mà còn...)',
    wrongExample: '这家店菜好吃，服务也好。',
    correctSentence: '这家店的菜不仅好吃，而且服务特别周到。',
    pinyin: 'Zhè jiā diàn de cài bùjǐn hǎochī, érqiě fúwù tèbié zhōudào.',
    ruleVi: 'Cặp từ nối 不仅...而且... giúp chị nâng cấp câu đơn bình thường thành câu HSK 4 mượt mà như người bản xứ.',
    viMeaning: 'Món ăn quán này không chỉ ngon mà phục vụ còn cực kỳ chu đáo.',
  },
  {
    id: 'zgram-10',
    category: 'Giao tiếp lịch sự HSK 4',
    level: 'HSK 4',
    title: 'Nhờ vả khéo léo với 麻烦你帮我...',
    wrongExample: '你帮我发一下那个文件。',
    correctSentence: '麻烦你帮我把那个文件发一下，谢谢！',
    pinyin: 'Máfan nǐ bāng wǒ bǎ nàge wénjiàn fā yíxià, xièxie!',
    ruleVi: 'Thêm 麻烦你 (làm phiền bạn) + 一下 (một chút) khiến câu nhờ vả vừa ấm áp, lịch sự, vừa chuẩn văn hóa giao tiếp Trung Quốc.',
    viMeaning: 'Làm phiền bạn gửi giúp mình tài liệu đó một chút nhé, cảm ơn nhiều!',
  },
];

// ==================== 5. VIDEO NGẮN TIẾNG TRUNG (BETA) ====================
export const ZH_SHORT_VIDEO_CLIPS = [
  {
    id: 'zvid-1',
    tag: 'Quán Trà sữa · Đời sống',
    duration: '0:16',
    sceneEmoji: '🧋✨',
    bgGradient: 'linear-gradient(135deg, #1E3A8A 0%, #312E81 55%, #0F172A 100%)',
    speaker: 'Nhân viên quán · Thượng Hải',
    contextVi: 'Chị gọi trà sữa tại quán, nhân viên hỏi độ ngọt và mức đá.',
    setupLine: '你好！请问这杯奶茶要几分糖，去冰还是少冰？',
    setupPinyin: 'Nǐ hǎo! Qǐngwèn zhè bēi nǎichá yào jǐ fēn táng, qù bīng háishi shǎo bīng?',
    setupVi: 'Chào chị! Cho hỏi ly trà sữa này chị uống mấy phần đường, không đá hay ít đá ạ?',
    targetPhrase: '麻烦给我三分糖、少冰，谢谢！',
    pinyin: 'Máfan gěi wǒ sānfēn táng, shǎo bīng, xièxie!',
    targetVi: 'Làm phiền cho mình 30% đường, ít đá nhé, cảm ơn!',
    tipVi: 'Nhấn nhẹ ở "三分糖" (sānfēn táng) và "少冰" (shǎo bīng) — cụm này dùng siêu phổ biến ở Trung Quốc!',
  },
  {
    id: 'zvid-2',
    tag: 'Nhà hàng · Gọi món',
    duration: '0:18',
    sceneEmoji: '🍜🥢',
    bgGradient: 'linear-gradient(135deg, #0F766E 0%, #1E3A8A 60%, #0B1120 100%)',
    speaker: 'Phục vụ · Bắc Kinh',
    contextVi: 'Vào nhà hàng Trung Hoa và muốn hỏi món ngon nổi tiếng nhất của quán.',
    setupLine: '欢迎光临！请问两位想点些什么菜？',
    setupPinyin: 'Huānyíng guānglín! Qǐngwèn liǎng wèi xiǎng diǎn xiē shénme cài?',
    setupVi: 'Hoan nghênh quý khách! Hai vị muốn gọi món gì ạ?',
    targetPhrase: '你们这里有什么招牌菜，可以推荐一下吗？',
    pinyin: 'Nǐmen zhèlǐ yǒu shénme zhāopáicài, kěyǐ tuījiàn yíxià ma?',
    targetVi: 'Ở đây có món đặc trưng nào không, giới thiệu giúp mình một chút được không?',
    tipVi: 'Từ 招牌菜 (zhāopáicài = món tủ của quán) nghe cực kỳ sành tiếng Trung!',
  },
  {
    id: 'zvid-3',
    tag: 'Mua sắm · Thử đồ',
    duration: '0:17',
    sceneEmoji: '👗🛍️',
    bgGradient: 'linear-gradient(135deg, #4338CA 0%, #1D4ED8 55%, #0F172A 100%)',
    speaker: 'Chủ shop · Hàng Châu',
    contextVi: 'Chị ưng một chiếc váy và muốn thử cỡ nhỏ hơn, hỏi xem có màu khác không.',
    setupLine: '美女，这件裙子特别适合你，要不要试穿一下？',
    setupPinyin: 'Měinǚ, zhè jiàn qúnzi tèbié shìhé nǐ, yào bú yào shìchuān yíxià?',
    setupVi: 'Chị đẹp ơi, chiếc váy này hợp chị lắm, chị có muốn thử không ạ?',
    targetPhrase: '很好看，请问有小一号的吗？还有别的颜色吗？',
    pinyin: 'Hěn hǎokàn, qǐngwèn yǒu xiǎo yī hào de ma? Hái yǒu bié de yánsè ma?',
    targetVi: 'Đẹp quá, cho mình hỏi có cỡ nhỏ hơn một size không? Còn màu khác nữa không?',
    tipVi: 'Chú ý biến điệu của 一 trong "小一号" (xiǎo yī hào) và bật nhẹ 吗 ở cuối câu hỏi.',
  },
  {
    id: 'zvid-4',
    tag: 'Tám chuyện · Cuối tuần',
    duration: '0:15',
    sceneEmoji: '☕️🌿',
    bgGradient: 'linear-gradient(135deg, #3730A3 0%, #6D28D9 55%, #0F172A 100%)',
    speaker: 'Cô Linh · Bạn thân',
    contextVi: 'Bạn Trung Quốc hỏi cuối tuần chị có kế hoạch gì vui không.',
    setupLine: '周末快到了，你打算怎么安排呀？',
    setupPinyin: 'Zhōumò kuài dào le, nǐ dǎsuàn zěnme ānpái ya?',
    setupVi: 'Sắp cuối tuần rồi, chị định sắp xếp đi đâu chơi đấy?',
    targetPhrase: '我想和家人一起去逛逛街，再吃顿好吃的。',
    pinyin: 'Wǒ xiǎng hé jiārén yìqǐ qù guàngguang jiē, zài chī dùn hǎochī de.',
    targetVi: 'Mình muốn đi dạo phố cùng gia đình rồi ăn một bữa thật ngon.',
    tipVi: 'Lặp động từ "逛逛街" (guàngguang jiē = đi dạo chơi thư giãn) nghe mềm mại và cực tự nhiên!',
  },
  {
    id: 'zvid-5',
    tag: 'Hẹn lịch · Công việc',
    duration: '0:16',
    sceneEmoji: '📅🤝',
    bgGradient: 'linear-gradient(135deg, #1E40AF 0%, #0369A1 55%, #0B1120 100%)',
    speaker: 'Đồng nghiệp · Thâm Quyến',
    contextVi: 'Chốt giờ gặp mặt gọn gàng, lịch sự trong công việc.',
    setupLine: '那我们明天下午三点开会，你看方便吗？',
    setupPinyin: 'Nà wǒmen míngtiān xiàwǔ sān diǎn kāihuì, nǐ kàn fāngbiàn ma?',
    setupVi: 'Vậy 3 giờ chiều mai chúng ta họp nhé, chị thấy có tiện không?',
    targetPhrase: '没问题，明天下午三点见，到时候我准时到。',
    pinyin: 'Méi wèntí, míngtiān xiàwǔ sān diǎn jiàn, dàoshíhou wǒ zhǔnshí dào.',
    targetVi: 'Không vấn đề gì, hẹn 3 giờ chiều mai nhé, đến lúc đó mình sẽ có mặt đúng giờ.',
    tipVi: 'Đọc rõ âm cong lưỡi "准时" (zhǔnshí = đúng giờ) để tạo ấn tượng chuyên nghiệp.',
  },
  {
    id: 'zvid-6',
    tag: 'Du lịch · Hỏi đường',
    duration: '0:15',
    sceneEmoji: '✈️🚇',
    bgGradient: 'linear-gradient(135deg, #0E7490 0%, #1D4ED8 60%, #0B1120 100%)',
    speaker: 'Người dân · Trạm tàu điện',
    contextVi: 'Hỏi đường ra ga tàu điện ngầm gần nhất khi đi du lịch Trung Quốc.',
    setupLine: '你好，需要帮忙吗？你要去哪里？',
    setupPinyin: 'Nǐ hǎo, xūyào bāngmáng ma? Nǐ yào qù nǎlǐ?',
    setupVi: 'Chào chị, có cần giúp gì không? Chị muốn đi đâu ạ?',
    targetPhrase: '请问最近的地铁站怎么走？走路大概要几分钟？',
    pinyin: 'Qǐngwèn zuìjìn de dìtiězhàn zěnme zǒu? Zǒulù dàgài yào jǐ fēnzhōng?',
    targetVi: 'Cho hỏi ga tàu điện ngầm gần nhất đi thế nào ạ? Đi bộ khoảng mấy phút?',
    tipVi: 'Cụm "请问...怎么走" là câu thần chú đi khắp Trung Quốc không bao giờ sợ lạc!',
  },
];

// ==================== 6. NÓI ĐUỔI TIẾNG TRUNG (SHADOWING) ====================
export const ZH_SHADOWING_PACKS = [
  {
    id: 'zsh-1',
    level: 'HSK 3',
    tag: 'Chào hỏi tự nhiên',
    text: '好久不见，你最近过得怎么样？',
    pinyin: 'Hǎojiǔ bújiàn, nǐ zuìjìn guò de zěnmeyàng?',
    vi: 'Lâu rồi không gặp, dạo này bạn sống thế nào?',
    focus: 'Biến điệu thanh 3: 好久 (háojiǔ) · Nhịp mềm mại ở 怎么样',
  },
  {
    id: 'zsh-2',
    level: 'HSK 3',
    tag: 'Đời sống hằng ngày',
    text: '今天天气真舒服，我们出去散散步吧。',
    pinyin: 'Jīntiān tiānqì zhēn shūfu, wǒmen chūqù sànsanbù ba.',
    vi: 'Thời tiết hôm nay dễ chịu thật, tụi mình ra ngoài đi dạo nhé.',
    focus: 'Đọc thanh nhẹ tự nhiên ở 舒服 (shūfu) và 散散步 (sànsanbù)',
  },
  {
    id: 'zsh-3',
    level: 'HSK 3',
    tag: 'Cảm ơn & Lịch sự',
    text: '真不好意思，让你久等了，路上有点堵车。',
    pinyin: 'Zhēn bù hǎoyìsi, ràng nǐ jiǔ děng le, lùshang yǒudiǎn dǔchē.',
    vi: 'Thật ngại quá, để bạn đợi lâu rồi, trên đường hơi kẹt xe chút.',
    focus: 'Cụm "不好意思" nói nhanh, ấm áp kiểu bản xứ',
  },
  {
    id: 'zsh-4',
    level: 'HSK 4',
    tag: 'Diễn đạt quan điểm',
    text: '我觉得只要每天坚持练习十五分钟，口语一定会越来越流利。',
    pinyin: 'Wǒ juéde zhǐyào měitiān jiānchí liànxí shíwǔ fēnzhōng, kǒuyǔ yídìng huì yuèláiyuè liúlì.',
    vi: 'Mình thấy chỉ cần kiên trì luyện 15 phút mỗi ngày, khẩu ngữ chắc chắn sẽ ngày càng trôi chảy.',
    focus: 'Cấu trúc HSK 4 "只要...一定..." · Ngắt hơi tự nhiên sau 十五分钟',
  },
  {
    id: 'zsh-5',
    level: 'HSK 4',
    tag: 'Công việc & Hợp tác',
    text: '这个方案看起来不错，我们再确认一下细节就可以了。',
    pinyin: 'Zhège fāngàn kàn qǐlái búcuò, wǒmen zài quèrèn yíxià xìjié jiù kěyǐ le.',
    vi: 'Phương án này trông ổn đấy, chúng ta xác nhận lại chi tiết một chút là được rồi.',
    focus: 'Bật rõ âm bật hơi q trong 起来 (qǐlái) & 确认 (quèrèn)',
  },
  {
    id: 'zsh-6',
    level: 'HSK 4',
    tag: 'Bản xứ 1.15x',
    text: '没关系，慢慢来，最重要的是敢开口说出来。',
    pinyin: 'Méi guānxi, mànmàn lái, zuì zhòngyào de shì gǎn kāikǒu shuō chūlái.',
    vi: 'Không sao đâu, cứ từ từ thôi, quan trọng nhất là dám mở miệng nói ra.',
    focus: 'Nhấn mạnh 慢慢来 và 敢开口 · Ngữ điệu khích lệ trầm ấm',
  },
];

// ==================== 7. ĐỀ TÀI PHÂN TÍCH GIỌNG NÓI 5 TRỤC ====================
export const ZH_SPEECH_ANALYZER_PROMPTS = [
  {
    id: 'zsa-1',
    tag: 'HSK 3 · Giới thiệu',
    title: 'Giới thiệu bản thân & sở thích (30 giây)',
    promptZh: '请你用中文介绍一下自己、平时喜欢做什么，以及为什么想学好中文。',
    promptPinyin: 'Qǐng nǐ yòng Zhōngwén jièshào yíxià zìjǐ, píngshí xǐhuan zuò shénme, yǐjí wèishénme xiǎng xuéhǎo Zhōngwén.',
    promptVi: 'Hãy nói tự do bằng tiếng Trung: giới thiệu tên, sở thích hằng ngày và lý do chị muốn nói giỏi tiếng Trung.',
    hintStarters: ['大家好，我叫…', '平时我特别喜欢…', '我学中文是因为…'],
    sampleNative: '大家好！平时我喜欢喝咖啡、旅游和看电影。我每天都坚持练习中文口语，希望以后去中国旅游和交流的时候可以更加自信、自然。',
    samplePinyin: 'Dàjiā hǎo! Píngshí wǒ xǐhuan hē kāfēi, lǚyóu hé kàn diànyǐng. Wǒ měitiān dōu jiānchí liànxí Zhōngwén kǒuyǔ, xīwàng yǐhòu qù Zhōngguó lǚyóu hé jiāoliú de shíhou kěyǐ gèngjiā zìxìn, zìrán.',
  },
  {
    id: 'zsa-2',
    tag: 'Đời sống · Cuối tuần',
    title: 'Kể về một ngày cuối tuần lý tưởng của chị',
    promptZh: '周末你一般怎么度过？有没有最喜欢和家人一起做的事情？',
    promptPinyin: 'Zhōumò nǐ yìbān zěnme dùguò? Yǒu méiyǒu zuì xǐhuan hé jiārén yìqǐ zuò de shìqing?',
    promptVi: 'Kể tự nhiên cuối tuần chị thường làm gì và thích làm điều gì nhất cùng gia đình.',
    hintStarters: ['到了周末，我喜欢…', '我们一家人经常…', '我觉得这样特别放松…'],
    sampleNative: '到了周末，我最喜欢睡到自然醒，然后和家人一起吃早饭、逛逛街或者找一家安静的咖啡馆聊聊天，感觉特别放松。',
    samplePinyin: 'Dào le zhōumò, wǒ zuì xǐhuan shuì dào zìrán xǐng, ránhòu hé jiārén yìqǐ chī zǎofàn, guàngguang jiē huòzhě zhǎo yì jiā ānjìng de kāfēiguǎn liáoliao tiān, gǎnjué tèbié fàngsōng.',
  },
  {
    id: 'zsa-3',
    tag: 'HSK 4 · Du lịch',
    title: 'Thành phố Trung Quốc chị muốn ghé thăm nhất',
    promptZh: '如果有机会去中国旅游，你最想去哪个城市？想吃什么美食？',
    promptPinyin: 'Rúguǒ yǒu jīhuì qù Zhōngguó lǚyóu, nǐ zuì xiǎng qù nǎge chéngshì? Xiǎng chī shénme měishí?',
    promptVi: 'Chia sẻ thành phố Trung Quốc chị muốn đến nhất, muốn thăm cảnh đẹp và thưởng thức món ngon nào.',
    hintStarters: ['如果有机会，我最想去…', '因为那里的风景不仅…而且…', '我还特别想尝尝…'],
    sampleNative: '如果有机会去中国旅游，我最想去上海和杭州。那里不仅风景很美，而且有很多地道的美食，我还想用中文和当地人聊聊天。',
    samplePinyin: 'Rúguǒ yǒu jīhuì qù Zhōngguó lǚyóu, wǒ zuì xiǎng qù Shànghǎi hé Hángzhōu. Nàlǐ bùjǐn fēngjǐng hěn měi, érqiě yǒu hěnduō dìdào de měishí, wǒ hái xiǎng yòng Zhōngwén hé dāngdìrén liáoliao tiān.',
  },
  {
    id: 'zsa-4',
    tag: 'HSK 4 · Chia sẻ',
    title: 'Bí quyết giữ thói quen học mỗi ngày',
    promptZh: '你是怎么坚持每天学习中文的？遇到困难的时候会怎么办？',
    promptPinyin: 'Nǐ shì zěnme jiānchí měitiān xuéxí Zhōngwén de? Yùdào kùnnan de shíhou huì zěnme bàn?',
    promptVi: 'Kể về cách chị duy trì học tiếng Trung mỗi ngày và vượt qua lúc gặp từ khó.',
    hintStarters: ['我每天都会抽出十五分钟…', '虽然有时候会遇到生词，但是…', '只要坚持下去…'],
    sampleNative: '我每天晚上都会抽出十五分钟练习听力和口语。虽然有时候记不住汉字，但是多读几遍、多和AI对话，就会慢慢变得顺口。',
    samplePinyin: 'Wǒ měitiān wǎnshang dōu huì chōuchū shíwǔ fēnzhōng liànxí tīnglì hé kǒuyǔ. Suīrán yǒushíhou jì bú zhù Hànzì, dànshì duō dú jǐ biàn, duō hé AI duìhuà, jiù huì mànmàn biàn de shùnkǒu.',
  },
];

// ==================== 8. KHÁM PHÁ: BỘ HỌC TẬP & KHÓA HỌC ====================
export const ZH_STUDY_SETS = [
  {
    id: 'zset-tones',
    badge: 'HSK 3-4',
    badgeColor: '#E11D48',
    icon: '🎯',
    title: '4 Thanh điệu & Xoắn lưỡi',
    author: 'Cô Linh Studio',
    likes: '38.4K',
    phrases: [
      { text: '四是四，十是十，十四是十四，四十是四十。', pinyin: 'Sì shì sì, shí shì shí, shísì shì shísì, sìshí shì sìshí.', vi: 'Bài xoắn lưỡi kinh điển phân biệt âm s / sh!' },
      { text: '妈妈骑马，马慢，妈妈骂马。', pinyin: 'Māma qí mǎ, mǎ màn, māma mà mǎ.', vi: 'Luyện chuẩn 4 thanh điệu mā · má · mǎ · mà!' },
      { text: '知道就说知道，不知道就说不知道。', pinyin: 'Zhīdào jiù shuō zhīdào, bù zhīdào jiù shuō bù zhīdào.', vi: 'Luyện âm cong lưỡi zh và sh mượt mà.' },
      { text: '吃葡萄不吐葡萄皮。', pinyin: 'Chī pútao bù tǔ pútao pí.', vi: 'Luyện âm bật hơi ch / p / t siêu dẻo miệng!' },
    ],
  },
  {
    id: 'zset-daily',
    badge: 'BẢN XỨ',
    badgeColor: '#2563EB',
    icon: '💬',
    title: 'Câu cửa miệng người Trung',
    author: 'HuaSpeak Native',
    likes: '29.6K',
    phrases: [
      { text: '真的假的？太厉害了吧！', pinyin: 'Zhēn de jiǎ de? Tài lìhai le ba!', vi: 'Thật hay đùa đấy? Giỏi quá đi mất!' },
      { text: '没事儿，别客气，小意思。', pinyin: 'Méi shìr, bié kèqi, xiǎo yìsi.', vi: 'Không có gì đâu, đừng khách sáo, chuyện nhỏ ấy mà.' },
      { text: '怪不得今天这么凉快，原来下过雨了。', pinyin: 'Guàibudé jīntiān zhème liángkuai, yuánlái xià guò yǔ le.', vi: 'Hèn chi hôm nay mát thế, hóa ra mới mưa xong.' },
      { text: '说定了啊，到时候我发微信给你。', pinyin: 'Shuōdìng le a, dàoshíhou wǒ fā Wēixìn gěi nǐ.', vi: 'Chốt vậy nhé, đến lúc đó mình nhắn WeChat cho bạn.' },
    ],
  },
  {
    id: 'zset-food',
    badge: 'ẨM THỰC',
    badgeColor: '#059669',
    icon: '🥟',
    title: 'Đi ăn & Gọi trà sữa',
    author: 'Foodie CN',
    likes: '24.1K',
    phrases: [
      { text: '你好，麻烦给我们拿一份菜单。', pinyin: 'Nǐ hǎo, máfan gěi wǒmen ná yí fèn càidān.', vi: 'Chào bạn, làm phiền cho tụi mình xin một thực đơn.' },
      { text: '这个菜不要太辣，微辣就可以了。', pinyin: 'Zhège cài búyào tài là, wēilà jiù kěyǐ le.', vi: 'Món này đừng cay quá nhé, cay nhẹ là được rồi.' },
      { text: '服务员，麻烦买单，可以用支付宝吗？', pinyin: 'Fúwùyuán, máfan mǎidān, kěyǐ yòng Zhīfùbǎo ma?', vi: 'Phục vụ ơi tính tiền giúp mình, thanh toán Alipay được không?' },
    ],
  },
  {
    id: 'zset-shop',
    badge: 'SHOPPING',
    badgeColor: '#7C3AED',
    icon: '🛍️',
    title: 'Mua sắm & Mặc cả khéo',
    author: 'Shanghai Style',
    likes: '21.8K',
    phrases: [
      { text: '老板，这件可以便宜一点吗？', pinyin: 'Lǎobǎn, zhè jiàn kěyǐ piányi yìdiǎn ma?', vi: 'Ông/bà chủ ơi, cái này bớt chút được không?' },
      { text: '我买两件，给我打个折吧！', pinyin: 'Wǒ mǎi liǎng jiàn, gěi wǒ dǎ ge zhé ba!', vi: 'Mình mua hai cái, giảm giá cho mình nhé!' },
      { text: '质量真不错，我就买这件了。', pinyin: 'Zhìliàng zhēn búcuò, wǒ jiù mǎi zhè jiàn le.', vi: 'Chất lượng tốt thật đấy, mình lấy cái này luôn.' },
    ],
  },
  {
    id: 'zset-hsk4',
    badge: 'HSK 4',
    badgeColor: '#0284C7',
    icon: '🎓',
    title: 'Mẫu câu ăn điểm HSK 4',
    author: 'HSK Master',
    likes: '18.5K',
    phrases: [
      { text: '无论遇到什么困难，都不要轻易放弃。', pinyin: 'Wúlùn yùdào shénme kùnnan, dōu búyào qīngyì fàngqì.', vi: 'Dù gặp khó khăn gì cũng đừng dễ dàng bỏ cuộc.' },
      { text: '养成良好的习惯对健康非常有帮助。', pinyin: 'Yǎngchéng liánghǎo de xíguàn duì jiànkāng fēicháng yǒu bāngzhù.', vi: 'Hình thành thói quen tốt rất có ích cho sức khỏe.' },
      { text: '其实只要多沟通，很多误会都能解决。', pinyin: 'Qíshí zhǐyào duō gōutōng, hěnduō wùhuì dōu néng jiějué.', vi: 'Thật ra chỉ cần trao đổi nhiều hơn thì rất nhiều hiểu lầm đều giải quyết được.' },
    ],
  },
];

export const ZH_FEATURED_COURSES = [
  {
    id: 'zc-native',
    title: 'Tám chuyện Bản xứ Mỗi ngày',
    lessonsCount: 14,
    level: 'Tự nhiên như người Trung',
    emoji: '💬',
    gradient: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
    desc: 'Trò chuyện tự nhiên đời sống hằng ngày cùng Cô Linh kèm sửa lỗi chính tả nói tức thì.',
    route: { tab: 'conversation', mode: 'daily-native' },
  },
  {
    id: 'zc-class',
    title: 'Lớp 1–1 Trực tuyến HSK 3 & 4',
    lessonsCount: 16,
    level: 'HSK 3 → HSK 4',
    emoji: '👩‍🏫',
    gradient: 'linear-gradient(135deg, #312E81, #7C3AED)',
    desc: 'Cô Linh dạy trực tiếp từng mẫu câu, giải thích ngữ pháp và chấm phát âm 4 thanh điệu.',
    route: { tab: 'conversation', mode: 'classroom' },
  },
  {
    id: 'zc-listening',
    title: 'Luyện Nghe Bỏ Chữ Giải mã HSK',
    lessonsCount: 40,
    level: 'Nghe hiểu → Trả lời ngay',
    emoji: '👂',
    gradient: 'linear-gradient(135deg, #0F766E, #0284C7)',
    desc: 'Nghe tiếng Trung ẩn chữ 3 cấp độ gợi ý giúp chị bắt tai nhanh và bật phản xạ trả lời.',
    route: { tab: 'conversation', mode: 'listening' },
  },
  {
    id: 'zc-grammar',
    title: 'Ngữ pháp Nói HSK 3–4 Không Vấp',
    lessonsCount: 10,
    level: 'HSK 3 → HSK 4',
    emoji: '📐',
    gradient: 'linear-gradient(135deg, #4338CA, #2563EB)',
    desc: 'Chữa dứt điểm 10 lỗi ngữ pháp người Việt hay nhầm bằng phương pháp đọc to câu chuẩn.',
    route: { tool: 'grammar-tutor' },
  },
];

export const ZH_EXPLORE_TOPICS = [
  { id: 'ztop-daily', icon: '☕️', label: 'Đời sống & Tám chuyện', count: '14 chủ đề', route: { tab: 'conversation', mode: 'daily-native' } },
  { id: 'ztop-shop', icon: '🛍️', label: 'Mua sắm & Ẩm thực', count: 'Video ngắn', route: { tool: 'short-videos', idx: 0 } },
  { id: 'ztop-tone', icon: '🎵', label: 'Chuẩn hóa 4 thanh điệu', count: 'Studio & Game', route: { tab: 'pronunciation' } },
  { id: 'ztop-hsk', icon: '🎓', label: 'Lộ trình HSK 3–4', count: '48 bài học', route: { tab: 'learn' } },
  { id: 'ztop-travel', icon: '✈️', label: 'Du lịch Trung Quốc', count: 'Video & Nhập vai', route: { tool: 'short-videos', idx: 5 } },
  { id: 'ztop-shadow', icon: '⚡', label: 'Nói đuổi bản xứ', count: '0.85x – 1.15x', route: { tool: 'shadowing' } },
];

// ==================== 9. THÀNH TỰU & BẢNG XẾP HẠNG ====================
export const ZH_ACHIEVEMENTS_CATALOG = [
  { id: 'zach-speak', icon: '🎙', title: 'Mở miệng nói tiếng Trung', desc: 'Hoàn thành ít nhất 5 lượt nói tiếng Trung', target: 5, metric: 'totalSpokenTurns' },
  { id: 'zach-streak3', icon: '🔥', title: 'Giữ nhịp 3 ngày', desc: 'Luyện tiếng Trung 3 ngày liên tiếp', target: 3, metric: 'longestStreak' },
  { id: 'zach-streak7', icon: '⚡', title: 'Kỷ luật 7 ngày vàng', desc: 'Duy trì chuỗi học tiếng Trung 7 ngày', target: 7, metric: 'longestStreak' },
  { id: 'zach-analyzer', icon: '🧠', title: 'Nhà phân tích 4 thanh', desc: 'Hoàn thành 1 lần Phân tích giọng nói 5 trục', target: 1, metric: 'speechAnalysesCount' },
  { id: 'zach-grammar', icon: '📐', title: 'Vững ngữ pháp HSK', desc: 'Hoàn thành 3 bài Gia sư Ngữ pháp nói', target: 3, metric: 'completedGrammarCount' },
  { id: 'zach-xp500', icon: '🌟', title: 'Chinh phục 500 XP', desc: 'Tích lũy 500 điểm kinh nghiệm giao tiếp', target: 500, metric: 'xp' },
  { id: 'zach-xp1000', icon: '🏆', title: 'Bậc thầy HSK 4 (1.000 XP)', desc: 'Tích lũy 1.000 XP trên HuaSpeak Daily', target: 1000, metric: 'xp' },
  { id: 'zach-meeting', icon: '🎧', title: 'Tự tin kể chuyện', desc: 'Lưu 1 phiên Ghi âm hội thoại & sửa lỗi', target: 1, metric: 'savedMeetingsCount' },
];

export const ZH_LEADERBOARD_PEERS = [
  { name: 'Minh Thư · HSK 4', xp: 4210, badge: 'HSK 4', avatar: '🌸' },
  { name: 'Ngọc Anh · Thượng Hải', xp: 3150, badge: 'HSK 4', avatar: '🧋' },
  { name: 'Thu Hà · HSK 3', xp: 1940, badge: 'HSK 3', avatar: '🎀' },
  { name: 'Khánh Linh · HSK 3', xp: 1120, badge: 'HSK 3', avatar: '✨' },
  { name: 'Phương Thảo · HSK 2', xp: 580, badge: 'HSK 2', avatar: '📚' },
  { name: 'Mai Chi · HSK 2', xp: 210, badge: 'HSK 2', avatar: '🌱' },
];

// ==================== 10. TÍNH HÀNH TRÌNH HSK / CEFR / ĐIỂM ƯỚC TÍNH ====================
export function computeHSKJourney(state) {
  const sk = state?.skills || {};
  const avgOf = (arr, fallback) => {
    if (!Array.isArray(arr) || !arr.length) return fallback;
    const recent = arr.slice(-10);
    return Math.round(recent.reduce((a, b) => a + b, 0) / recent.length);
  };
  const baseAvg = state?.stats?.scoreCount ? Math.round(state.stats.scoreSum / state.stats.scoreCount) : 64;
  const vocabReviewed = Object.keys(state?.vocabSRS || {}).length;
  const vocabBase = Math.min(96, 52 + Math.round(vocabReviewed * 1.4));

  const tone = avgOf(sk.pronunciation, baseAvg);
  const fluency = avgOf(sk.fluency, Math.max(54, baseAvg - 3));
  const intonation = avgOf(sk.intonation, Math.max(55, baseAvg - 2));
  const grammar = avgOf(sk.grammar, Math.max(54, baseAvg - 4));
  const vocab = avgOf(sk.vocab, vocabBase);

  const xpBonus = Math.min(12, Math.floor((state?.stats?.xp || 0) / 300));
  const overall = Math.max(32, Math.min(98, Math.round((tone * 0.24 + fluency * 0.22 + intonation * 0.18 + grammar * 0.18 + vocab * 0.18) + xpBonus * 0.5)));

  let hsk = 'HSK 3';
  let nextHsk = 'HSK 4';
  let levelVi = 'Trung cấp';
  let cefr = 'B1';
  let hskScore = 215;
  let bandMin = 48;
  let bandMax = 68;
  let monthsEstimate = 3;

  if (overall < 48) {
    hsk = 'HSK 2';
    nextHsk = 'HSK 3';
    levelVi = 'Sơ trung cấp';
    cefr = 'A2';
    hskScore = Math.round(140 + (overall / 48) * 50);
    bandMin = 25;
    bandMax = 48;
    monthsEstimate = 2;
  } else if (overall < 68) {
    hsk = 'HSK 3';
    nextHsk = 'HSK 4';
    levelVi = 'Trung cấp';
    cefr = 'B1';
    hskScore = Math.round(195 + ((overall - 48) / 20) * 65);
    bandMin = 48;
    bandMax = 68;
    monthsEstimate = 3;
  } else if (overall < 76) {
    hsk = 'HSK 4';
    nextHsk = 'HSK 5';
    levelVi = 'Trung cấp';
    cefr = 'B2';
    hskScore = Math.round(220 + ((overall - 68) / 8) * 35);
    bandMin = 68;
    bandMax = 76;
    monthsEstimate = 3;
  } else if (overall < 84) {
    hsk = 'HSK 5';
    nextHsk = 'HSK 6';
    levelVi = 'Trung Cao Cấp';
    cefr = 'B2+';
    hskScore = Math.round(240 + ((overall - 76) / 8) * 35);
    bandMin = 76;
    bandMax = 84;
    monthsEstimate = 4;
  } else if (overall < 88) {
    hsk = 'HSK 6';
    nextHsk = 'HSK 7';
    levelVi = 'Cao Cấp';
    cefr = 'C1';
    hskScore = Math.round(258 + ((overall - 84) / 4) * 18);
    bandMin = 84;
    bandMax = 88;
    monthsEstimate = 4;
  } else if (overall < 92) {
    hsk = 'HSK 7';
    nextHsk = 'HSK 8';
    levelVi = 'Chuyên Sâu (HSK 3.0)';
    cefr = 'C1+';
    hskScore = Math.round(276 + ((overall - 88) / 4) * 8);
    bandMin = 88;
    bandMax = 92;
    monthsEstimate = 5;
  } else if (overall < 96) {
    hsk = 'HSK 8';
    nextHsk = 'HSK 9';
    levelVi = 'Học Thuật & Điều Hành';
    cefr = 'C2-';
    hskScore = Math.round(284 + ((overall - 92) / 4) * 8);
    bandMin = 92;
    bandMax = 96;
    monthsEstimate = 5;
  } else {
    hsk = 'HSK 9';
    nextHsk = 'Đỉnh Cao Bản Xứ C2';
    levelVi = 'Đỉnh Cao Tinh Thông';
    cefr = 'C2';
    hskScore = Math.round(292 + ((overall - 96) / 4) * 8);
    bandMin = 96;
    bandMax = 100;
    monthsEstimate = 6;
  }

  const percent = Math.max(8, Math.min(96, Math.round(((overall - bandMin) / Math.max(1, bandMax - bandMin)) * 100)));

  return {
    overall,
    hsk,
    nextHsk,
    levelVi,
    cefr,
    hskScore,
    percent,
    monthsEstimate,
    fiveAxes: [
      { key: 'pronunciation', label: 'Thanh điệu', score: tone },
      { key: 'fluency', label: 'Lưu loát', score: fluency },
      { key: 'intonation', label: 'Ngữ điệu', score: intonation },
      { key: 'grammar', label: 'Ngữ pháp', score: grammar },
      { key: 'vocab', label: 'Từ vựng', score: vocab },
    ],
  };
}

// ==================== 11. PHÂN TÍCH GIỌNG NÓI TIẾNG TRUNG 5 TRỤC ====================
const ZH_GRAMMAR_CHECKS = [
  { regex: /比.{1,6}(很|非常|特别)/u, fix: 'Không dùng 很/非常 sau 比 → đặt 得多 / 多了 ở cuối câu (VD: 比昨天热得多)' },
  { regex: /(昨天|刚才|上周|去年).{0,4}不(去|来|买|看|吃|做)/u, fix: 'Phủ định việc đã qua dùng 没 thay vì 不 (VD: 昨天我没去)' },
  { regex: /两个(衣服|杯|咖啡|茶)/u, fix: 'Dùng lượng từ chuẩn: 两件衣服 (quần áo), 两杯咖啡 (đồ uống)' },
  { regex: /二(个|件|杯|本|张)/u, fix: 'Trước lượng từ luôn dùng 两 (liǎng), không dùng 二 (VD: 两个, 两杯)' },
  { regex: /很喜欢去/u, fix: 'Người Trung thường nói "很想去" hoặc "特别喜欢去..." cho tự nhiên hơn' },
];

const ZH_HSK4_MARKERS = ['虽然', '但是', '因为', '所以', '不仅', '而且', '只要', '无论', '其实', '不过', '已经', '觉得', '麻烦', '希望', '坚持', '习惯', '放松', '地道', '招牌', '准时', '推荐', '安排'];

export function analyzeMandarinFreeSpeech(transcript, durationSec = 15, promptObj = null) {
  const clean = String(transcript || '').trim();
  const hanziChars = clean.match(/[\u4e00-\u9fff]/g) || [];
  const charCount = hanziChars.length || clean.replace(/\s+/g, '').length;
  const safeDuration = Math.max(4, Number(durationSec) || Math.max(6, Math.round(charCount / 3)));
  const cpm = Math.round((charCount / safeDuration) * 60);

  const fillerMatches = clean.match(/(那个|就是说|嗯+|呃+|啊+)/gu) || [];
  const fillerCount = fillerMatches.length;

  const issues = [];
  for (const rule of ZH_GRAMMAR_CHECKS) {
    if (rule.regex.test(clean)) issues.push(rule.fix);
  }
  if (charCount > 0 && charCount < 10) {
    issues.push('Câu nói còn hơi ngắn — chị hãy mở rộng thêm 1–2 ý (khoảng 18–35 chữ Hán) để luyện nói trôi chảy hơn nhé!');
  }
  if (fillerCount >= 2) {
    issues.push(`Có ${fillerCount} từ đệm (${[...new Set(fillerMatches)].join(', ')}) — hãy ngắt hơi nhẹ thay vì lặp "嗯/那个".`);
  }

  const advHits = ZH_HSK4_MARKERS.filter((w) => clean.includes(w)).length;
  const lengthFactor = Math.min(1, charCount / 22);
  const cpmDiff = Math.abs(cpm - 165);

  const pronunciation = Math.max(54, Math.min(96, Math.round(76 + lengthFactor * 12 + Math.min(6, advHits * 2) - fillerCount * 2)));
  const fluency = Math.max(48, Math.min(96, Math.round(85 - cpmDiff * 0.22 - fillerCount * 5 - (1 - lengthFactor) * 16)));
  const intonation = Math.max(52, Math.min(95, Math.round(73 + (/[，。？！]/.test(clean) || charCount >= 16 ? 10 : 0) + Math.min(8, advHits * 2) - fillerCount * 2)));
  const grammar = Math.max(50, Math.min(96, Math.round(88 - issues.filter((x) => !x.includes('ngắn') && !x.includes('đệm')).length * 12 - (charCount < 8 ? 10 : 0))));
  const vocab = Math.max(52, Math.min(97, Math.round(64 + Math.min(20, advHits * 5) + lengthFactor * 10)));

  const overall = Math.round((pronunciation + fluency + intonation + grammar + vocab) / 5);
  const hsk = overall >= 84 ? 'HSK 5' : overall >= 70 ? 'HSK 4' : overall >= 56 ? 'HSK 3' : 'HSK 2';

  const nativeUpgrade = promptObj?.sampleNative || (clean
    ? clean
        .replace(/比(.{1,4})很/gu, '比$1')
        .replace(/昨天我不/gu, '昨天我没')
        .replace(/二个/gu, '两个')
    : '我每天都坚持练习十五分钟中文口语，越说越自然！');

  const nativePinyin = promptObj?.samplePinyin || '';

  const summaryVi = overall >= 82
    ? `Phát âm và nhịp điệu rất tự nhiên (${cpm} chữ/phút · ${hsk})! Chị đã nói mượt gần như người bản xứ.`
    : overall >= 68
      ? `Khá tốt (${cpm} chữ/phút · ${hsk})! Ý diễn đạt rõ ràng — thêm 1–2 cặp từ nối HSK 4 (虽然...但是..., 不仅...而且...) là lên trình ngay.`
      : `Khởi đầu tốt (${cpm} chữ/phút · ${hsk})! Hãy nói dài hơn chút (20–30 chữ Hán) và đọc theo bản nâng cấp bên dưới nhé.`;

  return {
    id: `zsa-${Date.now()}`,
    createdAt: new Date().toISOString(),
    promptTitle: promptObj?.title || 'Nói tự do tiếng Trung',
    transcript: clean,
    charCount,
    durationSec: safeDuration,
    cpm,
    fillerCount,
    overall,
    hsk,
    scores: { pronunciation, fluency, intonation, grammar, vocab },
    issues: issues.length ? issues : ['Không phát hiện lỗi ngữ pháp cơ bản nào — câu nói rất chuẩn xác!'],
    nativeUpgrade,
    nativePinyin,
    summaryVi,
  };
}

export function analyzeMandarinMeeting(entries = [], durationSec = 30) {
  const texts = (entries || []).map((e) => (typeof e === 'string' ? e : e.text || '')).filter(Boolean);
  const fullText = texts.join(' ').trim();
  const base = analyzeMandarinFreeSpeech(fullText, durationSec, null);

  const upgrades = [];
  if (/我觉得/u.test(fullText)) {
    upgrades.push('Có thể xen kẽ "我觉得..." với "在我看来..." hoặc "个人觉得..." để câu nói phong phú hơn.');
  }
  if (/很好/u.test(fullText)) {
    upgrades.push('Đổi "很好" → "特别不错 / 非常满意 / 挺周到的" nghe tự nhiên như người bản xứ.');
  }
  if (!/[吧呀呢啊]/u.test(fullText)) {
    upgrades.push('Thêm nhẹ tiểu từ ngữ khí cuối câu (吧 / 呀 / 呢) sẽ giúp giọng nói mềm mại, thân thiện hơn nhiều!');
  }
  if (!upgrades.length) {
    upgrades.push('Cách diễn đạt tiếng Trung của chị rất mượt mà và tự nhiên! Giữ vững nhịp điệu này nhé.');
  }

  return {
    id: `zmtg-${Date.now()}`,
    createdAt: new Date().toISOString(),
    durationSec: Math.max(5, Math.round(durationSec || 0)),
    segmentCount: texts.length,
    charCount: base.charCount,
    cpm: base.cpm,
    fillerCount: base.fillerCount,
    overall: base.overall,
    hsk: base.hsk,
    scores: base.scores,
    issues: base.issues,
    upgrades,
    fullTranscript: fullText,
  };
}

// ==================== 12. TỪ ĐIỂN LUYỆN NÓI HÁN TỰ ====================
const EXTRA_ZH_DICTIONARY = [
  { hanzi: '谢谢', pinyin: 'xièxie', vi: 'Cảm ơn', example: '非常谢谢你的帮助！', examplePinyin: 'Fēicháng xièxie nǐ de bāngzhù!', tip: 'Âm tiết thứ hai đọc thanh nhẹ (xie).' },
  { hanzi: '不好意思', pinyin: 'bù hǎoyìsi', vi: 'Ngại quá / Xin lỗi lịch sự', example: '不好意思，让你久等了。', examplePinyin: 'Bù hǎoyìsi, ràng nǐ jiǔ děng le.', tip: 'Đọc nhanh, ấm áp — câu lịch sự dùng nhiều nhất ở Trung Quốc.' },
  { hanzi: '方便', pinyin: 'fāngbiàn', vi: 'Thuận tiện, tiện lợi', example: '请问明天上午方便见面吗？', examplePinyin: 'Qǐngwèn míngtiān shàngwǔ fāngbiàn jiànmiàn ma?', tip: 'Thanh 1 cao đều ở fāng, thanh 4 dứt khoát ở biàn.' },
  { hanzi: '推荐', pinyin: 'tuījiàn', vi: 'Giới thiệu, đề xuất', example: '可以推荐一下这里的招牌菜吗？', examplePinyin: 'Kěyǐ tuījiàn yíxià zhèlǐ de zhāopáicài ma?', tip: 'Âm t bật hơi nhẹ ở tuī, j không bật hơi ở jiàn.' },
  { hanzi: '坚持', pinyin: 'jiānchí', vi: 'Kiên trì', example: '每天坚持十五分钟，中文一定进步很快。', examplePinyin: 'Měitiān jiānchí shíwǔ fēnzhōng, Zhōngwén yídìng jìnbù hěn kuài.', tip: 'Cong lưỡi rõ ở âm chí (thanh 2 đi lên).' },
  { hanzi: '习惯', pinyin: 'xíguàn', vi: 'Thói quen / Quen với', example: '我已经习惯每天早上喝一杯咖啡了。', examplePinyin: 'Wǒ yǐjīng xíguàn měitiān zǎoshang hē yì bēi kāfēi le.', tip: 'Thanh 2 đi lên ở xí, thanh 4 rơi gọn ở guàn.' },
  { hanzi: '安排', pinyin: 'ānpái', vi: 'Sắp xếp, lên lịch', example: '周末你有什么安排呀？', examplePinyin: 'Zhōumò nǐ yǒu shénme ānpái ya?', tip: 'Bật hơi rõ ở pái (thanh 2).' },
  { hanzi: '放松', pinyin: 'fàngsōng', vi: 'Thư giãn, thả lỏng', example: '听听音乐可以让自己放松一下。', examplePinyin: 'Tīngting yīnyuè kěyǐ ràng zìjǐ fàngsōng yíxià.', tip: 'Thanh 4 fàng xuống gọn, thanh 1 sōng kéo nhẹ đều.' },
  { hanzi: '奶茶', pinyin: 'nǎichá', vi: 'Trà sữa', example: '麻烦给我一杯三分糖的奶茶。', examplePinyin: 'Máfan gěi wǒ yì bēi sānfēn táng de nǎichá.', tip: 'Thanh 3 nǎi đọc nửa thấp rồi vút lên thanh 2 chá.' },
  { hanzi: '准时', pinyin: 'zhǔnshí', vi: 'Đúng giờ', example: '放心吧，我会准时到的。', examplePinyin: 'Fàngxīn ba, wǒ huì zhǔnshí dào de.', tip: 'Cả zhǔn và shí đều cong lưỡi.' },
];

export function lookupChineseDictionaryTerm(rawQuery, allVocabList = []) {
  const q = String(rawQuery || '').trim();
  if (!q) return null;
  const lower = q.toLowerCase();
  const stripTones = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const qNorm = stripTones(q);

  const pool = [
    ...(allVocabList || []).map((v) => ({
      hanzi: v.hanzi || v.word || '',
      pinyin: v.pinyin || '',
      vi: v.vi || '',
      example: v.example || v.exampleZh || '',
      examplePinyin: v.examplePinyin || '',
      tip: v.tip || 'Nghe giọng Phổ thông rồi đọc rõ 4 thanh điệu và âm bật hơi.',
    })),
    ...EXTRA_ZH_DICTIONARY,
  ];

  // Exact Hanzi match
  let match = pool.find((item) => item.hanzi === q);
  // Exact/partial Pinyin or Vietnamese match
  if (!match) {
    match = pool.find(
      (item) =>
        item.hanzi.includes(q) ||
        stripTones(item.pinyin) === qNorm ||
        stripTones(item.pinyin).includes(qNorm) ||
        stripTones(item.vi).includes(qNorm)
    );
  }
  if (match) {
    return {
      ...match,
      example: match.example || `我很喜欢用“${match.hanzi}”这个词。`,
      source: 'local',
    };
  }

  // Universal fallback: works for ANY Simplified Chinese word/sentence chị enters!
  return {
    hanzi: q,
    pinyin: 'Sẵn sàng phát âm Phổ thông (zh-CN)',
    vi: 'Từ / câu tiếng Trung chị tự nhập — bấm 🔊 nghe chuẩn Bắc Kinh & 🎙 chấm phát âm ngay!',
    example: q,
    examplePinyin: '',
    tip: 'Bấm 🐢 nghe chậm 0.78x để nghe rõ từng thanh điệu rồi bấm 🎙 đọc lại nhé!',
    source: 'custom',
  };
}

ZH_SHORT_VIDEO_CLIPS.push(...ZH_SHORT_VIDEO_CLIPS_EXTRA);
ZH_GRAMMAR_TUTOR_LESSONS.push(...ZH_GRAMMAR_TUTOR_LESSONS_EXTRA);
ZH_STUDY_SETS.push(...ZH_STUDY_SETS_EXTRA);
