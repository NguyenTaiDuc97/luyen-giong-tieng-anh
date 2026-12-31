// USpeak, HuaSpeak & RuSpeak — v71 Speaking Boss Arena ("⚔️ Đấu Trường Nói Boss")
// & Daily Neon Fortune Wheel ("🎡 Vòng Quay May Mắn") + Gamified Speaking Arcade HUD!
// Turns speaking practice into a true arcade game: Boss HP bars, Critical Hits (>=85% = -2 HP + screen shake),
// 3 Hearts, Trophy Unlocks, Spin Tickets, and zero-dead-end continuous play loops!

import { BOSS_ARENA_DATA } from '../data/boss-arena-pack.js';
import { getAddictiveState } from './addictive-flow-feed.js';
import { playComboChime, playFailTone, playMicStartChime, playPassFanfare, playUnlockClick } from './sfx.js';
import { saveToReflexVault } from './reflex-brain.js';
import { recordSrsAttempt } from './pro-studio-ui.js';
import { recordLearningActivity } from './ai-learning-coach.js';
import { getVnDateKey } from './daily-rotation.js';
import { scorePronunciation } from './scorer.js';
import { scoreMandarinSpeech } from '../zh/engine/scorer-zh.js';

const GAME_STORAGE_PREFIX = 'uspeak_arcade_game_v1_';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getArcadeGameState(lang = 'en') {
  const today = getVnDateKey();
  const fallback = {
    lastFreeTicketDate: today,
    spinTickets: 1, // 1 FREE Daily Spin Ticket every day!
    defeatedBossIds: [],
    trophies: [],
    arcadeXp: 0,
    bossWins: 0,
    bestCritStreak: 0,
    shields: 1,
    xpBoostUntil: 0,
  };
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(`${GAME_STORAGE_PREFIX}${lang}`);
    if (!raw) {
      localStorage.setItem(`${GAME_STORAGE_PREFIX}${lang}`, JSON.stringify(fallback));
      return fallback;
    }
    const p = JSON.parse(raw);
    const st = {
      ...fallback,
      ...p,
      defeatedBossIds: Array.isArray(p.defeatedBossIds) ? p.defeatedBossIds : [],
      trophies: Array.isArray(p.trophies) ? p.trophies : [],
      spinTickets: Math.max(0, Number(p.spinTickets) || 0),
      arcadeXp: Math.max(0, Number(p.arcadeXp) || 0),
      bossWins: Math.max(0, Number(p.bossWins) || 0),
      bestCritStreak: Math.max(0, Number(p.bestCritStreak) || 0),
      shields: Math.max(0, Number(p.shields) || 0),
      xpBoostUntil: Number(p.xpBoostUntil) || 0,
    };
    // Grant 1 FREE daily spin ticket automatically on every new Vietnam day!
    if (st.lastFreeTicketDate !== today) {
      st.lastFreeTicketDate = today;
      st.spinTickets += 1;
      saveArcadeGameState(lang, st);
    }
    return st;
  } catch {
    return fallback;
  }
}

function saveArcadeGameState(lang, st) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(`${GAME_STORAGE_PREFIX}${lang}`, JSON.stringify(st));
  } catch {}
}

export function grantArcadeSpinTicket(lang = 'en', count = 1) {
  const st = getArcadeGameState(lang);
  st.spinTickets += Math.max(1, Number(count) || 1);
  saveArcadeGameState(lang, st);
  return st;
}

function computeArcadeRank(arcadeXp, bossWins) {
  const level = Math.floor(arcadeXp / 120) + 1;
  const pct = Math.min(100, Math.round(((arcadeXp % 120) / 120) * 100));
  let rank = '🥉 Tân Binh';
  if (bossWins >= 5 || level >= 12) rank = '👑 Đế Vương Ngôn Ngữ';
  else if (bossWins >= 3 || level >= 7) rank = '💎 Huyền Thoại';
  else if (bossWins >= 2 || level >= 4) rank = '🥇 Thợ Săn Bản Xứ';
  else if (bossWins >= 1 || level >= 2) rank = '🥈 Chiến Binh';
  return { level, pct, rank };
}

function scoreBossStrike(lang, targetText, resultPayload, targetPhonetic = '') {
  const transcript = String(resultPayload?.transcript || '').trim();
  const alts = Array.isArray(resultPayload?.alternatives) && resultPayload.alternatives.length
    ? resultPayload.alternatives
    : transcript
      ? [{ transcript, confidence: 0.86 }]
      : [];

  if (!transcript) {
    return { overall: 0, words: [], transcript: '' };
  }
  if (lang === 'zh') {
    const r = scoreMandarinSpeech(targetText, alts, targetPhonetic);
    return {
      overall: Number(r?.overall) || 0,
      words: (r?.wordResults || []).map((w) => ({ text: w.word, status: w.status || 'fair' })),
      transcript: r?.bestTranscript || transcript,
    };
  }
  if (lang === 'ru') {
    const norm = (s) =>
      String(s || '')
        .toLowerCase()
        .replace(/ё/g, 'е')
        .replace(/[^\p{L}\s]/gu, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    const tks = norm(targetText);
    const sp = new Set(norm(transcript));
    const words = targetText
      .split(/\s+/)
      .filter(Boolean)
      .map((raw) => ({ text: raw, status: sp.has(norm(raw)[0] || '') ? 'good' : 'poor' }));
    const hit = tks.filter((t) => sp.has(t)).length;
    return { overall: Math.min(100, Math.round((hit / Math.max(1, tks.length)) * 100)), words, transcript };
  }
  const r = scorePronunciation(targetText, transcript, alts);
  return {
    overall: Number(r?.overall) || 0,
    words: (r?.words || []).map((w) => ({ text: w.display || w.target || '', status: w.status || 'fair' })),
    transcript: r?.bestTranscript || transcript,
  };
}

/**
 * Gamified Arcade Game Hub Card right at the top of Today Hub (EN, ZH & RU).
 */
export function renderArcadeGameHubHtml(lang = 'en') {
  const g = getArcadeGameState(lang);
  const adx = getAddictiveState(lang);
  const bosses = BOSS_ARENA_DATA[lang] || BOSS_ARENA_DATA.en;
  const defeatedSet = new Set(g.defeatedBossIds);
  const nextBoss = bosses.find((b) => !defeatedSet.has(b.id)) || bosses[bosses.length - 1];
  const defeatedCount = bosses.filter((b) => defeatedSet.has(b.id)).length;
  const { level, pct, rank } = computeArcadeRank(g.arcadeXp, defeatedCount);
  const boostActive = g.xpBoostUntil > Date.now();

  return `
    <div class="arc-hub-card" data-arc-lang="${lang}">
      <div class="arc-hub-top">
        <div class="arc-player-meta">
          <span class="arc-kicker">🎮 ARCADE LUYỆN NÓI · LV.${level} ${rank} ${boostActive ? '· 🔥 x2 XP' : ''}</span>
          <strong class="arc-subline">🏆 ${defeatedCount}/${bosses.length} Boss KO · 🎯 ${adx.todayCards}/${adx.dailyGoal} thẻ hôm nay</strong>
        </div>
        <button type="button" class="arc-wheel-pill ${g.spinTickets > 0 ? 'ready' : ''}" data-open-fortune-wheel="${lang}" title="Quay Vòng Quay May Mắn nhận thưởng">
          🎡 ${g.spinTickets > 0 ? `Quay (${g.spinTickets}🎟)` : 'Vòng quay'}
        </button>
      </div>

      <div class="arc-xp-track" aria-label="Tiến độ cấp độ Arcade">
        <div class="arc-xp-fill" style="width:${Math.max(10, pct)}%"></div>
      </div>

      <!-- HERO GAME CTA: SPEAKING BOSS ARENA -->
      <button type="button" class="arc-boss-banner" data-open-boss-arena="${lang}">
        <span class="arc-boss-icon">${nextBoss.icon}</span>
        <div class="arc-boss-copy">
          <span class="arc-boss-tag">⚔️ ĐẤU TRƯỜNG NÓI BOSS · ${esc(nextBoss.level)}</span>
          <strong>Hạ gục ${esc(nextBoss.name)}</strong>
          <small>Bấm Mic tung đòn · ≥85% chí mạng -2 HP · Nhận +1 🎟 Vé quay!</small>
        </div>
        <span class="arc-boss-go">CHIẾN ▶</span>
      </button>

      <!-- COMPACT DUAL ARCADE MODES -->
      <div class="adx-dual-actions">
        <button type="button" class="adx-cta-primary" data-open-addictive-feed="${lang}">
          <span class="adx-cta-ic">⚡</span>
          <div class="adx-cta-copy">
            <strong>Lướt Phản Xạ 60s</strong>
            <span>Combo Fever · Rương 5 thẻ</span>
          </div>
          <span class="adx-cta-arrow">▶</span>
        </button>

        <button type="button" class="adx-cta-drama" data-open-drama-studio="${lang}">
          <span class="adx-cta-ic">🎭</span>
          <div class="adx-cta-copy">
            <strong>Nhập Vai 1-1</strong>
            <span>Nghe đối phương · Nói Mic</span>
          </div>
          <span class="adx-cta-arrow">🎙</span>
        </button>
      </div>
    </div>
  `;
}

// ==================== 1. SPEAKING BOSS ARENA MODAL ====================
export function openBossArenaModal({
  lang = 'en',
  speechEngine = null,
  onReward = null,
  onToast = null,
  onOpenWheel = null,
} = {}) {
  if (typeof document === 'undefined') return;
  const overlayId = `arc-boss-overlay-${lang}`;
  let el = document.getElementById(overlayId);
  if (!el) {
    el = document.createElement('div');
    el.id = overlayId;
    el.className = 'f432-overlay hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Đấu Trường Nói Boss');
    document.body.appendChild(el);
  }

  const bosses = BOSS_ARENA_DATA[lang] || BOSS_ARENA_DATA.en;
  const game = getArcadeGameState(lang);
  const firstAliveIdx = bosses.findIndex((b) => !game.defeatedBossIds.includes(b.id));

  const battle = {
    bossIdx: firstAliveIdx >= 0 ? firstAliveIdx : 0,
    bossHp: 3,
    playerHearts: 3,
    roundIdx: 0,
    combo: 0,
    mode: 'mic', // 'mic' | 'quick'
    recording: false,
    interimText: '',
    lastHit: null, // { type: 'crit'|'hit'|'miss', dmg, score, msg, words }
    status: 'fighting', // 'fighting' | 'victory' | 'defeat'
    quickOpts: [],
  };

  const getBoss = () => bosses[battle.bossIdx] || bosses[0];
  const getRound = () => {
    const b = getBoss();
    return b.rounds[battle.roundIdx % b.rounds.length] || b.rounds[0];
  };

  const buildQuickOpts = () => {
    const r = getRound();
    battle.quickOpts = shuffleArr([
      { text: r.counter, ok: true },
      ...(r.distractors || []).slice(0, 2).map((d) => ({ text: d, ok: false })),
    ]);
  };

  const initBoss = (idx) => {
    stopMic();
    battle.bossIdx = Math.max(0, Math.min(bosses.length - 1, idx));
    const b = getBoss();
    battle.bossHp = b.maxHp;
    battle.playerHearts = 3;
    battle.roundIdx = 0;
    battle.combo = 0;
    battle.lastHit = null;
    battle.status = 'fighting';
    buildQuickOpts();
  };

  const stopMic = () => {
    battle.recording = false;
    try { speechEngine?.stopListening?.({ abort: true }); } catch {}
  };

  const close = () => {
    stopMic();
    try { speechEngine?.stopSpeaking?.(); } catch {}
    el.classList.add('hidden');
  };

  const speak = (txt, rate = 0.98) => {
    if (!txt) return;
    stopMic();
    try { speechEngine?.stopSpeaking?.(); } catch {}
    try { speechEngine?.speak?.(txt, { rate }); } catch {}
  };

  const applyHit = ({ score, words = [], isQuick = false }) => {
    const b = getBoss();
    const boostMult = game.xpBoostUntil > Date.now() ? 2 : 1;

    if (score >= 85 && !isQuick) {
      // 💥 CRITICAL HIT (-2 HP!)
      const dmg = 2;
      battle.bossHp = Math.max(0, battle.bossHp - dmg);
      battle.combo += 1;
      const xp = 50 * boostMult;
      game.arcadeXp += xp;
      game.bestCritStreak = Math.max(game.bestCritStreak, battle.combo);
      saveArcadeGameState(lang, game);
      battle.lastHit = {
        type: 'crit',
        dmg,
        score,
        words,
        msg: `💥 CHÍ MẠNG ${score}%! Boss mất -2 HP · +${xp} XP!`,
      };
      try { playPassFanfare(); } catch {}
      onReward?.({ xp, gems: 2, label: `Crit Boss ${b.name}` });
    } else if (score >= 58) {
      // ⚔️ SOLID HIT (-1 HP!)
      const dmg = 1;
      battle.bossHp = Math.max(0, battle.bossHp - dmg);
      battle.combo += 1;
      const xp = (isQuick ? 20 : 30) * boostMult;
      game.arcadeXp += xp;
      saveArcadeGameState(lang, game);
      battle.lastHit = {
        type: 'hit',
        dmg,
        score,
        words,
        msg: isQuick
          ? `⚡ ĐÒN NHANH TRÚNG ĐÍCH! Boss -1 HP · +${xp} XP!`
          : `⚔️ TRÚNG ĐÒN ${score}%! Boss -1 HP · +${xp} XP!`,
      };
      try { playComboChime(battle.combo); } catch {}
      onReward?.({ xp, gems: 1, label: `Đánh Boss ${b.name}` });
    } else {
      // 🛡️ MISS -> BOSS COUNTERS (-1 HEART!)
      battle.combo = 0;
      battle.playerHearts = Math.max(0, battle.playerHearts - 1);
      battle.lastHit = {
        type: 'miss',
        dmg: 0,
        score,
        words,
        msg: isQuick
          ? '🛡️ Chọn lệch rồi — Boss phản công (-1 ❤️)!'
          : `🛡️ Đạt ${score}% (cần ≥58%) — Boss phản công (-1 ❤️)! Xem từ đỏ rồi tung đòn lại!`,
      };
      try { playFailTone(); } catch {}
    }

    // Check Victory / Defeat / Next Round
    if (battle.bossHp <= 0) {
      battle.status = 'victory';
      if (!game.defeatedBossIds.includes(b.id)) {
        game.defeatedBossIds.push(b.id);
      }
      if (b.trophy && !game.trophies.includes(b.trophy)) {
        game.trophies.push(b.trophy);
      }
      game.bossWins += 1;
      game.spinTickets += 1; // +1 Spin Ticket for every Boss KO!
      const winXp = b.rewardXp * boostMult;
      game.arcadeXp += winXp;
      saveArcadeGameState(lang, game);
      try { playPassFanfare(); } catch {}
      onReward?.({ xp: winXp, gems: b.rewardGems, label: `KO ${b.name}` });
      recordLearningActivity(lang, { type: 'live_call', turns: 3, curveballs: 1, label: `⚔️ KO ${b.name}` });
      render();
      return;
    }

    if (battle.playerHearts <= 0) {
      battle.status = 'defeat';
      render();
      return;
    }

    // If hit landed, advance to next attack round after brief visual beat
    if (battle.lastHit?.type !== 'miss') {
      battle.roundIdx = (battle.roundIdx + 1) % b.rounds.length;
      buildQuickOpts();
      render();
      const nextR = getRound();
      setTimeout(() => {
        if (battle.status === 'fighting' && !el.classList.contains('hidden')) {
          speak(nextR.bossSay, 0.98);
        }
      }, 650);
    } else {
      render();
    }
  };

  const render = () => {
    const b = getBoss();
    const r = getRound();
    const hpPct = Math.round((battle.bossHp / Math.max(1, b.maxHp)) * 100);
    const hasNextBoss = battle.bossIdx + 1 < bosses.length;
    const isFever = battle.combo >= 2;
    const shakeCls = battle.lastHit?.type === 'crit' ? 'crit-shake' : battle.lastHit?.type === 'hit' ? 'hit-shake' : '';

    el.innerHTML = `
      <div class="f432-modal arc-boss-modal ${isFever ? 'fever-on' : ''}">
        <div class="f432-header">
          <div>
            <strong>⚔️ Đấu Trường Nói Boss ${isFever ? '· 🔥 COMBO x' + battle.combo : ''}</strong>
            <span class="f432-head-sub">Nói chuẩn ≥85% = 💥 Chí mạng (-2 HP) · Hạ Boss nhận +1 🎟 Vé quay!</span>
          </div>
          <button type="button" class="f432-close" id="arc-boss-close" aria-label="Đóng">✕</button>
        </div>

        <div class="f432-body arc-arena-body">
          <!-- Boss Roster Strip -->
          <div class="arc-roster-strip">
            ${bosses
              .map((item, idx) => {
                const ko = game.defeatedBossIds.includes(item.id);
                const cur = idx === battle.bossIdx;
                return `
                  <button type="button" class="arc-roster-pill ${cur ? 'active' : ''} ${ko ? 'ko' : ''}" data-arc-pick-boss="${idx}">
                    ${item.icon} ${ko ? 'KO ✓' : `B${item.num}`}
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            battle.status === 'victory'
              ? `
                <div class="arc-victory-box">
                  <div class="arc-victory-emoji">🏆</div>
                  <h2>BOSS KO! HẠ GỤC ${esc(b.name)}!</h2>
                  <div class="arc-trophy-pill">🎖 Đã mở khóa danh hiệu: ${esc(b.trophy)}</div>
                  <div class="adx-chest-stats">
                    <div><strong>+${b.rewardXp}</strong><span>XP Thưởng</span></div>
                    <div><strong>+${b.rewardGems} 💎</strong><span>Ngọc</span></div>
                    <div><strong>+1 🎟</strong><span>Vé Quay</span></div>
                  </div>
                  ${
                    hasNextBoss
                      ? `<button type="button" class="adx-next-big-btn" id="arc-next-boss-btn">⚔️ Khiêu chiến Boss #${b.num + 1}: ${esc(bosses[battle.bossIdx + 1].name)} →</button>`
                      : `<button type="button" class="adx-next-big-btn" id="arc-rematch-btn">🔥 Tái đấu Phá Kỷ Lục Combo →</button>`
                  }
                  <button type="button" class="arc-wheel-cta-btn" id="arc-victory-open-wheel">
                    🎡 Dùng Vé Quay Thưởng ngay (${game.spinTickets} 🎟) →
                  </button>
                </div>
              `
              : battle.status === 'defeat'
                ? `
                  <div class="arc-victory-box defeat">
                    <div class="arc-victory-emoji">🛡️</div>
                    <h2>Hết Máu Rồi! Tái Đấu Ngay Nào!</h2>
                    <p style="margin:0; font-size:13px; color:#cbd5e1;">Boss chỉ còn <strong>${battle.bossHp}/${b.maxHp} HP</strong> — bấm nghe mẫu trước 1 lần rồi phản đòn nhé!</p>
                    <button type="button" class="adx-next-big-btn" id="arc-rematch-btn">⚔️ Hồi Đầy 3 Tim & Đấu Lại Ngay →</button>
                  </div>
                `
                : `
                  <!-- BOSS STAGE CARD -->
                  <div class="arc-boss-stage ${shakeCls}">
                    <div class="arc-boss-hud">
                      <div class="arc-boss-id">
                        <span class="arc-boss-emblem">${b.icon}</span>
                        <div>
                          <div class="arc-boss-lvl">${esc(b.level)} · BOSS #${b.num}/${bosses.length}</div>
                          <strong class="arc-boss-name">${esc(b.name)}</strong>
                        </div>
                      </div>
                      <div class="arc-hearts" title="Máu của bạn">
                        ${'❤️'.repeat(battle.playerHearts)}${'🖤'.repeat(3 - battle.playerHearts)}
                      </div>
                    </div>

                    <div class="arc-hp-row">
                      <span class="arc-hp-lbl">HP BOSS</span>
                      <div class="arc-hp-track">
                        <div class="arc-hp-fill" style="width:${hpPct}%"></div>
                      </div>
                      <span class="arc-hp-num">${battle.bossHp}/${b.maxHp}</span>
                    </div>

                    <div class="arc-boss-attack-bubble">
                      <div class="adx-bubble-top">
                        <strong>⚡ Boss tung câu hỏi:</strong>
                        <div>
                          <button type="button" class="f432-mini-btn" id="arc-say-boss">🔊</button>
                          <button type="button" class="f432-mini-btn" id="arc-say-boss-slow">🐢</button>
                        </div>
                      </div>
                      <div class="adx-stage-quote">“${esc(r.bossSay)}”</div>
                      <div class="adx-stage-vi">🇻🇳 ${esc(r.bossVi)}</div>
                    </div>

                    ${
                      battle.lastHit
                        ? `
                          <div class="arc-hit-banner ${battle.lastHit.type}">
                            <strong>${esc(battle.lastHit.msg)}</strong>
                            ${
                              battle.lastHit.words?.length
                                ? `<div class="adx-word-chips">${battle.lastHit.words.map((w) => `<span class="adx-wchip ${esc(w.status)}">${esc(w.text)}</span>`).join('')}</div>`
                                : ''
                            }
                          </div>
                        `
                        : ''
                    }
                  </div>

                  <!-- MODE SWITCH + COUNTER-STRIKE WEAPON -->
                  <div class="arc-weapon-card">
                    <div class="arc-mode-row">
                      <button type="button" class="arc-mode-pill ${battle.mode === 'mic' ? 'active' : ''}" data-arc-mode="mic">🎙 Đánh Mic (Crit -2 HP)</button>
                      <button type="button" class="arc-mode-pill ${battle.mode === 'quick' ? 'active' : ''}" data-arc-mode="quick">⚡ Chọn Nhanh 3s</button>
                    </div>

                    ${
                      battle.mode === 'mic'
                        ? `
                          <div class="adx-target-reply-box">
                            <div class="adx-target-top">
                              <span class="adx-target-lbl">⚔️ Câu phản đòn của bạn:</span>
                              <div>
                                <button type="button" class="f432-mini-btn" id="arc-say-counter">🔊 Mẫu</button>
                                <button type="button" class="f432-mini-btn" id="arc-say-counter-slow">🐢</button>
                                <button type="button" class="f432-save-btn" id="arc-save-counter" title="Lưu Kho VIP & SRS">⭐</button>
                              </div>
                            </div>
                            <div class="adx-target-text">${esc(r.counter)}</div>
                            ${r.phonetic ? `<div class="f432-pinyin">${esc(r.phonetic)}</div>` : ''}
                            <div class="adx-target-vi">🇻🇳 ${esc(r.vi)}</div>
                            ${r.tipVi ? `<div class="adx-reveal-why">💡 ${esc(r.tipVi)}</div>` : ''}
                          </div>
                          ${
                            battle.recording
                              ? `<div class="adx-live-rec-box">🔴 ĐANG TỤ LỰC MIC… <em>${esc(battle.interimText || 'Nói to & dứt khoát câu phản đòn!')}</em></div>`
                              : ''
                          }
                        `
                        : `
                          <div class="adx-options-list">
                            ${battle.quickOpts
                              .map(
                                (o, oi) => `
                              <button type="button" class="adx-opt-btn" data-arc-quick="${oi}">
                                <span class="adx-opt-letter">${String.fromCharCode(65 + oi)}</span>
                                <span class="adx-opt-txt">${esc(o.text)}</span>
                              </button>
                            `
                              )
                              .join('')}
                          </div>
                        `
                    }
                  </div>
                `
          }
        </div>

        ${
          battle.status === 'fighting' && battle.mode === 'mic'
            ? `
              <div class="adx-sticky-mic-dock">
                <button type="button" class="arc-strike-mic-btn ${battle.recording ? 'recording' : ''}" id="arc-mic-strike-btn">
                  ${battle.recording ? '⏹ DỪNG & TUNG ĐÒN NGAY!' : '⚔️ BẤM MIC TUNG ĐÒN NÓI'}
                </button>
              </div>
            `
            : ''
        }
      </div>
    `;

    el.querySelector('#arc-boss-close')?.addEventListener('click', close);
    el.onclick = (e) => { if (e.target === el) close(); };

    el.querySelectorAll('[data-arc-pick-boss]').forEach((btn) => {
      btn.addEventListener('click', () => {
        initBoss(Number(btn.dataset.arcPickBoss) || 0);
        render();
        setTimeout(() => speak(getRound().bossSay, 0.98), 220);
      });
    });

    el.querySelectorAll('[data-arc-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopMic();
        battle.mode = btn.dataset.arcMode === 'quick' ? 'quick' : 'mic';
        render();
      });
    });

    el.querySelector('#arc-say-boss')?.addEventListener('click', () => speak(r.bossSay, 0.98));
    el.querySelector('#arc-say-boss-slow')?.addEventListener('click', () => speak(r.bossSay, 0.78));
    el.querySelector('#arc-say-counter')?.addEventListener('click', () => speak(r.counter, 0.96));
    el.querySelector('#arc-say-counter-slow')?.addEventListener('click', () => speak(r.counter, 0.78));

    el.querySelector('#arc-save-counter')?.addEventListener('click', () => {
      const sid = `boss-${lang}-${b.id}-${battle.roundIdx}`;
      saveToReflexVault(lang, {
        id: sid,
        text: r.counter,
        phonetic: r.phonetic,
        vi: r.vi,
        tier: 'vip',
        tierLabel: `⚔️ ${b.name}`,
        vietTip: r.tipVi || '',
      });
      recordSrsAttempt(lang, { id: sid, text: r.counter, phonetic: r.phonetic, vi: r.vi, vietTip: r.tipVi }, 65);
      onToast?.('⭐ Đã lưu đòn phản xạ vào Kho VIP · Tắm Nghe & Sổ SRS!');
    });

    el.querySelectorAll('[data-arc-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const opt = battle.quickOpts[Number(btn.dataset.arcQuick)];
        if (!opt) return;
        applyHit({ score: opt.ok ? 80 : 20, isQuick: true });
      });
    });

    el.querySelector('#arc-mic-strike-btn')?.addEventListener('click', () => {
      if (battle.recording) {
        try { speechEngine?.stopListening?.({ abort: false }); } catch {}
        battle.recording = false;
        render();
        return;
      }
      if (typeof speechEngine?.startListening !== 'function') {
        applyHit({ score: 88, words: [], isQuick: false });
        return;
      }
      try { speechEngine?.stopSpeaking?.(); } catch {}
      battle.recording = true;
      battle.interimText = '';
      try { playMicStartChime(); } catch {}
      render();
      speechEngine.startListening({
        fastMode: true,
        silenceMs: 1150,
        onInterim: (txt) => {
          battle.interimText = typeof txt === 'string' ? txt : txt?.transcript || '';
          const liveEl = el.querySelector('.adx-live-rec-box em');
          if (liveEl && battle.interimText) liveEl.textContent = battle.interimText;
        },
        onResult: (res) => {
          battle.recording = false;
          const scored = scoreBossStrike(lang, r.counter, res, r.phonetic);
          applyHit({ score: scored.overall, words: scored.words, isQuick: false });
        },
        onError: () => {
          battle.recording = false;
          onToast?.('🎙 Không mở được Mic — anh thử chuyển sang chế độ "⚡ Chọn Nhanh 3s" nhé!');
          render();
        },
        onEnd: () => {
          if (battle.recording) {
            battle.recording = false;
            render();
          }
        },
      });
    });

    el.querySelector('#arc-next-boss-btn')?.addEventListener('click', () => {
      initBoss(battle.bossIdx + 1);
      render();
      setTimeout(() => speak(getRound().bossSay, 0.98), 240);
    });
    el.querySelector('#arc-rematch-btn')?.addEventListener('click', () => {
      initBoss(battle.bossIdx);
      render();
      setTimeout(() => speak(getRound().bossSay, 0.98), 240);
    });
    el.querySelector('#arc-victory-open-wheel')?.addEventListener('click', () => {
      close();
      onOpenWheel?.();
    });
  };

  initBoss(battle.bossIdx);
  el.classList.remove('hidden');
  render();
  setTimeout(() => speak(getRound().bossSay, 0.98), 260);
}

// ==================== 2. NEON DAILY FORTUNE WHEEL MODAL ====================
const WHEEL_PRIZES = [
  { id: 'gems25', label: '💎 +25 Ngọc', short: '💎 +25', xp: 20, gems: 25, desc: 'Thưởng nóng +25 Ngọc & +20 XP!' },
  { id: 'xp120', label: '⚡ +120 XP', short: '⚡ 120', xp: 120, gems: 5, desc: 'Tăng tốc +120 XP lên hạng siêu nhanh!' },
  { id: 'boost2x', label: '🔥 x2 XP 15p', short: '🔥 x2', xp: 40, gems: 5, boostMs: 15 * 60 * 1000, desc: 'Kích hoạt Nhân Đôi XP trong 15 phút tới!' },
  { id: 'shield', label: '🛡️ +1 Khiên', short: '🛡️ +1', xp: 50, gems: 8, shield: 1, desc: 'Nhận +1 Khiên Bảo Vệ Chuỗi & +50 XP!' },
  { id: 'combo', label: '🎁 +80XP 10💎', short: '🎁 VIP', xp: 80, gems: 10, desc: 'Rương quà tổng hợp +80 XP & +10 Ngọc!' },
  { id: 'jackpot', label: '👑 +200 XP!', short: '👑 200', xp: 200, gems: 20, desc: 'JACKPOT! Nổ hũ +200 XP & +20 Ngọc!' },
];

export function openFortuneWheelModal({
  lang = 'en',
  onReward = null,
  onToast = null,
  onOpenBoss = null,
} = {}) {
  if (typeof document === 'undefined') return;
  const overlayId = `arc-wheel-overlay-${lang}`;
  let el = document.getElementById(overlayId);
  if (!el) {
    el = document.createElement('div');
    el.id = overlayId;
    el.className = 'f432-overlay hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Vòng Quay May Mắn');
    document.body.appendChild(el);
  }

  let spinning = false;
  let currentDeg = 0;
  let wonPrize = null;

  const close = () => {
    el.classList.add('hidden');
  };

  const render = () => {
    const g = getArcadeGameState(lang);

    el.innerHTML = `
      <div class="f432-modal arc-wheel-modal">
        <div class="f432-header">
          <div>
            <strong>🎡 Vòng Quay May Mắn Hằng Ngày</strong>
            <span class="f432-head-sub">Mỗi ngày tặng 1 🎟 miễn phí · Hạ 1 Boss nhận thêm +1 🎟!</span>
          </div>
          <button type="button" class="f432-close" id="arc-wheel-close" aria-label="Đóng">✕</button>
        </div>

        <div class="f432-body arc-wheel-body">
          <div class="arc-ticket-row">
            <span class="adx-chest-pill">🎟 Vé hiện có: <strong>${g.spinTickets}</strong></span>
            <span class="adx-hud-pill xp">🛡️ Khiên: ${g.shields}</span>
          </div>

          <div class="arc-wheel-stage">
            <div class="arc-wheel-pointer">▼</div>
            <div class="arc-wheel-disc" id="arc-wheel-disc" style="transform: rotate(${currentDeg}deg);">
              ${WHEEL_PRIZES.map(
                (p, i) => `
                <div class="arc-wheel-lbl" style="transform: rotate(${i * 60 + 30}deg) translateY(-76px);">
                  <span>${esc(p.short)}</span>
                </div>
              `
              ).join('')}
              <div class="arc-wheel-hub">🎯</div>
            </div>
          </div>

          ${
            wonPrize
              ? `
                <div class="arc-prize-banner">
                  <strong>🎉 TRÚNG LỚN: ${esc(wonPrize.label)}</strong>
                  <span>${esc(wonPrize.desc)}</span>
                </div>
              `
              : ''
          }

          ${
            g.spinTickets > 0
              ? `
                <button type="button" class="adx-next-big-btn" id="arc-spin-btn" ${spinning ? 'disabled' : ''}>
                  ${spinning ? '🎡 ĐANG QUAY… HỒI HỘP QUÁ!' : `🎡 QUAY NGAY (Còn ${g.spinTickets} 🎟)`}
                </button>
              `
              : `
                <div class="arc-no-ticket-tip">Hết vé rồi! Hạ 1 Boss trong Đấu Trường Nói Boss là nhận ngay +1 🎟 nhé!</div>
                <button type="button" class="arc-strike-mic-btn" id="arc-wheel-go-boss">
                  ⚔️ Vào Đấu Trường Boss kiếm Vé ngay →
                </button>
              `
          }
        </div>
      </div>
    `;

    el.querySelector('#arc-wheel-close')?.addEventListener('click', close);
    el.onclick = (e) => { if (e.target === el) close(); };
    el.querySelector('#arc-wheel-go-boss')?.addEventListener('click', () => {
      close();
      onOpenBoss?.();
    });

    el.querySelector('#arc-spin-btn')?.addEventListener('click', () => {
      const curGame = getArcadeGameState(lang);
      if (spinning || curGame.spinTickets <= 0) return;
      spinning = true;
      wonPrize = null;
      curGame.spinTickets -= 1;
      saveArcadeGameState(lang, curGame);

      const prizeIdx = Math.floor(Math.random() * WHEEL_PRIZES.length);
      const prize = WHEEL_PRIZES[prizeIdx];
      // Align chosen slice center to top pointer (0deg)
      const sliceCenter = prizeIdx * 60 + 30;
      const targetMod = (360 - sliceCenter) % 360;
      const baseTurns = Math.floor(currentDeg / 360) * 360 + 360 * 5;
      currentDeg = baseTurns + targetMod;

      const disc = el.querySelector('#arc-wheel-disc');
      const spinBtn = el.querySelector('#arc-spin-btn');
      if (spinBtn) {
        spinBtn.disabled = true;
        spinBtn.textContent = '🎡 ĐANG QUAY… HỒI HỘP QUÁ!';
      }
      if (disc) {
        disc.style.transition = 'transform 2.4s cubic-bezier(0.15, 0.72, 0.14, 1)';
        disc.style.transform = `rotate(${currentDeg}deg)`;
      }

      // Satisfying WebAudio ticks while spinning
      [120, 260, 420, 620, 880, 1200, 1600, 2050].forEach((ms) => {
        setTimeout(() => { try { playUnlockClick(); } catch {} }, ms);
      });

      setTimeout(() => {
        spinning = false;
        wonPrize = prize;
        const latest = getArcadeGameState(lang);
        latest.arcadeXp += prize.xp || 0;
        if (prize.boostMs) latest.xpBoostUntil = Date.now() + prize.boostMs;
        if (prize.shield) latest.shields += prize.shield;
        saveArcadeGameState(lang, latest);
        try { playPassFanfare(); } catch {}
        onReward?.({ xp: prize.xp, gems: prize.gems, label: `Vòng Quay ${prize.label}` });
        onToast?.(`🎉 Trúng thưởng: ${prize.label}!`);
        render();
      }, 2480);
    });
  };

  el.classList.remove('hidden');
  render();
}
