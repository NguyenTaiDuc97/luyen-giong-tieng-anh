// USpeak & HuaSpeak — Persistent Mission & Sentence Pass Tracker (v54)
// Tracks passed phoneme/tone sentences, grammar lessons, and roleplay scenarios across days
// so users NEVER repeat sentences they already passed! Automatically resets daily round
// counters at 00:00 Vietnam time (UTC+7) while preserving mastered items.
import { getVnDateKey } from './daily-rotation.js';

const STORAGE_KEYS = {
  en: 'uspeak_mission_prog_v1_en',
  zh: 'uspeak_mission_prog_v1_zh',
};

function defaultState(nowMs = Date.now()) {
  return {
    dateKey: getVnDateKey(nowMs),
    passedPhonemes: [], // ["drillId::phraseIdx", ...]
    passedGrammars: [], // [grammarId, ...]
    passedScenarios: [], // [scenarioId, ...]
    todayRounds: { phoneme: 0, roleplay: 0, grammar: 0 },
  };
}

function saveState(lang, st) {
  const key = STORAGE_KEYS[lang] || STORAGE_KEYS.en;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(st));
    }
  } catch {}
  return st;
}

export function getMissionProgress(lang = 'en', nowMs = Date.now()) {
  const key = STORAGE_KEYS[lang] || STORAGE_KEYS.en;
  const todayKey = getVnDateKey(nowMs);
  const fallback = defaultState(nowMs);
  let st = { ...fallback, todayRounds: { ...fallback.todayRounds } };

  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        st = {
          dateKey: typeof parsed.dateKey === 'string' ? parsed.dateKey : todayKey,
          passedPhonemes: Array.isArray(parsed.passedPhonemes) ? parsed.passedPhonemes : [],
          passedGrammars: Array.isArray(parsed.passedGrammars) ? parsed.passedGrammars : [],
          passedScenarios: Array.isArray(parsed.passedScenarios) ? parsed.passedScenarios : [],
          todayRounds: {
            phoneme: Math.max(0, Number(parsed.todayRounds?.phoneme) || 0),
            roleplay: Math.max(0, Number(parsed.todayRounds?.roleplay) || 0),
            grammar: Math.max(0, Number(parsed.todayRounds?.grammar) || 0),
          },
        };
      }
    }
  } catch {
    st = { ...fallback, todayRounds: { ...fallback.todayRounds } };
  }

  // On a new Vietnam calendar day, reset today's round counters while preserving mastered items
  if (st.dateKey !== todayKey) {
    st.dateKey = todayKey;
    st.todayRounds = { phoneme: 0, roleplay: 0, grammar: 0 };
    saveState(lang, st);
  }
  return st;
}

export function isPhonemePassed(lang, drillId, phraseIdx, nowMs = Date.now()) {
  const st = getMissionProgress(lang, nowMs);
  return st.passedPhonemes.includes(`${drillId}::${phraseIdx}`);
}

export function isDrillFullyPassed(lang, drill, nowMs = Date.now()) {
  if (!drill || !Array.isArray(drill.phrases) || !drill.phrases.length) return false;
  const st = getMissionProgress(lang, nowMs);
  const set = new Set(st.passedPhonemes);
  return drill.phrases.every((_, idx) => set.has(`${drill.id}::${idx}`));
}

export function markPhonemePassed(lang, drillId, phraseIdx, nowMs = Date.now()) {
  const st = getMissionProgress(lang, nowMs);
  const token = `${drillId}::${phraseIdx}`;
  let newlyPassed = false;
  if (!st.passedPhonemes.includes(token)) {
    st.passedPhonemes.push(token);
    newlyPassed = true;
  }
  st.todayRounds.phoneme = (st.todayRounds.phoneme || 0) + 1;
  saveState(lang, st);
  return { state: st, newlyPassed, roundCount: st.todayRounds.phoneme };
}

export function getNextUnpassedPhoneme(
  lang,
  drills,
  { preferredDrillId = null, afterDrillId = null, afterPhraseIdx = -1, nowMs = Date.now() } = {}
) {
  const list = Array.isArray(drills) ? drills : [];
  if (!list.length) return null;

  const st = getMissionProgress(lang, nowMs);
  const passedSet = new Set(st.passedPhonemes);
  let totalPhrases = 0;
  let totalPassed = 0;
  for (const d of list) {
    const pLen = Array.isArray(d.phrases) ? d.phrases.length : 0;
    totalPhrases += pLen;
    for (let i = 0; i < pLen; i++) {
      if (passedSet.has(`${d.id}::${i}`)) totalPassed++;
    }
  }

  // If the learner mastered every sentence across all drills, start a fresh mastery cycle
  if (totalPhrases > 0 && totalPassed >= totalPhrases) {
    const activeKeys = new Set();
    for (const d of list) {
      const pLen = Array.isArray(d.phrases) ? d.phrases.length : 0;
      for (let i = 0; i < pLen; i++) activeKeys.add(`${d.id}::${i}`);
    }
    st.passedPhonemes = st.passedPhonemes.filter((k) => !activeKeys.has(k));
    saveState(lang, st);
    passedSet.clear();
    totalPassed = 0;
  }

  const pickInDrill = (d, startIdx = 0) => {
    const pLen = Array.isArray(d.phrases) ? d.phrases.length : 0;
    for (let off = 0; off < pLen; off++) {
      const idx = (startIdx + off) % pLen;
      if (!passedSet.has(`${d.id}::${idx}`)) return idx;
    }
    return -1;
  };

  let pickedDrillIdx = -1;
  let pickedPhraseIdx = -1;

  if (afterDrillId) {
    const startDrillIdx = list.findIndex((d) => d.id === afterDrillId);
    if (startDrillIdx >= 0) {
      const sameDrillPhrase = pickInDrill(list[startDrillIdx], Math.max(0, afterPhraseIdx + 1));
      if (sameDrillPhrase >= 0) {
        pickedDrillIdx = startDrillIdx;
        pickedPhraseIdx = sameDrillPhrase;
      } else {
        for (let off = 1; off < list.length; off++) {
          const di = (startDrillIdx + off) % list.length;
          const pi = pickInDrill(list[di], 0);
          if (pi >= 0) {
            pickedDrillIdx = di;
            pickedPhraseIdx = pi;
            break;
          }
        }
      }
    }
  }

  if (pickedDrillIdx < 0 && preferredDrillId) {
    const di = list.findIndex((d) => d.id === preferredDrillId);
    if (di >= 0) {
      const pi = pickInDrill(list[di], 0);
      if (pi >= 0) {
        pickedDrillIdx = di;
        pickedPhraseIdx = pi;
      }
    }
  }

  if (pickedDrillIdx < 0) {
    for (let di = 0; di < list.length; di++) {
      const pi = pickInDrill(list[di], 0);
      if (pi >= 0) {
        pickedDrillIdx = di;
        pickedPhraseIdx = pi;
        break;
      }
    }
  }

  if (pickedDrillIdx < 0) {
    pickedDrillIdx = 0;
    pickedPhraseIdx = 0;
  }

  const drill = list[pickedDrillIdx];
  const pLen = Array.isArray(drill.phrases) ? drill.phrases.length : 0;
  let passedInDrill = 0;
  for (let i = 0; i < pLen; i++) {
    if (passedSet.has(`${drill.id}::${i}`)) passedInDrill++;
  }

  return {
    drillIdx: pickedDrillIdx,
    drill,
    phraseIdx: pickedPhraseIdx,
    phrase: drill.phrases?.[pickedPhraseIdx] || null,
    totalPassed,
    totalPhrases,
    passedInDrill,
  };
}

export function markGrammarPassed(lang, grammarId, nowMs = Date.now()) {
  const st = getMissionProgress(lang, nowMs);
  let newlyPassed = false;
  if (grammarId && !st.passedGrammars.includes(grammarId)) {
    st.passedGrammars.push(grammarId);
    newlyPassed = true;
  }
  st.todayRounds.grammar = (st.todayRounds.grammar || 0) + 1;
  saveState(lang, st);
  return { state: st, newlyPassed, roundCount: st.todayRounds.grammar };
}

export function getNextUnpassedGrammar(lang, lessons, { afterIdx = -1, nowMs = Date.now() } = {}) {
  const list = Array.isArray(lessons) ? lessons : [];
  if (!list.length) return null;

  const st = getMissionProgress(lang, nowMs);
  const passedSet = new Set(st.passedGrammars);
  let totalPassed = list.filter((l) => passedSet.has(l.id)).length;

  if (totalPassed >= list.length) {
    const activeIds = new Set(list.map((l) => l.id));
    st.passedGrammars = st.passedGrammars.filter((id) => !activeIds.has(id));
    saveState(lang, st);
    passedSet.clear();
    totalPassed = 0;
  }

  const start = ((afterIdx + 1) % list.length + list.length) % list.length;
  let pickedIdx = 0;
  for (let off = 0; off < list.length; off++) {
    const idx = (start + off) % list.length;
    if (!passedSet.has(list[idx].id)) {
      pickedIdx = idx;
      break;
    }
  }

  return {
    idx: pickedIdx,
    lesson: list[pickedIdx],
    totalPassed,
    totalLessons: list.length,
  };
}

export function markScenarioPassed(lang, scenarioId, nowMs = Date.now()) {
  const st = getMissionProgress(lang, nowMs);
  let newlyPassed = false;
  if (scenarioId && !st.passedScenarios.includes(scenarioId)) {
    st.passedScenarios.push(scenarioId);
    newlyPassed = true;
  }
  st.todayRounds.roleplay = (st.todayRounds.roleplay || 0) + 1;
  saveState(lang, st);
  return { state: st, newlyPassed, roundCount: st.todayRounds.roleplay };
}

export function getNextUnpassedScenario(lang, scenarios, { afterId = null, nowMs = Date.now() } = {}) {
  const list = Array.isArray(scenarios) ? scenarios : [];
  if (!list.length) return null;

  const st = getMissionProgress(lang, nowMs);
  const passedSet = new Set(st.passedScenarios);
  let totalPassed = list.filter((s) => passedSet.has(s.id)).length;

  if (totalPassed >= list.length) {
    const activeIds = new Set(list.map((s) => s.id));
    st.passedScenarios = st.passedScenarios.filter((id) => !activeIds.has(id));
    saveState(lang, st);
    passedSet.clear();
    totalPassed = 0;
  }

  const afterIdx = afterId ? list.findIndex((s) => s.id === afterId) : -1;
  const start = ((afterIdx + 1) % list.length + list.length) % list.length;
  let pickedIdx = 0;
  for (let off = 0; off < list.length; off++) {
    const idx = (start + off) % list.length;
    if (!passedSet.has(list[idx].id)) {
      pickedIdx = idx;
      break;
    }
  }

  return {
    idx: pickedIdx,
    scenario: list[pickedIdx],
    totalPassed,
    totalScenarios: list.length,
  };
}
