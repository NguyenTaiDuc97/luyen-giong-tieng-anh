// USpeak Daily — Modular UI Renderer for Bootcamp 15p (Day 0) & 24 Automated Tools (Days 7 -> 30)
import {
  INTONATION_MIRROR_DRILLS,
  KPI_SPEAKER_DRILLS,
  LINKING_LAB_ITEMS,
  MINI_PODCAST_DIALOGUES,
  NATIVE_UPGRADE_PAIRS,
  NUMBER_TRAP_QUIZ,
  OBJECTION_CRUSHER_CARDS,
  PREP_CEO_PROMPTS,
  SMALL_TALK_DECK,
  SMART_DEBATE_TOPICS,
  SURPRISE_CALL_SCENARIOS,
  UNSCRIPTED_NEGO_TURNS,
  US_OFFICE_IDIOMS,
  US_TRIP_STAGES,
  buildAutoCoachPrescription,
} from './daily-upgrades-30.js';
import {
  AMERICAN_STALL_OPENERS,
  TWO_SECOND_CHALLENGES,
  buildPersonalWarmupDrills,
} from './daily-upgrades.js';
import {
  renderScaffoldLevelBar,
  renderScaffoldMaskBox,
  renderReplyCoachCard,
} from './listening-scaffold.js';

// ==================== NGÀY 0 (MỞ NGAY HÔM NAY): BOOTCAMP 15 PHÚT TỰ ĐỘNG ====================
export function renderBootcamp15Card({ ui, storage, allDrills, renderElsaSpeakDock, esc }) {
  const stage = ui.bootcampStage || 0; // 0: Diệt lỗi, 1: Nghe ẩn chữ, 2: Phản xạ 2s, 3: Gọi 1-1 / Hoàn thành
  const drills = buildPersonalWarmupDrills(storage);
  const curWarmup = drills[ui.warmupIdx % drills.length] || drills[0];
  const curListen = allDrills[(ui.bootcampListenIdx || 0) % Math.max(1, allDrills.length)] || allDrills[0];
  const curR2 = TWO_SECOND_CHALLENGES[(ui.r2Idx || 0) % TWO_SECOND_CHALLENGES.length];
  const scaffoldLevel = ui.listenScaffoldLevel || 1;

  const steps = [
    { idx: 0, label: '1. Diệt lỗi (2p)' },
    { idx: 1, label: '2. Nghe ẩn chữ (4p)' },
    { idx: 2, label: '3. Phản xạ 2s (4p)' },
    { idx: 3, label: '4. Gọi 1–1 (5p)' },
  ];

  let bodyHtml = '';
  if (stage === 0) {
    bodyHtml = `
      <div class="coach-tip-box">
        <strong>🔥 Chặng 1/4 · Diệt lỗi phát âm cá nhân:</strong> ${esc(curWarmup.trapVi)}<br/>
        <span style="font-family:var(--font-mono); font-size:12px; color:var(--navy-800);">${esc(curWarmup.ipa)}</span>
      </div>
      ${renderElsaSpeakDock({
        dockKey: 'bootcamp15-s0',
        micBtnId: 'bc-mic-btn',
        waveformId: 'bc-waveform',
        statusId: 'bc-status',
        listening: ui.bcListening,
        interim: ui.bcInterim,
        idleLabel: 'Chạm Mic đọc rõ câu này (≥ 80% tự qua Chặng 2!)',
        listeningLabel: 'Đang chấm giọng Mỹ...',
        promptEyebrow: `Chặng 1/4 · ${curWarmup.word}`,
        promptText: curWarmup.sentence,
        promptAudio: curWarmup.sentence,
        stepsTotal: 4,
        stepActiveIdx: 0,
        hintHtml: `<strong>💡 Mẹo miệng:</strong> ${esc(curWarmup.trapVi)}`,
        inputId: 'bc-text-input',
        submitId: 'bc-text-submit',
        inputPlaceholder: 'Hoặc gõ lại câu để chấm & sang chặng tiếp...',
        submitLabel: 'Chấm →',
        compact: true,
      })}
    `;
  } else if (stage === 1) {
    bodyHtml = `
      <div class="blind-audio-shield" style="margin-bottom:2px;">
        <span class="whiteboard-label" style="color:#ffb49e;">🎧 Chặng 2/4 · Chọn mức ẩn chữ từ Dễ → Khó rồi bật Mic trả lời!</span>
        ${renderScaffoldLevelBar(scaffoldLevel, esc)}
        ${renderScaffoldMaskBox({
          drill: curListen,
          level: scaffoldLevel,
          revealedFull: Boolean(ui.bcLastResult),
          esc,
        })}
        <div class="audio-controls-row">
          <button type="button" class="btn btn-coral btn-sm" data-speak-normal="${esc(curListen.audioText)}">🔊 Nghe 1.0x</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(curListen.audioText)}">🐢 Chậm 0.74x</button>
        </div>
      </div>
      ${renderReplyCoachCard({
        drill: curListen,
        level: scaffoldLevel,
        showFullReplies: ui.replyCoachForceShow,
        esc,
      })}
      ${renderElsaSpeakDock({
        dockKey: 'bootcamp15-s1',
        micBtnId: 'bc-mic-btn',
        waveformId: 'bc-waveform',
        statusId: 'bc-status',
        listening: ui.bcListening,
        interim: ui.bcInterim,
        idleLabel: 'Chạm Mic trả lời theo gợi ý!',
        listeningLabel: 'Đang nghe anh phản hồi...',
        promptEyebrow: `Chặng 2/4 · ${curListen.packLabel}`,
        stepsTotal: 4,
        stepActiveIdx: 1,
        hintHtml: `<strong>🔑 3 từ khóa:</strong> ${esc((curListen.keywords || []).join(' · '))}<br/><em>Mẫu đáp: "${esc(curListen.modelReplies?.[0] || '')}"</em>`,
        inputId: 'bc-text-input',
        submitId: 'bc-text-submit',
        inputPlaceholder: 'Hoặc gõ câu trả lời tiếng Anh của anh...',
        submitLabel: 'Trả lời →',
        compact: true,
      })}
    `;
  } else if (stage === 2) {
    bodyHtml = `
      <div class="card-subtle" style="display:flex; flex-direction:column; gap:6px;">
        <strong style="font-size:12.5px; color:var(--navy-900);">⚡ Cụm câu giờ mở miệng trong 2 giây (bấm để nghe):</strong>
        <div class="h-scroll-strip" style="gap:6px;">
          ${AMERICAN_STALL_OPENERS.slice(0, 4)
            .map((op) => `<button type="button" class="ambience-pill" data-speak-normal="${esc(op.en)}">🔊 ${esc(op.en)}</button>`)
            .join('')}
        </div>
      </div>
      ${renderElsaSpeakDock({
        dockKey: 'bootcamp15-s2',
        micBtnId: 'bc-mic-btn',
        waveformId: 'bc-waveform',
        statusId: 'bc-status',
        listening: ui.bcListening,
        interim: ui.bcInterim,
        idleLabel: 'Nghe câu hỏi → Bật miệng ngay không ngập ngừng!',
        listeningLabel: '⏱ Đang chấm phản xạ 2 giây...',
        promptEyebrow: 'Chặng 3/4 · Phản xạ 2 Giây',
        promptText: curR2.partnerEn,
        promptVi: curR2.partnerVi,
        promptAudio: curR2.partnerEn,
        stepsTotal: 4,
        stepActiveIdx: 2,
        hintHtml: `<strong>💡 Mẫu bật miệng Mỹ:</strong> "${esc(curR2.starterEn)}"`,
        inputId: 'bc-text-input',
        submitId: 'bc-text-submit',
        inputPlaceholder: 'Hoặc gõ câu mở miệng nhanh của anh...',
        submitLabel: 'Chấm 2s →',
        compact: true,
      })}
    `;
  } else {
    bodyHtml = `
      <div class="quick-start-banner" style="flex-direction:column; align-items:stretch; gap:12px;">
        <span class="quick-start-eyebrow">🏆 CHẶNG CUỐI 4/4 · CHỐT THỰC CHIẾN 5 PHÚT</span>
        <strong style="font-size:17px;">Tuyệt vời anh! Bấm ngay nút dưới để gọi rảnh tay 1–1 với Cô Emma hoàn tất 15 phút hôm nay!</strong>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-coral" id="bc-launch-call-btn">📞 Bắt đầu Gọi rảnh tay 1–1 ngay →</button>
          <button type="button" class="btn btn-secondary btn-sm" id="bc-reset-btn">↺ Chạy lại Bootcamp 15p</button>
        </div>
      </div>
    `;
  }

  return `
    <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="upgrade-bootcamp15-card">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <div>
          <span class="chip chip-coral">🚀 Hôm nay · Bootcamp 15p Tự Động</span>
          <h3 style="font-size:17.5px; color:var(--navy-900); margin-top:4px;">1 Chạm Chạy Liền 4 Chặng Ép Nói – Ép Nghe!</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="bc-next-stage-btn">Chặng tiếp →</button>
      </div>

      <div class="drill-tabs h-scroll-strip">
        ${steps
          .map(
            (s) => `
          <button type="button" class="drill-pill ${stage === s.idx ? 'active' : ''}" data-bc-stage="${s.idx}">
            ${s.idx < stage ? '✓ ' : ''}${esc(s.label)}
          </button>
        `
          )
          .join('')}
      </div>

      ${bodyHtml}

      ${
        ui.bcLastResult
          ? `
            <div class="score-panel">
              <div class="score-header">
                <div class="score-ring ${ui.bcLastResult.score >= 80 ? 'good' : 'fair'}">${ui.bcLastResult.score}%</div>
                <div style="flex:1;">
                  <strong style="color:var(--navy-900);">${esc(ui.bcLastResult.title)}</strong>
                  <div style="font-size:12.5px; color:var(--ink-secondary);">${esc(ui.bcLastResult.detail)}</div>
                </div>
                ${stage < 3 ? `<button type="button" class="btn btn-coral btn-sm" id="bc-advance-after-btn">Qua Chặng ${stage + 2}/4 →</button>` : ''}
              </div>
            </div>
          `
          : ''
      }
    </section>
  `;
}

// ==================== NGÀY 7 -> NGÀY 30: RENDERER CHO 24 CÔNG CỤ TỰ ĐỘNG ====================
export function renderExtendedUpgradeTool(featureId, { ui, storage, allDrills, renderElsaSpeakDock, esc }) {
  const idx = ui.extIdx || 0;
  const speakDock = (opts) =>
    renderElsaSpeakDock({
      dockKey: `ext-${featureId}`,
      micBtnId: 'ext-mic-btn',
      waveformId: 'ext-waveform',
      statusId: 'ext-status',
      listening: ui.extListening,
      interim: ui.extInterim,
      inputId: 'ext-text-input',
      submitId: 'ext-text-submit',
      compact: true,
      ...opts,
    });

  const feedbackHtml = ui.extFeedback
    ? `
      <div class="score-panel" id="ext-feedback-panel">
        <div class="score-header">
          <div class="score-ring ${ui.extFeedback.score >= 80 ? 'good' : 'fair'}">${ui.extFeedback.score}%</div>
          <div style="flex:1;">
            <strong style="color:var(--navy-900);">${esc(ui.extFeedback.title)}</strong>
            <div style="font-size:13px; color:var(--ink-secondary);">${esc(ui.extFeedback.detail)}</div>
          </div>
          <button type="button" class="btn btn-coral btn-sm" id="ext-next-btn">Câu tiếp →</button>
        </div>
        ${
          ui.extFeedback.model
            ? `<div class="coach-tip-box"><strong>★ Mẫu chuẩn Mỹ:</strong> "${esc(ui.extFeedback.model)}" <button type="button" class="btn btn-secondary btn-sm" style="margin-left:6px;" data-speak-normal="${esc(ui.extFeedback.model)}">🔊 Nghe</button></div>`
            : ''
        }
      </div>
    `
    : '';

  if (featureId === 'autoCoach') {
    const rx = buildAutoCoachPrescription(storage);
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-autoCoach">
        <span class="chip chip-coral" style="align-self:flex-start;">🤖 Ngày 7 · Auto-Coach Tự Soạn Giáo Án Theo Điểm Yếu</span>
        <h3 style="font-size:18px; color:var(--navy-900);">Hệ thống vừa soi 5 chỉ số ELSA của anh (Tổng: ${rx.overall}%)</h3>
        <div class="card-subtle" style="display:flex; flex-direction:column; gap:8px;">
          <div><strong>🎯 Điểm cần kéo mạnh nhất hôm nay:</strong> <span class="chip chip-coral">${esc(rx.weakest.label)}: ${rx.weakest.score}%</span></div>
          <p style="font-size:13.5px; color:var(--ink-secondary);">${esc(rx.plan.advice)}</p>
          <button type="button" class="btn btn-coral" id="autocoach-launch-btn" style="align-self:flex-start;">${esc(rx.plan.cta)}</button>
        </div>
      </section>
    `;
  }

  if (featureId === 'speedLadder') {
    const clip = allDrills[idx % allDrills.length];
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-speedLadder">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div>
            <span class="chip chip-coral">⏩ Ngày 8 · Máy Luyện Nghe Tăng Tốc (1.0x → 1.15x → 1.25x)</span>
            <h3 style="font-size:18px; color:var(--navy-900); margin-top:4px;">Bấm 1 nút: tự phát 3 tốc độ tăng dần để nghe Mỹ thật thấy cực chậm!</h3>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="ext-next-btn">Đổi câu khác ⏭</button>
        </div>
        <div class="card-subtle" style="display:flex; flex-direction:column; gap:10px;">
          <strong style="font-size:16px; color:var(--navy-900);">"${esc(clip.audioText)}"</strong>
          <span style="font-size:13.5px; color:var(--ink-secondary);">${esc(clip.viTranscript)}</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-coral" id="ext-speed-auto-btn">⏩ Chạy tự động 1.0x → 1.15x → 1.25x</button>
            <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(clip.audioText)}">🔊 1.0x</button>
          </div>
        </div>
      </section>
    `;
  }

  if (featureId === 'numberTrap' || featureId === 'listeningExam' || featureId === 'finalMockTest') {
    const isQuiz = featureId === 'numberTrap';
    const item = isQuiz
      ? NUMBER_TRAP_QUIZ[idx % NUMBER_TRAP_QUIZ.length]
      : allDrills[(featureId === 'finalMockTest' ? allDrills.length - 10 + (idx % 10) : idx) % allDrills.length];
    const audioText = isQuiz ? item.audio : item.audioText;
    const question = isQuiz ? item.question : item.intentQuestion;
    const options = isQuiz
      ? item.options.map((label, i) => ({ label, correct: i === item.correct }))
      : item.intentOptions;
    const badgeTitle =
      featureId === 'numberTrap'
        ? '🔢 Ngày 9 · Bẫy Nghe Số, Giá Tiền & Ngày Giờ'
        : featureId === 'listeningExam'
          ? '🏆 Ngày 14 · Thi Nghe Không Phụ Đề Tuần 2'
          : '🏅 Ngày 29 · Thi Thử Giao Tiếp & Nghe Hiểu Cuối Khóa';

    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-${esc(featureId)}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="chip chip-coral">${badgeTitle}</span>
          <div style="display:flex; gap:6px;">
            <span class="chip chip-good">Đúng: ${ui.extQuizScore || 0}</span>
            <button type="button" class="btn btn-primary btn-sm" id="ext-next-btn">Câu tiếp →</button>
          </div>
        </div>
        <div class="quick-start-banner" style="flex-direction:column; align-items:stretch; gap:10px;">
          <span class="quick-start-eyebrow">🔒 ĐANG ẨN CHỮ — BẤM NGHE BẰNG TAI RỒI CHỌN ĐÁP ÁN</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-coral" data-speak-normal="${esc(audioText)}">🔊 Nghe giọng Mỹ thật (1.0x)</button>
            <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(audioText)}">🐢 Nghe chậm</button>
          </div>
          ${ui.extQuizPicked !== null ? `<div style="font-size:14px; color:#fde68a;">📜 "${esc(audioText)}"</div>` : ''}
        </div>
        <strong style="font-size:15px; color:var(--navy-900);">${esc(question)}</strong>
        <div class="intent-options-list">
          ${options
            .map((opt, i) => {
              const picked = ui.extQuizPicked === i;
              const cls =
                ui.extQuizPicked !== null
                  ? opt.correct
                    ? 'correct'
                    : picked
                      ? 'wrong'
                      : ''
                  : '';
              return `<button type="button" class="intent-option-btn ${cls}" data-ext-quiz-pick="${i}">${esc(opt.label)}</button>`;
            })
            .join('')}
        </div>
        ${ui.extQuizPicked !== null && (item.tip || item.linkingDecode) ? `<div class="coach-tip-box"><strong>💡 Giải mã tai nghe:</strong> ${esc(item.tip || item.linkingDecode)}</div>` : ''}
      </section>
    `;
  }

  if (featureId === 'miniPodcast') {
    const pod = MINI_PODCAST_DIALOGUES[idx % MINI_PODCAST_DIALOGUES.length];
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-miniPodcast">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="chip chip-coral">🎙 Ngày 10 · Mini-Podcast 2 Giọng Nam–Nữ Mỹ</span>
          <button type="button" class="btn btn-secondary btn-sm" id="ext-next-btn">Tập tiếp →</button>
        </div>
        <h3 style="font-size:17px; color:var(--navy-900);">${esc(pod.title)}</h3>
        <button type="button" class="btn btn-coral" id="ext-podcast-play-btn" style="align-self:flex-start;">▶ Phát hội thoại 2 giọng Nam–Nữ Mỹ</button>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${pod.lines
            .map(
              (ln) => `
            <div class="card-subtle" style="padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <div>
                <strong style="font-size:12px; color:var(--coral-600);">${esc(ln.speaker)}</strong>
                <div style="font-size:14px; color:var(--navy-900);">"${esc(ln.text)}"</div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(ln.text)}">🔊</button>
            </div>
          `
            )
            .join('')}
        </div>
        ${speakDock({
          idleLabel: 'Tóm tắt lại tập podcast bằng 1–2 câu tiếng Anh',
          listeningLabel: 'Đang chấm bản tóm tắt của anh...',
          promptEyebrow: 'Thử thách tóm tắt bằng miệng',
          promptText: pod.summaryPromptVi,
          hintHtml: `<strong>💡 Mẫu tóm tắt chuẩn Mỹ:</strong> "${esc(pod.sampleSummary)}"`,
          inputPlaceholder: 'Hoặc gõ bản tóm tắt tiếng Anh...',
          submitLabel: 'Chấm →',
        })}
        ${feedbackHtml}
      </section>
    `;
  }

  if (featureId === 'linkingLab') {
    const lk = LINKING_LAB_ITEMS[idx % LINKING_LAB_ITEMS.length];
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-linkingLab">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="chip chip-coral">🔍 Ngày 11 · Giải Mã Nuốt Âm & Nối Âm Mỹ (${(idx % LINKING_LAB_ITEMS.length) + 1}/${LINKING_LAB_ITEMS.length})</span>
          <button type="button" class="btn btn-primary btn-sm" id="ext-next-btn">Cụm tiếp →</button>
        </div>
        <div class="reflex-models-grid">
          <div class="reflex-model-card">
            <span style="font-size:11.5px; font-weight:700; color:var(--ink-muted);">🐢 SÁCH GIÁO KHOA (ĐỌC RỜI)</span>
            <strong style="font-size:16px; color:var(--navy-900);">"${esc(lk.slow)}"</strong>
            <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(lk.slow)}">🐢 Nghe đọc tách</button>
          </div>
          <div class="reflex-model-card native">
            <span style="font-size:11.5px; font-weight:700; color:var(--good-700);">🇺🇸 NGƯỜI MỸ NÓI THẬT</span>
            <strong style="font-size:16px; color:var(--navy-900);">"${esc(lk.fast)}"</strong>
            <span style="font-family:var(--font-mono); font-size:12px; color:var(--coral-600);">${esc(lk.ipa)}</span>
            <button type="button" class="btn btn-coral btn-sm" data-speak-normal="${esc(lk.example)}">🔊 Nghe trong câu thật</button>
          </div>
        </div>
        <div class="coach-tip-box"><strong>Ví dụ thực tế:</strong> "${esc(lk.example)}" — <em>${esc(lk.vi)}</em></div>
        ${speakDock({
          idleLabel: 'Chạm Mic nhại lại đúng nhịp nối âm Mỹ!',
          listeningLabel: 'Đang chấm nhịp nối âm...',
          promptEyebrow: 'Đọc nối âm câu này',
          promptText: lk.example,
          promptAudio: lk.example,
          inputPlaceholder: 'Hoặc gõ lại câu để chấm...',
          submitLabel: 'Chấm →',
        })}
        ${feedbackHtml}
      </section>
    `;
  }

  if (featureId === 'surpriseCall') {
    const sc = SURPRISE_CALL_SCENARIOS[idx % SURPRISE_CALL_SCENARIOS.length];
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-surpriseCall">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="chip chip-coral">📲 Ngày 12 · Giả Lập Cuộc Gọi Đột Xuất</span>
          <button type="button" class="btn btn-secondary btn-sm" id="ext-next-btn">Đổi cuộc gọi →</button>
        </div>
        ${
          !ui.surpriseAnswered
            ? `
              <div class="quick-start-banner" style="flex-direction:column; align-items:center; text-align:center; gap:12px; padding:24px;">
                <div style="font-size:38px;">📲</div>
                <span class="quick-start-eyebrow">CUỘC GỌI KHẨN TỪ MỸ ĐANG ĐỔ CHUÔNG...</span>
                <strong style="font-size:19px;">${esc(sc.caller)}</strong>
                <button type="button" class="btn btn-coral btn-lg" id="ext-answer-call-btn">📞 Bắt máy & Nghe ngay!</button>
              </div>
            `
            : `
              ${speakDock({
                idleLabel: 'Xử lý cuộc gọi khẩn bằng tiếng Anh trong 20 giây!',
                listeningLabel: '📞 Đang thu câu trả lời qua điện thoại...',
                promptEyebrow: sc.caller,
                promptText: sc.urgentLineEn,
                promptVi: sc.urgentLineVi,
                promptAudio: sc.urgentLineEn,
                hintHtml: `<strong>💡 Mẫu xử lý Giám đốc:</strong> "${esc(sc.sampleEn)}"`,
                inputPlaceholder: 'Hoặc gõ câu trả lời khẩn...',
                submitLabel: 'Trả lời →',
              })}
              ${feedbackHtml}
            `
        }
      </section>
    `;
  }

  if (featureId === 'noiseTrainer') {
    const clip = allDrills[(idx + 12) % allDrills.length];
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-noiseTrainer">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="chip chip-coral">🌊 Ngày 13 · Luyện Tai Chịu Tải Trong Tiếng Ồn</span>
          <button type="button" class="btn btn-primary btn-sm" id="ext-next-btn">Câu tiếp →</button>
        </div>
        <div class="quick-start-banner" style="flex-direction:column; align-items:stretch; gap:10px;">
          <span class="quick-start-eyebrow">✈️ Tự động trộn tiếng ồn Sân bay / Quán cà phê + Đổi giọng Nam/Nữ 1.08x</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-coral" id="ext-noise-play-btn" data-noise-text="${esc(clip.audioText)}">🔊 Nghe trong tiếng ồn thực chiến (1.08x)</button>
            <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(clip.audioText)}">🐢 Nghe sạch tách âm</button>
          </div>
        </div>
        ${speakDock({
          idleLabel: 'Chạm Mic trả lời lại câu vừa nghe trong tiếng ồn!',
          listeningLabel: 'Đang chấm phản xạ của anh...',
          promptEyebrow: 'Đang ẩn chữ (chạm chữ mờ nếu cần xem)',
          promptText: clip.audioText,
          promptAudio: clip.audioText,
          blindBlur: !ui.extFeedback,
          hintHtml: `<strong>🔑 Từ khóa:</strong> ${esc((clip.keywords || []).join(' · '))}`,
          inputPlaceholder: 'Hoặc gõ câu trả lời...',
          submitLabel: 'Gửi →',
        })}
        ${feedbackHtml}
      </section>
    `;
  }

  if (featureId === 'voiceToEmail') {
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-voiceToEmail">
        <span class="chip chip-coral" style="align-self:flex-start;">📧 Ngày 26 · Đọc Miệng Ra Email & Tin Nhắn Đối Tác Mỹ</span>
        <h3 style="font-size:18px; color:var(--navy-900);">Nói tự do ý anh muốn gửi → Tự viết thành Email chuẩn Giám đốc Mỹ!</h3>
        ${speakDock({
          idleLabel: 'Chạm Mic nói ý tiếng Anh muốn gửi đối tác',
          listeningLabel: '📧 Đang thu giọng viết Email Mỹ...',
          inputPlaceholder: 'VD: We can deliver thirty electric SUVs before Friday with ten year battery warranty...',
          submitLabel: 'Tạo Email →',
        })}
        ${
          ui.extEmailDraft
            ? `
              <div class="card-subtle" style="display:flex; flex-direction:column; gap:10px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                  <strong style="color:var(--navy-900);">✉️ Email Chuẩn Mỹ sẵn sàng gửi:</strong>
                  <div style="display:flex; gap:6px;">
                    <button type="button" class="btn btn-primary btn-sm" id="ext-copy-email-btn">📋 Copy Email</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(ui.extEmailDraft.bodyLine)}">🔊 Nghe</button>
                  </div>
                </div>
                <pre style="margin:0; white-space:pre-wrap; font-family:var(--font-body); font-size:13.5px; color:var(--ink-primary); background:#fff; padding:12px; border-radius:10px; border:1px solid var(--border-hairline);">${esc(ui.extEmailDraft.emailText)}</pre>
              </div>
            `
            : ''
        }
      </section>
    `;
  }

  if (featureId === 'adaptiveSpeed') {
    const curRate = Number(storage.getState().profile?.preferredSpeechRate) || 1.0;
    const speeds = [
      { rate: 0.92, label: '0.92x · Rõ từng chữ' },
      { rate: 1.0, label: '1.0x · Chuẩn Mỹ' },
      { rate: 1.08, label: '1.08x · Đối tác nói nhanh' },
      { rate: 1.15, label: '1.15x · Siêu tốc bản xứ' },
    ];
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-adaptiveSpeed">
        <span class="chip chip-coral" style="align-self:flex-start;">🎚 Ngày 21 · Tự Động Tối Ưu Tốc Độ Giọng Cô Emma</span>
        <h3 style="font-size:18px; color:var(--navy-900);">Chọn tốc độ giọng Mỹ mặc định trên toàn ứng dụng</h3>
        <div class="drill-tabs h-scroll-strip">
          ${speeds
            .map(
              (s) => `
            <button type="button" class="drill-pill ${Math.abs(curRate - s.rate) < 0.02 ? 'active' : ''}" data-set-global-rate="${s.rate}">
              ${esc(s.label)}
            </button>
          `
            )
            .join('')}
        </div>
        <button type="button" class="btn btn-coral" style="align-self:flex-start;" data-speak-normal="Great job! I am now speaking at your custom executive pace so your ear gets sharper every day.">
          🔊 Nghe thử giọng Cô Emma ở tốc độ ${curRate}x
        </button>
      </section>
    `;
  }

  if (featureId === 'immersion100') {
    const isOn = Boolean(storage.getState().profile?.immersion100);
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-immersion100">
        <span class="chip chip-coral" style="align-self:flex-start;">🌎 Ngày 28 · Chế Độ Sống Trong Tiếng Anh 100%</span>
        <h3 style="font-size:18px; color:var(--navy-900);">Bật 1 chạm để ẩn phụ đề tiếng Việt, ép não nghĩ trực tiếp bằng tiếng Anh!</h3>
        <button type="button" class="btn ${isOn ? 'btn-coral' : 'btn-primary'} btn-lg" id="ext-toggle-immersion-btn" style="align-self:flex-start;">
          ${isOn ? '🌎 ĐANG BẬT: 100% English Immersion (Bấm để tắt)' : '🌎 Bật chế độ Sống Trong Tiếng Anh 100%'}
        </button>
      </section>
    `;
  }

  if (featureId === 'infiniteCoach') {
    const st = storage.getState();
    const randomDrill = allDrills[idx % allDrills.length];
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-infiniteCoach">
        <div class="quick-start-banner" style="flex-direction:column; align-items:stretch; gap:10px;">
          <span class="quick-start-eyebrow">🎓 CHỨNG NHẬN HOÀN THÀNH 30 NGÀY TỰ TIẾN HÓA</span>
          <strong style="font-size:19px;">Chúc mừng ${esc(st.profile.name)}! Đã mở khóa vĩnh viễn 430 bài Nghe & 30 công cụ Auto-Coach!</strong>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-coral" id="ext-next-btn">🎲 Tự trộn bài thực chiến mới ngay</button>
            <button type="button" class="btn btn-secondary btn-sm" id="open-voice-call-btn">📞 Gọi rảnh tay với Cô Emma</button>
          </div>
        </div>
        ${speakDock({
          idleLabel: 'Chạm Mic phản hồi bài trộn tự động hôm nay!',
          listeningLabel: 'Đang chấm giọng Mỹ...',
          promptEyebrow: `Auto-Coach Vô Hạn · ${randomDrill.packLabel}`,
          promptText: randomDrill.audioText,
          promptVi: randomDrill.viTranscript,
          promptAudio: randomDrill.audioText,
          inputPlaceholder: 'Hoặc gõ câu trả lời...',
          submitLabel: 'Chấm →',
        })}
        ${feedbackHtml}
      </section>
    `;
  }

  // Remaining interactive executive speaking & fluency tools (Days 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 27)
  let headerBadge = '';
  let titleText = '';
  let promptEyebrow = '';
  let promptText = '';
  let promptVi = '';
  let extraBox = '';
  let hintHtml = '';

  if (featureId === 'prepBuilder') {
    const it = PREP_CEO_PROMPTS[idx % PREP_CEO_PROMPTS.length];
    headerBadge = '🎯 Ngày 15 · Khung Nói 30s Chuẩn CEO (PREP)';
    titleText = it.topic;
    promptEyebrow = 'Đọc trọn khung PREP 4 bước trong 30 giây';
    promptText = `${it.p.replace(/^Point[^:]+:\s*/, '')} ${it.r.replace(/^Reason[^:]+:\s*/, '')}`;
    extraBox = `<div class="coach-tip-box"><strong>1.</strong> ${esc(it.p)}<br/><strong>2.</strong> ${esc(it.r)}<br/><strong>3.</strong> ${esc(it.e)}<br/><strong>4.</strong> ${esc(it.p2)}</div>`;
    hintHtml = extraBox;
  } else if (featureId === 'objectionCrusher') {
    const it = OBJECTION_CRUSHER_CARDS[idx % OBJECTION_CRUSHER_CARDS.length];
    headerBadge = '⚔️ Ngày 16 · Kho Đòn Xử Lý Phản Đối EV';
    titleText = 'Khách hàng đang phản đối thẳng — Anh đáp bản lĩnh ngay!';
    promptEyebrow = `Phản đối ${(idx % OBJECTION_CRUSHER_CARDS.length) + 1}/${OBJECTION_CRUSHER_CARDS.length}`;
    promptText = it.pushback;
    promptVi = it.vi;
    hintHtml = `<strong>💡 Mẫu phản đòn Giám đốc:</strong> "${esc(it.model)}"`;
  } else if (featureId === 'kpiSpeaker') {
    const it = KPI_SPEAKER_DRILLS[idx % KPI_SPEAKER_DRILLS.length];
    headerBadge = `📊 Ngày 17 · Đọc Số Liệu KPI Mỹ · ${it.metric}`;
    titleText = 'Đọc mạch lạc con số kinh doanh chuẩn giọng phòng họp Mỹ';
    promptEyebrow = it.metric;
    promptText = it.text;
    promptVi = it.vi;
  } else if (featureId === 'smallTalk') {
    const it = SMALL_TALK_DECK[idx % SMALL_TALK_DECK.length];
    headerBadge = `🤝 Ngày 18 · Small Talk Mỹ · ${it.tag}`;
    titleText = 'Luyện mở lời tự nhiên 5 phút đầu gặp đối tác Mỹ';
    promptEyebrow = it.tag;
    promptText = it.opener;
    promptVi = it.vi;
  } else if (featureId === 'fluencyMarathon') {
    const topics = [
      'Describe how electric vehicles are changing transportation in Vietnam over the next five years.',
      'Share your proudest leadership win this year and how your team achieved it.',
      'Explain why customer after-sales care matters more than short-term price discounts.',
    ];
    headerBadge = '🎤 Ngày 19 · Thử Thách Nói Liên Tục 2 Phút (Đo WPM)';
    titleText = 'Nói liên tục không ngắt quãng — dùng từ nối First, Plus, That\'s why!';
    promptEyebrow = 'Chủ đề nói tự do (mục tiêu ≥ 30 từ)';
    promptText = topics[idx % topics.length];
    promptVi = 'Bấm Mic kể tự do theo ý thật của anh, hệ thống tự đếm số từ & tốc độ nói!';
  } else if (featureId === 'nativeUpgrade') {
    const it = NATIVE_UPGRADE_PAIRS[idx % NATIVE_UPGRADE_PAIRS.length];
    headerBadge = '🧠 Ngày 20 · Nâng Cấp Câu Việt–Anh → Bản Xứ Mỹ';
    titleText = `❌ Tránh nói: "${it.stiff}"`;
    promptEyebrow = '✅ Nói chuẩn người Mỹ';
    promptText = it.native;
    extraBox = `<div class="coach-tip-box"><strong>💡 Vì sao người Mỹ nói vậy:</strong> ${esc(it.why)}</div>`;
  } else if (featureId === 'usIdioms') {
    const it = US_OFFICE_IDIOMS[idx % US_OFFICE_IDIOMS.length];
    headerBadge = `🗣 Ngày 22 · Thành Ngữ Mỹ · "${it.idiom}"`;
    titleText = `${it.idiom} = ${it.vi}`;
    promptEyebrow = 'Đọc & dùng ngay trong câu thật';
    promptText = it.sentence;
    promptVi = it.vi;
  } else if (featureId === 'smartDebate') {
    const it = SMART_DEBATE_TOPICS[idx % SMART_DEBATE_TOPICS.length];
    headerBadge = '🎭 Ngày 23 · Tranh Luận 2 Chiều với Cô Emma';
    titleText = it.topic;
    promptEyebrow = 'Cô Emma phản biện ngược lại anh';
    promptText = it.emmaCounter;
    promptVi = it.vi;
    hintHtml = `<strong>💡 Mẫu bảo vệ quan điểm:</strong> "${esc(it.sampleDefense)}"`;
  } else if (featureId === 'usTripChain') {
    const it = US_TRIP_STAGES[idx % US_TRIP_STAGES.length];
    headerBadge = `✈️ Ngày 24 · Chuyến Công Tác Mỹ 4 Chặng`;
    titleText = it.stage;
    promptEyebrow = it.stage;
    promptText = it.askEn;
    promptVi = it.askVi;
    hintHtml = `<strong>💡 Mẫu trả lời chuẩn Mỹ:</strong> "${esc(it.sample)}"`;
  } else if (featureId === 'intonationMirror') {
    const it = INTONATION_MIRROR_DRILLS[idx % INTONATION_MIRROR_DRILLS.length];
    headerBadge = '🎵 Ngày 25 · Shadowing Nhịp Ngữ Điệu Mỹ';
    titleText = it.pattern;
    promptEyebrow = 'Nhấn từ IN HOA & lên/xuống theo mũi tên ↗ ↘';
    promptText = it.display;
    extraBox = `<div class="coach-tip-box"><strong>🎯 Mẹo ngữ điệu:</strong> ${esc(it.tip)}</div>`;
  } else {
    const it = UNSCRIPTED_NEGO_TURNS[idx % UNSCRIPTED_NEGO_TURNS.length];
    headerBadge = '🤝 Ngày 27 · Đàm Phán Đa Vòng Không Kịch Bản';
    titleText = it.turn;
    promptEyebrow = it.turn;
    promptText = it.partner;
    promptVi = it.vi;
    hintHtml = `<strong>💡 Chiến thuật đáp Win-Win:</strong> "${esc(it.sample)}"`;
  }

  return `
    <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="ext-tool-${esc(featureId)}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <div>
          <span class="chip chip-coral">${esc(headerBadge)}</span>
          <h3 style="font-size:17.5px; color:var(--navy-900); margin-top:4px;">${esc(titleText)}</h3>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="ext-next-btn">Câu tiếp →</button>
      </div>
      ${extraBox}
      ${speakDock({
        idleLabel: 'Chạm Mic luyện nói thành tiếng ngay!',
        listeningLabel: 'Đang thu giọng Mỹ của anh...',
        promptEyebrow,
        promptText,
        promptVi,
        promptAudio: promptText.replace(/[↗↘]/g, ''),
        hintHtml,
        inputPlaceholder: 'Hoặc gõ câu tiếng Anh của anh để chấm...',
        submitLabel: 'Chấm →',
      })}
      ${feedbackHtml}
    </section>
  `;
}
