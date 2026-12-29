// RuSpeak Daily — Giao Diện Chương Trình Tiếng Nga Từ Con Số 0 (A0 Starter Bootcamp)
// 4 phân khu trực quan cho người chưa biết gì:
//   1. 🗺 10 Bài Số 0 (5 phút/bài: Chữ trọng tâm → Ghép vần → 6 từ phiên âm Việt → Hội thoại mini → Chốt bài)
//   2. 🔤 4 Nhóm 33 Chữ (Bạn thân · Bạn giả · Hình ảnh · 3 Ký tự đặc biệt)
//   3. 🎮 Game Giải Mã Mặt Chữ (Luyện phản xạ đọc chữ Cyrillic & biển hiệu Moskva)
//   4. 🆘 15 Câu Sinh Tồn Bật Miệng Ngay Ngày Đầu
import {
  RU_CYRILLIC_GROUPS,
  RU_CYRILLIC_QUIZ_POOL,
  RU_SURVIVAL_PHRASES_ZERO,
  RU_ZERO_LESSONS,
} from '../data/zero-starter-ru.js';
import { saveToReflexVault } from '../../engine/reflex-brain.js';
import { recordSrsAttempt } from '../../engine/pro-studio-ui.js';
import { recordLearningActivity } from '../../engine/ai-learning-coach.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderZeroHeroCardHtml(completedIds = []) {
  const done = (completedIds || []).length;
  const total = RU_ZERO_LESSONS.length;
  const pct = Math.round((done / total) * 100);
  const nextIdx = Math.min(total - 1, RU_ZERO_LESSONS.findIndex((l) => !completedIds.includes(l.id)));
  const nextLesson = RU_ZERO_LESSONS[nextIdx >= 0 ? nextIdx : 0];

  return `
    <div class="ru-zero-hero-card">
      <div class="ru-zero-hero-top">
        <span class="ru-zero-pill">🌱 DÀNH CHO NGƯỜI CHƯA BIẾT GÌ · A0 → A1</span>
        <span class="ru-zero-progress-chip">${done}/${total} bài (${pct}%)</span>
      </div>
      <strong class="ru-zero-hero-title">🚀 Chương Trình Tiếng Nga Từ Con Số 0</strong>
      <p class="ru-zero-hero-sub">
        Học 33 chữ Cyrillic theo 4 nhóm siêu dễ nhớ (phá bẫy chữ bạn giả В·Н·Р·С·Х) · Ghép vần có phiên âm kiểu Việt · Nói được 15 câu sinh tồn ngay ngày đầu!
      </p>
      <div class="ru-zero-hero-actions">
        <button type="button" class="ru-zero-cta-primary" data-open-ru-zero="lessons">
          ${done === 0 ? '▶ Bắt đầu Bài 1 (5 phút)' : done >= total ? '🎓 Ôn lại A0 · Sẵn sàng lên A1' : `▶ Học tiếp: Bài ${nextLesson.day} ›`}
        </button>
        <button type="button" class="ru-zero-cta-ghost" data-open-ru-zero="groups">🔤 4 Nhóm Chữ</button>
        <button type="button" class="ru-zero-cta-ghost" data-open-ru-zero="quiz">🎮 Game Mặt Chữ</button>
      </div>
    </div>
  `;
}

export function createRussianZeroController({
  speechEngine,
  getCompletedIds,
  onMarkLessonDone,
  onAwardXp,
  onUpgradeToA1,
  onToast,
  onRenderRequest,
} = {}) {
  const ui = {
    sub: 'lessons', // 'lessons' | 'groups' | 'quiz' | 'survival'
    lessonIdx: 0,
    quizAnswers: {}, // `${lessonId}:${qIdx}` -> pickedIdx
    gameIdx: 0,
    gamePicked: null,
    gameStreak: 0,
    gameBest: 0,
    savedSurvival: new Set(),
  };

  function preloadActiveLesson() {
    try {
      const ls = RU_ZERO_LESSONS[ui.lessonIdx] || RU_ZERO_LESSONS[0];
      if (!ls) return;
      const lines = [
        ...(ls.words || []).slice(0, 3).map((w) => w.ru),
        ...(ls.miniDialogue || []).map((d) => d.ru),
      ];
      speechEngine?.preloadAudio?.(lines);
    } catch {}
  }

  function renderLessonsView() {
    const doneIds = getCompletedIds?.() || [];
    const doneCount = doneIds.length;
    const total = RU_ZERO_LESSONS.length;
    const pct = Math.round((doneCount / total) * 100);
    const ls = RU_ZERO_LESSONS[ui.lessonIdx] || RU_ZERO_LESSONS[0];
    const isDone = doneIds.includes(ls.id);

    const allQuizCorrect = (ls.miniQuiz || []).every(
      (q, qi) => ui.quizAnswers[`${ls.id}:${qi}`] === q.answerIdx
    );

    return `
      <div class="ru-zero-prog-bar">
        <div class="ru-zero-prog-meta">
          <span>🌱 Tiến độ Số 0 (A0): <strong>${doneCount}/${total} bài</strong></span>
          <span>${pct}% ${doneCount >= total ? '· Sẵn sàng TRKI A1 🎓' : ''}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="f432-topic-strip" role="listbox" aria-label="Chọn bài học Số 0">
        ${RU_ZERO_LESSONS.map((item, idx) => {
          const itemDone = doneIds.includes(item.id);
          return `
            <button type="button" class="f432-topic-pill ${idx === ui.lessonIdx ? 'active' : ''}" data-ru-zero-lesson="${idx}">
              ${itemDone ? '✓ ' : ''}Bài ${item.day}
            </button>
          `;
        }).join('')}
      </div>

      <div class="f432-card ru-zero-lesson-card">
        <div class="f432-card-meta">
          <span class="f432-badge">${esc(ls.badge)}</span>
          ${isDone ? '<span class="f432-badge soft">✓ Đã hoàn thành</span>' : ''}
        </div>
        <h3 class="f432-title">${esc(ls.title)}</h3>
        <p class="f432-question">🎯 <strong>Mục tiêu 5 phút:</strong> ${esc(ls.goalVi)}</p>

        <!-- 1. Chữ cái / Công thức trọng tâm -->
        <div class="ru-zero-block">
          <div class="f432-sub-hd">1️⃣ Chữ cái & Mẹo nhớ trọng tâm (Chạm để nghe)</div>
          <div class="ru-zero-letter-grid">
            ${(ls.lettersFocus || [])
              .map(
                (lt) => `
              <button type="button" class="ru-zero-letter-chip" data-ru-zero-say-slow="${esc(lt.ch.replace(/…/g, ''))}">
                <strong>${esc(lt.ch)}</strong>
                <span class="ru-zero-read">${esc(lt.read)}</span>
                <small>${esc(lt.note)}</small>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 2. Bảng ghép vần -->
        <div class="ru-zero-block">
          <div class="f432-sub-hd">2️⃣ Tập ghép vần chậm (Chạm từng âm để đọc theo)</div>
          <div class="f432-chunk-list">
            ${(ls.syllables || [])
              .map(
                (syl) => `
              <button type="button" class="f432-chunk-chip" data-ru-zero-say-slow="${esc(syl.replace(/-/g, ''))}">🔊 ${esc(syl)}</button>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 3. 6 Từ & Câu cốt lõi có phiên âm kiểu Việt -->
        <div class="ru-zero-block">
          <div class="f432-sub-hd">3️⃣ 6 Từ & Cụm Câu Đầu Tiên (Có cách đọc kiểu Việt siêu dễ)</div>
          <div class="ru-zero-word-list">
            ${(ls.words || [])
              .map(
                (w) => `
              <div class="ru-zero-word-row">
                <div class="ru-zero-word-copy">
                  <div class="ru-zero-word-ru">${esc(w.ru)}</div>
                  <div class="ru-zero-word-phon">🇻🇳 Đọc: <strong>${esc(w.viRead)}</strong> <span>(${esc(w.translit)})</span></div>
                  <div class="ru-zero-word-vi">→ ${esc(w.vi)}</div>
                </div>
                <div class="ru-zero-word-acts">
                  <button type="button" class="f432-mini-btn" data-ru-zero-say="${esc(w.ru)}" title="Nghe chuẩn">🔊</button>
                  <button type="button" class="f432-mini-btn" data-ru-zero-say-slow="${esc(w.ru)}" title="Nghe chậm 0.78x">🐢</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 4. Hội thoại mini 2 lượt -->
        <div class="ru-zero-block">
          <div class="f432-sub-hd">4️⃣ Bật miệng ngay — Hội thoại mini 2 lượt</div>
          <div class="ru-zero-dialogue">
            ${(ls.miniDialogue || [])
              .map(
                (d) => `
              <div class="ru-zero-dlg-row ${d.speaker === 'B' ? 'b' : 'a'}">
                <span class="ru-zero-spk">${esc(d.speaker)}</span>
                <div style="flex:1; min-width:0;">
                  <div class="ru-zero-dlg-ru">${esc(d.ru)}</div>
                  <div class="ru-zero-dlg-read">🇻🇳 ${esc(d.viRead)}</div>
                  <div class="ru-zero-dlg-vi">${esc(d.vi)}</div>
                </div>
                <button type="button" class="f432-mini-btn" data-ru-zero-say-slow="${esc(d.ru)}" title="Nghe câu này">🔊</button>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 5. Trắc nghiệm chốt bài -->
        <div class="ru-zero-block">
          <div class="f432-sub-hd">5️⃣ Chốt bài nhanh (Trả lời đúng 2 câu nhận +25 XP)</div>
          <div class="ru-zero-quiz-list">
            ${(ls.miniQuiz || [])
              .map((q, qi) => {
                const picked = ui.quizAnswers[`${ls.id}:${qi}`];
                return `
                  <div class="ru-zero-quiz-q">
                    <div class="ru-zero-q-title">${qi + 1}. ${esc(q.prompt)}</div>
                    <div class="ru-zero-q-opts">
                      ${q.options
                        .map((opt, oi) => {
                          let cls = '';
                          if (picked !== undefined) {
                            if (oi === q.answerIdx) cls = 'correct';
                            else if (oi === picked) cls = 'wrong';
                          }
                          return `<button type="button" class="ru-zero-q-btn ${cls}" data-ru-zero-quiz="${ls.id}|${qi}|${oi}">${esc(opt)}</button>`;
                        })
                        .join('')}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="ru-zero-lesson-foot">
          ${
            !isDone
              ? `<button type="button" class="f432-btn-primary" id="ru-zero-complete-btn" style="flex:1;">${allQuizCorrect ? '🎉 Hoàn thành Bài ' + ls.day + ' (+25 XP)' : '✓ Đánh dấu đã thuộc Bài ' + ls.day + ' (+20 XP)'}</button>`
              : `<span class="ru-zero-done-tag">✅ Đã hoàn thành Bài ${ls.day}!</span>`
          }
          ${
            ui.lessonIdx < RU_ZERO_LESSONS.length - 1
              ? `<button type="button" class="f432-btn-next-round" id="ru-zero-next-lesson-btn" style="width:auto; padding:9px 14px;">Sang Bài ${ls.day + 1} →</button>`
              : `<button type="button" class="f432-btn-next-round" id="ru-zero-graduate-a1-btn" style="width:auto; padding:9px 14px;">🎓 Lên TRKI A1 ngay →</button>`
          }
        </div>
      </div>
    `;
  }

  function renderGroupsView() {
    return `
      <div class="f432-native-intro">
        <strong>🔤 Bí kíp thuộc 33 chữ cái Tiếng Nga trong 15 phút</strong>
        <span>Đừng học thuộc lòng từ A đến Я! Hãy chia thành 4 nhóm thông minh dưới đây — chạm từng chữ để nghe phát âm chuẩn Moskva.</span>
      </div>
      <div class="ru-zero-groups-list">
        ${RU_CYRILLIC_GROUPS.map(
          (grp) => `
          <div class="f432-card">
            <div class="f432-card-meta">
              <span class="f432-badge">${grp.icon} ${esc(grp.badge)}</span>
            </div>
            <h3 class="f432-title">${esc(grp.title)}</h3>
            <p class="f432-question">${esc(grp.desc)}</p>
            <div class="ru-zero-group-grid">
              ${grp.letters
                .map(
                  (lt) => `
                <button type="button" class="ru-zero-gcard" data-ru-zero-say-slow="${esc(lt.sample)}">
                  <div class="ru-zero-gcard-top">
                    <strong>${esc(lt.char)}</strong>
                    <span>🔊</span>
                  </div>
                  <div class="ru-zero-gcard-sound">Đọc: <strong>${esc(lt.soundVi)}</strong></div>
                  <div class="ru-zero-gcard-mnem">${esc(lt.mnemonic)}</div>
                  <div class="ru-zero-gcard-ex">${esc(lt.sample)} · ${esc(lt.sampleVi)}</div>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `
        ).join('')}
      </div>
    `;
  }

  function renderQuizGameView() {
    const q = RU_CYRILLIC_QUIZ_POOL[ui.gameIdx % RU_CYRILLIC_QUIZ_POOL.length];
    const answered = ui.gamePicked !== null;
    const isCorrect = answered && ui.gamePicked === q.answerIdx;

    return `
      <div class="f432-card" style="text-align:center;">
        <div class="f432-card-meta" style="justify-content:center;">
          <span class="f432-badge">🎮 Câu ${(ui.gameIdx % RU_CYRILLIC_QUIZ_POOL.length) + 1}/${RU_CYRILLIC_QUIZ_POOL.length}</span>
          <span class="f432-badge soft">🔥 Chuỗi đúng: ${ui.gameStreak} (Kỷ lục: ${ui.gameBest})</span>
        </div>

        <div class="ru-zero-game-display">${esc(q.display)}</div>
        <p class="f432-question">💡 Gợi ý: ${esc(q.hint)}</p>

        <div style="display:flex; justify-content:center; margin-bottom:4px;">
          <button type="button" class="f432-btn-ghost" data-ru-zero-say-slow="${esc(q.display)}">🔊 Nghe phát âm chữ / từ này</button>
        </div>

        <div class="ru-zero-game-opts">
          ${q.options
            .map((opt, oi) => {
              let cls = '';
              if (answered) {
                if (oi === q.answerIdx) cls = 'correct';
                else if (oi === ui.gamePicked) cls = 'wrong';
              }
              return `<button type="button" class="ru-zero-q-btn ${cls}" data-ru-zero-game-pick="${oi}">${esc(opt)}</button>`;
            })
            .join('')}
        </div>

        ${
          answered
            ? `
              <div class="ru-zero-game-feedback ${isCorrect ? 'ok' : 'no'}">
                <strong>${isCorrect ? '🔥 Quá chuẩn! (+10 XP)' : '💡 Nhớ mẹo này nhé:'}</strong>
                <span>${esc(q.explain)}</span>
              </div>
              <button type="button" class="f432-btn-primary" id="ru-zero-game-next">Câu tiếp theo →</button>
            `
            : ''
        }
      </div>
    `;
  }

  function renderSurvivalView() {
    return `
      <div class="f432-native-intro">
        <strong>🆘 15 Câu Tiếng Nga Sinh Tồn Bật Miệng Ngay Ngày 1</strong>
        <span>Chưa thuộc hết bảng chữ cái vẫn nói chuẩn được ngay nhờ phiên âm kiểu Việt · Bấm ⭐ để lưu vào Kho VIP & Tắm Nghe!</span>
      </div>
      <div class="ru-zero-word-list">
        ${RU_SURVIVAL_PHRASES_ZERO.map((sp, idx) => {
          const isSaved = ui.savedSurvival.has(sp.ru);
          const speakTarget = sp.ru.split('/')[0].trim();
          return `
            <div class="ru-zero-word-row">
              <div class="ru-zero-word-copy">
                <span class="f432-badge soft" style="width:fit-content; margin-bottom:3px;">${esc(sp.tag)}</span>
                <div class="ru-zero-word-ru">${esc(sp.ru)}</div>
                <div class="ru-zero-word-phon">🇻🇳 Đọc: <strong>${esc(sp.viRead)}</strong></div>
                <div class="ru-zero-word-vi">→ ${esc(sp.vi)}</div>
              </div>
              <div class="ru-zero-word-acts">
                <button type="button" class="f432-mini-btn" data-ru-zero-say="${esc(speakTarget)}" title="Nghe chuẩn">🔊</button>
                <button type="button" class="f432-mini-btn" data-ru-zero-say-slow="${esc(speakTarget)}" title="Nghe chậm 0.78x">🐢</button>
                <button type="button" class="f432-save-btn ${isSaved ? 'saved' : ''}" data-ru-zero-save="${idx}" title="Lưu vào Kho VIP & SRS">${isSaved ? '✓' : '⭐'}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderHtml() {
    preloadActiveLesson();
    const content =
      ui.sub === 'lessons'
        ? renderLessonsView()
        : ui.sub === 'groups'
          ? renderGroupsView()
          : ui.sub === 'quiz'
            ? renderQuizGameView()
            : renderSurvivalView();

    return `
      <div class="ru-zero-wrap">
        <div class="ru-zero-subtabs" role="tablist" aria-label="Phân khu học Tiếng Nga từ số 0">
          <button type="button" class="ru-zero-subtab ${ui.sub === 'lessons' ? 'active' : ''}" data-ru-zero-sub="lessons">🗺 10 Bài Số 0</button>
          <button type="button" class="ru-zero-subtab ${ui.sub === 'groups' ? 'active' : ''}" data-ru-zero-sub="groups">🔤 4 Nhóm Chữ</button>
          <button type="button" class="ru-zero-subtab ${ui.sub === 'quiz' ? 'active' : ''}" data-ru-zero-sub="quiz">🎮 Game Mặt Chữ</button>
          <button type="button" class="ru-zero-subtab ${ui.sub === 'survival' ? 'active' : ''}" data-ru-zero-sub="survival">🆘 15 Câu Sinh Tồn</button>
        </div>
        ${content}
      </div>
    `;
  }

  function handleClick(target) {
    const subBtn = target.closest?.('[data-ru-zero-sub]');
    if (subBtn) {
      ui.sub = subBtn.dataset.ruZeroSub || 'lessons';
      onRenderRequest?.();
      return true;
    }

    const lessonBtn = target.closest?.('[data-ru-zero-lesson]');
    if (lessonBtn) {
      ui.lessonIdx = Number(lessonBtn.dataset.ruZeroLesson) || 0;
      onRenderRequest?.();
      return true;
    }

    const sayBtn = target.closest?.('[data-ru-zero-say]');
    if (sayBtn) {
      speechEngine?.speak?.(sayBtn.dataset.ruZeroSay, { rate: 0.95 });
      return true;
    }

    const saySlowBtn = target.closest?.('[data-ru-zero-say-slow]');
    if (saySlowBtn) {
      speechEngine?.speak?.(saySlowBtn.dataset.ruZeroSaySlow, { rate: 0.78 });
      return true;
    }

    const quizBtn = target.closest?.('[data-ru-zero-quiz]');
    if (quizBtn) {
      const [lsId, qIdxStr, optIdxStr] = String(quizBtn.dataset.ruZeroQuiz || '').split('|');
      const qi = Number(qIdxStr);
      const oi = Number(optIdxStr);
      const ls = RU_ZERO_LESSONS.find((x) => x.id === lsId);
      if (ls && ls.miniQuiz?.[qi]) {
        ui.quizAnswers[`${lsId}:${qi}`] = oi;
        if (oi === ls.miniQuiz[qi].answerIdx) {
          onToast?.('🎯 Chính xác!', '+5 XP');
          onAwardXp?.(5);
        }
        onRenderRequest?.();
      }
      return true;
    }

    if (target.closest?.('#ru-zero-complete-btn')) {
      const ls = RU_ZERO_LESSONS[ui.lessonIdx] || RU_ZERO_LESSONS[0];
      const allRight = (ls.miniQuiz || []).every((q, qi) => ui.quizAnswers[`${ls.id}:${qi}`] === q.answerIdx);
      const xp = allRight ? 25 : 20;
      onMarkLessonDone?.(ls.id, xp);
      recordLearningActivity('ru', { type: 'mission', label: `Số 0 · Bài ${ls.day}: ${ls.title}` });
      onToast?.(`🎉 Hoàn thành Số 0 · Bài ${ls.day}!`, `+${xp} XP · Tiếp tục giữ đà nhé!`);
      onRenderRequest?.();
      return true;
    }

    if (target.closest?.('#ru-zero-next-lesson-btn')) {
      ui.lessonIdx = Math.min(RU_ZERO_LESSONS.length - 1, ui.lessonIdx + 1);
      onRenderRequest?.();
      return true;
    }

    if (target.closest?.('#ru-zero-graduate-a1-btn')) {
      onUpgradeToA1?.();
      return true;
    }

    const gamePickBtn = target.closest?.('[data-ru-zero-game-pick]');
    if (gamePickBtn && ui.gamePicked === null) {
      const oi = Number(gamePickBtn.dataset.ruZeroGamePick);
      const q = RU_CYRILLIC_QUIZ_POOL[ui.gameIdx % RU_CYRILLIC_QUIZ_POOL.length];
      ui.gamePicked = oi;
      if (oi === q.answerIdx) {
        ui.gameStreak += 1;
        if (ui.gameStreak > ui.gameBest) ui.gameBest = ui.gameStreak;
        onAwardXp?.(10);
        recordLearningActivity('ru', { type: 'mission', label: `Game Cyrillic (${q.display})` });
      } else {
        ui.gameStreak = 0;
      }
      speechEngine?.speak?.(q.display, { rate: 0.82 });
      onRenderRequest?.();
      return true;
    }

    if (target.closest?.('#ru-zero-game-next')) {
      ui.gameIdx = (ui.gameIdx + 1) % RU_CYRILLIC_QUIZ_POOL.length;
      ui.gamePicked = null;
      onRenderRequest?.();
      return true;
    }

    const saveSurvBtn = target.closest?.('[data-ru-zero-save]');
    if (saveSurvBtn) {
      const sp = RU_SURVIVAL_PHRASES_ZERO[Number(saveSurvBtn.dataset.ruZeroSave)];
      if (sp) {
        const cleanText = sp.ru.split('/')[0].trim();
        const id = `ru-zero-surv-${cleanText.slice(0, 20)}`;
        saveToReflexVault('ru', {
          id,
          text: cleanText,
          phonetic: sp.viRead,
          vi: sp.vi,
          viInput: sp.vi,
          tier: 'vip',
          tierLabel: `🆘 Sinh tồn Số 0 · ${sp.tag}`,
          vietTip: `Đọc kiểu Việt: ${sp.viRead}`,
        });
        recordSrsAttempt('ru', { id, text: cleanText, phonetic: sp.viRead, vi: sp.vi, vietTip: sp.viRead }, 62);
        ui.savedSurvival.add(sp.ru);
        recordLearningActivity('ru', { type: 'native_contrast', label: `Lưu câu sinh tồn Nga: ${sp.tag}` });
        onToast?.('⭐ Đã lưu vào Kho VIP · Tắm Nghe & Sổ SRS Tiếng Nga!');
        onRenderRequest?.();
      }
      return true;
    }

    return false;
  }

  function setSub(subName = 'lessons') {
    if (['lessons', 'groups', 'quiz', 'survival'].includes(subName)) {
      ui.sub = subName;
    }
  }

  return { renderHtml, handleClick, setSub };
}
