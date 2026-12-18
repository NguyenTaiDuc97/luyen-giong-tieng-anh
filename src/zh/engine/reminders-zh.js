// HuaSpeak Daily — Nhắc hẹn học Tiếng Trung mỗi ngày (Thông báo trình duyệt + xuất lịch .ics)

export function getNotificationPermissionZh() {
  if (!('Notification' in window)) return 'unsupported';
  return Notification.permission;
}

export async function requestNotificationPermissionZh() {
  if (!('Notification' in window)) return 'unsupported';
  return Notification.requestPermission();
}

export function sendTestNotificationZh() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return false;
  new Notification('HuaSpeak Daily · 华语每日练 🇨🇳', {
    body: 'Đến giờ luyện 10 phút Tiếng Trung Giản Thể cùng Cô Linh (林老师) rồi chị ơi!',
    icon: './assets/coach-lin.jpg',
  });
  return true;
}

export function startReminderTickerZh(storage, onTrigger) {
  const check = () => {
    const st = storage.getState();
    if (!st.reminder?.enabled || !st.reminder?.time) return;
    const now = new Date();
    const dayOfWeek = now.getDay();
    if (!st.reminder.days.includes(dayOfWeek)) return;

    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const nowTime = `${hh}:${mm}`;
    const todayStr = now.toISOString().slice(0, 10);

    if (nowTime === st.reminder.time && st.reminder.lastNotifiedDate !== todayStr) {
      storage.updateReminder({ lastNotifiedDate: todayStr });
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('HuaSpeak Daily — Giờ luyện Tiếng Trung 🎙', {
          body: 'Cô Linh đang chờ chị vào lớp 1–1 Tiếng Trung hôm nay đó!',
          icon: './assets/coach-lin.jpg',
        });
      }
      onTrigger?.('Đến giờ luyện Tiếng Trung hôm nay cùng Cô Linh rồi chị ơi!');
    }
  };

  const id = setInterval(check, 30000);
  return () => clearInterval(id);
}

export function downloadCalendarICSZh(timeStr = '20:30', days = [1, 2, 3, 4, 5, 6, 0]) {
  const [hh, mm] = (timeStr || '20:30').split(':').map((n) => Number(n) || 0);
  const start = new Date();
  start.setHours(hh, mm, 0, 0);
  if (start < new Date()) start.setDate(start.getDate() + 1);

  const end = new Date(start.getTime() + 15 * 60000);
  const fmt = (d) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;

  const dayMap = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  const byDay = (days && days.length ? days : [0, 1, 2, 3, 4, 5, 6]).map((d) => dayMap[d]).join(',');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//HuaSpeak Daily//Mandarin Coach//VI',
    'BEGIN:VEVENT',
    `UID:huaspeak-daily-zh-${Date.now()}@huaspeak`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `RRULE:FREQ=WEEKLY;BYDAY=${byDay}`,
    'SUMMARY:HuaSpeak Daily — Luyện giao tiếp Tiếng Trung 15 phút cùng Cô Linh',
    'DESCRIPTION:Mở HuaSpeak Daily để luyện nghe–nói Tiếng Trung Giản Thể, 4 thanh điệu và từ vựng mỗi ngày.',
    'BEGIN:VALARM',
    'TRIGGER:-PT5M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Sắp đến giờ luyện Tiếng Trung cùng Cô Linh!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'huaspeak-lich-hoc-tieng-trung.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
