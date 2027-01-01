// Live AI Voice Call 3.0 (v58) — Inspired by IMG_5297.png (ELSA AI Chat)
// Continuous Hands-Free Speaking/Listening + 4-Level Progressive Cloze Guessing + Per-Bubble 文A Translate
// + Smart Tiered Reply Suggestions + Auto-Relay Topic Rotation across EN (Emma), ZH (Linh), and RU (Katya).
// Safe to import in Node.js (DOM & browser APIs are guarded).
import { getDailyCallTopics } from '../data/live-call-topics.js';
import {
  CONVERSATIONAL_FILLERS,
  CURVEBALL_PROMPTS,
  evaluateFluencyReply,
} from '../data/natural-fluency-pack.js';
import { saveToReflexVault } from './reflex-brain.js';
import { recordSrsAttempt } from './pro-studio-ui.js';
import { dispatchFlowAction, recordLearningActivity } from './ai-learning-coach.js';
import { playPassFanfare, playUnlockClick } from './sfx.js';

export const CLOZE_LEVELS = [
  { id: 0, short: '👁 Đủ', desc: 'Hiện 100% chữ' },
  { id: 1, short: '🟢 Che ít', desc: 'Che 2–3 từ khóa để đoán' },
  { id: 2, short: '🟡 Che vừa', desc: 'Che ~55% câu luyện nghe' },
  { id: 3, short: '🔴 Nghe mù', desc: 'Ẩn toàn bộ như gọi thật' },
];

const EN_STOP_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'for', 'with', 'and', 'or', 'but',
  'is', 'am', 'are', 'was', 'were', 'be', 'do', 'does', 'did', 'can', 'could', 'would',
  'should', 'will', 'i', 'you', 'we', 'they', 'he', 'she', 'it', 'my', 'your', 'our',
  'this', 'that', 'these', 'those', 'hey', 'hi', 'well', 'just', 'so', 'if', 'about',
  'as', 'by', 'up', 'out', 'how', 'what', 'when', 'where', 'who', 'why', 'not', 'no',
]);

const COACH_META = {
  en: {
    name: 'Coach Emma',
    heroTitle: 'Gọi trực tiếp với Cô Emma',
    heroSub: 'Che chữ đoán từ theo cấp độ · Dịch 文A từng câu · Tự đổi chủ đề liên tục',
    avatarSummary: './assets/coach-emma.jpg',
    inputPlaceholder: 'Gõ nhanh câu trả lời tiếng Anh...',
    speakLabel: 'Đang lắng nghe tiếng Anh...',
    endTitle: 'Tuyệt vời anh Đức!',
    ctaLabel: '📞 Gọi AI ngay',
  },
  zh: {
    name: 'Cô Linh',
    heroTitle: 'Gọi trực tiếp với Cô Linh',
    heroSub: 'Che chữ đoán từ theo cấp độ · Dịch 文A từng câu · Tự đổi chủ đề liên tục',
    avatarSummary: './assets/coach-lin.jpg',
    inputPlaceholder: 'Gõ nhanh câu tiếng Trung...',
    speakLabel: 'Đang lắng nghe tiếng Trung...',
    endTitle: 'Tuyệt vời chị Vi!',
    ctaLabel: '📞 Gọi AI ngay',
  },
  ru: {
    name: 'Cô Katya',
    heroTitle: 'Gọi trực tiếp với Cô Katya',
    heroSub: 'Che chữ đoán từ theo cấp độ · Dịch 文A từng câu · Tự đổi chủ đề liên tục',
    avatarSummary: './assets/coach-emma.jpg',
    inputPlaceholder: 'Gõ nhanh câu tiếng Nga...',
    speakLabel: 'Đang lắng nghe tiếng Nga...',
    endTitle: 'Отлично! Xuất sắc!',
    ctaLabel: '📞 Gọi AI ngay',
  },
};

const MIC_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`;
const STOP_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="3"/></svg>`;
const PLAY_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
const BULB_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`;
const KBD_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M8 13h.01M12 13h.01M16 13h.01M7 17h10"/></svg>`;
const COLLAPSE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
const EXPAND_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;

function renderAiSphereSvg(lang = 'en', phase = 'idle') {
  const gradId = `lvc-sphere-grad-${lang}`;
  const shineId = `lvc-sphere-shine-${lang}`;
  const isListening = phase === 'listening';
  const isSpeaking = phase === 'speaking';
  const isThinking = phase === 'thinking';

  const mouthPath = isSpeaking
    ? 'M 46 66 Q 60 80 74 66 Q 60 72 46 66 Z'
    : isListening
      ? 'M 48 67 Q 60 73 72 67'
      : isThinking
        ? 'M 52 68 Q 60 66 68 68'
        : 'M 45 64 Q 60 79 75 64';
  const mouthFill = isSpeaking ? '#1E1B4B' : isListening || isThinking ? 'none' : '#1E1B4B';
  const leftEyeY = isThinking ? 47 : 49;
  const rightEyeY = isThinking ? 47 : 49;

  return `
    <svg class="lvc-ai-sphere-svg" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
      <defs>
        <radialGradient id="${gradId}" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#A5F3FC" />
          <stop offset="40%" stop-color="#60A5FA" />
          <stop offset="76%" stop-color="#7C3AED" />
          <stop offset="100%" stop-color="#312E81" />
        </radialGradient>
        <radialGradient id="${shineId}" cx="28%" cy="22%" r="40%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.62)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </radialGradient>
        <clipPath id="lvc-clip-${lang}">
          <circle cx="60" cy="60" r="54" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="54" fill="url(#${gradId})" />
      <g clip-path="url(#lvc-clip-${lang})" opacity="0.58">
        <path d="M-4 32 L26 32 L38 44" stroke="#67E8F9" stroke-width="5" stroke-linecap="round" fill="none" />
        <path d="M124 38 L92 38 L78 52" stroke="#5EEAD4" stroke-width="4.5" stroke-linecap="round" fill="none" />
        <path d="M82 92 L98 76 L118 76" stroke="#67E8F9" stroke-width="4" stroke-linecap="round" fill="none" />
        <polygon points="10,118 46,72 86,118" fill="#5B21B6" opacity="0.55" />
        <polygon points="48,118 82,66 116,118" fill="#22D3EE" opacity="0.32" />
        <circle cx="18" cy="24" r="14" fill="#A7F3D0" opacity="0.45" />
        <circle cx="102" cy="26" r="10" fill="#67E8F9" opacity="0.42" />
      </g>
      <circle cx="60" cy="60" r="54" fill="url(#${shineId})" />
      <circle cx="60" cy="60" r="53.5" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" />
      <!-- Friendly AI Face -->
      <ellipse cx="42" cy="${leftEyeY}" rx="6.2" ry="${isListening ? 7.2 : 6.4}" fill="#1E1B4B" />
      <circle cx="44" cy="${leftEyeY - 2}" r="2.2" fill="#FFFFFF" />
      <ellipse cx="78" cy="${rightEyeY}" rx="6.2" ry="${isListening ? 7.2 : 6.4}" fill="#1E1B4B" />
      <circle cx="80" cy="${rightEyeY - 2}" r="2.2" fill="#FFFFFF" />
      <path d="${mouthPath}" fill="${mouthFill}" stroke="#1E1B4B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      ${isSpeaking ? '<path d="M52 72 Q60 76 68 72" fill="#FB7185" />' : ''}
    </svg>
  `;
}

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

function loadSavedClozeLevel(lang) {
  try {
    const raw = localStorage.getItem(`uspeak_lvc_cloze_${lang}`);
    if (raw !== null) {
      const n = Number(raw);
      if (n >= 0 && n <= 3) return n;
    }
  } catch {}
  return 1; // Default: 🟢 Che ít so user experiences cloze guessing right away!
}

function saveClozeLevel(lang, level) {
  try {
    localStorage.setItem(`uspeak_lvc_cloze_${lang}`, String(level));
  } catch {}
}

/**
 * Progressive Cloze Masker (EN / ZH / RU) — Node-safe, zero DOM dependencies.
 * level 0: full text
 * level 1: mask 2–3 key content words/chunks (~25%) with tap-to-reveal blanks + 1st letter hint (EN/RU)
 * level 2: mask ~55% of words/chunks (keeping first word as rhythm anchor for EN/RU)
 * level 3: full blind shield with tap-to-reveal-all button
 */
export function maskTextForLevel(text, lang = 'en', level = 0, msgId = 'm1', revealedSet = new Set()) {
  const raw = String(text || '').trim();
  if (!raw) return '';
  if (level <= 0 || revealedSet.has(`${msgId}:ALL`)) {
    return esc(raw);
  }
  if (level >= 3) {
    return `<button type="button" class="lvc-blind-pill" data-lvc-reveal-all="${esc(msgId)}">🎧 Đang ẩn câu (Nghe mù) · Chạm để lộ chữ</button>`;
  }

  // Chinese: chunk contiguous Hanzi runs into 2-char units, preserving punctuation
  if (lang === 'zh') {
    const pieces = [];
    const re = /([\u4e00-\u9fff]+|[^\u4e00-\u9fff]+)/gu;
    let m;
    while ((m = re.exec(raw)) !== null) {
      const seg = m[0];
      if (/^[\u4e00-\u9fff]+$/u.test(seg)) {
        for (let i = 0; i < seg.length; i += 2) {
          pieces.push({ text: seg.slice(i, i + 2), isWord: true });
        }
      } else {
        pieces.push({ text: seg, isWord: false });
      }
    }

    const wordIndices = [];
    pieces.forEach((p, idx) => {
      if (p.isWord) wordIndices.push(idx);
    });

    const maskSet = new Set();
    if (wordIndices.length > 0) {
      if (level === 1) {
        const target = Math.min(3, Math.max(1, Math.round(wordIndices.length * 0.25)));
        const candidates = wordIndices.slice(1).filter((idx) => pieces[idx].text.length >= 2);
        const fallback = wordIndices.slice(1);
        const pool = candidates.length ? candidates : fallback.length ? fallback : wordIndices;
        let lastPicked = -99;
        for (const idx of pool) {
          if (maskSet.size >= target) break;
          if (idx - lastPicked >= 2 || pool.length <= target) {
            maskSet.add(idx);
            lastPicked = idx;
          }
        }
        if (maskSet.size === 0) maskSet.add(pool[0]);
      } else {
        const target = Math.max(2, Math.round(wordIndices.length * 0.55));
        wordIndices.forEach((idx, pos) => {
          if (maskSet.size >= target) return;
          if (pos === 0) return; // keep opening rhythm anchor
          if (pos % 2 === 1) maskSet.add(idx);
        });
        wordIndices.forEach((idx, pos) => {
          if (maskSet.size >= target) return;
          if (pos > 0 && pos % 2 === 0) maskSet.add(idx);
        });
      }
    }

    let slotCounter = 0;
    return pieces
      .map((p, idx) => {
        if (!maskSet.has(idx)) return esc(p.text);
        const slotKey = `${msgId}:${slotCounter++}`;
        if (revealedSet.has(slotKey)) {
          return `<span class="lvc-cloze-revealed">${esc(p.text)}</span>`;
        }
        const boxes = '□'.repeat(Math.max(1, p.text.length));
        return `<button type="button" class="lvc-cloze-blank" data-lvc-reveal="${esc(slotKey)}" title="Chạm để đoán/lộ từ">${boxes}</button>`;
      })
      .join('');
  }

  // English & Russian (space-delimited words, Unicode-safe)
  const tokens = raw.split(/(\s+)/);
  const words = [];
  tokens.forEach((tok, idx) => {
    if (/^\s+$/.test(tok)) return;
    const cleaned = tok.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '');
    if (cleaned.length >= 2) {
      words.push({
        idx,
        tok,
        clean: cleaned,
        len: cleaned.length,
        isStop: lang === 'en' ? EN_STOP_WORDS.has(cleaned.toLowerCase()) : cleaned.length <= 2,
      });
    }
  });

  const maskSet = new Set();
  if (words.length > 0) {
    if (level === 1) {
      const target = Math.min(3, Math.max(1, Math.round(words.length * 0.25)));
      const content = words
        .filter((w, pos) => pos > 0 && !w.isStop && w.len >= 3)
        .sort((a, b) => b.len - a.len);
      const pool = content.length ? content : words.slice(1).length ? words.slice(1) : words;
      const pickedPositions = [];
      for (const w of pool) {
        if (maskSet.size >= target) break;
        const pos = words.indexOf(w);
        if (pickedPositions.every((p) => Math.abs(p - pos) >= 2) || pool.length <= target) {
          maskSet.add(w.idx);
          pickedPositions.push(pos);
        }
      }
      if (maskSet.size === 0) maskSet.add(pool[0].idx);
    } else {
      const target = Math.max(2, Math.round(words.length * 0.55));
      words.forEach((w, pos) => {
        if (maskSet.size >= target) return;
        if (pos === 0) return; // keep opening rhythm anchor
        if (!w.isStop && pos % 2 === 1) maskSet.add(w.idx);
      });
      words.forEach((w, pos) => {
        if (maskSet.size >= target) return;
        if (pos > 0 && pos % 2 === 0 && !maskSet.has(w.idx)) maskSet.add(w.idx);
      });
      words.forEach((w, pos) => {
        if (maskSet.size >= target) return;
        if (pos > 0 && !maskSet.has(w.idx)) maskSet.add(w.idx);
      });
    }
  }

  let slotCounter = 0;
  return tokens
    .map((tok, idx) => {
      if (!maskSet.has(idx)) return esc(tok);
      const slotKey = `${msgId}:${slotCounter++}`;
      const match = tok.match(/^([^\p{L}\p{N}']*)([\p{L}\p{N}'-]+)([^\p{L}\p{N}']*)$/u);
      if (!match) {
        if (revealedSet.has(slotKey)) return `<span class="lvc-cloze-revealed">${esc(tok)}</span>`;
        return `<button type="button" class="lvc-cloze-blank" data-lvc-reveal="${esc(slotKey)}" title="Chạm để lộ từ">____</button>`;
      }
      const [, lead, word, trail] = match;
      if (revealedSet.has(slotKey)) {
        return `${esc(lead)}<span class="lvc-cloze-revealed">${esc(word)}</span>${esc(trail)}`;
      }
      const firstChar = Array.from(word)[0] || '';
      const hintLabel = level === 1 && word.length >= 4 ? `${esc(firstChar)}___` : '____';
      return `${esc(lead)}<button type="button" class="lvc-cloze-blank" data-lvc-reveal="${esc(slotKey)}" title="Chạm để lộ từ">${hintLabel}</button>${esc(trail)}`;
    })
    .join('');
}

export function renderLiveCallHeroCardHtml(lang = 'en', preferredTopicId = null) {
  const meta = COACH_META[lang] || COACH_META.en;
  const topics = getDailyCallTopics(lang);
  const first =
    (preferredTopicId && topics.find((t) => t.id === preferredTopicId)) ||
    topics[0] || { icon: '🎙', label: 'Hội thoại thực tế', id: '' };
  const topicAttr = preferredTopicId && first.id === preferredTopicId ? ` data-live-call-topic="${esc(first.id)}"` : '';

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
          <span class="lvc-hero-today">Hôm nay: ${first.icon} ${esc(first.label)} · Gợi ý trả lời 2 bậc</span>
        </div>
        <button type="button" class="lvc-hero-cta" data-live-call-action="open"${topicAttr}>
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
    clozeLevel: loadSavedClozeLevel(lang),
    globalShowVi: false,
    stageCollapsed: false,
    hintsOpen: true, // Show 2 tiered reply hints right away on open (collapsible!)
    hintsTab: 'hints', // 'hints' | 'are'
    challengeMode: false, // 🔥 Hỏi xoáy 3s (1.15x + curveballs)
    challengeHits: 0,
    curveballIdx: 0,
    reactionSec: 0,
    savedTexts: new Set(),
    summarySavedCount: 0,
    kbdOpen: false,
    silentRetries: 0,
    messages: [], // [{ id, kind: 'ai' | 'user' | 'pivot', text, phonetic, vi, showVi, upgrade, fluency, isCurveball }]
    revealedTokens: new Set(),
    hints: [],
    lastUpgrade: null,
    collectedUpgrades: [],
    liveInterim: '',
    history: [],
    sessionToken: 0,
    msgSeq: 0,
  };

  let timerId = null;
  let retryTimerId = null;
  let listenTimerId = null;
  let reactionTimerId = null;
  let wakeLock = null;
  let overlayEl = null;

  function nextMsgId() {
    state.msgSeq += 1;
    return `m${state.msgSeq}`;
  }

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
    if (reactionTimerId) {
      clearInterval(reactionTimerId);
      reactionTimerId = null;
    }
    state.reactionSec = 0;
  }

  function clearCallTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function savePhraseToClosedLoop(item, topicLabel = '') {
    const cleanText = String(item?.text || '').trim();
    if (!cleanText) return false;
    const id = `lvc-${lang}-${cleanText.slice(0, 24).replace(/\W+/g, '').toLowerCase() || Date.now().toString(36)}`;
    try {
      saveToReflexVault(lang, {
        id,
        text: cleanText,
        phonetic: item.phonetic || '',
        vi: item.vi || item.whyVi || (topicLabel ? `Từ cuộc gọi: ${topicLabel}` : 'Câu vàng từ Gọi AI'),
        viInput: item.whyVi || item.vi || '',
        tier: 'vip',
        tierLabel: '📞 Câu vàng từ Gọi AI',
        vietTip: item.whyVi || 'Lưu tự động từ cuộc gọi Live AI để tắm nghe & ôn lại.',
      });
      recordSrsAttempt(
        lang,
        {
          id,
          text: cleanText,
          ipa: lang === 'en' ? item.phonetic || '' : '',
          pinyin: lang === 'zh' ? item.phonetic || '' : '',
          phonetic: item.phonetic || '',
          vi: item.vi || item.whyVi || 'Câu nâng cấp từ Gọi AI',
          vietTip: item.whyVi || '',
        },
        62
      );
      state.savedTexts.add(cleanText);
      return true;
    } catch {
      return false;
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
    try { wakeLock?.release?.(); } catch {}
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
    if (!u || !u.text) return null;
    const cleanText = String(u.text).trim();
    if (!cleanText) return null;
    const item = { text: cleanText, phonetic: u.phonetic || '', whyVi: u.whyVi || '' };
    state.lastUpgrade = item;
    if (!state.collectedUpgrades.some((x) => x.text === cleanText)) {
      state.collectedUpgrades.unshift(item);
      if (state.collectedUpgrades.length > 8) state.collectedUpgrades.pop();
    }
    return item;
  }

  function safeStopAudioAndMic() {
    clearPendingTimers();
    try { speechEngine?.stopSpeaking?.(); } catch {}
    try { speechEngine?.stopListening?.({ abort: true }); } catch {}
  }

  function speakAndLoop(text, token, { scrollBottom = true } = {}) {
    if (!state.open || token !== state.sessionToken || !text) return;
    state.phase = 'speaking';
    render({ scrollBottom });

    const maybeAutoListen = () => {
      if (!state.open || token !== state.sessionToken || state.phase !== 'speaking') return;
      if (!state.autoLoop) {
        state.phase = 'ready';
        render({ scrollBottom: false });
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
      const speakRate = state.challengeMode ? 1.15 : 1.0;
      const res = speechEngine.speak(text, {
        rate: speakRate,
        onEnd: maybeAutoListen,
        onError: () => {
          if (state.open && token === state.sessionToken && state.phase === 'speaking') {
            state.phase = 'ready';
            render({ scrollBottom: false });
          }
        },
      });
      if (res && typeof res.catch === 'function') {
        res.catch(() => {
          if (state.open && token === state.sessionToken && state.phase === 'speaking') {
            state.phase = 'ready';
            render({ scrollBottom: false });
          }
        });
      }
    } catch {
      state.phase = 'ready';
      render({ scrollBottom: false });
    }
  }

  function startListeningTurn() {
    if (!state.open || state.phase === 'summary') return;
    clearPendingTimers();
    primeAudio();
    const token = state.sessionToken;

    state.phase = 'listening';
    state.liveInterim = '';
    if (state.challengeMode) {
      state.reactionSec = 3;
      reactionTimerId = setInterval(() => {
        if (!state.open || token !== state.sessionToken || state.phase !== 'listening') {
          if (reactionTimerId) { clearInterval(reactionTimerId); reactionTimerId = null; }
          return;
        }
        if (state.liveInterim) {
          state.reactionSec = 0;
          if (reactionTimerId) { clearInterval(reactionTimerId); reactionTimerId = null; }
          const stEl = overlayEl?.querySelector('#lvc-status-label');
          if (stEl) {
            stEl.textContent =
              speechEngine?.getMicStopMode?.() === 'manual'
                ? '🔥 Đang nghe... (chạm nút Đỏ để gửi)'
                : '🔥 Đang nghe phản xạ... (nghỉ ~2.2s tự gửi)';
          }
          return;
        }
        state.reactionSec = Math.max(0, state.reactionSec - 1);
        const stEl = overlayEl?.querySelector('#lvc-status-label');
        if (stEl) {
          stEl.textContent =
            state.reactionSec > 0
              ? `⚡ Hỏi xoáy · Bật miệng trong ${state.reactionSec}s!`
              : '🛟 Hết 3s — dùng 1 câu "câu giờ lịch sự" ngay nhé!';
        }
        if (state.reactionSec <= 0 && reactionTimerId) {
          clearInterval(reactionTimerId);
          reactionTimerId = null;
        }
      }, 1000);
    }
    render({ scrollBottom: true });

    let started = false;
    try {
      started = Boolean(
        speechEngine.startListening({
          fastMode: true,
          quickCall: true,
          silenceMs: 2200,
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
      render({ scrollBottom: false });
    }
  }

  function handleSilentRetry(token) {
    if (!state.open || token !== state.sessionToken || state.phase !== 'listening') return;
    if (state.autoLoop && state.silentRetries < 2) {
      state.silentRetries += 1;
      const stEl = overlayEl?.querySelector('#lvc-status-label');
      if (stEl) stEl.textContent = `👂 Mình vẫn đang lắng nghe... (${state.silentRetries}/2)`;
      retryTimerId = setTimeout(() => {
        retryTimerId = null;
        if (state.open && token === state.sessionToken && state.phase === 'listening') {
          startListeningTurn();
        }
      }, 450);
    } else {
      state.phase = 'ready';
      render({ scrollBottom: false });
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
    if (state.challengeMode) state.challengeHits += 1;
    state.liveInterim = '';
    state.history.push({ role: 'user', text: clean });

    const fluency = evaluateFluencyReply(clean, lang);
    // Append user bubble immediately on the right!
    const userMsg = { id: nextMsgId(), kind: 'user', text: clean, upgrade: null, fluency };
    state.messages.push(userMsg);

    const willRotate = state.turnsPerTopic > 0 && state.topicTurns >= state.turnsPerTopic;

    if (willRotate) {
      state.phase = 'thinking';
      render({ scrollBottom: true });

      if (typeof offlineFallback === 'function') {
        try {
          const fb = offlineFallback({ userText: clean, topic, history: state.history, turnIdx: state.topicTurns });
          if (fb?.upgrade) userMsg.upgrade = recordUpgrade(fb.upgrade);
        } catch {}
      }

      state.visitedIds.add(topic.id);
      const nextIdx = pickNextTopicIndex();
      state.topicIdx = nextIdx;
      state.topicTurns = 0;
      const nextTopic = state.topics[nextIdx];
      const bridge = nextTopic.bridge || nextTopic.opener;

      state.messages.push({
        id: nextMsgId(),
        kind: 'pivot',
        text: `🔄 Chủ đề mới · ${nextTopic.icon} ${nextTopic.label} (+25 XP)`,
      });
      state.messages.push({
        id: nextMsgId(),
        kind: 'ai',
        text: bridge.text,
        phonetic: bridge.phonetic || '',
        vi: bridge.vi || '',
        showVi: false,
      });

      state.history = [{ role: 'coach', text: bridge.text }];
      state.hints = nextTopic.turns?.[0]?.hints || [];

      try { playPassFanfare(); } catch {}
      try {
        onTurnComplete?.({ xp: 25, lang, topicId: topic.id, rotated: true, blind: state.clozeLevel === 3 });
      } catch {}
      if (typeof onToast === 'function') {
        try { onToast(`🔄 Đổi chủ đề: ${nextTopic.icon} ${nextTopic.label}`, '+25 XP hoàn thành vòng nói!'); } catch {}
      }

      if (!state.open || token !== state.sessionToken) return;
      speakAndLoop(bridge.text, token, { scrollBottom: true });
      return;
    }

    state.phase = 'thinking';
    render({ scrollBottom: true });

    // In Challenge Mode, inject a realistic curveball prompt on alternating turns!
    const curvePool = CURVEBALL_PROMPTS[lang] || CURVEBALL_PROMPTS.en;
    const shouldCurveball = state.challengeMode && curvePool.length > 0 && state.totalTurns % 2 === 1;

    let reply = null;
    if (shouldCurveball) {
      if (typeof offlineFallback === 'function') {
        try {
          const fb = offlineFallback({ userText: clean, topic, history: state.history, turnIdx: state.topicTurns });
          if (fb?.upgrade) userMsg.upgrade = recordUpgrade(fb.upgrade);
        } catch {}
      }
      const cb = curvePool[state.curveballIdx % curvePool.length];
      state.curveballIdx += 1;
      reply = {
        text: cb.text,
        phonetic: cb.phonetic || '',
        vi: cb.vi || '',
        hints: cb.hints || [],
        upgrade: null,
        isCurveball: true,
      };
    }

    const apiKey = String(getApiKey?.() || '').trim();
    if (!reply && apiKey && typeof askAi === 'function') {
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

    if (reply.upgrade) userMsg.upgrade = recordUpgrade(reply.upgrade);
    if (reply.isCurveball) {
      state.messages.push({
        id: nextMsgId(),
        kind: 'pivot',
        text: '🔥 TÌNH HUỐNG BẤT NGỜ · HỎI XOÁY 3 GIÂY (1.15x)',
      });
    }
    state.messages.push({
      id: nextMsgId(),
      kind: 'ai',
      text: reply.text,
      phonetic: reply.phonetic || '',
      vi: reply.vi || '',
      showVi: false,
      isCurveball: Boolean(reply.isCurveball),
    });
    state.hints = Array.isArray(reply.hints) ? reply.hints.slice(0, 2) : [];
    state.history.push({ role: 'coach', text: reply.text });

    try {
      onTurnComplete?.({ xp: state.challengeMode ? 28 : 20, lang, topicId: topic.id, rotated: false, blind: state.clozeLevel === 3 });
    } catch {}

    speakAndLoop(reply.text, token, { scrollBottom: true });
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
    state.liveInterim = '';
    const next = state.topics[idx];
    const entry = useBridge && next.bridge ? next.bridge : next.opener;

    state.messages.push({
      id: nextMsgId(),
      kind: 'pivot',
      text: `🔄 Chủ đề mới · ${next.icon} ${next.label}`,
    });
    state.messages.push({
      id: nextMsgId(),
      kind: 'ai',
      text: entry.text,
      phonetic: entry.phonetic || '',
      vi: entry.vi || '',
      showVi: false,
    });

    state.hints = next.turns?.[0]?.hints || [];
    state.history = [{ role: 'coach', text: entry.text }];
    try { playUnlockClick(); } catch {}
    speakAndLoop(entry.text, state.sessionToken, { scrollBottom: true });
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
    state.clozeLevel = loadSavedClozeLevel(lang);
    state.kbdOpen = false;
    state.hintsOpen = true;
    state.hintsTab = 'hints';
    state.challengeHits = 0;
    state.reactionSec = 0;
    state.savedTexts = new Set();
    state.summarySavedCount = 0;
    state.lastUpgrade = null;
    state.collectedUpgrades = [];
    state.revealedTokens = new Set();
    state.liveInterim = '';
    state.msgSeq = 0;

    const topic = curTopic();
    state.messages = [
      {
        id: nextMsgId(),
        kind: 'ai',
        text: topic.opener.text,
        phonetic: topic.opener.phonetic || '',
        vi: topic.opener.vi || '',
        showVi: false,
      },
    ];
    state.hints = topic.turns?.[0]?.hints || [];
    state.history = [{ role: 'coach', text: topic.opener.text }];

    clearCallTimer();
    timerId = setInterval(() => {
      if (!state.open || state.phase === 'summary') return;
      state.seconds += 1;
      const tEl = overlayEl?.querySelector('#lvc-timer');
      if (tEl) {
        const turnLbl =
          state.turnsPerTopic > 0
            ? `Lượt ${Math.min(state.topicTurns + 1, state.turnsPerTopic)}/${state.turnsPerTopic}`
            : `Tự do · #${state.totalTurns + 1}`;
        tEl.textContent = `● ${fmtDur(state.seconds)} · ${turnLbl}`;
      }
    }, 1000);

    acquireWakeLock();
    el.classList.remove('hidden');
    try { playUnlockClick(); } catch {}
    try {
      const preloadList = (topic.turns || []).slice(0, 3).map((t) => t?.text).filter(Boolean);
      speechEngine?.preloadAudio?.(preloadList);
    } catch {}
    speakAndLoop(topic.opener.text, state.sessionToken, { scrollBottom: true });
  }

  function endCall(showSummary = true) {
    state.sessionToken += 1;
    safeStopAudioAndMic();
    clearCallTimer();
    releaseWakeLock();

    if (showSummary && state.totalTurns > 0 && state.phase !== 'summary') {
      const prev = curTopic();
      if (prev && state.topicTurns > 0) state.visitedIds.add(prev.id);
      recordLearningActivity(lang, {
        type: 'live_call',
        turns: state.totalTurns,
        curveballs: state.challengeHits,
        label: `Gọi AI (${state.totalTurns} lượt${state.challengeHits ? ` · ${state.challengeHits} Xoáy 3s` : ''})`,
      });
      state.phase = 'summary';
      render({ scrollBottom: false });
      return;
    }

    state.open = false;
    state.phase = 'idle';
    if (overlayEl) overlayEl.classList.add('hidden');
    try { onCallFinish?.(); } catch {}
  }

  function getSummarySaveCandidates() {
    if (state.collectedUpgrades.length) return state.collectedUpgrades;
    const topicLabel = curTopic()?.label || '';
    return state.messages
      .filter((m) => m.kind === 'ai' && m.text)
      .slice(-4)
      .map((m) => ({
        text: m.text,
        phonetic: m.phonetic || '',
        vi: m.vi || (topicLabel ? `Câu mẫu · ${topicLabel}` : ''),
        whyVi: m.vi || 'Câu bản xứ tự nhiên trích từ cuộc gọi Live AI',
      }));
  }

  function render({ scrollBottom = true } = {}) {
    if (!overlayEl || !state.open) return;

    const prevFeed = overlayEl.querySelector('#lvc-chat-feed');
    const savedScrollTop = prevFeed ? prevFeed.scrollTop : 0;

    if (state.phase === 'summary') {
      const visitedTopics = state.topics.filter((t) => state.visitedIds.has(t.id));
      const xpEarned = state.totalTurns * 20 + Math.max(0, visitedTopics.length - 1) * 5 + state.challengeHits * 5;
      const saveCandidates = getSummarySaveCandidates();
      const unsavedCount = saveCandidates.filter((u) => !state.savedTexts.has(String(u.text || '').trim())).length;
      const hasAnySaved = state.summarySavedCount > 0 || state.savedTexts.size > 0;

      overlayEl.innerHTML = `
        <div class="lvc-shell">
          <div class="lvc-topbar">
            <span class="lvc-timer-pill done">✓ Tổng kết cuộc gọi</span>
            <span class="lvc-timer-pill">⏱ ${fmtDur(state.seconds)}</span>
          </div>
          <div class="lvc-summary-card">
            <div class="lvc-summary-orb">
              <img src="${meta.avatarSummary}" alt="${esc(meta.name)}" />
            </div>
            <h2>${esc(meta.endTitle)}</h2>
            <p class="lvc-summary-sub">
              Nói liên tục <strong>${fmtDur(state.seconds)}</strong> · <strong>${state.totalTurns} lượt phản xạ</strong> · <strong>${visitedTopics.length || 1} chủ đề</strong>${state.challengeHits > 0 ? ` · <strong>🔥 ${state.challengeHits} lượt hỏi xoáy</strong>` : ''} · <span class="lvc-xp-tag">+${xpEarned} XP</span>
            </p>
            ${
              visitedTopics.length
                ? `<div class="lvc-summary-topics">${visitedTopics
                    .map((t) => `<span class="lvc-topic-badge">${t.icon} ${esc(t.label)}</span>`)
                    .join('')}</div>`
                : ''
            }
            ${
              saveCandidates.length
                ? `
                  <div class="lvc-summary-upgrades">
                    <strong>✨ ${state.collectedUpgrades.length ? 'Cụm câu vàng nên nhớ' : 'Câu bản xứ hay từ cuộc gọi'} (${saveCandidates.length}):</strong>
                    ${saveCandidates
                      .map((u, idx) => {
                        const isSaved = state.savedTexts.has(String(u.text || '').trim());
                        return `
                      <div class="lvc-upgrade-item">
                        <div style="flex:1; min-width:0;">
                          <div class="lvc-upgrade-text">"${esc(u.text)}"</div>
                          ${u.whyVi ? `<div class="lvc-upgrade-why">${esc(u.whyVi)}</div>` : ''}
                        </div>
                        <button type="button" class="lvc-mini-play" data-lvc-say="${esc(u.text)}" title="Nghe lại">🔊</button>
                        <button type="button" class="lvc-save-mini-btn ${isSaved ? 'saved' : ''}" data-lvc-save-summary="${idx}" title="Lưu vào Kho VIP & Tắm Nghe">${isSaved ? '✓' : '⭐'}</button>
                      </div>
                    `;
                      })
                      .join('')}
                  </div>
                  <div class="lvc-closed-loop-box">
                    ${
                      unsavedCount > 0
                        ? `<button type="button" class="lvc-summary-save-btn" id="lvc-save-all-btn">💾 Lưu ${unsavedCount} câu vào Kho VIP · Tắm Nghe & SRS</button>`
                        : `<div class="lvc-summary-saved-ok">✅ Đã nạp ${state.savedTexts.size} câu vào Kho VIP & Sổ SRS để Tắm Nghe!</div>`
                    }
                    ${
                      hasAnySaved
                        ? `<button type="button" class="lvc-summary-commute-btn" id="lvc-open-vault-commute-btn">🎧 Mở Tắm Nghe Kho VIP ngay →</button>`
                        : ''
                    }
                    <button type="button" class="lvc-summary-next-btn" id="lvc-next-flow-432-btn">⚡ Tiếp mạch giữ Combo: ⏱ Studio Trôi Chảy 4-3-2 →</button>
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
    const turnLbl =
      state.turnsPerTopic > 0
        ? `Lượt ${Math.min(state.topicTurns + 1, state.turnsPerTopic)}/${state.turnsPerTopic}`
        : `Tự do · #${state.totalTurns + 1}`;
    const cycleLbl = state.turnsPerTopic === 3 ? '🔄 3 lượt' : state.turnsPerTopic === 5 ? '🔄 5 lượt' : '🔄 Tự do';
    const statusLabel = isSpeaking
      ? state.challengeMode
        ? '🔥 AI nói tốc độ thật 1.15x · Chạm để ngắt lời'
        : 'Đang nói · Chạm để ngắt lời'
      : isListening
        ? state.challengeMode && state.reactionSec > 0
          ? `⚡ Hỏi xoáy · Bật miệng trong ${state.reactionSec}s!`
          : speechEngine?.getMicStopMode?.() === 'manual'
            ? 'Đang nghe... (chạm nút Đỏ để gửi)'
            : 'Đang nghe... (nghỉ ~2.2s tự gửi · chạm gửi ngay)'
        : isThinking
          ? 'AI đang phản xạ...'
          : state.challengeMode
            ? '🔥 Chế độ Hỏi xoáy 3s · Chạm để Nói'
            : 'Chạm để Nói';

    const fillerPack = CONVERSATIONAL_FILLERS[lang] || CONVERSATIONAL_FILLERS.en;
    const lifelines = fillerPack.lifelines || [];
    const activeLifeline = lifelines.length ? lifelines[state.totalTurns % lifelines.length] : null;

    const messagesHtml = state.messages
      .map((msg) => {
        if (msg.kind === 'pivot') {
          return `<div class="lvc-pivot-divider"><span>${esc(msg.text)}</span></div>`;
        }
        if (msg.kind === 'user') {
          const upgSaved = msg.upgrade?.text ? state.savedTexts.has(String(msg.upgrade.text).trim()) : false;
          return `
            <div class="lvc-msg-row user">
              <div class="lvc-user-bubble">
                <div class="lvc-user-text">${esc(msg.text)}</div>
                ${
                  msg.fluency?.badge
                    ? `<div class="lvc-fluency-tag ${esc(msg.fluency.level || 'ok')}">${esc(msg.fluency.badge)}</div>`
                    : ''
                }
                ${
                  msg.upgrade?.text
                    ? `
                      <div class="lvc-user-upgrade">
                        <span style="flex:1; min-width:0;"><strong>✨ Tự nhiên hơn:</strong> "${esc(msg.upgrade.text)}"</span>
                        <button type="button" class="lvc-bubble-mini-btn dark" data-lvc-say="${esc(msg.upgrade.text)}" title="Nghe mẫu">🔊</button>
                        <button type="button" class="lvc-save-mini-btn dark ${upgSaved ? 'saved' : ''}" data-lvc-save-upg="${esc(msg.id)}" title="Lưu vào Kho VIP & Tắm Nghe">${upgSaved ? '✓ Đã lưu' : '⭐ Lưu'}</button>
                      </div>
                    `
                    : ''
                }
              </div>
            </div>
          `;
        }

        // Crisp white AI speech bubble (IMG_5297.png style!) with cloze blanks + 文A translate + 🔊 replay + ⭐ save
        const showTrans = Boolean(msg.showVi || state.globalShowVi);
        const isFullyRevealed = state.clozeLevel === 0 || state.revealedTokens.has(`${msg.id}:ALL`);
        const contentHtml = maskTextForLevel(msg.text, lang, state.clozeLevel, msg.id, state.revealedTokens);
        const aiSaved = state.savedTexts.has(String(msg.text || '').trim());

        return `
          <div class="lvc-msg-row ai">
            <div class="lvc-ai-bubble">
              <div class="lvc-ai-bubble-main">
                <div class="lvc-ai-text">${contentHtml}</div>
                <div class="lvc-ai-bubble-actions">
                  <button
                    type="button"
                    class="lvc-trans-btn ${showTrans ? 'active' : ''}"
                    data-lvc-toggle-vi="${esc(msg.id)}"
                    title="Dịch tiếng Việt"
                    aria-label="Dịch tiếng Việt"
                  >文A</button>
                  <button
                    type="button"
                    class="lvc-bubble-mini-btn"
                    data-lvc-say-msg="${esc(msg.id)}"
                    title="Nghe lại câu này"
                    aria-label="Nghe lại câu này"
                  >🔊</button>
                  <button
                    type="button"
                    class="lvc-save-mini-btn ${aiSaved ? 'saved' : ''}"
                    data-lvc-save-ai="${esc(msg.id)}"
                    title="Lưu câu này vào Kho VIP & Tắm Nghe"
                    aria-label="Lưu câu này vào Kho VIP"
                  >${aiSaved ? '✓' : '⭐'}</button>
                </div>
              </div>
              ${
                !isFullyRevealed && state.clozeLevel < 3
                  ? `<div class="lvc-bubble-foot"><button type="button" class="lvc-reveal-all-link" data-lvc-reveal-all="${esc(msg.id)}">👁 Lộ cả câu</button></div>`
                  : ''
              }
              ${
                showTrans
                  ? `
                    <div class="lvc-ai-translation">
                      ${msg.phonetic ? `<div class="lvc-ai-phonetic">${esc(msg.phonetic)}</div>` : ''}
                      ${msg.vi ? `<div class="lvc-ai-vi">🇻🇳 ${esc(msg.vi)}</div>` : `<div class="lvc-ai-vi">🇻🇳 (Câu phản hồi AI tự động)</div>`}
                    </div>
                  `
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    const liveInterimHtml = isListening
      ? `<div class="lvc-msg-row user"><div class="lvc-user-bubble live"><span id="lvc-live-transcript">${state.liveInterim ? `"${esc(state.liveInterim)}"` : esc(meta.speakLabel)}</span></div></div>`
      : '';

    const thinkingHtml = isThinking
      ? `<div class="lvc-msg-row ai"><div class="lvc-ai-bubble thinking"><span class="lvc-typing-dots"><i></i><i></i><i></i></span> ${esc(meta.name)} đang nghĩ...</div></div>`
      : '';

    const lifelineHtml =
      state.challengeMode && activeLifeline
        ? `
          <div class="lvc-lifeline-bar">
            <span class="lvc-lifeline-tag">🛟 Câu giờ 3s</span>
            <span class="lvc-lifeline-txt" title="${esc(activeLifeline.vi)}">"${esc(activeLifeline.text)}"</span>
            <button type="button" class="lvc-mini-play" data-lvc-say="${esc(activeLifeline.text)}" title="Nghe câu giờ">🔊</button>
            <button type="button" class="lvc-lifeline-use" id="lvc-lifeline-use" data-lvc-lifeline="${esc(activeLifeline.text)}">Dùng</button>
          </div>
        `
        : '';

    const activeHintsTab = state.hints.length === 0 ? 'are' : state.hintsTab;
    const hintsBodyHtml =
      activeHintsTab === 'are'
        ? `
          <div class="lvc-are-box">
            <div class="lvc-are-grid">
              ${(fillerPack.areSteps || [])
                .map(
                  (st) => `
                <div class="lvc-are-step">
                  <span class="lvc-are-code">${esc(st.code)}</span>
                  <div class="lvc-are-info">
                    <strong>${esc(st.label)}</strong>
                    <span>${esc(st.sample)}</span>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
            <div class="lvc-filler-groups">
              ${(fillerPack.groups || [])
                .map(
                  (grp) => `
                <div class="lvc-filler-group">
                  <div class="lvc-filler-gtitle">${esc(grp.title)}</div>
                  <div class="lvc-filler-chips">
                    ${grp.items
                      .map(
                        (it) => `
                      <span class="lvc-filler-chip-wrap">
                        <button type="button" class="lvc-filler-chip" data-lvc-filler="${esc(it.text)}" title="${esc(it.vi)}">
                          ${esc(it.text.trim())}
                          <small>${esc(it.vi)}</small>
                        </button>
                        <button type="button" class="lvc-filler-say" data-lvc-say="${esc(it.text)}" title="Nghe">🔊</button>
                      </span>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
        : `
          <div class="lvc-hints-list">
            ${state.hints
              .map(
                (h, i) => `
              <div class="lvc-hint-row">
                <div class="lvc-hint-copy">
                  <span class="lvc-hint-tier ${i === 0 ? 'easy' : 'native'}">${i === 0 ? '🟢 Dễ · Tự nhiên' : '🔥 Bản xứ'}</span>
                  <div class="lvc-hint-text">"${esc(h.text)}"</div>
                  ${h.vi ? `<div class="lvc-hint-vi">${esc(h.vi)}</div>` : ''}
                </div>
                <div class="lvc-hint-actions">
                  <button type="button" class="lvc-mini-play" data-lvc-say="${esc(h.text)}" title="Nghe mẫu">🔊</button>
                  <button type="button" class="lvc-hint-send" data-lvc-send="${esc(h.text)}">Gửi</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `;

    const hintsHtml = `
      <div class="lvc-hints-panel ${state.hintsOpen ? 'open' : ''}">
        <button type="button" class="lvc-hints-head" id="lvc-hints-head-btn">
          <span>💡 Gợi ý & Khung A-R-E (${state.hints.length} mẫu)</span>
          <span>${state.hintsOpen ? 'Thu gọn ▾' : 'Mở xem ▴'}</span>
        </button>
        ${
          state.hintsOpen
            ? `
              <div class="lvc-hints-tabs" role="tablist">
                <button type="button" class="lvc-hints-tab ${activeHintsTab === 'hints' ? 'active' : ''}" data-lvc-hints-tab="hints">💡 Mẫu trả lời (${state.hints.length})</button>
                <button type="button" class="lvc-hints-tab ${activeHintsTab === 'are' ? 'active' : ''}" data-lvc-hints-tab="are">🧩 Khung A-R-E & Từ đệm</button>
              </div>
              ${hintsBodyHtml}
            `
            : ''
        }
      </div>
    `;

    overlayEl.innerHTML = `
      <div class="lvc-shell lvc-v58 ${state.challengeMode ? 'lvc-challenge-on' : ''}">
        <!-- Top Header (IMG_5297.png style) -->
        <div class="lvc-top-group">
          <div class="lvc-topbar-v58">
            <div class="lvc-top-left">
              <button type="button" class="lvc-close-x" id="lvc-close-btn" aria-label="Đóng">✕</button>
              <div class="lvc-top-title-wrap">
                <strong class="lvc-top-topic">${topic.icon} ${esc(topic.label)}</strong>
                <span class="lvc-top-sub" id="lvc-timer">● ${fmtDur(state.seconds)} · ${esc(turnLbl)}</span>
              </div>
            </div>
            <div class="lvc-top-pills">
              <button type="button" class="lvc-pill-btn active" id="lvc-cycle-btn" title="Số lượt trước khi tự đổi chủ đề">${cycleLbl}</button>
              <button type="button" class="lvc-pill-btn ${state.autoLoop ? 'active-green' : ''}" id="lvc-loop-btn" title="Tự mở Mic sau khi AI nói xong">${state.autoLoop ? '🔁' : '⏸'}</button>
              <button type="button" class="lvc-pill-btn lvc-skip-pill" id="lvc-skip-topic-btn" title="Đổi chủ đề tiếp theo">⏭ Đổi</button>
              ${state.totalTurns > 0 ? `<button type="button" class="lvc-pill-btn lvc-hangup-pill" id="lvc-hangup-btn" title="Tổng kết & Kết thúc">📵</button>` : ''}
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

        <!-- Collapsible Animated AI Companion Stage (IMG_5297.png) -->
        <div class="lvc-ai-stage ${state.stageCollapsed ? 'collapsed' : ''}">
          <button
            type="button"
            class="lvc-stage-toggle"
            id="lvc-stage-collapse-btn"
            aria-label="${state.stageCollapsed ? 'Mở rộng hình AI' : 'Thu gọn hình AI'}"
            title="${state.stageCollapsed ? 'Mở rộng hình AI' : 'Thu gọn hình AI'}"
          >${state.stageCollapsed ? EXPAND_SVG : COLLAPSE_SVG}</button>
          <button type="button" class="lvc-sphere-btn ${state.phase}" id="lvc-orb-btn" aria-label="Chạm để nói hoặc ngắt lời">
            ${renderAiSphereSvg(lang, state.phase)}
          </button>
          ${state.stageCollapsed ? `<span class="lvc-stage-mini-name">${esc(meta.name)} · ${esc(statusLabel)}</span>` : ''}
        </div>

        <!-- 4-Level Progressive Cloze Guessing Bar + 🔥 Hỏi xoáy 3s + Global 文A -->
        <div class="lvc-level-bar" role="group" aria-label="Chọn cấp độ che chữ đoán từ và chế độ hỏi xoáy">
          <div class="lvc-level-pills">
            ${CLOZE_LEVELS.map(
              (lv) =>
                `<button type="button" class="lvc-level-pill ${state.clozeLevel === lv.id ? 'active' : ''}" data-lvc-cloze="${lv.id}" title="${esc(lv.desc)}">${lv.short}</button>`
            ).join('')}
          </div>
          <div class="lvc-level-right">
            <button
              type="button"
              class="lvc-challenge-pill ${state.challengeMode ? 'active' : ''}"
              id="lvc-challenge-btn"
              title="Bật chế độ Hỏi xoáy 3 giây (AI nói tốc độ 1.15x + câu hỏi bất ngờ)"
            >🔥 Xoáy 3s</button>
            <button
              type="button"
              class="lvc-global-vi-btn ${state.globalShowVi ? 'active' : ''}"
              id="lvc-global-vi-btn"
              title="Bật/tắt dịch tiếng Việt cho tất cả câu"
            >文A</button>
          </div>
        </div>

        ${lifelineHtml}

        <!-- Scrollable Chat Timeline -->
        <div class="lvc-chat-feed" id="lvc-chat-feed">
          ${messagesHtml}
          ${liveInterimHtml}
          ${thinkingHtml}
        </div>

        <!-- Smart Tiered Reply Suggestions + A-R-E & Fillers Drawer -->
        ${hintsHtml}

        <!-- Bottom Speaking Dock (IMG_5297.png Signature Nested Square Mic) -->
        <div class="lvc-dock-wrap">
          <div class="lvc-dock-status ${state.phase}" id="lvc-status-label">${esc(statusLabel)}</div>
          <div class="lvc-dock-v58">
            <button type="button" class="lvc-side-icon-btn ${state.hintsOpen ? 'active' : ''}" id="lvc-hint-btn" aria-label="Gợi ý trả lời & Khung A-R-E" title="Gợi ý & A-R-E">
              ${BULB_SVG}
            </button>
            <button type="button" class="lvc-mic-outer ${isListening ? 'listening' : isSpeaking ? 'speaking' : ''}" id="lvc-mic-btn" aria-label="${isListening ? 'Dừng và gửi' : 'Chạm để Nói'}">
              <span class="lvc-mic-square">
                ${isListening ? STOP_SVG : MIC_SVG}
              </span>
            </button>
            <button type="button" class="lvc-side-icon-btn ${state.kbdOpen ? 'active' : ''}" id="lvc-kbd-btn" aria-label="Mở bàn phím gõ nhanh" title="Gõ nhanh">
              ${KBD_SVG}
            </button>
          </div>
          <div class="lvc-kbd-drawer ${state.kbdOpen ? '' : 'hidden'}" id="lvc-kbd-drawer">
            <input type="text" id="lvc-text-input" class="text-input" placeholder="${esc(meta.inputPlaceholder)}" />
            <button type="button" class="lvc-hint-send" id="lvc-text-send" style="padding:10px 14px;">Gửi →</button>
          </div>
        </div>
      </div>
    `;

    const newFeed = overlayEl.querySelector('#lvc-chat-feed');
    if (newFeed) {
      if (scrollBottom) {
        newFeed.scrollTop = newFeed.scrollHeight;
      } else {
        newFeed.scrollTop = savedScrollTop;
      }
    }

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

    const candidates = getSummarySaveCandidates();
    overlayEl?.querySelectorAll('[data-lvc-save-summary]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.lvcSaveSummary);
        const item = candidates[idx];
        if (!item) return;
        if (savePhraseToClosedLoop(item, curTopic()?.label || '')) {
          state.summarySavedCount += 1;
          try { onToast?.('⭐ Đã lưu vào Kho VIP · Tắm Nghe & Sổ SRS!'); } catch {}
          render({ scrollBottom: false });
        }
      });
    });

    overlayEl?.querySelector('#lvc-save-all-btn')?.addEventListener('click', () => {
      let savedNow = 0;
      const tLabel = curTopic()?.label || '';
      for (const item of candidates) {
        if (!state.savedTexts.has(String(item.text || '').trim())) {
          if (savePhraseToClosedLoop(item, tLabel)) savedNow += 1;
        }
      }
      state.summarySavedCount += savedNow;
      try {
        onToast?.(`💾 Đã nạp ${savedNow || candidates.length} câu vào Kho VIP · Tắm Nghe & Sổ SRS!`);
      } catch {}
      render({ scrollBottom: false });
    });

    overlayEl?.querySelector('#lvc-open-vault-commute-btn')?.addEventListener('click', () => {
      endCall(false);
      try {
        window.dispatchEvent(new CustomEvent('uspeak:open-commute-vault', { detail: { lang } }));
      } catch {}
    });

    overlayEl?.querySelector('#lvc-next-flow-432-btn')?.addEventListener('click', () => {
      endCall(false);
      dispatchFlowAction(lang, 'fluency-432');
    });
  }

  function bindActiveEvents() {
    overlayEl?.querySelector('#lvc-close-btn')?.addEventListener('click', () => endCall(true));
    overlayEl?.querySelector('#lvc-hangup-btn')?.addEventListener('click', () => endCall(true));
    overlayEl?.querySelector('#lvc-orb-btn')?.addEventListener('click', handlePrimaryTap);
    overlayEl?.querySelector('#lvc-mic-btn')?.addEventListener('click', handlePrimaryTap);

    overlayEl?.querySelector('#lvc-stage-collapse-btn')?.addEventListener('click', () => {
      state.stageCollapsed = !state.stageCollapsed;
      render({ scrollBottom: false });
    });
    overlayEl?.querySelector('#lvc-cycle-btn')?.addEventListener('click', () => {
      state.turnsPerTopic = state.turnsPerTopic === 3 ? 5 : state.turnsPerTopic === 5 ? 0 : 3;
      render({ scrollBottom: false });
    });
    overlayEl?.querySelector('#lvc-loop-btn')?.addEventListener('click', () => {
      state.autoLoop = !state.autoLoop;
      render({ scrollBottom: false });
    });
    overlayEl?.querySelector('#lvc-skip-topic-btn')?.addEventListener('click', () => {
      switchTopic(pickNextTopicIndex(), true);
    });
    overlayEl?.querySelector('#lvc-global-vi-btn')?.addEventListener('click', () => {
      state.globalShowVi = !state.globalShowVi;
      render({ scrollBottom: false });
    });

    overlayEl?.querySelector('#lvc-challenge-btn')?.addEventListener('click', () => {
      state.challengeMode = !state.challengeMode;
      try {
        onToast?.(
          state.challengeMode
            ? '🔥 Bật Hỏi xoáy 3s: AI nói 1.15x & tung câu hỏi bất ngờ!'
            : '😌 Đã tắt Hỏi xoáy — trở về tốc độ 1.0x bình thường.'
        );
      } catch {}
      render({ scrollBottom: false });
    });

    overlayEl?.querySelector('#lvc-lifeline-use')?.addEventListener('click', (e) => {
      const phrase = e.currentTarget.dataset.lvcLifeline || '';
      if (!phrase) return;
      state.kbdOpen = true;
      render({ scrollBottom: false });
      const inp = overlayEl?.querySelector('#lvc-text-input');
      if (inp) {
        inp.value = `${phrase} `;
        inp.focus();
      }
    });

    overlayEl?.querySelectorAll('[data-lvc-cloze]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lv = Number(btn.dataset.lvcCloze);
        if (Number.isNaN(lv)) return;
        state.clozeLevel = lv;
        saveClozeLevel(lang, lv);
        render({ scrollBottom: false });
      });
    });

    overlayEl?.querySelectorAll('[data-lvc-reveal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.lvcReveal;
        if (!key) return;
        state.revealedTokens.add(key);
        render({ scrollBottom: false });
      });
    });

    overlayEl?.querySelectorAll('[data-lvc-reveal-all]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msgId = btn.dataset.lvcRevealAll;
        if (!msgId) return;
        state.revealedTokens.add(`${msgId}:ALL`);
        render({ scrollBottom: false });
      });
    });

    overlayEl?.querySelectorAll('[data-lvc-toggle-vi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msgId = btn.dataset.lvcToggleVi;
        const msg = state.messages.find((m) => m.id === msgId);
        if (!msg) return;
        msg.showVi = !msg.showVi;
        render({ scrollBottom: false });
      });
    });

    overlayEl?.querySelectorAll('[data-lvc-say-msg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msgId = btn.dataset.lvcSayMsg;
        const msg = state.messages.find((m) => m.id === msgId);
        if (!msg?.text) return;
        primeAudio();
        try { speechEngine.stopSpeaking(); } catch {}
        speechEngine.speak(msg.text, { rate: state.challengeMode ? 1.15 : 1.0 });
      });
    });

    overlayEl?.querySelectorAll('[data-lvc-save-upg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msgId = btn.dataset.lvcSaveUpg;
        const msg = state.messages.find((m) => m.id === msgId);
        if (!msg?.upgrade?.text) return;
        if (savePhraseToClosedLoop(msg.upgrade, curTopic()?.label || '')) {
          try { onToast?.('⭐ Đã lưu câu nâng cấp vào Kho VIP · Tắm Nghe & SRS!'); } catch {}
          render({ scrollBottom: false });
        }
      });
    });

    overlayEl?.querySelectorAll('[data-lvc-save-ai]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msgId = btn.dataset.lvcSaveAi;
        const msg = state.messages.find((m) => m.id === msgId);
        if (!msg?.text) return;
        if (
          savePhraseToClosedLoop(
            { text: msg.text, phonetic: msg.phonetic || '', vi: msg.vi || '', whyVi: msg.vi || '' },
            curTopic()?.label || ''
          )
        ) {
          try { onToast?.('⭐ Đã lưu câu của AI vào Kho VIP · Tắm Nghe & SRS!'); } catch {}
          render({ scrollBottom: false });
        }
      });
    });

    const toggleHints = () => {
      state.hintsOpen = !state.hintsOpen;
      render({ scrollBottom: false });
    };
    overlayEl?.querySelector('#lvc-hint-btn')?.addEventListener('click', toggleHints);
    overlayEl?.querySelector('#lvc-hints-head-btn')?.addEventListener('click', toggleHints);

    overlayEl?.querySelectorAll('[data-lvc-hints-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.hintsTab = btn.dataset.lvcHintsTab || 'hints';
        render({ scrollBottom: false });
      });
    });

    overlayEl?.querySelectorAll('[data-lvc-filler]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chunk = btn.dataset.lvcFiller || '';
        if (!chunk) return;
        const existing = overlayEl?.querySelector('#lvc-text-input')?.value || '';
        state.kbdOpen = true;
        render({ scrollBottom: false });
        const inp = overlayEl?.querySelector('#lvc-text-input');
        if (inp) {
          inp.value = existing ? `${existing.trim()} ${chunk}` : chunk;
          inp.focus();
        }
      });
    });

    overlayEl?.querySelector('#lvc-kbd-btn')?.addEventListener('click', () => {
      state.kbdOpen = !state.kbdOpen;
      render({ scrollBottom: false });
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
