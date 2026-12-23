// USpeak Daily — Hệ thống Báo thức & Nhắc lịch học gửi về Email
// Gồm: Chuông báo thức Web Audio + Snooze 10 phút + Browser Notification + Gửi Email trực tiếp + Google Calendar 1-bấm + File .ics + Mã Google Apps Script

import { storage } from './storage.js';
import { ALL_DAYS } from '../data/curriculum.js';
import { startAlarmLoop, stopAlarmLoop } from './sfx.js';

const ICS_DAY_CODES = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const VI_DAY_NAMES = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_RE.test(String(email || '').trim());
}

function getAppUrl() {
  if (typeof window === 'undefined') return 'https://nguyentaiduc97.github.io/luyen-giong-tieng-anh/';
  const href = window.location.href.split('#')[0].split('?')[0];
  if (href.startsWith('http://127.0.0.1') || href.startsWith('http://localhost')) {
    return 'https://nguyentaiduc97.github.io/luyen-giong-tieng-anh/';
  }
  return href;
}

function getTodayDayObj() {
  const st = storage.getState();
  const curDayNum = st?.roadmap?.currentDay || 1;
  return ALL_DAYS.find((d) => d.day === curDayNum) || ALL_DAYS[0];
}

class ReminderEngine {
  constructor() {
    this.timerId = null;
    this.onInAppReminder = null;
    this.onAlarmRing = null;
    this.activeAlarm = null;
  }

  start(onInAppReminder, onAlarmRing = null) {
    this.onInAppReminder = onInAppReminder;
    this.onAlarmRing = onAlarmRing;
    if (this.timerId) clearInterval(this.timerId);
    this._checkSchedule();
    this.timerId = setInterval(() => this._checkSchedule(), 15000);
  }

  getDeviceNotificationContext() {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
      return {
        isIOS: false,
        isAndroid: false,
        isMobile: false,
        isStandalone: false,
        hasNotificationApi: false,
        permission: 'unsupported',
        canSendSystemNow: false,
      };
    }
    const ua = navigator.userAgent || '';
    const isIOS =
      /iPad|iPhone|iPod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1);
    const isAndroid = /Android/i.test(ua);
    const isStandalone =
      Boolean(window.navigator.standalone) ||
      (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches);
    const hasNotificationApi = 'Notification' in window;
    const permission = hasNotificationApi ? Notification.permission : 'unsupported';
    return {
      isIOS,
      isAndroid,
      isMobile: isIOS || isAndroid,
      isStandalone,
      hasNotificationApi,
      permission,
      canSendSystemNow: hasNotificationApi && permission === 'granted',
    };
  }

  getPermissionStatus() {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return Notification.permission;
  }

  async requestPermission() {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    if (Notification.permission === 'granted') return 'granted';
    try {
      return await Notification.requestPermission();
    } catch (_) {
      return 'denied';
    }
  }

  async sendNotification(title, body, { tag = 'uspeak-daily-reminder', skipInApp = false } = {}) {
    if (!skipInApp && this.onInAppReminder) {
      this.onInAppReminder({ title, body });
    }
    if (typeof window === 'undefined' || !('Notification' in window) || Notification.permission !== 'granted') {
      return { ok: false, channel: 'inapp' };
    }

    const notifOptions = {
      body,
      icon: './assets/icon.svg',
      badge: './assets/icon.svg',
      tag,
      renotify: true,
      requireInteraction: true,
      vibrate: [240, 120, 240, 120, 320],
      data: { url: getAppUrl() },
    };

    // Mobile browsers (iOS 16.4+ Home Screen PWA & Android Chrome) REQUIRE ServiceWorkerRegistration.showNotification
    if ('serviceWorker' in navigator) {
      try {
        const reg = await Promise.race([
          navigator.serviceWorker.ready,
          new Promise((resolve) => setTimeout(() => resolve(null), 1800)),
        ]);
        if (reg && typeof reg.showNotification === 'function') {
          await reg.showNotification(title, notifOptions);
          return { ok: true, channel: 'sw' };
        }
      } catch (_) {
        // Fall through to window.Notification
      }
    }

    try {
      const n = new Notification(title, notifOptions);
      n.onclick = () => {
        try {
          window.focus();
        } catch (_) {}
        n.close();
      };
      return { ok: true, channel: 'window' };
    } catch (_) {
      return { ok: false, channel: 'inapp' };
    }
  }

  async sendTestSystemNotification() {
    const ctx = this.getDeviceNotificationContext();
    if (!ctx.hasNotificationApi) {
      return {
        ok: false,
        reason: ctx.isIOS && !ctx.isStandalone ? 'ios-safari-needs-homescreen' : 'unsupported',
      };
    }
    let perm = ctx.permission;
    if (perm !== 'granted') {
      perm = await this.requestPermission();
    }
    if (perm !== 'granted') {
      return { ok: false, reason: 'denied' };
    }
    const dayObj = getTodayDayObj();
    const res = await this.sendNotification(
      '⏰ USpeak Daily — Thông báo trên máy hoạt động!',
      `Chào anh! Hôm nay Ngày ${dayObj.day}/90 (${dayObj.title}). Bấm vào thông báo này để vào luyện giọng Mỹ ngay.`,
      { tag: `uspeak-test-${Date.now()}`, skipInApp: true }
    );
    return { ok: res.ok, channel: res.channel, reason: res.ok ? 'sent' : 'failed' };
  }

  // Trigger full alarm: sound loop + modal popup + browser notification + optional automatic email
  async triggerAlarm({ slotId = 'manual', timeStr = '', label = '', isTest = false, autoSendEmail = true } = {}) {
    const state = storage.getState();
    const rem = state.reminders || {};
    const dayObj = getTodayDayObj();
    const now = new Date();
    const displayTime =
      timeStr || `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const displayLabel = label || (slotId === 'evening' ? rem.eveningLabel : rem.morningLabel) || 'Đến giờ luyện tiếng Anh giọng Mỹ!';

    const payload = {
      slotId,
      timeStr: displayTime,
      label: displayLabel,
      isTest,
      dayNum: dayObj.day,
      dayTitle: dayObj.title,
      streak: state.stats?.streak || 1,
      emailSent: false,
      emailStatusText: '',
    };

    this.activeAlarm = payload;

    if (rem.alarmSoundEnabled !== false) {
      try {
        startAlarmLoop();
      } catch (_) {}
    }

    this.sendNotification(
      `⏰ Báo thức USpeak Daily (${displayTime})`,
      `${displayLabel} — Ngày ${dayObj.day}/90: ${dayObj.title}. Giữ chuỗi ${payload.streak} ngày!`
    );

    if (this.onAlarmRing) {
      this.onAlarmRing(payload);
    }

    // Automatically email user when a scheduled alarm fires (and when email is enabled)
    if (autoSendEmail && rem.emailEnabled !== false && isValidEmail(rem.email) && !isTest) {
      const emailRes = await this.sendEmailReminder({
        email: rem.email,
        slotLabel: displayLabel,
        timeStr: displayTime,
        dayObj,
        streak: payload.streak,
        isTest: false,
      });
      payload.emailSent = emailRes.ok;
      payload.emailStatusText = emailRes.message;
      if (this.onAlarmRing && this.activeAlarm === payload) {
        this.onAlarmRing({ ...payload });
      }
    }

    return payload;
  }

  dismissAlarm() {
    stopAlarmLoop();
    this.activeAlarm = null;
    storage.updateReminders({ snoozeUntil: null });
  }

  snoozeAlarm(minutes = 10) {
    stopAlarmLoop();
    const until = Date.now() + minutes * 60 * 1000;
    const prev = this.activeAlarm;
    this.activeAlarm = null;
    storage.updateReminders({ snoozeUntil: until });
    return {
      snoozeUntil: until,
      label: prev?.label || 'Báo thức học tiếng Anh USpeak Daily',
    };
  }

  getNextAlarmInfo(nowInput = new Date()) {
    const state = storage.getState();
    const rem = state.reminders || {};
    if (!rem.enabled) return null;

    const now = new Date(nowInput);

    // Check active snooze first
    if (rem.snoozeUntil && rem.snoozeUntil > now.getTime()) {
      const diffMinutes = Math.max(1, Math.ceil((rem.snoozeUntil - now.getTime()) / 60000));
      const d = new Date(rem.snoozeUntil);
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      return {
        slotId: 'snooze',
        label: 'Báo lại sau nghỉ ngắn (Snooze)',
        timeStr: `${hh}:${mm}`,
        dayLabel: 'Hôm nay',
        diffMinutes,
        countdownText: `Còn ${diffMinutes} phút nữa báo lại`,
      };
    }

    const activeDays = rem.daysOfWeek || [1, 2, 3, 4, 5, 6, 0];
    if (!activeDays.length) return null;

    const slots = [];
    if (rem.morningEnabled !== false && rem.morningTime) {
      slots.push({ id: 'morning', time: rem.morningTime, label: rem.morningLabel || 'Học từ vựng buổi sáng' });
    }
    if (rem.eveningEnabled !== false && rem.eveningTime) {
      slots.push({ id: 'evening', time: rem.eveningTime, label: rem.eveningLabel || 'Luyện giao tiếp buổi tối' });
    }
    if (!slots.length) return null;

    let best = null;
    for (let offset = 0; offset <= 7; offset++) {
      const candidateDay = new Date(now);
      candidateDay.setDate(now.getDate() + offset);
      const dow = candidateDay.getDay();
      if (!activeDays.includes(dow)) continue;

      for (const slot of slots) {
        const [h, m] = slot.time.split(':').map(Number);
        if (Number.isNaN(h) || Number.isNaN(m)) continue;
        const target = new Date(candidateDay);
        target.setHours(h, m, 0, 0);
        const diffMs = target.getTime() - now.getTime();
        if (diffMs <= 10000) continue; // Already passed

        if (!best || diffMs < best.diffMs) {
          const diffMinutes = Math.ceil(diffMs / 60000);
          const hrs = Math.floor(diffMinutes / 60);
          const mins = diffMinutes % 60;
          const countdownText =
            hrs >= 24
              ? `Còn ${Math.floor(hrs / 24)} ngày ${hrs % 24} giờ`
              : hrs > 0
                ? `Còn ${hrs} giờ ${mins} phút`
                : `Còn ${mins} phút nữa`;

          best = {
            slotId: slot.id,
            label: slot.label,
            timeStr: slot.time,
            dayLabel: offset === 0 ? 'Hôm nay' : offset === 1 ? 'Ngày mai' : VI_DAY_NAMES[dow],
            diffMs,
            diffMinutes,
            countdownText,
          };
        }
      }
      if (best) break;
    }

    return best;
  }

  _checkSchedule() {
    const state = storage.getState();
    const rem = state.reminders;
    if (!rem || !rem.enabled) return;

    const now = new Date();

    // 1. Check active snooze
    if (rem.snoozeUntil && now.getTime() >= rem.snoozeUntil) {
      storage.updateReminders({ snoozeUntil: null });
      this.triggerAlarm({
        slotId: 'snooze',
        label: 'Hết giờ báo lại (Snooze) — Bật mic luyện 5 phút với Coach Emma nào anh!',
        autoSendEmail: false,
      });
      return;
    }

    // 2. Check scheduled daily slots
    const dow = now.getDay();
    if (!(rem.daysOfWeek || []).includes(dow)) return;

    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const currentHM = `${hh}:${mm}`;
    const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

    const slots = [];
    if (rem.morningEnabled !== false && rem.morningTime) {
      slots.push({ id: 'morning', time: rem.morningTime, label: rem.morningLabel });
    }
    if (rem.eveningEnabled !== false && rem.eveningTime) {
      slots.push({ id: 'evening', time: rem.eveningTime, label: rem.eveningLabel });
    }

    for (const slot of slots) {
      const fireKey = `${todayKey}_${slot.id}`;
      if (currentHM === slot.time && !(rem.lastFiredKeys || {})[fireKey]) {
        const nextFired = { ...(rem.lastFiredKeys || {}), [fireKey]: true };
        storage.updateReminders({ lastFiredKeys: nextFired });
        this.triggerAlarm({
          slotId: slot.id,
          timeStr: slot.time,
          label: slot.label,
          isTest: false,
          autoSendEmail: true,
        });
      }
    }
  }

  // Send a real email reminder directly to the user's inbox (via custom Google Apps Script webhook OR free FormSubmit AJAX)
  async sendEmailReminder({ email, slotLabel, timeStr, dayObj, streak, isTest = false } = {}) {
    const state = storage.getState();
    const rem = state.reminders || {};
    const targetEmail = String(email || rem.email || '').trim();
    if (!isValidEmail(targetEmail)) {
      return {
        ok: false,
        message: 'Vui lòng nhập địa chỉ Email hợp lệ trước khi gửi nhắc học.',
      };
    }

    const day = dayObj || getTodayDayObj();
    const curStreak = streak ?? state.stats?.streak ?? 1;
    const appUrl = getAppUrl();
    const displayTime = timeStr || rem.morningTime || '07:30';
    const label = slotLabel || rem.morningLabel || 'Luyện phát âm & giao tiếp chuẩn Mỹ';
    const vocabLines = (day.vocab || [])
      .slice(0, 5)
      .map((v, idx) => `${idx + 1}. ${v.word} ${v.ipa || ''} — ${v.vi}`)
      .join('\n');

    const subject = isTest
      ? `⏰ [Test Báo thức] USpeak Daily — Nhắc học Tiếng Anh (${displayTime})`
      : `⏰ [USpeak Daily] Đến giờ học Tiếng Anh (${displayTime}) — Ngày ${day.day}/90`;

    const messageBody = [
      `Chào Anh Đức! Đến giờ luyện giọng Mỹ cùng Coach Emma rồi (${displayTime}).`,
      ``,
      `📌 Nhiệm vụ: ${label}`,
      `📘 Lộ trình hôm nay: Ngày ${day.day}/90 — ${day.title}`,
      `🔥 Chuỗi học hiện tại: ${curStreak} ngày liên tiếp`,
      ``,
      `🧠 5 từ vựng trọng tâm hôm nay:`,
      vocabLines || 'Ôn nhanh 5 phút trong chế độ Tăng tốc 5 phút!',
      ``,
      `🚀 Bấm vào học ngay (chỉ 5 phút Tăng tốc hoặc 10 phút Giao tiếp 1–1):`,
      appUrl,
    ].join('\n');

    // Mode 1: Custom Google Apps Script Web App URL (if user set one up)
    const webhookUrl = String(rem.emailWebhookUrl || '').trim();
    if (webhookUrl && webhookUrl.startsWith('https://')) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            to: targetEmail,
            subject,
            text: messageBody,
            appUrl,
            dayNum: day.day,
            dayTitle: day.title,
            timeStr: displayTime,
            streak: curStreak,
          }),
        });
        storage.updateReminders({ lastEmailSentAt: new Date().toISOString() });
        return {
          ok: true,
          provider: 'webhook',
          needsActivation: false,
          message: `Đã gửi lệnh báo thức Email qua Google Apps Script tới ${targetEmail}!`,
        };
      } catch (err) {
        return {
          ok: false,
          provider: 'webhook',
          message: `Không gửi được qua Webhook (${err?.message || 'lỗi mạng'}). Thử kiểm tra lại URL hoặc để trống để dùng gửi trực tiếp.`,
        };
      }
    }

    // Mode 2: Free zero-config FormSubmit AJAX endpoint
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'box',
          _captcha: 'false',
          'Khung giờ báo thức': `${displayTime} (${rem.morningTime} sáng & ${rem.eveningTime} tối)`,
          'Nhiệm vụ hôm nay': `Ngày ${day.day}/90 — ${day.title}`,
          'Chi tiết bài học': messageBody,
          'Link vào học ngay': appUrl,
        }),
      });

      const data = await res.json().catch(() => ({}));
      const rawMsg = String(data?.message || '');
      const needsActivation = /confirm|activate|activation/i.test(rawMsg);

      if (res.ok || data?.success === 'true' || data?.success === true || needsActivation) {
        storage.updateReminders({ lastEmailSentAt: new Date().toISOString() });
        return {
          ok: true,
          provider: 'formsubmit',
          needsActivation,
          message: needsActivation
            ? `Đã gửi email kích hoạt lần đầu tới ${targetEmail}! Anh mở hộp thư (kiểm tra cả mục Quảng cáo/Spam) bấm nút "Activate Form" 1 lần duy nhất để các lần sau thư báo thức vào thẳng Inbox nhé.`
            : `Đã gửi Email báo thức học tiếng Anh tới ${targetEmail} thành công! Anh kiểm tra hộp thư ngay nhé.`,
        };
      }

      return {
        ok: false,
        provider: 'formsubmit',
        message: rawMsg || 'Dịch vụ gửi mail tạm thời bận. Anh hãy dùng nút Google Calendar hoặc mã Google Apps Script bên dưới để nhận mail tự động 100% nhé!',
      };
    } catch (_) {
      return {
        ok: false,
        provider: 'formsubmit',
        message: 'Không kết nối được máy chủ gửi mail lúc này (có thể do mạng chặn). Anh dùng Google Calendar 1-bấm hoặc Google Apps Script bên dưới nhé!',
      };
    }
  }

  // Build 1-click Google Calendar recurring event URL (rings phone + sends Gmail notification automatically every day!)
  buildGoogleCalendarUrl(slot = 'morning') {
    const state = storage.getState();
    const rem = state.reminders || {};
    const timeStr = slot === 'evening' ? rem.eveningTime || '21:00' : rem.morningTime || '07:30';
    const label =
      slot === 'evening'
        ? rem.eveningLabel || 'Luyện phát âm & giao tiếp 10 phút với Coach Emma'
        : rem.morningLabel || 'Ôn 5 từ vựng & khởi động giọng Mỹ';
    const days = (rem.daysOfWeek || [1, 2, 3, 4, 5, 6, 0]).map((d) => ICS_DAY_CODES[d]).join(',');

    const [h, m] = timeStr.split(':').map((v) => Number(v) || 0);
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
    if (start.getTime() < now.getTime()) {
      start.setDate(start.getDate() + 1);
    }
    const end = new Date(start.getTime() + 15 * 60 * 1000);

    const fmt = (d) =>
      `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(
        d.getHours()
      ).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;

    const appUrl = getAppUrl();
    const details = [
      `⏰ Báo thức học Tiếng Anh hằng ngày cùng Coach Emma (USpeak Daily).`,
      `📌 Nhiệm vụ: ${label}`,
      `🚀 Mở app vào học ngay: ${appUrl}`,
      ``,
      `💡 Mẹo trong Google Calendar: Chọn Thông báo "Email" (trước 5 phút) + "Thông báo" (đúng giờ) để Google tự gửi Mail & reo chuông điện thoại mỗi ngày!`,
    ].join('\n');

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `⏰ [USpeak Daily] ${slot === 'evening' ? 'Giao tiếp Tối' : 'Từ vựng Sáng'} — ${label}`,
      dates: `${fmt(start)}/${fmt(end)}`,
      ctz: 'Asia/Ho_Chi_Minh',
      recur: `RRULE:FREQ=WEEKLY;BYDAY=${days}`,
      details,
      location: appUrl,
    });

    if (isValidEmail(rem.email)) {
      params.set('add', rem.email.trim());
    }

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  // Generate ready-to-paste Google Apps Script code so Gmail sends a rich HTML study alarm email EVERY DAY automatically (100% free, zero SMTP password!)
  generateGoogleAppsScriptCode() {
    const state = storage.getState();
    const rem = state.reminders || {};
    const email = isValidEmail(rem.email) ? rem.email.trim() : 'YOUR_EMAIL@gmail.com';
    const [mH, mM] = (rem.morningTime || '07:30').split(':').map((v) => Number(v) || 0);
    const [eH, eM] = (rem.eveningTime || '21:00').split(':').map((v) => Number(v) || 0);
    const activeDays = JSON.stringify(rem.daysOfWeek || [1, 2, 3, 4, 5, 6, 0]);
    const appUrl = getAppUrl();

    return `// === USpeak Daily — Tự động gửi Email Báo thức học Tiếng Anh mỗi ngày (Chạy miễn phí 100% trên Gmail của anh) ===
// Cách bật trong 60 giây:
// 1. Mở https://script.google.com -> Dự án mới (New Project)
// 2. Xóa hết code mẫu, dán toàn bộ đoạn code này vào -> bấm Lưu (Ctrl+S)
// 3. Chọn hàm "setupUSpeakDailyAlarm" trên thanh công cụ -> bấm Chạy (Run) & cấp quyền Gmail 1 lần duy nhất!

const CONFIG = {
  TO_EMAIL: ${JSON.stringify(email)},
  APP_URL: ${JSON.stringify(appUrl)},
  MORNING_HOUR: ${mH},
  MORNING_MIN: ${mM},
  EVENING_HOUR: ${eH},
  EVENING_MIN: ${eM},
  ACTIVE_DAYS: ${activeDays}, // 0=CN, 1=T2 ... 6=T7
};

function setupUSpeakDailyAlarm() {
  // Xóa lịch cũ để tránh gửi trùng
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger('sendMorningStudyEmail')
    .timeBased().everyDays(1).atHour(CONFIG.MORNING_HOUR).nearMinute(CONFIG.MORNING_MIN)
    .inTimezone('Asia/Ho_Chi_Minh').create();

  ScriptApp.newTrigger('sendEveningStudyEmail')
    .timeBased().everyDays(1).atHour(CONFIG.EVENING_HOUR).nearMinute(CONFIG.EVENING_MIN)
    .inTimezone('Asia/Ho_Chi_Minh').create();

  // Gửi ngay 1 email kiểm tra để anh xác nhận đã chạy ngon
  sendStudyEmail_('Kiểm tra kích hoạt thành công!', 'Lịch báo thức gửi Email tự động Sáng & Tối đã được bật.');
  Logger.log('✅ Đã bật báo thức Email hằng ngày cho ' + CONFIG.TO_EMAIL);
}

function sendMorningStudyEmail() {
  if (!isActiveToday_()) return;
  sendStudyEmail_('Buổi sáng (${rem.morningTime || '07:30'})', 'Ôn 5 từ vựng & chạy Tăng tốc 5 phút khởi động giọng Mỹ!');
}

function sendEveningStudyEmail() {
  if (!isActiveToday_()) return;
  sendStudyEmail_('Buổi tối (${rem.eveningTime || '21:00'})', 'Luyện phản xạ Nghe ẩn chữ & Giao tiếp 1-1 với Coach Emma!');
}

function isActiveToday_() {
  const dow = new Date().getDay();
  return CONFIG.ACTIVE_DAYS.indexOf(dow) !== -1;
}

function sendStudyEmail_(slotTitle, missionText) {
  const dayNum = ((Math.floor(Date.now() / 86400000)) % 90) + 1;
  const subject = '⏰ [USpeak Daily] Đến giờ học Tiếng Anh — ' + slotTitle + ' (Ngày ' + dayNum + '/90)';
  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">' +
    '<div style="background:#10325E;color:#fff;padding:24px 26px;">' +
    '<div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#ffb49e;font-weight:700;">USPEAK DAILY · BÁO THỨC HỌC TIẾNG ANH</div>' +
    '<h2 style="margin:8px 0 4px;font-size:22px;">⏰ Chào Anh Đức, đến giờ luyện giọng Mỹ!</h2>' +
    '<p style="margin:0;opacity:.9;font-size:14px;">' + slotTitle + ' · Lộ trình Ngày ' + dayNum + '/90</p>' +
    '</div>' +
    '<div style="padding:22px 26px;background:#ffffff;color:#1e293b;line-height:1.6;">' +
    '<p style="margin:0 0 14px;font-size:15px;"><strong>🎯 Nhiệm vụ ngay lúc này:</strong> ' + missionText + '</p>' +
    '<ul style="padding-left:18px;margin:0 0 20px;font-size:14px;color:#334155;">' +
    '<li>🚀 <strong>Tăng tốc 5 phút</strong>: Shadowing 3 tốc độ (0.82x → 1.0x → 1.15x)</li>' +
    '<li>🎧 <strong>Nghe ẩn chữ</strong>: 1 clip Nói lướt Mỹ (gonna / wanna / gotta)</li>' +
    '<li>🎓 <strong>Lớp 1–1 cùng Coach Emma</strong>: Tự động bắt & sửa lỗi nói ngay lập tức</li>' +
    '</ul>' +
    '<a href="' + CONFIG.APP_URL + '" style="display:inline-block;background:#F97352;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:10px;font-size:15px;">🎙 Bấm mở USpeak Daily học ngay →</a>' +
    '</div></div>';

  MailApp.sendEmail({
    to: CONFIG.TO_EMAIL,
    subject: subject,
    htmlBody: htmlBody,
    name: 'Coach Emma · USpeak Daily'
  });
}

// Tùy chọn: Nếu anh Deploy làm Web App (Anyone) và dán URL vào app USpeak Daily,
// app sẽ gửi mail trực tiếp từ chính Gmail của anh mỗi khi bấm nút Gửi mail ngay!
function doPost(e) {
  const data = JSON.parse(e.postData.contents || '{}');
  MailApp.sendEmail({
    to: data.to || CONFIG.TO_EMAIL,
    subject: data.subject || '⏰ [USpeak Daily] Nhắc học Tiếng Anh',
    body: data.text || 'Đến giờ luyện tiếng Anh cùng Coach Emma rồi anh!',
    name: 'Coach Emma · USpeak Daily'
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}`;
  }

  // Build RFC-5545 recurring .ics calendar content with VTIMEZONE + Native Lock-Screen VALARM + clickable App URL
  buildCalendarICS() {
    const state = storage.getState();
    const rem = state.reminders || {};
    const days = (rem.daysOfWeek?.length ? rem.daysOfWeek : [1, 2, 3, 4, 5, 6, 0])
      .map((d) => ICS_DAY_CODES[d])
      .filter(Boolean)
      .join(',');
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const dateStamp = `${yyyy}${mm}${dd}`;
    const appUrl = getAppUrl();
    const userEmail = isValidEmail(rem.email) ? rem.email.trim() : '';

    const escapeIcsText = (s) =>
      String(s || '')
        .replace(/\\/g, '\\\\')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,')
        .replace(/\r?\n/g, '\\n');

    const makeEvent = (uid, timeStr, summary, desc) => {
      const [h, m] = (timeStr || '08:00').split(':');
      const hh = String(Number(h) || 0).padStart(2, '0');
      const mi = String(Number(m) || 0).padStart(2, '0');
      const totalEndMin = Number(hh) * 60 + Number(mi) + 15;
      const endH = String(Math.floor(totalEndMin / 60) % 24).padStart(2, '0');
      const endM = String(totalEndMin % 60).padStart(2, '0');
      const safeSummary = escapeIcsText(summary);
      const safeDesc = escapeIcsText(`${desc}\nBấm mở USpeak Daily học ngay: ${appUrl}`);

      const lines = [
        'BEGIN:VEVENT',
        `UID:${uid}@uspeak-daily`,
        `DTSTAMP:${dateStamp}T000000Z`,
        `DTSTART;TZID=Asia/Ho_Chi_Minh:${dateStamp}T${hh}${mi}00`,
        `DTEND;TZID=Asia/Ho_Chi_Minh:${dateStamp}T${endH}${endM}00`,
        `RRULE:FREQ=WEEKLY;BYDAY=${days}`,
        `SUMMARY:${safeSummary}`,
        `DESCRIPTION:${safeDesc}`,
        `LOCATION:${appUrl}`,
        `URL:${appUrl}`,
        'BEGIN:VALARM',
        'TRIGGER:PT0S',
        'ACTION:DISPLAY',
        `DESCRIPTION:⏰ ${safeSummary} — Mở app luyện 5 phút ngay!`,
        'END:VALARM',
        'BEGIN:VALARM',
        'TRIGGER:-PT5M',
        'ACTION:DISPLAY',
        `DESCRIPTION:⏳ 5 phút nữa đến giờ: ${safeSummary}`,
        'END:VALARM',
      ];

      if (userEmail) {
        lines.push(
          'BEGIN:VALARM',
          'TRIGGER:-PT5M',
          'ACTION:EMAIL',
          `SUMMARY:⏰ ${safeSummary}`,
          `DESCRIPTION:${safeDesc}`,
          `ATTENDEE:mailto:${userEmail}`,
          'END:VALARM'
        );
      }

      lines.push('END:VEVENT');
      return lines.join('\r\n');
    };

    const events = [];
    if (rem.morningEnabled !== false && rem.morningTime) {
      events.push(
        makeEvent(
          'uspeak-morning',
          rem.morningTime,
          `⏰ Học Tiếng Anh Sáng — ${rem.morningLabel || '5 từ vựng & khởi động giọng Mỹ'}`,
          'Báo thức USpeak Daily: Ôn 5 từ vựng + chạy Bootcamp 15p / Tăng tốc 5 phút cùng Coach Emma.'
        )
      );
    }
    if (rem.eveningEnabled !== false && rem.eveningTime) {
      events.push(
        makeEvent(
          'uspeak-evening',
          rem.eveningTime,
          `⏰ Học Tiếng Anh Tối — ${rem.eveningLabel || 'Giao tiếp 1-1 giọng Mỹ'}`,
          'Báo thức USpeak Daily: Luyện Nghe ẩn chữ & Giao tiếp 1-1 với Coach Emma.'
        )
      );
    }

    if (!events.length) {
      events.push(
        makeEvent(
          'uspeak-daily-default',
          rem.morningTime || '07:30',
          '⏰ Học Tiếng Anh — USpeak Daily',
          'Báo thức luyện nghe & giao tiếp tiếng Anh giọng Mỹ mỗi ngày cùng Coach Emma.'
        )
      );
    }

    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//USpeak Daily//American English Coach//VI',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:USpeak Daily — Báo thức Tiếng Anh',
      'X-WR-TIMEZONE:Asia/Ho_Chi_Minh',
      'BEGIN:VTIMEZONE',
      'TZID:Asia/Ho_Chi_Minh',
      'BEGIN:STANDARD',
      'DTSTART:19700101T000000',
      'TZOFFSETFROM:+0700',
      'TZOFFSETTO:+0700',
      'TZNAME:ICT',
      'END:STANDARD',
      'END:VTIMEZONE',
      ...events,
      'END:VCALENDAR',
    ].join('\r\n');
  }

  // Trigger native iPhone / Google / Outlook calendar import with Lock-Screen alerts
  downloadCalendarICS() {
    const ics = this.buildCalendarICS();
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'USpeak-Daily-Bao-Thuc-iPhone.ics';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Keep Blob URL alive 15s so iOS Safari's Download/Calendar prompt never cancels prematurely
    setTimeout(() => URL.revokeObjectURL(url), 15000);
    return ics;
  }
}

export const reminderEngine = new ReminderEngine();
