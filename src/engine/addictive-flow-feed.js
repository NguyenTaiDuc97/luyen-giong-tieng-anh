// USpeak, HuaSpeak & RuSpeak — v69 Live-Mic Roleplay Cinema ("Nhập Vai Đối Thoại 1-1")
// & Addictive 60s Dopamine Speaking Feed ("Lướt Phản Xạ 60s")
// Real microphone speech recognition + word-by-word pronunciation scoring + live character visual stage!

import { ADDICTIVE_SERIES, RAPID_TWIST_CARDS } from '../data/addictive-stories-pack.js';
import { TEXTBOOK_VS_NATIVE } from '../data/natural-fluency-pack.js';
import { getAllEnProPhrases } from '../data/pro-curriculum-pack.js';
import { getAllZhProPhrases } from '../zh/data/pro-curriculum-zh-pack.js';
import { getAllRuProPhrases } from '../ru/data/curriculum-ru.js';
import { playComboChime, playFailTone, playMicStartChime, playPassFanfare, playUnlockClick } from './sfx.js';
import { saveToReflexVault } from './reflex-brain.js';
import { recordSrsAttempt } from './pro-studio-ui.js';
import { recordLearningActivity } from './ai-learning-coach.js';
import { getVnDateKey } from './daily-rotation.js';
import { scorePronunciation } from './scorer.js';
import { scoreMandarinSpeech } from '../zh/engine/scorer-zh.js';

const STORAGE_PREFIX = 'uspeak_addictive_flow_v1_';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Unified real pronunciation scorer for EN, ZH & RU.
 * Returns { overall: 0..100, verdict, words: [{ text, status: 'good'|'fair'|'poor' }], transcript }
 */
function evaluateSpokenReply(lang, targetText, resultPayload, targetPhonetic = '') {
  const transcript = String(resultPayload?.transcript || '').trim();
  const alts = Array.isArray(resultPayload?.alternatives) && resultPayload.alternatives.length
    ? resultPayload.alternatives
    : transcript
      ? [{ transcript, confidence: 0.85 }]
      : [];

  if (!transcript) {
    return {
      overall: 0,
      verdict: 'Chưa nghe rõ giọng — anh bấm Mic nói to & sát máy hơn nhé!',
      words: [],
      transcript: '',
    };
  }

  if (lang === 'zh') {
    const res = scoreMandarinSpeech(targetText, alts, targetPhonetic);
    const overall = Number(res?.overall) || 0;
    const words = (res?.wordResults || []).map((w) => ({
      text: w.word,
      status: w.status || 'fair',
    }));
    const verdict =
      overall >= 85
        ? 'Xuất sắc — Thanh điệu rất tự nhiên!'
        : overall >= 65
          ? 'Rất tốt — Giao tiếp mượt mà!'
          : 'Khá ổn — Nghe chậm 0.8x rồi nói lại cho chuẩn hơn nhé!';
    return { overall, verdict, words, transcript: res?.bestTranscript || transcript };
  }

  if (lang === 'ru') {
    const norm = (s) =>
      String(s || '')
        .toLowerCase()
        .replace(/ё/g, 'е')
        .replace(/[^\p{L}\s]/gu, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    const targetTokens = norm(targetText);
    const spokenSet = new Set(norm(transcript));
    const words = targetText
      .split(/\s+/)
      .filter(Boolean)
      .map((raw) => {
        const clean = norm(raw)[0] || '';
        const ok = !clean || spokenSet.has(clean);
        return { text: raw, status: ok ? 'good' : 'poor' };
      });
    const matched = targetTokens.filter((t) => spokenSet.has(t)).length;
    const overall = Math.min(100, Math.round((matched / Math.max(1, targetTokens.length)) * 100));
    const verdict =
      overall >= 80
        ? 'Xuất sắc — Chuẩn giọng Moskva!'
        : overall >= 58
          ? 'Tốt — Đủ rõ để người Nga hiểu ngay!'
          : 'Thử nghe chậm 0.8x rồi nhấn rõ trọng âm nhé!';
    return { overall, verdict, words, transcript };
  }

  // EN (US American Pronunciation Scorer)
  const altTexts = alts.map((a) => (typeof a === 'string' ? a : a?.transcript || '')).filter(Boolean);
  const res = scorePronunciation(targetText, transcript, altTexts);
  const overall = Number(res?.overall) || 0;
  const words = (res?.words || []).map((w) => ({
    text: w.target || w.word || '',
    status: w.status || 'fair',
  }));
  return {
    overall,
    verdict: res?.verdict || (overall >= 75 ? 'Khá chuẩn Mỹ!' : 'Cần rõ hơn vài từ màu cam nhé!'),
    words,
    transcript,
  };
}

function renderScoredWordsHtml(words) {
  if (!words?.length) return '';
  return `
    <div class="adx-word-chips">
      ${words
        .map((w) => `<span class="adx-wchip ${esc(w.status)}">${esc(w.text)}</span>`)
        .join('')}
    </div>
  `;
}

export function getAddictiveState(lang = 'en') {
  const today = getVnDateKey();
  const fallback = {
    dateKey: today,
    todayCards: 0,
    dailyGoal: 10,
    totalCards: 0,
    bestCombo: 0,
    chestsOpened: 0,
    completedChapters: [],
    activeSeriesId: (ADDICTIVE_SERIES[lang] || ADDICTIVE_SERIES.en)[0]?.id || '',
    seenCardIds: [],
  };
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${lang}`);
    if (!raw) return fallback;
    const p = JSON.parse(raw);
    const sameDay = p.dateKey === today;
    return {
      ...fallback,
      ...p,
      dateKey: today,
      todayCards: sameDay ? Math.max(0, Number(p.todayCards) || 0) : 0,
      totalCards: Math.max(0, Number(p.totalCards) || 0),
      bestCombo: Math.max(0, Number(p.bestCombo) || 0),
      chestsOpened: Math.max(0, Number(p.chestsOpened) || 0),
      completedChapters: Array.isArray(p.completedChapters) ? p.completedChapters : [],
      seenCardIds: Array.isArray(p.seenCardIds) ? p.seenCardIds.slice(-80) : [],
    };
  } catch {
    return fallback;
  }
}

function saveAddictiveState(lang, st) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(`${STORAGE_PREFIX}${lang}`, JSON.stringify(st));
  } catch {}
}

function getNextDramaChapterSummary(lang, st) {
  const seriesList = ADDICTIVE_SERIES[lang] || ADDICTIVE_SERIES.en;
  const activeSeries =
    seriesList.find((s) => s.id === st.activeSeriesId) || seriesList[0];
  if (!activeSeries) return { series: null, chapter: null, doneCount: 0, total: 5 };
  const doneSet = new Set(st.completedChapters || []);
  const doneCount = activeSeries.chapters.filter((c) => doneSet.has(c.id)).length;
  const nextCh =
    activeSeries.chapters.find((c) => !doneSet.has(c.id)) || activeSeries.chapters[0];
  return {
    series: activeSeries,
    chapter: nextCh,
    doneCount,
    total: activeSeries.chapters.length,
  };
}

/**
 * Compact, high-dopamine Dual-Hook Widget right at top of Today Hub (EN, ZH & RU).
 */
export function renderAddictiveHookHubHtml(lang = 'en') {
  const st = getAddictiveState(lang);
  const pct = Math.min(100, Math.round((st.todayCards / Math.max(1, st.dailyGoal)) * 100));
  const drama = getNextDramaChapterSummary(lang, st);
  const dramaSub = drama.chapter
    ? `Cảnh ${drama.chapter.epNum}/${drama.total} · Nghe & Bấm Mic đối đáp`
    : 'Nghe & Bấm Mic nói thật để qua cảnh';

  const rankBadge =
    st.totalCards >= 50
      ? '👑 Siêu Cuốn'
      : st.totalCards >= 20
        ? '🔥 Đang Vào Phom'
        : st.totalCards >= 5
          ? '⚡ Bắt Nhịp Nhanh'
          : '✨ Khởi Động';

  return `
    <div class="adx-hub-card" data-adx-lang="${lang}">
      <div class="adx-hub-top">
        <div class="adx-hub-title-wrap">
          <span class="adx-hub-kicker">🔥 MẠCH HỌC GÂY NGHIỆN · ${rankBadge}</span>
          <strong class="adx-hub-goal-txt">Mục tiêu hôm nay: ${st.todayCards}/${st.dailyGoal} thẻ · Kỷ lục Combo x${Math.max(1, st.bestCombo)}</strong>
        </div>
        <span class="adx-chest-pill" title="Số Rương thưởng 5 thẻ đã mở">🎁 ${st.chestsOpened}</span>
      </div>

      <div class="adx-goal-bar-track" aria-label="Tiến độ mục tiêu thẻ hôm nay">
        <div class="adx-goal-bar-fill" style="width:${Math.max(6, pct)}%"></div>
      </div>

      <div class="adx-dual-actions">
        <button type="button" class="adx-cta-primary" data-open-addictive-feed="${lang}">
          <span class="adx-cta-ic">⚡</span>
          <div class="adx-cta-copy">
            <strong>Lướt Phản Xạ 60s</strong>
            <span>Đoán nhanh · Nói Mic · Rương 5 câu</span>
          </div>
          <span class="adx-cta-arrow">▶</span>
        </button>

        <button type="button" class="adx-cta-drama" data-open-drama-studio="${lang}">
          <span class="adx-cta-ic">🎭</span>
          <div class="adx-cta-copy">
            <strong>Nhập Vai 1-1 (${drama.doneCount}/${drama.total})</strong>
            <span>${esc(dramaSub)}</span>
          </div>
          <span class="adx-cta-arrow">🎙</span>
        </button>
      </div>
    </div>
  `;
}

// ==================== BUILD VARIED ENDLESS DOPAMINE DECK ====================
function buildEndlessFeedDeck(lang = 'en', seenIds = []) {
  const seen = new Set(seenIds || []);
  const cards = [];

  for (const tw of RAPID_TWIST_CARDS[lang] || []) {
    const opts = shuffleArr([
      { text: tw.correct, ok: true },
      ...(tw.distractors || []).slice(0, 2).map((d) => ({ text: d, ok: false })),
    ]);
    cards.push({
      id: tw.id,
      kind: 'twist',
      badge: tw.badge || '⚡ Phản xạ 3s',
      promptTop: tw.situationVi,
      subPrompt: tw.question || 'Chọn câu bản xứ chuẩn nhất:',
      targetText: tw.correct,
      phonetic: tw.phonetic || '',
      vi: tw.vi || '',
      whyVi: tw.whyVi || '',
      options: opts,
    });
  }

  const tvnPool = TEXTBOOK_VS_NATIVE[lang] || [];
  for (const item of tvnPool) {
    const opts = shuffleArr([
      { text: item.native, ok: true },
      { text: item.textbook, ok: false },
    ]);
    cards.push({
      id: `adx-tvn-${item.id}`,
      kind: 'native',
      badge: `🗣 Nâng tầm Bản xứ · ${item.tag || ''}`,
      promptTop: `Nghĩa tiếng Việt: "${item.vi}"`,
      subPrompt: 'Đâu là câu người bản xứ thật sự nói (không bị sách vở)?',
      targetText: item.native,
      phonetic: item.phonetic || '',
      vi: item.vi || '',
      whyVi: item.noteVi || `Thay cho câu sách vở: "${item.textbook}"`,
      options: opts,
    });
  }

  const proPool =
    lang === 'zh'
      ? getAllZhProPhrases()
      : lang === 'ru'
        ? getAllRuProPhrases()
        : getAllEnProPhrases();
  const sampledPro = shuffleArr(proPool).slice(0, 18);
  for (let i = 0; i < sampledPro.length; i++) {
    const p = sampledPro[i];
    const wrongVi = shuffleArr(
      proPool.filter((x) => x.id !== p.id && x.vi && x.vi !== p.vi)
    )
      .slice(0, 2)
      .map((x) => ({ text: x.vi, ok: false }));
    if (wrongVi.length < 2) continue;
    cards.push({
      id: `adx-ear-${p.id || i}`,
      kind: 'ear',
      badge: `🎧 Nghe Mù Bắt Ý · ${p.packTitle || 'Thực chiến'}`,
      promptTop: 'Nghe giọng bản xứ trước (đang ẩn chữ) — câu này mang ý nào?',
      subPrompt: 'Chạm loa để nghe lại rồi chọn nghĩa chuẩn:',
      targetText: p.text,
      phonetic: p.ipa || p.pinyin || p.phonetic || '',
      vi: p.vi || '',
      whyVi: p.vietTip || p.chunk || 'Bấm Mic đọc nhại theo ngay 1 lần để AI chấm phát âm & khóa phản xạ!',
      options: shuffleArr([{ text: p.vi, ok: true }, ...wrongVi]),
      blindAudio: true,
    });
  }

  const unseen = shuffleArr(cards.filter((c) => !seen.has(c.id)));
  const already = shuffleArr(cards.filter((c) => seen.has(c.id)));
  const ordered = [...unseen, ...already];

  const byKind = {
    twist: ordered.filter((c) => c.kind === 'twist'),
    native: ordered.filter((c) => c.kind === 'native'),
    ear: ordered.filter((c) => c.kind === 'ear'),
  };
  const interleaved = [];
  const maxLen = Math.max(byKind.twist.length, byKind.native.length, byKind.ear.length);
  for (let i = 0; i < maxLen; i++) {
    if (byKind.twist[i]) interleaved.push(byKind.twist[i]);
    if (byKind.ear[i]) interleaved.push(byKind.ear[i]);
    if (byKind.native[i]) interleaved.push(byKind.native[i]);
  }
  return interleaved;
}

// ==================== 1. ENDLESS ADDICTIVE SPEAKING FEED MODAL (WITH REAL MIC!) ====================
export function openAddictiveFeedModal({
  lang = 'en',
  speechEngine = null,
  onReward = null,
  onToast = null,
  onSwitchToDrama = null,
} = {}) {
  if (typeof document === 'undefined') return;
  const overlayId = `adx-feed-overlay-${lang}`;
  let el = document.getElementById(overlayId);
  if (!el) {
    el = document.createElement('div');
    el.id = overlayId;
    el.className = 'f432-overlay hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Lướt Phản Xạ 60s');
    document.body.appendChild(el);
  }

  const persisted = getAddictiveState(lang);
  let deck = buildEndlessFeedDeck(lang, persisted.seenCardIds);
  const sess = {
    idx: 0,
    combo: 0,
    sessionXp: 0,
    roundProgress: 0,
    roundNum: 1,
    answered: false,
    pickedIdx: -1,
    wasCorrect: false,
    recording: false,
    interimText: '',
    speechScore: null, // { overall, verdict, words, transcript }
    shadowDone: false,
    saved: false,
    showChest: false,
  };

  const stopMic = () => {
    sess.recording = false;
    try { speechEngine?.stopListening?.({ abort: true }); } catch {}
  };

  const close = () => {
    stopMic();
    try { speechEngine?.stopSpeaking?.(); } catch {}
    el.classList.add('hidden');
  };

  const speakText = (txt, rate = 1.0) => {
    if (!txt) return;
    stopMic();
    try { speechEngine?.stopSpeaking?.(); } catch {}
    try { speechEngine?.speak?.(txt, { rate }); } catch {}
  };

  const currentCard = () => {
    if (sess.idx >= deck.length) {
      deck = buildEndlessFeedDeck(lang, []);
      sess.idx = 0;
    }
    return deck[sess.idx];
  };

  const advanceCard = () => {
    stopMic();
    try { playUnlockClick(); } catch {}
    sess.idx += 1;
    sess.answered = false;
    sess.pickedIdx = -1;
    sess.wasCorrect = false;
    sess.interimText = '';
    sess.speechScore = null;
    sess.shadowDone = false;
    sess.saved = false;
    sess.showChest = false;
    render();
    const next = currentCard();
    if (next?.blindAudio) {
      setTimeout(() => speakText(next.targetText, 0.96), 220);
    }
  };

  const render = () => {
    const card = currentCard();
    const isFever = sess.combo >= 3;
    const mult = isFever ? 2 : 1;
    const chestPct = Math.min(100, Math.round((sess.roundProgress / 5) * 100));

    if (sess.showChest) {
      el.innerHTML = `
        <div class="f432-modal adx-modal adx-chest-view">
          <div class="f432-header">
            <div>
              <strong>🎁 RƯƠNG THƯỞNG VÒNG #${sess.roundNum}</strong>
              <span class="f432-head-sub">Bạn đang vào mạch cực cuốn!</span>
            </div>
            <button type="button" class="f432-close" id="adx-feed-close" aria-label="Đóng">✕</button>
          </div>
          <div class="f432-body adx-chest-body">
            <div class="adx-chest-emoji">🏆</div>
            <h2 class="adx-chest-title">ĐỈNH QUÁ! +${50 * mult} XP · +5 💎</h2>
            <p class="adx-chest-desc">
              Hoàn thành liên tiếp 5 thẻ phản xạ siêu tốc!
              Combo hiện tại: <strong>🔥 x${Math.max(1, sess.combo)}</strong>
              ${isFever ? ' · <span class="adx-fever-tag">⚡ FEVER x2 XP ĐANG BẬT!</span>' : ''}
            </p>
            <div class="adx-chest-stats">
              <div><strong>+${sess.sessionXp}</strong><span>XP phiên này</span></div>
              <div><strong>${persisted.todayCards}</strong><span>Thẻ hôm nay</span></div>
              <div><strong>x${Math.max(persisted.bestCombo, sess.combo)}</strong><span>Kỷ lục Combo</span></div>
            </div>
            <button type="button" class="adx-next-big-btn" id="adx-continue-next-round">
              🚀 Chơi tiếp 5 thẻ nữa (Giữ Combo 🔥) →
            </button>
            <button type="button" class="adx-alt-drama-btn" id="adx-jump-drama-from-chest">
              🎭 Đổi gió sang Nhập Vai 1-1 (Nói Mic thật) →
            </button>
          </div>
        </div>
      `;
      el.querySelector('#adx-feed-close')?.addEventListener('click', close);
      el.querySelector('#adx-continue-next-round')?.addEventListener('click', () => {
        sess.roundProgress = 0;
        sess.roundNum += 1;
        advanceCard();
      });
      el.querySelector('#adx-jump-drama-from-chest')?.addEventListener('click', () => {
        close();
        onSwitchToDrama?.();
      });
      el.onclick = (e) => { if (e.target === el) close(); };
      return;
    }

    el.innerHTML = `
      <div class="f432-modal adx-modal ${isFever ? 'fever-on' : ''}">
        <div class="f432-header">
          <div>
            <strong>⚡ Lướt Phản Xạ 60s ${isFever ? '· 🔥 FEVER x2' : ''}</strong>
            <span class="f432-head-sub">Vòng #${sess.roundNum} · Thẻ ${sess.roundProgress + 1}/5 tới Rương thưởng 🎁</span>
          </div>
          <button type="button" class="f432-close" id="adx-feed-close" aria-label="Đóng">✕</button>
        </div>

        <div class="adx-hud-bar">
          <span class="adx-hud-pill ${sess.combo > 0 ? 'hot' : ''}">🔥 Combo x${Math.max(1, sess.combo)}</span>
          <div class="adx-mini-track" title="Tiến độ mở Rương 5 thẻ">
            <div class="adx-mini-fill" style="width:${Math.max(8, chestPct)}%"></div>
          </div>
          <span class="adx-hud-pill xp">⚡ +${sess.sessionXp} XP</span>
        </div>

        <div class="f432-body adx-card-stage">
          <div class="adx-deck-card">
            <div class="adx-card-top">
              <span class="f432-badge">${esc(card.badge)}</span>
              <div class="adx-card-top-acts">
                <button type="button" class="f432-mini-btn" id="adx-play-norm" title="Nghe giọng chuẩn">🔊</button>
                <button type="button" class="f432-mini-btn" id="adx-play-slow" title="Nghe chậm 0.8x">🐢</button>
                <button type="button" class="f432-save-btn ${sess.saved ? 'saved' : ''}" id="adx-save-card" title="Lưu Kho VIP & SRS">${sess.saved ? '✓' : '⭐'}</button>
              </div>
            </div>

            ${
              card.blindAudio && !sess.answered
                ? `
                  <div class="adx-blind-box">
                    <button type="button" class="adx-blind-play-btn" id="adx-blind-listen">
                      🎧 Nghe giọng bản xứ (Chữ đang ẩn)
                    </button>
                    <p class="adx-prompt-sub">${esc(card.subPrompt)}</p>
                  </div>
                `
                : `
                  <div class="adx-prompt-main">${esc(card.promptTop)}</div>
                  <p class="adx-prompt-sub">${esc(card.subPrompt)}</p>
                `
            }

            <div class="adx-options-list">
              ${card.options
                .map((opt, idx) => {
                  let cls = 'adx-opt-btn';
                  if (sess.answered) {
                    if (opt.ok) cls += ' correct';
                    else if (idx === sess.pickedIdx) cls += ' wrong';
                    else cls += ' muted';
                  }
                  return `
                    <button type="button" class="${cls}" data-adx-opt="${idx}" ${sess.answered ? 'disabled' : ''}>
                      <span class="adx-opt-letter">${String.fromCharCode(65 + idx)}</span>
                      <span class="adx-opt-txt">${esc(opt.text)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            ${
              sess.answered
                ? `
                  <div class="adx-reveal-box ${sess.wasCorrect ? 'ok' : 'retry'}">
                    <div class="adx-reveal-head">
                      <strong>${sess.wasCorrect ? `🎉 Chuẩn bản xứ! +${15 * mult} XP` : '💡 Đáp án bản xứ chuẩn đây nè:'}</strong>
                    </div>
                    <div class="adx-reveal-sentence">${esc(card.targetText)}</div>
                    ${card.phonetic ? `<div class="f432-pinyin">${esc(card.phonetic)}</div>` : ''}
                    ${card.vi ? `<div class="adx-reveal-vi">🇻🇳 ${esc(card.vi)}</div>` : ''}
                    ${card.whyVi ? `<div class="adx-reveal-why">✨ ${esc(card.whyVi)}</div>` : ''}

                    ${
                      sess.recording
                        ? `<div class="adx-live-rec-box">🔴 Đang nghe anh nói… <em>${esc(sess.interimText || 'Hãy đọc to câu trên!')}</em></div>`
                        : sess.speechScore
                          ? `
                            <div class="adx-score-box ${sess.speechScore.overall >= 65 ? 'pass' : 'low'}">
                              <div class="adx-score-top">
                                <strong>🎯 Điểm phát âm: ${sess.speechScore.overall}%</strong>
                                <span>${esc(sess.speechScore.verdict)}</span>
                              </div>
                              ${renderScoredWordsHtml(sess.speechScore.words)}
                            </div>
                          `
                          : ''
                    }

                    <div class="adx-reveal-actions">
                      <button type="button" class="adx-mic-btn ${sess.recording ? 'recording' : ''} ${sess.shadowDone ? 'done' : ''}" id="adx-shadow-lock">
                        ${
                          sess.recording
                            ? '⏹ Dừng & Chấm điểm ngay'
                            : sess.shadowDone
                              ? `🎙 Nói lại (Đã đạt ${sess.speechScore?.overall || 100}% · +20 XP)`
                              : '🎙 Bấm Mic Nói Câu Này (AI Chấm +20 XP)'
                        }
                      </button>
                    </div>
                  </div>

                  <button type="button" class="adx-next-big-btn" id="adx-next-card">
                    ${sess.roundProgress >= 5 ? '🎁 Mở Rương Thưởng 5 Thẻ! →' : '⚡ Thẻ tiếp theo (Cực cuốn) →'}
                  </button>
                `
                : `
                  <div class="adx-skip-row">
                    <button type="button" class="f432-btn-ghost" id="adx-skip-card">Bỏ qua thẻ này ›</button>
                  </div>
                `
            }
          </div>
        </div>
      </div>
    `;

    el.querySelector('#adx-feed-close')?.addEventListener('click', close);
    el.onclick = (e) => { if (e.target === el) close(); };

    el.querySelector('#adx-play-norm')?.addEventListener('click', () => speakText(card.targetText, 1.0));
    el.querySelector('#adx-play-slow')?.addEventListener('click', () => speakText(card.targetText, 0.8));
    el.querySelector('#adx-blind-listen')?.addEventListener('click', () => speakText(card.targetText, 0.96));

    el.querySelector('#adx-save-card')?.addEventListener('click', () => {
      const sid = `adx-${lang}-${card.id}`;
      saveToReflexVault(lang, {
        id: sid,
        text: card.targetText,
        phonetic: card.phonetic,
        vi: card.vi || card.targetText,
        tier: 'vip',
        tierLabel: card.badge,
        vietTip: card.whyVi || '',
      });
      recordSrsAttempt(lang, { id: sid, text: card.targetText, phonetic: card.phonetic, vi: card.vi, vietTip: card.whyVi }, 65);
      sess.saved = true;
      onToast?.('⭐ Đã lưu vào Kho VIP · Tắm Nghe & Sổ SRS!');
      render();
    });

    el.querySelectorAll('[data-adx-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sess.answered) return;
        const idx = Number(btn.dataset.adxOpt);
        const opt = card.options[idx];
        sess.answered = true;
        sess.pickedIdx = idx;
        sess.wasCorrect = Boolean(opt?.ok);

        if (sess.wasCorrect) {
          sess.combo += 1;
          const xpGain = 15 * (sess.combo >= 3 ? 2 : 1);
          sess.sessionXp += xpGain;
          try { playComboChime(sess.combo); } catch {}
          onReward?.({ xp: xpGain, gems: 0, label: 'Lướt Phản Xạ 60s' });
        } else {
          sess.combo = 0;
          try { playFailTone(); } catch {}
        }

        sess.roundProgress += 1;
        persisted.todayCards += 1;
        persisted.totalCards += 1;
        persisted.bestCombo = Math.max(persisted.bestCombo, sess.combo);
        if (!persisted.seenCardIds.includes(card.id)) persisted.seenCardIds.push(card.id);
        saveAddictiveState(lang, persisted);
        recordLearningActivity(lang, { type: 'native_upgrade', label: '⚡ Lướt Phản Xạ 60s' });

        speakText(card.targetText, 0.98);
        render();
      });
    });

    el.querySelector('#adx-shadow-lock')?.addEventListener('click', () => {
      if (sess.recording) {
        try { speechEngine?.stopListening?.({ abort: false }); } catch {}
        sess.recording = false;
        render();
        return;
      }
      if (typeof speechEngine?.startListening !== 'function') {
        sess.shadowDone = true;
        sess.speechScore = { overall: 90, verdict: 'Đã đọc luyện phản xạ!', words: [], transcript: '' };
        sess.sessionXp += 15;
        onReward?.({ xp: 15, gems: 1, label: 'Đọc nhại Lướt 60s' });
        render();
        return;
      }
      try { speechEngine?.stopSpeaking?.(); } catch {}
      sess.recording = true;
      sess.interimText = '';
      try { playMicStartChime(); } catch {}
      render();
      speechEngine.startListening({
        fastMode: true,
        silenceMs: 1150,
        onInterim: (txt) => {
          sess.interimText = typeof txt === 'string' ? txt : txt?.transcript || '';
          const liveEl = el.querySelector('.adx-live-rec-box em');
          if (liveEl && sess.interimText) liveEl.textContent = sess.interimText;
        },
        onResult: (res) => {
          sess.recording = false;
          const scored = evaluateSpokenReply(lang, card.targetText, res, card.phonetic);
          sess.speechScore = scored;
          if (!sess.shadowDone && scored.overall >= 45) {
            sess.shadowDone = true;
            sess.sessionXp += 20;
            try { playPassFanfare(); } catch {}
            onReward?.({ xp: 20, gems: 1, label: 'Luyện Mic Lướt 60s' });
            onToast?.(`🎙 Chuẩn ${scored.overall}%! +20 XP · +1 💎`);
          } else if (scored.overall < 45) {
            try { playFailTone(); } catch {}
          }
          render();
        },
        onError: () => {
          sess.recording = false;
          onToast?.('🎙 Không nhận được Mic — anh kiểm tra quyền micro trình duyệt nhé!');
          render();
        },
        onEnd: () => {
          if (sess.recording) {
            sess.recording = false;
            render();
          }
        },
      });
    });

    el.querySelector('#adx-next-card')?.addEventListener('click', () => {
      if (sess.roundProgress >= 5) {
        sess.showChest = true;
        persisted.chestsOpened += 1;
        saveAddictiveState(lang, persisted);
        const bonusXp = 50 * (sess.combo >= 3 ? 2 : 1);
        sess.sessionXp += bonusXp;
        try { playPassFanfare(); } catch {}
        onReward?.({ xp: bonusXp, gems: 5, label: 'Rương Thưởng 5 Thẻ' });
        render();
        return;
      }
      advanceCard();
    });

    el.querySelector('#adx-skip-card')?.addEventListener('click', () => {
      advanceCard();
    });
  };

  el.classList.remove('hidden');
  render();
  const first = currentCard();
  if (first?.blindAudio) {
    setTimeout(() => speakText(first.targetText, 0.96), 240);
  }
}

// ==================== 2. LIVE-MIC ROLEPLAY CINEMA ("🎭 NHẬP VAI ĐỐI THOẠI 1-1") ====================
export function openInteractiveDramaModal({
  lang = 'en',
  speechEngine = null,
  onReward = null,
  onToast = null,
  onSwitchToFeed = null,
} = {}) {
  if (typeof document === 'undefined') return;
  const overlayId = `adx-drama-overlay-${lang}`;
  let el = document.getElementById(overlayId);
  if (!el) {
    el = document.createElement('div');
    el.id = overlayId;
    el.className = 'f432-overlay hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Nhập Vai Đối Thoại 1-1');
    document.body.appendChild(el);
  }

  const seriesList = ADDICTIVE_SERIES[lang] || ADDICTIVE_SERIES.en;
  const persisted = getAddictiveState(lang);
  const initInfo = getNextDramaChapterSummary(lang, persisted);
  const isZh = lang === 'zh';
  const avatarSpeaking = isZh ? './assets/coach-lin-speaking.jpg' : './assets/coach-desk-speaking.jpg';
  const avatarListening = isZh ? './assets/coach-lin-listening.jpg' : './assets/coach-desk-listening.jpg';

  const st = {
    seriesId: initInfo.series?.id || seriesList[0].id,
    chapterIdx: Math.max(0, (initInfo.chapter?.epNum || 1) - 1),
    selectedChoiceIdx: 0, // Pre-select option A so user immediately sees WHAT to speak!
    hideSubs: false,      // Blind-listening toggle!
    showVi: true,         // Toggleable Vietnamese meaning
    isSpeakingChar: false,
    recording: false,
    interimText: '',
    speechScore: null,    // { overall, verdict, words, transcript }
    unlockedReaction: false,
  };

  let speakRunToken = 0;

  const stopMic = () => {
    st.recording = false;
    try { speechEngine?.stopListening?.({ abort: true }); } catch {}
  };

  const stopAllSpeech = () => {
    speakRunToken += 1;
    st.isSpeakingChar = false;
    try { speechEngine?.stopSpeaking?.(); } catch {}
    el.querySelector('.adx-stage-avatar-wrap')?.classList.remove('speaking');
  };

  const close = () => {
    stopMic();
    stopAllSpeech();
    el.classList.add('hidden');
  };

  const speakCharacter = async (linesOrText, rate = 0.97) => {
    const queue = (Array.isArray(linesOrText) ? linesOrText : [linesOrText])
      .map((t) => String(t || '').trim())
      .filter(Boolean);
    if (!queue.length) return;
    stopMic();
    stopAllSpeech();
    const myToken = speakRunToken;
    st.isSpeakingChar = true;
    const stageAvatar = el.querySelector('.adx-stage-avatar-wrap');
    stageAvatar?.classList.add('speaking');
    try {
      for (let i = 0; i < queue.length; i += 1) {
        if (myToken !== speakRunToken || el.classList.contains('hidden')) break;
        await Promise.resolve(speechEngine?.speak?.(queue[i], { rate })).catch(() => {});
        if (myToken !== speakRunToken || el.classList.contains('hidden')) break;
        if (i + 1 < queue.length) {
          await new Promise((r) => setTimeout(r, 170));
        }
      }
    } catch {}
    if (myToken === speakRunToken) {
      st.isSpeakingChar = false;
      el.querySelector('.adx-stage-avatar-wrap')?.classList.remove('speaking');
    }
  };

  const getActiveSeries = () =>
    seriesList.find((s) => s.id === st.seriesId) || seriesList[0];

  const getChapterCombinedLine = (ch) => {
    const rawLines = Array.isArray(ch?.lines) ? ch.lines.filter((l) => l && l.text) : [];
    const first = rawLines[0];
    return {
      speaker: first?.speaker || 'Đối tác',
      lines: rawLines.map((l) => String(l.text || '').trim()).filter(Boolean),
      text: rawLines.map((l) => String(l.text || '').trim()).filter(Boolean).join(' '),
      leadText: first?.text || '',
      phonetic: rawLines.map((l) => String(l.phonetic || '').trim()).filter(Boolean).join(' '),
      vi: rawLines.map((l) => String(l.vi || '').trim()).filter(Boolean).join(' '),
    };
  };

  const unlockChapterReaction = (ch, choice, scoreObj = null) => {
    st.unlockedReaction = true;
    if (scoreObj) st.speechScore = scoreObj;
    if (!persisted.completedChapters.includes(ch.id)) {
      persisted.completedChapters.push(ch.id);
      persisted.todayCards += 1;
      persisted.totalCards += 1;
      saveAddictiveState(lang, persisted);
      try { playPassFanfare(); } catch {}
      const xpGain = scoreObj?.overall >= 80 ? 45 : 35;
      onReward?.({ xp: xpGain, gems: 3, label: `Nhập Vai Cảnh ${ch.epNum}` });
      recordLearningActivity(lang, { type: 'live_call', turns: 2, label: `🎭 ${ch.title}` });
    } else {
      try { playComboChime(2); } catch {}
    }
    render();
    speakCharacter(choice.reactionText, 0.97);
  };

  const render = () => {
    const series = getActiveSeries();
    const ch = series.chapters[st.chapterIdx] || series.chapters[0];
    const doneSet = new Set(persisted.completedChapters || []);
    const sceneLine = getChapterCombinedLine(ch);
    const activeChoice = ch.choices[st.selectedChoiceIdx] || ch.choices[0];
    const hasNextChapter = st.chapterIdx + 1 < series.chapters.length;
    const whoLabel = isZh ? 'Vi' : 'anh';

    el.innerHTML = `
      <div class="f432-modal adx-modal adx-drama-modal">
        <div class="f432-header">
          <div>
            <strong>🎭 Nhập Vai Đối Thoại 1-1</strong>
            <span class="f432-head-sub">① Nghe nhân vật → ② Bấm Mic nói câu đáp → ③ Qua cảnh mới</span>
          </div>
          <button type="button" class="f432-close" id="adx-drama-close" aria-label="Đóng">✕</button>
        </div>

        <div class="f432-body adx-drama-body">
          ${
            seriesList.length > 1
              ? `
                <div class="adx-series-tabs">
                  ${seriesList
                    .map(
                      (s) => `
                    <button type="button" class="adx-series-tab ${s.id === series.id ? 'active' : ''}" data-adx-series="${esc(s.id)}">
                      ${s.icon} ${esc(s.title)}
                    </button>
                  `
                    )
                    .join('')}
                </div>
              `
              : ''
          }

          <!-- 5-Scene Stepper -->
          <div class="adx-ep-stepper" role="tablist">
            ${series.chapters
              .map((c, idx) => {
                const isDone = doneSet.has(c.id);
                const isCur = idx === st.chapterIdx;
                return `
                  <button type="button" class="adx-ep-pill ${isCur ? 'active' : ''} ${isDone ? 'done' : ''}" data-adx-ep="${idx}">
                    ${isDone ? '✓' : `Cảnh ${c.epNum}`}
                  </button>
                `;
              })
              .join('')}
          </div>

          <!-- LIVE VISUAL CINEMA STAGE (compact single-frame — NO wall of text!) -->
          <div class="adx-cinema-stage">
            <div class="adx-stage-top">
              <div class="adx-stage-avatar-wrap ${st.isSpeakingChar ? 'speaking' : ''} ${st.recording ? 'listening' : ''}">
                <img src="${st.recording ? avatarListening : avatarSpeaking}" alt="${esc(sceneLine.speaker)}" class="adx-stage-avatar" />
                <span class="adx-stage-live-dot">${st.recording ? '🎙 ĐANG NGHE' : 'LIVE'}</span>
              </div>
              <div class="adx-stage-meta">
                <div class="adx-stage-speaker">${esc(sceneLine.speaker)} · <span>${esc(series.level)}</span></div>
                <strong class="adx-stage-title">${esc(ch.title)}</strong>
                <div class="adx-stage-controls">
                  <button type="button" class="adx-mini-pill" id="adx-drama-play-scene">🔊 Nghe</button>
                  <button type="button" class="adx-mini-pill" id="adx-drama-play-slow">🐢 0.8x</button>
                  <button type="button" class="adx-mini-pill ${st.hideSubs ? 'active' : ''}" id="adx-toggle-subs">
                    ${st.hideSubs ? '👁 Hiện chữ' : '🙈 Ẩn chữ'}
                  </button>
                </div>
              </div>
            </div>

            <div class="adx-stage-sub-box">
              ${
                st.hideSubs
                  ? `<div class="adx-blind-caption">🎧 Đang luyện tai mù — bấm <strong>🔊 Nghe</strong> rồi nói đáp lại luôn!</div>`
                  : `
                    <div class="adx-stage-quote">“${esc(sceneLine.text)}”</div>
                    ${st.showVi ? `<div class="adx-stage-vi">🇻🇳 ${esc(sceneLine.vi)}</div>` : ''}
                  `
              }
            </div>
          </div>

          <!-- YOUR TURN: PICK STYLE & SPEAK WITH REAL MIC RIGHT ON SCREEN -->
          ${
            !st.unlockedReaction
              ? `
                <div class="adx-turn-card">
                  <div class="adx-turn-head">
                    <strong>🎤 Lượt của ${whoLabel}: Chọn ý đáp rồi bấm Mic nói thật!</strong>
                  </div>

                  <div class="adx-style-switch">
                    ${ch.choices
                      .map(
                        (c, ci) => `
                      <button type="button" class="adx-style-pill ${st.selectedChoiceIdx === ci ? 'active' : ''}" data-adx-choice="${ci}">
                        ${esc(c.style)}
                      </button>
                    `
                      )
                      .join('')}
                  </div>

                  <div class="adx-target-reply-box">
                    <div class="adx-target-top">
                      <span class="adx-target-lbl">Câu ${whoLabel} sẽ nói:</span>
                      <div>
                        <button type="button" class="f432-mini-btn" id="adx-preview-reply" title="Nghe mẫu trước khi nói">🔊 Mẫu</button>
                        <button type="button" class="f432-mini-btn" id="adx-preview-reply-slow" title="Nghe mẫu chậm 0.8x">🐢</button>
                      </div>
                    </div>
                    <div class="adx-target-text">${esc(activeChoice.text)}</div>
                    ${activeChoice.phonetic ? `<div class="f432-pinyin">${esc(activeChoice.phonetic)}</div>` : ''}
                    <div class="adx-target-vi">🇻🇳 ${esc(activeChoice.vi)}</div>
                  </div>

                  ${
                    st.recording
                      ? `<div class="adx-live-rec-box">🔴 Đang nghe Mic… <em>${esc(st.interimText || `Hãy nói to câu trên nhé ${whoLabel}!`)}</em></div>`
                      : st.speechScore
                        ? `
                          <div class="adx-score-box ${st.speechScore.overall >= 55 ? 'pass' : 'low'}">
                            <div class="adx-score-top">
                              <strong>🎯 Điểm nói: ${st.speechScore.overall}%</strong>
                              <span>${esc(st.speechScore.verdict)}</span>
                            </div>
                            ${renderScoredWordsHtml(st.speechScore.words)}
                          </div>
                        `
                        : ''
                  }
                </div>
              `
              : `
                <div class="adx-reaction-box">
                  ${
                    st.speechScore
                      ? `
                        <div class="adx-score-box pass">
                          <div class="adx-score-top">
                            <strong>🏆 Tuyệt vời! Điểm nói: ${st.speechScore.overall}%</strong>
                            <span>${esc(st.speechScore.verdict)}</span>
                          </div>
                          ${renderScoredWordsHtml(st.speechScore.words)}
                        </div>
                      `
                      : ''
                  }

                  <div class="adx-bubble-top">
                    <strong>🎬 ${esc(activeChoice.reactionSpeaker)} phản ứng ngay:</strong>
                    <div>
                      <button type="button" class="f432-mini-btn" id="adx-play-reaction" title="Nghe lại phản ứng">🔊</button>
                      <button type="button" class="f432-save-btn" id="adx-save-choice" title="Lưu câu vừa nói vào Kho VIP & SRS">⭐</button>
                    </div>
                  </div>
                  <div class="adx-bubble-text">${esc(activeChoice.reactionText)}</div>
                  ${activeChoice.reactionPhonetic ? `<div class="f432-pinyin">${esc(activeChoice.reactionPhonetic)}</div>` : ''}
                  <div class="adx-bubble-vi">🇻🇳 ${esc(activeChoice.reactionVi)}</div>
                  <div class="adx-reveal-why">💡 ${esc(activeChoice.coachTipVi)}</div>

                  <div class="adx-cliffhanger-box">
                    <div class="adx-cliff-text">🔥 ${esc(ch.cliffhangerVi)}</div>
                  </div>
                </div>
              `
          }
        </div>

        <!-- STICKY BOTTOM THUMB DOCK: Mic CTA or Next-Scene CTA ALWAYS visible without scrolling! -->
        <div class="adx-sticky-mic-dock">
          ${
            !st.unlockedReaction
              ? `
                <button type="button" class="adx-hero-mic-btn ${st.recording ? 'recording' : ''}" id="adx-drama-mic-btn">
                  ${st.recording ? '⏹ DỪNG & CHẤM ĐIỂM NGAY' : '🎙 BẤM MIC & NÓI CÂU NÀY'}
                </button>
                <button type="button" class="adx-silent-skip-link" id="adx-drama-silent-unlock">
                  🔇 Đang ở chỗ yên tĩnh? Bỏ qua Mic & xem phản ứng ›
                </button>
              `
              : hasNextChapter
                ? `<button type="button" class="adx-next-big-btn" id="adx-drama-next-ep">🎭 Sang Cảnh ${ch.epNum + 1}/${series.chapters.length} (Nói tiếp) →</button>`
                : `<button type="button" class="adx-next-big-btn" id="adx-drama-to-feed">⚡ Tiếp mạch Lướt Phản Xạ 60s →</button>`
          }
        </div>
      </div>
    `;

    el.querySelector('#adx-drama-close')?.addEventListener('click', close);
    el.onclick = (e) => { if (e.target === el) close(); };

    el.querySelectorAll('[data-adx-series]').forEach((b) => {
      b.addEventListener('click', () => {
        stopMic();
        stopAllSpeech();
        st.seriesId = b.dataset.adxSeries;
        persisted.activeSeriesId = st.seriesId;
        saveAddictiveState(lang, persisted);
        st.chapterIdx = 0;
        st.selectedChoiceIdx = 0;
        st.speechScore = null;
        st.unlockedReaction = false;
        render();
        const nextSeries = getActiveSeries();
        const nextLine = getChapterCombinedLine(nextSeries.chapters[0]);
        setTimeout(() => speakCharacter(nextLine.lines, 0.96), 200);
      });
    });

    el.querySelectorAll('[data-adx-ep]').forEach((b) => {
      b.addEventListener('click', () => {
        stopMic();
        stopAllSpeech();
        st.chapterIdx = Number(b.dataset.adxEp) || 0;
        st.selectedChoiceIdx = 0;
        st.speechScore = null;
        st.unlockedReaction = false;
        render();
        const nextLine = getChapterCombinedLine(getActiveSeries().chapters[st.chapterIdx]);
        setTimeout(() => speakCharacter(nextLine.lines, 0.96), 200);
      });
    });

    el.querySelector('#adx-drama-play-scene')?.addEventListener('click', () => {
      speakCharacter(sceneLine.lines, 0.96);
    });
    el.querySelector('#adx-drama-play-slow')?.addEventListener('click', () => {
      speakCharacter(sceneLine.lines, 0.78);
    });
    el.querySelector('#adx-toggle-subs')?.addEventListener('click', () => {
      st.hideSubs = !st.hideSubs;
      render();
    });

    el.querySelectorAll('[data-adx-choice]').forEach((b) => {
      b.addEventListener('click', () => {
        st.selectedChoiceIdx = Number(b.dataset.adxChoice) || 0;
        st.speechScore = null;
        render();
      });
    });

    el.querySelector('#adx-preview-reply')?.addEventListener('click', () => {
      speakCharacter(activeChoice.text, 0.96);
    });
    el.querySelector('#adx-preview-reply-slow')?.addEventListener('click', () => {
      speakCharacter(activeChoice.text, 0.78);
    });

    el.querySelector('#adx-drama-mic-btn')?.addEventListener('click', () => {
      if (st.recording) {
        try { speechEngine?.stopListening?.({ abort: false }); } catch {}
        st.recording = false;
        render();
        return;
      }
      if (typeof speechEngine?.startListening !== 'function') {
        unlockChapterReaction(ch, activeChoice, {
          overall: 88,
          verdict: 'Đã hoàn thành câu đối đáp!',
          words: [],
          transcript: activeChoice.text,
        });
        return;
      }
      stopAllSpeech();
      st.recording = true;
      st.interimText = '';
      try { playMicStartChime(); } catch {}
      render();
      speechEngine.startListening({
        fastMode: true,
        silenceMs: 1200,
        onInterim: (txt) => {
          st.interimText = typeof txt === 'string' ? txt : txt?.transcript || '';
          const liveEl = el.querySelector('.adx-live-rec-box em');
          if (liveEl && st.interimText) liveEl.textContent = st.interimText;
        },
        onResult: (res) => {
          st.recording = false;
          const scored = evaluateSpokenReply(lang, activeChoice.text, res, activeChoice.phonetic);
          if (scored.overall >= 50) {
            unlockChapterReaction(ch, activeChoice, scored);
          } else {
            st.speechScore = scored;
            try { playFailTone(); } catch {}
            onToast?.(`🎯 Đạt ${scored.overall}% — anh bấm 🔊 Mẫu rồi nói rõ hơn chút để qua cảnh nhé!`);
            render();
          }
        },
        onError: () => {
          st.recording = false;
          onToast?.('🎙 Không mở được Mic — anh kiểm tra quyền Micro hoặc bấm "Bỏ qua Mic" bên dưới nhé!');
          render();
        },
        onEnd: () => {
          if (st.recording) {
            st.recording = false;
            render();
          }
        },
      });
    });

    el.querySelector('#adx-drama-silent-unlock')?.addEventListener('click', () => {
      unlockChapterReaction(ch, activeChoice, null);
    });

    el.querySelector('#adx-play-reaction')?.addEventListener('click', () => {
      speakCharacter(activeChoice.reactionText, 0.97);
    });
    el.querySelector('#adx-save-choice')?.addEventListener('click', () => {
      const sid = `drama-${lang}-${ch.id}-${st.selectedChoiceIdx}`;
      saveToReflexVault(lang, {
        id: sid,
        text: activeChoice.text,
        phonetic: activeChoice.phonetic,
        vi: activeChoice.vi,
        tier: 'vip',
        tierLabel: `🎭 ${ch.title}`,
        vietTip: activeChoice.coachTipVi || '',
      });
      recordSrsAttempt(lang, { id: sid, text: activeChoice.text, phonetic: activeChoice.phonetic, vi: activeChoice.vi, vietTip: activeChoice.coachTipVi }, 65);
      onToast?.('⭐ Đã lưu câu đối đáp vào Kho VIP · Tắm Nghe & Sổ SRS!');
    });
    el.querySelector('#adx-drama-next-ep')?.addEventListener('click', () => {
      stopMic();
      stopAllSpeech();
      try { playUnlockClick(); } catch {}
      st.chapterIdx += 1;
      st.selectedChoiceIdx = 0;
      st.speechScore = null;
      st.unlockedReaction = false;
      render();
      const nextCh = series.chapters[st.chapterIdx];
      if (nextCh) {
        const nextLine = getChapterCombinedLine(nextCh);
        setTimeout(() => speakCharacter(nextLine.lines, 0.96), 240);
      }
    });
    el.querySelector('#adx-drama-to-feed')?.addEventListener('click', () => {
      close();
      onSwitchToFeed?.();
    });
  };

  el.classList.remove('hidden');
  render();
  // Auto-speak ALL character lines so the full scene & question play smoothly!
  const firstLine = getChapterCombinedLine(getActiveSeries().chapters[st.chapterIdx] || getActiveSeries().chapters[0]);
  if (firstLine?.lines?.length) {
    setTimeout(() => speakCharacter(firstLine.lines, 0.96), 260);
  }
}
