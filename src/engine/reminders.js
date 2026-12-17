// USpeak Daily — Hệ thống Nhắc lịch học mỗi ngày (Browser Notification + In-App Alert + Xuất lịch .ics cho iPhone/Google Calendar)

import { storage } from './storage.js';

const ICS_DAY_CODES = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

class ReminderEngine {
  constructor() {
    this.timerId = null;
    this.onInAppReminder = null;
  }

  start(onInAppReminder) {
    this.onInAppReminder = onInAppReminder;
    if (this.timerId) clearInterval(this.timerId);
    this._checkSchedule();
    this.timerId = setInterval(() => this._checkSchedule(), 30000);
  }

  getPermissionStatus() {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission;
  }

  async requestPermission() {
    if (!('Notification' in window)) return 'unsupported';
    if (Notification.permission === 'granted') return 'granted';
    try {
      return await Notification.requestPermission();
    } catch (_) {
      return 'denied';
    }
  }

  sendNotification(title, body) {
    if (this.onInAppReminder) {
      this.onInAppReminder({ title, body });
    }
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body,
          icon: './assets/icon.svg',
          badge: './assets/icon.svg',
          tag: 'uspeak-daily-reminder',
        });
      } catch (_) {
        // Fallback already handled via in-app toast
      }
    }
  }

  _checkSchedule() {
    const state = storage.getState();
    const rem = state.reminders;
    if (!rem || !rem.enabled) return;

    const now = new Date();
    const dow = now.getDay();
    if (!(rem.daysOfWeek || []).includes(dow)) return;

    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const currentHM = `${hh}:${mm}`;
    const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

    const slots = [
      { id: 'morning', time: rem.morningTime, label: rem.morningLabel },
      { id: 'evening', time: rem.eveningTime, label: rem.eveningLabel },
    ];

    for (const slot of slots) {
      if (!slot.time) continue;
      const fireKey = `${todayKey}_${slot.id}`;
      if (currentHM === slot.time && !(rem.lastFiredKeys || {})[fireKey]) {
        const nextFired = { ...(rem.lastFiredKeys || {}), [fireKey]: true };
        storage.updateReminders({ lastFiredKeys: nextFired });
        this.sendNotification(
          'USpeak Daily — Đến giờ luyện giọng Mỹ!',
          `${slot.label}. Chỉ 10 phút hôm nay để giữ chuỗi ${state.stats.streak} ngày!`
        );
      }
    }
  }

  // Generate recurring .ics calendar file so Google Calendar / Apple Calendar / Outlook notifies daily even when browser is closed
  downloadCalendarICS() {
    const state = storage.getState();
    const rem = state.reminders;
    const days = (rem.daysOfWeek || [1, 2, 3, 4, 5, 6, 0]).map((d) => ICS_DAY_CODES[d]).join(',');
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const dateStamp = `${yyyy}${mm}${dd}`;
    const appUrl = window.location.href.split('#')[0];

    const makeEvent = (uid, timeStr, summary, desc) => {
      const [h, m] = (timeStr || '08:00').split(':');
      const hh = String(Number(h) || 8).padStart(2, '0');
      const mi = String(Number(m) || 0).padStart(2, '0');
      const endMin = Number(mi) + 15;
      const endH = String((Number(hh) + Math.floor(endMin / 60)) % 24).padStart(2, '0');
      const endM = String(endMin % 60).padStart(2, '0');

      return [
        'BEGIN:VEVENT',
        `UID:${uid}@uspeak-daily`,
        `DTSTAMP:${dateStamp}T000000Z`,
        `DTSTART:${dateStamp}T${hh}${mi}00`,
        `DTEND:${dateStamp}T${endH}${endM}00`,
        `RRULE:FREQ=WEEKLY;BYDAY=${days}`,
        `SUMMARY:${summary}`,
        `DESCRIPTION:${desc}\\nMở app ngay: ${appUrl}`,
        'BEGIN:VALARM',
        'TRIGGER:-PT5M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${summary}`,
        'END:VALARM',
        'END:VEVENT',
      ].join('\r\n');
    };

    const events = [];
    if (rem.morningTime) {
      events.push(
        makeEvent(
          'uspeak-morning',
          rem.morningTime,
          `[USpeak Daily] ${rem.morningLabel}`,
          'Nhắc hẹn học từ vựng và phát âm chuẩn Mỹ mỗi sáng.'
        )
      );
    }
    if (rem.eveningTime) {
      events.push(
        makeEvent(
          'uspeak-evening',
          rem.eveningTime,
          `[USpeak Daily] ${rem.eveningLabel}`,
          'Nhắc hẹn luyện giao tiếp tiếng Anh giọng Mỹ 10 phút cùng Coach Emma.'
        )
      );
    }

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//USpeak Daily//American English Coach//VI',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      ...events,
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'USpeak-Daily-Reminders.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export const reminderEngine = new ReminderEngine();
