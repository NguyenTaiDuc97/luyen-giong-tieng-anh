// Live AI Voice Call 2.0 — Continuous Hands-Free Speaking/Listening & Auto-Relay Topic Rotation
// Shared controller & hero card across EN (Coach Emma), ZH (Cô Linh), and RU (Cô Katya).
// Safe to import in Node.js (DOM & browser APIs are guarded).
import { getDailyCallTopics } from '../data/live-call-topics.js';
import { playPassFanfare, playUnlockClick } from './sfx.js';

const COACH_META = {
  en: {
    name: 'Coach Emma',
    role: 'Gia sư Mỹ 1–1',
    heroTitle: 'Gọi trực tiếp với Cô Emma',
    heroSub: 'Mở ra là nói → nghe → tự đổi chủ đề luân phiên không nghỉ',
    avatarSpeaking: './assets/coach-desk-speaking.jpg',
    avatarListening: './assets/coach-desk-listening.jpg',
    avatarSummary: './assets/coach-emma.jpg',
    inputPlaceholder: 'Gõ nhanh câu trả lời tiếng Anh...',
    speakLabel: 'Nói tiếng Anh ngay lúc này...',
    endTitle: 'Tuyệt vời anh Đức!',
    ctaLabel: '📞 Gọi AI ngay',
  },
  zh: {
    name: 'Cô Linh',
    role: 'Bạn thân Bắc Kinh',
    heroTitle: 'Gọi trực tiếp với Cô Linh',
    heroSub: 'Mở ra là nói → nghe → tự đổi chủ đề luân phiên không nghỉ',
    avatarSpeaking: './assets/coach-lin-speaking.jpg',
    avatarListening: './assets/coach-lin-listening.jpg',
    avatarSummary: './assets/coach-lin.jpg',
    inputPlaceholder: 'Gõ nhanh câu tiếng Trung...',
    speakLabel: 'Nói tiếng Trung ngay lúc này...',
    endTitle: 'Tuyệt vời chị Vi!',
    ctaLabel: '📞 Gọi AI ngay',
  },
  ru: {
    name: 'Cô Katya',
    role: 'Gia sư Moskva',
    heroTitle: 'Gọi trực tiếp với Cô Katya',
    heroSub: 'Mở ra là nói → nghe → tự đổi chủ đề luân phiên không nghỉ',
    avatarSpeaking: './assets/coach-emma.jpg',
    avatarListening: './assets/coach-emma.jpg',
    avatarSummary: './assets/coach-emma.jpg',
    inputPlaceholder: 'Gõ nhanh câu tiếng Nga...',
    speakLabel: 'Nói tiếng Nga ngay lúc này...',
    endTitle: 'Отлично! Xuất sắc!',
    ctaLabel: '📞 Gọi AI ngay',
  },
};

const MIC_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`;
const STOP_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="3"/></svg>`;
const PLAY_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
const BULB_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`;
const KBD_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M8 13h.01M12 13h.01M16 13h.01M7 17h10"/></svg>`;

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtDur(secs) {
  const s = Math.max(0, Math.floor(Number(secs) || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function renderLiveCallHeroCardHtml(lang = 'en') {
  const meta = COACH_META[lang] || COACH_META.en;
  const topics = getDailyCallTopics(lang);
  const first = topics[0] || { icon: '🎙', label: 'Hội thoại thực tế' };

  return `
    <div class="lvc-hero-card">
      <div class="lvc-hero-top">
        <span class="lvc-live-badge"><span class="lvc-live-dot"></span>LIVE VOICE · NÓI NGHE LIÊN TỤC</span>
        <span class="lvc-relay-chip">🔄 ${topics.length} chủ đề luân phiên</span>
      </div>
      <div class="lvc-hero-body">
        <div class="lvc-hero-copy">
          <h3>${esc(meta.heroTitle)}</h3>
          <p>${esc(meta.heroSub)}</p>
          <span class="lvc-hero-today">Hôm nay: ${first.icon} ${esc(first.label)}</span>
        </div>
        <button type="button" class="lvc-hero-cta" data-live-call-action="open">
          ${esc(meta.ctaLabel)} ›
        </button>
      </div>
    </div>
  `;
}

export function createLiveVoiceCallController({
  lang = 'en',
  speechEngine,
  getApiKey = () => '',
  askAi = null,
  offlineFallback = null,
  onTurnComplete = null,
  onCallFinish = null,
  onToast = null,
}) {
  const meta = COACH_META[lang] || COACH_META.en;
  const overlayId = `live-voice-call-overlay-${lang}`;

  const state = {
    open: false,
    phase: 'idle', // idle | speaking | listening | thinking | ready | summary
    topics: [],
    topicIdx: 0,
    topicTurns: 0,
    totalTurns: 0,
    seconds: 0,
    visitedIds: new Set(),
    autoLoop: true,
    turnsPerTopic: 3, // cycles 3 -> 5 -> 0 (free)
    blindMode: false,
    hintsOpen: false,
    kbdOpen: false,
    silentRetries: 0,
    caption: { text: '', phonetic: '', vi: '' },
    hints: [],
    lastUpgrade: null,
    collectedUpgrades: [],
    liveInterim: '',
    pivotBanner: '',
    history: [],
    sessionToken: 0,
  };

  let timerId = null;
  let retryTimerId = null;
  let listenTimerId = null;
  let wakeLock = null;
  let overlayEl = null;

  function primeAudio() {
    try { speechEngine?._primeSharedAudioForIOS?.(); } catch {}
    try { speechEngine?._primeSharedAudioForIOSZh?.(); } catch {}
    try { speechEngine?._primeSharedAudioForIOSRu?.(); } catch {}
  }

  function clearPendingTimers() {
    if (retryTimerId) {
      clearTimeout(retryTimerId);
      retryTimerId = null;
    }
    if (listenTimerId) {
      clearTimeout(listenTimerId);
      listenTimerId = null;
    }
  }

  function clearCallTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  async function acquireWakeLock() {
    try {
      if (typeof navigator !== 'undefined' && navigator.wakeLock?.request) {
        wakeLock = await navigator.wakeLock.request('screen');
      }
    } catch {}
  }

  function releaseWakeLock() {
    try {
      wakeLock?.release?.();
    } catch {}
    wakeLock = null;
  }

  function ensureOverlay() {
    if (typeof document === 'undefined') return null;
    let el = document.getElementById(overlayId);
    if (!el) {
      el = document.createElement('div');
      el.id = overlayId;
      el.className = 'lvc-overlay hidden';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', meta.heroTitle);
      document.body.appendChild(el);
    }
    overlayEl = el;
    return el;
  }

  function curTopic() {
    return state.topics[state.topicIdx] || state.topics[0] || null;
  }

  function pickNextTopicIndex() {
    if (!state.topics.length) return 0;
    for (let step = 1; step <= state.topics.length; step++) {
      const idx = (state.topicIdx + step) % state.topics.length;
      if (!state.visitedIds.has(state.topics[idx].id)) return idx;
    }
    return (state.topicIdx + 1) % state.topics.length;
  }

  function recordUpgrade(u) {
    if (!u || !u.text) return;
    const cleanText = String(u.text).trim();
    if (!cleanText) return;
    state.lastUpgrade = { text: cleanText, phonetic: u.phonetic || '', whyVi: u.whyVi || '' };
    if (!state.collectedUpgrades.some((x) => x.text === cleanText)) {
      state.collectedUpgrades.unshift(state.lastUpgrade);
      if (state.collectedUpgrades.length > 8) state.collectedUpgrades.pop();
    }
  }

  function safeStopAudioAndMic() {
    clearPendingTimers();
    try { speechEngine?.stopSpeaking?.(); } catch {}
    try { speechEngine?.stopListening?.({ abort: true }); } catch {}
  }

  function speakAndLoop(text, token) {
    if (!state.open || token !== state.sessionToken || !text) return;
    state.phase = 'speaking';
    render();

    const maybeAutoListen = () => {
      if (!state.open || token !== state.sessionToken || state.phase !== 'speaking') return;
      if (!state.autoLoop) {
        state.phase = 'ready';
        render();
        return;
      }
      listenTimerId = setTimeout(() => {
        listenTimerId = null;
        if (state.open && token === state.sessionToken && state.phase === 'speaking') {
          startListeningTurn();
        }
      }, 180);
    };

    try {
      const res = speechEngine.speak(text, {
        onEnd: maybeAutoListen,
        onError: () => {
          if (state.open && token === state.sessionToken && state.phase === 'speaking') {
            state.phase = 'ready';
            render();
          }
        },
      });
      if (res && typeof res.catch === 'function') {
        res.catch(() => {
          if (state.open && token === state.sessionToken && state.phase === 'speaking') {
            state.phase = 'ready';
            render();
          }
        });
      }
    } catch {
      state.phase = 'ready';
      render();
    }
  }

  function startListeningTurn() {
    if (!state.open || state.phase === 'summary') return;
    clearPendingTimers();
    primeAudio();
    const token = state.sessionToken;

    state.phase = 'listening';
    state.liveInterim = '';
    render();

    let started = false;
    try {
      started = Boolean(
        speechEngine.startListening({
          fastMode: true,
          silenceMs: 950,
          onInterim: (txt) => {
            if (!state.open || token !== state.sessionToken) return;
            state.liveInterim = txt || '';
            const el = overlayEl?.querySelector('#lvc-live-transcript');
            if (el) el.textContent = txt ? `"${txt}"` : meta.speakLabel;
          },
          onResult: (payload) => {
            if (!state.open || token !== state.sessionToken) return;
            const transcript = String(payload?.transcript || '').trim();
            if (transcript) {
              state.silentRetries = 0;
              handleUserReply(transcript);
            } else if (state.phase === 'listening') {
              handleSilentRetry(token);
            }
          },
          onError: () => {
            if (!state.open || token !== state.sessionToken || state.phase !== 'listening') return;
            handleSilentRetry(token);
          },
          onEnd: () => {
            if (!state.open || token !== state.sessionToken || state.phase !== 'listening') return;
            handleSilentRetry(token);
          },
        })
      );
    } catch {
      started = false;
    }

    if (!started && state.open && token === state.sessionToken) {
      state.phase = 'ready';
      render();
    }
  }

  function handleSilentRetry(token) {
    if (!state.open || token !== state.sessionToken || state.phase !== 'listening') return;
    if (state.autoLoop && state.silentRetries < 2) {
      state.silentRetries += 1;
      const stEl = overlayEl?.querySelector('#lvc-status-line');
      if (stEl) stEl.textContent = `👂 Mình vẫn đang lắng nghe... (${state.silentRetries}/2)`;
      retryTimerId = setTimeout(() => {
        retryTimerId = null;
        if (state.open && token === state.sessionToken && state.phase === 'listening') {
          startListeningTurn();
        }
      }, 450);
    } else {
      state.phase = 'ready';
      render();
    }
  }

  async function handleUserReply(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean || !state.open || state.phase === 'summary') return;

    clearPendingTimers();
    const token = state.sessionToken;
    const topic = curTopic();
    if (!topic) return;

    state.totalTurns += 1;
    state.topicTurns += 1;
    state.liveInterim = '';
    state.hintsOpen = false;
    state.history.push({ role: 'user', text: clean });

    const willRotate = state.turnsPerTopic > 0 && state.topicTurns >= state.turnsPerTopic;

    // 1. Auto-Relay Topic Rotation!
    if (willRotate) {
      state.phase = 'thinking';
      render();

      // Quick inline upgrade check on user's final sentence in this topic
      if (typeof offlineFallback === 'function') {
        try {
          const fb = offlineFallback({ userText: clean, topic, history: state.history, turnIdx: state.topicTurns });
          if (fb?.upgrade) recordUpgrade(fb.upgrade);
        } catch {}
      }

      state.visitedIds.add(topic.id);
      const nextIdx = pickNextTopicIndex();
      state.topicIdx = nextIdx;
      state.topicTurns = 0;
      const nextTopic = state.topics[nextIdx];
      const bridge = nextTopic.bridge || nextTopic.opener;

      state.history = [{ role: 'coach', text: bridge.text }];
      state.pivotBanner = `🔄 Chủ đề mới: ${nextTopic.icon} ${nextTopic.label}`;
      state.caption = { text: bridge.text, phonetic: bridge.phonetic || '', vi: bridge.vi || '' };
      state.hints = nextTopic.turns?.[0]?.hints || [];

      try { playPassFanfare(); } catch {}
      try {
        onTurnComplete?.({ xp: 25, lang, topicId: topic.id, rotated: true, blind: state.blindMode });
      } catch {}

      if (typeof onToast === 'function') {
        try { onToast(`🔄 Đổi chủ đề: ${nextTopic.icon} ${nextTopic.label}`, '+25 XP hoàn thành vòng nói!'); } catch {}
      }

      if (!state.open || token !== state.sessionToken) return;
      speakAndLoop(bridge.text, token);
      return;
    }

    // 2. Continue current topic with fast AI (or 0ms fallback)
    state.phase = 'thinking';
    render();

    let reply = null;
    const apiKey = String(getApiKey?.() || '').trim();
    if (apiKey && typeof askAi === 'function') {
      try {
        reply = await askAi({
          apiKey,
          userText: clean,
          topic,
          history: state.history.slice(-6),
          turnIdx: state.topicTurns,
        });
      } catch {
        reply = null;
      }
    }

    if (!state.open || token !== state.sessionToken) return;

    if (!reply?.text) {
      const turnSeed = topic.turns?.[(state.topicTurns - 1) % topic.turns.length] || topic.opener;
      let fb = null;
      if (typeof offlineFallback === 'function') {
        try {
          fb = offlineFallback({ userText: clean, topic, history: state.history, turnIdx: state.topicTurns, turnSeed });
        } catch {}
      }
      reply = {
        text: fb?.text || turnSeed.text,
        phonetic: fb?.phonetic || turnSeed.phonetic || '',
        vi: fb?.vi || turnSeed.vi || '',
        hints: fb?.hints?.length ? fb.hints : turnSeed.hints || [],
        upgrade: fb?.upgrade || null,
      };
    }

    if (reply.upgrade) recordUpgrade(reply.upgrade);
    state.pivotBanner = '';
    state.caption = { text: reply.text, phonetic: reply.phonetic || '', vi: reply.vi || '' };
    state.hints = Array.isArray(reply.hints) ? reply.hints.slice(0, 2) : [];
    state.history.push({ role: 'coach', text: reply.text });

    try {
      onTurnComplete?.({ xp: 20, lang, topicId: topic.id, rotated: false, blind: state.blindMode });
    } catch {}

    speakAndLoop(reply.text, token);
  }

  function switchTopic(nextIdx, useBridge = true) {
    if (!state.topics.length) return;
    const idx = ((nextIdx % state.topics.length) + state.topics.length) % state.topics.length;
    const prev = curTopic();
    if (prev && state.topicTurns > 0) state.visitedIds.add(prev.id);

    state.sessionToken += 1;
    safeStopAudioAndMic();

    state.topicIdx = idx;
    state.topicTurns = 0;
    state.silentRetries = 0;
    state.hintsOpen = false;
    state.liveInterim = '';
    const next = state.topics[idx];
    const entry = useBridge && next.bridge ? next.bridge : next.opener;
    state.caption = { text: entry.text, phonetic: entry.phonetic || '', vi: entry.vi || '' };
    state.hints = next.turns?.[0]?.hints || [];
    state.pivotBanner = useBridge ? `🔄 Đổi chủ đề: ${next.icon} ${next.label}` : '';
    state.history = [{ role: 'coach', text: entry.text }];
    try { playUnlockClick(); } catch {}
    speakAndLoop(entry.text, state.sessionToken);
  }

  function open(topicId = null) {
    primeAudio();
    const el = ensureOverlay();
    if (!el) return;

    state.sessionToken += 1;
    safeStopAudioAndMic();

    state.topics = getDailyCallTopics(lang);
    let startIdx = 0;
    if (topicId) {
      const found = state.topics.findIndex((t) => t.id === topicId);
      if (found >= 0) startIdx = found;
    }

    state.open = true;
    state.topicIdx = startIdx;
    state.topicTurns = 0;
    state.totalTurns = 0;
    state.seconds = 0;
    state.visitedIds = new Set();
    state.silentRetries = 0;
    state.hintsOpen = false;
    state.kbdOpen = false;
    state.lastUpgrade = null;
    state.collectedUpgrades = [];
    state.liveInterim = '';
    state.pivotBanner = '';

    const topic = curTopic();
    state.caption = { text: topic.opener.text, phonetic: topic.opener.phonetic || '', vi: topic.opener.vi || '' };
    state.hints = topic.turns?.[0]?.hints || [];
    state.history = [{ role: 'coach', text: topic.opener.text }];

    clearCallTimer();
    timerId = setInterval(() => {
      if (!state.open || state.phase === 'summary') return;
      state.seconds += 1;
      const tEl = overlayEl?.querySelector('#lvc-timer');
      if (tEl) tEl.textContent = `● ${fmtDur(state.seconds)}`;
    }, 1000);

    acquireWakeLock();
    el.classList.remove('hidden');
    try { playUnlockClick(); } catch {}
    speakAndLoop(topic.opener.text, state.sessionToken);
  }

  function endCall(showSummary = true) {
    state.sessionToken += 1;
    safeStopAudioAndMic();
    clearCallTimer();
    releaseWakeLock();

    if (showSummary && state.totalTurns > 0 && state.phase !== 'summary') {
      const prev = curTopic();
      if (prev && state.topicTurns > 0) state.visitedIds.add(prev.id);
      state.phase = 'summary';
      render();
      return;
    }

    state.open = false;
    state.phase = 'idle';
    if (overlayEl) overlayEl.classList.add('hidden');
    try { onCallFinish?.(); } catch {}
  }

  function render() {
    if (!overlayEl || !state.open) return;

    if (state.phase === 'summary') {
      const visitedTopics = state.topics.filter((t) => state.visitedIds.has(t.id));
      const xpEarned = state.totalTurns * 20 + Math.max(0, visitedTopics.length - 1) * 5;
      overlayEl.innerHTML = `
        <div class="lvc-shell">
          <div class="lvc-topbar">
            <span class="lvc-timer-pill done">✓ Tổng kết cuộc gọi</span>
            <span class="lvc-timer-pill">⏱ ${fmtDur(state.seconds)}</span>
          </div>
          <div class="lvc-summary-card">
            <div class="lvc-orb-ring small">
              <img src="${meta.avatarSummary}" alt="${esc(meta.name)}" />
            </div>
            <h2>${esc(meta.endTitle)}</h2>
            <p class="lvc-summary-sub">
              Nói liên tục <strong>${fmtDur(state.seconds)}</strong> · <strong>${state.totalTurns} lượt phản xạ</strong> · <strong>${visitedTopics.length || 1} chủ đề</strong> · <span class="lvc-xp-tag">+${xpEarned} XP</span>
            </p>
            ${
              visitedTopics.length
                ? `<div class="lvc-summary-topics">${visitedTopics
                    .map((t) => `<span class="lvc-topic-badge">${t.icon} ${esc(t.label)}</span>`)
                    .join('')}</div>`
                : ''
            }
            ${
              state.collectedUpgrades.length
                ? `
                  <div class="lvc-summary-upgrades">
                    <strong>✨ Cụm câu vàng nên nhớ (${state.collectedUpgrades.length}):</strong>
                    ${state.collectedUpgrades
                      .map(
                        (u) => `
                      <div class="lvc-upgrade-item">
                        <div style="flex:1; min-width:0;">
                          <div class="lvc-upgrade-text">"${esc(u.text)}"</div>
                          ${u.whyVi ? `<div class="lvc-upgrade-why">${esc(u.whyVi)}</div>` : ''}
                        </div>
                        <button type="button" class="lvc-mini-play" data-lvc-say="${esc(u.text)}" title="Nghe lại">🔊</button>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                `
                : ''
            }
            <div class="lvc-summary-actions">
              <button type="button" class="lvc-hero-cta" id="lvc-call-again-btn">📞 Gọi tiếp chủ đề mới</button>
              <button type="button" class="lvc-pill-btn" id="lvc-close-summary-btn" style="padding:10px 18px;">Đóng</button>
            </div>
          </div>
          <div></div>
        </div>
      `;
      bindSummaryEvents();
      return;
    }

    const topic = curTopic() || { icon: '🎙', label: 'Hội thoại', id: 'default' };
    const isSpeaking = state.phase === 'speaking';
    const isListening = state.phase === 'listening';
    const isThinking = state.phase === 'thinking';
    const avatarSrc = isSpeaking ? meta.avatarSpeaking : meta.avatarListening;
    const statusText = isSpeaking
      ? `🔊 ${meta.name} đang nói · Chạm vòng tròn để ngắt lời`
      : isListening
        ? `🎙 Đang nghe... Cứ nói tự nhiên, ngưng 1s tự gửi`
        : isThinking
          ? `⚡ Đang phản xạ cực nhanh...`
          : `✨ Chạm vòng tròn hoặc Micro để nói tiếp`;
    const turnBadge =
      state.turnsPerTopic > 0
        ? `Lượt ${Math.min(state.topicTurns + 1, state.turnsPerTopic)}/${state.turnsPerTopic}`
        : `Tự do · #${state.totalTurns + 1}`;
    const cycleLbl = state.turnsPerTopic === 3 ? '🔄 3 lượt' : state.turnsPerTopic === 5 ? '🔄 5 lượt' : '🔄 Tự do';

    overlayEl.innerHTML = `
      <div class="lvc-shell">
        <div class="lvc-top-group">
          <div class="lvc-topbar">
            <span class="lvc-timer-pill" id="lvc-timer">● ${fmtDur(state.seconds)}</span>
            <div class="lvc-top-pills">
              <button type="button" class="lvc-pill-btn active" id="lvc-cycle-btn" title="Số lượt trước khi tự đổi chủ đề">${cycleLbl}</button>
              <button type="button" class="lvc-pill-btn ${state.autoLoop ? 'active-green' : ''}" id="lvc-loop-btn" title="Tự mở Mic sau khi AI nói xong">
                ${state.autoLoop ? '🔁 Liên tục' : '⏸ Thủ công'}
              </button>
              <button type="button" class="lvc-pill-btn ${state.blindMode ? 'active' : ''}" id="lvc-blind-btn" title="Ẩn chữ luyện nghe">
                ${state.blindMode ? '🎧 Ẩn chữ' : '👀 Hiện chữ'}
              </button>
              <button type="button" class="lvc-pill-btn" id="lvc-close-btn" aria-label="Đóng">✕</button>
            </div>
          </div>

          <div class="lvc-topic-strip" id="lvc-topic-strip">
            ${state.topics
              .map((t, i) => {
                const isCur = i === state.topicIdx;
                const isDone = state.visitedIds.has(t.id);
                return `<button type="button" class="lvc-topic-pill ${isCur ? 'active' : ''} ${isDone ? 'done' : ''}" data-lvc-topic-idx="${i}">${isDone ? '✓ ' : ''}${t.icon} ${esc(t.label)}</button>`;
              })
              .join('')}
          </div>
        </div>

        <div class="lvc-stage">
          ${state.pivotBanner ? `<div class="lvc-pivot-banner">${esc(state.pivotBanner)}</div>` : ''}

          <div class="lvc-meta-row">
            <span class="lvc-coach-name">${esc(meta.name)} · ${esc(turnBadge)}</span>
            <button type="button" class="lvc-next-topic-btn" id="lvc-skip-topic-btn">⏭ Đổi chủ đề</button>
          </div>

          <button type="button" class="lvc-orb-btn" id="lvc-orb-btn" aria-label="Chạm để nói hoặc ngắt lời">
            <div class="lvc-orb-ring ${state.phase}">
              <img src="${avatarSrc}" alt="${esc(meta.name)}" />
            </div>
          </button>

          <div class="lvc-status-line ${state.phase}" id="lvc-status-line">${esc(statusText)}</div>

          <div class="lvc-caption-card">
            ${
              state.blindMode
                ? `<div class="lvc-blind-hint">🎧 Đang ẩn chữ luyện tai thật — bấm ▶ nghe lại hoặc 👀 để xem phụ đề</div>`
                : `
                  <div class="lvc-caption-text">"${esc(state.caption.text)}"</div>
                  ${state.caption.phonetic ? `<div class="lvc-caption-phonetic">${esc(state.caption.phonetic)}</div>` : ''}
                  ${state.caption.vi ? `<div class="lvc-caption-vi">${esc(state.caption.vi)}</div>` : ''}
                `
            }
          </div>

          ${
            isListening
              ? `<div class="lvc-live-transcript" id="lvc-live-transcript">${state.liveInterim ? `"${esc(state.liveInterim)}"` : esc(meta.speakLabel)}</div>`
              : ''
          }

          ${
            state.lastUpgrade?.text && !isListening
              ? `
                <div class="lvc-upgrade-chip">
                  <div style="flex:1; min-width:0;">
                    <strong>✨ Nói tự nhiên hơn:</strong> "${esc(state.lastUpgrade.text)}"
                  </div>
                  <button type="button" class="lvc-mini-play" data-lvc-say="${esc(state.lastUpgrade.text)}" title="Nghe câu mẫu">🔊</button>
                </div>
              `
              : ''
          }

          ${
            state.hintsOpen && state.hints.length
              ? `
                <div class="lvc-hints-box">
                  ${state.hints
                    .map(
                      (h) => `
                    <div class="lvc-hint-row">
                      <div style="flex:1; min-width:0;">
                        <div class="lvc-hint-text">"${esc(h.text)}"</div>
                        ${h.vi ? `<div class="lvc-hint-vi">${esc(h.vi)}</div>` : ''}
                      </div>
                      <button type="button" class="lvc-mini-play" data-lvc-say="${esc(h.text)}" title="Nghe mẫu">🔊</button>
                      <button type="button" class="lvc-hint-send" data-lvc-send="${esc(h.text)}">Gửi</button>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              `
              : ''
          }
        </div>

        <div class="lvc-dock-wrap">
          <div class="lvc-dock">
            <button type="button" class="lvc-side-btn ${state.hintsOpen ? 'active' : ''}" id="lvc-hint-btn" title="Gợi ý trả lời">${BULB_SVG}</button>
            <button type="button" class="lvc-side-btn" id="lvc-replay-btn" title="Nghe lại">${PLAY_SVG}</button>
            <button type="button" class="lvc-mic-btn ${isListening ? 'listening' : ''}" id="lvc-mic-btn" aria-label="${isListening ? 'Dừng gửi' : 'Bắt đầu nói'}">
              ${isListening ? STOP_SVG : MIC_SVG}
            </button>
            <button type="button" class="lvc-side-btn ${state.kbdOpen ? 'active' : ''}" id="lvc-kbd-btn" title="Gõ nhanh">${KBD_SVG}</button>
            <button type="button" class="lvc-hangup-btn" id="lvc-hangup-btn" title="Kết thúc cuộc gọi">📵</button>
          </div>

          <div class="lvc-kbd-drawer ${state.kbdOpen ? '' : 'hidden'}" id="lvc-kbd-drawer">
            <input type="text" id="lvc-text-input" class="text-input" placeholder="${esc(meta.inputPlaceholder)}" />
            <button type="button" class="lvc-hint-send" id="lvc-text-send" style="padding:10px 14px;">Gửi →</button>
          </div>
        </div>
      </div>
    `;

    bindActiveEvents();
  }

  function handlePrimaryTap() {
    primeAudio();
    if (state.phase === 'listening') {
      try { speechEngine.stopListening(); } catch {}
    } else if (state.phase === 'speaking') {
      state.sessionToken += 1;
      clearPendingTimers();
      try { speechEngine.stopSpeaking(); } catch {}
      startListeningTurn();
    } else if (state.phase === 'ready' || state.phase === 'idle') {
      state.silentRetries = 0;
      startListeningTurn();
    }
  }

  function bindSummaryEvents() {
    overlayEl?.querySelector('#lvc-call-again-btn')?.addEventListener('click', () => {
      const nextIdx = pickNextTopicIndex();
      open(state.topics[nextIdx]?.id || null);
    });
    overlayEl?.querySelector('#lvc-close-summary-btn')?.addEventListener('click', () => endCall(false));
    overlayEl?.querySelectorAll('[data-lvc-say]').forEach((btn) => {
      btn.addEventListener('click', () => {
        primeAudio();
        speechEngine.speak(btn.dataset.lvcSay);
      });
    });
  }

  function bindActiveEvents() {
    overlayEl?.querySelector('#lvc-close-btn')?.addEventListener('click', () => endCall(false));
    overlayEl?.querySelector('#lvc-hangup-btn')?.addEventListener('click', () => endCall(true));
    overlayEl?.querySelector('#lvc-orb-btn')?.addEventListener('click', handlePrimaryTap);
    overlayEl?.querySelector('#lvc-mic-btn')?.addEventListener('click', handlePrimaryTap);

    overlayEl?.querySelector('#lvc-cycle-btn')?.addEventListener('click', () => {
      state.turnsPerTopic = state.turnsPerTopic === 3 ? 5 : state.turnsPerTopic === 5 ? 0 : 3;
      render();
    });
    overlayEl?.querySelector('#lvc-loop-btn')?.addEventListener('click', () => {
      state.autoLoop = !state.autoLoop;
      render();
    });
    overlayEl?.querySelector('#lvc-blind-btn')?.addEventListener('click', () => {
      state.blindMode = !state.blindMode;
      render();
    });
    overlayEl?.querySelector('#lvc-skip-topic-btn')?.addEventListener('click', () => {
      switchTopic(pickNextTopicIndex(), true);
    });
    overlayEl?.querySelector('#lvc-replay-btn')?.addEventListener('click', () => {
      primeAudio();
      if (state.caption.text) speakAndLoop(state.caption.text, state.sessionToken);
    });
    overlayEl?.querySelector('#lvc-hint-btn')?.addEventListener('click', () => {
      state.hintsOpen = !state.hintsOpen;
      render();
    });
    overlayEl?.querySelector('#lvc-kbd-btn')?.addEventListener('click', () => {
      state.kbdOpen = !state.kbdOpen;
      render();
      if (state.kbdOpen) setTimeout(() => overlayEl?.querySelector('#lvc-text-input')?.focus(), 40);
    });

    const submitKbd = () => {
      const inp = overlayEl?.querySelector('#lvc-text-input');
      const val = inp?.value?.trim();
      if (!val) return;
      primeAudio();
      state.kbdOpen = false;
      state.sessionToken += 1;
      safeStopAudioAndMic();
      handleUserReply(val);
    };
    overlayEl?.querySelector('#lvc-text-send')?.addEventListener('click', submitKbd);
    overlayEl?.querySelector('#lvc-text-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitKbd();
      }
    });

    overlayEl?.querySelectorAll('[data-lvc-topic-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.lvcTopicIdx);
        if (!Number.isNaN(idx)) switchTopic(idx, true);
      });
    });
    overlayEl?.querySelectorAll('[data-lvc-say]').forEach((btn) => {
      btn.addEventListener('click', () => {
        primeAudio();
        try { speechEngine.stopSpeaking(); } catch {}
        speechEngine.speak(btn.dataset.lvcSay);
      });
    });
    overlayEl?.querySelectorAll('[data-lvc-send]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const txt = btn.dataset.lvcSend;
        if (!txt) return;
        primeAudio();
        state.sessionToken += 1;
        safeStopAudioAndMic();
        handleUserReply(txt);
      });
    });

    // Keep active topic pill scrolled into view
    const activePill = overlayEl?.querySelector('.lvc-topic-pill.active');
    if (activePill?.scrollIntoView) {
      try { activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch {}
    }
  }

  return {
    open,
    close: () => endCall(false),
    handleAction(action, topicId = null) {
      if (action === 'open') open(topicId);
      else if (action === 'next-topic') switchTopic(pickNextTopicIndex(), true);
      else if (action === 'close') endCall(false);
    },
    isOpen: () => state.open,
  };
}
