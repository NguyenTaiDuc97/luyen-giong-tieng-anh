// HuaSpeak Daily — Hướng Dẫn Viết Từ Vựng Mới & Luyện Bút Thuận Chữ Hán (Ô Điền 米字格) cho Vi
// Tích hợp HanziWriter (9.500+ chữ Hán Giản Thể HSK 1–9) + Bảng đồ nét Canvas offline dự phòng!

const HANZI_WRITER_CDN = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js';
let hwLoadPromise = null;

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadHanziWriterLib() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.HanziWriter) return Promise.resolve(window.HanziWriter);
  if (hwLoadPromise) return hwLoadPromise;
  hwLoadPromise = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = HANZI_WRITER_CDN;
    script.async = true;
    script.onload = () => resolve(window.HanziWriter || null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
    setTimeout(() => resolve(window.HanziWriter || null), 6000);
  });
  return hwLoadPromise;
}

function extractHanziChars(str) {
  return [...String(str || '').replace(/[^\u4e00-\u9fff]/g, '')];
}

const STROKE_RULES_VI = [
  '1. Ngang trước, sổ sau (先横后竖) — VD: 十',
  '2. Phẩy trước, mác sau (先撇后捺) — VD: 人, 八',
  '3. Trên trước, dưới sau (从上到下) — VD: 三, 意',
  '4. Trái trước, phải sau (从左到右) — VD: 效, 顺',
  '5. Ngoài trước, trong sau (先外后内) — VD: 问, 同',
  '6. Vào trước, đóng sau (先里头后封口) — VD: 国, 回',
  '7. Giữa trước, hai bên sau (先中间后两边) — VD: 小, 水',
];

export function createHanziWritingController({ speechEngine, getActiveVocab, getHskTag, onToast }) {
  let overlayEl = null;
  let activeWriter = null;

  function ensureOverlay() {
    if (overlayEl && document.body.contains(overlayEl)) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.id = 'zh-hanzi-writer-overlay';
    overlayEl.className = 'modal-backdrop pro-modal-backdrop hidden';
    overlayEl.addEventListener('click', (e) => {
      if (e.target === overlayEl) close();
    });
    document.body.appendChild(overlayEl);
    return overlayEl;
  }

  function close() {
    activeWriter = null;
    try { speechEngine.stopSpeaking(); } catch {}
    if (overlayEl) {
      overlayEl.classList.add('hidden');
      overlayEl.innerHTML = '';
    }
  }

  /**
   * Opens the Stroke Order & Writing Practice modal.
   * @param {Object} [initialWord] Optional word object { hanzi, pinyin, vi, exampleHanzi, exampleVi }
   */
  function openWritingStudio(initialWord = null) {
    const host = ensureOverlay();
    host.classList.remove('hidden');

    const vocabList = (typeof getActiveVocab === 'function' ? getActiveVocab() : []) || [];
    let wordIdx = 0;
    let currentWord = initialWord;
    if (initialWord && vocabList.length) {
      const found = vocabList.findIndex((w) => w.hanzi === initialWord.hanzi);
      if (found >= 0) wordIdx = found;
    } else if (!currentWord && vocabList.length) {
      currentWord = vocabList[0];
    }
    if (!currentWord) {
      currentWord = { hanzi: '循序渐进', pinyin: 'xúnxùjiànjìn', vi: 'Tiến từng bước vững chắc' };
    }

    let chars = extractHanziChars(currentWord.hanzi);
    if (!chars.length) chars = ['好'];
    let charIdx = 0;
    let showOutline = true;
    let mode = 'quiz'; // 'demo' | 'quiz'
    let completedChars = new Set();
    let statusText = 'Đang tải dữ liệu nét chữ...';
    let showRules = false;
    let customInput = '';

    const setWord = (wObj) => {
      currentWord = wObj;
      chars = extractHanziChars(wObj.hanzi);
      if (!chars.length) chars = ['好'];
      charIdx = 0;
      completedChars = new Set();
      render();
    };

    const mountCanvasFallback = (box, ch) => {
      box.innerHTML = `<canvas class="hw-fallback-canvas" width="236" height="236"></canvas>`;
      const canvas = box.querySelector('canvas');
      const ctx = canvas.getContext('2d');
      const drawGuide = () => {
        ctx.clearRect(0, 0, 236, 236);
        if (showOutline) {
          ctx.fillStyle = 'rgba(148, 173, 255, 0.2)';
          ctx.font = '168px "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ch, 118, 126);
        }
      };
      drawGuide();
      let drawing = false;
      const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        const pt = e.touches ? e.touches[0] : e;
        return {
          x: ((pt.clientX - rect.left) / rect.width) * 236,
          y: ((pt.clientY - rect.top) / rect.height) * 236,
        };
      };
      const start = (e) => {
        e.preventDefault();
        drawing = true;
        const p = getPos(e);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
      };
      const move = (e) => {
        if (!drawing) return;
        e.preventDefault();
        const p = getPos(e);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      };
      const end = () => { drawing = false; };
      canvas.addEventListener('pointerdown', start);
      canvas.addEventListener('pointermove', move);
      canvas.addEventListener('pointerup', end);
      canvas.addEventListener('pointercancel', end);
      statusText = '✍️ Chế độ đồ nét trực tiếp trên ô điền 米字格 (dùng ngón tay viết theo chữ mờ)';
      const stEl = host.querySelector('#hw-status-line');
      if (stEl) stEl.textContent = statusText;
    };

    const mountWriter = async () => {
      const box = host.querySelector('#hw-stage-target');
      if (!box) return;
      box.innerHTML = '';
      activeWriter = null;
      const ch = chars[charIdx] || chars[0];

      const HW = await loadHanziWriterLib();
      if (!HW) {
        mountCanvasFallback(box, ch);
        return;
      }

      try {
        const writer = HW.create(box, ch, {
          width: 236,
          height: 236,
          padding: 14,
          showOutline,
          showCharacter: mode === 'demo',
          strokeAnimationSpeed: 0.9,
          delayBetweenStrokes: 260,
          strokeColor: '#F8FAFC',
          radicalColor: '#38BDF8',
          outlineColor: 'rgba(148, 173, 255, 0.28)',
          drawingColor: '#FBBF24',
          drawingWidth: 18,
          highlightColor: '#38BDF8',
          showHintAfterMisses: 2,
          highlightOnComplete: true,
        });
        activeWriter = writer;

        if (mode === 'demo') {
          statusText = `▶ Đang trình diễn thứ tự nét chữ “${ch}” (nhìn kỹ hướng đi nét)`;
          const stEl = host.querySelector('#hw-status-line');
          if (stEl) stEl.textContent = statusText;
          writer.animateCharacter({
            onComplete: () => {
              const s = host.querySelector('#hw-status-line');
              if (s) s.textContent = `✅ Đã xem xong bút thuận “${ch}” — bấm "✍️ Tự viết" để thực hành ngay!`;
            },
          });
        } else {
          statusText = `✍️ Dùng ngón tay viết từng nét chữ “${ch}” (viết nhầm 2 lần sẽ tự gợi ý nét!)`;
          const stEl = host.querySelector('#hw-status-line');
          if (stEl) stEl.textContent = statusText;
          writer.quiz({
            onCorrectStroke: (data) => {
              const s = host.querySelector('#hw-status-line');
              if (s) s.textContent = `👍 Đúng nét ${data.strokeNum + 1} · Còn ${data.strokesRemaining} nét nữa!`;
            },
            onMistake: (data) => {
              const s = host.querySelector('#hw-status-line');
              if (s) s.textContent = `💡 Hơi lệch hướng ở nét ${data.strokeNum + 1} — thử lại nhé (sai 2 lần sẽ nhấp nháy gợi ý)!`;
            },
            onComplete: (summary) => {
              completedChars.add(charIdx);
              const s = host.querySelector('#hw-status-line');
              if (s) {
                s.textContent = `🎉 Xuất sắc Vi ơi! Hoàn thành chữ “${ch}” (chỉ lệch ${summary.totalMistakes} lần)!`;
              }
              if (typeof onToast === 'function') {
                onToast(`🎉 Viết chuẩn chữ “${ch}”!`, 'Bấm chữ tiếp theo hoặc từ tiếp theo nhé.');
              }
              // Refresh char pills checkmarks without destroying completed stroke view
              host.querySelectorAll('[data-hw-char-idx]').forEach((btn) => {
                const i = Number(btn.dataset.hwCharIdx);
                if (completedChars.has(i)) btn.classList.add('done');
              });
            },
          });
        }
      } catch {
        mountCanvasFallback(box, ch);
      }
    };

    const render = () => {
      const tag = typeof getHskTag === 'function' ? getHskTag() : 'HSK';
      const curCh = chars[charIdx] || chars[0];

      host.innerHTML = `
        <div class="elsa-journey-modal-host">
          <div class="elsa-journey-sheet elsa-voice-sheet pro-sheet">
            <button type="button" class="elsa-sheet-close" id="hw-close-btn" aria-label="Đóng">✕</button>
            <h2 class="elsa-sheet-title">✍️ Hướng Dẫn Viết Từ Vựng Mới</h2>
            <p class="elsa-sub-hint">Học bút thuận từng nét & tập viết trực tiếp trên ô điền 米字格 cho Vi (${esc(tag)})</p>

            <div class="hw-word-banner">
              <div class="hw-word-main">
                <strong>${esc(currentWord.hanzi)}</strong>
                <span class="hw-word-pinyin">${esc(currentWord.pinyin || '')}</span>
                <span class="hw-word-vi">${esc(currentWord.vi || '')}</span>
              </div>
              <button type="button" class="pro-icon-btn" id="hw-speak-word">🔊 Nghe</button>
            </div>

            ${chars.length > 1 ? `
              <div class="hw-char-strip" role="tablist" aria-label="Chọn chữ để tập viết">
                ${chars.map((c, i) => `
                  <button type="button" class="hw-char-pill ${i === charIdx ? 'active' : ''} ${completedChars.has(i) ? 'done' : ''}" data-hw-char-idx="${i}">
                    ${esc(c)} ${completedChars.has(i) ? '✓' : ''}
                  </button>
                `).join('')}
              </div>
            ` : ''}

            <div class="hw-grid-wrap">
              <div class="hw-mi-grid" aria-label="Ô điền luyện viết chữ Hán ${esc(curCh)}">
                <div class="hw-mi-lines" aria-hidden="true"></div>
                <div id="hw-stage-target" class="hw-stage-target"></div>
              </div>
              <div class="hw-status-line" id="hw-status-line">${esc(statusText)}</div>
            </div>

            <div class="hw-controls-grid">
              <button type="button" class="pro-icon-btn ${mode === 'demo' ? 'mic' : ''}" id="hw-btn-demo">▶ Xem viết mẫu</button>
              <button type="button" class="pro-icon-btn ${mode === 'quiz' ? 'mic' : ''}" id="hw-btn-quiz">✍️ Tự viết chấm nét</button>
              <button type="button" class="pro-icon-btn" id="hw-btn-outline">${showOutline ? '👁 Ẩn nét mờ' : '👁 Hiện nét mờ'}</button>
              <button type="button" class="pro-icon-btn" id="hw-btn-hint">💡 Gợi ý nét</button>
            </div>

            ${vocabList.length > 1 ? `
              <div class="pro-srs-nav">
                <button type="button" class="btn btn-secondary" id="hw-prev-word">‹ Từ trước</button>
                <span class="hw-counter">${wordIdx + 1} / ${vocabList.length}</span>
                <button type="button" class="btn btn-secondary" id="hw-next-word">Từ tiếp ›</button>
              </div>
            ` : ''}

            <div class="hw-custom-row">
              <input type="text" id="hw-custom-input" class="hw-custom-input" value="${esc(customInput)}" placeholder="Gõ/dán bất kỳ chữ Hán nào để học viết..." />
              <button type="button" class="pro-icon-btn mic" id="hw-custom-go">Học viết</button>
            </div>

            <button type="button" class="hw-rules-toggle" id="hw-rules-toggle">
              📜 7 Quy tắc Bút thuận vàng khi viết chữ Hán ${showRules ? '▲' : '▼'}
            </button>
            ${showRules ? `
              <div class="hw-rules-box">
                ${STROKE_RULES_VI.map((r) => `<p>${esc(r)}</p>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;

      host.querySelector('#hw-close-btn')?.addEventListener('click', close);
      host.querySelector('#hw-speak-word')?.addEventListener('click', () => {
        speechEngine.speak(currentWord.hanzi, { rate: 0.88 });
      });

      host.querySelectorAll('[data-hw-char-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          charIdx = Number(btn.dataset.hwCharIdx) || 0;
          render();
        });
      });

      host.querySelector('#hw-btn-demo')?.addEventListener('click', () => {
        mode = 'demo';
        render();
      });

      host.querySelector('#hw-btn-quiz')?.addEventListener('click', () => {
        mode = 'quiz';
        render();
      });

      host.querySelector('#hw-btn-outline')?.addEventListener('click', () => {
        showOutline = !showOutline;
        render();
      });

      host.querySelector('#hw-btn-hint')?.addEventListener('click', () => {
        if (activeWriter && typeof activeWriter.animateCharacter === 'function') {
          activeWriter.animateCharacter();
        } else {
          mode = 'demo';
          render();
        }
      });

      host.querySelector('#hw-prev-word')?.addEventListener('click', () => {
        if (!vocabList.length) return;
        wordIdx = (wordIdx - 1 + vocabList.length) % vocabList.length;
        setWord(vocabList[wordIdx]);
      });

      host.querySelector('#hw-next-word')?.addEventListener('click', () => {
        if (!vocabList.length) return;
        wordIdx = (wordIdx + 1) % vocabList.length;
        setWord(vocabList[wordIdx]);
      });

      const customEl = host.querySelector('#hw-custom-input');
      customEl?.addEventListener('input', () => { customInput = customEl.value; });
      host.querySelector('#hw-custom-go')?.addEventListener('click', () => {
        const cleaned = extractHanziChars(customInput).join('');
        if (!cleaned) {
          if (typeof onToast === 'function') onToast('Hãy nhập ít nhất 1 chữ Hán (VD: 效率, 学习)');
          return;
        }
        setWord({ hanzi: cleaned, pinyin: '', vi: 'Từ vựng Vi tự nhập để luyện viết' });
      });

      host.querySelector('#hw-rules-toggle')?.addEventListener('click', () => {
        showRules = !showRules;
        render();
      });

      mountWriter();
    };

    render();
  }

  return {
    openWritingStudio,
    close,
  };
}
