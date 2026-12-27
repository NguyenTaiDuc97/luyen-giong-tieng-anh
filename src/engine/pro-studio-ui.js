// USpeak & HuaSpeak — Pro Studio Upgrade Suite
// Includes:
// 1. Studio Audio 2.0: 0.75x–1.15x Speed Bar, A/B Compare (Model <-> User <-> Model), Car/Commute Hands-Free Mode
// 2. Real-World Curriculum Explorer with Phrase Chunks & Vietnamese Pronunciation Tips
// 3. 1-Tap 5-Minute Guided Session (Warmup -> Shadowing + A/B -> Reflex) & Smart SRS Mistake Deck
// 4. Real Acoustic DSP Engine (YIN F0 Pitch/Tone Contour + High-Freq Ending Sound Detector)
import { analyzeRecordingAudio, renderAcousticReportHtml } from './acoustic-dsp.js';

const SRS_INTERVAL_DAYS = [0, 1, 3, 7, 14];
const SPEED_OPTIONS = [0.75, 0.9, 1.0, 1.15];

function escHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function srsKey(lang) {
  return lang === 'zh' ? 'huaspeak_srs_deck_v1' : 'uspeak_srs_deck_v1';
}

function speedKey(lang) {
  return lang === 'zh' ? 'huaspeak_pro_speed_v1' : 'uspeak_pro_speed_v1';
}

export function getSavedProSpeed(lang) {
  try {
    const val = parseFloat(localStorage.getItem(speedKey(lang)));
    if (SPEED_OPTIONS.includes(val)) return val;
  } catch {}
  return lang === 'zh' ? 0.9 : 1.0;
}

export function saveProSpeed(lang, val) {
  try {
    localStorage.setItem(speedKey(lang), String(val));
  } catch {}
}

export function loadSrsDeck(lang) {
  try {
    const raw = localStorage.getItem(srsKey(lang));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSrsDeck(lang, list) {
  try {
    localStorage.setItem(srsKey(lang), JSON.stringify(list.slice(0, 80)));
  } catch {}
}

export function isItemInSrs(lang, id) {
  return loadSrsDeck(lang).some((x) => x.id === id);
}

export function toggleSrsStar(lang, item) {
  const deck = loadSrsDeck(lang);
  const idx = deck.findIndex((x) => x.id === item.id);
  if (idx >= 0) {
    deck.splice(idx, 1);
    saveSrsDeck(lang, deck);
    return false;
  }
  deck.unshift({
    id: item.id,
    text: item.text,
    phonetic: item.ipa || item.pinyin || '',
    vi: item.vi || '',
    chunk: item.chunk || '',
    vietTip: item.vietTip || '',
    level: 0,
    lastScore: null,
    nextReviewAt: Date.now(),
    updatedAt: Date.now(),
    starred: true,
  });
  saveSrsDeck(lang, deck);
  return true;
}

export function recordSrsAttempt(lang, item, score) {
  const deck = loadSrsDeck(lang);
  const idx = deck.findIndex((x) => x.id === item.id);
  const now = Date.now();
  const DAY = 24 * 60 * 60 * 1000;

  if (score < 80) {
    // Automatically add or reset to level 0 (review today)
    const entry = {
      id: item.id,
      text: item.text,
      phonetic: item.ipa || item.pinyin || item.phonetic || '',
      vi: item.vi || '',
      chunk: item.chunk || '',
      vietTip: item.vietTip || '',
      level: 0,
      lastScore: score,
      nextReviewAt: now,
      updatedAt: now,
      starred: idx >= 0 ? Boolean(deck[idx].starred) : false,
    };
    if (idx >= 0) deck[idx] = entry;
    else deck.unshift(entry);
    saveSrsDeck(lang, deck);
    return { added: true, promoted: false, level: 0 };
  }

  if (idx >= 0) {
    const nextLevel = Math.min(SRS_INTERVAL_DAYS.length - 1, (deck[idx].level || 0) + 1);
    const days = SRS_INTERVAL_DAYS[nextLevel];
    deck[idx] = {
      ...deck[idx],
      level: nextLevel,
      lastScore: score,
      nextReviewAt: now + days * DAY,
      updatedAt: now,
    };
    saveSrsDeck(lang, deck);
    return { added: false, promoted: true, level: nextLevel, nextDays: days };
  }
  return { added: false, promoted: false, level: null };
}

export function getDueSrsItems(lang) {
  const now = Date.now();
  return loadSrsDeck(lang).filter((x) => (x.nextReviewAt || 0) <= now);
}

function quickScoreSpeech(lang, spoken, target) {
  const s = String(spoken || '').trim();
  const t = String(target || '').trim();
  if (!s || !t) return { score: 0, matched: 0, total: 1 };

  if (lang === 'zh') {
    const cleanZh = (str) => str.replace(/[^\u4e00-\u9fff]/g, '');
    const sChars = [...cleanZh(s)];
    const tChars = [...cleanZh(t)];
    if (!tChars.length) return { score: 75, matched: 0, total: 1 };
    const sPool = [...sChars];
    let matched = 0;
    for (const ch of tChars) {
      const i = sPool.indexOf(ch);
      if (i >= 0) {
        matched += 1;
        sPool.splice(i, 1);
      }
    }
    const ratio = matched / tChars.length;
    const score = Math.min(99, Math.max(35, Math.round(ratio * 100)));
    return { score, matched, total: tChars.length };
  }

  const normWords = (str) =>
    str
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
  const sWords = normWords(s);
  const tWords = normWords(t);
  if (!tWords.length) return { score: 75, matched: 0, total: 1 };
  const sSet = new Set(sWords);
  let matched = 0;
  for (const w of tWords) {
    if (sSet.has(w)) matched += 1;
  }
  const ratio = matched / tWords.length;
  const score = Math.min(99, Math.max(35, Math.round(ratio * 100)));
  return { score, matched, total: tWords.length };
}

/**
 * Renders the Pro Studio Quick Dock right on the Today Hub (both EN & ZH).
 */
export function renderProStudioDockHtml(lang) {
  const isZh = lang === 'zh';
  const deck = loadSrsDeck(lang);
  const due = getDueSrsItems(lang);
  const srsBadge = due.length > 0 ? `${due.length} cần ôn` : `${deck.length} câu`;

  return `
    <div class="pro-studio-dock" data-pro-lang="${lang}">
      <button type="button" class="pro-five-min-hero" data-pro-action="open-five-min">
        <div class="pro-five-min-left">
          <span class="pro-five-min-pill">⚡ 1 CHẠM · 3 CHẶNG</span>
          <strong class="pro-five-min-title">${isZh ? 'Học Nhanh 5 Phút Cùng Cô Linh' : 'Học Nhanh 5 Phút Chuẩn Studio'}</strong>
          <span class="pro-five-min-sub">1p Nghe nóng máy → 2p Nhại giọng A/B → 2p Phản xạ</span>
        </div>
        <span class="pro-five-min-go">Bắt đầu ›</span>
      </button>

      <div class="pro-quick-trio">
        <button type="button" class="pro-quick-tile" data-pro-action="open-commute">
          <span class="pro-quick-ic">🎧</span>
          <strong>Tắm Nghe</strong>
          <span>Rảnh tay · Lái xe</span>
        </button>
        <button type="button" class="pro-quick-tile" data-pro-action="open-srs">
          <span class="pro-quick-ic">⭐</span>
          <strong>Sổ Ôn SRS</strong>
          <span class="${due.length > 0 ? 'pro-due-hot' : ''}">${srsBadge}</span>
        </button>
        <button type="button" class="pro-quick-tile" data-pro-action="open-packs">
          <span class="pro-quick-ic">📚</span>
          <strong>Thực Chiến</strong>
          <span>${isZh ? 'HSK 1–3 · Mẹo Việt' : 'EV · Quản lý'}</span>
        </button>
      </div>
    </div>
  `;
}

/**
 * Creates a self-contained Pro Studio modal controller bound to the app's speech engine & data packs.
 */
export function createProStudioController({ lang, speechEngine, packs, allPhrases, onSessionReward, onToast }) {
  const isZh = lang === 'zh';
  let overlayEl = null;
  let speed = getSavedProSpeed(lang);
  let commuteRunning = false;
  let commuteTimer = null;
  let commuteCountdownTimer = null;
  let activeListenCancel = null;

  function ensureOverlay() {
    if (overlayEl && document.body.contains(overlayEl)) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.id = `pro-studio-overlay-${lang}`;
    overlayEl.className = 'modal-backdrop pro-modal-backdrop hidden';
    overlayEl.addEventListener('click', (e) => {
      if (e.target === overlayEl) {
        close();
        return;
      }
      const wordBtn = e.target?.closest?.('[data-acoustic-speak]');
      if (wordBtn) {
        const w = wordBtn.dataset.acousticSpeak;
        if (w) speechEngine.speak(w, { rate: 0.85 });
      }
    });
    document.body.appendChild(overlayEl);
    return overlayEl;
  }

  function stopEverything() {
    commuteRunning = false;
    if (commuteTimer) { clearTimeout(commuteTimer); commuteTimer = null; }
    if (commuteCountdownTimer) { clearInterval(commuteCountdownTimer); commuteCountdownTimer = null; }
    if (activeListenCancel) {
      try { activeListenCancel(); } catch {}
      activeListenCancel = null;
    }
    try { speechEngine.stopSpeaking(); } catch {}
    try { speechEngine.stopListening(); } catch {}
  }

  function close() {
    stopEverything();
    if (overlayEl) {
      overlayEl.classList.add('hidden');
      overlayEl.innerHTML = '';
    }
  }

  function renderSpeedBar() {
    return `
      <div class="pro-speed-bar" role="group" aria-label="Tốc độ giọng đọc">
        <span class="pro-speed-lbl">Tốc độ:</span>
        ${SPEED_OPTIONS.map(
          (v) => `<button type="button" class="pro-speed-chip ${speed === v ? 'active' : ''}" data-pro-speed="${v}">${v}x</button>`
        ).join('')}
      </div>
    `;
  }

  function bindSpeedBar(container, onSpeedChanged) {
    container.querySelectorAll('[data-pro-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = parseFloat(btn.dataset.proSpeed);
        if (!Number.isFinite(val)) return;
        speed = val;
        saveProSpeed(lang, val);
        container.querySelectorAll('[data-pro-speed]').forEach((b) => {
          b.classList.toggle('active', parseFloat(b.dataset.proSpeed) === val);
        });
        if (typeof onSpeedChanged === 'function') onSpeedChanged(val);
      });
    });
  }

  function startMicCapture({ targetText, pinyin = '', onLive, onDone }) {
    try { speechEngine.stopSpeaking(); } catch {}
    let finished = false;
    const finish = async (transcript, recordingUrl) => {
      if (finished) return;
      finished = true;
      activeListenCancel = null;
      const scored = quickScoreSpeech(lang, transcript, targetText);
      const acousticReport = await analyzeRecordingAudio({
        blob: speechEngine.lastRecordingBlob || null,
        url: recordingUrl || speechEngine.lastRecordingUrl || null,
        lang,
        targetText,
        pinyin,
        spokenText: transcript || '',
      });
      const finalScore = acousticReport?.overallScore ?? scored.score;
      onDone({
        transcript: transcript || '',
        recordingUrl: recordingUrl || speechEngine.lastRecordingUrl || null,
        ...scored,
        score: finalScore,
        acousticReport,
      });
    };

    const started = speechEngine.startListening({
      onInterim: (txt) => onLive && onLive(txt),
      onResult: (res) => {
        const text = typeof res === 'string' ? res : res?.transcript || res?.finalTranscript || '';
        const recUrl = (typeof res === 'object' && res?.recordingUrl) || speechEngine.lastRecordingUrl || null;
        finish(text, recUrl);
      },
      onEnd: (res) => {
        const text = typeof res === 'string' ? res : res?.transcript || res?.finalTranscript || '';
        const recUrl = (typeof res === 'object' && res?.recordingUrl) || speechEngine.lastRecordingUrl || null;
        finish(text, recUrl);
      },
      onError: () => finish('', speechEngine.lastRecordingUrl || null),
    });

    activeListenCancel = () => {
      try { speechEngine.stopListening(); } catch {}
    };
    return started;
  }

  // ==================== 1. HỌC NHANH 5 PHÚT (1-TAP GUIDED FLOW) ====================
  function openFiveMinFlow() {
    stopEverything();
    const host = ensureOverlay();
    host.classList.remove('hidden');

    // Pick 3 rotating phrases based on day of year
    const daySeed = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
    const total = allPhrases.length;
    const picked = [0, 1, 2].map((i) => allPhrases[(daySeed * 3 + i) % total]);

    const flow = {
      stage: 0, // 0: Warmup (2 câu), 1: Shadowing + A/B (1 câu), 2: Reflex (1 câu), 3: Summary
      listening: false,
      liveText: '',
      shadowResult: null,
      reflexResult: null,
      abStatus: '',
    };

    const render = () => {
      const steps = ['1. Nghe nóng máy', '2. Nhại giọng A/B', '3. Phản xạ nhanh'];
      const p0 = picked[0];
      const p1 = picked[1];
      const p2 = picked[2];

      let bodyHtml = '';
      if (flow.stage === 0) {
        bodyHtml = `
          <div class="pro-stage-card">
            <span class="pro-stage-kicker">CHẶNG 1 / 3 · NGHE LÀM NÓNG (1 PHÚT)</span>
            <h3 class="pro-stage-title">Nghe kỹ nhịp điệu & cụm từ đắt giá</h3>
            ${renderSpeedBar()}
            <div class="pro-warmup-list">
              ${[p0, p1].map((item, idx) => `
                <div class="pro-phrase-box">
                  <div class="pro-phrase-top">
                    <span class="pro-chunk-tag">🎯 ${escHtml(item.chunk)}</span>
                    <button type="button" class="pro-icon-btn" data-pro-speak-idx="${idx}">🔊 Nghe mẫu</button>
                  </div>
                  <p class="pro-phrase-main">${escHtml(item.text)}</p>
                  <p class="pro-phrase-phonetic">${escHtml(item.ipa || item.pinyin || '')}</p>
                  <p class="pro-phrase-vi">${escHtml(item.vi)}</p>
                  <div class="pro-viet-tip"><strong>🇻🇳 Mẹo người Việt:</strong> ${escHtml(item.vietTip)}</div>
                </div>
              `).join('')}
            </div>
            <button type="button" class="btn btn-primary pro-full-btn" id="pro-next-stage-btn">Sang Chặng 2: Nhại giọng Studio ›</button>
          </div>
        `;
      } else if (flow.stage === 1) {
        const res = flow.shadowResult;
        bodyHtml = `
          <div class="pro-stage-card">
            <span class="pro-stage-kicker">CHẶNG 2 / 3 · NHẠI GIỌNG STUDIO & SO SÁNH A/B (2 PHÚT)</span>
            <h3 class="pro-stage-title">Nghe mẫu rồi bấm Mic đọc đuổi theo</h3>
            ${renderSpeedBar()}
            <div class="pro-phrase-box highlight">
              <div class="pro-phrase-top">
                <span class="pro-chunk-tag">🎯 ${escHtml(p1.chunk)}</span>
                <button type="button" class="pro-icon-btn" id="pro-shadow-listen">🔊 Nghe mẫu</button>
              </div>
              <p class="pro-phrase-main">${escHtml(p1.text)}</p>
              <p class="pro-phrase-phonetic">${escHtml(p1.ipa || p1.pinyin || '')}</p>
              <p class="pro-phrase-vi">${escHtml(p1.vi)}</p>
              <div class="pro-viet-tip"><strong>🇻🇳 Mẹo người Việt:</strong> ${escHtml(p1.vietTip)}</div>
            </div>

            <div class="pro-mic-panel">
              <button type="button" class="pro-mic-btn ${flow.listening ? 'recording' : ''}" id="pro-shadow-mic">
                ${flow.listening ? '⏹ Đang nghe... bấm để chốt' : '🎙 Bấm nói câu này ngay'}
              </button>
              ${flow.liveText ? `<p class="pro-live-heard">Đang nghe: “${escHtml(flow.liveText)}”</p>` : ''}
            </div>

            ${res ? `
              <div class="pro-score-card ${res.score >= 80 ? 'good' : 'retry'}">
                <div class="pro-score-row">
                  <strong>${res.score}/100 điểm</strong>
                  <span>${res.score >= 80 ? '🔥 Phát âm rất chuẩn!' : '⭐ Đã tự động lưu vào Sổ Ôn SRS'}</span>
                </div>
                ${res.transcript ? `<p class="pro-heard-small">App nghe được: “${escHtml(res.transcript)}”</p>` : ''}
                <div class="pro-ab-row">
                  <button type="button" class="pro-ab-btn" id="pro-shadow-ab">
                    🔁 ${flow.abStatus || 'So sánh A/B (Mẫu ↔ Giọng mình)'}
                  </button>
                </div>
                ${renderAcousticReportHtml(res.acousticReport)}
              </div>
            ` : ''}

            <button type="button" class="btn btn-primary pro-full-btn" id="pro-next-stage-btn">
              ${res ? 'Sang Chặng 3: Phản xạ tình huống ›' : 'Bỏ qua sang Chặng 3 ›'}
            </button>
          </div>
        `;
      } else if (flow.stage === 2) {
        const res = flow.reflexResult;
        bodyHtml = `
          <div class="pro-stage-card">
            <span class="pro-stage-kicker">CHẶNG 3 / 3 · PHẢN XẠ TÌNH HUỐNG (2 PHÚT)</span>
            <h3 class="pro-stage-title">${isZh ? 'Người bản xứ hỏi chị:' : 'Đối tác hỏi anh:'}</h3>
            <div class="pro-partner-bubble">
              <p>“${escHtml(p2.promptQuestion)}”</p>
              <button type="button" class="pro-icon-btn" id="pro-reflex-ask">🔊 Nghe câu hỏi</button>
            </div>
            <div class="pro-phrase-box">
              <span class="pro-chunk-tag">💡 Gợi ý trả lời chuẩn: ${escHtml(p2.chunk)}</span>
              <p class="pro-phrase-main">${escHtml(p2.text)}</p>
              <p class="pro-phrase-phonetic">${escHtml(p2.ipa || p2.pinyin || '')}</p>
              <p class="pro-phrase-vi">${escHtml(p2.vi)}</p>
            </div>

            <div class="pro-mic-panel">
              <button type="button" class="pro-mic-btn ${flow.listening ? 'recording' : ''}" id="pro-reflex-mic">
                ${flow.listening ? '⏹ Đang nghe... bấm để chốt' : '🎙 Bật miệng trả lời ngay'}
              </button>
              ${flow.liveText ? `<p class="pro-live-heard">Đang nghe: “${escHtml(flow.liveText)}”</p>` : ''}
            </div>

            ${res ? `
              <div class="pro-score-card ${res.score >= 80 ? 'good' : 'retry'}">
                <div class="pro-score-row">
                  <strong>${res.score}/100 điểm</strong>
                  <span>${res.score >= 80 ? '✨ Phản xạ cực mượt!' : '⭐ Đã lưu vào Sổ Ôn SRS để nhắc lại'}</span>
                </div>
                <div class="pro-ab-row">
                  <button type="button" class="pro-ab-btn" id="pro-reflex-ab">
                    🔁 ${flow.abStatus || 'So sánh A/B (Mẫu ↔ Giọng mình)'}
                  </button>
                </div>
                ${renderAcousticReportHtml(res.acousticReport)}
              </div>
            ` : ''}

            <button type="button" class="btn btn-primary pro-full-btn" id="pro-finish-flow-btn">
              Hoàn thành phiên 5 phút 🎉
            </button>
          </div>
        `;
      } else {
        const scores = [flow.shadowResult?.score, flow.reflexResult?.score].filter((x) => typeof x === 'number');
        const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 88;
        const dueCount = getDueSrsItems(lang).length;
        bodyHtml = `
          <div class="pro-summary-card">
            <div class="pro-summary-trophy">🏆</div>
            <h3>Hoàn thành Phiên 5 Phút Studio!</h3>
            <p>Tuyệt vời! ${isZh ? 'Chị' : 'Anh'} đã khởi động tai nghe, nhại giọng và phản xạ trọn vẹn 3 chặng.</p>
            <div class="pro-summary-stats">
              <div><strong>${avg}</strong><span>Điểm TB</span></div>
              <div><strong>+45 XP</strong><span>Thưởng phiên</span></div>
              <div><strong>${dueCount}</strong><span>Câu Sổ SRS</span></div>
            </div>
            <div class="pro-summary-actions">
              <button type="button" class="btn btn-primary pro-full-btn" id="pro-summary-done">Về trang Hôm nay</button>
              ${dueCount > 0 ? `<button type="button" class="btn btn-secondary pro-full-btn" id="pro-summary-srs">⭐ Ôn ngay ${dueCount} câu Sổ SRS</button>` : ''}
            </div>
          </div>
        `;
      }

      host.innerHTML = `
        <div class="elsa-journey-modal-host">
          <div class="elsa-journey-sheet elsa-voice-sheet pro-sheet">
            <button type="button" class="elsa-sheet-close" id="pro-close-btn" aria-label="Đóng">✕</button>
            <h2 class="elsa-sheet-title">⚡ Học Nhanh 5 Phút</h2>
            ${flow.stage < 3 ? `
              <div class="pro-stepper">
                ${steps.map((lbl, i) => `<span class="pro-step-pill ${i === flow.stage ? 'active' : i < flow.stage ? 'done' : ''}">${lbl}</span>`).join('')}
              </div>
            ` : ''}
            ${bodyHtml}
          </div>
        </div>
      `;

      host.querySelector('#pro-close-btn')?.addEventListener('click', close);
      bindSpeedBar(host);

      if (flow.stage === 0) {
        host.querySelectorAll('[data-pro-speak-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const item = [p0, p1][Number(btn.dataset.proSpeakIdx)];
            if (item) speechEngine.speak(item.text, { rate: speed });
          });
        });
        host.querySelector('#pro-next-stage-btn')?.addEventListener('click', () => {
          speechEngine.stopSpeaking();
          flow.stage = 1;
          flow.liveText = '';
          render();
        });
      } else if (flow.stage === 1) {
        host.querySelector('#pro-shadow-listen')?.addEventListener('click', () => {
          speechEngine.speak(p1.text, { rate: speed });
        });
        host.querySelector('#pro-shadow-mic')?.addEventListener('click', () => {
          if (flow.listening) {
            speechEngine.stopListening();
            return;
          }
          flow.listening = true;
          flow.liveText = '';
          render();
          startMicCapture({
            targetText: p1.text,
            pinyin: p1.pinyin || '',
            onLive: (txt) => {
              flow.liveText = txt;
              const liveEl = host.querySelector('.pro-live-heard');
              if (liveEl) liveEl.textContent = `Đang nghe: “${txt}”`;
            },
            onDone: (res) => {
              flow.listening = false;
              flow.shadowResult = res;
              recordSrsAttempt(lang, p1, res.score);
              render();
            },
          });
        });
        host.querySelector('#pro-shadow-ab')?.addEventListener('click', () => {
          const recUrl = flow.shadowResult?.recordingUrl || speechEngine.lastRecordingUrl;
          speechEngine.playABCompare(p1.text, recUrl, {
            rate: speed,
            onStage: (st) => {
              const map = { 'model-1': 'Đang phát Mẫu 1...', user: 'Đang phát Giọng mình...', 'model-2': 'Đang phát Mẫu 2...', done: '' };
              flow.abStatus = map[st] || '';
              const btn = host.querySelector('#pro-shadow-ab');
              if (btn) btn.textContent = `🔁 ${flow.abStatus || 'So sánh A/B (Mẫu ↔ Giọng mình)'}`;
            },
          });
        });
        host.querySelector('#pro-next-stage-btn')?.addEventListener('click', () => {
          stopEverything();
          flow.stage = 2;
          flow.liveText = '';
          flow.abStatus = '';
          render();
        });
      } else if (flow.stage === 2) {
        host.querySelector('#pro-reflex-ask')?.addEventListener('click', () => {
          speechEngine.speak(p2.promptQuestion, { rate: speed });
        });
        host.querySelector('#pro-reflex-mic')?.addEventListener('click', () => {
          if (flow.listening) {
            speechEngine.stopListening();
            return;
          }
          flow.listening = true;
          flow.liveText = '';
          render();
          startMicCapture({
            targetText: p2.text,
            pinyin: p2.pinyin || '',
            onLive: (txt) => {
              flow.liveText = txt;
              const liveEl = host.querySelector('.pro-live-heard');
              if (liveEl) liveEl.textContent = `Đang nghe: “${txt}”`;
            },
            onDone: (res) => {
              flow.listening = false;
              flow.reflexResult = res;
              recordSrsAttempt(lang, p2, res.score);
              render();
            },
          });
        });
        host.querySelector('#pro-reflex-ab')?.addEventListener('click', () => {
          const recUrl = flow.reflexResult?.recordingUrl || speechEngine.lastRecordingUrl;
          speechEngine.playABCompare(p2.text, recUrl, {
            rate: speed,
            onStage: (st) => {
              const map = { 'model-1': 'Đang phát Mẫu 1...', user: 'Đang phát Giọng mình...', 'model-2': 'Đang phát Mẫu 2...', done: '' };
              flow.abStatus = map[st] || '';
              const btn = host.querySelector('#pro-reflex-ab');
              if (btn) btn.textContent = `🔁 ${flow.abStatus || 'So sánh A/B (Mẫu ↔ Giọng mình)'}`;
            },
          });
        });
        host.querySelector('#pro-finish-flow-btn')?.addEventListener('click', () => {
          stopEverything();
          flow.stage = 3;
          if (typeof onSessionReward === 'function') onSessionReward(45);
          render();
        });
      } else {
        host.querySelector('#pro-summary-done')?.addEventListener('click', close);
        host.querySelector('#pro-summary-srs')?.addEventListener('click', () => openSrsDeckModal());
      }
    };

    render();
  }

  // ==================== 2. TẮM NGHE RẢNH TAY (CAR / COMMUTE MODE) ====================
  function openCommuteMode() {
    stopEverything();
    const host = ensureOverlay();
    host.classList.remove('hidden');

    let source = 'packs'; // 'packs' | 'srs'
    let pauseSec = 3;
    let index = 0;
    let countdownText = 'Bấm ▶ để bắt đầu tắm nghe nối tiếp';

    const getQueue = () => {
      if (source === 'srs') {
        const d = loadSrsDeck(lang);
        if (d.length) return d;
      }
      return allPhrases;
    };

    const runStep = async () => {
      if (!commuteRunning) return;
      const queue = getQueue();
      if (!queue.length) return;
      const item = queue[index % queue.length];
      countdownText = '🔊 Đang đọc giọng mẫu Studio...';
      updateLiveCard();

      await speechEngine.speak(item.text, { rate: speed });
      if (!commuteRunning) return;

      let left = pauseSec;
      countdownText = `🗣 Đến lượt ${isZh ? 'chị' : 'anh'} nhại theo (${left}s)...`;
      updateLiveCard();

      commuteCountdownTimer = setInterval(() => {
        left -= 1;
        if (left > 0 && commuteRunning) {
          countdownText = `🗣 Đến lượt ${isZh ? 'chị' : 'anh'} nhại theo (${left}s)...`;
          const stEl = host.querySelector('#pro-commute-status');
          if (stEl) stEl.textContent = countdownText;
        }
      }, 1000);

      commuteTimer = setTimeout(() => {
        if (commuteCountdownTimer) { clearInterval(commuteCountdownTimer); commuteCountdownTimer = null; }
        if (!commuteRunning) return;
        index = (index + 1) % queue.length;
        render();
        runStep();
      }, pauseSec * 1000);
    };

    const updateLiveCard = () => {
      const stEl = host.querySelector('#pro-commute-status');
      if (stEl) stEl.textContent = countdownText;
    };

    const render = () => {
      const queue = getQueue();
      const item = queue[index % queue.length] || allPhrases[0];
      const srsCount = loadSrsDeck(lang).length;

      host.innerHTML = `
        <div class="elsa-journey-modal-host">
          <div class="elsa-journey-sheet elsa-voice-sheet pro-sheet">
            <button type="button" class="elsa-sheet-close" id="pro-close-btn" aria-label="Đóng">✕</button>
            <h2 class="elsa-sheet-title">🎧 Tắm Nghe Rảnh Tay</h2>
            <p class="elsa-sub-hint">Tự động đọc nối tiếp & chừa nhịp để nhại theo khi đang lái xe hoặc đi bộ</p>

            <div class="pro-segment-row">
              <button type="button" class="pro-seg-btn ${source === 'packs' ? 'active' : ''}" data-src="packs">📚 Thực chiến (${allPhrases.length})</button>
              <button type="button" class="pro-seg-btn ${source === 'srs' ? 'active' : ''}" data-src="srs" ${srsCount ? '' : 'disabled'}>⭐ Sổ Ôn SRS (${srsCount})</button>
            </div>

            ${renderSpeedBar()}

            <div class="pro-speed-bar">
              <span class="pro-speed-lbl">Nghỉ nhại theo:</span>
              ${[2, 3, 4].map((s) => `<button type="button" class="pro-speed-chip ${pauseSec === s ? 'active' : ''}" data-pause="${s}">${s} giây</button>`).join('')}
            </div>

            <div class="pro-commute-stage">
              <span class="pro-commute-counter">Câu ${(index % queue.length) + 1} / ${queue.length}</span>
              <p class="pro-commute-main">${escHtml(item.text)}</p>
              <p class="pro-phrase-phonetic">${escHtml(item.ipa || item.pinyin || item.phonetic || '')}</p>
              <p class="pro-phrase-vi">${escHtml(item.vi)}</p>
              <div class="pro-commute-status" id="pro-commute-status">${escHtml(countdownText)}</div>
            </div>

            <div class="pro-commute-controls">
              <button type="button" class="pro-big-ctrl" id="pro-cm-prev" aria-label="Câu trước">⏮</button>
              <button type="button" class="pro-big-ctrl play ${commuteRunning ? 'active' : ''}" id="pro-cm-toggle">
                ${commuteRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu nghe'}
              </button>
              <button type="button" class="pro-big-ctrl" id="pro-cm-next" aria-label="Câu tiếp">⏭</button>
            </div>
          </div>
        </div>
      `;

      host.querySelector('#pro-close-btn')?.addEventListener('click', close);
      bindSpeedBar(host);

      host.querySelectorAll('[data-src]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopEverything();
          source = btn.dataset.src;
          index = 0;
          countdownText = 'Bấm ▶ để bắt đầu tắm nghe nối tiếp';
          render();
        });
      });

      host.querySelectorAll('[data-pause]').forEach((btn) => {
        btn.addEventListener('click', () => {
          pauseSec = Number(btn.dataset.pause) || 3;
          host.querySelectorAll('[data-pause]').forEach((b) => b.classList.toggle('active', Number(b.dataset.pause) === pauseSec));
        });
      });

      host.querySelector('#pro-cm-prev')?.addEventListener('click', () => {
        const wasRunning = commuteRunning;
        stopEverything();
        index = (index - 1 + queue.length) % queue.length;
        render();
        if (wasRunning) { commuteRunning = true; render(); runStep(); }
      });

      host.querySelector('#pro-cm-next')?.addEventListener('click', () => {
        const wasRunning = commuteRunning;
        stopEverything();
        index = (index + 1) % queue.length;
        render();
        if (wasRunning) { commuteRunning = true; render(); runStep(); }
      });

      host.querySelector('#pro-cm-toggle')?.addEventListener('click', () => {
        if (commuteRunning) {
          stopEverything();
          countdownText = 'Đã tạm dừng — bấm ▶ để nghe tiếp';
          render();
        } else {
          commuteRunning = true;
          render();
          runStep();
        }
      });
    };

    render();
  }

  // ==================== 3. SỔ ÔN CÂU SAI THÔNG MINH (SRS DECK) ====================
  function openSrsDeckModal() {
    stopEverything();
    const host = ensureOverlay();
    host.classList.remove('hidden');

    let activeIdx = 0;
    let listening = false;
    let lastResult = null;
    let abStatus = '';

    const render = () => {
      const deck = loadSrsDeck(lang);
      const due = getDueSrsItems(lang);
      const list = due.length ? due : deck;
      if (activeIdx >= list.length) activeIdx = 0;
      const cur = list[activeIdx];

      host.innerHTML = `
        <div class="elsa-journey-modal-host">
          <div class="elsa-journey-sheet elsa-voice-sheet pro-sheet">
            <button type="button" class="elsa-sheet-close" id="pro-close-btn" aria-label="Đóng">✕</button>
            <h2 class="elsa-sheet-title">⭐ Sổ Ôn Câu Sai Thông Minh</h2>
            <p class="elsa-sub-hint">Chu kỳ nhớ vĩnh viễn: Hôm nay → +1 ngày → +3 ngày → +7 ngày</p>

            ${!list.length ? `
              <div class="pro-empty-box">
                <p>Chưa có câu nào trong Sổ Ôn SRS!</p>
                <span>Bất kỳ câu nào nói dưới 80 điểm hoặc bấm ⭐ trong Gói Thực Chiến sẽ tự động lưu vào đây.</span>
                <button type="button" class="btn btn-primary pro-full-btn" id="pro-open-packs-from-srs">📚 Mở Gói Thực Chiến để chọn câu</button>
              </div>
            ` : `
              <div class="pro-srs-bar">
                <span>Đến hạn hôm nay: <strong>${due.length}</strong> · Tổng kho: <strong>${deck.length}</strong></span>
                <span class="pro-srs-lvl">Cấp nhớ ${cur.level || 0}/4</span>
              </div>
              ${renderSpeedBar()}

              <div class="pro-phrase-box highlight">
                <div class="pro-phrase-top">
                  <span class="pro-chunk-tag">Câu ${activeIdx + 1}/${list.length}${cur.lastScore != null ? ` · Lần trước ${cur.lastScore}đ` : ''}</span>
                  <button type="button" class="pro-icon-btn" id="pro-srs-listen">🔊 Nghe mẫu</button>
                </div>
                <p class="pro-phrase-main">${escHtml(cur.text)}</p>
                ${cur.phonetic ? `<p class="pro-phrase-phonetic">${escHtml(cur.phonetic)}</p>` : ''}
                ${cur.vi ? `<p class="pro-phrase-vi">${escHtml(cur.vi)}</p>` : ''}
                ${cur.vietTip ? `<div class="pro-viet-tip"><strong>🇻🇳 Mẹo người Việt:</strong> ${escHtml(cur.vietTip)}</div>` : ''}
              </div>

              <div class="pro-mic-panel">
                <button type="button" class="pro-mic-btn ${listening ? 'recording' : ''}" id="pro-srs-mic">
                  ${listening ? '⏹ Đang nghe... bấm để chốt' : '🎙 Nói lại để lên cấp nhớ'}
                </button>
              </div>

              ${lastResult ? `
                <div class="pro-score-card ${lastResult.score >= 80 ? 'good' : 'retry'}">
                  <div class="pro-score-row">
                    <strong>${lastResult.score}/100 điểm</strong>
                    <span>${lastResult.score >= 80 ? `✅ Lên cấp nhớ! Hẹn ôn lại sau ${lastResult.nextDays || 1} ngày` : '🔁 Nói thêm 1 lần để đạt ≥ 80đ nhé'}</span>
                  </div>
                  <div class="pro-ab-row">
                    <button type="button" class="pro-ab-btn" id="pro-srs-ab">
                      🔁 ${abStatus || 'So sánh A/B (Mẫu ↔ Giọng mình)'}
                    </button>
                  </div>
                  ${renderAcousticReportHtml(lastResult.acousticReport)}
                </div>
              ` : ''}

              <div class="pro-srs-nav">
                <button type="button" class="btn btn-secondary" id="pro-srs-prev">‹ Câu trước</button>
                <button type="button" class="btn btn-secondary" id="pro-srs-remove">🗑 Xóa câu này</button>
                <button type="button" class="btn btn-secondary" id="pro-srs-next">Câu tiếp ›</button>
              </div>
            `}
          </div>
        </div>
      `;

      host.querySelector('#pro-close-btn')?.addEventListener('click', close);
      bindSpeedBar(host);
      host.querySelector('#pro-open-packs-from-srs')?.addEventListener('click', () => openProCurriculumModal());

      if (!cur) return;

      host.querySelector('#pro-srs-listen')?.addEventListener('click', () => {
        speechEngine.speak(cur.text, { rate: speed });
      });

      host.querySelector('#pro-srs-mic')?.addEventListener('click', () => {
        if (listening) {
          speechEngine.stopListening();
          return;
        }
        listening = true;
        render();
        startMicCapture({
          targetText: cur.text,
          pinyin: cur.phonetic || '',
          onDone: (res) => {
            listening = false;
            const srsOutcome = recordSrsAttempt(lang, cur, res.score);
            lastResult = { ...res, nextDays: srsOutcome.nextDays };
            render();
          },
        });
      });

      host.querySelector('#pro-srs-ab')?.addEventListener('click', () => {
        const recUrl = lastResult?.recordingUrl || speechEngine.lastRecordingUrl;
        speechEngine.playABCompare(cur.text, recUrl, {
          rate: speed,
          onStage: (st) => {
            const map = { 'model-1': 'Đang phát Mẫu 1...', user: 'Đang phát Giọng mình...', 'model-2': 'Đang phát Mẫu 2...', done: '' };
            abStatus = map[st] || '';
            const btn = host.querySelector('#pro-srs-ab');
            if (btn) btn.textContent = `🔁 ${abStatus || 'So sánh A/B (Mẫu ↔ Giọng mình)'}`;
          },
        });
      });

      host.querySelector('#pro-srs-prev')?.addEventListener('click', () => {
        lastResult = null;
        activeIdx = (activeIdx - 1 + list.length) % list.length;
        render();
      });
      host.querySelector('#pro-srs-next')?.addEventListener('click', () => {
        lastResult = null;
        activeIdx = (activeIdx + 1) % list.length;
        render();
      });
      host.querySelector('#pro-srs-remove')?.addEventListener('click', () => {
        toggleSrsStar(lang, cur);
        lastResult = null;
        render();
      });
    };

    render();
  }

  // ==================== 4. KHO THỰC CHIẾN & MẸO SỬA LỖI NGƯỜI VIỆT ====================
  function openProCurriculumModal() {
    stopEverything();
    const host = ensureOverlay();
    host.classList.remove('hidden');

    let selectedPackId = packs[0]?.id;
    let activeMicPhraseId = null;
    const resultsById = new Map();

    const render = () => {
      const pack = packs.find((p) => p.id === selectedPackId) || packs[0];

      host.innerHTML = `
        <div class="elsa-journey-modal-host">
          <div class="elsa-journey-sheet elsa-voice-sheet pro-sheet">
            <button type="button" class="elsa-sheet-close" id="pro-close-btn" aria-label="Đóng">✕</button>
            <h2 class="elsa-sheet-title">📚 ${isZh ? 'Gói Thực Chiến HSK 1–3' : 'Gói Thực Chiến Quản Lý & EV'}</h2>
            <p class="elsa-sub-hint">Học theo cụm phản xạ + Mẹo sửa lỗi phát âm riêng cho người Việt</p>

            <div class="pro-pack-tabs">
              ${packs.map((p) => `
                <button type="button" class="pro-pack-tab ${p.id === pack.id ? 'active' : ''}" data-pack-id="${p.id}">
                  <span>${p.icon}</span> ${escHtml(p.badge)}
                </button>
              `).join('')}
            </div>

            ${renderSpeedBar()}

            <div class="pro-pack-head">
              <strong>${pack.icon} ${escHtml(pack.title)}</strong>
              <span>${escHtml(pack.subtitle)}</span>
            </div>

            <div class="pro-phrase-list">
              ${pack.phrases.map((item) => {
                const starred = isItemInSrs(lang, item.id);
                const res = resultsById.get(item.id);
                const isRec = activeMicPhraseId === item.id;
                return `
                  <div class="pro-phrase-box">
                    <div class="pro-phrase-top">
                      <span class="pro-chunk-tag">🎯 ${escHtml(item.chunk)}</span>
                      <button type="button" class="pro-star-btn ${starred ? 'active' : ''}" data-star-id="${item.id}" title="Lưu vào Sổ Ôn SRS">
                        ${starred ? '⭐ Đã lưu' : '☆ Lưu ôn'}
                      </button>
                    </div>
                    <p class="pro-phrase-main">${escHtml(item.text)}</p>
                    <p class="pro-phrase-phonetic">${escHtml(item.ipa || item.pinyin || '')}</p>
                    <p class="pro-phrase-vi">${escHtml(item.vi)}</p>
                    <div class="pro-viet-tip"><strong>🇻🇳 Mẹo người Việt:</strong> ${escHtml(item.vietTip)}</div>
                    <div class="pro-phrase-actions">
                      <button type="button" class="pro-icon-btn" data-speak-id="${item.id}">🔊 Nghe mẫu</button>
                      <button type="button" class="pro-icon-btn mic ${isRec ? 'recording' : ''}" data-mic-id="${item.id}">
                        ${isRec ? '⏹ Dừng' : '🎙 Nói thử'}
                      </button>
                      ${res ? `<button type="button" class="pro-icon-btn ab" data-ab-id="${item.id}">🔁 A/B (${res.score}đ)</button>` : ''}
                    </div>
                    ${res?.acousticReport ? renderAcousticReportHtml(res.acousticReport) : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;

      host.querySelector('#pro-close-btn')?.addEventListener('click', close);
      bindSpeedBar(host);

      host.querySelectorAll('[data-pack-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedPackId = btn.dataset.packId;
          render();
        });
      });

      host.querySelectorAll('[data-speak-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = pack.phrases.find((p) => p.id === btn.dataset.speakId);
          if (item) speechEngine.speak(item.text, { rate: speed });
        });
      });

      host.querySelectorAll('[data-star-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = pack.phrases.find((p) => p.id === btn.dataset.starId);
          if (!item) return;
          const nowStarred = toggleSrsStar(lang, item);
          if (typeof onToast === 'function') {
            onToast(nowStarred ? '⭐ Đã lưu vào Sổ Ôn SRS!' : 'Đã gỡ khỏi Sổ Ôn SRS');
          }
          render();
        });
      });

      host.querySelectorAll('[data-mic-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = pack.phrases.find((p) => p.id === btn.dataset.micId);
          if (!item) return;
          if (activeMicPhraseId === item.id) {
            speechEngine.stopListening();
            return;
          }
          activeMicPhraseId = item.id;
          render();
          startMicCapture({
            targetText: item.text,
            pinyin: item.pinyin || '',
            onDone: (res) => {
              activeMicPhraseId = null;
              resultsById.set(item.id, res);
              recordSrsAttempt(lang, item, res.score);
              render();
            },
          });
        });
      });

      host.querySelectorAll('[data-ab-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = pack.phrases.find((p) => p.id === btn.dataset.abId);
          const res = resultsById.get(btn.dataset.abId);
          if (item) speechEngine.playABCompare(item.text, res?.recordingUrl || speechEngine.lastRecordingUrl, { rate: speed });
        });
      });
    };

    render();
  }

  function handleAction(action) {
    if (action === 'open-five-min') return openFiveMinFlow();
    if (action === 'open-commute') return openCommuteMode();
    if (action === 'open-srs') return openSrsDeckModal();
    if (action === 'open-packs') return openProCurriculumModal();
  }

  return {
    handleAction,
    openFiveMinFlow,
    openCommuteMode,
    openSrsDeckModal,
    openProCurriculumModal,
    close,
  };
}
