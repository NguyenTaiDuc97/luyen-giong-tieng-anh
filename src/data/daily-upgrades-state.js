// USpeak Daily — Lịch Tự Động Nâng Cấp 6 Ngày Lúc 08:00 Sáng (Giờ Việt Nam UTC+7)
// File này được GitHub Actions (.github/workflows/daily-8am-upgrade.yml) tự động cập nhật lúc 08:00 sáng mỗi ngày!

export const AUTO_UPGRADE_STATE = {
  launchDateVN: '2026-12-23', // Ngày bắt đầu chuỗi nâng cấp 6 ngày
  releaseHourVN: 8, // 08:00 sáng giờ Việt Nam (UTC+7)
  publishedDay: 0, // GitHub Actions tự tăng 0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 6 mỗi 08:00 sáng
  totalScheduledDays: 6,
  lastAutoUpdateISO: '2026-12-23T08:40:00+07:00',
};

export const DAILY_UPGRADE_SCHEDULE = [
  {
    day: 0,
    dateVN: '2026-12-23',
    dateLabel: 'Hôm nay · 23/12',
    unlockLabel: 'Đã mở sẵn ngay',
    featureId: 'warmup60',
    icon: '🔥',
    shortTitle: 'Diệt lỗi 60s',
    title: 'Khởi động 60 Giây — Tự Săn & Diệt Lỗi Nói + 20 Bài Nghe Điện thoại/Zoom',
    listeningAdded: 20,
    listeningTotal: 70,
    highlights: [
      '+20 bài Nghe Ẩn Chữ mới (50 → 70 bài), mở nhóm mới 📞 Điện thoại & Zoom',
      '🔥 Thẻ Khởi động 60 giây: tự gom 3 từ/lỗi anh hay nói lệch để đọc sửa dứt điểm ≥ 85%',
    ],
  },
  {
    day: 1,
    dateVN: '2026-12-24',
    dateLabel: 'Ngày 1 · 08:00 · 24/12',
    unlockLabel: 'Tự mở 08:00 · 24/12',
    featureId: 'reflex2s',
    icon: '⏱',
    shortTitle: 'Phản xạ 2s',
    title: 'Đấu trường Phản xạ 2 Giây (Hết "À… Ừm…") + 20 Bài Nghe Nối âm Mỹ',
    listeningAdded: 20,
    listeningTotal: 90,
    highlights: [
      '+20 bài Nghe Nối âm & Nuốt âm Mỹ thực chiến (70 → 90 bài)',
      '⏱ Đồng hồ 2 giây ép bật miệng ngay + 12 cụm câu giờ chuẩn Giám đốc Mỹ',
    ],
  },
  {
    day: 2,
    dateVN: '2026-12-25',
    dateLabel: 'Ngày 2 · 08:00 · 25/12',
    unlockLabel: 'Tự mở 08:00 · 25/12',
    featureId: 'diary60',
    icon: '🎙',
    shortTitle: 'Nhật ký 60s',
    title: 'Nhật ký Nói 60 Giây cuối ngày + 20 Bài Nghe Họp & Đàm phán EV',
    listeningAdded: 20,
    listeningTotal: 110,
    highlights: [
      '+20 bài Nghe Họp hành & Đàm phán Giám đốc EV (90 → 110 bài)',
      '🎙 Kể chuyện 60 giây tự do → App bắt lỗi Việt-Anh & viết lại 2 bản Mỹ chuẩn',
    ],
  },
  {
    day: 3,
    dateVN: '2026-12-26',
    dateLabel: 'Ngày 3 · 08:00 · 26/12',
    unlockLabel: 'Tự mở 08:00 · 26/12',
    featureId: 'driveRadio',
    icon: '🚗',
    shortTitle: 'Radio Lái xe',
    title: 'Radio Lái xe 10 Phút (Auto-Play Rảnh tay) + 20 Bài Nghe Công tác & Sân bay',
    listeningAdded: 20,
    listeningTotal: 130,
    highlights: [
      '+20 bài Nghe Sân bay, Khách sạn & Cuộc gọi Zoom thực tế (110 → 130 bài)',
      '🚗 Bấm 1 nút rồi cất điện thoại: tự đọc Mỹ → Dừng 3s nhại → Đọc chậm → Giải nghĩa',
    ],
  },
  {
    day: 4,
    dateVN: '2026-12-27',
    dateLabel: 'Ngày 4 · 08:00 · 27/12',
    unlockLabel: 'Tự mở 08:00 · 27/12',
    featureId: 'vi2us',
    icon: '⚡',
    shortTitle: 'Việt → 3 Mỹ',
    title: 'Dịch Ý Việt → 3 Câu Chuẩn Mỹ Trong 1 Giây + 20 Bài Nghe Khách VIP & Hậu mãi',
    listeningAdded: 20,
    listeningTotal: 150,
    highlights: [
      '+20 bài Nghe Xử lý phản đối, Khách VIP & Hậu mãi xe điện (130 → 150 bài)',
      '⚡ Gõ/nói ý tiếng Việt → ra ngay 3 sắc thái Mỹ (Thân thiện / Lịch sự / Chốt cứng)',
    ],
  },
  {
    day: 5,
    dateVN: '2026-12-28',
    dateLabel: 'Ngày 5 · 08:00 · 28/12',
    unlockLabel: 'Tự mở 08:00 · 28/12',
    featureId: 'pressureQA',
    icon: '🔥',
    shortTitle: 'Chất vấn CEO',
    title: 'Phòng Chất vấn Áp lực Cao + 20 Bài Nghe Tài chính CFO & Pin AI',
    listeningAdded: 20,
    listeningTotal: 170,
    highlights: [
      '+20 bài Nghe Tài chính CFO, P&L, Pin LFP, ADAS & AI (150 → 170 bài)',
      '🔥 Giả lập CFO / Khách khó tính hỏi dồn dập → chấm độ bình tĩnh & thuyết phục',
    ],
  },
  {
    day: 6,
    dateVN: '2026-12-29',
    dateLabel: 'Ngày 6 · 08:00 · 29/12',
    unlockLabel: 'Tự mở 08:00 · 29/12',
    featureId: 'voiceReplay',
    icon: '📈',
    shortTitle: 'So giọng 7 ngày',
    title: 'Phòng So sánh Giọng Tuần 1 vs Tuần 2 + 20 Bài Nghe Đời sống Mỹ & Podcast',
    listeningAdded: 20,
    listeningTotal: 190,
    highlights: [
      '+20 bài Nghe Đời sống Mỹ, Small Talk & Thành ngữ thật (170 → 190 bài!)',
      '📈 Lưu mốc ghi âm giọng thật để tự nghe lại sự lột xác sau từng tuần luyện tập',
    ],
  },
];

// Tính số ngày đã mở khóa theo đúng đồng hồ 08:00 sáng Việt Nam (UTC+7)
export function computeClockUpgradeDayVN(nowDate = new Date()) {
  const vnOffsetMs = 7 * 60 * 60 * 1000;
  // Mốc mở Ngày 1: 2026-12-24 08:00:00+07:00 = 2026-12-24T01:00:00Z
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
    return { finished: true, nextDay: null, label: '🎉 Đã mở trọn bộ 6/6 nâng cấp & 190 bài Nghe!' };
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
    label: `⏳ Còn ${timeStr} nữa (08:00 sáng) tự mở Ngày ${nextDay}: +20 bài Nghe & ${nextItem?.shortTitle || ''}`,
  };
}
