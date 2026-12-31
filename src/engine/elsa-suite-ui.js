// USpeak Daily — ELSA-Style UI Renderers (Midnight Navy-Black Dark Studio)
import {
  ACHIEVEMENTS_CATALOG,
  AI_TOOLS_SUITE,
  CHAPTER_ROADMAP,
  DAILY_MISSIONS,
  EXPLORE_TOPICS,
  FEATURED_COURSES,
  GRAMMAR_TUTOR_LESSONS,
  LEADERBOARD_PEERS,
  SHADOWING_PACKS,
  SHORT_VIDEO_CLIPS,
  SPEECH_ANALYZER_PROMPTS,
  STUDY_SETS,
  computeCEFRJourney,
} from '../data/elsa-suite-data.js';
import { ELEVENLABS_TTS_VOICES, GEMINI_TTS_VOICES, VOICE_PRESETS, classifyVoiceQuality } from './speech.js';
import { AUTO_UPGRADE_STATE, DAILY_UPGRADE_SCHEDULE } from '../data/daily-upgrades-state.js';
import { renderProStudioDockHtml } from './pro-studio-ui.js';
import { getActiveShadowingTopic } from './shadowing-topics.js';
import { renderImmersionHeroCardHtml, renderKaraokeSpansHtml } from './immersion-studio.js';
import { renderLiveCallHeroCardHtml } from './live-voice-call.js';
import { getVnShortDateLabel, pickDailyIndex } from './daily-rotation.js';
import { getMissionProgress } from './mission-progress.js';
import { renderAiCoachCardHtml } from './ai-learning-coach.js';
import { renderSmartUxBarHtml } from './smart-ux-hub.js';
import { renderAddictiveHookHubHtml } from './addictive-flow-feed.js';

const STUDIO_MIC_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`;
const STUDIO_STOP_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="3"/></svg>`;
function renderStudioEq(active) {
  return `<div class="studio-eq-bars ${active ? 'active' : ''}" aria-hidden="true">${'<span></span>'.repeat(15)}</div>`;
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatSec(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function computeRankLabel(xp) {
  if (xp >= 4800) return '#1';
  if (xp >= 3000) return '#3';
  if (xp >= 1500) return '#12';
  if (xp >= 600) return '#48';
  if (xp >= 150) return '#250';
  return '1000+';
}

// ==================== SHARED ELSA TOP BAR ====================
function renderElsaTopBar(title, state, { showGear = false } = {}) {
  const streak = state.stats?.streak || 0;
  const gems = state.stats?.gems ?? 10;
  const xp = state.stats?.totalXp || 0;
  const rank = computeRankLabel(xp);

  return `
    <div class="elsa-topbar">
      <h1 class="elsa-topbar-title">${esc(title)}</h1>
      <div class="elsa-topbar-right">
        ${showGear
          ? `<button type="button" class="elsa-icon-circle-btn" data-open-voice-studio="1" title="Chỉnh giọng đọc AI trầm ấm">🎙</button>
             <button type="button" class="elsa-icon-circle-btn" data-tab="reminders" title="Báo thức iPhone & Cài đặt Email">⏰</button>`
          : `
            <span class="elsa-stat-pill" title="Chuỗi ngày liên tiếp"><span class="elsa-stat-ic">💧</span>${streak}</span>
            <span class="elsa-stat-pill" title="Ngọc thưởng"><span class="elsa-stat-ic">💎</span>${gems}</span>
            <span class="elsa-stat-pill" title="Xếp hạng hiện tại"><span class="elsa-stat-ic">🏆</span>${rank}</span>
          `
        }
      </div>
    </div>
  `;
}

// ==================== 1. TAB HÔM NAY (TODAY HUB — IMG_5058 & IMG_5059) ====================
export function renderTodayHubView({ state, weeklyDays, radarMetrics, activeTool, elsaUi, missionTargets = null }) {
  if (activeTool) {
    return renderActiveToolRouter({ activeTool, state, elsaUi });
  }

  const journey = computeCEFRJourney(state, radarMetrics);
  const completedMissions = state.elsa?.completedMissions || [];
  const prog = getMissionProgress('en');
  const todayRounds = prog.todayRounds || { phoneme: 0, roleplay: 0, grammar: 0 };
  const totalTodayRounds = (todayRounds.phoneme || 0) + (todayRounds.roleplay || 0) + (todayRounds.grammar || 0);
  const activePreset = VOICE_PRESETS[state.profile?.voicePreset || 'warm-coach'] || VOICE_PRESETS['warm-coach'];
  const pubDay = AUTO_UPGRADE_STATE?.publishedDay ?? 0;
  const totalDays = AUTO_UPGRADE_STATE?.totalScheduledDays ?? 30;
  const todayUpgrade =
    DAILY_UPGRADE_SCHEDULE.find((item) => item.day === pubDay) || DAILY_UPGRADE_SCHEDULE[0];

  return `
    <section class="elsa-screen">
      ${renderElsaTopBar('Hôm nay', state)}

      <!-- 7-Day Weekly Streak Droplets -->
      <div class="elsa-streak-strip" aria-label="Chuỗi luyện tập 7 ngày">
        ${weeklyDays.map((d) => `
          <div class="elsa-day-cell ${d.active ? 'active' : ''} ${d.isToday ? 'is-today' : ''}">
            <div class="elsa-drop-ring">
              <span class="elsa-drop-icon">${d.active ? '💧' : '💧'}</span>
            </div>
            <span class="elsa-day-lbl">${esc(d.label)}</span>
          </div>
        `).join('')}
      </div>

      ${renderSmartUxBarHtml('en')}

      ${renderAddictiveHookHubHtml('en')}

      ${renderAiCoachCardHtml('en', state)}

      ${renderImmersionHeroCardHtml('en')}

      ${renderLiveCallHeroCardHtml('en')}

      ${renderProStudioDockHtml('en')}

      ${todayUpgrade ? `
        <!-- 30-Day Evolution Spotlight Card -->
        <button type="button" class="elsa-card elsa-journey-card" data-elsa-action="open-evolution-today" style="text-align:left; border-color: rgba(99, 102, 241, 0.45); background: linear-gradient(135deg, rgba(30, 41, 82, 0.92), rgba(17, 23, 48, 0.96));">
          <div class="elsa-journey-top" style="margin-bottom:6px;">
            <div>
              <span class="elsa-journey-kicker" style="color:#a5b4fc;">🚀 Tiến hóa tự động · Ngày ${pubDay}/${totalDays}</span>
              <strong class="elsa-journey-lvl" style="font-size:15px;">${todayUpgrade.icon} ${esc(todayUpgrade.shortTitle)} · ${todayUpgrade.listeningTotal} bài Nghe Ẩn Chữ</strong>
            </div>
            <span class="elsa-journey-badge">Mở ngay ›</span>
          </div>
          <div style="font-size:12.5px; color:var(--ink-secondary); line-height:1.45;">
            ${esc(todayUpgrade.title)}
          </div>
        </button>
      ` : ''}

      <!-- Daily Missions Card (Auto-Refreshes to Next Unpassed Target!) -->
      <div class="elsa-card elsa-missions-card">
        <div class="elsa-card-head">
          <h2 class="elsa-section-heading">✨ Nhiệm vụ hôm nay · ${getVnShortDateLabel()}</h2>
          <span class="elsa-mission-counter">${totalTodayRounds > 0 ? `🔥 ${totalTodayRounds} đạt hôm nay` : `${completedMissions.length}/${DAILY_MISSIONS.length} xong`}</span>
        </div>
        <div class="elsa-mission-list">
          ${DAILY_MISSIONS.map((m) => {
            const roundCount = Number(todayRounds[m.id] || 0);
            const done = roundCount > 0 || completedMissions.includes(m.id);
            let title = m.title;
            let sub = m.subtitle;
            if (m.id === 'phoneme' && missionTargets?.phoneme?.drill) {
              const t = missionTargets.phoneme;
              title = `Luyện ${t.drill.title} (${t.drill.symbol})`;
              sub = `Câu mới ${t.phraseIdx + 1}/${t.drill.phrases.length} · Đã đạt ${t.totalPassed}/${t.totalPhrases} câu`;
            } else if (m.id === 'roleplay') {
              if (missionTargets?.roleplay?.scenario) {
                const t = missionTargets.roleplay;
                title = `Roleplay: ${t.scenario.title}`;
                sub = `Tình huống mới · Đã xong ${t.totalPassed}/${t.totalScenarios}`;
              } else if (FEATURED_COURSES.length) {
                const cToday = FEATURED_COURSES[pickDailyIndex(FEATURED_COURSES.length, { lang: 'en', salt: 6 })];
                if (cToday?.title) sub = `Gợi ý hôm nay: ${cToday.title}`;
              }
            } else if (m.id === 'grammar') {
              if (missionTargets?.grammar?.lesson) {
                const t = missionTargets.grammar;
                title = `Ngữ pháp: ${t.lesson.title}`;
                sub = `Câu mới chưa đạt · Đã xong ${t.totalPassed}/${t.totalLessons}`;
              } else if (GRAMMAR_TUTOR_LESSONS.length) {
                const gToday = GRAMMAR_TUTOR_LESSONS[pickDailyIndex(GRAMMAR_TUTOR_LESSONS.length, { lang: 'en', salt: 3 })];
                if (gToday?.title) sub = `Hôm nay: ${gToday.title}`;
              }
            }
            const pillLabel = roundCount > 0 ? `✓ ${roundCount} · Mới ›` : done ? '✓ 1/1 · Mới ›' : '0/1 ›';
            return `
              <button type="button" class="elsa-mission-row ${done ? 'done' : ''}" data-elsa-action="${m.action}">
                <span class="elsa-mission-ic">${m.icon}</span>
                <div class="elsa-mission-copy">
                  <strong>${esc(title)}</strong>
                  <span>${esc(sub)} · +${m.rewardGems} 💎</span>
                </div>
                <span class="elsa-mission-pill ${done ? 'done' : ''}">${pillLabel}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Your Journey Card (opens IMG_5065 modal) -->
      <button type="button" class="elsa-card elsa-journey-card" id="open-journey-modal-btn">
        <div class="elsa-journey-top">
          <div>
            <span class="elsa-journey-kicker">Hành trình của bạn</span>
            <strong class="elsa-journey-lvl">CEFR ${journey.cefr} · ${journey.levelVi}</strong>
          </div>
          <span class="elsa-journey-badge">IELTS ${journey.ielts} ›</span>
        </div>
        <div class="elsa-journey-bar-row">
          <span class="elsa-cefr-chip active">${journey.cefr}</span>
          <div class="elsa-journey-track">
            <div class="elsa-journey-fill" style="width:${journey.percent}%"></div>
            <span class="elsa-journey-pct">${journey.percent}%</span>
          </div>
          <span class="elsa-cefr-chip next">${journey.nextCefr}</span>
        </div>
      </button>

      <!-- Quick Action Strip: Live 1-on-1, Warm Voice Studio & Listening -->
      <div class="elsa-quick-launch-row">
        <button type="button" class="elsa-quick-pill primary" data-elsa-action="open-live-class">
          <span>👩‍🏫</span> Lớp 1–1
        </button>
        <button type="button" class="elsa-quick-pill" data-open-voice-studio="1" title="Chỉnh giọng AI trầm ấm, trôi chảy">
          <span>${activePreset.short.split(' ')[0]}</span> Giọng ấm
        </button>
        <button type="button" class="elsa-quick-pill" data-elsa-action="open-listening">
          <span>👂</span> Nghe
        </button>
      </div>

      <!-- AI Tools Suite (6 ELSA Tools — IMG_5059) -->
      <div class="elsa-block-header">
        <h2 class="elsa-section-heading">Công cụ AI</h2>
        <span class="elsa-sub-hint">6 tính năng luyện nói thông minh</span>
      </div>
      <div class="elsa-ai-tools-list">
        ${AI_TOOLS_SUITE.map((tool) => `
          <button type="button" class="elsa-ai-tool-card accent-${tool.accent}" data-open-elsa-tool="${tool.id}">
            <div class="elsa-tool-ic-box accent-${tool.accent}">${tool.icon}</div>
            <div class="elsa-tool-copy">
              <div class="elsa-tool-title-row">
                <strong>${esc(tool.title)}</strong>
                ${tool.badge ? `<span class="elsa-tool-badge badge-${tool.badge.toLowerCase()}">${esc(tool.badge)}</span>` : ''}
              </div>
              <p>${esc(tool.desc)}</p>
            </div>
            <span class="elsa-chevron">›</span>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

// ==================== WARM AI VOICE STUDIO MODAL ====================
export function renderVoiceStudioModalHtml({ state, voices = [], activeVoice = null, qualityLabel = '' }) {
  const p = state.profile || {};
  const activePresetId = p.voicePreset || 'warm-coach';
  const rate = Number(p.speechRate ?? 0.91);
  const pitch = Number(p.speechPitch ?? 0.91);
  const provider = p.aiTtsProvider || 'browser';
  const gemVoice = p.geminiTtsVoice || 'Sulafat';
  const oaiVoice = p.aiTtsVoice || 'sage';

  return `
    <div class="elsa-journey-sheet elsa-voice-sheet">
      <button type="button" class="elsa-sheet-close" id="close-voice-studio-modal" aria-label="Đóng">✕</button>
      <h2 class="elsa-sheet-title" style="margin-bottom:4px">🎙 Studio Giọng AI Trầm Ấm</h2>
      <p class="elsa-sub-hint" style="margin:0 0 14px">${esc(qualityLabel || 'Chế độ giọng trầm ấm, êm tai & trôi chảy')}</p>

      <!-- 4 Instant Warm Presets -->
      <div class="elsa-voice-preset-grid">
        ${Object.values(VOICE_PRESETS).map((pr) => `
          <button type="button" class="elsa-voice-preset-btn ${activePresetId === pr.id ? 'active' : ''}" data-pick-voice-preset="${pr.id}">
            <strong>${esc(pr.short)}</strong>
            <span>${esc(pr.label)}</span>
          </button>
        `).join('')}
      </div>

      <!-- Fine Sliders -->
      <div class="elsa-voice-sliders">
        <div class="elsa-vslider-row">
          <label for="vs-rate-slider">Tốc độ nói trôi chảy</label>
          <span id="vs-rate-val">${rate.toFixed(2)}x</span>
        </div>
        <input type="range" id="vs-rate-slider" min="0.76" max="1.12" step="0.02" value="${rate}" class="elsa-range" />

        <div class="elsa-vslider-row" style="margin-top:8px">
          <label for="vs-pitch-slider">Độ trầm ấm (thấp = trầm êm hơn)</label>
          <span id="vs-pitch-val">${pitch.toFixed(2)}</span>
        </div>
        <input type="range" id="vs-pitch-slider" min="0.78" max="1.04" step="0.02" value="${pitch}" class="elsa-range" />
      </div>

      <!-- Installed Voice Picker -->
      <div class="elsa-voice-field">
        <label class="elsa-field-lbl" for="vs-device-voice">Giọng Mỹ trên thiết bị</label>
        <select id="vs-device-voice" class="elsa-dark-input">
          ${voices.length
            ? voices.map((v) => {
                const q = classifyVoiceQuality(v);
                const tag = q.tier === 'neural' ? '★ Neural · ' : q.tier === 'hd' ? '★ HD · ' : '';
                return `<option value="${esc(v.name)}" ${activeVoice && activeVoice.name === v.name ? 'selected' : ''}>${tag}${esc(v.name)}</option>`;
              }).join('')
            : '<option value="">Mặc định hệ thống (en-US)</option>'
          }
        </select>
      </div>

      <!-- Studio AI Neural Engine Selector -->
      <div class="elsa-voice-field">
        <label class="elsa-field-lbl" for="vs-provider">Nguồn giọng đọc AI</label>
        <select id="vs-provider" class="elsa-dark-input">
          <option value="browser" ${provider === 'browser' ? 'selected' : ''}>Miễn phí — Giọng thiết bị (đã tinh chỉnh trầm ấm)</option>
          <option value="elevenlabs" ${provider === 'elevenlabs' ? 'selected' : ''}>★ ElevenLabs Studio (Miễn phí 10.000 chữ/tháng — Siêu trầm ấm!)</option>
          <option value="gemini" ${provider === 'gemini' ? 'selected' : ''}>★ Gemini 2.5 Studio Audio (Cần key có Billing / Quota)</option>
          <option value="openai" ${provider === 'openai' ? 'selected' : ''}>★ OpenAI HD (tts-1-hd — Siêu trầm ấm)</option>
        </select>
      </div>

      ${provider === 'elevenlabs' ? `
        <div class="elsa-voice-field">
          <label class="elsa-field-lbl" for="vs-el-voice">Nhân vật ElevenLabs Studio</label>
          <select id="vs-el-voice" class="elsa-dark-input">
            ${ELEVENLABS_TTS_VOICES.map((ev) => `<option value="${ev.id}" ${(p.elevenLabsVoice || ELEVENLABS_TTS_VOICES[0].id) === ev.id ? 'selected' : ''}>${esc(ev.label)}</option>`).join('')}
          </select>
          <input type="password" id="vs-el-key" class="elsa-dark-input" style="margin-top:6px" placeholder="Dán ElevenLabs API Key (sk_...)" value="${esc(p.elevenLabsApiKey || '')}" />
        </div>
      ` : ''}

      ${provider === 'gemini' ? `
        <div class="elsa-voice-field">
          <label class="elsa-field-lbl" for="vs-gemini-voice">Nhân vật Gemini Studio</label>
          <select id="vs-gemini-voice" class="elsa-dark-input">
            ${GEMINI_TTS_VOICES.map((gv) => `<option value="${gv.id}" ${gemVoice === gv.id ? 'selected' : ''}>${esc(gv.label)}</option>`).join('')}
          </select>
          <input type="password" id="vs-gemini-key" class="elsa-dark-input" style="margin-top:6px" placeholder="Dán Gemini API Key (AIza...)" value="${esc(p.geminiApiKey || '')}" />
        </div>
      ` : ''}

      ${provider === 'openai' ? `
        <div class="elsa-voice-field">
          <label class="elsa-field-lbl" for="vs-oai-voice">Nhân vật OpenAI HD</label>
          <select id="vs-oai-voice" class="elsa-dark-input">
            <option value="sage" ${oaiVoice === 'sage' ? 'selected' : ''}>Sage — Trầm ấm, tự nhiên nhất (Khuyên dùng)</option>
            <option value="onyx" ${oaiVoice === 'onyx' ? 'selected' : ''}>Onyx — Nam Mỹ trầm sâu, uy lực Giám đốc</option>
            <option value="echo" ${oaiVoice === 'echo' ? 'selected' : ''}>Echo — Nam Mỹ êm dịu, dễ nghe</option>
            <option value="nova" ${oaiVoice === 'nova' ? 'selected' : ''}>Nova — Nữ Mỹ ấm áp, năng động</option>
            <option value="shimmer" ${oaiVoice === 'shimmer' ? 'selected' : ''}>Shimmer — Nữ Mỹ mềm mại, rõ từng âm</option>
          </select>
          <input type="password" id="vs-oai-key" class="elsa-dark-input" style="margin-top:6px" placeholder="Dán OpenAI API Key (sk-...)" value="${esc(p.aiTtsApiKey || '')}" />
        </div>
      ` : ''}

      <div class="elsa-action-row" style="margin-top:12px">
        <button type="button" class="elsa-primary-cta" id="vs-audition-btn">🔊 Nghe thử ngay</button>
        <button type="button" class="elsa-secondary-btn" id="vs-save-btn">✓ Lưu & Đóng</button>
      </div>

      <div class="elsa-iphone-voice-tip">
        <strong>📱 Mẹo iPhone mượt như người thật 100% miễn phí:</strong>
        Vào <em>Cài đặt iPhone → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Anh (Mỹ)</em> → tải <strong>Ava (Nâng cao)</strong> hoặc <strong>Evan (Nâng cao)</strong> — app tự nhận ngay!
      </div>
    </div>
  `;
}

// ==================== JOURNEY BOTTOM SHEET MODAL (IMG_5065) ====================
export function renderJourneyModalHtml(journey) {
  return `
    <div class="elsa-journey-sheet">
      <button type="button" class="elsa-sheet-close" id="close-journey-modal" aria-label="Đóng">✕</button>
      <h2 class="elsa-sheet-title">Hành trình của bạn</h2>

      <div class="elsa-score-trio">
        <div class="elsa-score-box active">
          <span class="elsa-score-system">CEFR</span>
          <strong class="elsa-score-val">${esc(journey.cefr)}</strong>
          <span class="elsa-score-sub">${esc(journey.levelVi)}</span>
        </div>
        <div class="elsa-score-box">
          <span class="elsa-score-system">IELTS</span>
          <strong class="elsa-score-val">${esc(journey.ielts)}</strong>
          <span class="elsa-score-sub">${esc(journey.levelVi)}</span>
        </div>
        <div class="elsa-score-box">
          <span class="elsa-score-system">GSE</span>
          <strong class="elsa-score-val">${journey.gse}</strong>
          <span class="elsa-score-sub">${esc(journey.levelVi)}</span>
        </div>
      </div>

      <div class="elsa-milestone-rail">
        <div class="elsa-milestone-node current">${esc(journey.cefr)}</div>
        <div class="elsa-milestone-line">
          <span class="elsa-milestone-pct-pill">${journey.percent} %</span>
          <span class="elsa-milestone-dot" style="left:${Math.max(12, Math.min(88, journey.percent))}%"></span>
        </div>
        <div class="elsa-milestone-node next">${esc(journey.nextCefr)}</div>
      </div>

      <p class="elsa-sheet-forecast">
        Chỉ cần luyện tập <strong>15 phút/ngày</strong>, anh sẽ đạt <strong>trình độ ${esc(journey.nextCefr)}</strong>
        sau khoảng <strong>${journey.monthsEstimate} tháng</strong>! Cố lên nhé!
      </p>

      <button type="button" class="elsa-primary-cta" id="ack-journey-modal">Đã hiểu</button>
    </div>
  `;
}

// ==================== 2. TAB HỌC (CHAPTER ROADMAP — IMG_5060) ====================
export function renderLearnChaptersView({ state, elsaUi, renderRoadmapView, renderVocabView }) {
  const sub = elsaUi.learnSubMode || 'chapters';
  if (sub === 'roadmap90') {
    return `
      <div class="elsa-learn-switcher-wrap">${renderLearnSubSwitcher(sub)}</div>
      ${renderRoadmapView()}
    `;
  }
  if (sub === 'vocab') {
    return `
      <div class="elsa-learn-switcher-wrap">${renderLearnSubSwitcher(sub)}</div>
      ${renderVocabView()}
    `;
  }

  const activeChIdx = elsaUi.activeChapterIdx || 0;
  const chapter = CHAPTER_ROADMAP[activeChIdx] || CHAPTER_ROADMAP[0];
  const doneIds = state.elsa?.completedChapterLessons || [];
  const doneInChapter = chapter.lessons.filter((l) => doneIds.includes(l.id)).length;
  const nextLesson = chapter.lessons.find((l) => !doneIds.includes(l.id)) || chapter.lessons[0];

  return `
    <section class="elsa-screen">
      ${renderElsaTopBar('Học', state)}
      ${renderLearnSubSwitcher(sub)}

      <!-- Chapter Selector Strip -->
      <div class="elsa-chapter-pills h-scroll-strip">
        ${CHAPTER_ROADMAP.map((ch, idx) => `
          <button type="button" class="elsa-pill-chip ${idx === activeChIdx ? 'active' : ''}" data-select-chapter="${idx}">
            Chương ${ch.num} · ${esc(ch.cefr)}
          </button>
        `).join('')}
      </div>

      <!-- Active Chapter Banner -->
      <div class="elsa-chapter-hero">
        <div class="elsa-chapter-meta">
          <span class="elsa-cefr-chip active">${esc(chapter.cefr)}</span>
          <span class="elsa-chapter-count">Chương ${chapter.num} · ${doneInChapter}/${chapter.lessons.length} Bài học</span>
        </div>
        <h2>${esc(chapter.title)}</h2>
        <p>${esc(chapter.subtitle)}</p>
        <div class="elsa-chapter-bar">
          <div class="elsa-chapter-bar-fill" style="width:${Math.round((doneInChapter / chapter.lessons.length) * 100)}%"></div>
        </div>
      </div>

      <!-- Vertical Lesson Cards -->
      <div class="elsa-lesson-timeline">
        ${chapter.lessons.map((lesson, idx) => {
          const isDone = doneIds.includes(lesson.id);
          const isNext = nextLesson && nextLesson.id === lesson.id;
          return `
            <button type="button" class="elsa-lesson-card ${isDone ? 'done' : ''} ${isNext ? 'is-next' : ''}" data-start-chapter-lesson="${lesson.id}">
              <div class="elsa-lesson-node">${isDone ? '✓' : idx + 1}</div>
              <div class="elsa-lesson-ic">${lesson.icon}</div>
              <div class="elsa-lesson-copy">
                <span class="elsa-lesson-type type-${lesson.typeKey}">${esc(lesson.type)}</span>
                <strong>${esc(lesson.title)}</strong>
                <p>${esc(lesson.desc)}</p>
              </div>
              <span class="elsa-chevron">›</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Sticky Bottom Primary CTA (IMG_5060) -->
      <div class="elsa-sticky-cta-bar">
        <button type="button" class="elsa-primary-cta" data-start-chapter-lesson="${nextLesson.id}">
          🚀 Bắt đầu bài học · ${esc(nextLesson.type)}
        </button>
      </div>
    </section>
  `;
}

function renderLearnSubSwitcher(active) {
  return `
    <div class="elsa-seg-bar">
      <button type="button" class="elsa-seg-btn ${active === 'chapters' ? 'active' : ''}" data-learn-sub="chapters">📖 Chương học</button>
      <button type="button" class="elsa-seg-btn ${active === 'roadmap90' ? 'active' : ''}" data-learn-sub="roadmap90">🗺 90 ngày</button>
      <button type="button" class="elsa-seg-btn ${active === 'vocab' ? 'active' : ''}" data-learn-sub="vocab">📘 Từ vựng EV</button>
    </div>
  `;
}

// ==================== 3. TAB GIA SƯ (TUTORS HUB — IMG_5061) ====================
export function renderTutorsHubView({ state, elsaUi }) {
  const filter = elsaUi.tutorFilter || 'all';
  const tutors = [
    {
      id: 'live-1on1',
      cat: 'pro',
      badge: 'TRỰC TIẾP',
      icon: '👩‍🏫',
      title: 'Gia sư Giao tiếp 1–1 (Coach Emma)',
      desc: '16 buổi lớp trực tiếp, phản hồi tức thì & sửa câu chuẩn Giám đốc EV.',
      action: 'open-live-class',
    },
    {
      id: 'grammar',
      cat: 'lang',
      badge: 'NGÔN NGỮ',
      icon: '📐',
      title: 'Gia sư Ngữ pháp nói',
      desc: 'Chữa dứt điểm 10 lỗi ngữ pháp người Việt hay vấp bằng cách nói thành tiếng.',
      tool: 'grammar-tutor',
    },
    {
      id: 'speech-analyzer',
      cat: 'pro',
      badge: 'MỚI',
      icon: '🎙',
      title: 'Phân tích giọng nói AI',
      desc: 'Đánh giá toàn diện 5 trục: Phát âm, Lưu loát, Ngữ điệu, Ngữ pháp, Từ vựng.',
      tool: 'speech-analyzer',
    },
    {
      id: 'vocab',
      cat: 'lang',
      badge: 'SRS',
      icon: '📘',
      title: 'Gia sư Từ vựng EV & Kinh doanh',
      desc: 'Học lặp lại ngắt quãng với phiên âm IPA và kiểm tra phát âm từng từ.',
      action: 'open-vocab',
    },
    {
      id: 'listening',
      cat: 'lang',
      badge: '430 BÀI',
      icon: '👂',
      title: 'Gia sư Phản xạ Nghe-Nói',
      desc: 'Nghe ẩn chữ 4 cấp độ từ dễ đến khó + gợi ý trả lời giúp anh bắt kịp nhịp.',
      action: 'open-listening',
    },
    {
      id: 'meeting',
      cat: 'pro',
      badge: 'PRO',
      icon: '🎧',
      title: 'Trợ lý Ghi âm & Chấm điểm Cuộc họp',
      desc: 'Ghi âm họp thật, đếm từ đệm và gợi ý câu chữ tầm Giám đốc.',
      tool: 'meeting-recorder',
    },
  ];

  const visible = filter === 'all' ? tutors : tutors.filter((t) => t.cat === filter);

  return `
    <section class="elsa-screen">
      ${renderElsaTopBar('Gia sư', state)}

      ${renderLiveCallHeroCardHtml('en')}

      <!-- Featured Pronunciation Tutor Hero (IMG_5061) -->
      <button type="button" class="elsa-tutor-hero" data-tab="pronunciation">
        <div class="elsa-ipa-float-row" aria-hidden="true">
          <span class="elsa-ipa-bubble">/θ/</span>
          <span class="elsa-ipa-bubble accent">/tʃ/</span>
          <span class="elsa-ipa-bubble">/æ/</span>
          <span class="elsa-ipa-bubble">/ʃ/</span>
        </div>
        <div class="elsa-tutor-hero-copy">
          <span class="elsa-tool-badge badge-mới">PHỔ BIẾN NHẤT</span>
          <h2>Gia sư phát âm chuẩn Mỹ</h2>
          <p>Luyện từng âm khó với người Việt, sửa âm cuối & vượt ải Game phát âm.</p>
          <span class="elsa-tutor-hero-cta">Luyện ngay ›</span>
        </div>
      </button>

      <!-- Category Filter Chips -->
      <div class="elsa-filter-chips">
        <button type="button" class="elsa-pill-chip ${filter === 'all' ? 'active' : ''}" data-tutor-filter="all">TẤT CẢ</button>
        <button type="button" class="elsa-pill-chip ${filter === 'lang' ? 'active' : ''}" data-tutor-filter="lang">NGÔN NGỮ</button>
        <button type="button" class="elsa-pill-chip ${filter === 'pro' ? 'active' : ''}" data-tutor-filter="pro">CHUYÊN NGHIỆP</button>
      </div>

      <!-- Tutor Cards Grid -->
      <div class="elsa-ai-tools-list">
        ${visible.map((t) => `
          <button
            type="button"
            class="elsa-ai-tool-card accent-indigo"
            ${t.tool ? `data-open-elsa-tool="${t.tool}"` : `data-elsa-action="${t.action}"`}
          >
            <div class="elsa-tool-ic-box accent-indigo">${t.icon}</div>
            <div class="elsa-tool-copy">
              <div class="elsa-tool-title-row">
                <strong>${esc(t.title)}</strong>
                ${t.badge ? `<span class="elsa-tool-badge badge-mới">${esc(t.badge)}</span>` : ''}
              </div>
              <p>${esc(t.desc)}</p>
            </div>
            <span class="elsa-chevron">›</span>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

// ==================== 4. TAB KHÁM PHÁ (EXPLORE HUB — IMG_5062) ====================
export function renderExploreHubView({ state, elsaUi }) {
  const seg = elsaUi.exploreSeg || 'sets';
  const bookmarks = state.elsa?.bookmarkedSets || [];
  const customOpen = Boolean(elsaUi.customRoleplayOpen);
  const savedCustom = state.elsa?.customRoleplays || [];

  return `
    <section class="elsa-screen">
      ${renderElsaTopBar('Khám phá', state)}

      <!-- 3-Segment Top Pill Bar (IMG_5062) -->
      <div class="elsa-seg-bar">
        <button type="button" class="elsa-seg-btn ${seg === 'sets' ? 'active' : ''}" data-explore-seg="sets">💬 Bộ học tập</button>
        <button type="button" class="elsa-seg-btn ${seg === 'courses' ? 'active' : ''}" data-explore-seg="courses">🎓 Khóa học</button>
        <button type="button" class="elsa-seg-btn ${seg === 'topics' ? 'active' : ''}" data-explore-seg="topics">🌐 Chủ đề</button>
      </div>

      <!-- LAB NHẬP VAI (Roleplay Lab — IMG_5062) -->
      <div class="elsa-block-header">
        <h2 class="elsa-section-heading">LAB NHẬP VAI</h2>
        <button type="button" class="elsa-link-btn" data-elsa-action="open-scenarios">Xem tất cả ›</button>
      </div>
      <div class="elsa-roleplay-lab-grid">
        <button type="button" class="elsa-lab-card lab-surprise" data-elsa-action="surprise-roleplay">
          <strong>Làm tôi bất ngờ</strong>
          <span>Vào ngay 1 tình huống ngẫu nhiên</span>
          <div class="elsa-lab-art">🎁✨</div>
        </button>
        <button type="button" class="elsa-lab-card lab-create" data-elsa-action="toggle-custom-roleplay">
          <strong>Tạo tình huống</strong>
          <span>Tự nhập bối cảnh anh muốn luyện</span>
          <div class="elsa-lab-art">💬🌟</div>
        </button>
      </div>

      ${customOpen ? `
        <div class="elsa-card elsa-custom-rp-box">
          <div class="elsa-card-head">
            <strong>✨ Tạo tình huống nhập vai riêng của anh</strong>
            <button type="button" class="elsa-mini-close" data-elsa-action="toggle-custom-roleplay">✕</button>
          </div>
          <label class="elsa-field-lbl">Bối cảnh (tiếng Việt hoặc tiếng Anh)</label>
          <input
            type="text"
            id="custom-rp-topic"
            class="elsa-dark-input"
            placeholder="VD: Đàm phán hợp đồng lô 50 xe điện với đối tác Mỹ"
            value="${esc(elsaUi.customRpTopic || '')}"
          />
          <label class="elsa-field-lbl">Vai của Coach Emma (Đối tác / Khách hàng / Sếp)</label>
          <input
            type="text"
            id="custom-rp-partner"
            class="elsa-dark-input"
            placeholder="VD: Fleet Director from California"
            value="${esc(elsaUi.customRpPartner || 'US Business Partner')}"
          />
          <button type="button" class="elsa-primary-cta" id="launch-custom-rp-btn">
            🚀 Bắt đầu nhập vai 1–1 ngay
          </button>
          ${savedCustom.length ? `
            <div class="elsa-saved-rp-list">
              <span class="elsa-sub-hint">Tình huống anh đã tạo gần đây:</span>
              ${savedCustom.slice(0, 3).map((rp) => `
                <button type="button" class="elsa-saved-rp-chip" data-start-custom-rp="${esc(rp.id)}">
                  🎭 ${esc(rp.title)}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      ` : ''}

      ${seg === 'topics' ? `
        <div class="elsa-block-header">
          <h2 class="elsa-section-heading">CHỦ ĐỀ THỰC CHIẾN</h2>
        </div>
        <div class="elsa-topics-grid">
          ${EXPLORE_TOPICS.map((t) => `
            <button type="button" class="elsa-topic-card" data-explore-topic="${t.id}">
              <span class="elsa-topic-ic">${t.icon}</span>
              <strong>${esc(t.label)}</strong>
              <span>${esc(t.count)}</span>
            </button>
          `).join('')}
        </div>
      ` : ''}

      ${seg !== 'courses' ? `
        <!-- BỘ HỌC TẬP DÀNH CHO BẠN (IMG_5062) -->
        <div class="elsa-block-header">
          <h2 class="elsa-section-heading">BỘ HỌC TẬP DÀNH CHO BẠN</h2>
        </div>
        <div class="elsa-sets-scroll h-scroll-strip">
          ${STUDY_SETS.map((s) => {
            const saved = bookmarks.includes(s.id);
            return `
              <div class="elsa-study-set-card">
                <div class="elsa-set-top">
                  <span class="elsa-set-badge" style="background:${s.badgeColor}">${esc(s.badge)}</span>
                  <button type="button" class="elsa-bookmark-btn ${saved ? 'saved' : ''}" data-bookmark-set="${s.id}" title="Lưu bộ học tập">
                    ${saved ? '★' : '☆'}
                  </button>
                </div>
                <button type="button" class="elsa-set-body-btn" data-open-study-set="${s.id}">
                  <div class="elsa-set-emoji">${s.icon}</div>
                  <strong>${esc(s.title)}</strong>
                  <span class="elsa-set-author">${esc(s.author)} · ${s.phrases.length} câu</span>
                  <span class="elsa-set-likes">♡ ${esc(s.likes)}</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <!-- CÁC KHÓA HỌC DÀNH CHO BẠN -->
      <div class="elsa-block-header">
        <h2 class="elsa-section-heading">CÁC KHÓA HỌC DÀNH CHO BẠN</h2>
      </div>
      <div class="elsa-courses-grid">
        ${FEATURED_COURSES.map((c) => `
          <button type="button" class="elsa-course-card" data-open-course="${c.id}">
            <div class="elsa-course-cover" style="background:${c.gradient}">
              <span class="elsa-course-emoji">${c.emoji}</span>
              <span class="elsa-course-lvl">${esc(c.level)}</span>
            </div>
            <div class="elsa-course-body">
              <strong>${esc(c.title)}</strong>
              <p>${esc(c.desc)}</p>
              <span class="elsa-course-meta">${c.lessonsCount} bài · Học ngay ›</span>
            </div>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

// ==================== 5. TAB TIẾN ĐỘ (PROGRESS + 5-AXIS RADAR — IMG_5063 & IMG_5064) ====================
export function renderProgressHubView({ state, radarMetrics, elsaUi }) {
  const sub = elsaUi.progressSub || 'profile';
  const journey = computeCEFRJourney(state, radarMetrics);
  const xp = state.stats?.totalXp || 0;
  const gems = state.stats?.gems ?? 10;
  const rank = computeRankLabel(xp);

  return `
    <section class="elsa-screen">
      ${renderElsaTopBar('Tiến độ', state, { showGear: true })}

      <!-- 3 Sub-tabs (IMG_5063) -->
      <div class="elsa-filter-chips">
        <button type="button" class="elsa-pill-chip ${sub === 'profile' ? 'active' : ''}" data-progress-sub="profile">HỒ SƠ</button>
        <button type="button" class="elsa-pill-chip ${sub === 'achievements' ? 'active' : ''}" data-progress-sub="achievements">THÀNH TỰU</button>
        <button type="button" class="elsa-pill-chip ${sub === 'leaderboard' ? 'active' : ''}" data-progress-sub="leaderboard">BẢNG XẾP HẠNG</button>
      </div>

      ${sub === 'profile' ? renderProgressProfile({ journey, xp, gems, rank }) : ''}
      ${sub === 'achievements' ? renderAchievementsSection(state) : ''}
      ${sub === 'leaderboard' ? renderLeaderboardSection(state, journey) : ''}
    </section>
  `;
}

function renderProgressProfile({ journey, xp, gems, rank }) {
  const ringR = 38;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - journey.overall / 100);

  return `
    <!-- 3 KPI Stat Cards (IMG_5063) -->
    <div class="elsa-kpi-trio">
      <div class="elsa-kpi-card">
        <strong class="elsa-kpi-val">${xp.toLocaleString('vi-VN')}</strong>
        <div class="elsa-kpi-foot"><span>Điểm</span><span class="elsa-kpi-badge xp">XP</span></div>
      </div>
      <div class="elsa-kpi-card">
        <strong class="elsa-kpi-val">${rank}</strong>
        <div class="elsa-kpi-foot"><span>Hạng</span><span class="elsa-kpi-badge">🏆</span></div>
      </div>
      <div class="elsa-kpi-card">
        <strong class="elsa-kpi-val">${gems}</strong>
        <div class="elsa-kpi-foot"><span>Ngọc</span><span class="elsa-kpi-badge">💎</span></div>
      </div>
    </div>

    <!-- Quick Speech Analyzer Banner -->
    <button type="button" class="elsa-ai-tool-card accent-violet" data-open-elsa-tool="speech-analyzer">
      <div class="elsa-tool-ic-box accent-violet">🎙</div>
      <div class="elsa-tool-copy">
        <div class="elsa-tool-title-row"><strong>Phân tích giọng nói</strong></div>
        <p>Ghi âm và khám phá giọng nói của anh nghe thế nào.</p>
      </div>
      <span class="elsa-chevron">›</span>
    </button>

    <!-- Tiến trình học của tôi + SVG Ring + 5-Axis Pentagon Radar (IMG_5063 & IMG_5064) -->
    <div class="elsa-card elsa-progress-radar-card">
      <h2 class="elsa-progress-heading">Tiến trình học của tôi</h2>
      <div class="elsa-progress-top-row">
        <div>
          <span class="elsa-sub-hint">Trình độ của anh</span>
          <strong class="elsa-progress-level">${esc(journey.levelVi)}</strong>
          <div class="elsa-progress-powered">CEFR ${esc(journey.cefr)} · IELTS ${esc(journey.ielts)} · GSE ${journey.gse}</div>
        </div>
        <div class="elsa-ring-wrap" aria-label="Điểm tổng ${journey.overall}%">
          <svg viewBox="0 0 96 96" class="elsa-ring-svg">
            <circle cx="48" cy="48" r="${ringR}" class="elsa-ring-bg"></circle>
            <circle cx="48" cy="48" r="${ringR}" class="elsa-ring-fg"
              stroke-dasharray="${ringC.toFixed(1)}"
              stroke-dashoffset="${ringOffset.toFixed(1)}"></circle>
          </svg>
          <span class="elsa-ring-text">${journey.overall}%</span>
        </div>
      </div>

      <!-- 5-Axis Glowing Pentagon Radar SVG -->
      <div class="elsa-pentagon-wrap">
        ${renderPentagonRadarSvg(journey.fiveAxes)}
      </div>

      <!-- 5 Axis Numeric Pills -->
      <div class="elsa-axis-mini-grid">
        ${journey.fiveAxes.map((ax) => `
          <div class="elsa-axis-pill">
            <span>${esc(ax.label)}</span>
            <strong>${ax.score}%</strong>
          </div>
        `).join('')}
      </div>

      <div class="elsa-progress-footer">
        <strong>Trình độ tiếng Anh của anh là CEFR • ${esc(journey.cefr)}</strong>
        <p>Tiếp tục luyện tập 15 phút mỗi ngày để đạt trình độ ${esc(journey.nextCefr)}!</p>
        <button type="button" class="elsa-secondary-btn" id="open-journey-modal-btn">
          Xem lộ trình CEFR / IELTS / GSE ›
        </button>
      </div>
    </div>
  `;
}

function renderPentagonRadarSvg(fiveAxes) {
  const cx = 140;
  const cy = 132;
  const maxR = 82;
  const angles = [-90, -18, 54, 126, 198].map((deg) => (deg * Math.PI) / 180);

  const polyPoints = (ratio) =>
    angles
      .map((a) => `${(cx + Math.cos(a) * maxR * ratio).toFixed(1)},${(cy + Math.sin(a) * maxR * ratio).toFixed(1)}`)
      .join(' ');

  const dataPoints = fiveAxes
    .map((ax, idx) => {
      const r = Math.max(0.18, Math.min(1, (ax.score || 50) / 100)) * maxR;
      return `${(cx + Math.cos(angles[idx]) * r).toFixed(1)},${(cy + Math.sin(angles[idx]) * r).toFixed(1)}`;
    })
    .join(' ');

  const labelPos = [
    { x: cx, y: cy - maxR - 16, anchor: 'middle' },
    { x: cx + maxR + 14, y: cy - 22, anchor: 'start' },
    { x: cx + maxR * 0.65, y: cy + maxR + 18, anchor: 'middle' },
    { x: cx - maxR * 0.65, y: cy + maxR + 18, anchor: 'middle' },
    { x: cx - maxR - 14, y: cy - 22, anchor: 'end' },
  ];

  return `
    <svg viewBox="0 0 280 255" class="elsa-radar-svg" role="img" aria-label="Biểu đồ 5 kỹ năng tiếng Anh">
      <defs>
        <linearGradient id="elsaRadarGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.52" />
          <stop offset="100%" stop-color="#6366F1" stop-opacity="0.48" />
        </linearGradient>
      </defs>
      ${[0.25, 0.5, 0.75, 1].map((r) => `<polygon points="${polyPoints(r)}" class="elsa-radar-grid" />`).join('')}
      ${angles.map((a) => `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * maxR).toFixed(1)}" y2="${(cy + Math.sin(a) * maxR).toFixed(1)}" class="elsa-radar-spoke" />`).join('')}
      <polygon points="${dataPoints}" fill="url(#elsaRadarGrad)" stroke="#38BDF8" stroke-width="2.5" stroke-linejoin="round" />
      ${fiveAxes.map((ax, idx) => {
        const r = Math.max(0.18, Math.min(1, (ax.score || 50) / 100)) * maxR;
        const px = (cx + Math.cos(angles[idx]) * r).toFixed(1);
        const py = (cy + Math.sin(angles[idx]) * r).toFixed(1);
        return `<circle cx="${px}" cy="${py}" r="4" fill="#38BDF8" stroke="#070B19" stroke-width="1.5" />`;
      }).join('')}
      ${fiveAxes.map((ax, idx) => `
        <text x="${labelPos[idx].x}" y="${labelPos[idx].y}" text-anchor="${labelPos[idx].anchor}" class="elsa-radar-label">${esc(ax.label)}</text>
      `).join('')}
    </svg>
  `;
}

function renderAchievementsSection(state) {
  const metrics = {
    totalSpokenTurns: state.stats?.totalSpokenTurns || 0,
    bestStreak: state.stats?.bestStreak || 1,
    totalXp: state.stats?.totalXp || 0,
    speechAnalysesCount: (state.elsa?.speechAnalyses || []).length,
    completedGrammarCount: (state.elsa?.completedGrammar || []).length,
    savedMeetingsCount: (state.elsa?.savedMeetings || []).length,
  };

  return `
    <div class="elsa-ach-grid">
      ${ACHIEVEMENTS_CATALOG.map((a) => {
        const val = metrics[a.metric] || 0;
        const pct = Math.min(100, Math.round((val / a.target) * 100));
        const unlocked = val >= a.target;
        return `
          <div class="elsa-ach-card ${unlocked ? 'unlocked' : ''}">
            <div class="elsa-ach-ic">${a.icon}</div>
            <div class="elsa-ach-copy">
              <strong>${esc(a.title)}</strong>
              <p>${esc(a.desc)}</p>
              <div class="elsa-ach-bar"><div style="width:${pct}%"></div></div>
              <span class="elsa-ach-stat">${Math.min(val, a.target)}/${a.target} ${unlocked ? '· ✓ Đã mở khóa' : ''}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderLeaderboardSection(state, journey) {
  const myXp = state.stats?.totalXp || 0;
  const rows = [
    ...LEADERBOARD_PEERS.map((p) => ({ ...p, isMe: false })),
    { name: `${state.profile?.name || 'Anh Đức'} (Anh)`, xp: myXp, badge: journey.cefr, avatar: '👑', isMe: true },
  ].sort((a, b) => b.xp - a.xp);

  return `
    <div class="elsa-card elsa-lb-card">
      <div class="elsa-card-head">
        <strong>🏆 Bảng xếp hạng tuần này</strong>
        <span class="elsa-sub-hint">Học thêm để leo hạng!</span>
      </div>
      <div class="elsa-lb-list">
        ${rows.map((r, i) => `
          <div class="elsa-lb-row ${r.isMe ? 'is-me' : ''}">
            <span class="elsa-lb-rank">${i < 3 ? ['🥇', '🥈', '🥉'][i] : `#${i + 1}`}</span>
            <span class="elsa-lb-ava">${r.avatar}</span>
            <div class="elsa-lb-info">
              <strong>${esc(r.name)}</strong>
              <span>CEFR ${esc(r.badge)}</span>
            </div>
            <strong class="elsa-lb-xp">${r.xp.toLocaleString('vi-VN')} XP</strong>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ==================== 6. DEDICATED AI TOOL ROUTER & STUDIOS ====================
function renderToolBackBar(title, subtitle = '') {
  return `
    <div class="elsa-tool-backbar">
      <button type="button" class="elsa-back-btn" data-close-elsa-tool="1">‹ Quay lại</button>
      <div class="elsa-tool-back-copy">
        <strong>${esc(title)}</strong>
        ${subtitle ? `<span>${esc(subtitle)}</span>` : ''}
      </div>
    </div>
  `;
}

export function renderActiveToolRouter({ activeTool, state, elsaUi }) {
  if (activeTool === 'speech-analyzer') return renderSpeechAnalyzerView({ state, elsaUi });
  if (activeTool === 'dictionary') return renderDictionaryToolView({ state, elsaUi });
  if (activeTool === 'short-videos') return renderShortVideosView({ state, elsaUi });
  if (activeTool === 'shadowing') return renderShadowingToolView({ state, elsaUi });
  if (activeTool === 'meeting-recorder') return renderMeetingRecorderView({ state, elsaUi });
  if (activeTool === 'grammar-tutor') return renderGrammarTutorView({ state, elsaUi });
  if (activeTool === 'study-set') return renderStudySetRunnerView({ state, elsaUi });
  return '';
}

// ---------- TOOL A: PHÂN TÍCH GIỌNG NÓI (5-AXIS SPEECH ANALYZER) ----------
function renderSpeechAnalyzerView({ state, elsaUi }) {
  const promptIdx = elsaUi.saPromptIdx || 0;
  const prompt = SPEECH_ANALYZER_PROMPTS[promptIdx] || SPEECH_ANALYZER_PROMPTS[0];
  const listening = Boolean(elsaUi.saListening);
  const draft = elsaUi.saTranscript || '';
  const result = elsaUi.saResult || null;
  const history = state.elsa?.speechAnalyses || [];

  return `
    <section class="elsa-screen">
      ${renderToolBackBar('Phân tích giọng nói AI', 'Chấm 5 trục Phát âm · Lưu loát · Ngữ điệu · Ngữ pháp · Từ vựng')}

      <div class="elsa-filter-chips h-scroll-strip">
        ${SPEECH_ANALYZER_PROMPTS.map((p, i) => `
          <button type="button" class="elsa-pill-chip ${i === promptIdx ? 'active' : ''}" data-sa-prompt="${i}">
            ${esc(p.tag)}
          </button>
        `).join('')}
      </div>

      <div class="elsa-card elsa-studio-card">
        <span class="elsa-cefr-chip active">${esc(prompt.tag)}</span>
        <h2 class="elsa-studio-title">${esc(prompt.title)}</h2>
        <p class="elsa-studio-en">${esc(prompt.promptEn)}</p>
        <p class="elsa-studio-vi">${esc(prompt.promptVi)}</p>
        <div class="elsa-hint-chips">
          ${prompt.hintStarters.map((h) => `<span class="elsa-hint-pill">💡 ${esc(h)}</span>`).join('')}
        </div>

        <div class="elsa-mic-center-box">
          <button type="button" class="elsa-big-mic-btn ${listening ? 'recording' : ''}" id="sa-mic-btn">
            ${listening ? STUDIO_STOP_SVG : STUDIO_MIC_SVG}
          </button>
          ${renderStudioEq(listening)}
          <div class="elsa-mic-caption">
            ${listening ? `🔴 Đang ghi âm (${formatSec(elsaUi.saElapsedSec || 0)}) — Bấm lần nữa để dừng` : 'Bấm Mic và nói tự do 15–45 giây bằng tiếng Anh'}
          </div>
        </div>

        <textarea
          id="sa-transcript-input"
          class="elsa-dark-textarea"
          rows="3"
          placeholder="Lời nói của anh sẽ hiện trực tiếp ở đây (hoặc anh có thể gõ / chỉnh nhẹ rồi bấm Phân tích)..."
        >${esc(draft)}</textarea>

        <div class="elsa-action-row">
          <button type="button" class="elsa-primary-cta" id="sa-analyze-btn">🧠 Phân tích 5 trục ngay</button>
          <button type="button" class="elsa-secondary-btn" data-speak-text="${esc(prompt.sampleNative)}">🔊 Nghe bài mẫu C1</button>
        </div>
      </div>

      ${result ? `
        <div class="elsa-card elsa-report-card">
          <div class="elsa-report-head">
            <div>
              <span class="elsa-cefr-chip active">CEFR ${esc(result.cefr)}</span>
              <h3>Kết quả phân tích giọng nói</h3>
            </div>
            <div class="elsa-big-score">${result.overall}%</div>
          </div>
          <p class="elsa-studio-vi">${esc(result.summaryVi)}</p>
          <div class="elsa-meta-stats">
            <span>⚡ ${result.wpm} từ/phút</span>
            <span>📝 ${result.wordCount} từ</span>
            <span>🫧 ${result.fillerCount} từ đệm</span>
          </div>

          <div class="elsa-5bars">
            ${[
              ['Phát âm', result.scores.pronunciation],
              ['Lưu loát', result.scores.fluency],
              ['Ngữ điệu', result.scores.intonation],
              ['Ngữ pháp', result.scores.grammar],
              ['Từ vựng', result.scores.vocabulary],
            ].map(([lbl, sc]) => `
              <div class="elsa-bar-row">
                <span>${lbl}</span>
                <div class="elsa-bar-track"><div style="width:${sc}%"></div></div>
                <strong>${sc}%</strong>
              </div>
            `).join('')}
          </div>

          <div class="elsa-feedback-box">
            <strong>🔍 Điểm cần nâng cấp:</strong>
            <ul>${result.issues.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          </div>

          <div class="elsa-upgrade-box">
            <div class="elsa-card-head">
              <strong>✨ Phiên bản tự nhiên chuẩn Mỹ (C1):</strong>
              <button type="button" class="elsa-mini-play" data-speak-text="${esc(result.nativeUpgrade)}">🔊 Nghe mẫu</button>
            </div>
            <p>${esc(result.nativeUpgrade)}</p>
          </div>
        </div>
      ` : ''}

      ${history.length ? `
        <div class="elsa-card">
          <strong class="elsa-sub-title">Lịch sử phân tích gần đây (${history.length})</strong>
          <div class="elsa-history-list">
            ${history.slice(0, 4).map((h) => `
              <div class="elsa-history-row">
                <span>${esc(h.promptTitle)}</span>
                <strong>${h.overall}% · ${esc(h.cefr)}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </section>
  `;
}

// ---------- TOOL B: TỪ ĐIỂN LUYỆN NÓI (SPEAKING DICTIONARY) ----------
function renderDictionaryToolView({ elsaUi }) {
  const q = elsaUi.dictQuery || '';
  const entry = elsaUi.dictEntry || null;
  const loading = Boolean(elsaUi.dictLoading);
  const listening = Boolean(elsaUi.dictListening);
  const score = elsaUi.dictScore || null;
  const quickWords = ['executive', 'battery', 'schedule', 'charging', 'negotiate', 'warranty', 'comfortable', 'showroom', 'alignment'];

  return `
    <section class="elsa-screen">
      ${renderToolBackBar('Từ điển luyện nói', 'Tra bất kỳ từ hoặc cụm từ nào → Nghe Mỹ & chấm phát âm')}

      <div class="elsa-card">
        <div class="elsa-search-row">
          <input
            type="text"
            id="dict-search-input"
            class="elsa-dark-input"
            placeholder="Nhập từ hoặc cụm từ tiếng Anh (VD: schedule, battery, Let us align...)"
            value="${esc(q)}"
          />
          <button type="button" class="elsa-search-go" id="dict-search-btn">${loading ? '...' : 'Tìm'}</button>
        </div>
        <div class="elsa-hint-chips">
          ${quickWords.map((w) => `<button type="button" class="elsa-hint-pill clickable" data-dict-quick="${w}">${w}</button>`).join('')}
        </div>
      </div>

      ${entry ? `
        <div class="elsa-card elsa-studio-card">
          <div class="elsa-card-head">
            <div>
              <h2 class="elsa-dict-word">${esc(entry.word)}</h2>
              <div class="elsa-dict-ipa">${esc(entry.ipa)} · <span>${esc(entry.pos)}</span></div>
            </div>
            <div class="elsa-audio-pair">
              <button type="button" class="elsa-mini-play" data-speak-text="${esc(entry.word)}">🔊 Mỹ</button>
              <button type="button" class="elsa-mini-play slow" data-speak-slow="${esc(entry.word)}">🐢 0.78x</button>
            </div>
          </div>

          ${entry.vi ? `<p class="elsa-studio-vi"><strong>Nghĩa:</strong> ${esc(entry.vi)}</p>` : ''}
          ${entry.enDef ? `<p class="elsa-studio-en" style="font-size:14px">${esc(entry.enDef)}</p>` : ''}
          <div class="elsa-upgrade-box">
            <div class="elsa-card-head">
              <strong>Ví dụ giao tiếp:</strong>
              <button type="button" class="elsa-mini-play" data-speak-text="${esc(entry.example)}">🔊 Nghe câu</button>
            </div>
            <p>${esc(entry.example)}</p>
          </div>
          <p class="elsa-tip-line">💡 ${esc(entry.tip)}</p>

          <div class="elsa-mic-center-box">
            <button type="button" class="elsa-big-mic-btn ${listening ? 'recording' : ''}" id="dict-mic-btn">
              ${listening ? STUDIO_STOP_SVG : STUDIO_MIC_SVG}
            </button>
          ${renderStudioEq(listening)}
            <div class="elsa-mic-caption">${listening ? '🔴 Đang nghe anh đọc...' : `Bấm Mic đọc to "${entry.word}" để chấm điểm`}</div>
          </div>

          ${score ? renderInlineScoreCard(score) : ''}

          <button type="button" class="elsa-secondary-btn" id="dict-save-vocab-btn">
            ＋ Lưu "${esc(entry.word)}" vào kho Từ vựng của anh
          </button>
        </div>
      ` : `
        <div class="elsa-card elsa-empty-hint">
          Bấm 1 từ gợi ý ở trên hoặc gõ bất kỳ từ/cụm từ tiếng Anh nào để nghe chuẩn Mỹ và kiểm tra phát âm ngay!
        </div>
      `}
    </section>
  `;
}

// ---------- TOOL C: VIDEO NGẮN BETA (SHORT CLIPS PHRASE PRACTICE) ----------
function renderShortVideosView({ elsaUi }) {
  const idx = elsaUi.videoIdx || 0;
  const clip = SHORT_VIDEO_CLIPS[idx] || SHORT_VIDEO_CLIPS[0];
  const listening = Boolean(elsaUi.videoListening);
  const score = elsaUi.videoScore || null;

  return `
    <section class="elsa-screen">
      ${renderToolBackBar('Video ngắn · BETA', 'Xem tình huống thực tế & lặp lại câu đắt giá')}

      <div class="elsa-filter-chips h-scroll-strip">
        ${SHORT_VIDEO_CLIPS.map((c, i) => `
          <button type="button" class="elsa-pill-chip ${i === idx ? 'active' : ''}" data-video-idx="${i}">
            Clip ${i + 1} · ${esc(c.tag.split('·')[0].trim())}
          </button>
        `).join('')}
      </div>

      <!-- Dark Cinema Animated Stage -->
      <div class="elsa-video-stage" style="background:${clip.bgGradient}">
        <div class="elsa-video-top-badges">
          <span class="elsa-video-tag">${esc(clip.tag)}</span>
          <span class="elsa-video-dur">▶ ${esc(clip.duration)}</span>
        </div>
        <div class="elsa-video-emoji">${clip.sceneEmoji}</div>
        <div class="elsa-video-subtitles">
          <span class="elsa-video-speaker">${esc(clip.speaker)}</span>
          <p class="elsa-video-line">"${esc(clip.setupLine)}"</p>
          <span class="elsa-video-vi">${esc(clip.setupVi)}</span>
        </div>
        <div class="elsa-video-controls">
          <button type="button" class="elsa-video-play-btn" data-speak-clip="${clip.id}">▶ Phát tình huống (Nghe 2 vai)</button>
        </div>
      </div>

      <!-- Repeat the Golden Phrase Card -->
      <div class="elsa-card elsa-studio-card">
        <span class="elsa-cefr-chip active">🎯 Câu đắt giá cần nói lại</span>
        <h3 class="elsa-target-sentence">"${esc(clip.targetPhrase)}"</h3>
        <div class="elsa-dict-ipa">${esc(clip.ipa)}</div>
        <p class="elsa-studio-vi">${esc(clip.targetVi)}</p>
        <p class="elsa-tip-line">💡 ${esc(clip.tipVi)}</p>

        <div class="elsa-action-row" style="margin-bottom:10px">
          <button type="button" class="elsa-secondary-btn" data-speak-text="${esc(clip.targetPhrase)}">🔊 Nghe câu mẫu</button>
          <button type="button" class="elsa-secondary-btn" data-speak-slow="${esc(clip.targetPhrase)}">🐢 Nghe chậm</button>
        </div>

        <div class="elsa-mic-center-box">
          <button type="button" class="elsa-big-mic-btn ${listening ? 'recording' : ''}" id="video-mic-btn">
            ${listening ? STUDIO_STOP_SVG : STUDIO_MIC_SVG}
          </button>
          ${renderStudioEq(listening)}
          <div class="elsa-mic-caption">${listening ? '🔴 Đang nghe anh nói lại...' : 'Bấm Mic để nói lại câu trên theo ngữ điệu Mỹ'}</div>
        </div>

        ${score ? renderInlineScoreCard(score) : ''}
      </div>
    </section>
  `;
}

// ---------- TOOL D: NÓI ĐUỔI (SHADOWING COACH — INFINITE CONTINUOUS TOPICS) ----------
function renderShadowingToolView({ elsaUi }) {
  const { topic, visibleTopics, totalLibraryCount, state: shState } = getActiveShadowingTopic('en', elsaUi.shadowTopicId);
  const sentences = topic.sentences || SHADOWING_PACKS;
  const idx = Math.max(0, Math.min(sentences.length - 1, elsaUi.shadowIdx || 0));
  const speed = elsaUi.shadowSpeed || 1.0;
  const item = sentences[idx] || sentences[0];
  const listening = Boolean(elsaUi.shadowListening);
  const score = elsaUi.shadowScore || null;
  const isLastInTopic = idx >= sentences.length - 1;
  const allPracticed = sentences.every((s) => shState.practicedSentenceIds.includes(s.id));
  const completedSet = new Set(shState.completedTopicIds || []);
  const practicedSet = new Set(shState.practicedSentenceIds || []);
  const generating = Boolean(elsaUi.shadowGenerating);

  return `
    <section class="elsa-screen">
      ${renderToolBackBar('Nói đuổi (Shadowing)', 'Hết chủ đề tự mở chủ đề mới · Không bao giờ lặp lại')}

      <!-- Topic Switcher Strip -->
      <div class="elsa-filter-chips h-scroll-strip" role="tablist" aria-label="Chọn chủ đề Shadowing">
        ${visibleTopics.map((t) => {
          const isActive = t.id === topic.id;
          const isDone = completedSet.has(t.id);
          return `
            <button type="button" class="elsa-pill-chip ${isActive ? 'active' : ''}" data-shadow-topic="${esc(t.id)}">
              ${esc(t.icon)} ${esc(t.title)}${isDone ? ' ✓' : ''}
            </button>
          `;
        }).join('')}
        <button type="button" class="elsa-pill-chip shadow-add-pill" id="shadow-add-topic-btn" ${generating ? 'disabled' : ''}>
          ${generating ? '⏳ Đang mở...' : '＋ Chủ đề mới'}
        </button>
      </div>

      <!-- Topic Meta & Custom Topic Bar -->
      <div class="shadow-topic-meta-bar">
        <div class="shadow-topic-meta-copy">
          <strong>${esc(topic.icon)} ${esc(topic.title)}</strong>
          <span>Câu ${idx + 1}/${sentences.length} · ${visibleTopics.length} chủ đề (${totalLibraryCount}+ sẵn có · ♾️ vô hạn)</span>
        </div>
        <button type="button" class="shadow-custom-toggle" id="shadow-custom-toggle-btn">
          ✨ Tạo theo ý anh
        </button>
      </div>

      ${elsaUi.shadowCustomOpen ? `
        <div class="shadow-custom-row">
          <input type="text" id="shadow-custom-input" class="shadow-custom-input" placeholder="VD: Đánh golf, Họp kỹ sư pin, Đi ăn nhà hàng Mỹ..." />
          <button type="button" class="shadow-custom-submit" id="shadow-custom-submit-btn" ${generating ? 'disabled' : ''}>
            ${generating ? '⏳...' : 'Tạo ngay'}
          </button>
        </div>
      ` : ''}

      <!-- Sentence Pills inside Active Topic -->
      <div class="elsa-filter-chips h-scroll-strip">
        ${sentences.map((s, i) => `
          <button type="button" class="elsa-pill-chip ${i === idx ? 'active' : ''}" data-shadow-idx="${i}">
            #${i + 1} · ${esc(s.level)}${practicedSet.has(s.id) ? ' ✓' : ''}
          </button>
        `).join('')}
      </div>

      <div class="elsa-card elsa-studio-card">
        <div class="elsa-card-head">
          <span class="elsa-cefr-chip active">${esc(item.level)} · ${esc(item.tag)}</span>
          <div class="elsa-speed-pills">
            ${[0.85, 1.0, 1.15].map((sp) => `
              <button type="button" class="elsa-speed-btn ${speed === sp ? 'active' : ''}" data-shadow-speed="${sp}">${sp}x</button>
            `).join('')}
          </div>
        </div>

        <h3 class="elsa-target-sentence" id="shadow-target-karaoke">${renderKaraokeSpansHtml(item.text, 'en')}</h3>
        <div class="elsa-dict-ipa">${esc(item.ipa)}</div>
        <p class="elsa-studio-vi">${esc(item.vi)}</p>
        <p class="elsa-tip-line">🎯 ${esc(item.focus)}</p>

        <div class="elsa-action-row" style="margin-bottom:12px">
          <button type="button" class="elsa-secondary-btn" id="shadow-play-btn">🔊 Nghe mẫu (${speed}x)</button>
          <button type="button" class="elsa-secondary-btn" id="shadow-next-btn" ${generating ? 'disabled' : ''}>
            ${isLastInTopic ? (generating ? '⏳ Đang mở...' : '✨ Sang chủ đề mới ›') : 'Câu tiếp theo ›'}
          </button>
        </div>

        <div class="elsa-mic-center-box">
          <button type="button" class="elsa-big-mic-btn ${listening ? 'recording' : ''}" id="shadow-mic-btn">
            ${listening ? STUDIO_STOP_SVG : STUDIO_MIC_SVG}
          </button>
          ${renderStudioEq(listening)}
          <div class="elsa-mic-caption">${listening ? '🔴 Đang thu giọng Shadowing...' : 'Bấm Mic nói đuổi theo đúng nhịp điệu Mỹ'}</div>
        </div>

        ${score ? renderInlineScoreCard(score) : ''}

        ${(isLastInTopic || allPracticed) ? `
          <button type="button" class="shadow-next-topic-banner" id="shadow-advance-topic-btn" ${generating ? 'disabled' : ''}>
            <span>${generating ? '⏳ Đang tạo chủ đề Shadowing mới cho anh...' : '🎉 Hết chủ đề này! Mở ngay chủ đề mới ›'}</span>
          </button>
        ` : ''}
      </div>
    </section>
  `;
}

// ---------- TOOL E: GHI ÂM CUỘC HỌP (LIVE MEETING RECORDER) ----------
function renderMeetingRecorderView({ state, elsaUi }) {
  const recording = Boolean(elsaUi.mtgRecording);
  const elapsed = elsaUi.mtgElapsedSec || 0;
  const entries = elsaUi.mtgEntries || [];
  const interim = elsaUi.mtgInterim || '';
  const report = elsaUi.mtgReport || null;
  const saved = state.elsa?.savedMeetings || [];

  return `
    <section class="elsa-screen">
      ${renderToolBackBar('Ghi âm cuộc họp AI', 'Chép lời trực tiếp · Đếm từ đệm · Nâng cấp câu Giám đốc')}

      <div class="elsa-card elsa-studio-card">
        <div class="elsa-meeting-timer-row">
          <span class="elsa-rec-dot ${recording ? 'live' : ''}"></span>
          <strong class="elsa-meeting-clock">${formatSec(elapsed)}</strong>
          <span class="elsa-sub-hint">${entries.length} đoạn đã ghi</span>
        </div>

        <div class="elsa-mic-center-box">
          <button type="button" class="elsa-big-mic-btn ${recording ? 'recording' : ''}" id="mtg-toggle-btn">
            <span>${recording ? '⏹' : '🎧'}</span>
          </button>
          ${renderStudioEq(recording)}
          <div class="elsa-mic-caption">
            ${recording ? '🔴 Đang ghi âm cuộc họp... Bấm để dừng' : 'Bấm bắt đầu ghi âm cuộc họp tiếng Anh trực tiếp'}
          </div>
        </div>

        <!-- Live Transcript Stream -->
        <div class="elsa-meeting-log">
          ${entries.length === 0 && !interim ? `<div class="elsa-empty-log">Chưa có nội dung ghi âm. Bấm nút trên để thu âm (hoặc thêm nhanh 1 câu nói bên dưới để test báo cáo).</div>` : ''}
          ${entries.map((e) => `
            <div class="elsa-log-item">
              <span class="elsa-log-ts">${esc(e.ts)}</span>
              <p>${esc(e.text)}</p>
            </div>
          `).join('')}
          ${interim ? `<div class="elsa-log-item interim"><span>...</span><p>${esc(interim)}</p></div>` : ''}
        </div>

        <div class="elsa-search-row" style="margin-top:10px">
          <input type="text" id="mtg-manual-line" class="elsa-dark-input" placeholder="Thêm nhanh 1 câu trong cuộc họp (tuỳ chọn)..." />
          <button type="button" class="elsa-search-go" id="mtg-add-line-btn">＋ Thêm</button>
        </div>

        <div class="elsa-action-row" style="margin-top:12px">
          <button type="button" class="elsa-primary-cta" id="mtg-analyze-btn">📊 Kết thúc & Phân tích cuộc họp</button>
          <button type="button" class="elsa-secondary-btn" id="mtg-clear-btn">🗑 Xóa phiên</button>
        </div>
      </div>

      ${report ? `
        <div class="elsa-card elsa-report-card">
          <div class="elsa-report-head">
            <div>
              <span class="elsa-cefr-chip active">Báo cáo Cuộc họp · CEFR ${esc(report.cefr)}</span>
              <h3>Phản hồi Executive Coaching</h3>
            </div>
            <div class="elsa-big-score">${report.overall}%</div>
          </div>
          <div class="elsa-meta-stats">
            <span>⏱ ${formatSec(report.durationSec)}</span>
            <span>⚡ ${report.wpm} từ/phút</span>
            <span>🫧 ${report.fillerCount} từ đệm</span>
          </div>
          <div class="elsa-feedback-box">
            <strong>🔍 Kiểm tra ngữ pháp & độ rõ:</strong>
            <ul>${report.issues.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          </div>
          <div class="elsa-upgrade-box">
            <strong>🚀 Nâng cấp phong thái Giám đốc:</strong>
            <ul>${report.executiveUpgrades.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>
          </div>
        </div>
      ` : ''}

      ${saved.length ? `
        <div class="elsa-card">
          <strong class="elsa-sub-title">Cuộc họp đã lưu gần đây (${saved.length})</strong>
          <div class="elsa-history-list">
            ${saved.slice(0, 4).map((m) => `
              <div class="elsa-history-row">
                <span>${m.wordCount} từ · ${m.wpm} WPM</span>
                <strong>${m.overall}% · ${esc(m.cefr)}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </section>
  `;
}

// ---------- TOOL F: GIA SƯ NGỮ PHÁP NÓI (SPOKEN GRAMMAR TUTOR) ----------
function renderGrammarTutorView({ state, elsaUi }) {
  const idx = elsaUi.grammarIdx || 0;
  const item = GRAMMAR_TUTOR_LESSONS[idx] || GRAMMAR_TUTOR_LESSONS[0];
  const doneList = state.elsa?.completedGrammar || [];
  const listening = Boolean(elsaUi.grammarListening);
  const score = elsaUi.grammarScore || null;

  return `
    <section class="elsa-screen">
      ${renderToolBackBar('Gia sư Ngữ pháp nói', `${doneList.length}/${GRAMMAR_TUTOR_LESSONS.length} bài đã chinh phục`)}

      <div class="elsa-filter-chips h-scroll-strip">
        ${GRAMMAR_TUTOR_LESSONS.map((g, i) => `
          <button type="button" class="elsa-pill-chip ${i === idx ? 'active' : ''} ${doneList.includes(g.id) ? 'done-chip' : ''}" data-grammar-idx="${i}">
            ${doneList.includes(g.id) ? '✓ ' : ''}Bài ${i + 1} · ${esc(g.cefr)}
          </button>
        `).join('')}
      </div>

      <div class="elsa-card elsa-studio-card">
        <span class="elsa-cefr-chip active">${esc(item.category)} · ${esc(item.cefr)}</span>
        <h2 class="elsa-studio-title">${esc(item.title)}</h2>

        <div class="elsa-gram-compare">
          <div class="elsa-gram-wrong">
            <span>❌ Hay nói nhầm:</span>
            <p>${esc(item.wrongExample)}</p>
          </div>
          <div class="elsa-gram-right">
            <span>✅ Nói chuẩn Mỹ:</span>
            <p>${esc(item.correctSentence)}</p>
            <div class="elsa-dict-ipa">${esc(item.ipa)}</div>
          </div>
        </div>

        <p class="elsa-studio-vi"><strong>Nghĩa:</strong> ${esc(item.viMeaning)}</p>
        <p class="elsa-tip-line">💡 ${esc(item.ruleVi)}</p>

        <div class="elsa-action-row" style="margin-bottom:12px">
          <button type="button" class="elsa-secondary-btn" data-speak-text="${esc(item.correctSentence)}">🔊 Nghe câu đúng</button>
          <button type="button" class="elsa-secondary-btn" id="grammar-next-btn">Bài tiếp theo ›</button>
        </div>

        <div class="elsa-mic-center-box">
          <button type="button" class="elsa-big-mic-btn ${listening ? 'recording' : ''}" id="grammar-mic-btn">
            ${listening ? STUDIO_STOP_SVG : STUDIO_MIC_SVG}
          </button>
          ${renderStudioEq(listening)}
          <div class="elsa-mic-caption">${listening ? '🔴 Đang chấm ngữ pháp & phát âm...' : 'Bấm Mic đọc to câu ĐÚNG để hoàn thành bài'}</div>
        </div>

        ${score ? renderInlineScoreCard(score) : ''}
      </div>
    </section>
  `;
}

// ---------- TOOL G: STUDY SET RUNNER (BỘ HỌC TẬP KHÁM PHÁ) ----------
function renderStudySetRunnerView({ elsaUi }) {
  const setObj = STUDY_SETS.find((s) => s.id === elsaUi.activeStudySetId) || STUDY_SETS[0];
  const idx = elsaUi.studySetPhraseIdx || 0;
  const phrase = setObj.phrases[idx] || setObj.phrases[0];
  const listening = Boolean(elsaUi.studySetListening);
  const score = elsaUi.studySetScore || null;

  return `
    <section class="elsa-screen">
      ${renderToolBackBar(setObj.title, `Câu ${idx + 1}/${setObj.phrases.length} · ${setObj.author}`)}

      <div class="elsa-card elsa-studio-card">
        <span class="elsa-set-badge" style="background:${setObj.badgeColor}">${esc(setObj.badge)}</span>
        <h3 class="elsa-target-sentence" style="margin-top:12px">${esc(phrase.text)}</h3>
        <div class="elsa-dict-ipa">${esc(phrase.ipa)}</div>
        <p class="elsa-studio-vi">${esc(phrase.vi)}</p>

        <div class="elsa-action-row" style="margin-bottom:12px">
          <button type="button" class="elsa-secondary-btn" data-speak-text="${esc(phrase.text)}">🔊 Nghe giọng Mỹ</button>
          <button type="button" class="elsa-secondary-btn" id="studyset-next-btn">Câu tiếp theo ›</button>
        </div>

        <div class="elsa-mic-center-box">
          <button type="button" class="elsa-big-mic-btn ${listening ? 'recording' : ''}" id="studyset-mic-btn">
            ${listening ? STUDIO_STOP_SVG : STUDIO_MIC_SVG}
          </button>
          ${renderStudioEq(listening)}
          <div class="elsa-mic-caption">${listening ? '🔴 Đang thu âm...' : 'Bấm Mic đọc chuẩn câu này'}</div>
        </div>

        ${score ? renderInlineScoreCard(score) : ''}
      </div>
    </section>
  `;
}

function renderInlineScoreCard(score) {
  const pass = score.overall >= 72;
  return `
    <div class="elsa-inline-score ${pass ? 'pass' : 'retry'}">
      <div class="elsa-inline-score-head">
        <strong>${pass ? '🎉 Rất chuẩn!' : '💪 Gần đạt rồi — thử lại nhé!'}</strong>
        <span class="elsa-score-chip">${score.overall}%</span>
      </div>
      ${score.words?.length ? `
        <div class="elsa-word-chips">
          ${score.words.map((w) => `
            <span class="elsa-wchip ${w.score >= 82 ? 'good' : w.score >= 60 ? 'mid' : 'bad'}">${esc(w.display)}</span>
          `).join('')}
        </div>
      ` : ''}
      ${score.transcript ? `<div class="elsa-heard-line">Bạn đã nói: "${esc(score.transcript)}"</div>` : ''}
    </div>
  `;
}
