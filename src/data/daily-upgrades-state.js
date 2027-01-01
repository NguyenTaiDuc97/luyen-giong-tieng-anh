// USpeak Daily — Lịch Tự Động Tiến Hóa 30 Ngày Lúc 08:00 Sáng (Giờ Việt Nam UTC+7)
// File này được GitHub Actions (.github/workflows/daily-8am-upgrade.yml) tự động cập nhật lúc 08:00 sáng mỗi ngày!

export const AUTO_UPGRADE_STATE = {
  launchDateVN: '2026-12-23', // Ngày bắt đầu chuỗi tự tiến hóa 30 ngày
  releaseHourVN: 8, // 08:00 sáng giờ Việt Nam (UTC+7)
  publishedDay: 10, // GitHub Actions tự tăng 0 -> 1 -> 2 -> ... -> 30 mỗi 08:00 sáng
  totalScheduledDays: 30,
  lastAutoUpdateISO: '2027-01-01T14:51:01.481+07:00',
};

export const EVOLUTION_PHASES = [
  { id: 1, label: 'Tuần 1 (Ngày 0–7)', title: 'Phá băng Tai & Mở miệng Tự động' },
  { id: 2, label: 'Tuần 2 (Ngày 8–14)', title: 'Luyện Tai Siêu cấp — Mọi Tốc độ & Tiếng ồn' },
  { id: 3, label: 'Tuần 3 (Ngày 15–21)', title: 'Phản xạ Giám đốc & Thuyết trình Tự động' },
  { id: 4, label: 'Tuần 4 (Ngày 22–30)', title: 'Giao tiếp Bản xứ & Tự chủ Hoàn toàn' },
];

export const DAILY_UPGRADE_SCHEDULE = [
  // TUẦN 1: PHÁ BĂNG TAI & MỞ MIỆNG TỰ ĐỘNG
  {
    day: 0, phase: 1, dateVN: '2026-12-23', dateLabel: 'Hôm nay · 23/12', unlockLabel: 'Đã mở sẵn ngay',
    featureId: 'bootcamp15', icon: '🚀', shortTitle: 'Bootcamp 15p',
    title: 'Bootcamp 15 Phút Tự Động (1 chạm 4 chặng) + Diệt lỗi 60s + 20 Bài Nghe Điện thoại/Zoom',
    listeningAdded: 20, listeningTotal: 70,
    highlights: [
      '🚀 Nút 1 chạm chạy liền 4 chặng tự động: Diệt lỗi → Nghe ẩn chữ → Phản xạ 2s → Gọi 1–1',
      '+20 bài Nghe Ẩn Chữ mới (50 → 70 bài), mở nhóm mới 📞 Điện thoại & Zoom',
    ],
  },
  {
    day: 1, phase: 1, dateVN: '2026-12-24', dateLabel: 'Ngày 1 · 08:00 · 24/12', unlockLabel: 'Tự mở 08:00 · 24/12',
    featureId: 'reflex2s', icon: '⏱', shortTitle: 'Phản xạ 2s',
    title: 'Đấu trường Phản xạ 2 Giây (Hết "À… Ừm…") + 20 Bài Nghe Nối âm Mỹ',
    listeningAdded: 20, listeningTotal: 90,
    highlights: [
      '+20 bài Nghe Nối âm & Nuốt âm Mỹ thực chiến (70 → 90 bài)',
      '⏱ Đồng hồ 2 giây ép bật miệng ngay + 6 cụm câu giờ chuẩn Giám đốc Mỹ',
    ],
  },
  {
    day: 2, phase: 1, dateVN: '2026-12-25', dateLabel: 'Ngày 2 · 08:00 · 25/12', unlockLabel: 'Tự mở 08:00 · 25/12',
    featureId: 'diary60', icon: '🎙', shortTitle: 'Nhật ký 60s',
    title: 'Nhật ký Nói 60 Giây cuối ngày + 20 Bài Nghe Họp & Đàm phán EV',
    listeningAdded: 20, listeningTotal: 110,
    highlights: [
      '+20 bài Nghe Họp hành & Đàm phán Giám đốc EV (90 → 110 bài)',
      '🎙 Kể chuyện 60 giây tự do → App tự bắt lỗi & viết lại 2 bản Mỹ chuẩn',
    ],
  },
  {
    day: 3, phase: 1, dateVN: '2026-12-26', dateLabel: 'Ngày 3 · 08:00 · 26/12', unlockLabel: 'Tự mở 08:00 · 26/12',
    featureId: 'driveRadio', icon: '🚗', shortTitle: 'Radio Lái xe',
    title: 'Radio Lái xe 10 Phút (Auto-Play Rảnh tay) + 20 Bài Nghe Công tác & Sân bay',
    listeningAdded: 20, listeningTotal: 130,
    highlights: [
      '+20 bài Nghe Sân bay, Khách sạn & Cuộc gọi Zoom thực tế (110 → 130 bài)',
      '🚗 Bấm 1 nút rồi cất điện thoại: tự đọc Mỹ → Dừng 3s nhại → Đọc chậm → Tiếp bài',
    ],
  },
  {
    day: 4, phase: 1, dateVN: '2026-12-27', dateLabel: 'Ngày 4 · 08:00 · 27/12', unlockLabel: 'Tự mở 08:00 · 27/12',
    featureId: 'vi2us', icon: '⚡', shortTitle: 'Việt → 3 Mỹ',
    title: 'Dịch Ý Việt → 3 Câu Chuẩn Mỹ Trong 1 Giây + 20 Bài Nghe Khách VIP & Hậu mãi',
    listeningAdded: 20, listeningTotal: 150,
    highlights: [
      '+20 bài Nghe Xử lý phản đối, Khách VIP & Hậu mãi xe điện (130 → 150 bài)',
      '⚡ Gõ/nói ý tiếng Việt → ra ngay 3 sắc thái Mỹ (Thân thiện / Lịch sự / Chốt cứng)',
    ],
  },
  {
    day: 5, phase: 1, dateVN: '2026-12-28', dateLabel: 'Ngày 5 · 08:00 · 28/12', unlockLabel: 'Tự mở 08:00 · 28/12',
    featureId: 'pressureQA', icon: '🔥', shortTitle: 'Chất vấn CEO',
    title: 'Phòng Chất vấn Áp lực Cao + 20 Bài Nghe Tài chính CFO & Pin AI',
    listeningAdded: 20, listeningTotal: 170,
    highlights: [
      '+20 bài Nghe Tài chính CFO, P&L, Pin LFP, ADAS & AI (150 → 170 bài)',
      '🔥 Giả lập CFO / Khách khó tính hỏi dồn dập → chấm độ bình tĩnh & thuyết phục',
    ],
  },
  {
    day: 6, phase: 1, dateVN: '2026-12-29', dateLabel: 'Ngày 6 · 08:00 · 29/12', unlockLabel: 'Tự mở 08:00 · 29/12',
    featureId: 'voiceReplay', icon: '📈', shortTitle: 'So giọng 7 ngày',
    title: 'Phòng So sánh Giọng Tuần 1 vs Tuần 2 + 20 Bài Nghe Đời sống Mỹ & Podcast',
    listeningAdded: 20, listeningTotal: 190,
    highlights: [
      '+20 bài Nghe Đời sống Mỹ, Small Talk & Thành ngữ thật (170 → 190 bài)',
      '📈 Lưu mốc ghi âm giọng thật để tự nghe lại sự lột xác sau từng tuần',
    ],
  },
  {
    day: 7, phase: 1, dateVN: '2026-12-30', dateLabel: 'Ngày 7 · 08:00 · 30/12', unlockLabel: 'Tự mở 08:00 · 30/12',
    featureId: 'autoCoach', icon: '🤖', shortTitle: 'Auto-Coach AI',
    title: 'Auto-Coach Tự Soạn Giáo Án Theo Điểm Yếu + 10 Bài Nghe Tuần 1',
    listeningAdded: 10, listeningTotal: 200,
    highlights: [
      '+10 bài Nghe thực chiến (190 → 200 bài Nghe Ẩn Chữ!)',
      '🤖 Tự đọc 5 chỉ số ELSA & Sổ lỗi của anh để tự động giao bài đánh thẳng điểm yếu',
    ],
  },

  // TUẦN 2: LUYỆN TAI SIÊU CẤP — NGHE MỌI TỐC ĐỘ & TIẾNG ỒN
  {
    day: 8, phase: 2, dateVN: '2026-12-31', dateLabel: 'Ngày 8 · 08:00 · 31/12', unlockLabel: 'Tự mở 08:00 · 31/12',
    featureId: 'speedLadder', icon: '⏩', shortTitle: 'Tăng tốc 1.25x',
    title: 'Máy Luyện Nghe Tăng Tốc Tự Động (1.0x → 1.15x → 1.25x) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 210,
    highlights: [
      '+10 bài Nghe tốc độ cao (200 → 210 bài)',
      '⏩ Tự động lặp câu 3 nấc tốc độ 1.0x → 1.15x → 1.25x để nghe Mỹ thật thấy chậm hẳn',
    ],
  },
  {
    day: 9, phase: 2, dateVN: '2027-01-01', dateLabel: 'Ngày 9 · 08:00 · 01/01', unlockLabel: 'Tự mở 08:00 · 01/01',
    featureId: 'numberTrap', icon: '🔢', shortTitle: 'Bẫy Số & Giá',
    title: 'Phòng Trị Bẫy Nghe Số, Giá Tiền & Ngày Giờ ($14.5M / 15 vs 50) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 220,
    highlights: [
      '+10 bài Nghe bẫy số liệu & lịch hẹn (210 → 220 bài)',
      '🔢 Bài test tốc độ bắt chuẩn 13 vs 30, 15% vs 50%, mã chuyến bay & giờ họp Mỹ',
    ],
  },
  {
    day: 10, phase: 2, dateVN: '2027-01-02', dateLabel: 'Ngày 10 · 08:00 · 02/01', unlockLabel: 'Tự mở 08:00 · 02/01',
    featureId: 'miniPodcast', icon: '🎙', shortTitle: 'Podcast 2 Giọng',
    title: 'Mini-Podcast Đối Thoại 2 Giọng Nam–Nữ Mỹ + Tóm Tắt Bằng Miệng (+10 Nghe)',
    listeningAdded: 10, listeningTotal: 230,
    highlights: [
      '+10 bài Nghe Podcast & Hội thoại kinh doanh (220 → 230 bài)',
      '🎙 Tự động phát hội thoại 2 giọng Mỹ rồi ép anh tóm tắt ý chính trong 15 giây',
    ],
  },
  {
    day: 11, phase: 2, dateVN: '2027-01-03', dateLabel: 'Ngày 11 · 08:00 · 03/01', unlockLabel: 'Tự mở 08:00 · 03/01',
    featureId: 'linkingLab', icon: '🔍', shortTitle: 'Giải mã Nối âm',
    title: 'Phòng Giải Mã Nuốt Âm & Nối Âm Mỹ (Whatcha / Didja / Tell \'em) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 240,
    highlights: [
      '+10 bài Nghe nối âm bản xứ (230 → 240 bài)',
      '🔍 So sánh A/B tức thì giữa cách đọc chậm tách từ vs cách người Mỹ nuốt âm thật',
    ],
  },
  {
    day: 12, phase: 2, dateVN: '2027-01-04', dateLabel: 'Ngày 12 · 08:00 · 04/01', unlockLabel: 'Tự mở 08:00 · 04/01',
    featureId: 'surpriseCall', icon: '📲', shortTitle: 'Gọi Đột Xuất',
    title: 'Giả Lập Cuộc Gọi Đột Xuất (Đổ chuông thật → Bắt máy xử lý 30s) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 250,
    highlights: [
      '+10 bài Nghe tình huống khẩn cấp qua điện thoại (240 → 250 bài)',
      '📲 Đổ chuông điện thoại thật → Anh bấm Nghe máy xử lý khủng hoảng không báo trước!',
    ],
  },
  {
    day: 13, phase: 2, dateVN: '2027-01-05', dateLabel: 'Ngày 13 · 08:00 · 05/01', unlockLabel: 'Tự mở 08:00 · 05/01',
    featureId: 'noiseTrainer', icon: '🌊', shortTitle: 'Nghe Tiếng Ồn',
    title: 'Luyện Nghe Chịu Tải Trong Tiếng Ồn Thực Chiến (Sân bay / Cafe / Xe) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 260,
    highlights: [
      '+10 bài Nghe môi trường ồn thực tế (250 → 260 bài)',
      '🌊 Tự động bật tiếng ồn nền & đổi giọng Nam–Nữ liên tục cho tai siêu lì',
    ],
  },
  {
    day: 14, phase: 2, dateVN: '2027-01-06', dateLabel: 'Ngày 14 · 08:00 · 06/01', unlockLabel: 'Tự mở 08:00 · 06/01',
    featureId: 'listeningExam', icon: '🏆', shortTitle: 'Test Nghe Tuần 2',
    title: 'Bài Kiểm Tra Nghe Không Phụ Đề Tuần 2 (5 Câu Tự Chấm) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 270,
    highlights: [
      '+10 bài Nghe tổng hợp nâng cao (260 → 270 bài)',
      '🏆 Thi nhanh không phụ đề tự chấm điểm % phản xạ tai nghe sau 2 tuần',
    ],
  },

  // TUẦN 3: PHẢN XẠ GIÁM ĐỐC & THUYẾT TRÌNH TỰ ĐỘNG
  {
    day: 15, phase: 3, dateVN: '2027-01-07', dateLabel: 'Ngày 15 · 08:00 · 07/01', unlockLabel: 'Tự mở 08:00 · 07/01',
    featureId: 'prepBuilder', icon: '🎯', shortTitle: 'Khung CEO 30s',
    title: 'Khung Nói 30 Giây Chuẩn CEO (PREP Auto-Builder) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 280,
    highlights: [
      '+10 bài Nghe trình bày chiến lược 30s (270 → 280 bài)',
      '🎯 Dẫn dắt nói đúng 4 nấc Point → Reason → Example → Point không bao giờ lan man',
    ],
  },
  {
    day: 16, phase: 3, dateVN: '2027-01-08', dateLabel: 'Ngày 16 · 08:00 · 08/01', unlockLabel: 'Tự mở 08:00 · 08/01',
    featureId: 'objectionCrusher', icon: '⚔️', shortTitle: 'Phá Phản Đối',
    title: 'Kho Đòn Xử Lý Phản Đối Khách Hàng & Đối Tác EV + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 290,
    highlights: [
      '+10 bài Nghe chê giá/pin/sạc (280 → 290 bài)',
      '⚔️ Bắn liên thanh câu chê khó nhất → Luyện phản đòn bình tĩnh kiểu Giám đốc',
    ],
  },
  {
    day: 17, phase: 3, dateVN: '2027-01-09', dateLabel: 'Ngày 17 · 08:00 · 09/01', unlockLabel: 'Tự mở 08:00 · 09/01',
    featureId: 'kpiSpeaker', icon: '📊', shortTitle: 'Đọc Số KPI Mỹ',
    title: 'Luyện Đọc Số Liệu & Biểu Đồ Kinh Doanh Chuẩn Mỹ (YoY / bps / TCO) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 300,
    highlights: [
      '+10 bài Nghe báo cáo tài chính (cán mốc 300 bài Nghe Ẩn Chữ!)',
      '📊 Tập đọc mượt các câu số liệu phòng họp HĐQT chuẩn ngữ điệu Mỹ',
    ],
  },
  {
    day: 18, phase: 3, dateVN: '2027-01-10', dateLabel: 'Ngày 18 · 08:00 · 10/01', unlockLabel: 'Tự mở 08:00 · 10/01',
    featureId: 'smallTalk', icon: '🤝', shortTitle: 'Small Talk Mỹ',
    title: 'Trợ Lý Mở Lời Small Talk Tự Động (Quay Số Chủ Đề Mỹ) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 310,
    highlights: [
      '+10 bài Nghe tán gẫu đời sống Mỹ (300 → 310 bài)',
      '🤝 Hết ngại 5 phút đầu gặp đối tác Mỹ: thời tiết, ẩm thực, gia đình, thể thao, du lịch',
    ],
  },
  {
    day: 19, phase: 3, dateVN: '2027-01-11', dateLabel: 'Ngày 19 · 08:00 · 11/01', unlockLabel: 'Tự mở 08:00 · 11/01',
    featureId: 'fluencyMarathon', icon: '🎤', shortTitle: 'Nói Liên Tục 2p',
    title: 'Thử Thách Nói Liên Tục 2 Phút Không Ngừng (Đo WPM) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 320,
    highlights: [
      '+10 bài Nghe kể chuyện & tư duy lãnh đạo (310 → 320 bài)',
      '🎤 Đo tốc độ nói thực tế (từ/phút) & rèn sức bền nói tiếng Anh dài không ngắt quãng',
    ],
  },
  {
    day: 20, phase: 3, dateVN: '2027-01-12', dateLabel: 'Ngày 20 · 08:00 · 12/01', unlockLabel: 'Tự mở 08:00 · 12/01',
    featureId: 'nativeUpgrade', icon: '🧠', shortTitle: 'Nâng Cấp Bản Xứ',
    title: 'Máy Nâng Cấp Câu "Việt–Anh" → "Bản Xứ Mỹ" Trong 1 Chạm + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 330,
    highlights: [
      '+10 bài Nghe so sánh câu cứng vs câu Mỹ tự nhiên (320 → 330 bài)',
      '🧠 Xóa sạch câu dịch máy ("I very agree", "wait me") sang câu chuẩn người Mỹ nói thật',
    ],
  },
  {
    day: 21, phase: 3, dateVN: '2027-01-13', dateLabel: 'Ngày 21 · 08:00 · 13/01', unlockLabel: 'Tự mở 08:00 · 13/01',
    featureId: 'adaptiveSpeed', icon: '🎚', shortTitle: 'Tự Chỉnh Tốc Độ',
    title: 'Tự Động Tối Ưu Tốc Độ Giọng Cô Emma Theo Trình Độ Thực Tế + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 340,
    highlights: [
      '+10 bài Nghe đánh giá tuần 3 (330 → 340 bài)',
      '🎚 Tự động đề xuất & áp dụng tốc độ đọc chuẩn Mỹ (0.95x / 1.0x / 1.08x / 1.15x)',
    ],
  },

  // TUẦN 4: GIAO TIẾP BẢN XỨ & TỰ CHỦ HOÀN TOÀN
  {
    day: 22, phase: 4, dateVN: '2027-01-14', dateLabel: 'Ngày 22 · 08:00 · 14/01', unlockLabel: 'Tự mở 08:00 · 14/01',
    featureId: 'usIdioms', icon: '🗣', shortTitle: 'Thành Ngữ Mỹ',
    title: 'Bộ Thành Ngữ Công Sở Mỹ Hay Dùng Nhất (Ballpark / Game Changer) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 350,
    highlights: [
      '+10 bài Nghe thành ngữ công sở Mỹ thật (340 → 350 bài)',
      '🗣 Hiểu ngay & áp dụng mượt 12 thành ngữ vàng khiến đối tác Mỹ nể phục',
    ],
  },
  {
    day: 23, phase: 4, dateVN: '2027-01-15', dateLabel: 'Ngày 23 · 08:00 · 15/01', unlockLabel: 'Tự mở 08:00 · 15/01',
    featureId: 'smartDebate', icon: '🎭', shortTitle: 'Tranh Luận 2 Chiều',
    title: 'Chế Độ Tranh Luận 2 Chiều (Smart Debate Coach) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 360,
    highlights: [
      '+10 bài Nghe phản biện & bảo vệ quan điểm (350 → 360 bài)',
      '🎭 Cô Emma chủ động phản biện ngược ý anh để rèn tư duy bảo vệ lập luận bằng tiếng Anh',
    ],
  },
  {
    day: 24, phase: 4, dateVN: '2027-01-16', dateLabel: 'Ngày 24 · 08:00 · 16/01', unlockLabel: 'Tự mở 08:00 · 16/01',
    featureId: 'usTripChain', icon: '✈️', shortTitle: 'Công Tác Mỹ 4 Chặng',
    title: 'Mô Phỏng Trọn Chuyến Công Tác Mỹ (Hải quan → Khách sạn → Tiệc → Họp) + 10 Nghe',
    listeningAdded: 10, listeningTotal: 370,
    highlights: [
      '+10 bài Nghe thực tế chuyến công tác Mỹ (360 → 370 bài)',
      '✈️ Chạy liên hoàn 4 chặng nối tiếp nhau như vừa hạ cánh xuống San Francisco thật!',
    ],
  },
  {
    day: 25, phase: 4, dateVN: '2027-01-17', dateLabel: 'Ngày 25 · 08:00 · 17/01', unlockLabel: 'Tự mở 08:00 · 17/01',
    featureId: 'intonationMirror', icon: '🎵', shortTitle: 'Nhịp Ngữ Điệu Mỹ',
    title: 'Shadowing Nhịp Ngữ Điệu Mỹ (Nhấn Trọng Âm & Lên/Xuống Giọng) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 380,
    highlights: [
      '+10 bài Nghe ngữ điệu nhấn ý kiểu Mỹ (370 → 380 bài)',
      '🎵 Nhìn mũi tên ↗ ↘ và từ IN HOA để nói có hồn, dứt khoát thay vì đều đều',
    ],
  },
  {
    day: 26, phase: 4, dateVN: '2027-01-18', dateLabel: 'Ngày 26 · 08:00 · 18/01', unlockLabel: 'Tự mở 08:00 · 18/01',
    featureId: 'voiceToEmail', icon: '📧', shortTitle: 'Nói Ra Email Mỹ',
    title: 'Đọc Miệng Ra Email & Tin Nhắn Đối Tác Chuẩn Mỹ (1 Chạm Copy) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 390,
    highlights: [
      '+10 bài Nghe trao đổi email & WhatsApp công sở (380 → 390 bài)',
      '📧 Anh nói tự do ý muốn gửi → App tự viết thành Email Giám đốc Mỹ chuẩn mực & copy gửi ngay',
    ],
  },
  {
    day: 27, phase: 4, dateVN: '2027-01-19', dateLabel: 'Ngày 27 · 08:00 · 19/01', unlockLabel: 'Tự mở 08:00 · 19/01',
    featureId: 'unscriptedNego', icon: '🤝', shortTitle: 'Đàm Phán Tự Do',
    title: 'Đàm Phán Đa Vòng Không Kịch Bản (Giá, Thanh toán 90 ngày, Bảo hành) + 10 Nghe',
    listeningAdded: 10, listeningTotal: 400,
    highlights: [
      '+10 bài Nghe đàm phán thương vụ lớn (cán mốc 400 bài Nghe Ẩn Chữ!)',
      '🤝 5 lượt đàm phán thực chiến không kịch bản cố định, chốt kèo win-win chuẩn CEO',
    ],
  },
  {
    day: 28, phase: 4, dateVN: '2027-01-20', dateLabel: 'Ngày 28 · 08:00 · 20/01', unlockLabel: 'Tự mở 08:00 · 20/01',
    featureId: 'immersion100', icon: '🌎', shortTitle: 'Sống Tiếng Anh 100%',
    title: 'Chế Độ "Sống Trong Tiếng Anh 100%" (Ẩn Toàn Bộ Phụ Đề Việt) + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 410,
    highlights: [
      '+10 bài Nghe tư duy trực tiếp không dịch (400 → 410 bài)',
      '🌎 1 chạm bật Immersion 100% — tự động ẩn dịch Việt ở Lớp 1–1, Hội thoại & Gọi rảnh tay',
    ],
  },
  {
    day: 29, phase: 4, dateVN: '2027-01-21', dateLabel: 'Ngày 29 · 08:00 · 21/01', unlockLabel: 'Tự mở 08:00 · 21/01',
    featureId: 'finalMockTest', icon: '🏅', shortTitle: 'Thi Thử Cuối Khóa',
    title: 'Thi Thử Giao Tiếp & Nghe Hiểu Toàn Diện 10 Phút + 10 Bài Nghe',
    listeningAdded: 10, listeningTotal: 420,
    highlights: [
      '+10 bài Nghe tình huống thi thử tổng hợp (410 → 420 bài)',
      '🏅 Thử sức toàn diện Nghe bẫy số + Phản xạ + Xử lý VIP + Lãnh đạo & chấm điểm tổng',
    ],
  },
  {
    day: 30, phase: 4, dateVN: '2027-01-22', dateLabel: 'Ngày 30 · 08:00 · 22/01', unlockLabel: 'Tự mở 08:00 · 22/01',
    featureId: 'infiniteCoach', icon: '🎓', shortTitle: 'Auto Vô Hạn 30d',
    title: 'Chứng Nhận Tốt Nghiệp 30 Ngày & Chế Độ Auto-Coach Vô Hạn + 10 Bài Nghe (430 Bài!)',
    listeningAdded: 10, listeningTotal: 430,
    highlights: [
      '+10 bài Nghe tốt nghiệp (trọn bộ 430 bài Nghe Ẩn Chữ!)',
      '🎓 Mở vĩnh viễn Auto-Coach Vô Hạn: mỗi sáng tự trộn bài mới không bao giờ lặp lại!',
    ],
  },
];

// Tính số ngày đã mở khóa theo đúng đồng hồ 08:00 sáng Việt Nam (UTC+7)
export function computeClockUpgradeDayVN(nowDate = new Date()) {
  const launchUtcMs = Date.parse(`${AUTO_UPGRADE_STATE.launchDateVN}T01:00:00Z`);
  if (Number.isNaN(launchUtcMs)) return 0;
  const diffMs = nowDate.getTime() - launchUtcMs;
  if (diffMs < 24 * 60 * 60 * 1000) return 0;
  const daysElapsed = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  return Math.max(0, Math.min(AUTO_UPGRADE_STATE.totalScheduledDays, daysElapsed));
}

export function getActiveUpgradeDay(nowDate = new Date()) {
  const clockDay = computeClockUpgradeDayVN(nowDate);
  const pubDay = Number(AUTO_UPGRADE_STATE.publishedDay) || 0;
  return Math.max(0, Math.min(AUTO_UPGRADE_STATE.totalScheduledDays, Math.max(pubDay, clockDay)));
}

export function isUpgradeUnlocked(dayNum, nowDate = new Date()) {
  return dayNum <= getActiveUpgradeDay(nowDate);
}

export function getNextDropCountdownVN(nowDate = new Date(), dayOverride = null) {
  const activeDay = dayOverride !== null ? Number(dayOverride) : getActiveUpgradeDay(nowDate);
  if (activeDay >= AUTO_UPGRADE_STATE.totalScheduledDays) {
    return {
      finished: true,
      nextDay: null,
      label: '🎓 Đã mở trọn bộ 30/30 nâng cấp & 430 bài Nghe Ẩn Chữ (Chế độ Tự Động Vô Hạn)!',
    };
  }
  const nextDay = activeDay + 1;
  const nextItem = DAILY_UPGRADE_SCHEDULE.find((x) => x.day === nextDay);
  const launchUtcMs = Date.parse(`${AUTO_UPGRADE_STATE.launchDateVN}T01:00:00Z`);
  const nextUnlockMs = launchUtcMs + nextDay * 24 * 60 * 60 * 1000;
  const remainingMs = Math.max(0, nextUnlockMs - nowDate.getTime());
  const totalMin = Math.ceil(remainingMs / 60000);
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  const timeStr = hrs > 0 ? `${hrs}g ${mins}p` : `${mins} phút`;
  return {
    finished: false,
    nextDay,
    nextItem,
    remainingMs,
    label: `⏳ Còn ${timeStr} nữa (08:00 sáng) tự mở Ngày ${nextDay}/30: +${nextItem?.listeningAdded || 10} bài Nghe & ${nextItem?.shortTitle || ''}`,
  };
}
