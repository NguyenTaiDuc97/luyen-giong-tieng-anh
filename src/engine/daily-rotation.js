// USpeak / HuaSpeak / RuSpeak — Shared Vietnam-Time Daily Topic Rotation Engine (UTC+7)
// Pure leaf module (zero imports) — safe in both Browser and Node.js.
// Automatically rotates daily content at 00:00 Vietnam time (UTC+7),
// and tracks an optional same-day shuffle offset that resets automatically the next day.

export const VN_OFFSET_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function shuffleStorageKey(lang = 'en') {
  return `uspeak_daily_shuffle_v1_${lang}`;
}

export function getVnDateKey(nowMs = Date.now()) {
  return new Date(nowMs + VN_OFFSET_MS).toISOString().slice(0, 10);
}

export function getVnDayNumber(nowMs = Date.now()) {
  return Math.floor((nowMs + VN_OFFSET_MS) / DAY_MS);
}

export function getVnShortDateLabel(nowMs = Date.now()) {
  const key = getVnDateKey(nowMs); // YYYY-MM-DD
  const parts = key.split('-');
  if (parts.length !== 3) return key;
  return `${parts[2]}/${parts[1]}`;
}

export function getDailyShuffleOffset(lang = 'en', nowMs = Date.now()) {
  const todayKey = getVnDateKey(nowMs);
  try {
    if (typeof localStorage === 'undefined') return 0;
    const raw = localStorage.getItem(shuffleStorageKey(lang));
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (parsed?.dateKey !== todayKey) return 0;
    return Math.max(0, Number(parsed.offset) || 0);
  } catch {
    return 0;
  }
}

export function bumpDailyShuffleOffset(lang = 'en', nowMs = Date.now()) {
  const todayKey = getVnDateKey(nowMs);
  const nextOffset = getDailyShuffleOffset(lang, nowMs) + 1;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(
        shuffleStorageKey(lang),
        JSON.stringify({ dateKey: todayKey, offset: nextOffset })
      );
    }
  } catch {}
  return nextOffset;
}

export function pickDailyIndex(
  length,
  { lang = 'en', salt = 0, nowMs = Date.now(), includeShuffle = true } = {}
) {
  const len = Number(length) || 0;
  if (len <= 0) return 0;
  const dayNum = getVnDayNumber(nowMs);
  const extra = includeShuffle ? getDailyShuffleOffset(lang, nowMs) : 0;
  return (((dayNum + salt + extra) % len) + len) % len;
}
