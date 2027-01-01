// Studio Luyện Trôi Chảy 4-3-2 · Nghe & Tóm tắt Bản tin · Sách vở vs. Bản xứ (v64)
// Strictly decoupled from pro-studio-ui.js via callback props (zero circular imports).
import {
  FLUENCY_432_PROMPTS,
  NEWS_RETELL_BRIEFS,
  TEXTBOOK_VS_NATIVE,
  evaluateFluencyReply,
} from '../data/natural-fluency-pack.js';
import { saveToReflexVault } from './reflex-brain.js';
import { dispatchFlowAction, recordLearningActivity } from './ai-learning-coach.js';

const ROUNDS_432 = [
  { idx: 0, label: 'Vòng 1 · 60s', sec: 60, tip: 'Nói đủ 3 ý A-R-E, chưa cần vội.' },
  { idx: 1, label: 'Vòng 2 · 45s', sec: 45, tip: 'Kể lại đúng chuyện đó nhưng cắt bớt ậm ừ!' },
  { idx: 2, label: 'Vòng 3 · 30s', sec: 30, tip: 'Chốt cực gọn, nhấn mạnh Power Chunks!' },
];

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtSec(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function countUnits(text, lang) {
  const clean = String(text || '').trim();
  if (!clean) return 0;
  if (lang === 'zh') {
    return clean.replace(/[^\u4e00-\u9fff]/g, '').length;
  }
  return clean.split(/\s+/).filter(Boolean).length;
}

function countHesitations(text, lang) {
  const clean = String(text || '').toLowerCase();
  if (!clean) return 0;
  if (lang === 'zh') {
    const matches = clean.match(/嗯+|呃+|那个|就是那个/g);
    return matches ? matches.length : 0;
  }
  const matches = clean.match(/\b(um+|uh+|er+|ah+|hmm+)\b/g);
  return matches ? matches.length : 0;
}

function analyze432Speech(text, lang, elapsedSec, chunks = []) {
  const units = countUnits(text, lang);
  const safeSec = Math.max(5, Number(elapsedSec) || 15);
  const speed = Math.round((units / safeSec) * 60);
  const low = String(text || '').toLowerCase();
  const matchedChunks = (chunks || []).filter((ch) => {
    const c = String(ch || '').trim();
    if (!c) return false;
    return lang === 'zh' ? String(text || '').includes(c) : low.includes(c.toLowerCase());
  });
  const hesitations = countHesitations(text, lang);
  const fluency = evaluateFluencyReply(text, lang);
  return {
    units,
    unitLabel: lang === 'zh' ? 'chữ Hán' : 'từ',
    speed,
    speedUnit: lang === 'zh' ? 'chữ/phút' : 'từ/phút',
    elapsedSec: Math.round(safeSec),
    matchedChunks,
    totalChunks: (chunks || []).length,
    hesitations,
    fluency,
  };
}

function evaluateRetellCoverage(text, brief, lang) {
  const raw = String(text || '').trim();
  const low = raw.toLowerCase();
  const points = (brief?.keyPoints || []).map((kp) => {
    const hit = (kp.keywords || []).some((kw) => {
      const k = String(kw || '').trim();
      if (!k) return false;
      return lang === 'zh' ? raw.includes(k) : low.includes(k.toLowerCase());
    });
    return { label: kp.label, hit };
  });
  const hitCount = points.filter((p) => p.hit).length;
  const pct = points.length ? Math.round((hitCount / points.length) * 100) : 0;
  return { points, hitCount, total: points.length, pct };
}

export function createFluencyStudioController({
  lang = 'en',
  speechEngine,
  onSessionReward,
  onToast,
  onOpenCommuteVault,
  onRecordSrs,
} = {}) {
  const isZh = lang === 'zh';
  const prompts432 = FLUENCY_432_PROMPTS[lang] || FLUENCY_432_PROMPTS.en;
  const retellBriefs = NEWS_RETELL_BRIEFS[lang] || NEWS_RETELL_BRIEFS.en;
  const contrasts = TEXTBOOK_VS_NATIVE[lang] || TEXTBOOK_VS_NATIVE.en;

  let overlayEl = null;
  let timerId = null;

  const state = {
    open: false,
    tab: '432', // '432' | 'retell' | 'native'
    // 4-3-2 state
    topicIdx: 0,
    roundIdx: 0,
    recording: false,
    remainSec: 60,
    startedAt: 0,
    draft432: '',
    showSample432: false,
    roundResults: {}, // key: `${topicIdx}:${roundIdx}` -> analysis
    // Retell state
    briefIdx: 0,
    showTranscript: false,
    retellListening: false,
    draftRetell: '',
    retellResult: null,
    // Shared saved tracking
    savedTexts: new Set(),
  };

  function clearTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function stopAllAudioAndMic() {
    clearTimer();
    state.recording = false;
    state.retellListening = false;
    try { speechEngine?.stopSpeaking?.(); } catch {}
    try { speechEngine?.stopListening?.({ abort: true }); } catch {}
  }

  function saveToClosedLoop({ text, phonetic = '', vi = '', vietTip = '', tierLabel = '🔥 Studio Trôi Chảy' }) {
    const clean = String(text || '').trim();
    if (!clean) return false;
    const id = `f432-${lang}-${clean.slice(0, 26).replace(/\s+/g, '_')}`;
    try {
      saveToReflexVault(lang, {
        id,
        text: clean,
        phonetic,
        vi: vi || clean,
        viInput: vi || '',
        tier: 'vip',
        tierLabel,
        vietTip: vietTip || 'Lưu từ Studio Trôi Chảy 4-3-2 để Tắm Nghe & ôn SRS.',
      });
      if (typeof onRecordSrs === 'function') {
        onRecordSrs(
          {
            id,
            text: clean,
            ipa: lang === 'en' ? phonetic : '',
            pinyin: lang === 'zh' ? phonetic : '',
            phonetic,
            vi: vi || tierLabel,
            vietTip,
          },
          62
        );
      }
      state.savedTexts.add(clean);
      try { onToast?.('⭐ Đã lưu vào Kho VIP · Tắm Nghe & Sổ SRS!'); } catch {}
      return true;
    } catch {
      return false;
    }
  }

  function ensureOverlay() {
    if (typeof document === 'undefined') return null;
    const id = `f432-studio-overlay-${lang}`;
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.className = 'f432-overlay hidden';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', 'Studio Luyện Trôi Chảy 4-3-2 & Nghe Tóm Tắt');
      document.body.appendChild(el);
    }
    overlayEl = el;
    return el;
  }

  function finish432Round(overrideText = null) {
    clearTimer();
    const wasRec = state.recording;
    state.recording = false;
    if (wasRec) {
      try { speechEngine?.stopListening?.(); } catch {}
    }
    const topic = prompts432[state.topicIdx] || prompts432[0];
    const round = ROUNDS_432[state.roundIdx] || ROUNDS_432[0];
    const spoken = String(overrideText !== null ? overrideText : state.draft432 || '').trim();
    if (!spoken) {
      try { onToast?.('Hãy nói hoặc nhập vài câu trước khi chấm tốc độ nhé!'); } catch {}
      render();
      return;
    }
    const elapsed = state.startedAt
      ? Math.min(round.sec, Math.max(5, Math.round((Date.now() - state.startedAt) / 1000)))
      : Math.max(12, Math.round(round.sec * 0.65));
    state.startedAt = 0;

    const analysis = analyze432Speech(spoken, lang, elapsed, topic.chunks);
    const key = `${state.topicIdx}:${state.roundIdx}`;
    state.roundResults[key] = analysis;

    recordLearningActivity(lang, {
      type: 'fluency_432',
      speed: analysis.speed,
      label: `4-3-2 ${round.label} (${analysis.speed} ${analysis.speedUnit})`,
    });
    try {
      onSessionReward?.(20);
    } catch {}
    render();
  }

  function start432Recording() {
    stopAllAudioAndMic();
    const round = ROUNDS_432[state.roundIdx] || ROUNDS_432[0];
    state.recording = true;
    state.remainSec = round.sec;
    state.startedAt = Date.now();
    state.draft432 = '';
    render();

    timerId = setInterval(() => {
      if (!state.open || !state.recording) {
        clearTimer();
        return;
      }
      state.remainSec = Math.max(0, state.remainSec - 1);
      const clock = overlayEl?.querySelector('#f432-clock');
      if (clock) clock.textContent = fmtSec(state.remainSec);
      if (state.remainSec <= 0) {
        finish432Round();
      }
    }, 1000);

    try {
      speechEngine?.startListening?.({
        fastMode: false,
        manualOnly: true,
        silenceMs: 0,
        onInterim: (txt) => {
          if (!state.recording) return;
          state.draft432 = txt || state.draft432;
          const ta = overlayEl?.querySelector('#f432-draft');
          if (ta) ta.value = state.draft432;
        },
        onResult: (payload) => {
          const t = String(payload?.transcript || '').trim();
          if (t) {
            state.draft432 = state.draft432 && !t.includes(state.draft432) ? `${state.draft432} ${t}`.trim() : t;
            const ta = overlayEl?.querySelector('#f432-draft');
            if (ta) ta.value = state.draft432;
          }
        },
        onError: () => {},
        onEnd: () => {},
      });
    } catch {}
  }

  function toggleRetellMic() {
    if (state.retellListening) {
      state.retellListening = false;
      try { speechEngine?.stopListening?.(); } catch {}
      render();
      return;
    }
    try { speechEngine?.stopSpeaking?.(); } catch {}
    state.retellListening = true;
    render();
    try {
      const ok = speechEngine?.startListening?.({
        fastMode: true,
        silenceMs: 3200,
        onInterim: (txt) => {
          if (!state.retellListening) return;
          state.draftRetell = txt || state.draftRetell;
          const ta = overlayEl?.querySelector('#f432-retell-input');
          if (ta) ta.value = state.draftRetell;
        },
        onResult: (payload) => {
          const t = String(payload?.transcript || '').trim();
          state.retellListening = false;
          if (t) {
            state.draftRetell = t;
            const brief = retellBriefs[state.briefIdx] || retellBriefs[0];
            state.retellResult = evaluateRetellCoverage(t, brief, lang);
            try { onSessionReward?.({ xp: 20, label: 'Nghe & Tóm tắt bản tin' }); } catch {}
          }
          render();
        },
        onError: () => {
          state.retellListening = false;
          render();
        },
        onEnd: () => {
          if (state.retellListening) {
            state.retellListening = false;
            render();
          }
        },
      });
      if (!ok) {
        state.retellListening = false;
        render();
      }
    } catch {
      state.retellListening = false;
      render();
    }
  }

  function renderTab432() {
    const topic = prompts432[state.topicIdx] || prompts432[0];
    const round = ROUNDS_432[state.roundIdx] || ROUNDS_432[0];
    const curRes = state.roundResults[`${state.topicIdx}:${state.roundIdx}`] || null;
    const r0Res = state.roundResults[`${state.topicIdx}:0`] || null;
    const sampleSaved = state.savedTexts.has(String(topic.sampleNative || '').trim());

    const deltaHtml =
      curRes && r0Res && state.roundIdx > 0
        ? `<div class="f432-delta">${
            curRes.speed >= r0Res.speed
              ? `🚀 Tăng tốc <strong>+${curRes.speed - r0Res.speed} ${curRes.speedUnit}</strong> so với Vòng 1 (60s)!`
              : `⚡ Đã nén câu chuyện xuống còn <strong>${round.sec}s</strong> (${curRes.speed} ${curRes.speedUnit}).`
          }</div>`
        : '';

    return `
      <div class="f432-topic-strip" role="listbox" aria-label="Chọn chủ đề 4-3-2">
        ${prompts432
          .map(
            (p, idx) => `
          <button type="button" class="f432-topic-pill ${idx === state.topicIdx ? 'active' : ''}" data-f432-topic="${idx}">
            ${p.icon} ${esc(p.title)}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="f432-card">
        <div class="f432-card-meta">
          <span class="f432-badge">${topic.icon} ${esc(topic.level)}</span>
          <span class="f432-badge soft">Kỹ thuật 4-3-2 (60s → 45s → 30s)</span>
        </div>
        <h3 class="f432-title">${esc(topic.title)}</h3>
        <p class="f432-question">${esc(topic.question)}</p>

        <div class="f432-outline">
          <div class="f432-sub-hd">🧩 Dàn ý A-R-E (Nói không cần kịch bản):</div>
          <ul>
            ${(topic.outlineVi || []).map((line) => `<li>${esc(line)}</li>`).join('')}
          </ul>
        </div>

        <div class="f432-chunks-box">
          <div class="f432-sub-hd">💎 Power Chunks (Chạm để nghe · Gài vào bài nói):</div>
          <div class="f432-chunk-list">
            ${(topic.chunks || [])
              .map((ch) => {
                const hit = curRes?.matchedChunks?.includes(ch);
                return `<button type="button" class="f432-chunk-chip ${hit ? 'hit' : ''}" data-f432-say="${esc(ch)}">${hit ? '✓ ' : '🔊 '}${esc(ch)}</button>`;
              })
              .join('')}
          </div>
        </div>

        <!-- 3-Round Switcher -->
        <div class="f432-rounds">
          ${ROUNDS_432.map((r) => {
            const res = state.roundResults[`${state.topicIdx}:${r.idx}`];
            return `
              <button type="button" class="f432-round-btn ${r.idx === state.roundIdx ? 'active' : ''} ${res ? 'done' : ''}" data-f432-round="${r.idx}">
                <strong>${esc(r.label)}</strong>
                <span>${res ? `✓ ${res.speed} ${res.speedUnit}` : `${r.sec} giây`}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Timer & Controls -->
        <div class="f432-stage">
          <div class="f432-clock-wrap">
            <span class="f432-clock ${state.recording ? 'live' : ''}" id="f432-clock">${fmtSec(state.recording ? state.remainSec : round.sec)}</span>
            <span class="f432-round-tip">${esc(round.tip)}</span>
          </div>
          <div class="f432-stage-actions">
            ${
              state.recording
                ? `<button type="button" class="f432-btn-stop" id="f432-stop-btn">⏹ Dừng & Chấm điểm</button>`
                : `<button type="button" class="f432-btn-primary" id="f432-start-btn">🎙 Bắt đầu nói (${round.sec}s)</button>`
            }
          </div>
          <textarea id="f432-draft" class="f432-textarea" rows="3" placeholder="${
            isZh
              ? 'Lời chị nói sẽ hiện ở đây (hoặc gõ nhanh rồi bấm Chấm tốc độ)...'
              : 'Your speech appears here live (or type/paste a quick draft and tap Score)...'
          }">${esc(state.draft432)}</textarea>
          <div class="f432-draft-foot">
            <button type="button" class="f432-btn-ghost" id="f432-score-draft-btn">⚡ Chấm tốc độ & Power Chunks</button>
            <button type="button" class="f432-btn-ghost" id="f432-toggle-sample-btn">${state.showSample432 ? '🙈 Ẩn bài mẫu' : '👁 Xem & Nghe bài mẫu'}</button>
          </div>
        </div>

        ${
          curRes
            ? `
              <div class="f432-result-card">
                <div class="f432-metrics">
                  <div class="f432-metric">
                    <strong>${curRes.speed}</strong>
                    <span>${curRes.speedUnit}</span>
                  </div>
                  <div class="f432-metric">
                    <strong>${curRes.matchedChunks.length}/${curRes.totalChunks}</strong>
                    <span>Power Chunks</span>
                  </div>
                  <div class="f432-metric">
                    <strong>${curRes.hesitations}</strong>
                    <span>Lần ậm ừ</span>
                  </div>
                </div>
                ${deltaHtml}
                ${curRes.fluency?.badge ? `<div class="f432-fluency-note">${esc(curRes.fluency.badge)}</div>` : ''}
                ${
                  state.roundIdx < 2
                    ? `<button type="button" class="f432-btn-next-round" id="f432-next-round-btn">🔥 Sang ${ROUNDS_432[state.roundIdx + 1].label} ngay →</button>`
                    : `<div class="f432-all-done">🏆 Hoàn thành trọn bộ 60s → 45s → 30s! Não đã khóa phản xạ mượt!</div>`
                }
              </div>
            `
            : ''
        }

        ${
          state.showSample432
            ? `
              <div class="f432-sample-box">
                <div class="f432-sub-hd">🎙 Bài kể mẫu chuẩn bản xứ:</div>
                <p class="f432-sample-text">${esc(topic.sampleNative)}</p>
                ${topic.samplePinyin ? `<p class="f432-pinyin">${esc(topic.samplePinyin)}</p>` : ''}
                <div class="f432-sample-actions">
                  <button type="button" class="f432-btn-ghost" data-f432-say="${esc(topic.sampleNative)}">🔊 Nghe chuẩn 1.0x</button>
                  <button type="button" class="f432-btn-ghost" data-f432-say-fast="${esc(topic.sampleNative)}">⚡ Nghe 1.15x</button>
                  <button type="button" class="f432-save-btn ${sampleSaved ? 'saved' : ''}" id="f432-save-sample-btn">${sampleSaved ? '✓ Đã lưu Tắm Nghe' : '⭐ Lưu vào Tắm Nghe'}</button>
                </div>
              </div>
            `
            : ''
        }
      </div>
    `;
  }

  function renderTabRetell() {
    const brief = retellBriefs[state.briefIdx] || retellBriefs[0];
    const modelSaved = state.savedTexts.has(String(brief.modelRetell || '').trim());

    return `
      <div class="f432-topic-strip" role="listbox" aria-label="Chọn bản tin nghe tóm tắt">
        ${retellBriefs
          .map(
            (b, idx) => `
          <button type="button" class="f432-topic-pill ${idx === state.briefIdx ? 'active' : ''}" data-retell-idx="${idx}">
            ${b.icon} ${esc(b.title)}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="f432-card">
        <div class="f432-card-meta">
          <span class="f432-badge">${brief.icon} ${esc(brief.level)}</span>
          <span class="f432-badge soft">Nghe mù → Tóm tắt 2–3 câu</span>
        </div>
        <h3 class="f432-title">${esc(brief.title)}</h3>

        <div class="f432-listen-box">
          <div class="f432-sub-hd">🎧 Bước 1: Nghe mù bản tin (đừng nhìn chữ trước nhé!)</div>
          <div class="f432-listen-btns">
            <button type="button" class="f432-btn-primary" data-f432-say="${esc(brief.audioText)}">🔊 Nghe chuẩn 1.0x</button>
            <button type="button" class="f432-btn-ghost" data-f432-say-fast="${esc(brief.audioText)}">⚡ Nghe 1.15x</button>
            <button type="button" class="f432-btn-ghost" id="f432-stop-audio-btn">⏹ Dừng</button>
            <button type="button" class="f432-btn-ghost" id="f432-toggle-transcript-btn">${state.showTranscript ? '🙈 Ẩn nguyên văn' : '👁 Lộ nguyên văn'}</button>
          </div>
          ${
            state.showTranscript
              ? `
                <div class="f432-transcript-reveal">
                  <p>${esc(brief.audioText)}</p>
                  ${brief.audioPinyin ? `<p class="f432-pinyin">${esc(brief.audioPinyin)}</p>` : ''}
                  <p class="f432-vi-summary">🇻🇳 ${esc(brief.viSummary)}</p>
                </div>
              `
              : ''
          }
        </div>

        <div class="f432-retell-box">
          <div class="f432-sub-hd">🎙 Bước 2: Tóm tắt lại bằng ngôn từ của ${isZh ? 'chị' : 'anh'}</div>
          <textarea id="f432-retell-input" class="f432-textarea" rows="3" placeholder="${
            isZh
              ? 'Bấm Mic để nói tóm tắt 2–3 câu tiếng Trung, hoặc gõ nhanh rồi bấm Chấm ý chính...'
              : 'Tap Mic to summarize in 2–3 sentences, or type your summary and check Key Points...'
          }">${esc(state.draftRetell)}</textarea>
          <div class="f432-draft-foot">
            <button type="button" class="${state.retellListening ? 'f432-btn-stop' : 'f432-btn-primary'}" id="f432-retell-mic-btn">
              ${state.retellListening ? '⏹ Đang nghe... (Dừng)' : '🎙 Nói tóm tắt'}
            </button>
            <button type="button" class="f432-btn-ghost" id="f432-retell-check-btn">✅ Chấm độ phủ ý chính</button>
          </div>
        </div>

        ${
          state.retellResult
            ? `
              <div class="f432-result-card">
                <div class="f432-retell-score">
                  <strong>🎯 Phủ được ${state.retellResult.hitCount}/${state.retellResult.total} ý chính (${state.retellResult.pct}%)</strong>
                </div>
                <div class="f432-kp-list">
                  ${state.retellResult.points
                    .map(
                      (p) => `
                    <div class="f432-kp-row ${p.hit ? 'hit' : 'miss'}">
                      <span>${p.hit ? '✅' : '○'}</span>
                      <span>${esc(p.label)}</span>
                    </div>
                  `
                    )
                    .join('')}
                </div>
                <div class="f432-sample-box" style="margin-top:10px;">
                  <div class="f432-sub-hd">✨ Bản tóm tắt chuẩn bản xứ:</div>
                  <p class="f432-sample-text">"${esc(brief.modelRetell)}"</p>
                  <div class="f432-sample-actions">
                    <button type="button" class="f432-btn-ghost" data-f432-say="${esc(brief.modelRetell)}">🔊 Nghe mẫu</button>
                    <button type="button" class="f432-save-btn ${modelSaved ? 'saved' : ''}" id="f432-save-retell-btn">${modelSaved ? '✓ Đã lưu Tắm Nghe' : '⭐ Lưu vào Tắm Nghe'}</button>
                  </div>
                </div>
                <button type="button" class="f432-btn-next-round" data-f432-next-flow="live-call" style="margin-top:6px;">⚡ Tiếp mạch giữ Combo: 🔥 Gọi AI Phản Xạ ngay →</button>
              </div>
            `
            : ''
        }
      </div>
    `;
  }

  function renderTabNative() {
    return `
      <div class="f432-native-intro">
        <strong>🗣 Thoát khỏi tiếng ${isZh ? 'Trung' : 'Anh'} "sách giáo khoa"</strong>
        <span>So sánh trực tiếp cách người bản xứ nói thật ngoài đời · Chạm ⭐ để đẩy vào Tắm Nghe & Sổ SRS!</span>
      </div>
      <div class="f432-native-list">
        ${contrasts
          .map((item, idx) => {
            const isSaved = state.savedTexts.has(String(item.native || '').trim());
            return `
              <div class="f432-native-card">
                <div class="f432-native-top">
                  <span class="f432-badge soft">${esc(item.tag)}</span>
                  <div class="f432-native-acts">
                    <button type="button" class="f432-mini-btn" data-f432-say="${esc(item.native)}" title="Nghe 1.0x">🔊</button>
                    <button type="button" class="f432-mini-btn" data-f432-say-fast="${esc(item.native)}" title="Nghe tốc độ thật 1.15x">⚡1.15x</button>
                    <button type="button" class="f432-save-btn ${isSaved ? 'saved' : ''}" data-native-save="${idx}">${isSaved ? '✓ Đã lưu' : '⭐ Lưu'}</button>
                  </div>
                </div>
                <div class="f432-cmp-row old">
                  <span class="f432-cmp-lbl">❌ Sách vở</span>
                  <span class="f432-cmp-txt">${esc(item.textbook)}</span>
                </div>
                <div class="f432-cmp-row real">
                  <span class="f432-cmp-lbl">✅ Bản xứ</span>
                  <div class="f432-cmp-real-body">
                    <strong>${esc(item.native)}</strong>
                    ${item.phonetic ? `<div class="f432-pinyin">${esc(item.phonetic)}</div>` : ''}
                  </div>
                </div>
                <div class="f432-native-vi">🇻🇳 ${esc(item.vi)}</div>
                ${item.noteVi ? `<div class="f432-native-tip">💡 ${esc(item.noteVi)}</div>` : ''}
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function render() {
    if (!overlayEl || !state.open) return;

    const bodyHtml =
      state.tab === '432'
        ? renderTab432()
        : state.tab === 'retell'
          ? renderTabRetell()
          : renderTabNative();

    overlayEl.innerHTML = `
      <div class="f432-modal">
        <div class="f432-header">
          <div>
            <strong>🔥 Studio Trôi Chảy Tự Nhiên</strong>
            <span class="f432-head-sub">${isZh ? 'HSK 4–9 · Phản xạ không kịch bản cho Vi' : '4-3-2 Fluency · News Retell · Real American'}</span>
          </div>
          <button type="button" class="f432-close" id="f432-close-btn" aria-label="Đóng">✕</button>
        </div>

        <div class="f432-tabs" role="tablist">
          <button type="button" class="f432-tab ${state.tab === '432' ? 'active' : ''}" data-f432-tab="432">⏱ 4-3-2 Trôi chảy</button>
          <button type="button" class="f432-tab ${state.tab === 'retell' ? 'active' : ''}" data-f432-tab="retell">📰 Nghe & Tóm tắt</button>
          <button type="button" class="f432-tab ${state.tab === 'native' ? 'active' : ''}" data-f432-tab="native">🗣 Sách vở vs. Bản xứ</button>
        </div>

        <div class="f432-body">
          ${bodyHtml}
        </div>

        ${
          state.savedTexts.size > 0
            ? `
              <div class="f432-footer-bar">
                <span>⭐ Đã nạp <strong>${state.savedTexts.size} câu</strong> vào Kho VIP & SRS</span>
                <button type="button" class="f432-commute-cta" id="f432-open-commute-btn">🎧 Tắm Nghe ngay →</button>
              </div>
            `
            : ''
        }
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    if (!overlayEl) return;

    overlayEl.querySelector('#f432-close-btn')?.addEventListener('click', close);
    overlayEl.querySelector('#f432-open-commute-btn')?.addEventListener('click', () => {
      close();
      try { onOpenCommuteVault?.(); } catch {}
    });

    overlayEl.querySelectorAll('[data-f432-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAllAudioAndMic();
        state.tab = btn.dataset.f432Tab || '432';
        render();
      });
    });

    // Global speech triggers
    overlayEl.querySelectorAll('[data-f432-say]').forEach((btn) => {
      btn.addEventListener('click', () => {
        try { speechEngine?.stopSpeaking?.(); } catch {}
        speechEngine?.speak?.(btn.dataset.f432Say, { rate: 1.0 });
      });
    });
    overlayEl.querySelectorAll('[data-f432-say-fast]').forEach((btn) => {
      btn.addEventListener('click', () => {
        try { speechEngine?.stopSpeaking?.(); } catch {}
        speechEngine?.speak?.(btn.dataset.f432SayFast, { rate: 1.15 });
      });
    });
    overlayEl.querySelector('#f432-stop-audio-btn')?.addEventListener('click', () => {
      try { speechEngine?.stopSpeaking?.(); } catch {}
    });

    // Tab 1: 4-3-2 bindings
    overlayEl.querySelectorAll('[data-f432-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAllAudioAndMic();
        state.topicIdx = Number(btn.dataset.f432Topic) || 0;
        state.roundIdx = 0;
        state.remainSec = ROUNDS_432[0].sec;
        state.draft432 = '';
        state.showSample432 = false;
        render();
      });
    });

    overlayEl.querySelectorAll('[data-f432-round]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAllAudioAndMic();
        state.roundIdx = Number(btn.dataset.f432Round) || 0;
        state.remainSec = ROUNDS_432[state.roundIdx]?.sec || 60;
        render();
      });
    });

    overlayEl.querySelector('#f432-start-btn')?.addEventListener('click', start432Recording);
    overlayEl.querySelector('#f432-stop-btn')?.addEventListener('click', () => {
      const ta = overlayEl?.querySelector('#f432-draft');
      finish432Round(ta ? ta.value : state.draft432);
    });
    overlayEl.querySelector('#f432-draft')?.addEventListener('input', (e) => {
      state.draft432 = e.target.value;
    });
    overlayEl.querySelector('#f432-score-draft-btn')?.addEventListener('click', () => {
      const ta = overlayEl?.querySelector('#f432-draft');
      finish432Round(ta ? ta.value : state.draft432);
    });
    overlayEl.querySelector('#f432-toggle-sample-btn')?.addEventListener('click', () => {
      state.showSample432 = !state.showSample432;
      render();
    });
    overlayEl.querySelector('#f432-next-round-btn')?.addEventListener('click', () => {
      stopAllAudioAndMic();
      state.roundIdx = Math.min(2, state.roundIdx + 1);
      state.remainSec = ROUNDS_432[state.roundIdx].sec;
      state.draft432 = '';
      render();
    });
    overlayEl.querySelector('#f432-save-sample-btn')?.addEventListener('click', () => {
      const topic = prompts432[state.topicIdx] || prompts432[0];
      saveToClosedLoop({
        text: topic.sampleNative,
        phonetic: topic.samplePinyin || '',
        vi: topic.title,
        vietTip: `Bài mẫu 4-3-2 (${topic.level})`,
        tierLabel: '⏱ Bài mẫu 4-3-2',
      });
      render();
    });

    // Tab 2: News Retell bindings
    overlayEl.querySelectorAll('[data-retell-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAllAudioAndMic();
        state.briefIdx = Number(btn.dataset.retellIdx) || 0;
        state.showTranscript = false;
        state.draftRetell = '';
        state.retellResult = null;
        render();
      });
    });
    overlayEl.querySelector('#f432-toggle-transcript-btn')?.addEventListener('click', () => {
      state.showTranscript = !state.showTranscript;
      render();
    });
    overlayEl.querySelector('#f432-retell-input')?.addEventListener('input', (e) => {
      state.draftRetell = e.target.value;
    });
    overlayEl.querySelector('#f432-retell-mic-btn')?.addEventListener('click', toggleRetellMic);
    overlayEl.querySelector('#f432-retell-check-btn')?.addEventListener('click', () => {
      const ta = overlayEl?.querySelector('#f432-retell-input');
      const val = String(ta ? ta.value : state.draftRetell || '').trim();
      state.draftRetell = val;
      if (!val) {
        try { onToast?.('Hãy nói hoặc nhập bản tóm tắt 2–3 câu trước nhé!'); } catch {}
        return;
      }
      const brief = retellBriefs[state.briefIdx] || retellBriefs[0];
      state.retellResult = evaluateRetellCoverage(val, brief, lang);
      recordLearningActivity(lang, {
        type: 'news_retell',
        coverage: state.retellResult.pct,
        label: `Tóm tắt bản tin (${state.retellResult.pct}%)`,
      });
      try { onSessionReward?.(20); } catch {}
      render();
    });
    overlayEl.querySelector('#f432-save-retell-btn')?.addEventListener('click', () => {
      const brief = retellBriefs[state.briefIdx] || retellBriefs[0];
      saveToClosedLoop({
        text: brief.modelRetell,
        phonetic: '',
        vi: brief.viSummary || brief.title,
        vietTip: `Tóm tắt bản tin (${brief.level})`,
        tierLabel: '📰 Bản tin tóm tắt',
      });
      render();
    });

    // Tab 3: Textbook vs Native bindings
    overlayEl.querySelectorAll('[data-native-save]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = contrasts[Number(btn.dataset.nativeSave)];
        if (!item) return;
        saveToClosedLoop({
          text: item.native,
          phonetic: item.phonetic || '',
          vi: item.vi || '',
          vietTip: item.noteVi || '',
          tierLabel: `🗣 ${item.tag || 'Bản xứ nói thật'}`,
        });
        recordLearningActivity(lang, { type: 'native_contrast', label: `Lưu cụm bản xứ: ${item.tag || ''}` });
        render();
      });
    });

    overlayEl.querySelectorAll('[data-f432-next-flow]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.f432NextFlow;
        close();
        if (act) dispatchFlowAction(lang, act);
      });
    });
  }

  function preloadActiveTabAudio() {
    try {
      if (state.tab === '432') {
        const p = prompts432[state.topicIdx] || prompts432[0];
        if (p) speechEngine?.preloadAudio?.([p.sampleNative, ...(p.chunks || []).slice(0, 2)]);
      } else if (state.tab === 'retell') {
        const b = retellBriefs[state.briefIdx] || retellBriefs[0];
        if (b) speechEngine?.preloadAudio?.([b.audioText, b.modelRetell]);
      } else if (state.tab === 'native') {
        speechEngine?.preloadAudio?.(contrasts.slice(0, 3).map((x) => x.native));
      }
    } catch {}
  }

  function open(initialTab = '432') {
    const el = ensureOverlay();
    if (!el) return;
    stopAllAudioAndMic();
    state.open = true;
    state.tab = ['432', 'retell', 'native'].includes(initialTab) ? initialTab : '432';
    state.remainSec = ROUNDS_432[state.roundIdx]?.sec || 60;
    el.classList.remove('hidden');
    preloadActiveTabAudio();
    render();
  }

  function close() {
    stopAllAudioAndMic();
    state.open = false;
    if (overlayEl) overlayEl.classList.add('hidden');
  }

  return { open, close, isOpen: () => state.open };
}
