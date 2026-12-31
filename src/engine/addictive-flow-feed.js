// USpeak, HuaSpeak & RuSpeak — v68 Addictive Flow Feed ("Lướt Luyện 60s") & Interactive Cliffhanger Drama Studio
// Built for maximum learner engagement: 10-second mini-wins, Combo Fire & Fever x2 XP, 5-card Treasure Chests,
// and serialized 5-chapter interactive branching dramas so learners stay happily hooked!

import { ADDICTIVE_SERIES, RAPID_TWIST_CARDS } from '../data/addictive-stories-pack.js';
import { TEXTBOOK_VS_NATIVE } from '../data/natural-fluency-pack.js';
import { getAllEnProPhrases } from '../data/pro-curriculum-pack.js';
import { getAllZhProPhrases } from '../zh/data/pro-curriculum-zh-pack.js';
import { getAllRuProPhrases } from '../ru/data/curriculum-ru.js';
import { playComboChime, playFailTone, playPassFanfare, playUnlockClick } from './sfx.js';
import { saveToReflexVault } from './reflex-brain.js';
import { recordSrsAttempt } from './pro-studio-ui.js';
import { recordLearningActivity } from './ai-learning-coach.js';
import { getVnDateKey } from './daily-rotation.js';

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

export function getAddictiveState(lang = 'en') {
  const today = getVnDateKey();
  const fallback = {
    dateKey: today,
    todayCards: 0,
    dailyGoal: 10,
    totalCards: 0,
    bestCombo: 0,
    chestsOpened: 0,
    completedChapters: [], // array of chapter ids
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
    ? `Tập ${drama.chapter.epNum}/${drama.total} · ${drama.series.title}`
    : 'Phim tương tác 5 tập';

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
            <span>Đoán nhanh · Nghe mù · Rương 5 câu</span>
          </div>
          <span class="adx-cta-arrow">▶</span>
        </button>

        <button type="button" class="adx-cta-drama" data-open-drama-studio="${lang}">
          <span class="adx-cta-ic">🎬</span>
          <div class="adx-cta-copy">
            <strong>Phim Tương Tác (${drama.doneCount}/${drama.total})</strong>
            <span>${esc(dramaSub)}</span>
          </div>
          <span class="adx-cta-arrow">›</span>
        </button>
      </div>
    </div>
  `;
}

// ==================== BUILD VARIED ENDLESS DOPAMINE DECK ====================
function buildEndlessFeedDeck(lang = 'en', seenIds = []) {
  const seen = new Set(seenIds || []);
  const cards = [];

  // 1. Rapid Real-Life Twist Cards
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

  // 2. Textbook vs Native Duels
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

  // 3. Blind Ear Drop (Listen first -> guess Vietnamese meaning -> shadow!)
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
      whyVi: p.vietTip || p.chunk || 'Bấm loa đọc nhại theo ngay 1 lần để khóa phản xạ vào trí nhớ dài hạn!',
      options: shuffleArr([{ text: p.vi, ok: true }, ...wrongVi]),
      blindAudio: true,
    });
  }

  // Prioritize unseen cards first, then interleave by type so no 2 same-type cards feel repetitive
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

// ==================== 1. ENDLESS ADDICTIVE SPEAKING FEED MODAL ====================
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
    roundProgress: 0, // 0..5 -> opens chest!
    roundNum: 1,
    answered: false,
    pickedIdx: -1,
    wasCorrect: false,
    shadowDone: false,
    saved: false,
    showChest: false,
  };

  const close = () => {
    try { speechEngine?.stopSpeaking?.(); } catch {}
    el.classList.add('hidden');
  };

  const speakText = (txt, rate = 1.0) => {
    if (!txt) return;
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
    try { playUnlockClick(); } catch {}
    sess.idx += 1;
    sess.answered = false;
    sess.pickedIdx = -1;
    sess.wasCorrect = false;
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
              🎬 Đổi gió sang Phim Tương Tác Tập tiếp →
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

                    <div class="adx-reveal-actions">
                      <button type="button" class="adx-shadow-check-btn ${sess.shadowDone ? 'done' : ''}" id="adx-shadow-lock">
                        ${sess.shadowDone ? '✓ Đã nhại to (+10 XP)' : '🎙 Đọc to 1 lần khóa phản xạ (+10 XP)'}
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

        // Immediately speak the native phrase so the ear locks it in!
        speakText(card.targetText, 0.98);
        render();
      });
    });

    el.querySelector('#adx-shadow-lock')?.addEventListener('click', () => {
      if (sess.shadowDone) {
        speakText(card.targetText, 0.95);
        return;
      }
      sess.shadowDone = true;
      sess.sessionXp += 10;
      try { playComboChime(sess.combo + 1); } catch {}
      onReward?.({ xp: 10, gems: 1, label: 'Đọc nhại Lướt 60s' });
      onToast?.('🎙 Đã khóa phản xạ miệng (+10 XP · +1 💎)!');
      speakText(card.targetText, 0.96);
      render();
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

// ==================== 2. INTERACTIVE CLIFFHANGER DRAMA STUDIO MODAL ====================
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
    el.setAttribute('aria-label', 'Phim Ngắn Tương Tác Nhiều Tập');
    document.body.appendChild(el);
  }

  const seriesList = ADDICTIVE_SERIES[lang] || ADDICTIVE_SERIES.en;
  const persisted = getAddictiveState(lang);
  const initInfo = getNextDramaChapterSummary(lang, persisted);

  const st = {
    seriesId: initInfo.series?.id || seriesList[0].id,
    chapterIdx: Math.max(0, (initInfo.chapter?.epNum || 1) - 1),
    pickedChoiceIdx: -1,
    spokenReply: false,
  };

  const close = () => {
    try { speechEngine?.stopSpeaking?.(); } catch {}
    el.classList.add('hidden');
  };

  const speakText = (txt, rate = 0.97) => {
    if (!txt) return;
    try { speechEngine?.stopSpeaking?.(); } catch {}
    try { speechEngine?.speak?.(txt, { rate }); } catch {}
  };

  const getActiveSeries = () =>
    seriesList.find((s) => s.id === st.seriesId) || seriesList[0];

  const render = () => {
    const series = getActiveSeries();
    const ch = series.chapters[st.chapterIdx] || series.chapters[0];
    const doneSet = new Set(persisted.completedChapters || []);
    const picked = st.pickedChoiceIdx >= 0 ? ch.choices[st.pickedChoiceIdx] : null;
    const hasNextChapter = st.chapterIdx + 1 < series.chapters.length;

    el.innerHTML = `
      <div class="f432-modal adx-modal adx-drama-modal">
        <div class="f432-header">
          <div>
            <strong>🎬 Phim Ngắn Tương Tác Nhiều Tập</strong>
            <span class="f432-head-sub">${esc(series.subtitle)}</span>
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

          <!-- 5-Chapter Stepper -->
          <div class="adx-ep-stepper" role="tablist">
            ${series.chapters
              .map((c, idx) => {
                const isDone = doneSet.has(c.id);
                const isCur = idx === st.chapterIdx;
                return `
                  <button type="button" class="adx-ep-pill ${isCur ? 'active' : ''} ${isDone ? 'done' : ''}" data-adx-ep="${idx}">
                    ${isDone ? '✓' : `T${c.epNum}`}
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="adx-scene-card">
            <div class="adx-scene-head">
              <span class="f432-badge">${series.icon} ${esc(series.level)} · Tập ${ch.epNum}/${series.chapters.length}</span>
              <button type="button" class="f432-mini-btn" id="adx-drama-play-scene" title="Nghe lời thoại nhân vật">🔊 Nghe</button>
            </div>
            <h3 class="adx-scene-title">${esc(ch.title)}</h3>
            <p class="adx-scene-setup">🎥 ${esc(ch.sceneVi)}</p>

            <div class="adx-dialogue-list">
              ${ch.lines
                .map(
                  (ln, li) => `
                <div class="adx-dialogue-bubble">
                  <div class="adx-bubble-top">
                    <strong>${esc(ln.speaker)}</strong>
                    <div>
                      <button type="button" class="f432-mini-btn" data-adx-say-line="${li}">🔊</button>
                      <button type="button" class="f432-mini-btn" data-adx-say-line-slow="${li}">🐢</button>
                    </div>
                  </div>
                  <div class="adx-bubble-text">${esc(ln.text)}</div>
                  ${ln.phonetic ? `<div class="f432-pinyin">${esc(ln.phonetic)}</div>` : ''}
                  <div class="adx-bubble-vi">🇻🇳 ${esc(ln.vi)}</div>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="adx-choice-section">
              <div class="adx-choice-prompt">🎭 ${esc(ch.promptVi)}</div>
              <div class="adx-choice-grid">
                ${ch.choices
                  .map(
                    (c, ci) => `
                  <button type="button" class="adx-choice-btn ${st.pickedChoiceIdx === ci ? 'selected' : ''}" data-adx-choice="${ci}">
                    <span class="adx-choice-style">${esc(c.style)}</span>
                    <strong class="adx-choice-main">${esc(c.text)}</strong>
                    ${c.phonetic ? `<span class="f432-pinyin">${esc(c.phonetic)}</span>` : ''}
                    <span class="adx-choice-vi">🇻🇳 ${esc(c.vi)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>

            ${
              picked
                ? `
                  <div class="adx-reaction-box">
                    <div class="adx-bubble-top">
                      <strong>🎬 Phản ứng của ${esc(picked.reactionSpeaker)}:</strong>
                      <div>
                        <button type="button" class="f432-mini-btn" id="adx-play-my-choice" title="Nghe lại câu bạn chọn">🔊 Câu bạn</button>
                        <button type="button" class="f432-mini-btn" id="adx-play-reaction" title="Nghe phản ứng nhân vật">🔊 Phản ứng</button>
                        <button type="button" class="f432-save-btn" id="adx-save-choice" title="Lưu Kho VIP & SRS">⭐</button>
                      </div>
                    </div>
                    <div class="adx-bubble-text">${esc(picked.reactionText)}</div>
                    ${picked.reactionPhonetic ? `<div class="f432-pinyin">${esc(picked.reactionPhonetic)}</div>` : ''}
                    <div class="adx-bubble-vi">🇻🇳 ${esc(picked.reactionVi)}</div>
                    <div class="adx-reveal-why">💡 ${esc(picked.coachTipVi)}</div>

                    <button type="button" class="adx-shadow-check-btn ${st.spokenReply ? 'done' : ''}" id="adx-drama-speak-reply">
                      ${st.spokenReply ? '✓ Đã nhập vai nói to (+15 XP)' : '🎙 Đọc to câu bạn chọn để nhập vai (+15 XP)'}
                    </button>

                    <div class="adx-cliffhanger-box">
                      <div class="adx-cliff-text">🔥 ${esc(ch.cliffhangerVi)}</div>
                      ${
                        hasNextChapter
                          ? `<button type="button" class="adx-next-big-btn" id="adx-drama-next-ep">🎬 Mở ngay Tập ${ch.epNum + 1}/${series.chapters.length} →</button>`
                          : `<button type="button" class="adx-next-big-btn" id="adx-drama-to-feed">⚡ Tiếp mạch Lướt Phản Xạ 60s →</button>`
                      }
                    </div>
                  </div>
                `
                : ''
            }
          </div>
        </div>
      </div>
    `;

    el.querySelector('#adx-drama-close')?.addEventListener('click', close);
    el.onclick = (e) => { if (e.target === el) close(); };

    el.querySelectorAll('[data-adx-series]').forEach((b) => {
      b.addEventListener('click', () => {
        st.seriesId = b.dataset.adxSeries;
        persisted.activeSeriesId = st.seriesId;
        saveAddictiveState(lang, persisted);
        st.chapterIdx = 0;
        st.pickedChoiceIdx = -1;
        st.spokenReply = false;
        render();
      });
    });

    el.querySelectorAll('[data-adx-ep]').forEach((b) => {
      b.addEventListener('click', () => {
        st.chapterIdx = Number(b.dataset.adxEp) || 0;
        st.pickedChoiceIdx = -1;
        st.spokenReply = false;
        render();
      });
    });

    el.querySelector('#adx-drama-play-scene')?.addEventListener('click', () => {
      const fullLine = ch.lines.map((l) => l.text).join(' ');
      speakText(ch.lines[0]?.text || fullLine, 0.96);
    });
    el.querySelectorAll('[data-adx-say-line]').forEach((b) => {
      b.addEventListener('click', () => speakText(ch.lines[Number(b.dataset.adxSayLine)]?.text, 0.98));
    });
    el.querySelectorAll('[data-adx-say-line-slow]').forEach((b) => {
      b.addEventListener('click', () => speakText(ch.lines[Number(b.dataset.adxSayLineSlow)]?.text, 0.78));
    });

    el.querySelectorAll('[data-adx-choice]').forEach((b) => {
      b.addEventListener('click', () => {
        const ci = Number(b.dataset.adxChoice);
        const choice = ch.choices[ci];
        if (!choice) return;
        st.pickedChoiceIdx = ci;
        st.spokenReply = false;

        if (!persisted.completedChapters.includes(ch.id)) {
          persisted.completedChapters.push(ch.id);
          persisted.todayCards += 1;
          persisted.totalCards += 1;
          saveAddictiveState(lang, persisted);
          try { playPassFanfare(); } catch {}
          onReward?.({ xp: 35, gems: 3, label: `Phim Tập ${ch.epNum}` });
          recordLearningActivity(lang, { type: 'live_call', turns: 2, label: `🎬 ${ch.title}` });
        } else {
          try { playComboChime(2); } catch {}
        }

        speakText(choice.reactionText, 0.97);
        render();
      });
    });

    el.querySelector('#adx-play-my-choice')?.addEventListener('click', () => {
      if (picked) speakText(picked.text, 0.96);
    });
    el.querySelector('#adx-play-reaction')?.addEventListener('click', () => {
      if (picked) speakText(picked.reactionText, 0.97);
    });
    el.querySelector('#adx-save-choice')?.addEventListener('click', () => {
      if (!picked) return;
      const sid = `drama-${lang}-${ch.id}-${st.pickedChoiceIdx}`;
      saveToReflexVault(lang, {
        id: sid,
        text: picked.text,
        phonetic: picked.phonetic,
        vi: picked.vi,
        tier: 'vip',
        tierLabel: `🎬 ${ch.title}`,
        vietTip: picked.coachTipVi || '',
      });
      recordSrsAttempt(lang, { id: sid, text: picked.text, phonetic: picked.phonetic, vi: picked.vi, vietTip: picked.coachTipVi }, 65);
      onToast?.('⭐ Đã lưu câu thoại hay vào Kho VIP & Sổ SRS!');
    });
    el.querySelector('#adx-drama-speak-reply')?.addEventListener('click', () => {
      if (!picked) return;
      if (!st.spokenReply) {
        st.spokenReply = true;
        try { playComboChime(3); } catch {}
        onReward?.({ xp: 15, gems: 1, label: 'Nhập vai Phim Tương Tác' });
        onToast?.('🎙 Nhập vai quá đỉnh! +15 XP · +1 💎');
      }
      speakText(picked.text, 0.95);
      render();
    });
    el.querySelector('#adx-drama-next-ep')?.addEventListener('click', () => {
      try { playUnlockClick(); } catch {}
      st.chapterIdx += 1;
      st.pickedChoiceIdx = -1;
      st.spokenReply = false;
      render();
      const nextCh = series.chapters[st.chapterIdx];
      if (nextCh?.lines?.[0]?.text) {
        setTimeout(() => speakText(nextCh.lines[0].text, 0.97), 240);
      }
    });
    el.querySelector('#adx-drama-to-feed')?.addEventListener('click', () => {
      close();
      onSwitchToFeed?.();
    });
  };

  el.classList.remove('hidden');
  render();
}
