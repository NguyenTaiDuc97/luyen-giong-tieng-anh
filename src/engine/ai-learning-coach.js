// USpeak & HuaSpeak — AI Learning Analytics, Adaptive Voice Optimizer & Endless Flow Coach (v65)
// Analyzes real local study behavior across all features to personalize voice speed/preset,
// diagnose daily bottlenecks, and chain 3-step continuous Flow Sessions with XP Combo multipliers!
import { loadReflexVault } from './reflex-brain.js';
import { getMissionProgress } from './mission-progress.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getVnDateKey(nowMs = Date.now()) {
  const d = new Date(nowMs + 7 * 3600 * 1000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getVnHour(nowMs = Date.now()) {
  const d = new Date(nowMs + 7 * 3600 * 1000);
  return d.getUTCHours();
}

function telemetryKey(lang) {
  return `uspeak_ai_coach_telemetry_${lang}_v1`;
}

function loadSrsCountSafe(lang) {
  try {
    const key =
      lang === 'zh'
        ? 'huaspeak_srs_deck_v1'
        : lang === 'ru'
          ? 'ruspeak_srs_deck_v1'
          : 'uspeak_srs_deck_v1';
    const raw = localStorage.getItem(key);
    const list = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) return { total: 0, due: 0 };
    const now = Date.now();
    const due = list.filter((x) => (x.nextReviewAt || 0) <= now).length;
    return { total: list.length, due };
  } catch {
    return { total: 0, due: 0 };
  }
}

export function loadLearningTelemetry(lang = 'en') {
  const today = getVnDateKey();
  const empty = {
    todayKey: today,
    todayCombo: 0,
    todayTypes: [],
    totalSessions: 0,
    hourBuckets: { morning: 0, afternoon: 0, evening: 0, late: 0 },
    skills: {
      liveCallTurns: 0,
      curveballHits: 0,
      fluencyRuns: 0,
      fluencyBestSpeed: 0,
      retellRuns: 0,
      retellAvgPct: 0,
      nativeSaved: 0,
      commuteRuns: 0,
      srsReviewed: 0,
    },
    recent: [],
  };
  try {
    const raw = localStorage.getItem(telemetryKey(lang));
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    const merged = {
      ...empty,
      ...parsed,
      hourBuckets: { ...empty.hourBuckets, ...(parsed.hourBuckets || {}) },
      skills: { ...empty.skills, ...(parsed.skills || {}) },
      recent: Array.isArray(parsed.recent) ? parsed.recent : [],
      todayTypes: Array.isArray(parsed.todayTypes) ? parsed.todayTypes : [],
    };
    if (merged.todayKey !== today) {
      merged.todayKey = today;
      merged.todayCombo = 0;
      merged.todayTypes = [];
    }
    return merged;
  } catch {
    return empty;
  }
}

function saveLearningTelemetry(lang, data) {
  try {
    localStorage.setItem(telemetryKey(lang), JSON.stringify(data));
  } catch {}
}

export function recordLearningActivity(
  lang = 'en',
  { type = 'mission', label = '', speed = 0, coverage = 0, turns = 0, curveballs = 0 } = {}
) {
  const t = loadLearningTelemetry(lang);
  const hour = getVnHour();
  const bucket = hour >= 5 && hour < 12 ? 'morning' : hour >= 12 && hour < 18 ? 'afternoon' : hour >= 18 ? 'evening' : 'late';

  t.hourBuckets[bucket] = (t.hourBuckets[bucket] || 0) + 1;
  t.totalSessions = (t.totalSessions || 0) + 1;
  t.todayCombo = Math.min(12, (t.todayCombo || 0) + 1);
  if (type && !t.todayTypes.includes(type)) t.todayTypes.push(type);

  if (type === 'live_call') {
    t.skills.liveCallTurns += Math.max(1, Number(turns) || 1);
    t.skills.curveballHits += Math.max(0, Number(curveballs) || 0);
  } else if (type === 'fluency_432') {
    t.skills.fluencyRuns += 1;
    if (speed > t.skills.fluencyBestSpeed) t.skills.fluencyBestSpeed = Math.round(speed);
  } else if (type === 'news_retell') {
    const prevRuns = t.skills.retellRuns || 0;
    const prevAvg = t.skills.retellAvgPct || 0;
    t.skills.retellRuns = prevRuns + 1;
    t.skills.retellAvgPct = Math.round((prevAvg * prevRuns + (Number(coverage) || 0)) / (prevRuns + 1));
  } else if (type === 'native_contrast') {
    t.skills.nativeSaved += 1;
  } else if (type === 'commute') {
    t.skills.commuteRuns += 1;
  } else if (type === 'srs') {
    t.skills.srsReviewed += 1;
  }

  if (label) {
    t.recent.unshift({
      type,
      label: String(label).slice(0, 64),
      ts: Date.now(),
      hour,
    });
    t.recent = t.recent.slice(0, 15);
  }

  saveLearningTelemetry(lang, t);
  return t;
}

export function getComboMultiplier(combo) {
  if (combo >= 5) return 3;
  if (combo >= 2) return 2;
  return 1;
}

export function analyzeLearningProfile(lang = 'en', appState = null) {
  const isZh = lang === 'zh';
  const t = loadLearningTelemetry(lang);
  const srs = loadSrsCountSafe(lang);
  const vault = loadReflexVault(lang);
  const mProg = getMissionProgress(lang);
  const passedCount =
    (mProg?.passedPhonemes?.length || 0) +
    (mProg?.passedRoleplays?.length || 0) +
    (mProg?.passedGrammars?.length || 0);
  const streak = appState?.stats?.streak || 0;
  const xp = appState?.stats?.totalXp || 0;
  const curRate = Number(appState?.profile?.speechRate ?? (isZh ? 0.91 : 0.91));

  // 4-axis skill scores (baseline 35-45 so new users feel encouraged, scales smoothly to 98)
  const reflexScore = Math.min(
    98,
    Math.round(38 + t.skills.liveCallTurns * 4 + t.skills.curveballHits * 7 + (mProg?.passedRoleplays?.length || 0) * 6)
  );
  const fluencyScore = Math.min(
    98,
    Math.round(36 + t.skills.fluencyRuns * 9 + Math.min(28, (t.skills.fluencyBestSpeed || 0) * 0.25) + passedCount * 2)
  );
  const listeningScore = Math.min(
    98,
    Math.round(38 + t.skills.retellRuns * 10 + (t.skills.retellAvgPct || 0) * 0.22 + t.skills.commuteRuns * 6)
  );
  const chunkScore = Math.min(
    98,
    Math.round(35 + vault.length * 4 + srs.total * 2.5 + t.skills.nativeSaved * 5)
  );

  const axes = [
    { key: 'reflex', label: 'Phản xạ đối thoại', score: reflexScore, action: 'live-call', icon: '📞' },
    { key: 'fluency', label: 'Độ trôi chảy 4-3-2', score: fluencyScore, action: 'fluency-432', icon: '⏱' },
    { key: 'listening', label: 'Nghe hiểu tốc độ thật', score: listeningScore, action: 'fluency-retell', icon: '📰' },
    { key: 'chunks', label: 'Vốn cụm từ bản xứ', score: chunkScore, action: 'fluency-native', icon: '🗣' },
  ];

  const sortedAsc = [...axes].sort((a, b) => a.score - b.score);
  const weakest = sortedAsc[0];
  const strongest = sortedAsc[sortedAsc.length - 1];

  // Peak hour detection
  const hb = t.hourBuckets;
  const peakEntry = Object.entries(hb).sort((a, b) => b[1] - a[1])[0];
  const peakLabels = {
    morning: '🌅 Buổi sáng (5h–11h) — Não tỉnh táo nhất cho Phản xạ & 4-3-2',
    afternoon: '☀️ Buổi chiều (12h–17h) — Hợp Tắm nghe & Nghe tóm tắt bản tin',
    evening: '🌙 Buổi tối (18h–23h) — Hợp Gọi AI & ôn Sổ SRS khóa trí nhớ trước ngủ',
    late: '🌌 Đêm muộn — Giọng trầm ấm 0.88x giúp thư giãn & ngấm âm sâu',
  };
  const peakHourLabel =
    peakEntry && peakEntry[1] > 0
      ? peakLabels[peakEntry[0]]
      : '🌅 Gợi ý: 10 phút buổi sáng + 5 phút Tắm nghe tối giúp tăng gấp đôi phản xạ!';

  const isRu = lang === 'ru';
  // Learning DNA Archetype
  let dnaTitle = isZh
    ? '🌱 Người kiến tạo Nền tảng Chuẩn Bắc Kinh'
    : isRu
      ? '🌱 Người kiến tạo Nền tảng Chuẩn Moskva'
      : '🌱 Người kiến tạo Phản xạ Mỹ Chuẩn';
  if (strongest.key === 'reflex' && reflexScore >= 55) {
    dnaTitle = isZh
      ? '🔥 Chiến binh Giao tiếp Thực chiến'
      : isRu
        ? '🔥 Chiến binh Phản xạ Tiếng Nga'
        : '🔥 Chiến binh Phản xạ Executive';
  } else if (strongest.key === 'listening' && listeningScore >= 55) {
    dnaTitle = isZh ? '🎧 Bậc thầy Thẩm âm & Tóm tắt' : '🎧 Bậc thầy Nghe hiểu Bản xứ';
  } else if (strongest.key === 'fluency' && fluencyScore >= 55) {
    dnaTitle = isZh
      ? '⚡ Tay đua Trôi chảy HSK Cao cấp'
      : isRu
        ? '⚡ Tay đua Trôi chảy Tiếng Nga'
        : '⚡ Tay đua Trôi chảy 4-3-2';
  } else if (strongest.key === 'chunks' && chunkScore >= 55) {
    dnaTitle = isZh ? '💎 Nhà sưu tầm Khẩu ngữ Bản địa' : '💎 Nhà sưu tầm Cụm từ Bản xứ';
  }

  // Adaptive Voice & Speed Coach recommendation
  const avgSkill = Math.round((reflexScore + fluencyScore + listeningScore + chunkScore) / 4);
  let voiceRec;
  if (isRu) {
    voiceRec =
      avgSkill >= 65
        ? {
            presetId: 'deep-dmitry',
            rate: 1.0,
            label: '👔 Nam trầm Moskva (Dmitry Studio) · 1.00x',
            reasonVi: 'Nền nghe Tiếng Nga đang rất tốt! Chuyển giọng nam trầm chuẩn Moskva 1.00x để luyện tai thực tế.',
            sample: 'Здравствуйте! Давайте практиковать красивый русский язык вместе.',
          }
        : {
            presetId: 'clear-slow',
            rate: 0.85,
            label: '🐢 Chậm rõ Trọng âm (Svetlana Studio) · 0.85x',
            reasonVi: 'Tốc độ 0.85x giúp anh nghe cực rõ trọng âm, quy tắc Аканье (о→а) và âm rung Р cho người mới bắt đầu.',
            sample: 'Здравствуйте! Очень приятно познакомиться. Давайте учить русский язык!',
          };
  } else if (avgSkill >= 72) {
    voiceRec = isZh
      ? {
          presetId: 'native-chat',
          rate: 1.02,
          label: '💬 Bản xứ tự nhiên · 1.02x (Studio Neural)',
          reasonVi: 'Nền nghe của Vi đã rất vững! Nâng lên 1.02x giúp tai quen nhịp nói thật của người Bắc Kinh/Thượng Hải.',
          sample: '说实话，只要每天保持十分钟高频输出，你的中文流利度很快就会迈上新台阶！',
        }
      : {
          presetId: 'deep-exec',
          rate: 1.04,
          label: '👔 Nam trầm Giám đốc (Andrew Studio) · 1.04x',
          reasonVi: 'Phản xạ của anh đang lên rất tốt! Tăng tốc 1.04x giọng nam trầm giúp luyện tai họp đối tác Mỹ cực thật.',
          sample: 'Honestly, keeping a steady daily rhythm is what turns good English into effortless executive presence.',
        };
  } else if (avgSkill >= 52) {
    voiceRec = isZh
      ? {
          presetId: 'warm-lin',
          rate: 0.94,
          label: '🎙 Trầm ấm Cô Linh (Xiaoxiao Studio) · 0.94x',
          reasonVi: 'Tốc độ 0.94x vừa giữ đủ nhạc điệu 4 thanh rõ ràng vừa đủ nhanh để bắt nhịp giao tiếp thật.',
          sample: '今天咱们一起把核心句型练顺，声音放松自然，听起来特别地道！',
        }
      : {
          presetId: 'warm-coach',
          rate: 0.95,
          label: '🎙 Trầm ấm Tự nhiên (Ava Studio) · 0.95x',
          reasonVi: 'Tốc độ 0.95x là điểm vàng để vừa nghe rõ nối âm Mỹ vừa nhại theo mượt không bị hụt hơi.',
          sample: "Let's lock in smooth American rhythm today—relaxed, warm, and super clear.",
        };
  } else {
    voiceRec = isZh
      ? {
          presetId: 'gentle-story',
          rate: 0.88,
          label: '🎧 Dịu dàng Êm tai (Xiaoxiao Studio) · 0.88x',
          reasonVi: 'Đặt 0.88x êm dịu để Vi nghe rõ từng thanh điệu & cụm khẩu ngữ trước khi tăng tốc 1.15x.',
          sample: '放轻松，先听清每一个声调的起伏，再大声跟着我读一遍吧！',
        }
      : {
          presetId: 'warm-coach',
          rate: 0.9,
          label: '🎙 Trầm ấm Tự nhiên · 0.90x (Dễ thấm âm)',
          reasonVi: 'Tốc độ 0.90x giúp anh bắt trọn âm cuối (/t/, /d/, /s/) và trọng âm Mỹ rõ nét nhất.',
          sample: "Take a breath and focus on smooth rhythm—you're going to sound super natural.",
        };
  }

  // Build personalized 3-step Endless Flow Playlist ("Học mê không đứt mạch")
  const step1 =
    srs.due > 0
      ? {
          id: 'step-srs',
          stepNum: 1,
          icon: '⭐',
          title: `Ôn ${srs.due} câu Sổ SRS`,
          sub: '2 phút · Khóa lại lỗi cũ',
          action: 'srs',
          done: t.todayTypes.includes('srs'),
        }
      : {
          id: 'step-native',
          stepNum: 1,
          icon: '🗣',
          title: 'Sách vở vs. Bản xứ',
          sub: '2 phút · Nạp 3 cụm đắt giá',
          action: 'fluency-native',
          done: t.todayTypes.includes('native_contrast'),
        };

  const step2 =
    listeningScore <= fluencyScore
      ? {
          id: 'step-retell',
          stepNum: 2,
          icon: '📰',
          title: 'Nghe mù & Tóm tắt',
          sub: '3 phút · Chấm % ý chính',
          action: 'fluency-retell',
          done: t.todayTypes.includes('news_retell'),
        }
      : {
          id: 'step-432',
          stepNum: 2,
          icon: '⏱',
          title: 'Bứt tốc 4-3-2 (60→30s)',
          sub: '3 phút · Nói không ậm ừ',
          action: 'fluency-432',
          done: t.todayTypes.includes('fluency_432'),
        };

  const step3 = {
    id: 'step-call',
    stepNum: 3,
    icon: '🔥',
    title: 'Gọi AI · Xoáy 3s',
    sub: '4 phút · Phản xạ áp lực thật',
    action: 'live-call',
    done: t.todayTypes.includes('live_call'),
  };

  const flowSteps = [step1, step2, step3];
  const nextStep = flowSteps.find((s) => !s.done) || flowSteps[0];
  const flowDoneCount = flowSteps.filter((s) => s.done).length;
  const combo = t.todayCombo || 0;
  const multiplier = getComboMultiplier(combo);

  const bottleneckVi =
    weakest.key === 'listening'
      ? `Tai nghe tốc độ thật đang thấp nhất (${weakest.score}/100) → Làm 1 bài Nghe mù & Tóm tắt sẽ bật trình nhanh nhất!`
      : weakest.key === 'fluency'
        ? `Độ trôi chảy liên tục (${weakest.score}/100) cần kéo lên → Chạy 1 vòng 4-3-2 (60s→45s→30s) để bỏ hẳn ậm ừ!`
        : weakest.key === 'chunks'
          ? `Kho cụm từ bản xứ (${weakest.score}/100) còn mỏng → Lưu thêm 3 câu ở Sách vở vs. Bản xứ để Tắm nghe!`
          : `Phản xạ hỏi đáp tức thì (${weakest.score}/100) cần hâm nóng → Gọi AI bật chế độ 🔥 Xoáy 3s ngay!`;

  return {
    lang,
    isZh,
    dnaTitle,
    axes,
    weakest,
    strongest,
    bottleneckVi,
    peakHourLabel,
    voiceRec,
    curRate,
    flowSteps,
    nextStep,
    flowDoneCount,
    combo,
    multiplier,
    streak,
    xp,
    srs,
    vaultCount: vault.length,
    recent: t.recent,
    telemetry: t,
  };
}

export function dispatchFlowAction(lang, action, extra = {}) {
  try {
    window.dispatchEvent(new CustomEvent('uspeak:flow-action', { detail: { lang, action, ...extra } }));
  } catch {}
}

/**
 * Compact, high-engagement AI Coach & 3-Step Continuous Flow card for the Today Hub (EN & ZH).
 */
export function renderAiCoachCardHtml(lang = 'en', appState = null) {
  const p = analyzeLearningProfile(lang, appState);
  const who = p.isZh ? 'Vi' : 'anh';

  return `
    <div class="ai-coach-card" data-ai-coach-lang="${lang}">
      <div class="ai-coach-top">
        <div class="ai-coach-id">
          <span class="ai-coach-kicker">🧠 AI PHÂN TÍCH CÁCH HỌC · ${p.flowDoneCount}/3 CHẶNG HÔM NAY</span>
          <strong class="ai-coach-dna">${esc(p.dnaTitle)}</strong>
        </div>
        <span class="ai-coach-combo ${p.combo > 0 ? 'hot' : ''}" title="Học nối tiếp các chặng để nhân XP">
          🔥 Combo x${p.multiplier}${p.combo > 0 ? ` (${p.combo})` : ''}
        </span>
      </div>

      <p class="ai-coach-diag">🎯 <strong>Gỡ điểm nghẽn cho ${who}:</strong> ${esc(p.bottleneckVi)}</p>

      <div class="ai-coach-flow-row" role="list" aria-label="Chuỗi Flow liên hoàn 3 chặng">
        ${p.flowSteps
          .map(
            (st) => `
          <button type="button" class="ai-flow-step ${st.done ? 'done' : st.id === p.nextStep.id ? 'next' : ''}" data-ai-flow-action="${esc(st.action)}">
            <span class="ai-flow-num">${st.done ? '✓' : st.stepNum}</span>
            <div class="ai-flow-copy">
              <strong>${st.icon} ${esc(st.title)}</strong>
              <span>${esc(st.sub)}</span>
            </div>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="ai-coach-foot">
        <button type="button" class="ai-coach-primary-cta" data-ai-flow-action="${esc(p.nextStep.action)}">
          ⚡ Tiếp mạch ngay: ${p.nextStep.icon} ${esc(p.nextStep.title)} →
        </button>
        <button type="button" class="ai-coach-deep-btn" data-open-ai-coach-modal="${lang}">
          📊 Phân tích & Giọng ›
        </button>
      </div>
    </div>
  `;
}

/**
 * Full Deep AI Learning Analytics & Adaptive Voice Optimizer Modal.
 */
export function openAiCoachModal({ lang = 'en', appState = null, speechEngine = null, onApplyVoice = null, onToast = null } = {}) {
  if (typeof document === 'undefined') return;
  const overlayId = `ai-coach-modal-overlay-${lang}`;
  let el = document.getElementById(overlayId);
  if (!el) {
    el = document.createElement('div');
    el.id = overlayId;
    el.className = 'f432-overlay hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'AI Phân Tích Cách Học & Tối Ưu Giọng Đọc');
    document.body.appendChild(el);
  }

  const close = () => {
    try { speechEngine?.stopSpeaking?.(); } catch {}
    el.classList.add('hidden');
  };

  const render = () => {
    const p = analyzeLearningProfile(lang, appState);
    const who = p.isZh ? 'Vi' : 'anh';

    el.innerHTML = `
      <div class="f432-modal ai-coach-modal">
        <div class="f432-header">
          <div>
            <strong>🧠 AI Phân Tích Cách Học & Tối Ưu Giọng</strong>
            <span class="f432-head-sub">${esc(p.dnaTitle)} · 🔥 Combo x${p.multiplier}</span>
          </div>
          <button type="button" class="f432-close" id="ai-coach-close">✕</button>
        </div>

        <div class="f432-body">
          <!-- 4-Axis Skill DNA -->
          <div class="f432-card">
            <div class="f432-sub-hd">📊 Bản đồ 4 trục năng lực giao tiếp của ${who}</div>
            <div class="ai-axis-list">
              ${p.axes
                .map(
                  (ax) => `
                <div class="ai-axis-row">
                  <div class="ai-axis-meta">
                    <span>${ax.icon} <strong>${esc(ax.label)}</strong></span>
                    <span class="ai-axis-val">${ax.score}/100</span>
                  </div>
                  <div class="ai-axis-track">
                    <div class="ai-axis-fill ${ax.key === p.weakest.key ? 'weak' : ax.key === p.strongest.key ? 'strong' : ''}" style="width:${ax.score}%"></div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
            <div class="ai-coach-insight-box">
              <div><strong>💪 Điểm mạnh:</strong> ${p.strongest.icon} ${esc(p.strongest.label)} (${p.strongest.score}/100)</div>
              <div><strong>🎯 Cần bứt phá:</strong> ${esc(p.bottleneckVi)}</div>
              <div><strong>🕒 Giờ vàng của ${who}:</strong> ${esc(p.peakHourLabel)}</div>
            </div>
          </div>

          <!-- Adaptive Voice & Speed Optimizer -->
          <div class="f432-card ai-voice-opt-card">
            <div class="f432-sub-hd">🎙 AI Đề Xuất Giọng Đọc & Tốc Độ Tối Ưu Nhất Cho ${who}</div>
            <div class="ai-voice-rec-pill">${esc(p.voiceRec.label)}</div>
            <p class="f432-question">${esc(p.voiceRec.reasonVi)}</p>
            <div class="f432-sample-actions">
              <button type="button" class="f432-btn-primary" id="ai-apply-voice-btn">✨ Áp dụng giọng & tốc độ này</button>
              <button type="button" class="f432-btn-ghost" id="ai-test-voice-btn">🔊 Nghe thử mẫu</button>
            </div>
          </div>

          <!-- Continuous 3-Step Flow -->
          <div class="f432-card">
            <div class="f432-sub-hd">🔥 Chuỗi Flow Liên Hoàn 3 Chặng (Giữ mạch học không rời app)</div>
            <div class="ai-modal-flow-list">
              ${p.flowSteps
                .map(
                  (st) => `
                <button type="button" class="ai-modal-flow-btn ${st.done ? 'done' : ''}" data-ai-modal-action="${esc(st.action)}">
                  <span class="ai-flow-num">${st.done ? '✓' : st.stepNum}</span>
                  <div style="flex:1; text-align:left;">
                    <strong>${st.icon} ${esc(st.title)}</strong>
                    <div style="font-size:11.5px; color:#94a3b8;">${esc(st.sub)}</div>
                  </div>
                  <span style="font-size:12px; font-weight:800; color:#38bdf8;">${st.done ? 'Luyện thêm ›' : 'Vào ngay ›'}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          ${
            p.recent.length
              ? `
                <div class="f432-card">
                  <div class="f432-sub-hd">🕒 Mạch học gần nhất (${p.telemetry.totalSessions} phiên đã ghi nhận)</div>
                  <div class="ai-recent-list">
                    ${p.recent
                      .slice(0, 6)
                      .map((r) => `<div class="ai-recent-row"><span>✓ ${esc(r.label)}</span><span>${String(r.hour).padStart(2, '0')}h</span></div>`)
                      .join('')}
                  </div>
                </div>
              `
              : ''
          }
        </div>
      </div>
    `;

    el.querySelector('#ai-coach-close')?.addEventListener('click', close);
    el.onclick = (e) => {
      if (e.target === el) close();
    };
    el.querySelector('#ai-test-voice-btn')?.addEventListener('click', () => {
      try { speechEngine?.stopSpeaking?.(); } catch {}
      speechEngine?.speak?.(p.voiceRec.sample, { rate: p.voiceRec.rate });
    });
    el.querySelector('#ai-apply-voice-btn')?.addEventListener('click', () => {
      try {
        onApplyVoice?.({ presetId: p.voiceRec.presetId, rate: p.voiceRec.rate });
      } catch {}
      try {
        onToast?.(`🎙 Đã tối ưu giọng đọc theo AI: ${p.voiceRec.label}!`);
      } catch {}
      close();
    });
    el.querySelectorAll('[data-ai-modal-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.aiModalAction;
        close();
        if (act) dispatchFlowAction(lang, act);
      });
    });
  };

  el.classList.remove('hidden');
  render();
}
