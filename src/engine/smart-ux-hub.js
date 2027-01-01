// USpeak, HuaSpeak & RuSpeak — Smart UX Quick Launcher Bar, Reading Comfort Scale (A-/A+)
// & Universal Instant Phrase/Situation Finder Modal (v67)
// Eliminates mobile scroll fatigue: 1 tap for Driving, 2-Min Boost, Live AI Call, or Instant Search across all content!
import { getAllEnProPhrases } from '../data/pro-curriculum-pack.js';
import { getAllZhProPhrases } from '../zh/data/pro-curriculum-zh-pack.js';
import { getAllRuProPhrases } from '../ru/data/curriculum-ru.js';
import {
  FLUENCY_432_PROMPTS,
  NEWS_RETELL_BRIEFS,
  TEXTBOOK_VS_NATIVE,
} from '../data/natural-fluency-pack.js';
import {
  LIVE_CALL_TOPICS_EN,
  LIVE_CALL_TOPICS_RU,
  LIVE_CALL_TOPICS_ZH,
} from '../data/live-call-topics.js';
import { saveToReflexVault } from './reflex-brain.js';
import { recordSrsAttempt } from './pro-studio-ui.js';
import { dispatchFlowAction } from './ai-learning-coach.js';

const FONT_SCALE_KEY = 'uspeak_ux_font_scale_v1';
const SCALE_LEVELS = ['md', 'lg', 'xl']; // 100% | 108% | 116%

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normSearch(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function getSavedFontScale() {
  try {
    const v = localStorage.getItem(FONT_SCALE_KEY);
    if (SCALE_LEVELS.includes(v)) return v;
  } catch {}
  return 'md';
}

export function applySavedFontScale(scale = null) {
  const target = SCALE_LEVELS.includes(scale) ? scale : getSavedFontScale();
  try {
    localStorage.setItem(FONT_SCALE_KEY, target);
  } catch {}
  if (typeof document !== 'undefined' && document.body) {
    document.body.classList.remove('ux-font-lg', 'ux-font-xl');
    if (target === 'lg') document.body.classList.add('ux-font-lg');
    if (target === 'xl') document.body.classList.add('ux-font-xl');
  }
  return target;
}

export function cycleFontScale() {
  const cur = getSavedFontScale();
  const next = SCALE_LEVELS[(SCALE_LEVELS.indexOf(cur) + 1) % SCALE_LEVELS.length];
  return applySavedFontScale(next);
}

/**
 * Compact 1-tap Mood/Time UX Bar right at top of Today Hub (zero scrolling needed!).
 */
export function renderSmartUxBarHtml(lang = 'en') {
  const scale = getSavedFontScale();
  const scaleLbl = scale === 'xl' ? 'A++' : scale === 'lg' ? 'A+' : 'A';
  const placeholder =
    lang === 'zh'
      ? '🔍 Tra nhanh câu, tình huống HSK, khẩu ngữ…'
      : lang === 'ru'
        ? '🔍 Tra nhanh câu Tiếng Nga, tình huống…'
        : '🔍 Tra nhanh câu, tình huống EV, đàm phán, du lịch…';

  return `
    <div class="ux-quick-hub" data-ux-lang="${lang}">
      <div class="ux-search-trigger-row">
        <button type="button" class="ux-search-pill-btn" data-open-ux-search="${lang}">
          <span>${placeholder}</span>
        </button>
        <button
          type="button"
          class="ux-font-toggle-btn ${scale !== 'md' ? 'active' : ''}"
          data-ux-cycle-font="1"
          title="Đổi cỡ chữ dễ đọc trên điện thoại (Chuẩn / To / Rất to)"
          aria-label="Đổi cỡ chữ"
        >${scaleLbl}</button>
      </div>
      <div class="ux-mood-strip" role="group" aria-label="Chọn nhanh chế độ học">
        ${lang === 'en' ? `<button type="button" class="ux-mood-chip ux-mood-num" data-open-numbers-lab="en">🔢 Đọc số</button>` : ''}
        <button type="button" class="ux-mood-chip ux-mood-boss" data-open-boss-arena="${lang}">⚔️ Đấu Boss</button>
        <button type="button" class="ux-mood-chip ux-mood-hot" data-open-addictive-feed="${lang}">⚡ Lướt 60s</button>
        <button type="button" class="ux-mood-chip ux-mood-drama" data-open-drama-studio="${lang}">🎭 Nhập vai 1-1</button>
        <button type="button" class="ux-mood-chip" data-ai-flow-action="commute-packs">🚗 Lái xe</button>
        <button type="button" class="ux-mood-chip" data-ai-flow-action="fluency-native">🗣 Bản xứ</button>
        <button type="button" class="ux-mood-chip" data-ai-flow-action="live-call">🎙 Gọi AI</button>
      </div>
    </div>
  `;
}

function buildSearchCorpus(lang = 'en') {
  const items = [];
  const proList =
    lang === 'zh'
      ? getAllZhProPhrases()
      : lang === 'ru'
        ? getAllRuProPhrases()
        : getAllEnProPhrases();

  for (const p of proList) {
    items.push({
      id: p.id || `pro-${items.length}`,
      cat: 'pro',
      catLabel: `📚 ${p.packTitle || 'Thực chiến'}`,
      text: p.text,
      phonetic: p.ipa || p.pinyin || p.phonetic || '',
      vi: p.vi || '',
      tip: p.vietTip || p.chunk || '',
      searchHay: normSearch(`${p.text} ${p.vi} ${p.packTitle} ${p.chunk} ${p.vietTip}`),
    });
  }

  for (const tvn of TEXTBOOK_VS_NATIVE[lang] || []) {
    items.push({
      id: tvn.id,
      cat: 'native',
      catLabel: `🗣 Bản xứ · ${tvn.tag || ''}`,
      text: tvn.native,
      phonetic: tvn.phonetic || '',
      vi: tvn.vi || '',
      tip: `Thay cho sách vở: "${tvn.textbook}"`,
      searchHay: normSearch(`${tvn.native} ${tvn.textbook} ${tvn.vi} ${tvn.tag} ${tvn.noteVi}`),
    });
  }

  const calls =
    lang === 'zh' ? LIVE_CALL_TOPICS_ZH : lang === 'ru' ? LIVE_CALL_TOPICS_RU : LIVE_CALL_TOPICS_EN;
  for (const c of calls || []) {
    items.push({
      id: `call-${c.id}`,
      cat: 'call',
      catLabel: `📞 Gọi AI · ${c.icon || ''} ${c.label}`,
      text: c.opener?.text || c.label,
      phonetic: c.opener?.phonetic || '',
      vi: c.opener?.vi || c.label,
      tip: 'Chạm "Vào Gọi AI" để đối thoại trực tiếp chủ đề này!',
      action: 'live-call',
      topicId: c.id,
      searchHay: normSearch(`${c.label} ${c.opener?.text} ${c.opener?.vi}`),
    });
  }

  for (const f of FLUENCY_432_PROMPTS[lang] || []) {
    items.push({
      id: f.id,
      cat: 'fluency',
      catLabel: `⏱ 4-3-2 · ${f.level || ''}`,
      text: f.title,
      phonetic: (f.chunks || []).join(' · '),
      vi: f.question || '',
      tip: 'Mở Studio 4-3-2 (60s→45s→30s)',
      action: 'fluency-432',
      searchHay: normSearch(`${f.title} ${f.question} ${(f.chunks || []).join(' ')} ${(f.outlineVi || []).join(' ')}`),
    });
  }

  for (const b of NEWS_RETELL_BRIEFS[lang] || []) {
    items.push({
      id: b.id,
      cat: 'fluency',
      catLabel: `📰 Bản tin · ${b.level || ''}`,
      text: b.title,
      phonetic: '',
      vi: b.viSummary || '',
      tip: 'Mở Nghe mù & Tóm tắt bản tin',
      action: 'fluency-retell',
      searchHay: normSearch(`${b.title} ${b.viSummary} ${b.audioText}`),
    });
  }

  return items;
}

const QUICK_TAGS = {
  en: ['EV', 'đàm phán', 'cà phê', 'từ chối', 'họp', 'sân bay', 'AI', 'nối âm'],
  zh: ['HSK 7', 'HSK 8', 'HSK 9', 'công sở', 'đàm phán', 'trà', 'khẩu ngữ', 'từ chối'],
  ru: ['cà phê', 'chào', 'giá', 'khách sạn', 'họp'],
};

/**
 * Opens the Universal Instant Phrase & Situation Finder Modal across all modules.
 */
export function openUniversalSearchModal({ lang = 'en', speechEngine = null, onToast = null } = {}) {
  if (typeof document === 'undefined') return;
  const overlayId = `ux-universal-search-${lang}`;
  let el = document.getElementById(overlayId);
  if (!el) {
    el = document.createElement('div');
    el.id = overlayId;
    el.className = 'f432-overlay hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Tìm nhanh câu giao tiếp & tình huống');
    document.body.appendChild(el);
  }

  const corpus = buildSearchCorpus(lang);
  const state = {
    query: '',
    cat: 'all', // all | pro | native | call | fluency
    savedIds: new Set(),
  };

  const close = () => {
    try { speechEngine?.stopSpeaking?.(); } catch {}
    el.classList.add('hidden');
  };

  const getFiltered = () => {
    const q = normSearch(state.query);
    return corpus
      .filter((it) => {
        if (state.cat !== 'all' && it.cat !== state.cat) return false;
        if (!q) return true;
        return it.searchHay.includes(q);
      })
      .slice(0, 28);
  };

  const renderResults = () => {
    const listEl = el.querySelector('#ux-search-results');
    const countEl = el.querySelector('#ux-search-count');
    if (!listEl) return;
    const rows = getFiltered();
    if (countEl) {
      countEl.textContent = state.query
        ? `Tìm thấy ${rows.length} kết quả khớp "${state.query}"`
        : `Kho tổng hợp ${corpus.length} mẫu câu & tình huống (hiện ${rows.length} mục nổi bật)`;
    }
    if (!rows.length) {
      listEl.innerHTML = `<div class="ux-search-empty">Không thấy cụm khớp "${esc(state.query)}" — thử từ khóa ngắn hơn (VD: đàm phán, cà phê, AI, sân bay) nhé!</div>`;
      return;
    }

    listEl.innerHTML = rows
      .map((r, i) => {
        const isSaved = state.savedIds.has(r.id);
        return `
          <div class="ux-search-card">
            <div class="ux-search-card-top">
              <span class="f432-badge soft">${esc(r.catLabel)}</span>
              <div class="ux-search-acts">
                <button type="button" class="f432-mini-btn" data-ux-say="${esc(r.text)}" title="Nghe chuẩn">🔊</button>
                <button type="button" class="f432-mini-btn" data-ux-say-slow="${esc(r.text)}" title="Nghe chậm">🐢</button>
                ${
                  r.action
                    ? `<button type="button" class="ux-go-action-btn" data-ux-launch="${esc(r.action)}">▶ Luyện</button>`
                    : `<button type="button" class="f432-save-btn ${isSaved ? 'saved' : ''}" data-ux-save-idx="${i}">${isSaved ? '✓' : '⭐'}</button>`
                }
              </div>
            </div>
            <div class="ux-search-main">${esc(r.text)}</div>
            ${r.phonetic ? `<div class="f432-pinyin">${esc(r.phonetic)}</div>` : ''}
            ${r.vi ? `<div class="ux-search-vi">🇻🇳 ${esc(r.vi)}</div>` : ''}
            ${r.tip ? `<div class="ux-search-tip">💡 ${esc(r.tip)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-ux-say]').forEach((b) => {
      b.addEventListener('click', () => {
        try { speechEngine?.stopSpeaking?.(); } catch {}
        speechEngine?.speak?.(b.dataset.uxSay, { rate: 1.0 });
      });
    });
    listEl.querySelectorAll('[data-ux-say-slow]').forEach((b) => {
      b.addEventListener('click', () => {
        try { speechEngine?.stopSpeaking?.(); } catch {}
        speechEngine?.speak?.(b.dataset.uxSaySlow, { rate: 0.8 });
      });
    });
    listEl.querySelectorAll('[data-ux-launch]').forEach((b) => {
      b.addEventListener('click', () => {
        const act = b.dataset.uxLaunch;
        close();
        if (act) dispatchFlowAction(lang, act);
      });
    });
    listEl.querySelectorAll('[data-ux-save-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = rows[Number(b.dataset.uxSaveIdx)];
        if (!item) return;
        const sid = `ux-${lang}-${item.id}`;
        saveToReflexVault(lang, {
          id: sid,
          text: item.text,
          phonetic: item.phonetic,
          vi: item.vi || item.text,
          viInput: item.vi || '',
          tier: 'vip',
          tierLabel: item.catLabel,
          vietTip: item.tip || '',
        });
        recordSrsAttempt(lang, { id: sid, text: item.text, phonetic: item.phonetic, vi: item.vi, vietTip: item.tip }, 62);
        state.savedIds.add(item.id);
        try { onToast?.('⭐ Đã lưu vào Kho VIP · Tắm Nghe & Sổ SRS!'); } catch {}
        renderResults();
      });
    });
  };

  const tags = QUICK_TAGS[lang] || QUICK_TAGS.en;
  el.innerHTML = `
    <div class="f432-modal ux-search-modal">
      <div class="f432-header">
        <div>
          <strong>🔍 Tra Nhanh Tình Huống & Câu Bản Xứ</strong>
          <span class="f432-head-sub">Tìm tức thì trong toàn bộ ${corpus.length} mẫu câu, Gọi AI, 4-3-2 & Bản tin</span>
        </div>
        <button type="button" class="f432-close" id="ux-search-close" aria-label="Đóng">✕</button>
      </div>

      <div class="ux-search-controls">
        <input
          type="search"
          id="ux-search-input"
          class="text-input ux-search-input"
          placeholder="Gõ tình huống tiếng Việt hoặc từ khóa (VD: đàm phán, cà phê, AI)..."
          autocomplete="off"
        />
        <div class="ux-quick-tags">
          ${tags.map((t) => `<button type="button" class="ux-qtag-chip" data-ux-qtag="${esc(t)}">#${esc(t)}</button>`).join('')}
        </div>
        <div class="ux-cat-tabs">
          <button type="button" class="ux-cat-tab active" data-ux-cat="all">Tất cả</button>
          <button type="button" class="ux-cat-tab" data-ux-cat="pro">📚 Thực chiến</button>
          <button type="button" class="ux-cat-tab" data-ux-cat="native">🗣 Bản xứ</button>
          <button type="button" class="ux-cat-tab" data-ux-cat="call">📞 Gọi AI</button>
          <button type="button" class="ux-cat-tab" data-ux-cat="fluency">⏱ 4-3-2/Tin</button>
        </div>
        <div class="ux-search-count" id="ux-search-count"></div>
      </div>

      <div class="f432-body ux-search-results" id="ux-search-results"></div>
    </div>
  `;

  el.classList.remove('hidden');
  el.querySelector('#ux-search-close')?.addEventListener('click', close);
  el.onclick = (e) => {
    if (e.target === el) close();
  };

  const inp = el.querySelector('#ux-search-input');
  inp?.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderResults();
  });

  el.querySelectorAll('[data-ux-qtag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.query = btn.dataset.uxQtag || '';
      if (inp) inp.value = state.query;
      renderResults();
    });
  });

  el.querySelectorAll('[data-ux-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cat = btn.dataset.uxCat || 'all';
      el.querySelectorAll('[data-ux-cat]').forEach((b) => b.classList.toggle('active', b === btn));
      renderResults();
    });
  });

  renderResults();
  setTimeout(() => inp?.focus(), 60);
}
