// Central merger for HSK 1–9 expanded 30-word-per-lesson vocabulary & multi-sentence reading drills.
// Preserves original base word IDs (safe for existing vocabSRS) and original day.drillPhrase (safe for sentence-structure-zh.js).

import { HSK1_EXPAND } from './hsk1-expand.js';
import { HSK2_EXPAND } from './hsk2-expand.js';
import { HSK3_EXPAND } from './hsk3-expand.js';
import { HSK4_EXPAND } from './hsk4-expand.js';
import { HSK5_EXPAND } from './hsk5-expand.js';
import { HSK6_EXPAND } from './hsk6-expand.js';
import { HSK7_EXPAND } from './hsk7-expand.js';
import { HSK8_EXPAND } from './hsk8-expand.js';
import { HSK9_EXPAND } from './hsk9-expand.js';

const EXPAND_BY_LEVEL = {
  hsk1: HSK1_EXPAND,
  hsk2: HSK2_EXPAND,
  hsk3: HSK3_EXPAND,
  hsk4: HSK4_EXPAND,
  hsk5: HSK5_EXPAND,
  hsk6: HSK6_EXPAND,
  hsk7: HSK7_EXPAND,
  hsk8: HSK8_EXPAND,
  hsk9: HSK9_EXPAND,
};

const daysCache = new Map();
const vocabCache = new Map();

function normalizeTupleWord(tuple, level, dayObj, idx) {
  const [hanzi, pinyin, vi, exampleHanzi, examplePinyin, exampleVi] = tuple;
  return {
    id: `${level}-d${dayObj.day}-ex${idx + 1}`,
    day: dayObj.day,
    week: dayObj.week,
    level: level.toUpperCase().replace('HSK', 'HSK '),
    category: dayObj.category,
    grammarPattern: dayObj.grammarPattern,
    hanzi,
    pinyin,
    vi,
    exampleHanzi,
    examplePinyin,
    exampleVi,
    isExpanded: true,
  };
}

function normalizeExtraSentence(item, idx) {
  if (Array.isArray(item)) {
    const [hanzi, pinyin, vi, tag = idx >= 2 ? 'Nâng cao' : 'Mở rộng'] = item;
    return { hanzi, pinyin, vi, tag };
  }
  return item;
}

export function getExpandedRoadmapDays(level, baseDays, baseVocab = []) {
  const key = `${level}:${baseDays.length}:${baseVocab.length}`;
  if (daysCache.has(key)) return daysCache.get(key);

  const expand = EXPAND_BY_LEVEL[level] || {};
  const vocabByDay = new Map();
  for (const w of baseVocab || []) {
    if (!vocabByDay.has(w.day)) vocabByDay.set(w.day, []);
    vocabByDay.get(w.day).push(w);
  }

  const enriched = baseDays.map((dayObj) => {
    const baseWords =
      Array.isArray(dayObj.words) && dayObj.words.length > 0
        ? dayObj.words
        : vocabByDay.get(dayObj.day) || [];
    const seen = new Set(baseWords.map((w) => w.hanzi));
    const ex = expand[dayObj.day] || {};
    const extraWords = [];
    for (let i = 0; i < (ex.words || []).length; i++) {
      const tuple = ex.words[i];
      if (!tuple || !tuple[0] || seen.has(tuple[0])) continue;
      seen.add(tuple[0]);
      extraWords.push(normalizeTupleWord(tuple, level, dayObj, i));
    }
    const extraDrills = (ex.sentences || []).map((s, i) => normalizeExtraSentence(s, i));
    return {
      ...dayObj,
      words: [...baseWords, ...extraWords],
      extraDrills,
      readingDrills: [
        {
          hanzi: dayObj.drillPhrase,
          pinyin: dayObj.drillPinyin,
          vi: dayObj.drillVi,
          tag: 'Trọng tâm ★',
          isCore: true,
        },
        ...extraDrills,
      ],
    };
  });

  daysCache.set(key, enriched);
  return enriched;
}

export function getExpandedAllVocab(level, baseDays, baseVocab = []) {
  const key = `${level}:${baseDays.length}:${baseVocab.length}`;
  if (vocabCache.has(key)) return vocabCache.get(key);

  const enrichedDays = getExpandedRoadmapDays(level, baseDays, baseVocab);
  const all = [];
  for (const d of enrichedDays) {
    for (const w of d.words || []) all.push(w);
  }
  vocabCache.set(key, all);
  return all;
}
