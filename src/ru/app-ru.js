// RuSpeak Daily — Ứng dụng Luyện Tiếng Nga Chuẩn Дорога в Россию & Поехали! (TRKI A1 → C2)
// Đồng bộ 100% giao diện Midnight Navy-Black Dark Studio, 5 tab chính & toàn bộ công năng VIP như EN & ZH!

import {
  RU_ALPHABET,
  RU_CURRICULUM_BY_LEVEL,
  RU_LEVEL_META,
  RU_PRONUNCIATION_DRILLS,
  RU_PRO_REALWORLD_PACKS,
  RU_SIX_CASES,
  getAllRuProPhrases,
  getAllRuVocab,
} from './data/curriculum-ru.js';
import { RU_VOICE_PRESETS, ruSpeechEngine } from './engine/speech-ru.js';
import { createProStudioController, renderProStudioDockHtml } from '../engine/pro-studio-ui.js';
import { analyzeRecordingAudio, renderAcousticReportHtml } from '../engine/acoustic-dsp.js';
import { createImmersionStudioController, renderImmersionHeroCardHtml } from '../engine/immersion-studio.js';
import { createLiveVoiceCallController, renderLiveCallHeroCardHtml } from '../engine/live-voice-call.js';
import { pickDailyIndex } from '../engine/daily-rotation.js';
import { createRussianZeroController, renderZeroHeroCardHtml } from './engine/zero-starter-ui.js';
import { dispatchFlowAction, openAiCoachModal, renderAiCoachCardHtml } from '../engine/ai-learning-coach.js';
import { applySavedFontScale, cycleFontScale, openUniversalSearchModal, renderSmartUxBarHtml } from '../engine/smart-ux-hub.js';
import { openAddictiveFeedModal, openInteractiveDramaModal } from '../engine/addictive-flow-feed.js';
import { openBossArenaModal, openFortuneWheelModal, renderArcadeGameHubHtml } from '../engine/speaking-boss-arena.js';

const STORAGE_KEY = 'ruspeak_daily_state_v1';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.completedZeroLessons)) parsed.completedZeroLessons = [];
      if (!Array.isArray(parsed.completedLessons)) parsed.completedLessons = [];
      return parsed;
    }
  } catch {}
  return {
    level: 'a1',
    voicePreset: 'warm-svetlana',
    xp: 0,
    streak: 1,
    spokenToday: 0,
    completedLessons: [],
    completedZeroLessons: [],
    lastStudyDate: new Date().toISOString().slice(0, 10),
  };
}

let state = loadState();
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function addXp(amount) {
  const num = typeof amount === 'number' ? amount : Number(amount?.xp) || 15;
  state.xp = (state.xp || 0) + num;
  state.spokenToday = (state.spokenToday || 0) + 1;
  saveState();
  updateChrome();
}

const ui = {
  tab: 'today', // today | learn | tutors | explore | progress
  learnSub: (state.completedLessons || []).length === 0 ? 'zero' : 'roadmap', // zero | roadmap | alphabet | vocab
  tutorSub: 'pronunciation', // pronunciation | coach
  vocabIdx: pickDailyIndex(16, { lang: 'ru', salt: 1 }),
  vocabFlipped: false,
  activeLesson: null,
  activeLetter: RU_ALPHABET[0],
  micBusyKey: null,
  lastDspReport: null,
  lastDspTargetKey: null,
  coachStep: pickDailyIndex(3, { lang: 'ru', salt: 2 }),
  coachReplies: [],
};

const toastContainer = document.getElementById('toast-container');
function showToast(title, detail = '') {
  if (!toastContainer) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<div class="toast-title">${esc(title)}</div>${detail ? `<div class="toast-detail">${esc(detail)}</div>` : ''}`;
  toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3000);
}

const proStudioRu = createProStudioController({
  lang: 'ru',
  speechEngine: ruSpeechEngine,
  packs: RU_PRO_REALWORLD_PACKS,
  allPhrases: getAllRuProPhrases(),
  onSessionReward: (xp) => {
    addXp(xp);
    renderMain();
  },
  onToast: (msg) => showToast(msg),
});

const ruZeroCtrl = createRussianZeroController({
  speechEngine: ruSpeechEngine,
  getCompletedIds: () => state.completedZeroLessons || [],
  onMarkLessonDone: (lessonId, xp) => {
    if (!Array.isArray(state.completedZeroLessons)) state.completedZeroLessons = [];
    if (!state.completedZeroLessons.includes(lessonId)) {
      state.completedZeroLessons.push(lessonId);
    }
    addXp(xp || 20);
  },
  onAwardXp: (xp) => addXp(xp),
  onUpgradeToA1: () => {
    state.level = 'a1';
    ui.learnSub = 'roadmap';
    saveState();
    renderMain();
    showToast('🎓 Chúc mừng tốt nghiệp Số 0 (A0)!', 'Chào mừng anh/chị bước lên lộ trình TRKI A1!');
  },
  onToast: (title, detail) => showToast(title, detail),
  onRenderRequest: () => renderMain(),
});

ruSpeechEngine.setPreset(state.voicePreset || 'warm-svetlana');

function getTrkiJourney() {
  const doneCount = (state.completedLessons || []).length;
  const xp = state.xp || 0;
  const score = Math.min(100, Math.round(20 + doneCount * 3.2 + xp / 35));
  if (score < 32) return { cur: 'A1', next: 'A2', vi: 'Nhập môn (ТЭУ)', pct: Math.min(95, score * 3) };
  if (score < 48) return { cur: 'A2', next: 'B1', vi: 'Sơ cấp (ТБУ)', pct: Math.round(((score - 32) / 16) * 100) };
  if (score < 64) return { cur: 'B1', next: 'B2', vi: 'Trung cấp (ТРКИ-1)', pct: Math.round(((score - 48) / 16) * 100) };
  if (score < 80) return { cur: 'B2', next: 'C1', vi: 'Trung cao (ТРКИ-2)', pct: Math.round(((score - 64) / 16) * 100) };
  if (score < 92) return { cur: 'C1', next: 'C2', vi: 'Cao cấp (ТРКИ-3)', pct: Math.round(((score - 80) / 12) * 100) };
  return { cur: 'C2', next: 'Bản xứ', vi: 'Tinh thông (ТРКИ-4)', pct: 96 };
}

function updateChrome() {
  const meta = RU_LEVEL_META[state.level] || RU_LEVEL_META.a1;
  const brand = document.getElementById('ru-brand-name');
  const mBrand = document.getElementById('mobile-ru-brand');
  const streakEl = document.getElementById('sidebar-streak-count');
  const dailyEl = document.getElementById('sidebar-daily-progress');
  const barEl = document.getElementById('sidebar-progress-bar');
  const voiceEl = document.getElementById('active-voice-label');
  const mStreak = document.getElementById('mobile-streak-pill');
  const mXp = document.getElementById('mobile-xp-pill');

  if (brand) brand.textContent = `RuSpeak ${meta.tag}`;
  if (mBrand) mBrand.textContent = `RuSpeak ${state.level.toUpperCase()}`;
  if (streakEl) streakEl.textContent = `${state.streak} ngày liên tiếp`;
  if (dailyEl) dailyEl.textContent = `${state.spokenToday} / 20 câu hôm nay`;
  if (barEl) barEl.style.width = `${Math.min(100, Math.round((state.spokenToday / 20) * 100))}%`;
  if (voiceEl) voiceEl.textContent = ruSpeechEngine.getBestVoiceLabel();
  if (mStreak) mStreak.textContent = `🔥 ${state.streak}`;
  if (mXp) mXp.textContent = `⚡ ${state.xp} XP`;

  document.querySelectorAll('#desktop-nav [data-tab], #mobile-nav [data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === ui.tab);
  });
}

function renderTopBar(title) {
  return `
    <div class="elsa-topbar">
      <h1 class="elsa-page-title">${esc(title)}</h1>
      <div class="elsa-topbar-right">
        <span class="elsa-stat-pill">🔥 ${state.streak}</span>
        <span class="elsa-stat-pill">⚡ ${state.xp} XP</span>
        <button type="button" class="elsa-icon-circle-btn" data-open-ru-voice="1" title="Studio Giọng Nga Trầm Ấm">🎙</button>
      </div>
    </div>
  `;
}

function renderLevelPills() {
  const levels = [
    ['a1', '🌱 A1'],
    ['a2', '🌿 A2'],
    ['b1', '📘 B1'],
    ['b2', '🎓 B2'],
    ['c1', '⚖️ C1'],
    ['c2', '👑 C2'],
  ];
  return `
    <div class="pro-pack-tabs" style="margin-bottom:10px;">
      ${levels
        .map(
          ([k, lbl]) =>
            `<button type="button" class="pro-pack-tab ${state.level === k ? 'active' : ''}" data-set-ru-level="${k}">${lbl}</button>`
        )
        .join('')}
    </div>
  `;
}

// ==================== TAB 1: HÔM NAY ====================
function renderTodayTab() {
  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const todayIdx = (new Date().getDay() + 6) % 7;
  const j = getTrkiJourney();
  const meta = RU_LEVEL_META[state.level] || RU_LEVEL_META.a1;

  return `
    <section class="elsa-screen">
      ${renderTopBar('Hôm nay')}

      <div class="elsa-streak-strip" aria-label="Chuỗi luyện Tiếng Nga 7 ngày">
        ${days
          .map(
            (lbl, i) => `
          <div class="elsa-day-cell ${i <= todayIdx ? 'active' : ''} ${i === todayIdx ? 'is-today' : ''}">
            <div class="elsa-drop-ring"><span class="elsa-drop-icon">💧</span></div>
            <span class="elsa-day-lbl">${lbl}</span>
          </div>
        `
          )
          .join('')}
      </div>

      ${renderSmartUxBarHtml('ru')}

      ${renderArcadeGameHubHtml('ru')}

      ${renderZeroHeroCardHtml(state.completedZeroLessons || [])}

      ${renderAiCoachCardHtml('ru', { stats: { streak: state.streak, totalXp: state.xp }, profile: { speechRate: ruSpeechEngine.speechRate } })}

      ${renderImmersionHeroCardHtml('ru')}

      ${renderLiveCallHeroCardHtml('ru')}

      ${renderProStudioDockHtml('ru')}

      <!-- Hành trình TRKI A1 -> C2 -->
      <div class="elsa-card elsa-journey-card">
        <div class="elsa-journey-top">
          <div>
            <span class="elsa-journey-kicker">Hành trình Tiếng Nga (Дорога в Россию · ${meta.tag})</span>
            <strong class="elsa-journey-lvl">TRKI ${j.cur} · ${j.vi}</strong>
          </div>
          <span class="elsa-journey-badge">${(state.completedLessons || []).length}/24 bài ›</span>
        </div>
        <div class="elsa-journey-bar-row">
          <span class="elsa-cefr-chip active">${j.cur}</span>
          <div class="elsa-journey-track">
            <div class="elsa-journey-fill" style="width:${j.pct}%"></div>
            <span class="elsa-journey-pct">${j.pct}%</span>
          </div>
          <span class="elsa-cefr-chip next">${j.next}</span>
        </div>
      </div>

      <!-- Lối tắt 33 Chữ cái & 6 Cách -->
      <div class="elsa-card">
        <div class="elsa-card-head">
          <h2 class="elsa-section-heading">🇷🇺 Cửa ải Tiếng Nga quan trọng</h2>
        </div>
        <div class="elsa-mission-list">
          <button type="button" class="elsa-mission-row" data-open-ru-zero="lessons">
            <span class="elsa-mission-ic">🚀</span>
            <div class="elsa-mission-copy">
              <strong>Lộ trình Số 0 (A0) · 10 Bài 5 Phút</strong>
              <span>Dành cho người chưa biết gì: Ghép vần, phiên âm Việt & 15 câu sinh tồn</span>
            </div>
            <span class="elsa-mission-pill">${(state.completedZeroLessons || []).length}/10 ›</span>
          </button>
          <button type="button" class="elsa-mission-row" data-go-learn-sub="alphabet">
            <span class="elsa-mission-ic">🔤</span>
            <div class="elsa-mission-copy">
              <strong>33 Chữ cái Cyrillic & Tập viết tay</strong>
              <span>Nghe từng chữ, mẹo đọc mềm/cứng & viết trực tiếp trên màn hình</span>
            </div>
            <span class="elsa-mission-pill">Mở ›</span>
          </button>
          <button type="button" class="elsa-mission-row" data-tab="tutors">
            <span class="elsa-mission-ic">👩‍🏫</span>
            <div class="elsa-mission-copy">
              <strong>Luyện 5 Cửa ải Phát âm & Cô Katya 1–1</strong>
              <span>Quy tắc Аканье (о→а), âm rung Р, Ы, dấu mềm Ь & ngữ điệu ИК-3</span>
            </div>
            <span class="elsa-mission-pill">Mở ›</span>
          </button>
          <button type="button" class="elsa-mission-row" data-tab="explore">
            <span class="elsa-mission-ic">📐</span>
            <div class="elsa-mission-copy">
              <strong>Sổ tay 6 Cách Tiếng Nga (Падежи)</strong>
              <span>Nắm trọn 6 Cách bằng ví dụ thực tế có giọng đọc Moskva</span>
            </div>
            <span class="elsa-mission-pill">Mở ›</span>
          </button>
        </div>
      </div>
    </section>
  `;
}

// ==================== TAB 2: HỌC (SỐ 0 A0 · LỘ TRÌNH A1-C2 · 33 CHỮ CYRILLIC · TỪ VỰNG) ====================
function renderLearnTab() {
  const meta = RU_LEVEL_META[state.level] || RU_LEVEL_META.a1;
  const lessons = RU_CURRICULUM_BY_LEVEL[state.level] || RU_CURRICULUM_BY_LEVEL.a1;
  const vocab = getAllRuVocab(state.level);
  const curWord = vocab[ui.vocabIdx % vocab.length] || vocab[0];

  let body = '';
  if (ui.learnSub === 'zero') {
    body = ruZeroCtrl.renderHtml();
  } else if (ui.learnSub === 'roadmap') {
    body = `
      ${renderLevelPills()}
      <div class="elsa-card" style="margin-bottom:12px;">
        <strong style="font-size:15px; color:#FFFFFF;">${esc(meta.title)}</strong>
        <p style="margin:4px 0 0; font-size:12.5px; color:#94A3B8;">${esc(meta.sub)}</p>
      </div>
      <div class="pro-phrase-list">
        ${lessons
          .map((ls) => {
            const done = (state.completedLessons || []).includes(ls.id);
            const dspHere = ui.lastDspTargetKey === ls.id ? ui.lastDspReport : null;
            return `
              <div class="pro-phrase-box ${done ? '' : 'highlight'}">
                <div class="pro-phrase-top">
                  <span class="pro-chunk-tag">${esc(ls.title)}</span>
                  <span class="pro-star-btn ${done ? 'active' : ''}">${done ? '✓ Đã xong' : '4 từ mới'}</span>
                </div>
                <p style="margin:0; font-size:12px; color:#7DD3FC;">📐 ${esc(ls.grammar)}</p>
                <p class="pro-phrase-main">${esc(ls.drillRu)}</p>
                <p class="pro-phrase-phonetic">${esc(ls.drillTranslit)}</p>
                <p class="pro-phrase-vi">${esc(ls.drillVi)}</p>
                <div class="pro-viet-tip"><strong>🇻🇳 Mẹo người Việt:</strong> ${esc(ls.vietTip)}</div>
                <div class="pro-phrase-actions">
                  <button type="button" class="pro-icon-btn" data-ru-speak="${esc(ls.drillRu)}">🔊 Nghe mẫu</button>
                  <button type="button" class="pro-icon-btn mic ${ui.micBusyKey === ls.id ? 'recording' : ''}" data-ru-mic-lesson="${ls.id}">
                    ${ui.micBusyKey === ls.id ? '⏹ Đang nghe...' : '🎙 Nói chấm DSP'}
                  </button>
                  <button type="button" class="pro-icon-btn" data-ru-open-words="${ls.id}">📘 Xem 4 từ</button>
                </div>
                ${dspHere ? renderAcousticReportHtml(dspHere) : ''}
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  } else if (ui.learnSub === 'alphabet') {
    const ch = ui.activeLetter || RU_ALPHABET[0];
    body = `
      <div class="elsa-card" style="margin-bottom:12px;">
        <div class="hw-word-banner" style="margin-bottom:10px;">
          <div class="hw-word-main">
            <strong>${esc(ch[0])}</strong>
            <span class="hw-word-pinyin">Đọc kiểu Việt: ${esc(ch[2])} (${esc(ch[1])})</span>
            <span class="hw-word-vi">VD: ${esc(ch[3])}</span>
          </div>
          <button type="button" class="pro-icon-btn" data-ru-speak="${esc(ch[3].split('(')[0].trim())}">🔊 Nghe</button>
        </div>

        <div class="hw-grid-wrap">
          <div class="hw-mi-grid" style="width:210px; height:210px;">
            <div class="hw-mi-lines"></div>
            <canvas id="ru-cyrillic-canvas" class="hw-fallback-canvas" width="210" height="210" style="width:210px; height:210px;"></canvas>
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" class="pro-icon-btn" id="ru-canvas-clear">🗑 Xóa viết lại</button>
            <button type="button" class="pro-icon-btn mic" data-ru-speak="${esc(ch[0].split(' ')[0])}">🔊 Nghe âm chữ cái</button>
          </div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:7px;">
        ${RU_ALPHABET.map(
          (item, i) => `
          <button type="button" class="pro-quick-tile ${item[0] === ch[0] ? 'active' : ''}" data-ru-letter-idx="${i}" style="${item[0] === ch[0] ? 'border-color:#38BDF8; background:rgba(37,99,235,0.28);' : ''}">
            <strong style="font-size:17px;">${esc(item[0])}</strong>
            <span>${esc(item[1])}</span>
          </button>
        `
        ).join('')}
      </div>
    `;
  } else {
    const dspHere = ui.lastDspTargetKey === curWord.id ? ui.lastDspReport : null;
    body = `
      ${renderLevelPills()}
      <div class="elsa-card" style="text-align:center; display:flex; flex-direction:column; gap:12px;">
        <span class="pro-chunk-tag" style="align-self:center;">Thẻ ${(ui.vocabIdx % vocab.length) + 1} / ${vocab.length} · ${meta.tag}</span>
        <div style="font-size:28px; font-weight:800; color:#FFFFFF;">${esc(curWord.ru)}</div>
        <div style="font-size:14px; color:#7DD3FC;">${esc(curWord.translit)}</div>
        <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="pro-icon-btn mic" data-ru-speak="${esc(curWord.ru)}">🔊 Nghe chuẩn</button>
          <button type="button" class="pro-icon-btn" data-ru-speak-slow="${esc(curWord.ru)}">🐢 Nghe chậm</button>
          <button type="button" class="pro-icon-btn" id="ru-vocab-flip">${ui.vocabFlipped ? '🙈 Ẩn nghĩa' : '👀 Lật xem nghĩa'}</button>
        </div>
        ${
          ui.vocabFlipped
            ? `
          <div class="pro-phrase-box" style="text-align:left;">
            <strong style="color:#FDE68A; font-size:16px;">${esc(curWord.vi)}</strong>
            <p class="pro-phrase-main" style="font-size:14.5px;">“${esc(curWord.exRu)}”</p>
            <p class="pro-phrase-vi">${esc(curWord.exVi)}</p>
            <button type="button" class="pro-icon-btn" data-ru-speak="${esc(curWord.exRu)}" style="align-self:flex-start;">🔊 Nghe câu ví dụ</button>
          </div>
        `
            : ''
        }
        <button type="button" class="pro-mic-btn ${ui.micBusyKey === curWord.id ? 'recording' : ''}" data-ru-mic-word="${curWord.id}">
          ${ui.micBusyKey === curWord.id ? '⏹ Đang nghe...' : '🎙 Đọc từ này để chấm DSP'}
        </button>
        ${dspHere ? renderAcousticReportHtml(dspHere) : ''}
        <div class="pro-srs-nav">
          <button type="button" class="btn btn-secondary" id="ru-vocab-prev">‹ Từ trước</button>
          <button type="button" class="btn btn-primary" id="ru-vocab-next">Từ tiếp ›</button>
          <button type="button" class="btn btn-secondary" data-pro-action="open-srs">⭐ Sổ SRS</button>
        </div>
      </div>
    `;
  }

  return `
    <section class="elsa-screen">
      ${renderTopBar('Học Tiếng Nga')}
      <div class="ru-learn-sub-bar" style="margin-bottom:12px;">
        <button type="button" class="pro-seg-btn ${ui.learnSub === 'zero' ? 'active' : ''}" data-learn-sub="zero">🚀 Số 0</button>
        <button type="button" class="pro-seg-btn ${ui.learnSub === 'roadmap' ? 'active' : ''}" data-learn-sub="roadmap">🗺 A1–C2</button>
        <button type="button" class="pro-seg-btn ${ui.learnSub === 'alphabet' ? 'active' : ''}" data-learn-sub="alphabet">🔤 Viết chữ</button>
        <button type="button" class="pro-seg-btn ${ui.learnSub === 'vocab' ? 'active' : ''}" data-learn-sub="vocab">📘 Từ vựng</button>
      </div>
      ${body}
    </section>
  `;
}

// ==================== TAB 3: GIA SƯ (PHÁT ÂM 5 CỬA ẢI & CÔ KATYA 1-1) ====================
function renderTutorsTab() {
  const coachTurns = [
    { ask: 'Здра́вствуйте! О́чень ра́да познако́миться. Как ваши дела́ сего́дня?', vi: 'Xin chào! Rất vui được làm quen. Hôm nay anh/chị có khỏe không?', hint: 'Спаси́бо, всё хорошо́! А у вас?' },
    { ask: 'Почему́ вы реши́ли изуча́ть ру́сский язы́к?', vi: 'Vì sao anh/chị quyết định học tiếng Nga?', hint: 'Мне нра́вится ру́сский язы́к, и он ну́жен для рабо́ты и путеше́ствий.' },
    { ask: 'Вы уже́ бы́ли в Москве́ и́ли плани́руете пое́здку в Росси́ю?', vi: 'Anh/chị đã từng tới Moskva hay đang lên kế hoạch đi Nga?', hint: 'Я плани́рую пое́здку в Москву́ в э́том году́!' },
  ];
  const turn = coachTurns[ui.coachStep % coachTurns.length];

  return `
    <section class="elsa-screen">
      ${renderTopBar('Gia sư AI · Cô Katya')}
      ${renderLiveCallHeroCardHtml('ru')}
      <div class="pro-segment-row" style="margin-bottom:12px;">
        <button type="button" class="pro-seg-btn ${ui.tutorSub === 'pronunciation' ? 'active' : ''}" data-tutor-sub="pronunciation">🗣 5 Cửa ải Phát âm</button>
        <button type="button" class="pro-seg-btn ${ui.tutorSub === 'coach' ? 'active' : ''}" data-tutor-sub="coach">👩‍🏫 Hội thoại Cô Katya</button>
      </div>

      ${
        ui.tutorSub === 'pronunciation'
          ? `
        <div class="pro-phrase-list">
          ${RU_PRONUNCIATION_DRILLS.map(
            (dr) => `
            <div class="pro-phrase-box">
              <span class="pro-chunk-tag">${esc(dr.badge)} · ${esc(dr.title)}</span>
              <div class="pro-viet-tip"><strong>🇻🇳 Kỹ thuật:</strong> ${esc(dr.tip)}</div>
              ${dr.phrases
                .map(
                  (ph, idx) => `
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding-top:4px; border-top:1px dashed rgba(148,173,255,0.14);">
                  <span style="font-size:14px; font-weight:700; color:#FFFFFF;">${esc(ph)}</span>
                  <div style="display:flex; gap:5px;">
                    <button type="button" class="pro-icon-btn" data-ru-speak="${esc(ph)}">🔊</button>
                    <button type="button" class="pro-icon-btn mic ${ui.micBusyKey === `${dr.id}-${idx}` ? 'recording' : ''}" data-ru-mic-phrase="${esc(ph)}" data-ru-mic-key="${dr.id}-${idx}">🎙</button>
                  </div>
                </div>
                ${ui.lastDspTargetKey === `${dr.id}-${idx}` && ui.lastDspReport ? renderAcousticReportHtml(ui.lastDspReport) : ''}
              `
                )
                .join('')}
            </div>
          `
          ).join('')}
        </div>
      `
          : `
        <div class="elsa-card" style="display:flex; flex-direction:column; gap:12px;">
          <div class="pro-partner-bubble">
            <span class="pro-chunk-tag" style="align-self:flex-start;">👩‍🏫 Cô Katya (Moskva) · Lượt ${(ui.coachStep % coachTurns.length) + 1}/${coachTurns.length}</span>
            <p>“${esc(turn.ask)}”</p>
            <span style="font-size:12.5px; color:#C7D2FE;">${esc(turn.vi)}</span>
            <button type="button" class="pro-icon-btn" data-ru-speak="${esc(turn.ask)}" style="align-self:flex-start;">🔊 Nghe Cô Katya nói</button>
          </div>

          <div class="pro-phrase-box">
            <span class="pro-chunk-tag">💡 Gợi ý trả lời chuẩn bản xứ</span>
            <p class="pro-phrase-main">${esc(turn.hint)}</p>
            <button type="button" class="pro-icon-btn" data-ru-speak="${esc(turn.hint)}" style="align-self:flex-start;">🔊 Nghe mẫu câu trả lời</button>
          </div>

          <button type="button" class="pro-mic-btn ${ui.micBusyKey === 'coach-turn' ? 'recording' : ''}" data-ru-mic-phrase="${esc(turn.hint)}" data-ru-mic-key="coach-turn">
            ${ui.micBusyKey === 'coach-turn' ? '⏹ Đang nghe anh/chị nói...' : '🎙 Bấm trả lời Cô Katya ngay'}
          </button>

          ${ui.lastDspTargetKey === 'coach-turn' && ui.lastDspReport ? renderAcousticReportHtml(ui.lastDspReport) : ''}

          <button type="button" class="btn btn-secondary pro-full-btn" id="ru-coach-next">Sang câu hỏi tiếp theo ›</button>
        </div>
      `
      }
    </section>
  `;
}

// ==================== TAB 4: KHÁM PHÁ (SỔ TAY 6 CÁCH ПАДЕЖИ & KHO THỰC CHIẾN) ====================
function renderExploreTab() {
  return `
    <section class="elsa-screen">
      ${renderTopBar('Khám phá · 6 Cách & Thực chiến')}
      <div class="elsa-card" style="margin-bottom:12px;">
        <h2 class="elsa-section-heading" style="margin-bottom:8px;">📐 Sổ Tay 6 Cách Tiếng Nga (Падежи) Dễ Nhớ Nhất</h2>
        <div class="pro-phrase-list">
          ${RU_SIX_CASES.map(
            (c) => `
            <div class="pro-phrase-box">
              <div class="pro-phrase-top">
                <span class="pro-chunk-tag">Cách ${c.num} · ${esc(c.ask)}</span>
                <button type="button" class="pro-icon-btn" data-ru-speak="${esc(c.ex.split('(')[0].trim())}">🔊 Nghe VD</button>
              </div>
              <strong style="font-size:14.5px; color:#FFFFFF;">${esc(c.ru)}</strong>
              <p class="pro-phrase-vi">${esc(c.use)}</p>
              <p class="pro-phrase-phonetic">VD: ${esc(c.ex)}</p>
            </div>
          `
          ).join('')}
        </div>
      </div>

      <button type="button" class="btn btn-primary pro-full-btn" data-pro-action="open-packs">📚 Mở Kho Thực Chiến A1–C2 & Mẹo Người Việt</button>
    </section>
  `;
}

// ==================== TAB 5: TIẾN ĐỘ & STUDIO GIỌNG ẤM TIẾNG NGA ====================
function renderProgressTab() {
  const j = getTrkiJourney();
  return `
    <section class="elsa-screen">
      ${renderTopBar('Tiến độ & Giọng Studio')}
      <div class="pro-summary-stats" style="margin-bottom:14px;">
        <div><strong>${state.streak}</strong><span>Chuỗi ngày</span></div>
        <div><strong>${state.xp} XP</strong><span>Tổng điểm</span></div>
        <div><strong>TRKI ${j.cur}</strong><span>Trình độ</span></div>
      </div>

      <div class="elsa-card" style="display:flex; flex-direction:column; gap:10px;">
        <h2 class="elsa-section-heading">🎙 Studio Giọng Đọc Tiếng Nga Chuẩn Moskva</h2>
        <p style="margin:0; font-size:12.5px; color:#94A3B8;">Chọn giọng Nam trầm (Dmitry) hoặc Nữ ấm (Svetlana / Cô Katya) — phát mượt ngay cả khi iPhone gạt im lặng!</p>
        <div class="elsa-voice-preset-grid">
          ${Object.values(RU_VOICE_PRESETS)
            .map(
              (p) => `
            <button type="button" class="elsa-voice-preset-btn ${state.voicePreset === p.id ? 'active' : ''}" data-ru-preset="${p.id}">
              <strong>${esc(p.label)}</strong>
              <span>${esc(p.desc)}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <button type="button" class="btn btn-primary pro-full-btn" id="ru-audition-voice">🔊 Nghe thử giọng Tiếng Nga ngay</button>
      </div>
    </section>
  `;
}

function mountCyrillicCanvas() {
  const canvas = document.getElementById('ru-cyrillic-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const ch = (ui.activeLetter?.[0] || 'А а').split(' ')[0];
  const drawGuide = () => {
    ctx.clearRect(0, 0, 210, 210);
    ctx.fillStyle = 'rgba(148, 173, 255, 0.22)';
    ctx.font = 'bold 138px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch, 105, 114);
  };
  drawGuide();
  let drawing = false;
  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 210, y: ((e.clientY - r.top) / r.height) * 210 };
  };
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    drawing = true;
    const p = pos(e);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });
  const stop = () => { drawing = false; };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);
  document.getElementById('ru-canvas-clear')?.addEventListener('click', drawGuide);
}

function runRuMicCheck(targetText, key, lessonIdToComplete = null) {
  if (ui.micBusyKey === key) {
    ruSpeechEngine.stopListening();
    ui.micBusyKey = null;
    renderMain();
    return;
  }
  ui.micBusyKey = key;
  renderMain();
  ruSpeechEngine.startListening({
    onResult: async (res) => {
      ui.micBusyKey = null;
      const report = await analyzeRecordingAudio({
        blob: ruSpeechEngine.lastRecordingBlob || null,
        url: res?.recordingUrl || ruSpeechEngine.lastRecordingUrl || null,
        lang: 'en', // uses Western stress/F0/ending-clarity acoustic analyzer cleanly for Cyrillic too
        targetText: targetText.replace(/[\u0301]/g, ''),
        spokenText: res?.transcript || '',
      });
      // Re-score word accuracy for Cyrillic tokens cleanly
      const cleanRu = (s) =>
        String(s || '')
          .replace(/[\u0301]/g, '')
          .toLowerCase()
          .replace(/[^а-яё0-9\s]/gi, ' ')
          .split(/\s+/)
          .filter(Boolean);
      const tWords = cleanRu(targetText);
      const sSet = new Set(cleanRu(res?.transcript || ''));
      const matched = tWords.filter((w) => sSet.has(w)).length;
      const wordAcc = tWords.length ? Math.round((matched / tWords.length) * 100) : 78;
      report.overallScore = Math.max(40, Math.min(99, Math.round(wordAcc * 0.55 + (report.metrics?.[1]?.score || 78) * 0.45)));
      if (report.metrics?.[3]) {
        report.metrics[3] = { label: 'Khớp từ Nga', score: wordAcc, detail: `${matched}/${tWords.length} từ` };
      }
      report.breakdown = tWords.map((w) => ({ word: w, status: sSet.has(w) ? 'good' : 'warn', note: sSet.has(w) ? 'Chuẩn' : 'Cần đọc rõ hơn' }));

      ui.lastDspReport = report;
      ui.lastDspTargetKey = key;
      addXp(15);
      if (lessonIdToComplete && report.overallScore >= 70 && !state.completedLessons.includes(lessonIdToComplete)) {
        state.completedLessons.push(lessonIdToComplete);
        saveState();
        showToast('🎉 Hoàn thành bài học Tiếng Nga!', `+15 XP · Điểm âm học ${report.overallScore}/100`);
      }
      renderMain();
    },
    onError: () => {
      ui.micBusyKey = null;
      renderMain();
    },
  });
}

function renderMain() {
  const main = document.getElementById('main-content');
  if (!main) return;
  if (ui.tab === 'today') main.innerHTML = renderTodayTab();
  else if (ui.tab === 'learn') main.innerHTML = renderLearnTab();
  else if (ui.tab === 'tutors') main.innerHTML = renderTutorsTab();
  else if (ui.tab === 'explore') main.innerHTML = renderExploreTab();
  else main.innerHTML = renderProgressTab();

  updateChrome();
  if (ui.tab === 'learn' && ui.learnSub === 'alphabet') {
    mountCyrillicCanvas();
  }
}

const immersionRu = createImmersionStudioController({
  lang: 'ru',
  speechEngine: ruSpeechEngine,
  onReward: (xp) => {
    try {
      addXp(xp);
      renderMain();
    } catch {}
  },
  onToast: (title, detail) => {
    try { showToast(title, detail); } catch {}
  },
  onStateChange: () => {
    try { renderMain(); } catch {}
  },
});

const liveCallRu = createLiveVoiceCallController({
  lang: 'ru',
  speechEngine: ruSpeechEngine,
  onTurnComplete: ({ xp }) => {
    try { addXp(xp); } catch {}
  },
  onCallFinish: () => {
    try { renderMain(); } catch {}
  },
  onToast: (title, detail) => {
    try { showToast(title, detail); } catch {}
  },
});

const runFlowActionRu = (action) => {
  if (action === 'live-call') return liveCallRu.open();
  if (action === 'fluency-432') return proStudioRu.openFluencyStudio('432');
  if (action === 'fluency-retell') return proStudioRu.openFluencyStudio('retell');
  if (action === 'fluency-native') return proStudioRu.openFluencyStudio('native');
  if (action === 'commute-vault') return proStudioRu.openCommuteMode('vault');
  if (action === 'commute-packs') return proStudioRu.openCommuteMode('packs');
  if (action === 'srs') return proStudioRu.openSrsDeckModal();
  if (action === 'reflex-brain') return proStudioRu.openReflexBrainModal();
};

if (typeof window !== 'undefined') {
  applySavedFontScale();
  window.addEventListener('uspeak:flow-action', (e) => {
    if (!e?.detail?.lang || e.detail.lang === 'ru') {
      runFlowActionRu(e.detail?.action);
    }
  });
}

const launchAddictiveFeedRu = () =>
  openAddictiveFeedModal({
    lang: 'ru',
    speechEngine: ruSpeechEngine,
    onReward: ({ xp = 15, gems = 0 }) => {
      state.xp = (state.xp || 0) + xp;
      state.gems = (state.gems || 10) + gems;
      saveState();
      renderMain();
    },
    onToast: (msg) => showToast(msg),
    onSwitchToDrama: () => launchDramaStudioRu(),
  });

const launchDramaStudioRu = () =>
  openInteractiveDramaModal({
    lang: 'ru',
    speechEngine: ruSpeechEngine,
    onReward: ({ xp = 35, gems = 2 }) => {
      state.xp = (state.xp || 0) + xp;
      state.gems = (state.gems || 10) + gems;
      saveState();
      renderMain();
    },
    onToast: (msg) => showToast(msg),
    onSwitchToFeed: () => launchAddictiveFeedRu(),
  });

const rewardArcadeRu = ({ xp = 25, gems = 0 }) => {
  state.xp = (state.xp || 0) + xp;
  state.gems = (state.gems || 10) + gems;
  saveState();
  renderMain();
};

const launchBossArenaRu = () =>
  openBossArenaModal({
    lang: 'ru',
    speechEngine: ruSpeechEngine,
    onReward: rewardArcadeRu,
    onToast: (msg) => showToast(msg),
    onOpenWheel: () => launchFortuneWheelRu(),
  });

const launchFortuneWheelRu = () =>
  openFortuneWheelModal({
    lang: 'ru',
    onReward: rewardArcadeRu,
    onToast: (msg) => showToast(msg),
    onOpenBoss: () => launchBossArenaRu(),
  });

document.addEventListener('click', (e) => {
  const bossBtn = e.target?.closest?.('[data-open-boss-arena]');
  if (bossBtn) {
    launchBossArenaRu();
    return;
  }

  const wheelBtn = e.target?.closest?.('[data-open-fortune-wheel]');
  if (wheelBtn) {
    launchFortuneWheelRu();
    return;
  }

  const adxFeedBtn = e.target?.closest?.('[data-open-addictive-feed]');
  if (adxFeedBtn) {
    launchAddictiveFeedRu();
    return;
  }

  const adxDramaBtn = e.target?.closest?.('[data-open-drama-studio]');
  if (adxDramaBtn) {
    launchDramaStudioRu();
    return;
  }

  const uxSearchBtn = e.target?.closest?.('[data-open-ux-search]');
  if (uxSearchBtn) {
    openUniversalSearchModal({
      lang: 'ru',
      speechEngine: ruSpeechEngine,
      onToast: (msg) => showToast(msg),
    });
    return;
  }

  const fontBtn = e.target?.closest?.('[data-ux-cycle-font]');
  if (fontBtn) {
    const next = cycleFontScale();
    const lbl = next === 'xl' ? 'Rất to (A++)' : next === 'lg' ? 'To dễ đọc (A+)' : 'Chuẩn (A)';
    showToast(`🔤 Đã đổi cỡ chữ: ${lbl}`);
    renderMain();
    return;
  }

  const openZeroBtn = e.target?.closest?.('[data-open-ru-zero]');
  if (openZeroBtn) {
    ui.tab = 'learn';
    ui.learnSub = 'zero';
    ruZeroCtrl.setSub(openZeroBtn.dataset.openRuZero || 'lessons');
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (ruZeroCtrl.handleClick(e.target)) {
    return;
  }

  const coachModalBtn = e.target?.closest?.('[data-open-ai-coach-modal]');
  if (coachModalBtn) {
    openAiCoachModal({
      lang: 'ru',
      appState: { stats: { streak: state.streak, totalXp: state.xp }, profile: { speechRate: ruSpeechEngine.speechRate } },
      speechEngine: ruSpeechEngine,
      onApplyVoice: ({ rate }) => {
        const targetPreset = Number(rate) <= 0.89 ? 'clear-slow' : Number(rate) >= 1.0 ? 'deep-dmitry' : 'warm-svetlana';
        state.voicePreset = targetPreset;
        saveState();
        ruSpeechEngine.setPreset(targetPreset);
        renderMain();
      },
      onToast: (msg) => showToast(msg),
    });
    return;
  }

  const flowBtn = e.target?.closest?.('[data-ai-flow-action]');
  if (flowBtn) {
    dispatchFlowAction('ru', flowBtn.dataset.aiFlowAction);
    return;
  }

  const callBtn = e.target?.closest?.('[data-live-call-action]');
  if (callBtn) {
    liveCallRu.handleAction(callBtn.dataset.liveCallAction, callBtn.dataset.liveCallTopic || null);
    return;
  }

  const immBtn = e.target?.closest?.('[data-immersion-action]');
  if (immBtn) {
    immersionRu.handleAction(immBtn.dataset.immersionAction);
    return;
  }

  const proBtn = e.target?.closest?.('[data-pro-action]');
  if (proBtn) {
    proStudioRu.handleAction(proBtn.dataset.proAction);
    return;
  }

  const tabBtn = e.target?.closest?.('[data-tab]');
  if (tabBtn) {
    ui.tab = tabBtn.dataset.tab;
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const openVoice = e.target?.closest?.('[data-open-ru-voice]');
  if (openVoice) {
    ui.tab = 'progress';
    renderMain();
    return;
  }

  const goLearnSub = e.target?.closest?.('[data-go-learn-sub]');
  if (goLearnSub) {
    ui.tab = 'learn';
    ui.learnSub = goLearnSub.dataset.goLearnSub;
    renderMain();
    return;
  }

  const learnSub = e.target?.closest?.('[data-learn-sub]');
  if (learnSub) {
    ui.learnSub = learnSub.dataset.learnSub;
    renderMain();
    return;
  }

  const tutorSub = e.target?.closest?.('[data-tutor-sub]');
  if (tutorSub) {
    ui.tutorSub = tutorSub.dataset.tutorSub;
    renderMain();
    return;
  }

  const lvBtn = e.target?.closest?.('[data-set-ru-level]');
  if (lvBtn && RU_CURRICULUM_BY_LEVEL[lvBtn.dataset.setRuLevel]) {
    state.level = lvBtn.dataset.setRuLevel;
    ui.vocabIdx = 0;
    ui.vocabFlipped = false;
    saveState();
    renderMain();
    showToast(`🇷🇺 Đã chuyển sang ${RU_LEVEL_META[state.level].tag}!`);
    return;
  }

  const speakBtn = e.target?.closest?.('[data-ru-speak]');
  if (speakBtn) {
    ruSpeechEngine.speak(speakBtn.dataset.ruSpeak);
    return;
  }

  const slowBtn = e.target?.closest?.('[data-ru-speak-slow]');
  if (slowBtn) {
    ruSpeechEngine.speak(slowBtn.dataset.ruSpeakSlow, { rate: 0.78 });
    return;
  }

  const acousticWord = e.target?.closest?.('[data-acoustic-speak]');
  if (acousticWord) {
    ruSpeechEngine.speak(acousticWord.dataset.acousticSpeak, { rate: 0.85 });
    return;
  }

  const letterBtn = e.target?.closest?.('[data-ru-letter-idx]');
  if (letterBtn) {
    ui.activeLetter = RU_ALPHABET[Number(letterBtn.dataset.ruLetterIdx)] || RU_ALPHABET[0];
    renderMain();
    ruSpeechEngine.speak(ui.activeLetter[3].split('(')[0].trim());
    return;
  }

  const openWordsBtn = e.target?.closest?.('[data-ru-open-words]');
  if (openWordsBtn) {
    ui.learnSub = 'vocab';
    ui.vocabFlipped = true;
    renderMain();
    return;
  }

  const micLessonBtn = e.target?.closest?.('[data-ru-mic-lesson]');
  if (micLessonBtn) {
    const ls = (RU_CURRICULUM_BY_LEVEL[state.level] || []).find((x) => x.id === micLessonBtn.dataset.ruMicLesson);
    if (ls) runRuMicCheck(ls.drillRu, ls.id, ls.id);
    return;
  }

  const micWordBtn = e.target?.closest?.('[data-ru-mic-word]');
  if (micWordBtn) {
    const w = getAllRuVocab(state.level).find((x) => x.id === micWordBtn.dataset.ruMicWord);
    if (w) runRuMicCheck(w.ru, w.id);
    return;
  }

  const micPhraseBtn = e.target?.closest?.('[data-ru-mic-phrase]');
  if (micPhraseBtn) {
    runRuMicCheck(micPhraseBtn.dataset.ruMicPhrase, micPhraseBtn.dataset.ruMicKey || 'phrase');
    return;
  }

  const presetBtn = e.target?.closest?.('[data-ru-preset]');
  if (presetBtn) {
    state.voicePreset = presetBtn.dataset.ruPreset;
    saveState();
    ruSpeechEngine.setPreset(state.voicePreset);
    renderMain();
    ruSpeechEngine.speak('Здра́вствуйте! Дава́йте практикова́ть краси́вый ру́сский язы́к вме́сте.');
    return;
  }

  if (e.target?.closest?.('#ru-audition-voice')) {
    ruSpeechEngine.speak('Здра́вствуйте! Дава́йте практикова́ть краси́вый ру́сский язы́к вме́сте.');
    return;
  }
  if (e.target?.closest?.('#ru-vocab-flip')) {
    ui.vocabFlipped = !ui.vocabFlipped;
    renderMain();
    return;
  }
  if (e.target?.closest?.('#ru-vocab-prev')) {
    const len = getAllRuVocab(state.level).length;
    ui.vocabIdx = (ui.vocabIdx - 1 + len) % len;
    ui.vocabFlipped = false;
    renderMain();
    return;
  }
  if (e.target?.closest?.('#ru-vocab-next')) {
    const len = getAllRuVocab(state.level).length;
    ui.vocabIdx = (ui.vocabIdx + 1) % len;
    ui.vocabFlipped = false;
    renderMain();
    return;
  }
  if (e.target?.closest?.('#ru-coach-next')) {
    ui.coachStep += 1;
    ui.lastDspReport = null;
    renderMain();
  }
});

function selfHealMobileShell() {
  if (typeof document === 'undefined') return;
  const shell = document.getElementById('app-shell');
  const header = shell?.querySelector('header.mobile-header');
  const main = document.getElementById('main-content');
  if (shell && header && main && !shell.querySelector('.main-wrap')) {
    const wrap = document.createElement('div');
    wrap.className = 'main-wrap';
    shell.insertBefore(wrap, header);
    wrap.appendChild(header);
    wrap.appendChild(main);
  }
  const oldPills = header?.querySelector('.mobile-pills');
  if (oldPills) oldPills.className = 'mobile-meta';

  const nav = document.getElementById('mobile-nav');
  if (nav && nav.querySelector('.mobile-nav-item')) {
    nav.innerHTML = `
      <button class="mnav-item active" data-tab="today">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/></svg>
        <span>Hôm nay</span>
      </button>
      <button class="mnav-item" data-tab="learn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
        <span>Học</span>
      </button>
      <button class="mnav-item" data-tab="tutors">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="14" x="3" y="5" rx="4"/><circle cx="9" cy="12" r="1.2" fill="currentColor"/><circle cx="15" cy="12" r="1.2" fill="currentColor"/></svg>
        <span>Gia sư</span>
      </button>
      <button class="mnav-item" data-tab="explore">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
        <span>Khám phá</span>
      </button>
      <button class="mnav-item" data-tab="progress">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
        <span>Tiến độ</span>
      </button>
    `;
  }
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((r) => r.update?.());
    }).catch(() => {});
  }
}

selfHealMobileShell();
renderMain();
