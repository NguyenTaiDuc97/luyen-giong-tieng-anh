#!/usr/bin/env node
// USpeak Daily — Automated Daily Study Alarm Email Sender (for GitHub Actions or local CLI)
// Reads the real 60-day English curriculum and sends a clean HTML study reminder email.

import { ALL_DAYS } from '../src/data/curriculum.js';

const APP_URL = process.env.APP_URL || 'https://nguyentaiduc97.github.io/luyen-giong-tieng-anh/';
const IS_DRY_RUN = process.argv.includes('--dry-run');

function escHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getVietnamNow() {
  const now = new Date();
  // UTC+7 (Asia/Ho_Chi_Minh)
  return new Date(now.getTime() + 7 * 60 * 60 * 1000);
}

function pickTodayLesson(vnNow) {
  const startIso = process.env.ROADMAP_START_DATE || '2026-12-18';
  const startMs = Date.parse(`${startIso}T00:00:00Z`);
  const dayMs = 86400000;
  const elapsedDays = Number.isNaN(startMs)
    ? Math.floor(vnNow.getTime() / dayMs)
    : Math.max(0, Math.floor((vnNow.getTime() - startMs) / dayMs));
  const index = elapsedDays % ALL_DAYS.length;
  return ALL_DAYS[index] || ALL_DAYS[0];
}

function buildEmailContent() {
  const vnNow = getVietnamNow();
  const vnHour = vnNow.getUTCHours();
  const slotInput = (process.env.REMINDER_SLOT || '').toLowerCase();
  const slot = slotInput === 'morning' || slotInput === 'evening' ? slotInput : vnHour < 14 ? 'morning' : 'evening';

  const dayObj = pickTodayLesson(vnNow);
  const slotTitle = slot === 'morning' ? 'Buổi sáng (07:30)' : 'Buổi tối (21:00)';
  const missionText =
    slot === 'morning'
      ? 'Ôn 5 từ vựng trọng tâm & chạy 5 phút Shadowing 3 tốc độ khởi động giọng Mỹ!'
      : 'Luyện phản xạ Nghe ẩn chữ (Nói lướt Mỹ) & 10 phút Giao tiếp 1–1 cùng Coach Emma!';

  const vocabRows = (dayObj.vocab || [])
    .slice(0, 5)
    .map(
      (v) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#10325E;">
          ${escHtml(v.word)}
          <div style="font-size:12px;font-weight:400;color:#64748b;font-family:monospace;">${escHtml(v.ipa || '')}</div>
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#334155;font-size:14px;">
          ${escHtml(v.vi || '')}
          ${v.example ? `<div style="font-size:12px;color:#64748b;margin-top:3px;font-style:italic;">"${escHtml(v.example)}"</div>` : ''}
        </td>
      </tr>`
    )
    .join('');

  const subject = `⏰ [USpeak Daily] Đến giờ luyện giọng Mỹ — ${slotTitle} · Ngày ${dayObj.day}/60: ${dayObj.title}`;

  const text = [
    `Chào Anh Đức! Đến giờ học tiếng Anh (${slotTitle}) rồi.`,
    `Lộ trình hôm nay: Ngày ${dayObj.day}/60 — ${dayObj.title}`,
    `Nhiệm vụ: ${missionText}`,
    ``,
    `5 từ vựng trọng tâm hôm nay:`,
    ...(dayObj.vocab || []).slice(0, 5).map((v, i) => `${i + 1}. ${v.word} ${v.ipa || ''} — ${v.vi}`),
    ``,
    `Bấm mở USpeak Daily học ngay: ${APP_URL}`,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="vi">
<body style="margin:0;padding:24px 12px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 8px 24px rgba(16,50,94,0.08);">
    <div style="background:linear-gradient(135deg,#10325E,#1b4b8a);color:#ffffff;padding:26px 28px;">
      <div style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#ffb49e;">
        USPEAK DAILY · BÁO THỨC HỌC TIẾNG ANH MỖI NGÀY
      </div>
      <h1 style="margin:10px 0 6px;font-size:23px;line-height:1.3;">⏰ Đến giờ luyện giọng Mỹ rồi anh Đức!</h1>
      <p style="margin:0;font-size:14px;opacity:0.9;">${escHtml(slotTitle)} · Ngày ${dayObj.day} / 60 · ${escHtml(dayObj.title)}</p>
    </div>

    <div style="padding:24px 28px;color:#1e293b;">
      <div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:14px 16px;margin-bottom:20px;">
        <div style="font-size:12px;font-weight:700;color:#c2410c;text-transform:uppercase;letter-spacing:0.6px;">🎯 Nhiệm vụ ngay lúc này</div>
        <p style="margin:6px 0 0;font-size:14.5px;color:#431407;line-height:1.5;">${escHtml(missionText)}</p>
      </div>

      <h2 style="font-size:15px;color:#10325E;margin:0 0 10px;">🧠 5 từ vựng trọng tâm Ngày ${dayObj.day}</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:22px;">
        <tbody>${vocabRows}</tbody>
      </table>

      <div style="text-align:center;margin:22px 0 10px;">
        <a href="${escHtml(APP_URL)}" style="display:inline-block;background:#F97352;color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:13px 26px;border-radius:12px;">
          🚀 Bấm vào học ngay (Tăng tốc 5 phút) →
        </a>
      </div>
      <p style="text-align:center;font-size:12.5px;color:#64748b;margin:14px 0 0;">
        Mẹo: Duy trì 5–10 phút mỗi ngày để giữ chuỗi streak và luyện tai phản xạ nói lướt chuẩn Mỹ.
      </p>
    </div>
  </div>
</body>
</html>`;

  return { subject, text, html, slot, dayNum: dayObj.day, dayTitle: dayObj.title };
}

async function main() {
  const payload = buildEmailContent();

  if (IS_DRY_RUN) {
    console.log('[DRY-RUN] Subject:', payload.subject);
    console.log('[DRY-RUN] Slot:', payload.slot, '| Day:', payload.dayNum, '-', payload.dayTitle);
    console.log('[DRY-RUN] Text preview:\n' + payload.text);
    console.log('[DRY-RUN] HTML length:', payload.html.length, 'bytes');
    return;
  }

  const toEmail = (process.env.REMINDER_TO_EMAIL || '').trim();
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (!toEmail || !smtpUser || !smtpPass) {
    console.log(
      'ℹ️ Chưa cấu hình đủ Secrets (REMINDER_TO_EMAIL, SMTP_USER, SMTP_PASS) trong GitHub Repository Settings -> Secrets -> Actions. Bỏ qua lượt gửi này.'
    );
    return;
  }

  const { default: nodemailer } = await import('nodemailer');
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const info = await transporter.sendMail({
    from: `"Coach Emma · USpeak Daily" <${smtpUser}>`,
    to: toEmail,
    subject: payload.subject,
    text: payload.text,
    html: payload.html,
  });

  console.log(`✅ Đã gửi Email báo thức (${payload.slot}, Ngày ${payload.dayNum}/60) tới ${toEmail}. MessageId: ${info.messageId}`);
}

main().catch((err) => {
  console.error('❌ Lỗi gửi email nhắc học:', err);
  process.exit(1);
});
