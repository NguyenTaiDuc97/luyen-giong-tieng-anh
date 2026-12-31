#!/usr/bin/env node
// Generates built-in Studio Neural MP3 audio packs (EN male/female + ZH female) using edge-tts
// Zero API key required on client, 100% free forever, instant playback on iPhone Safari PWA!

import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

import {
  SHADOWING_PACKS,
  SHORT_VIDEO_CLIPS,
  GRAMMAR_TUTOR_LESSONS,
  STUDY_SETS,
  SPEECH_ANALYZER_PROMPTS,
} from '../src/data/elsa-suite-data.js';
import { LIVE_CLASSES } from '../src/data/live-classes.js';
import { CONVERSATION_SCENARIOS } from '../src/data/conversations.js';
import {
  ZH_SHADOWING_PACKS,
  ZH_SHORT_VIDEO_CLIPS,
  ZH_GRAMMAR_TUTOR_LESSONS,
  ZH_STUDY_SETS,
  ZH_SPEECH_ANALYZER_PROMPTS,
} from '../src/zh/data/elsa-suite-zh-data.js';
import { ZH_DAILY_NATIVE_TOPICS } from '../src/zh/data/daily-native-zh.js';
import { getAllEnProPhrases } from '../src/data/pro-curriculum-pack.js';
import { getAllZhProPhrases } from '../src/zh/data/pro-curriculum-zh-pack.js';
import { RU_CURRICULUM_BY_LEVEL, getAllRuProPhrases } from '../src/ru/data/curriculum-ru.js';
import { getAllRuZeroStudioSentences } from '../src/ru/data/zero-starter-ru.js';
import { EN_SHADOWING_TOPICS, ZH_SHADOWING_TOPICS } from '../src/engine/shadowing-topics.js';
import {
  EN_IMMERSION_EPISODES,
  ZH_IMMERSION_EPISODES,
  RU_IMMERSION_EPISODES,
} from '../src/data/immersion-episodes.js';
import { PHONEME_DRILLS } from '../src/data/curriculum.js';
import { ZH_PHONEME_DRILLS } from '../src/zh/data/curriculum-zh.js';
import { getAllDailySpeakingSentences } from '../src/data/daily-content-drops.js';
import { getAllLiveCallStudioSentences } from '../src/data/live-call-topics.js';
import { getAllNaturalFluencyStudioSentences } from '../src/data/natural-fluency-pack.js';
import { getAllAddictiveStudioSentences } from '../src/data/addictive-stories-pack.js';
import { getAllBossArenaStudioSentences } from '../src/data/boss-arena-pack.js';
import {
  EN_DAILY_FREETALK_OPENERS,
  ZH_DAILY_FREETALK_OPENERS,
} from '../src/engine/daily-chat-evolution.js';
import { HSK5_PACK, HSK6_PACK } from '../src/zh/data/hsk5-9-pack.js';
import { HSK7_PACK, HSK8_PACK, HSK9_PACK } from '../src/zh/data/hsk7-8-9-pack.js';

const execFileAsync = promisify(execFile);

function fnv1aHex(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function normEn(text) {
  return String(text || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function normZh(text) {
  return String(text || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .trim()
    .replace(/\s+/g, '');
}

function addEpisodeLines(episodes, addFn) {
  for (const ep of episodes || []) {
    for (const d of ep.dialogue || []) addFn(d.text);
    for (const c of ep.chunks || []) addFn(c.phrase);
    if (ep.roleplay?.coachPrompt) addFn(ep.roleplay.coachPrompt);
    if (ep.roleplay?.targetReply) addFn(ep.roleplay.targetReply);
    if (ep.shadowing?.text) addFn(ep.shadowing.text);
  }
}

function collectEnSentences() {
  const map = new Map();
  const add = (t) => {
    const raw = String(t || '').trim();
    const key = normEn(raw);
    if (!key || key.length < 3 || key.length > 650) return;
    if (!map.has(key)) map.set(key, raw);
  };

  // Voice Studio audition samples
  add("Hi! Take a deep breath and relax. Let's practice smooth, warm American English together today.");
  add("Good morning! Let's start today's American English coaching session together.");

  for (const p of getAllEnProPhrases()) {
    add(p.text);
    add(p.promptQuestion);
  }
  for (const d of PHONEME_DRILLS || []) {
    for (const ph of d.phrases || []) add(ph.text);
  }
  for (const s of getAllDailySpeakingSentences('en')) add(s);
  for (const s of getAllLiveCallStudioSentences('en')) add(s);
  for (const s of getAllNaturalFluencyStudioSentences('en')) add(s);
  for (const s of getAllAddictiveStudioSentences('en')) add(s);
  for (const s of getAllBossArenaStudioSentences('en')) add(s);
  for (const item of EN_DAILY_FREETALK_OPENERS || []) {
    add(item.coach);
    for (const h of item.hints || []) add(h.text);
  }
  for (const s of SHADOWING_PACKS || []) add(s.text);
  for (const topic of EN_SHADOWING_TOPICS || []) {
    for (const s of topic.sentences || []) add(s.text);
  }
  addEpisodeLines(EN_IMMERSION_EPISODES, add);
  for (const v of SHORT_VIDEO_CLIPS || []) {
    add(v.setupLine);
    add(v.targetPhrase);
    if (v.setupLine && v.targetPhrase) add(`${v.setupLine} ${v.targetPhrase}`);
  }
  for (const g of GRAMMAR_TUTOR_LESSONS || []) add(g.correctSentence);
  for (const set of STUDY_SETS || []) {
    for (const p of set.phrases || []) add(p.text);
  }
  for (const p of SPEECH_ANALYZER_PROMPTS || []) add(p.sampleNative);
  for (const cls of (LIVE_CLASSES || []).slice(0, 8)) {
    if (cls.warmup?.coachAsk) add(cls.warmup.coachAsk);
    if (cls.warmup?.sampleReply) add(cls.warmup.sampleReply);
    for (const item of (cls.keyPhrases || []).slice(0, 3)) add(item.en || item.phrase);
  }
  for (const sc of (CONVERSATION_SCENARIOS || []).slice(0, 12)) {
    if (sc.opener?.en) add(sc.opener.en);
    for (const turn of sc.turns || []) {
      if (turn?.coach) add(turn.coach);
    }
  }

  return [...map.entries()].map(([norm, raw]) => ({ hash: fnv1aHex(norm), text: raw }));
}

function collectZhSentences() {
  const map = new Map();
  const add = (t) => {
    const raw = String(t || '').trim();
    const key = normZh(raw);
    if (!key || key.length < 2 || key.length > 360) return;
    if (!map.has(key)) map.set(key, raw);
  };

  add('你好！今天我们一起轻松地练习中文吧，发音清晰又自然。');
  add('你好！今天我们一起轻松地练习中文吧。');

  for (const p of getAllZhProPhrases()) {
    add(p.text);
    add(p.promptQuestion);
  }
  for (const d of ZH_PHONEME_DRILLS || []) {
    for (const ph of d.phrases || []) add(ph.hanzi);
  }
  for (const s of getAllDailySpeakingSentences('zh')) add(s);
  for (const s of getAllLiveCallStudioSentences('zh')) add(s);
  for (const s of getAllNaturalFluencyStudioSentences('zh')) add(s);
  for (const s of getAllAddictiveStudioSentences('zh')) add(s);
  for (const s of getAllBossArenaStudioSentences('zh')) add(s);
  for (const item of ZH_DAILY_FREETALK_OPENERS || []) {
    add(item.hanzi);
    for (const h of item.hints || []) add(h.hanzi);
  }
  for (const s of ZH_SHADOWING_PACKS || []) add(s.text);
  for (const topic of ZH_SHADOWING_TOPICS || []) {
    for (const s of topic.sentences || []) add(s.text);
  }
  addEpisodeLines(ZH_IMMERSION_EPISODES, add);
  for (const v of ZH_SHORT_VIDEO_CLIPS || []) {
    add(v.setupLine);
    add(v.targetPhrase);
    if (v.setupLine && v.targetPhrase) add(`${v.setupLine} ${v.targetPhrase}`);
  }
  for (const g of ZH_GRAMMAR_TUTOR_LESSONS || []) add(g.correctSentence);
  for (const set of ZH_STUDY_SETS || []) {
    for (const p of set.phrases || []) add(p.text);
  }
  for (const p of ZH_SPEECH_ANALYZER_PROMPTS || []) add(p.sampleNative);
  for (const t of (ZH_DAILY_NATIVE_TOPICS || []).slice(0, 15)) {
    if (t.opener?.hanzi) add(t.opener.hanzi);
    for (const turn of t.turns || []) {
      if (turn?.coachReply?.hanzi) add(turn.coachReply.hanzi);
      if (turn?.nativeUpgrade?.hanzi) add(turn.nativeUpgrade.hanzi);
      for (const h of turn?.hints || []) {
        if (h?.hanzi) add(h.hanzi);
      }
    }
  }
  for (const pack of [HSK5_PACK, HSK6_PACK, HSK7_PACK, HSK8_PACK, HSK9_PACK]) {
    for (const d of pack.roadmapDays || []) add(d.drillPhrase);
    for (const l of pack.listeningDrills || []) add(l.audioText);
    for (const sc of pack.scenarios || []) {
      if (sc.opener?.hanzi) add(sc.opener.hanzi);
      for (const turn of sc.turns || []) {
        if (turn?.coachHanzi) add(turn.coachHanzi);
      }
    }
    for (const rf of pack.reflexPrompts || []) add(rf.coachAsk);
  }

  return [...map.entries()].map(([norm, raw]) => ({ hash: fnv1aHex(norm), text: raw }));
}

async function synthBatch(items, voice, rateStr, outDir, concurrency = 5) {
  fs.mkdirSync(outDir, { recursive: true });
  const generated = [];
  let idx = 0;

  async function worker() {
    while (idx < items.length) {
      const cur = items[idx++];
      const filePath = path.join(outDir, `${cur.hash}.mp3`);
      if (fs.existsSync(filePath) && fs.statSync(filePath).size > 800) {
        generated.push(cur.hash);
        continue;
      }
      try {
        await execFileAsync(
          'edge-tts',
          ['--voice', voice, `--rate=${rateStr}`, '--text', cur.text, '--write-media', filePath],
          { timeout: 25000 }
        );
        if (fs.existsSync(filePath) && fs.statSync(filePath).size > 500) {
          generated.push(cur.hash);
        }
      } catch (err) {
        console.warn(`Skipped ${cur.hash} (${voice}):`, err.message?.slice(0, 80));
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return [...new Set(generated)].sort();
}

async function main() {
  const enItems = collectEnSentences();
  const zhItems = collectZhSentences();
  console.log(`Collected ${enItems.length} EN sentences & ${zhItems.length} ZH sentences.`);

  const enMale = await synthBatch(
    enItems,
    'en-US-AndrewMultilingualNeural',
    '-4%',
    path.resolve('assets/audio/en/male'),
    6
  );
  const enFemale = await synthBatch(
    enItems,
    'en-US-AvaMultilingualNeural',
    '-4%',
    path.resolve('assets/audio/en/female'),
    6
  );
  const zhFemale = await synthBatch(
    zhItems,
    'zh-CN-XiaoxiaoNeural',
    '-5%',
    path.resolve('assets/audio/zh/female'),
    6
  );
  const zhMale = await synthBatch(
    zhItems,
    'zh-CN-YunxiNeural',
    '-5%',
    path.resolve('assets/audio/zh/male'),
    6
  );

  // Russian Studio Neural Voices (Dmitry Male + Svetlana Female)
  const ruMap = new Map();
  const addRu = (t) => {
    const raw = String(t || '').replace(/[\u0301]/g, '').trim();
    const key = raw.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!key || key.length < 3 || key.length > 260) return;
    if (!ruMap.has(key)) ruMap.set(key, raw);
  };
  addRu('Здравствуйте! Давайте практиковать красивый русский язык вместе.');
  for (const p of getAllRuProPhrases()) {
    addRu(p.text);
    addRu(p.promptQuestion);
  }
  for (const lessons of Object.values(RU_CURRICULUM_BY_LEVEL)) {
    for (const ls of lessons) addRu(ls.drillRu);
  }
  addEpisodeLines(RU_IMMERSION_EPISODES, addRu);
  for (const s of getAllLiveCallStudioSentences('ru')) addRu(s);
  for (const s of getAllRuZeroStudioSentences()) addRu(s);
  for (const s of getAllNaturalFluencyStudioSentences('ru')) addRu(s);
  for (const s of getAllAddictiveStudioSentences('ru')) addRu(s);
  for (const s of getAllBossArenaStudioSentences('ru')) addRu(s);
  const ruItems = [...ruMap.entries()].map(([norm, raw]) => ({ hash: fnv1aHex(norm), text: raw }));
  const ruMale = await synthBatch(ruItems, 'ru-RU-DmitryNeural', '-4%', path.resolve('assets/audio/ru/male'), 6);
  const ruFemale = await synthBatch(ruItems, 'ru-RU-SvetlanaNeural', '-4%', path.resolve('assets/audio/ru/female'), 6);

  const manifest = {
    version: 3,
    generatedAt: new Date().toISOString(),
    voices: {
      enMale: 'en-US-AndrewMultilingualNeural',
      enFemale: 'en-US-AvaMultilingualNeural',
      zhFemale: 'zh-CN-XiaoxiaoNeural',
      zhMale: 'zh-CN-YunxiNeural',
      ruMale: 'ru-RU-DmitryNeural',
      ruFemale: 'ru-RU-SvetlanaNeural',
    },
    en: { male: enMale, female: enFemale },
    zh: { female: zhFemale, male: zhMale },
    ru: { male: ruMale, female: ruFemale },
  };

  fs.mkdirSync(path.resolve('assets/audio'), { recursive: true });
  fs.writeFileSync(path.resolve('assets/audio/manifest.json'), JSON.stringify(manifest));
  console.log('Generated Studio Audio Pack manifest:', {
    enMale: enMale.length,
    enFemale: enFemale.length,
    zhFemale: zhFemale.length,
    zhMale: zhMale.length,
    ruMale: ruMale.length,
    ruFemale: ruFemale.length,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
