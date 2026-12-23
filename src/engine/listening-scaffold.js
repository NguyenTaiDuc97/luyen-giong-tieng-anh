// USpeak Daily — Progressive Listening Scaffold (Dễ → Vừa → Từ khóa → Ẩn hết) & Guided Reply Coach
// Giúp người học bắt nhịp dần thay vì ẩn 100% ngay lập tức:
//   Bậc 1 (🟢 Dễ): Ẩn 2–3 từ khóa chính + Hiện ý câu hỏi + Gợi ý câu trả lời mẫu có nút nghe
//   Bậc 2 (🟡 Vừa): Ẩn ~50% câu + Gợi ý khung mở đầu câu trả lời
//   Bậc 3 (🟠 Từ khóa): Chỉ hiện 3 từ khóa chính + Khung mở đầu câu trả lời
//   Bậc 4 (🔴 Ẩn hết): Ẩn 100% thực chiến (có nút cứu trợ mở gợi ý nếu bí)

export const SCAFFOLD_LEVELS = [
  { id: 1, short: '🟢 Dễ', hint: 'Ẩn 2–3 từ + Gợi ý đáp' },
  { id: 2, short: '🟡 Vừa', hint: 'Ẩn 50% + Khung đáp' },
  { id: 3, short: '🟠 Từ khóa', hint: 'Chỉ 3 từ khóa' },
  { id: 4, short: '🔴 Ẩn hết', hint: 'Thực chiến 100%' },
];

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'for', 'with', 'and', 'or', 'but',
  'is', 'am', 'are', 'was', 'were', 'be', 'do', 'does', 'did', 'can', 'could', 'would',
  'should', 'will', 'i', 'you', 'we', 'they', 'he', 'she', 'it', 'my', 'your', 'our',
  'this', 'that', 'these', 'those', 'hey', 'hi', 'well', 'just', 'so', 'if', 'about',
]);

function normalizeToken(tok) {
  return String(tok || '')
    .toLowerCase()
    .replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '');
}

function getKeywordTokenSet(keywords = []) {
  const set = new Set();
  for (const kw of keywords) {
    const parts = String(kw || '')
      .split(/[\s·,/—–-]+/)
      .map(normalizeToken)
      .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
    parts.forEach((p) => set.add(p));
  }
  return set;
}

/**
 * Mask a sentence progressively:
 *  - level 1 (Easy): mask 2–3 key words (approx 20-28% of words)
 *  - level 2 (Medium): mask ~50% of words (keywords + content words)
 */
export function buildMaskedSentenceHtml(audioText, keywords, level, esc) {
  const raw = String(audioText || '').trim();
  if (!raw) return '';
  const tokens = raw.split(/(\s+)/);
  const wordIndices = [];
  const kwTokens = getKeywordTokenSet(keywords);

  tokens.forEach((tok, idx) => {
    if (/^\s+$/.test(tok)) return;
    const norm = normalizeToken(tok);
    if (norm.length >= 2) {
      wordIndices.push({ idx, tok, norm, isKw: kwTokens.has(norm), isStop: STOP_WORDS.has(norm) });
    }
  });

  const totalWords = wordIndices.length;
  const maskedSet = new Set();

  if (level === 1) {
    // Easy: hide 2–3 high-value words (prefer keywords first, capped at max 3 words so user follows rhythm easily)
    const targetCount = Math.min(3, Math.max(2, Math.round(totalWords * 0.22)));
    const kwCandidates = wordIndices.filter((w) => w.isKw);
    const contentCandidates = wordIndices
      .filter((w) => !w.isKw && !w.isStop && w.norm.length >= 4)
      .sort((a, b) => b.norm.length - a.norm.length);

    for (const c of [...kwCandidates, ...contentCandidates]) {
      if (maskedSet.size >= targetCount) break;
      // Avoid masking two consecutive words if we still have spread options
      maskedSet.add(c.idx);
    }
  } else if (level === 2) {
    // Medium: hide ~50% of words (keep question word / first 1-2 words as rhythm anchor, hide keywords + alternating words)
    const targetCount = Math.max(3, Math.round(totalWords * 0.5));
    wordIndices.forEach((w, pos) => {
      if (pos === 0) return; // Always keep the opening word so user catches sentence rhythm
      if (w.isKw) maskedSet.add(w.idx);
    });
    wordIndices.forEach((w, pos) => {
      if (maskedSet.size >= targetCount) return;
      if (pos === 0) return;
      if (!w.isStop && pos % 2 === 1) maskedSet.add(w.idx);
    });
    wordIndices.forEach((w, pos) => {
      if (maskedSet.size >= targetCount) return;
      if (pos > 1 && pos % 2 === 0) maskedSet.add(w.idx);
    });
  }

  return tokens
    .map((tok, idx) => {
      if (!maskedSet.has(idx)) return esc(tok);
      // Preserve trailing punctuation like ? , . ! so intonation cue stays clear!
      const match = tok.match(/^([^a-zA-Z0-9']*)([a-zA-Z0-9'-]+)([^a-zA-Z0-9']*)$/);
      if (!match) return `<span class="cloze-blank" aria-label="từ đang ẩn">_____</span>`;
      const [, lead, word, trail] = match;
      const hintChar = level === 1 && word.length >= 4 ? `${esc(word[0])}____` : '_____';
      return `${esc(lead)}<span class="cloze-blank" aria-label="từ đang ẩn">${hintChar}</span>${esc(trail)}`;
    })
    .join('');
}

/**
 * Extract a short launch starter phrase (first 3-5 words) from a model reply so the user knows how to start speaking.
 */
export function extractReplyStarter(reply) {
  const words = String(reply || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length <= 4) return reply;
  const take = words[0].endsWith(',') || (words[1] && words[1].endsWith(',')) ? 4 : 3;
  return `${words.slice(0, take).join(' ')} ...`;
}

/**
 * Render the 4-level difficulty switcher bar (🟢 Dễ · 🟡 Vừa · 🟠 Từ khóa · 🔴 Ẩn hết)
 */
export function renderScaffoldLevelBar(currentLevel, esc) {
  return `
    <div class="scaffold-level-bar" role="group" aria-label="Chọn độ khó ẩn chữ">
      ${SCAFFOLD_LEVELS.map(
        (lv) => `
        <button
          type="button"
          class="scaffold-level-pill ${currentLevel === lv.id ? 'active' : ''}"
          data-set-scaffold-level="${lv.id}"
          title="${esc(lv.hint)}"
        >
          ${esc(lv.short)}
        </button>
      `
      ).join('')}
    </div>
  `;
}

/**
 * Render the masked/revealed content inside the navy listening shield.
 */
export function renderScaffoldMaskBox({ drill, level, revealedFull, esc }) {
  if (revealedFull) {
    return `
      <div class="blind-mask-box revealed" id="listen-full-transcript">
        <strong style="font-size:15.5px; display:block; color:var(--navy-900);">"${esc(drill.audioText)}"</strong>
        ${drill.viTranscript ? `<span style="font-size:13px; color:var(--ink-secondary); display:block; margin-top:4px;">🇻🇳 ${esc(drill.viTranscript)}</span>` : ''}
      </div>
    `;
  }

  if (level === 1) {
    const maskedHtml = buildMaskedSentenceHtml(drill.audioText, drill.keywords, 1, esc);
    return `
      <div class="blind-mask-box scaffold-easy" id="listen-scaffold-box">
        <span class="scaffold-tag">🟢 Bậc 1 · Dễ — Chỉ ẩn vài từ khóa để anh bắt nhịp tai</span>
        <div class="scaffold-sentence">"${maskedHtml}"</div>
        ${
          drill.viTranscript
            ? `<div class="scaffold-vi-hint">💡 Nghĩa: ${esc(drill.viTranscript)}</div>`
            : ''
        }
      </div>
    `;
  }

  if (level === 2) {
    const maskedHtml = buildMaskedSentenceHtml(drill.audioText, drill.keywords, 2, esc);
    return `
      <div class="blind-mask-box scaffold-medium" id="listen-scaffold-box">
        <span class="scaffold-tag">🟡 Bậc 2 · Vừa — Ẩn 50% câu (Nghe bắt nhịp &amp; từ nối)</span>
        <div class="scaffold-sentence">"${maskedHtml}"</div>
      </div>
    `;
  }

  if (level === 3) {
    return `
      <div class="blind-mask-box" id="listen-keywords-box">
        <span class="scaffold-tag">🟠 Bậc 3 · Nâng cao — Chỉ hiện 3 từ khóa mỏ neo</span>
        <div class="blind-keywords-row">
          ${(drill.keywords || []).map((k) => `<span class="blind-keyword-pill">${esc(k)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="blind-mask-box" id="listen-blind-mask">
      🔒 <strong>Bậc 4 · Thực chiến (Ẩn 100% chữ)</strong><br />
      Bấm <em>Nghe 1.0x</em>, bắt ý chính bằng tai rồi bật Micro đáp ngay! Nếu hơi nhanh, anh chọn <strong>🟢 Dễ</strong> hoặc <strong>🟡 Vừa</strong> ở ngay trên.
    </div>
  `;
}

/**
 * Render the progressive Reply Coach card right above the Mic dock so the user ALWAYS knows how to respond.
 */
export function renderReplyCoachCard({ drill, level, showFullReplies = false, esc }) {
  const replies = drill.modelReplies || [];
  const primary = replies[0] || '';
  const alt = replies[1] || '';
  const correctIntent = (drill.intentOptions || []).find((o) => o.correct)?.label || drill.viTranscript || '';
  const showModels = level === 1 || showFullReplies;

  if (showModels) {
    return `
      <div class="reply-coach-card" id="reply-coach-card">
        <div class="reply-coach-head">
          <strong>💬 Gợi ý cách trả lời (${level === 1 ? 'Bậc 1 · Dễ — Nghe mẫu rồi nói theo nhịp' : 'Đã mở câu mẫu'})</strong>
          ${
            level > 1
              ? `<button type="button" class="btn btn-ghost btn-sm" data-toggle-reply-coach="0" style="padding:3px 8px; font-size:12px;">Ẩn mẫu</button>`
              : `<button type="button" class="btn btn-ghost btn-sm" data-set-scaffold-level="2" style="padding:3px 8px; font-size:12px; color:var(--coral-600);">⬆️ Thử khó hơn</button>`
          }
        </div>
        ${
          correctIntent
            ? `<div class="reply-coach-intent">🎯 <strong>Đang hỏi anh:</strong> ${esc(correctIntent)}</div>`
            : ''
        }
        <div class="reply-coach-list">
          ${
            primary
              ? `
              <div class="reply-coach-option primary">
                <div class="reply-coach-text">
                  <span class="reply-coach-badge">★ Cách đáp ngắn (Dễ nói)</span>
                  <strong>"${esc(primary)}"</strong>
                </div>
                <div class="reply-coach-audio-btns">
                  <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(primary)}" title="Nghe chậm 0.74x để nhẩm theo">🐢 Chậm</button>
                  <button type="button" class="btn btn-coral btn-sm" data-speak-normal="${esc(primary)}" title="Nghe chuẩn Mỹ 1.0x">🔊 Nghe</button>
                </div>
              </div>
            `
              : ''
          }
          ${
            alt
              ? `
              <div class="reply-coach-option">
                <div class="reply-coach-text">
                  <span class="reply-coach-badge secondary">Cách đáp #2 (Tự nhiên)</span>
                  <span>"${esc(alt)}"</span>
                </div>
                <div class="reply-coach-audio-btns">
                  <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(alt)}">🔊 Nghe</button>
                </div>
              </div>
            `
              : ''
          }
        </div>
      </div>
    `;
  }

  if (level === 2 || level === 3) {
    const starter1 = extractReplyStarter(primary);
    const starter2 = alt ? extractReplyStarter(alt) : '';
    return `
      <div class="reply-coach-card compact" id="reply-coach-card">
        <div class="reply-coach-head">
          <strong>💬 Khung gợi ý bắt nhịp trả lời (${level === 2 ? 'Bậc 2 · Vừa' : 'Bậc 3 · Nâng cao'})</strong>
          <button type="button" class="btn btn-secondary btn-sm" data-toggle-reply-coach="1" style="padding:4px 10px; font-size:12px;">👀 Xem trọn mẫu đáp</button>
        </div>
        ${
          level === 2 && correctIntent
            ? `<div class="reply-coach-intent">🎯 <strong>Ý chính:</strong> ${esc(correctIntent)}</div>`
            : ''
        }
        <div class="reply-starter-chips">
          ${starter1 ? `<span class="reply-starter-chip">👉 Mở đầu 1: <strong>"${esc(starter1)}"</strong></span>` : ''}
          ${starter2 ? `<span class="reply-starter-chip">👉 Mở đầu 2: <strong>"${esc(starter2)}"</strong></span>` : ''}
        </div>
      </div>
    `;
  }

  // Level 4: Full blind practical mode — still provide 1-tap lifeline if user gets stuck
  return `
    <div class="reply-coach-card lifeline" id="reply-coach-card">
      <span style="font-size:12.5px; color:var(--ink-secondary);">🔥 <strong>Thực chiến:</strong> Tự bật đáp bằng ý của anh (1–2 câu ngắn là đủ!)</span>
      <button type="button" class="btn btn-secondary btn-sm" data-toggle-reply-coach="1" style="padding:4px 10px; font-size:12px; flex-shrink:0;">💡 Bí quá? Hiện gợi ý đáp</button>
    </div>
  `;
}
