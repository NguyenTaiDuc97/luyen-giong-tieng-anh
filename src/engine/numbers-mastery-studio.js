// USpeak Daily — Interactive Numbers & Figures Mastery Studio (v80)
// 3 tabs: (1) 48 Curated Drills across 6 levels with color-coded 3-digit chunks & Blind-Text mode,
// (2) 5 Golden Rules + Interactive 13/30..19/90 -teen vs -ty Sound Lab,
// (3) Live Any-Number Decoder + Endless Random Flash Number Trainer!

import {
  NUMBER_DRILL_CATEGORIES,
  NUMBER_GOLDEN_RULES,
  TEEN_VS_TY_PAIRS,
  decodeAnyNumberToEnglish,
  generateRandomNumberDrill,
} from '../data/numbers-mastery-pack.js';
import { scorePronunciation } from './scorer.js';
import { playMicStartChime, playPassFanfare, playFailTone } from './sfx.js';

const MASTERED_KEY = 'uspeak_numbers_mastered_v1';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadMastered() {
  try {
    const raw = JSON.parse(localStorage.getItem(MASTERED_KEY) || '[]');
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function saveMastered(setObj) {
  try {
    localStorage.setItem(MASTERED_KEY, JSON.stringify([...setObj]));
  } catch {}
}

function getAllItemsFlat() {
  return NUMBER_DRILL_CATEGORIES.flatMap((c) => c.items || []);
}

export function getNumbersMasterySummary() {
  const mastered = loadMastered();
  const total = getAllItemsFlat().length;
  return { masteredCount: mastered.size, totalCount: total };
}

export function openNumbersMasteryModal({
  speechEngine,
  initialTab = 'drill',
  onReward,
  onToast,
} = {}) {
  if (typeof document === 'undefined') return;

  const existing = document.getElementById('numbers-mastery-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'numbers-mastery-overlay';
  overlay.className = 'numlab-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Studio Luyện Đọc Số & Số Liệu Tiếng Anh');
  document.body.appendChild(overlay);

  const mastered = loadMastered();

  const state = {
    tab: initialTab || 'drill', // 'drill' | 'guide' | 'decoder'
    catIdx: 0,
    itemIdx: 0,
    hideWords: false,
    recording: false,
    interim: '',
    lastScore: null,
    // Decoder & Flash tab state
    decoderInput: '125,450',
    decoderResult: decodeAnyNumberToEnglish('125,450'),
    flashMode: 'mix',
    decoderHideWords: false,
    decoderScore: null,
  };

  function getActiveCategory() {
    return NUMBER_DRILL_CATEGORIES[state.catIdx] || NUMBER_DRILL_CATEGORIES[0];
  }

  function getActiveItem() {
    const cat = getActiveCategory();
    const list = cat.items || [];
    return list[Math.max(0, Math.min(list.length - 1, state.itemIdx))] || list[0];
  }

  function stopAudioAndMic() {
    state.recording = false;
    try { speechEngine?.stopSpeaking?.(); } catch {}
    try { speechEngine?.stopListening?.({ abort: true }); } catch {}
  }

  function closeModal() {
    stopAudioAndMic();
    overlay.remove();
  }

  function jumpToNextUnmastered() {
    const cat = getActiveCategory();
    const list = cat.items || [];
    for (let offset = 1; offset <= list.length; offset++) {
      const idx = (state.itemIdx + offset) % list.length;
      if (!mastered.has(list[idx].id)) {
        state.itemIdx = idx;
        state.lastScore = null;
        state.interim = '';
        render();
        return;
      }
    }
    // Current category mastered -> advance to next category with unmastered item
    for (let cOff = 1; cOff <= NUMBER_DRILL_CATEGORIES.length; cOff++) {
      const cIdx = (state.catIdx + cOff) % NUMBER_DRILL_CATEGORIES.length;
      const items = NUMBER_DRILL_CATEGORIES[cIdx].items || [];
      const uIdx = items.findIndex((it) => !mastered.has(it.id));
      if (uIdx >= 0) {
        state.catIdx = cIdx;
        state.itemIdx = uIdx;
        state.lastScore = null;
        state.interim = '';
        onToast?.(`🎉 Xong ${cat.shortTitle}! Chuyển sang ${NUMBER_DRILL_CATEGORIES[cIdx].title}`);
        render();
        return;
      }
    }
    state.itemIdx = (state.itemIdx + 1) % Math.max(1, list.length);
    state.lastScore = null;
    state.interim = '';
    render();
  }

  function renderChunkPills(chunks = [], hideSpoken = false) {
    if (!chunks.length) return '';
    return `
      <div class="numlab-chunks">
        ${chunks
          .map(
            (c) => `
          <div class="numlab-chunk chip-${esc(c.color || 'sky')}">
            <strong class="numlab-chunk-digits">${esc(c.digits)}</strong>
            <span class="numlab-chunk-spoken">${hideSpoken ? '•••' : esc(c.spoken || c.label || '')}</span>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  function renderScoreBanner(scoreObj) {
    if (!scoreObj) return '';
    const ok = scoreObj.overall >= 72;
    return `
      <div class="numlab-score-box ${ok ? 'pass' : 'retry'}">
        <div class="numlab-score-top">
          <span class="numlab-score-ring">${scoreObj.overall}%</span>
          <div style="flex:1; min-width:0;">
            <strong>${ok ? '✅ Đọc số rất chuẩn!' : '🎯 Gần chuẩn rồi — đọc lại rõ nhịp nhé!'}</strong>
            <div class="numlab-score-heard">Nghe được: "<em>${esc(scoreObj.bestTranscript || '—')}</em>"</div>
          </div>
        </div>
        ${
          Array.isArray(scoreObj.words) && scoreObj.words.length
            ? `<div class="numlab-word-strip">${scoreObj.words
                .map((w) => `<span class="numlab-w ${w.status}">${esc(w.display)}</span>`)
                .join('')}</div>`
            : ''
        }
      </div>
    `;
  }

  function renderDrillTab() {
    const cat = getActiveCategory();
    const item = getActiveItem();
    const isPassed = mastered.has(item.id);
    const isManual = speechEngine?.getMicStopMode?.() === 'manual';

    return `
      <div class="numlab-cat-strip">
        ${NUMBER_DRILL_CATEGORIES.map((c, idx) => {
          const doneCount = (c.items || []).filter((it) => mastered.has(it.id)).length;
          return `
            <button type="button" class="numlab-cat-chip ${idx === state.catIdx ? 'active' : ''}" data-num-cat="${idx}">
              ${c.icon} ${esc(c.shortTitle)} <small>${doneCount}/${c.items.length}</small>
            </button>
          `;
        }).join('')}
      </div>

      <div class="numlab-sub-dots">
        ${(cat.items || [])
          .map((it, idx) => {
            const p = mastered.has(it.id);
            return `<button type="button" class="numlab-dot ${idx === state.itemIdx ? 'active' : ''} ${p ? 'passed' : ''}" data-num-item="${idx}">#${idx + 1}${p ? ' ✓' : ''}</button>`;
          })
          .join('')}
      </div>

      <div class="numlab-stage">
        <div class="numlab-card">
          <div class="numlab-card-top">
            <span class="numlab-cat-kicker">${cat.icon} ${esc(cat.title)}</span>
            <button type="button" class="numlab-blind-btn ${state.hideWords ? 'on' : ''}" id="numlab-toggle-blind">
              ${state.hideWords ? '👀 Hiện chữ đọc' : '👁 Ẩn chữ luyện nhớ'}
            </button>
          </div>

          <div class="numlab-big-figure ${item.display.length > 20 ? 'sentence' : ''}">
            ${esc(item.display)}
          </div>

          ${renderChunkPills(item.chunks, state.hideWords)}

          <div class="numlab-spoken-box ${state.hideWords ? 'blurred' : ''}" data-peek-num="1">
            <div class="numlab-spoken-en">${esc(item.spoken)}</div>
            ${item.ipa ? `<div class="numlab-spoken-ipa">${esc(item.ipa)}</div>` : ''}
          </div>
          ${state.hideWords ? `<div class="numlab-peek-note">💡 Chạm vào khung mờ phía trên nếu anh cần liếc nhanh cách đọc</div>` : ''}

          <div class="numlab-vi-line">🇻🇳 ${esc(item.vi)} ${isPassed ? '<span class="numlab-pass-pill">✓ Đã thuộc</span>' : ''}</div>
          <div class="numlab-tip-line">💡 <strong>Mẹo đọc dễ:</strong> ${esc(item.tip)}</div>

          <div class="numlab-audio-row">
            <button type="button" class="numlab-audio-btn primary" id="numlab-play-normal">🔊 Nghe chuẩn</button>
            <button type="button" class="numlab-audio-btn" id="numlab-play-slow">🐢 Chậm 0.7x</button>
            <button type="button" class="numlab-audio-btn accent" id="numlab-next-item">✨ Số mới ›</button>
          </div>
        </div>

        ${renderScoreBanner(state.lastScore)}
      </div>

      <div class="numlab-dock">
        ${
          state.recording || state.interim
            ? `
              <div class="chat-live-transcript">
                <strong>${state.recording ? '🔴 Đang nói:' : '🎙 Vừa nói:'}</strong>
                <span id="numlab-live-text">${esc(
                  state.interim ||
                    (isManual
                      ? 'Đang thu (KHÔNG tự tắt · đọc xong chạm nút đỏ)...'
                      : 'Đang lắng nghe anh đọc số (nghỉ ~3s tự chấm · chạm nút đỏ chấm ngay)...')
                )}</span>
              </div>
            `
            : ''
        }
        <button type="button" class="numlab-mic-btn ${state.recording ? 'listening' : ''}" id="numlab-drill-mic">
          ${state.recording ? '⏹ Đang nghe · Chạm để chấm ngay' : '🎙 Bấm đọc số & chấm điểm'}
        </button>
      </div>
    `;
  }

  function renderGuideTab() {
    return `
      <div class="numlab-stage numlab-guide-scroll">
        <!-- Bảng so sánh -TEEN vs -TY có loa nghe đối chiếu trực tiếp -->
        <div class="numlab-guide-card highlight">
          <div class="numlab-guide-head">
            <strong>🔥 Bẫy số 1 của người Việt: -TEEN vs -TY</strong>
            <span class="numlab-tag">Bấm vào từng số để nghe</span>
          </div>
          <p class="numlab-guide-desc">
            <strong>13–19 (-TEEN)</strong>: Nhấn MẠNH & kéo dài ở cuối (thir-<strong>TEEN</strong>).<br/>
            <strong>30–90 (-TY)</strong>: Nhấn MẠNH ở đầu, đuôi T giọng Mỹ đọc nhẹ thành "đ" (<strong>THIR</strong>-dy, <strong>FOR</strong>-dy).
          </p>
          <div class="numlab-teen-grid">
            ${TEEN_VS_TY_PAIRS.map(
              (p) => `
              <div class="numlab-teen-row">
                <button type="button" class="numlab-pair-btn teen" data-num-speak="${esc(p.aWord)}">
                  <strong>${p.a}</strong>
                  <span>${esc(p.aStress)}</span>
                  <small>🔊</small>
                </button>
                <span class="numlab-vs">vs</span>
                <button type="button" class="numlab-pair-btn ty" data-num-speak="${esc(p.bWord)}">
                  <strong>${p.b}</strong>
                  <span>${esc(p.bStress)}</span>
                  <small>🔊</small>
                </button>
              </div>
            `
            ).join('')}
          </div>
        </div>

        ${NUMBER_GOLDEN_RULES.map(
          (r) => `
          <div class="numlab-guide-card">
            <div class="numlab-guide-head">
              <strong>${r.icon} ${esc(r.title)}</strong>
              <span class="numlab-tag">${esc(r.badge)}</span>
            </div>
            <p class="numlab-guide-desc">${esc(r.summary)}</p>
            ${
              r.visualDemo
                ? `
                <div class="numlab-demo-box">
                  <div class="numlab-demo-raw">${esc(r.visualDemo.raw)} <small>(${esc(r.visualDemo.vi)})</small></div>
                  ${renderChunkPills(r.visualDemo.chunks, false)}
                  <button type="button" class="numlab-speak-pill" data-num-speak="${esc(r.visualDemo.spoken)}">
                    🔊 Nghe đọc trọn số này
                  </button>
                </div>
              `
                : ''
            }
            ${
              r.cheatTable
                ? `
                <div class="numlab-cheat-table">
                  ${r.cheatTable
                    .map(
                      (row) => `
                    <button type="button" class="numlab-cheat-row" data-num-speak="${esc(row.en)}">
                      <strong class="numlab-cheat-fig">${esc(row.fig)}</strong>
                      <span class="numlab-cheat-en">${esc(row.en)}</span>
                      <span class="numlab-cheat-vi">${esc(row.vi)} 🔊</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              `
                : ''
            }
            ${
              r.examples
                ? `
                <div class="numlab-ex-list">
                  ${r.examples
                    .map(
                      (ex) => `
                    <button type="button" class="numlab-ex-row" data-num-speak="${esc(ex.spoken)}">
                      <div>
                        <strong class="numlab-ex-fig">${esc(ex.fig)}</strong>
                        <span class="numlab-ex-vi">(${esc(ex.vi)})</span>
                        <div class="numlab-ex-en">→ ${esc(ex.spoken)}</div>
                        <div class="numlab-ex-tip">💡 ${esc(ex.wrong)}</div>
                      </div>
                      <span class="numlab-ex-play">🔊</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              `
                : ''
            }
          </div>
        `
        ).join('')}
      </div>
    `;
  }

  function renderDecoderTab() {
    const res = state.decoderResult;
    const isManual = speechEngine?.getMicStopMode?.() === 'manual';
    const flashModes = [
      { id: 'mix', label: '🎲 Hỗn hợp' },
      { id: 'teen-ty', label: '⚡ 13–99' },
      { id: 'big', label: '🏦 Nghìn/Triệu' },
      { id: 'money', label: '💵 Tiền $' },
      { id: 'percent', label: '📊 % Thập phân' },
      { id: 'year-time', label: '📆 Năm/Giờ' },
      { id: 'ev-kpi', label: '🚗 EV/KPI' },
    ];

    return `
      <div class="numlab-stage">
        <div class="numlab-card">
          <div class="numlab-card-top">
            <span class="numlab-cat-kicker">⚡ Nhập bất kỳ số nào để tách cụm & nghe đọc</span>
          </div>
          <div class="numlab-decoder-form">
            <input
              type="text"
              id="numlab-decoder-input"
              class="numlab-input"
              value="${esc(state.decoderInput)}"
              placeholder="VD: 49900, $2.45M, 18.75%, -4.5%, 2027, 9:05 AM..."
            />
            <button type="button" class="numlab-audio-btn primary" id="numlab-decode-btn" style="flex:0 0 auto; padding:10px 14px;">Giải mã</button>
          </div>

          <div class="numlab-quick-chips" aria-label="Ví dụ nhanh">
            ${['$49,900', '125,450,800', '3.75%', '-4.5%', '$2.45M', '2027', '9:05 AM', '0912-345-678', '87.7 kWh']
              .map(
                (ex) =>
                  `<button type="button" class="numlab-quick-chip" data-dec-quick="${esc(ex)}">${esc(ex)}</button>`
              )
              .join('')}
          </div>

          <div class="numlab-flash-modes">
            ${flashModes
              .map(
                (m) =>
                  `<button type="button" class="numlab-cat-chip ${state.flashMode === m.id ? 'active' : ''}" data-flash-mode="${m.id}">${m.label}</button>`
              )
              .join('')}
          </div>

          ${
            res
              ? `
              <div class="numlab-decoder-result">
                <div class="numlab-card-top" style="margin-top:6px;">
                  <span class="numlab-tag">${esc(res.categoryLabel)}</span>
                  <button type="button" class="numlab-blind-btn ${state.decoderHideWords ? 'on' : ''}" id="numlab-dec-blind">
                    ${state.decoderHideWords ? '👀 Hiện chữ' : '👁 Ẩn chữ đoán'}
                  </button>
                </div>

                <div class="numlab-big-figure">${esc(res.raw)}</div>
                ${renderChunkPills(res.chunks, state.decoderHideWords)}

                <div class="numlab-spoken-box ${state.decoderHideWords ? 'blurred' : ''}" data-peek-num="1">
                  <div class="numlab-spoken-en">${esc(res.spokenText)}</div>
                </div>
                <div class="numlab-tip-line">💡 ${esc(res.tip)}</div>

                <div class="numlab-audio-row">
                  <button type="button" class="numlab-audio-btn primary" id="numlab-dec-play">🔊 Nghe chuẩn</button>
                  <button type="button" class="numlab-audio-btn" id="numlab-dec-slow">🐢 Chậm 0.7x</button>
                  <button type="button" class="numlab-audio-btn accent" id="numlab-flash-roll">🎲 Tung số mới</button>
                </div>
              </div>
            `
              : `<div class="numlab-tip-line">Anh nhập thử: <strong>49900</strong>, <strong>$2.4M</strong>, <strong>3.75%</strong>, <strong>1997</strong>, <strong>9:05 AM</strong> hoặc <strong>0912345678</strong> nhé!</div>`
          }
        </div>

        ${renderScoreBanner(state.decoderScore)}
      </div>

      <div class="numlab-dock">
        ${
          state.recording || state.interim
            ? `
              <div class="chat-live-transcript">
                <strong>${state.recording ? '🔴 Đang nói:' : '🎙 Vừa nói:'}</strong>
                <span id="numlab-live-text">${esc(
                  state.interim ||
                    (isManual
                      ? 'Đang thu (KHÔNG tự tắt · đọc xong chạm nút đỏ)...'
                      : 'Đang lắng nghe anh đọc số (nghỉ ~3s tự chấm · chạm nút đỏ chấm ngay)...')
                )}</span>
              </div>
            `
            : ''
        }
        <button type="button" class="numlab-mic-btn ${state.recording ? 'listening' : ''}" id="numlab-dec-mic" ${res ? '' : 'disabled'}>
          ${state.recording ? '⏹ Đang nghe · Chạm chấm ngay' : '🎙 Đọc thử số này & chấm điểm'}
        </button>
      </div>
    `;
  }

  function startMicForTarget(targetSpoken, { onPassed } = {}) {
    if (state.recording) {
      try { speechEngine?.stopListening?.({ abort: false }); } catch {}
      state.recording = false;
      render();
      return;
    }
    if (!speechEngine?.startListening) {
      onToast?.('🎙 Trình duyệt chưa hỗ trợ Micro — anh nghe mẫu và đọc nhẩm theo nhé!');
      return;
    }
    try { speechEngine.stopSpeaking?.(); } catch {}
    state.recording = true;
    state.interim = '';
    try { playMicStartChime(); } catch {}
    render();

    speechEngine.startListening({
      fastMode: true,
      silenceMs: 2800,
      onInterim: (rawTxt) => {
        const txt = typeof rawTxt === 'string' ? rawTxt : String(rawTxt?.transcript || '');
        state.interim = txt;
        const liveEl = overlay.querySelector('#numlab-live-text');
        if (liveEl && txt) liveEl.textContent = txt;
      },
      onResult: (res) => {
        state.recording = false;
        const scored = scorePronunciation(targetSpoken, res?.transcript || '', res?.alternatives || []);
        if (state.tab === 'decoder') {
          state.decoderScore = scored;
        } else {
          state.lastScore = scored;
        }
        if (scored.overall >= 72) {
          try { playPassFanfare(); } catch {}
          onPassed?.(scored);
        } else {
          try { playFailTone(); } catch {}
        }
        render();
      },
      onError: (msg) => {
        state.recording = false;
        onToast?.(msg || '🎙 Chưa nghe rõ giọng anh — thử lại nhé!');
        render();
      },
      onEnd: () => {
        if (state.recording) {
          state.recording = false;
          render();
        }
      },
    });
  }

  function bindEvents() {
    overlay.querySelector('#numlab-close-btn')?.addEventListener('click', closeModal);

    overlay.querySelector('#numlab-mic-mode-btn')?.addEventListener('click', () => {
      const next = speechEngine?.toggleMicStopMode?.();
      onToast?.(
        next === 'manual'
          ? '✋ Đã bật Mic: Tự dừng — nói xong chạm nút Đỏ để chấm!'
          : '⏱ Đã bật Mic: Thông minh (~3s tự chấm)!'
      );
      render();
    });

    overlay.querySelectorAll('[data-numlab-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAudioAndMic();
        state.tab = btn.dataset.numlabTab;
        state.interim = '';
        render();
      });
    });

    overlay.querySelectorAll('[data-num-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAudioAndMic();
        state.catIdx = Number(btn.dataset.numCat) || 0;
        state.itemIdx = 0;
        state.lastScore = null;
        state.interim = '';
        render();
      });
    });

    overlay.querySelectorAll('[data-num-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAudioAndMic();
        state.itemIdx = Number(btn.dataset.numItem) || 0;
        state.lastScore = null;
        state.interim = '';
        render();
      });
    });

    overlay.querySelector('#numlab-toggle-blind')?.addEventListener('click', () => {
      state.hideWords = !state.hideWords;
      render();
    });

    overlay.querySelectorAll('[data-peek-num]').forEach((el) => {
      el.addEventListener('click', () => el.classList.toggle('blurred'));
    });

    overlay.querySelector('#numlab-play-normal')?.addEventListener('click', () => {
      const item = getActiveItem();
      if (item?.spoken) speechEngine?.speak?.(item.spoken, { rate: 0.96 });
    });

    overlay.querySelector('#numlab-play-slow')?.addEventListener('click', () => {
      const item = getActiveItem();
      if (item?.spoken) speechEngine?.speak?.(item.spoken, { rate: 0.72 });
    });

    overlay.querySelector('#numlab-next-item')?.addEventListener('click', () => {
      stopAudioAndMic();
      jumpToNextUnmastered();
    });

    overlay.querySelector('#numlab-drill-mic')?.addEventListener('click', () => {
      const item = getActiveItem();
      if (!item) return;
      startMicForTarget(item.spoken, {
        onPassed: (scored) => {
          const isNew = !mastered.has(item.id);
          mastered.add(item.id);
          saveMastered(mastered);
          onReward?.({ xp: isNew ? 20 : 10, gems: isNew ? 1 : 0, label: `Đọc số ${item.display}` });
          onToast?.(`🎉 Chuẩn ${scored.overall}%! ${isNew ? '+20 XP · +1 💎' : '+10 XP'}`);
        },
      });
    });

    // Guide tab speak buttons
    overlay.querySelectorAll('[data-num-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = btn.dataset.numSpeak;
        if (text) speechEngine?.speak?.(text, { rate: 0.9 });
      });
    });

    // Decoder & Flash tab handlers
    const runDecode = (speakAfter = false) => {
      const inp = overlay.querySelector('#numlab-decoder-input');
      const val = (inp?.value ?? state.decoderInput).trim();
      state.decoderInput = val;
      state.decoderResult = decodeAnyNumberToEnglish(val);
      state.decoderScore = null;
      render();
      if (speakAfter && state.decoderResult?.spokenText) {
        speechEngine?.speak?.(state.decoderResult.spokenText, { rate: 0.92 });
      }
    };

    overlay.querySelector('#numlab-decode-btn')?.addEventListener('click', () => runDecode(true));
    overlay.querySelector('#numlab-decoder-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runDecode(true);
      }
    });

    overlay.querySelectorAll('[data-dec-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.decQuick || '';
        if (!val) return;
        state.decoderInput = val;
        state.decoderResult = decodeAnyNumberToEnglish(val);
        state.decoderScore = null;
        render();
        if (state.decoderResult?.spokenText) {
          speechEngine?.speak?.(state.decoderResult.spokenText, { rate: 0.92 });
        }
      });
    });

    overlay.querySelectorAll('[data-flash-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.flashMode = btn.dataset.flashMode || 'mix';
        const rolled = generateRandomNumberDrill(state.flashMode);
        if (rolled) {
          state.decoderInput = rolled.raw;
          state.decoderResult = rolled;
          state.decoderScore = null;
        }
        render();
      });
    });

    overlay.querySelector('#numlab-dec-blind')?.addEventListener('click', () => {
      state.decoderHideWords = !state.decoderHideWords;
      render();
    });

    overlay.querySelector('#numlab-dec-play')?.addEventListener('click', () => {
      if (state.decoderResult?.spokenText) speechEngine?.speak?.(state.decoderResult.spokenText, { rate: 0.95 });
    });

    overlay.querySelector('#numlab-dec-slow')?.addEventListener('click', () => {
      if (state.decoderResult?.spokenText) speechEngine?.speak?.(state.decoderResult.spokenText, { rate: 0.7 });
    });

    overlay.querySelector('#numlab-flash-roll')?.addEventListener('click', () => {
      stopAudioAndMic();
      const rolled = generateRandomNumberDrill(state.flashMode);
      if (rolled) {
        state.decoderInput = rolled.raw;
        state.decoderResult = rolled;
        state.decoderScore = null;
        state.interim = '';
      }
      render();
    });

    overlay.querySelector('#numlab-dec-mic')?.addEventListener('click', () => {
      if (!state.decoderResult?.spokenText) return;
      startMicForTarget(state.decoderResult.spokenText, {
        onPassed: (scored) => {
          onReward?.({ xp: 15, gems: 1, label: `Phản xạ đọc số ${state.decoderResult.raw}` });
          onToast?.(`🔥 Phản xạ số chuẩn ${scored.overall}%! +15 XP · +1 💎`);
        },
      });
    });
  }

  function render() {
    const totalCount = getAllItemsFlat().length;
    const isManual = speechEngine?.getMicStopMode?.() === 'manual';

    overlay.innerHTML = `
      <div class="numlab-shell">
        <div class="numlab-header">
          <div class="numlab-head-top">
            <button type="button" class="chat-studio-back" id="numlab-close-btn">← Đóng</button>
            <div class="numlab-head-copy">
              <strong>🔢 Luyện Đọc Số & Số Liệu</strong>
              <span>Quen mặt số · Đọc mượt 1 giây · 🎯 ${mastered.size}/${totalCount}</span>
            </div>
            <button
              type="button"
              class="chat-tool-chip ${isManual ? 'active' : ''}"
              id="numlab-mic-mode-btn"
              style="padding:4px 8px; font-size:10.5px; flex-shrink:0;"
            >
              ${isManual ? '✋ Tự dừng' : '⏱ Mic: 3s'}
            </button>
          </div>
          <div class="numlab-tabs" role="tablist">
            <button type="button" class="numlab-tab ${state.tab === 'drill' ? 'active' : ''}" data-numlab-tab="drill">🎯 Luyện 48 số</button>
            <button type="button" class="numlab-tab ${state.tab === 'guide' ? 'active' : ''}" data-numlab-tab="guide">🧠 Mẹo & 13/30</button>
            <button type="button" class="numlab-tab ${state.tab === 'decoder' ? 'active' : ''}" data-numlab-tab="decoder">⚡ Giải mã & Tung số</button>
          </div>
        </div>

        ${state.tab === 'guide' ? renderGuideTab() : state.tab === 'decoder' ? renderDecoderTab() : renderDrillTab()}
      </div>
    `;

    bindEvents();
  }

  render();
}
