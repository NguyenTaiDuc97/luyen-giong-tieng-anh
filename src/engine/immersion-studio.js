// Immersion Studio v52 — Interactive 4-Stage Immersion Engine (EN, ZH & RU)
// Features:
//   - Focus Stage Mode (distraction-free, large 3-tier typography)
//   - Live Karaoke Word-by-Word / Hanzi Highlight synced to HTMLAudioElement or fallback timing
//   - Live Voice Orb driven by optional Web Audio AnalyserNode + smooth organic fallback pulse
//   - Musical Combo Fire Badge + CSS Particle Confetti Burst
//   - 2-Voice Dialogue Podcast (Male A + Female B) with Web Audio Ambience (Cafe / Meeting / Airport)
//   - Infinite Continuous Episodes + On-Demand Custom Episode Generator

import { ambienceEngine } from './ambience.js';
import {
  playComboChime,
  playCountdownBeat,
  playEpisodeCompleteFanfare,
  playSoftTap,
} from './sfx.js';
import {
  advanceOrCreateNextEpisode,
  completeEpisode,
  generateCustomEpisode,
  getActiveEpisode,
  recordComboHit,
  selectEpisode,
  setFocusMode,
  shuffleTodayEpisode,
} from '../data/immersion-episodes.js';
import { getVnShortDateLabel } from './daily-rotation.js';

const AMBIENCE_OPTIONS = [
  { id: 'quiet', icon: '🔇', label: 'Phòng thu' },
  { id: 'cafe', icon: '☕', label: 'Cà phê' },
  { id: 'meeting', icon: '🏢', label: 'Phòng họp' },
  { id: 'airport', icon: '✈️', label: 'Sân bay' },
];

const STAGES = [
  { id: 'podcast', icon: '🎧', label: 'Đối thoại' },
  { id: 'chunks', icon: '💡', label: '3 Cụm hay' },
  { id: 'roleplay', icon: '🎭', label: 'Nhập vai' },
  { id: 'shadowing', icon: '🎙', label: 'Shadowing' },
];

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getAmbienceMeta(id) {
  return AMBIENCE_OPTIONS.find((a) => a.id === id) || AMBIENCE_OPTIONS[0];
}

export function renderKaraokeSpansHtml(text, lang = 'en') {
  const raw = String(text || '');
  if (!raw) return '';
  if (lang === 'zh') {
    const chars = [...raw];
    return chars
      .map((ch, i) => `<span class="im-kw" data-kw="${i}">${esc(ch)}</span>`)
      .join('');
  }
  const tokens = raw.split(/(\s+)/);
  let idx = 0;
  return tokens
    .map((tok) => {
      if (!tok || /^\s+$/.test(tok)) return tok;
      return `<span class="im-kw" data-kw="${idx++}">${esc(tok)}</span>`;
    })
    .join('');
}

function scoreSpokenAttempt(lang, target, spoken) {
  const s = String(spoken || '').trim();
  const t = String(target || '').trim();
  if (!s || !t) return { score: 0, matched: 0, total: 1, feedback: 'Chưa nghe rõ giọng, thử nói gần micro hơn nhé!' };

  if (lang === 'zh') {
    const clean = (x) => [...x.replace(/[^\u4e00-\u9fff]/g, '')];
    const tChars = clean(t);
    const pool = clean(s);
    if (!tChars.length) return { score: 80, matched: 1, total: 1, feedback: 'Tuyệt vời!' };
    let matched = 0;
    for (const ch of tChars) {
      const i = pool.indexOf(ch);
      if (i >= 0) {
        matched += 1;
        pool.splice(i, 1);
      }
    }
    const score = Math.min(99, Math.max(38, Math.round((matched / tChars.length) * 100)));
    return {
      score,
      matched,
      total: tChars.length,
      feedback: score >= 85 ? 'Phát âm rõ ràng, thanh điệu rất mượt!' : score >= 70 ? 'Khá chuẩn rồi! Nói lại 1 lần để ăn Combo nhé.' : 'Thử nghe chậm 0.85x và nhại theo từng cụm nhé.',
    };
  }

  const tokenize = (x) =>
    x
      .replace(/[\u0301]/g, '')
      .toLowerCase()
      .replace(lang === 'ru' ? /[^а-яё0-9\s]/gi : /[^a-z0-9'\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
  const tWords = tokenize(t);
  const sSet = new Set(tokenize(s));
  if (!tWords.length) return { score: 80, matched: 1, total: 1, feedback: 'Rất tốt!' };
  let matched = 0;
  for (const w of tWords) {
    if (sSet.has(w)) matched += 1;
  }
  const score = Math.min(99, Math.max(38, Math.round((matched / tWords.length) * 100)));
  return {
    score,
    matched,
    total: tWords.length,
    feedback: score >= 85 ? 'Ngữ điệu tự nhiên & bắt nhịp cực chuẩn!' : score >= 70 ? 'Tốt lắm! Nhấn rõ từ khóa chính là lên 90+ ngay.' : 'Bấm nghe mẫu rồi nói đuổi theo nhịp Karaoke nhé.',
  };
}

/**
 * Renders the compact Midnight-Aurora Hero Card right on the Today Hub (EN, ZH & RU).
 */
export function renderImmersionHeroCardHtml(lang = 'en') {
  const { episode, totalLibraryCount, state } = getActiveEpisode(lang);
  if (!episode) return '';
  const doneCount = (state.completedEpisodeIds || []).length;
  const ringTotal = Math.max(1, totalLibraryCount);
  const pct = Math.min(100, Math.round((doneCount / ringTotal) * 100));
  const r = 22;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (pct / 100) * circ;
  const amb = getAmbienceMeta(episode.ambience);
  const speakerA = episode.speakers?.A?.name || 'A';
  const speakerB = episode.speakers?.B?.name || 'B';
  const combo = state.comboStreak || 0;
  const comboBadge = combo > 0 ? `🔥 Combo x${combo}` : '♾️ Vô hạn';
  const audiencePronoun = lang === 'zh' ? 'Vi' : lang === 'ru' ? 'bạn' : 'anh';

  return `
    <div class="im-hero-card accent-${esc(episode.accent || 'aurora')}" data-immersion-lang="${esc(lang)}">
      <div class="im-hero-top">
        <span class="im-hero-kicker">🎬 HÔM NAY ${getVnShortDateLabel()} · 2 GIỌNG</span>
        <div class="im-hero-top-right">
          <button type="button" class="im-shuffle-pill" data-immersion-action="shuffle-episode" title="Đổi ngay chủ đề mới hôm nay">🔀 Đổi</button>
          <span class="im-combo-pill ${combo >= 2 ? 'hot' : ''}">${comboBadge}</span>
        </div>
      </div>

      <div class="im-hero-main">
        <div class="im-hero-copy">
          <div class="im-hero-title-row">
            <span class="im-hero-emoji">${esc(episode.icon)}</span>
            <h2 class="im-hero-title">${esc(episode.title)}</h2>
          </div>
          <p class="im-hero-sub">${esc(episode.subtitle)}</p>
          <div class="im-hero-chips">
            <span class="im-meta-chip">🎙 ${esc(speakerA)} &amp; ${esc(speakerB)}</span>
            <span class="im-meta-chip">${amb.icon} ${esc(amb.label)}</span>
            <span class="im-meta-chip">${esc(episode.level)}</span>
          </div>
        </div>

        <div class="im-ring-wrap" title="Tiến độ các tập đã hoàn thành">
          <svg viewBox="0 0 56 56" class="im-ring-svg" aria-hidden="true">
            <circle cx="28" cy="28" r="${r}" class="im-ring-bg"></circle>
            <circle cx="28" cy="28" r="${r}" class="im-ring-fg" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"></circle>
          </svg>
          <div class="im-ring-text">
            <strong>${doneCount}/${ringTotal}</strong>
            <span>tập</span>
          </div>
        </div>
      </div>

      <button type="button" class="im-hero-cta" data-immersion-action="open-episode">
        <span>▶ Vào Tập Học (5 phút)</span>
      </button>

      <div class="im-hero-secondary-row">
        <button type="button" class="im-hero-sec-btn" data-immersion-action="open-podcast">
          🎧 Podcast 2 Giọng
        </button>
        <button type="button" class="im-hero-sec-btn" data-immersion-action="open-custom">
          ✨ Tạo tập mới
        </button>
      </div>
    </div>
  `;
}

function spawnMiniConfetti(containerEl) {
  if (!containerEl || typeof document === 'undefined') return;
  const colors = ['#38BDF8', '#A78BFA', '#34D399', '#FBBF24', '#F472B6', '#FFFFFF'];
  const layer = document.createElement('div');
  layer.className = 'im-confetti-layer';
  for (let i = 0; i < 14; i++) {
    const dot = document.createElement('span');
    dot.className = 'im-confetti-dot';
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
    const dist = 46 + Math.random() * 68;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 22;
    dot.style.setProperty('--tx', `${tx.toFixed(1)}px`);
    dot.style.setProperty('--ty', `${ty.toFixed(1)}px`);
    dot.style.background = colors[i % colors.length];
    dot.style.animationDelay = `${(Math.random() * 0.08).toFixed(2)}s`;
    layer.appendChild(dot);
  }
  containerEl.appendChild(layer);
  setTimeout(() => {
    try { layer.remove(); } catch {}
  }, 950);
}

/**
 * Creates a singleton interactive Immersion Studio modal controller for a given language.
 */
export function createImmersionStudioController({
  lang = 'en',
  speechEngine,
  onReward,
  onToast,
  onStateChange,
} = {}) {
  let modalEl = null;
  let open = false;
  let stage = 'podcast'; // podcast | chunks | roleplay | shadowing
  let chunkIdx = 0;
  let speed = lang === 'zh' ? 0.92 : 1.0;
  let ambienceMode = 'quiet';
  let customOpen = false;
  let generating = false;
  let showHint = false;
  let playingTurnIdx = -1;
  let podcastPlaying = false;
  let podcastRunToken = 0;
  let countdownText = '';
  let listening = false;
  let lastScore = null;
  let episodeDoneBanner = false;
  let karaokeRaf = 0;
  let orbRaf = 0;
  let orbAudioCtx = null;
  let orbAnalyser = null;

  function stopKaraoke() {
    if (karaokeRaf) {
      cancelAnimationFrame(karaokeRaf);
      karaokeRaf = 0;
    }
    if (!modalEl) return;
    modalEl.querySelectorAll('.im-kw.active').forEach((el) => el.classList.remove('active'));
  }

  function startKaraoke(containerEl, text, rateVal = 1.0, tokenCheck = null) {
    stopKaraoke();
    if (!containerEl) return;
    const spans = [...containerEl.querySelectorAll('.im-kw')];
    if (!spans.length) return;
    const cleanLen = Math.max(1, String(text || '').trim().length);
    const estDurationMs =
      lang === 'zh'
        ? Math.max(1300, (cleanLen * 290) / Math.max(0.7, rateVal))
        : Math.max(1400, (cleanLen * 72) / Math.max(0.7, rateVal));
    const startedAt = performance.now();

    const tick = () => {
      if (!open || (tokenCheck && !tokenCheck())) {
        stopKaraoke();
        return;
      }
      const audioEl = speechEngine?.currentAudio || speechEngine?.currentAudioEl || null;
      let progress = 0;
      if (audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0.25 && !audioEl.paused) {
        progress = Math.min(0.999, audioEl.currentTime / audioEl.duration);
      } else {
        progress = Math.min(0.999, (performance.now() - startedAt) / estDurationMs);
      }
      const activeIdx = Math.min(spans.length - 1, Math.floor(progress * spans.length));
      spans.forEach((sp, i) => {
        sp.classList.toggle('active', i === activeIdx);
        sp.classList.toggle('spoken', i < activeIdx);
      });
      if (progress < 0.998 || (audioEl && !audioEl.paused && !audioEl.ended)) {
        karaokeRaf = requestAnimationFrame(tick);
      }
    };
    karaokeRaf = requestAnimationFrame(tick);
  }

  function stopOrbAnimation() {
    if (orbRaf) {
      cancelAnimationFrame(orbRaf);
      orbRaf = 0;
    }
    if (orbAudioCtx) {
      try { orbAudioCtx.close(); } catch {}
      orbAudioCtx = null;
      orbAnalyser = null;
    }
    const orb = modalEl?.querySelector?.('#im-voice-orb');
    if (orb) orb.style.setProperty('--orb-level', '0');
  }

  function startOrbAnimation() {
    stopOrbAnimation();
    const orb = modalEl?.querySelector?.('#im-voice-orb');
    if (!orb) return;

    let freqData = null;
    try {
      const stream = speechEngine?.micStream || null;
      const AudioCtx = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;
      if (stream && AudioCtx && stream.active) {
        orbAudioCtx = new AudioCtx();
        const src = orbAudioCtx.createMediaStreamSource(stream);
        orbAnalyser = orbAudioCtx.createAnalyser();
        orbAnalyser.fftSize = 64;
        src.connect(orbAnalyser);
        freqData = new Uint8Array(orbAnalyser.frequencyBinCount);
      }
    } catch {
      orbAnalyser = null;
      freqData = null;
    }

    const t0 = performance.now();
    const loop = () => {
      if (!open || !listening) {
        stopOrbAnimation();
        return;
      }
      const curOrb = modalEl?.querySelector?.('#im-voice-orb');
      if (!curOrb) {
        stopOrbAnimation();
        return;
      }
      let level = 0;
      if (orbAnalyser && freqData) {
        try {
          orbAnalyser.getByteFrequencyData(freqData);
          let sum = 0;
          for (let i = 0; i < freqData.length; i++) sum += freqData[i];
          level = Math.min(1, sum / (freqData.length * 140));
        } catch {
          level = 0;
        }
      }
      if (level < 0.08) {
        const dt = (performance.now() - t0) / 1000;
        level = 0.25 + 0.22 * Math.sin(dt * 5.2) + 0.14 * Math.sin(dt * 11.1);
      }
      curOrb.style.setProperty('--orb-level', Math.max(0.05, Math.min(1, level)).toFixed(3));
      orbRaf = requestAnimationFrame(loop);
    };
    orbRaf = requestAnimationFrame(loop);
  }

  function stopAllMedia() {
    podcastRunToken += 1;
    podcastPlaying = false;
    playingTurnIdx = -1;
    countdownText = '';
    listening = false;
    stopKaraoke();
    stopOrbAnimation();
    try { speechEngine?.stopSpeaking?.(); } catch {}
    try { speechEngine?.stopListening?.(); } catch {}
  }

  function closeModal() {
    stopAllMedia();
    try { ambienceEngine.stop(); } catch {}
    open = false;
    if (modalEl) {
      modalEl.remove();
      modalEl = null;
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', onEscKey);
    }
    try { onStateChange?.(); } catch {}
  }

  function onEscKey(e) {
    if (e.key === 'Escape' && open) closeModal();
  }

  function ensureModal() {
    if (typeof document === 'undefined') return null;
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.id = 'immersion-studio-modal';
      modalEl.className = 'im-overlay';
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeModal();
      });
      document.body.appendChild(modalEl);
    }
    return modalEl;
  }

  async function speakWithKaraoke(text, containerSelector, { voiceGender = null, rate = speed, tokenCheck = null } = {}) {
    if (!speechEngine?.speak) return false;
    const container = modalEl?.querySelector?.(containerSelector) || null;
    startKaraoke(container, text, rate, tokenCheck);
    try {
      await speechEngine.speak(text, { rate, voiceGender });
    } catch {}
    stopKaraoke();
    return true;
  }

  async function playPodcastSequence() {
    if (podcastPlaying) {
      stopAllMedia();
      render();
      return;
    }
    const { episode } = getActiveEpisode(lang);
    if (!episode) return;
    stopAllMedia();
    podcastPlaying = true;
    const myToken = podcastRunToken;
    const isAlive = () => open && podcastPlaying && podcastRunToken === myToken;

    if (ambienceMode && ambienceMode !== 'quiet') {
      try { ambienceEngine.start(ambienceMode); } catch {}
    }

    for (let i = 0; i < episode.dialogue.length; i++) {
      if (!isAlive()) break;
      const turn = episode.dialogue[i];
      playingTurnIdx = i;
      render();
      const gender = episode.speakers?.[turn.speaker]?.gender || (turn.speaker === 'A' ? 'male' : 'female');
      await speakWithKaraoke(turn.text, `[data-im-bubble-text="${i}"]`, {
        voiceGender: gender,
        rate: speed,
        tokenCheck: isAlive,
      });
      if (!isAlive()) break;
      await new Promise((r) => setTimeout(r, 260));
    }
    if (podcastRunToken === myToken) {
      podcastPlaying = false;
      playingTurnIdx = -1;
      stopKaraoke();
      render();
    }
  }

  function handleMicPractice(targetText, { isFinalShadow = false } = {}) {
    if (listening) {
      stopOrbAnimation();
      try { speechEngine?.stopListening?.(); } catch {}
      listening = false;
      render();
      return;
    }
    stopAllMedia();
    listening = true;
    lastScore = null;
    render();
    startOrbAnimation();

    const finishWithResult = (raw) => {
      listening = false;
      stopOrbAnimation();
      const spoken = typeof raw === 'string' ? raw : raw?.transcript || raw?.alternatives?.[0]?.transcript || '';
      const res = scoreSpokenAttempt(lang, targetText, spoken);
      const comboInfo = recordComboHit(lang, res.score);
      lastScore = { ...res, spoken, comboStreak: comboInfo.comboStreak, isHot: comboInfo.isHot };

      if (res.score >= 80) {
        playComboChime(comboInfo.comboStreak);
        try { onReward?.(25); } catch {}
      } else if (res.score >= 65) {
        playSoftTap();
        try { onReward?.(12); } catch {}
      }

      if (isFinalShadow && res.score >= 65) {
        const { episode } = getActiveEpisode(lang);
        if (episode) {
          completeEpisode(lang, episode.id);
          episodeDoneBanner = true;
          playEpisodeCompleteFanfare();
          try { onReward?.(60); } catch {}
        }
      }

      render();
      if (res.score >= 80) {
        spawnMiniConfetti(modalEl?.querySelector?.('.im-stage-card'));
      }
      try { onStateChange?.(); } catch {}
    };

    try {
      const started = speechEngine?.startListening?.({
        fastMode: true,
        silenceMs: 1600,
        onResult: (r) => finishWithResult(r),
        onError: () => {
          listening = false;
          stopOrbAnimation();
          render();
        },
        onEnd: () => {
          if (listening) {
            listening = false;
            stopOrbAnimation();
            render();
          }
        },
      });
      if (started === false) {
        listening = false;
        stopOrbAnimation();
        render();
      }
    } catch {
      listening = false;
      stopOrbAnimation();
      render();
    }
  }

  async function runShadowCountdownAndPlay(text) {
    stopAllMedia();
    const myToken = podcastRunToken;
    const isAlive = () => open && podcastRunToken === myToken;
    const steps = ['3', '2', '1'];
    for (const s of steps) {
      if (!isAlive()) return;
      countdownText = s;
      playCountdownBeat(false);
      render();
      await new Promise((r) => setTimeout(r, 560));
    }
    if (!isAlive()) return;
    countdownText = 'GO!';
    playCountdownBeat(true);
    render();
    await new Promise((r) => setTimeout(r, 260));
    if (!isAlive()) return;
    countdownText = '';
    render();
    await speakWithKaraoke(text, '#im-stage-target', { rate: speed, tokenCheck: isAlive });
    if (isAlive()) {
      handleMicPractice(text, { isFinalShadow: true });
    }
  }

  function renderOrbSection(captionText, { isFinalShadow = false, targetText = '' } = {}) {
    return `
      <div class="im-orb-wrap">
        <button type="button" class="im-orb-btn ${listening ? 'recording' : ''}" id="im-voice-orb" data-im-mic-target="${esc(targetText)}" data-im-mic-final="${isFinalShadow ? '1' : '0'}" aria-label="Bấm để nói">
          <span class="im-orb-ring ring-1"></span>
          <span class="im-orb-ring ring-2"></span>
          <span class="im-orb-core">${listening ? '⏹' : '🎙'}</span>
        </button>
        <div class="im-orb-caption">${esc(countdownText ? `Nhịp chuẩn bị: ${countdownText}` : listening ? 'Đang lắng nghe giọng nói...' : captionText)}</div>
      </div>
    `;
  }

  function renderScoreCard() {
    if (!lastScore) return '';
    const tone = lastScore.score >= 85 ? 'good' : lastScore.score >= 65 ? 'mid' : 'low';
    return `
      <div class="im-score-card tone-${tone}">
        <div class="im-score-head">
          <strong>${lastScore.score}/100</strong>
          ${lastScore.comboStreak >= 2 ? `<span class="im-combo-pill hot">🔥 Combo x${lastScore.comboStreak}</span>` : ''}
          <span class="im-score-sub">${lastScore.matched}/${lastScore.total} khớp</span>
        </div>
        <p class="im-score-fb">${esc(lastScore.feedback)}</p>
        ${lastScore.spoken ? `<p class="im-score-heard">Nghe được: “${esc(lastScore.spoken)}”</p>` : ''}
      </div>
    `;
  }

  function render() {
    if (!open) return;
    const root = ensureModal();
    if (!root) return;
    const { episode, visibleEpisodes, totalLibraryCount, state } = getActiveEpisode(lang);
    const focus = Boolean(state.focusMode);
    const completedSet = new Set(state.completedEpisodeIds || []);
    const combo = state.comboStreak || 0;
    const curChunk = episode.chunks[chunkIdx] || episode.chunks[0];
    const audienceLabel = lang === 'zh' ? 'Vi' : lang === 'ru' ? 'bạn' : 'anh';

    let stageBody = '';
    if (stage === 'podcast') {
      stageBody = `
        <div class="im-amb-strip" role="group" aria-label="Âm thanh nền">
          ${AMBIENCE_OPTIONS.map((a) => `
            <button type="button" class="im-amb-pill ${ambienceMode === a.id ? 'active' : ''}" data-im-amb="${a.id}">
              ${a.icon} ${esc(a.label)}
            </button>
          `).join('')}
        </div>

        <div class="im-dialogue-list">
          ${episode.dialogue.map((turn, i) => {
            const sp = episode.speakers?.[turn.speaker] || { name: turn.speaker, gender: i % 2 === 0 ? 'male' : 'female' };
            const isA = turn.speaker === 'A';
            const isPlaying = playingTurnIdx === i;
            return `
              <button type="button" class="im-bubble ${isA ? 'speaker-a' : 'speaker-b'} ${isPlaying ? 'playing' : ''}" data-im-play-turn="${i}">
                <div class="im-bubble-head">
                  <strong>${isA ? '🎙' : '🎧'} ${esc(sp.name)} (${turn.speaker})</strong>
                  <span>${isPlaying ? '🔊 Đang đọc...' : 'Chạm nghe ›'}</span>
                </div>
                <div class="im-bubble-text ${lang === 'zh' ? 'zh-hanzi' : ''}" data-im-bubble-text="${i}">${renderKaraokeSpansHtml(turn.text, lang)}</div>
                <div class="im-bubble-phon">${esc(turn.phonetic)}</div>
                <div class="im-bubble-vi">${esc(turn.vi)}</div>
              </button>
            `;
          }).join('')}
        </div>

        <button type="button" class="im-primary-btn" id="im-play-podcast-btn">
          ${podcastPlaying ? '⏹ Dừng đối thoại 2 giọng' : '▶ Phát đối thoại 2 giọng'}
        </button>

        <div class="im-bottom-actions">
          <button type="button" class="im-secondary-btn" data-im-stage="chunks">💡 3 Cụm đắt giá ›</button>
          <button type="button" class="im-secondary-btn accent" data-im-stage="roleplay">🎭 Đóng vai B ›</button>
        </div>
      `;
    } else if (stage === 'chunks') {
      stageBody = `
        <div class="im-chunk-pills">
          ${episode.chunks.map((_, i) => `
            <button type="button" class="im-pill-sm ${i === chunkIdx ? 'active' : ''}" data-im-chunk="${i}">Cụm ${i + 1}/3</button>
          `).join('')}
          <div class="im-speed-group">
            ${[0.85, 1.0].map((sp) => `
              <button type="button" class="im-speed-btn ${speed === sp ? 'active' : ''}" data-im-speed="${sp}">${sp}x</button>
            `).join('')}
          </div>
        </div>

        <div class="im-stage-card">
          <div class="im-target-big ${lang === 'zh' ? 'zh-hanzi' : ''}" id="im-stage-target">${renderKaraokeSpansHtml(curChunk.phrase, lang)}</div>
          <div class="im-stage-phon">${esc(curChunk.phonetic)}</div>
          <div class="im-stage-vi">${esc(curChunk.vi)}</div>
          <div class="im-stage-tip">🇻🇳 ${esc(curChunk.tip)}</div>

          <div class="im-bottom-actions" style="margin-top:12px">
            <button type="button" class="im-secondary-btn" id="im-play-target-btn" data-im-play-text="${esc(curChunk.phrase)}">🔊 Nghe (${speed}x)</button>
            <button type="button" class="im-secondary-btn accent" id="im-next-chunk-btn">
              ${chunkIdx < episode.chunks.length - 1 ? 'Cụm tiếp ›' : 'Sang Nhập vai ›'}
            </button>
          </div>

          ${renderOrbSection('Bấm quả cầu để đọc lại cụm này', { targetText: curChunk.phrase })}
          ${renderScoreCard()}
        </div>
      `;
    } else if (stage === 'roleplay') {
      const rp = episode.roleplay;
      stageBody = `
        <div class="im-stage-card">
          <button type="button" class="im-bubble speaker-a" style="width:100%;margin-bottom:10px" id="im-play-coach-btn" data-im-play-text="${esc(rp.coachPrompt)}" data-im-play-gender="male">
            <div class="im-bubble-head">
              <strong>🎙 ${esc(episode.speakers?.A?.name || 'Coach')} hỏi:</strong>
              <span>🔊 Nghe lại</span>
            </div>
            <div class="im-bubble-text ${lang === 'zh' ? 'zh-hanzi' : ''}" id="im-coach-text">${renderKaraokeSpansHtml(rp.coachPrompt, lang)}</div>
            <div class="im-bubble-phon">${esc(rp.coachPhonetic)}</div>
            <div class="im-bubble-vi">${esc(rp.coachVi)}</div>
          </button>

          <div class="im-roleplay-cue">
            <strong>🎭 Lượt đáp của ${audienceLabel} (Vai B):</strong>
            <div class="im-target-big sm ${lang === 'zh' ? 'zh-hanzi' : ''}" id="im-stage-target">${renderKaraokeSpansHtml(rp.targetReply, lang)}</div>
            <div class="im-stage-phon">${esc(rp.targetPhonetic)}</div>
            <div class="im-stage-vi">${esc(rp.targetVi)}</div>
            <button type="button" class="im-hint-toggle" id="im-hint-toggle-btn">${showHint ? '🙈 Ẩn gợi ý' : '💡 Xem gợi ý cách mở lời'}</button>
            ${showHint ? `<div class="im-stage-tip">${esc(rp.hintVi)}</div>` : ''}
          </div>

          <div class="im-bottom-actions" style="margin-top:10px">
            <button type="button" class="im-secondary-btn" id="im-play-reply-btn" data-im-play-text="${esc(rp.targetReply)}" data-im-play-gender="female">🔊 Nghe mẫu B</button>
            <button type="button" class="im-secondary-btn accent" data-im-stage="shadowing">🎙 Shadowing ›</button>
          </div>

          ${renderOrbSection('Bấm quả cầu để trả lời vai B', { targetText: rp.targetReply })}
          ${renderScoreCard()}
        </div>
      `;
    } else {
      const sh = episode.shadowing;
      stageBody = `
        <div class="im-chunk-pills">
          <span class="im-meta-chip">🎙 Chốt hạ tập</span>
          <div class="im-speed-group">
            ${[0.85, 1.0, 1.15].map((sp) => `
              <button type="button" class="im-speed-btn ${speed === sp ? 'active' : ''}" data-im-speed="${sp}">${sp}x</button>
            `).join('')}
          </div>
        </div>

        <div class="im-stage-card">
          <div class="im-target-big ${lang === 'zh' ? 'zh-hanzi' : ''}" id="im-stage-target">${renderKaraokeSpansHtml(sh.text, lang)}</div>
          <div class="im-stage-phon">${esc(sh.phonetic)}</div>
          <div class="im-stage-vi">${esc(sh.vi)}</div>
          <div class="im-stage-tip">🎯 ${esc(sh.focus)}</div>

          <div class="im-bottom-actions" style="margin-top:12px">
            <button type="button" class="im-secondary-btn" id="im-play-target-btn" data-im-play-text="${esc(sh.text)}">🔊 Nghe mẫu (${speed}x)</button>
            <button type="button" class="im-secondary-btn accent" id="im-countdown-btn">🥁 Đếm nhịp 3-2-1</button>
          </div>

          ${countdownText ? `<div class="im-countdown-badge">${esc(countdownText)}</div>` : ''}
          ${renderOrbSection('Bấm quả cầu nói đuổi theo nhịp Karaoke', { isFinalShadow: true, targetText: sh.text })}
          ${renderScoreCard()}

          <button type="button" class="im-complete-btn" id="im-complete-ep-btn">
            ${episodeDoneBanner || completedSet.has(episode.id) ? '🚀 Mở Tập Mới Tiếp Theo ›' : '✓ Hoàn thành Tập & +60 XP'}
          </button>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="im-sheet accent-${esc(episode.accent || 'aurora')} ${focus ? 'im-focus-mode' : ''}" role="dialog" aria-modal="true" aria-label="Immersion Studio">
        <div class="im-header">
          <div class="im-header-left">
            <span class="im-header-kicker">${esc(episode.icon)} ${esc(episode.title)}</span>
            ${combo >= 2 ? `<span class="im-combo-pill hot">🔥 x${combo}</span>` : ''}
          </div>
          <div class="im-header-actions">
            <button type="button" class="im-icon-btn ${focus ? 'active' : ''}" id="im-focus-toggle-btn" title="Chế độ Sân khấu Tập trung">🎯 Tập trung</button>
            <button type="button" class="im-icon-btn close" id="im-close-btn" aria-label="Đóng">✕</button>
          </div>
        </div>

        <div class="im-ep-strip-wrap">
          <div class="im-ep-strip">
            ${visibleEpisodes.map((ep) => `
              <button type="button" class="im-ep-pill ${ep.id === episode.id ? 'active' : ''}" data-im-ep="${esc(ep.id)}">
                ${esc(ep.icon)} ${esc(ep.title)}${completedSet.has(ep.id) ? ' ✓' : ''}
              </button>
            `).join('')}
            <button type="button" class="im-ep-pill add" id="im-add-ep-btn" ${generating ? 'disabled' : ''}>${generating ? '⏳...' : '＋ Tập mới'}</button>
            <button type="button" class="im-ep-pill custom" id="im-toggle-custom-btn">✨ Tự tạo</button>
          </div>
          <div class="im-ep-count">${visibleEpisodes.length} đang mở · ${totalLibraryCount}+ sẵn có · ♾️ vô hạn</div>
          ${customOpen ? `
            <div class="im-custom-row">
              <input type="text" id="im-custom-input" class="shadow-custom-input" placeholder="Gõ chủ đề muốn học (VD: Đánh golf, Phỏng vấn, Đặt khách sạn...)" />
              <button type="button" class="shadow-custom-submit" id="im-custom-submit-btn" ${generating ? 'disabled' : ''}>${generating ? '⏳...' : 'Tạo tập'}</button>
            </div>
          ` : ''}
        </div>

        <div class="im-stage-tabs" role="tablist">
          ${STAGES.map((st, idx) => `
            <button type="button" class="im-stage-tab ${stage === st.id ? 'active' : ''}" data-im-stage="${st.id}">
              <span>${st.icon}</span> ${idx + 1}. ${st.label}
            </button>
          `).join('')}
        </div>

        <div class="im-body">
          ${stageBody}
        </div>
      </div>
    `;

    bindEvents(episode);
  }

  function bindEvents(episode) {
    if (!modalEl) return;

    modalEl.querySelector('#im-close-btn')?.addEventListener('click', closeModal);

    modalEl.querySelector('#im-focus-toggle-btn')?.addEventListener('click', () => {
      playSoftTap();
      const { state } = getActiveEpisode(lang);
      setFocusMode(lang, !state.focusMode);
      render();
    });

    modalEl.querySelectorAll('[data-im-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSoftTap();
        stopAllMedia();
        stage = btn.dataset.imStage;
        lastScore = null;
        showHint = false;
        render();
      });
    });

    modalEl.querySelectorAll('[data-im-ep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSoftTap();
        stopAllMedia();
        selectEpisode(lang, btn.dataset.imEp);
        chunkIdx = 0;
        lastScore = null;
        episodeDoneBanner = false;
        const { episode: nextEp } = getActiveEpisode(lang);
        ambienceMode = nextEp?.ambience || 'quiet';
        render();
        try { onStateChange?.(); } catch {}
      });
    });

    modalEl.querySelector('#im-add-ep-btn')?.addEventListener('click', async () => {
      if (generating) return;
      stopAllMedia();
      generating = true;
      render();
      try {
        const res = await advanceOrCreateNextEpisode(lang, episode.id);
        chunkIdx = 0;
        stage = 'podcast';
        lastScore = null;
        episodeDoneBanner = false;
        ambienceMode = res.episode?.ambience || 'quiet';
        try { onToast?.('🎬 Tập học mới!', res.message); } catch {}
        try { onStateChange?.(); } catch {}
      } finally {
        generating = false;
        render();
      }
    });

    modalEl.querySelector('#im-toggle-custom-btn')?.addEventListener('click', () => {
      playSoftTap();
      customOpen = !customOpen;
      render();
      if (customOpen) {
        setTimeout(() => modalEl?.querySelector('#im-custom-input')?.focus?.(), 60);
      }
    });

    const handleCustomCreate = async () => {
      const val = (modalEl?.querySelector('#im-custom-input')?.value || '').trim();
      if (!val) {
        try { onToast?.('Nhập chủ đề', 'VD: Họp với đối tác, Đi khám bệnh, Đánh golf...'); } catch {}
        return;
      }
      if (generating) return;
      stopAllMedia();
      generating = true;
      render();
      try {
        const res = await generateCustomEpisode(lang, val);
        customOpen = false;
        chunkIdx = 0;
        stage = 'podcast';
        lastScore = null;
        episodeDoneBanner = false;
        ambienceMode = res.episode?.ambience || 'cafe';
        try { onToast?.('✨ Đã tạo tập mới!', `${res.episode.icon} ${res.episode.title}`); } catch {}
        try { onStateChange?.(); } catch {}
      } finally {
        generating = false;
        render();
      }
    };
    modalEl.querySelector('#im-custom-submit-btn')?.addEventListener('click', handleCustomCreate);
    modalEl.querySelector('#im-custom-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleCustomCreate();
    });

    modalEl.querySelectorAll('[data-im-amb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSoftTap();
        ambienceMode = btn.dataset.imAmb;
        if (ambienceMode === 'quiet') {
          try { ambienceEngine.stop(); } catch {}
        } else {
          try { ambienceEngine.start(ambienceMode); } catch {}
        }
        render();
      });
    });

    modalEl.querySelector('#im-play-podcast-btn')?.addEventListener('click', playPodcastSequence);

    modalEl.querySelectorAll('[data-im-play-turn]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const i = Number(btn.dataset.imPlayTurn);
        const turn = episode.dialogue[i];
        if (!turn) return;
        stopAllMedia();
        playingTurnIdx = i;
        const myToken = podcastRunToken;
        render();
        const gender = episode.speakers?.[turn.speaker]?.gender || (turn.speaker === 'A' ? 'male' : 'female');
        await speakWithKaraoke(turn.text, `[data-im-bubble-text="${i}"]`, {
          voiceGender: gender,
          rate: speed,
          tokenCheck: () => open && podcastRunToken === myToken,
        });
        if (podcastRunToken === myToken) {
          playingTurnIdx = -1;
          render();
        }
      });
    });

    modalEl.querySelectorAll('[data-im-chunk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSoftTap();
        stopAllMedia();
        chunkIdx = Number(btn.dataset.imChunk) || 0;
        lastScore = null;
        render();
      });
    });

    modalEl.querySelector('#im-next-chunk-btn')?.addEventListener('click', () => {
      playSoftTap();
      stopAllMedia();
      if (chunkIdx < episode.chunks.length - 1) {
        chunkIdx += 1;
      } else {
        stage = 'roleplay';
      }
      lastScore = null;
      render();
    });

    modalEl.querySelectorAll('[data-im-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSoftTap();
        speed = Number(btn.dataset.imSpeed) || 1.0;
        render();
      });
    });

    modalEl.querySelector('#im-play-target-btn')?.addEventListener('click', (e) => {
      const text = e.currentTarget.dataset.imPlayText || '';
      if (!text) return;
      stopAllMedia();
      const myToken = podcastRunToken;
      speakWithKaraoke(text, '#im-stage-target', {
        rate: speed,
        tokenCheck: () => open && podcastRunToken === myToken,
      });
    });

    modalEl.querySelector('#im-play-coach-btn')?.addEventListener('click', (e) => {
      const text = e.currentTarget.dataset.imPlayText || '';
      if (!text) return;
      stopAllMedia();
      const myToken = podcastRunToken;
      speakWithKaraoke(text, '#im-coach-text', {
        voiceGender: 'male',
        rate: speed,
        tokenCheck: () => open && podcastRunToken === myToken,
      });
    });

    modalEl.querySelector('#im-play-reply-btn')?.addEventListener('click', (e) => {
      const text = e.currentTarget.dataset.imPlayText || '';
      if (!text) return;
      stopAllMedia();
      const myToken = podcastRunToken;
      speakWithKaraoke(text, '#im-stage-target', {
        voiceGender: 'female',
        rate: speed,
        tokenCheck: () => open && podcastRunToken === myToken,
      });
    });

    modalEl.querySelector('#im-hint-toggle-btn')?.addEventListener('click', () => {
      playSoftTap();
      showHint = !showHint;
      render();
    });

    modalEl.querySelector('#im-countdown-btn')?.addEventListener('click', () => {
      runShadowCountdownAndPlay(episode.shadowing.text);
    });

    modalEl.querySelector('#im-voice-orb')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const targetText = btn.dataset.imMicTarget || '';
      const isFinalShadow = btn.dataset.imMicFinal === '1';
      handleMicPractice(targetText, { isFinalShadow });
    });

    modalEl.querySelector('#im-complete-ep-btn')?.addEventListener('click', async () => {
      const { state: st } = getActiveEpisode(lang);
      const alreadyDone = episodeDoneBanner || (st.completedEpisodeIds || []).includes(episode.id);
      if (alreadyDone) {
        stopAllMedia();
        generating = true;
        render();
        try {
          const res = await advanceOrCreateNextEpisode(lang, episode.id);
          chunkIdx = 0;
          stage = 'podcast';
          lastScore = null;
          episodeDoneBanner = false;
          ambienceMode = res.episode?.ambience || 'quiet';
          try { onToast?.('🚀 Sang tập mới!', res.message); } catch {}
          try { onStateChange?.(); } catch {}
        } finally {
          generating = false;
          render();
        }
        return;
      }

      completeEpisode(lang, episode.id);
      episodeDoneBanner = true;
      playEpisodeCompleteFanfare();
      try { onReward?.(60); } catch {}
      try { onToast?.('🎉 Hoàn thành tập!', `${episode.icon} ${episode.title} · +60 XP`); } catch {}
      try { onStateChange?.(); } catch {}
      render();
      spawnMiniConfetti(modalEl?.querySelector?.('.im-stage-card'));
    });
  }

  function openModal({ startStage = 'podcast', showCustom = false } = {}) {
    playSoftTap();
    const { episode } = getActiveEpisode(lang);
    open = true;
    stage = startStage;
    customOpen = Boolean(showCustom);
    chunkIdx = 0;
    lastScore = null;
    showHint = false;
    episodeDoneBanner = false;
    ambienceMode = episode?.ambience || 'quiet';
    document.addEventListener('keydown', onEscKey);
    render();
    if (showCustom) {
      setTimeout(() => modalEl?.querySelector('#im-custom-input')?.focus?.(), 80);
    }
  }

  function handleAction(action) {
    if (action === 'shuffle-episode') {
      playSoftTap();
      const { episode } = getActiveEpisode(lang);
      const res = shuffleTodayEpisode(lang, episode?.id);
      try { onToast?.('🔀 Đã đổi chủ đề hôm nay!', `${res.episode.icon} ${res.episode.title}`); } catch {}
      try { onStateChange?.(); } catch {}
      return;
    }
    if (action === 'open-podcast') openModal({ startStage: 'podcast', showCustom: false });
    else if (action === 'open-custom') openModal({ startStage: 'podcast', showCustom: true });
    else openModal({ startStage: 'podcast', showCustom: false });
  }

  return {
    openModal,
    closeModal,
    handleAction,
  };
}
