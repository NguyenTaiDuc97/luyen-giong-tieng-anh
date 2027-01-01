// HuaSpeak Daily · 华语每日练 — Bộ điều khiển chính cho trang Tiếng Trung Giản Thể (100% độc lập)

import { ZH_ROADMAP_DAYS, ZH_ALL_VOCAB, ZH_PHONEME_DRILLS } from './data/curriculum-zh.js';
import { ZH_LIVE_CLASSES } from './data/live-classes-zh.js';
import { ZH_LISTENING_DRILLS } from './data/listening-drills-zh.js';
import { ZH_SCENARIOS, ZH_REFLEX_PROMPTS } from './data/conversations-zh.js';
import { ZH_GAME_STAGES } from './data/game-zh.js';
import {
  HSK3_ROADMAP_DAYS,
  HSK3_ALL_VOCAB,
  HSK3_PHONEME_DRILLS,
  HSK3_LIVE_CLASSES,
  HSK3_LISTENING_DRILLS,
  HSK3_SCENARIOS,
  HSK3_REFLEX_PROMPTS,
  HSK3_GAME_STAGES,
} from './data/hsk3-pack.js';
import { HSK_ADVANCED_PACKS } from './data/hsk5-9-pack.js';
import { HSK1_PACK, HSK2_PACK } from './data/hsk1-2-pack.js';
import { getExpandedRoadmapDays, getExpandedAllVocab } from './data/vocab-expand/index.js';
import {
  getLessonYouTubeVideo,
  getYouTubeWatchUrl,
  getYouTubeEmbedUrl,
  getYouTubeThumbUrl,
} from './data/youtube-lessons-zh.js';
import {
  ZH_DAILY_NATIVE_TOPICS,
  ZH_NATIVE_FILLERS,
  getTodayNativeTopic,
} from './data/daily-native-zh.js';
import { ROLE_META, getSentenceStructureBreakdown } from './data/sentence-structure-zh.js';
import { zhSpeechEngine, ZH_VOICE_PRESETS } from './engine/speech-zh.js';
import { scoreMandarinSpeech } from './engine/scorer-zh.js';
import { zhStorage } from './engine/storage-zh.js';
import {
  ZH_CHAPTER_ROADMAP,
  ZH_GRAMMAR_TUTOR_LESSONS,
  ZH_SHADOWING_PACKS,
  ZH_SHORT_VIDEO_CLIPS,
  ZH_SPEECH_ANALYZER_PROMPTS,
  ZH_STUDY_SETS,
  ZH_FEATURED_COURSES,
  computeHSKJourney,
  analyzeMandarinFreeSpeech,
  analyzeMandarinMeeting,
  lookupChineseDictionaryTerm,
} from './data/elsa-suite-zh-data.js';
import {
  renderTodayHubZhView,
  renderHskJourneyModalHtml,
  renderVoiceStudioZhModalHtml,
  renderLearnChaptersZhView,
  renderTutorsHubZhView,
  renderExploreHubZhView,
  renderProgressHubZhView,
  renderActiveToolZhRouter,
} from './engine/elsa-suite-zh-ui.js';
import { ZH_PRO_REALWORLD_PACKS, getAllZhProPhrases } from './data/pro-curriculum-zh-pack.js';
import { createProStudioController } from '../engine/pro-studio-ui.js';
import { createHanziWritingController } from './engine/hanzi-writer-ui.js';
import {
  advanceOrCreateNextTopic,
  generateNewShadowingTopic,
  getActiveShadowingTopic,
  markShadowSentencePracticed,
  selectShadowingTopic,
} from '../engine/shadowing-topics.js';
import { getTodaySpeakingDrill } from '../data/daily-content-drops.js';
import { openAiCoachModal, dispatchFlowAction } from '../engine/ai-learning-coach.js';
import { applySavedFontScale, cycleFontScale, openUniversalSearchModal } from '../engine/smart-ux-hub.js';
import { openAddictiveFeedModal, openInteractiveDramaModal } from '../engine/addictive-flow-feed.js';
import { openBossArenaModal, openFortuneWheelModal } from '../engine/speaking-boss-arena.js';

const proStudioZh = createProStudioController({
  lang: 'zh',
  speechEngine: zhSpeechEngine,
  packs: ZH_PRO_REALWORLD_PACKS,
  allPhrases: getAllZhProPhrases(),
  onSessionReward: (xp) => {
    try {
      zhStorage.addXp?.(xp);
      renderMain?.();
    } catch {}
  },
  onToast: (msg) => {
    try { showToast?.(msg); } catch {}
  },
});

const hanziWriterStudio = createHanziWritingController({
  speechEngine: zhSpeechEngine,
  getActiveVocab: () => getActiveAllVocab(),
  getHskTag: () => getHskTag(),
  onToast: (title, detail) => {
    try { showToast?.(title, detail); } catch {}
  },
});

const immersionZh = createImmersionStudioController({
  lang: 'zh',
  speechEngine: zhSpeechEngine,
  onReward: (xp) => {
    try {
      zhStorage.addXp?.(xp);
      renderMain?.();
    } catch {}
  },
  onToast: (title, detail) => {
    try { showToast?.(title, detail); } catch {}
  },
  onStateChange: () => {
    try { renderMain?.(); } catch {}
  },
});

const liveCallZh = createLiveVoiceCallController({
  lang: 'zh',
  speechEngine: zhSpeechEngine,
  getApiKey: () => {
    try { return (zhStorage.getState().profile?.geminiApiKey || '').trim(); } catch { return ''; }
  },
  askAi: async ({ apiKey, userText, topic, history }) => {
    const res = await askGeminiMandarinTeacher({
      apiKey,
      mode: 'native-daily',
      topicTitle: topic?.label || 'Giao tiếp đời sống',
      userText,
      history,
    });
    if (!res?.replyZh) return null;
    return {
      text: res.replyZh,
      phonetic: res.replyPinyin || '',
      vi: res.replyVi || '',
      hints: (res.nextHints || []).map((h) => ({ text: h.hanzi, phonetic: h.pinyin || '', vi: h.vi || '' })).filter((h) => h.text),
      upgrade: res.nativeUpgradeObj?.hanzi && res.nativeUpgradeObj.hanzi !== userText
        ? { text: res.nativeUpgradeObj.hanzi, phonetic: res.nativeUpgradeObj.pinyin || '', whyVi: res.nativeUpgradeObj.whyVi || '' }
        : null,
    };
  },
  offlineFallback: ({ userText, history, turnSeed }) => {
    const corr = analyzeAndCorrectMandarin(userText);
    const nat = generateNaturalMandarinReply({ userText, history });
    const upg = corr?.hasMistakes
      ? { text: corr.correctedSentence, phonetic: corr.nativePinyin || '', whyVi: corr.whyVi || '' }
      : nat?.nativeUpgrade?.hanzi
        ? { text: nat.nativeUpgrade.hanzi, phonetic: nat.nativeUpgrade.pinyin || '', whyVi: nat.nativeUpgrade.whyVi || '' }
        : null;
    return {
      text: nat?.hanzi || turnSeed?.text || '',
      phonetic: nat?.pinyin || turnSeed?.phonetic || '',
      vi: nat?.vi || turnSeed?.vi || '',
      hints: nat?.hints?.length ? nat.hints.map((h) => ({ text: h.hanzi, phonetic: h.pinyin || '', vi: h.vi || '' })) : turnSeed?.hints || [],
      upgrade: upg,
    };
  },
  onTurnComplete: ({ xp, blind }) => {
    try {
      zhStorage.addProgress({ xp, minutes: 1, score: blind ? 92 : 88, spokenTurns: 1 });
      zhStorage.completeDailyMission('roleplay', 4, 30);
    } catch {}
  },
  onCallFinish: () => {
    try { renderMain?.(); } catch {}
  },
  onToast: (title, detail) => {
    try { showToast?.(title, detail); } catch {}
  },
});

if (typeof document !== 'undefined') {
  applySavedFontScale();

  const getZhHskCallTopic = () => {
    const HSK_CALL_TOPIC = {
      hsk5: 'zh-call-office',
      hsk6: 'zh-call-hsk6-upward',
      hsk7: 'zh-call-hsk7-biz',
      hsk8: 'zh-call-hsk8-summit',
      hsk9: 'zh-call-hsk9-culture',
    };
    return HSK_CALL_TOPIC[ui.hskLevel] || null;
  };

  const runFlowActionZh = (action) => {
    if (action === 'live-call') return liveCallZh.open(getZhHskCallTopic());
    if (action === 'fluency-432') return proStudioZh.openFluencyStudio('432');
    if (action === 'fluency-retell') return proStudioZh.openFluencyStudio('retell');
    if (action === 'fluency-native') return proStudioZh.openFluencyStudio('native');
    if (action === 'commute-vault') return proStudioZh.openCommuteMode('vault');
    if (action === 'commute-packs') return proStudioZh.openCommuteMode('packs');
    if (action === 'srs') return proStudioZh.openSrsDeckModal();
    if (action === 'reflex-brain') return proStudioZh.openReflexBrainModal();
  };

  window.addEventListener('uspeak:flow-action', (e) => {
    if (!e?.detail?.lang || e.detail.lang === 'zh') {
      runFlowActionZh(e.detail?.action);
    }
  });

  const launchAddictiveFeedZh = () =>
    openAddictiveFeedModal({
      lang: 'zh',
      speechEngine: zhSpeechEngine,
      onReward: ({ xp = 15 }) => {
        try {
          zhStorage.addXp?.(xp);
          renderMain?.();
        } catch {}
      },
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
      onSwitchToDrama: () => launchDramaStudioZh(),
    });

  const launchDramaStudioZh = () =>
    openInteractiveDramaModal({
      lang: 'zh',
      speechEngine: zhSpeechEngine,
      onReward: ({ xp = 35 }) => {
        try {
          zhStorage.addXp?.(xp);
          renderMain?.();
        } catch {}
      },
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
      onSwitchToFeed: () => launchAddictiveFeedZh(),
    });

  const rewardArcadeZh = ({ xp = 25 }) => {
    try {
      zhStorage.addXp?.(xp);
      renderMain?.();
    } catch {}
  };

  const launchBossArenaZh = () =>
    openBossArenaModal({
      lang: 'zh',
      speechEngine: zhSpeechEngine,
      onReward: rewardArcadeZh,
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
      onOpenWheel: () => launchFortuneWheelZh(),
    });

  const launchFortuneWheelZh = () =>
    openFortuneWheelModal({
      lang: 'zh',
      onReward: rewardArcadeZh,
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
      onOpenBoss: () => launchBossArenaZh(),
    });

  document.addEventListener('click', (e) => {
    const bossBtn = e.target?.closest?.('[data-open-boss-arena]');
    if (bossBtn) {
      launchBossArenaZh();
      return;
    }
    const wheelBtn = e.target?.closest?.('[data-open-fortune-wheel]');
    if (wheelBtn) {
      launchFortuneWheelZh();
      return;
    }
    const adxFeedBtn = e.target?.closest?.('[data-open-addictive-feed]');
    if (adxFeedBtn) {
      launchAddictiveFeedZh();
      return;
    }
    const adxDramaBtn = e.target?.closest?.('[data-open-drama-studio]');
    if (adxDramaBtn) {
      launchDramaStudioZh();
      return;
    }
    const uxSearchBtn = e.target?.closest?.('[data-open-ux-search]');
    if (uxSearchBtn) {
      openUniversalSearchModal({
        lang: 'zh',
        speechEngine: zhSpeechEngine,
        onToast: (msg) => { try { showToast?.(msg); } catch {} },
      });
      return;
    }
    const fontBtn = e.target?.closest?.('[data-ux-cycle-font]');
    if (fontBtn) {
      const next = cycleFontScale();
      const lbl = next === 'xl' ? 'Rất to (A++)' : next === 'lg' ? 'To dễ đọc (A+)' : 'Chuẩn (A)';
      try { showToast?.(`🔤 Đã đổi cỡ chữ: ${lbl}`); } catch {}
      try { renderMain?.(); } catch {}
      return;
    }
    const coachModalBtn = e.target?.closest?.('[data-open-ai-coach-modal]');
    if (coachModalBtn) {
      openAiCoachModal({
        lang: 'zh',
        appState: zhStorage.getState(),
        speechEngine: zhSpeechEngine,
        onApplyVoice: ({ presetId, rate }) => {
          const preset = zhSpeechEngine.applyVoicePreset(presetId);
          zhStorage.updateProfile({
            voicePreset: preset.id,
            speechRate: Number(rate) || preset.rate,
            speechPitch: preset.pitch,
            openaiVoice: preset.openaiVoice,
            geminiTtsVoice: preset.geminiVoice,
          });
          try { syncSpeechConfig?.(); } catch {}
          try { renderMain?.(); } catch {}
        },
        onToast: (msg) => { try { showToast?.(msg); } catch {} },
      });
      return;
    }
    const flowBtn = e.target?.closest?.('[data-ai-flow-action]');
    if (flowBtn) {
      dispatchFlowAction('zh', flowBtn.dataset.aiFlowAction);
      return;
    }
    const callBtn = e.target?.closest?.('[data-live-call-action]');
    if (callBtn) {
      const action = callBtn.dataset.liveCallAction;
      let topicId = callBtn.dataset.liveCallTopic || null;
      if (action === 'open' && !topicId) {
        topicId = getZhHskCallTopic();
      }
      liveCallZh.handleAction(action, topicId);
      return;
    }
    const immBtn = e.target?.closest?.('[data-immersion-action]');
    if (immBtn) {
      immersionZh.handleAction(immBtn.dataset.immersionAction);
      return;
    }
    const proBtn = e.target?.closest?.('[data-pro-action]');
    if (proBtn) {
      proStudioZh.handleAction(proBtn.dataset.proAction);
      return;
    }
    const writeWordBtn = e.target?.closest?.('[data-zh-write-hanzi]');
    if (writeWordBtn) {
      const hanzi = writeWordBtn.dataset.zhWriteHanzi || '';
      const found = getActiveAllVocab().find((w) => w.hanzi === hanzi) || {
        hanzi,
        pinyin: writeWordBtn.dataset.zhWritePinyin || '',
        vi: writeWordBtn.dataset.zhWriteVi || '',
      };
      hanziWriterStudio.openWritingStudio(found);
      return;
    }
    const writeOpenBtn = e.target?.closest?.('[data-zh-write-open]');
    if (writeOpenBtn) {
      hanziWriterStudio.openWritingStudio();
    }
  });
}
import {
  getNotificationPermissionZh,
  requestNotificationPermissionZh,
  sendTestNotificationZh,
  startReminderTickerZh,
  downloadCalendarICSZh,
} from './engine/reminders-zh.js';
import {
  computeMandarinFluency,
  analyzeAndCorrectMandarin,
  offlineMandarinCorrection,
  askGeminiMandarinTeacher,
  resetZhTeacherCooldown,
} from './engine/ai-teacher-zh.js';
import {
  generateNaturalMandarinReply,
  detectMandarinIntent,
  suggestNativeMandarinUpgrade,
} from './engine/natural-dialogue-zh.js';
import { playComboChime, playPassFanfare, playFailTone, playUnlockClick } from '../engine/sfx.js';
import { createImmersionStudioController } from '../engine/immersion-studio.js';
import { createLiveVoiceCallController } from '../engine/live-voice-call.js';
import { pickDailyIndex } from '../engine/daily-rotation.js';
import {
  getNextUnpassedGrammar,
  getNextUnpassedPhoneme,
  getNextUnpassedScenario,
  isDrillFullyPassed,
  isPhonemePassed,
  markGrammarPassed,
  markPhonemePassed,
  markScenarioPassed,
} from '../engine/mission-progress.js';
import {
  pickDailyFreshOpener,
  markChatPromptPassed,
  getPassedChatPromptTexts,
  getChatEvolutionSummary,
  pickNextUnpassedScenario,
} from '../engine/daily-chat-evolution.js';

let zhAutoAdvanceTimer = null;
function clearZhAutoAdvanceTimer() {
  if (zhAutoAdvanceTimer) {
    clearTimeout(zhAutoAdvanceTimer);
    zhAutoAdvanceTimer = null;
  }
}
import {
  isHideCompletedEnabled,
  toggleHideCompleted,
  isItemArchived,
  archiveItem,
  restoreItem,
  renderArchiveDrawer,
} from '../engine/archive-store.js';

const MIC_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`;
const STOP_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>`;
const PLAY_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>`;
const BULB_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/></svg>`;
const KEYBOARD_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M8 13h.01M12 13h.01M16 13h.01M7 16h10"/></svg>`;

const VALID_HSK_LEVELS = new Set(['hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6', 'hsk7', 'hsk8', 'hsk9']);
function normalizeHskLevel(lv) {
  if (lv === 'hsk79') return 'hsk7';
  return VALID_HSK_LEVELS.has(lv) ? lv : 'hsk3';
}
function loadSavedHskLevel() {
  try {
    const saved = localStorage.getItem('huaspeak_hsk_level');
    if (saved) return normalizeHskLevel(saved);
  } catch (_) {}
  return 'hsk3';
}

let zhSaTimer = null;
let zhMtgTimer = null;

const ui = {
  hskLevel: loadSavedHskLevel(), // 'hsk3' | 'hsk4'
  tab: 'today',
  convSubMode: 'daily-native', // daily-native | classroom | listening | scenarios | reflex | game
  zhHintOpen: {},
  zhKbdOpen: {},

  // ELSA-style 5-tab & 6-AI-tool state for Mandarin
  elsa: {
    activeTool: null,
    learnSubMode: 'chapters',
    activeChapterIdx: 0,
    tutorFilter: 'all',
    exploreSeg: 'discover',
    exploreTopic: 'all',
    progressSub: 'profile',
    customRoleplayOpen: false,
    saPromptIdx: pickDailyIndex(ZH_SPEECH_ANALYZER_PROMPTS.length, { lang: 'zh', salt: 1 }),
    saTranscript: '',
    saListening: false,
    saStartTs: 0,
    saElapsedSec: 0,
    saResult: null,
    dictQuery: '',
    dictEntry: null,
    dictListening: false,
    dictScore: null,
    videoIdx: pickDailyIndex(ZH_SHORT_VIDEO_CLIPS.length, { lang: 'zh', salt: 2 }),
    videoListening: false,
    videoScore: null,
    shadowTopicId: null,
    shadowGenerating: false,
    shadowCustomOpen: false,
    shadowIdx: 0,
    shadowSpeed: 0.92,
    shadowListening: false,
    shadowScore: null,
    mtgRecording: false,
    mtgStartTs: 0,
    mtgElapsedSec: 0,
    mtgEntries: [],
    mtgInterim: '',
    mtgReport: null,
    grammarIdx: getNextUnpassedGrammar('zh', ZH_GRAMMAR_TUTOR_LESSONS)?.idx ?? 0,
    grammarListening: false,
    grammarScore: null,
    activeStudySetId: ZH_STUDY_SETS[pickDailyIndex(ZH_STUDY_SETS.length, { lang: 'zh', salt: 4 })]?.id || 'zh-set-daily',
    studySetPhraseIdx: 0,
    studySetListening: false,
    studySetScore: null,
  },

  // Giao tiếp Bản xứ Mỗi ngày (地道日常口语)
  nativeTopicId: getTodayNativeTopic().id,
  nativeMessages: [],
  nativeTurnIdx: 0,
  nativeDynamicHints: [],
  nativeListening: false,
  nativeStopping: false,
  nativeInterim: '',
  nativeThinking: false,
  nativeShowVi: true,
  nativeBlindMode: false,
  nativeCompletedIds: (() => {
    try {
      const raw = JSON.parse(localStorage.getItem('huaspeak_native_done_v1') || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (_) {
      return [];
    }
  })(),

  // Lớp học 1–1 trực tuyến cùng Cô Linh
  activeClassId: null,
  classPhase: 'warmup', // warmup | teach | roleplay | report
  classLessonIdx: 0,
  classRoleTurnIdx: 0,
  classTeacherSpeech: '',
  classTeacherPinyin: '',
  classTeacherVi: '',
  classListening: false,
  classStopping: false,
  classInterim: '',
  classThinking: false,
  classLastScore: null,
  classLastRecordingUrl: null,
  classLastCorrection: null,
  classLastFluency: null,
  classShowVi: true,
  classBlindMode: false,
  classHistory: [],
  classSessionScores: [],
  classSessionCpms: [],
  classSessionTurns: 0,

  // Luyện nghe → Trả lời (Bỏ chữ)
  listenPack: 'life',
  listenIdx: 0,
  listenRevealLevel: 0, // 0: ẩn hoàn toàn, 1: 3 từ khóa, 2: mở chữ Hán + Pinyin + giải mã
  listenPickedIntent: null,
  listenListening: false,
  listenInterim: '',
  listenReplyResult: null,
  listenCorrection: null,
  listenRecordingUrl: null,
  listenFluency: null,

  // Gọi & Nhập vai 1–1
  activeScenarioId: null,
  chatMessages: [],
  chatTurnIdx: 0,
  chatListening: false,
  chatInterim: '',
  chatShowVi: true,
  chatBlindMode: false,
  chatHintOpen: false,
  chatHintTab: 0,
  chatKbdOpen: false,
  chatActiveOpenerId: null,
  chatActiveTopicTag: '',

  // Phản xạ 5 giây
  reflexPack: 'life',
  reflexIdx: 0,
  reflexListening: false,
  reflexInterim: '',
  reflexResult: null,
  reflexCorrection: null,
  reflexRecordingUrl: null,

  // Game Nói chuẩn qua màn
  gameStageNum: 1,
  gameHearts: 3,
  gameListening: false,
  gameInterim: '',
  gameLastResult: null,
  gameLastRecordingUrl: null,

  // Luyện 4 thanh điệu
  activeDrillId: '',
  activePhraseIdx: 0,
  customPhrase: '',
  studioListening: false,
  studioInterim: '',
  studioTipOpen: false,
  studioKbdOpen: false,
  studioScore: null,
  studioCorrection: null,
  studioRecordingUrl: null,

  // Từ vựng SRS
  vocabFilter: 'due',
  vocabCardIdx: 0,
  vocabFlipped: false,
  vocabListening: false,
  vocabSpeakScore: null,

  // Modal bài học ngày
  modalDayNum: null,
  modalStep: 0,
  modalVocabPage: 0,
  modalVocabSearch: '',
  modalDrillIdx: 0,
  modalDrillScores: {},
  modalVideoPlaying: false,
  modalListening: false,
  modalInterim: '',
  modalScore: null,
  modalRecordingUrl: null,
};

function isHsk3() {
  return ui.hskLevel === 'hsk3';
}
function getAdvancedPack() {
  if (ui.hskLevel === 'hsk1') return HSK1_PACK;
  if (ui.hskLevel === 'hsk2') return HSK2_PACK;
  return HSK_ADVANCED_PACKS[ui.hskLevel] || null;
}
function getHskTag(level = ui.hskLevel) {
  if (level === 'hsk1') return 'HSK 1';
  if (level === 'hsk2') return 'HSK 2';
  if (level === 'hsk3') return 'HSK 3';
  if (level === 'hsk4') return 'HSK 4';
  if (level === 'hsk5') return 'HSK 5';
  if (level === 'hsk6') return 'HSK 6';
  if (level === 'hsk7') return 'HSK 7';
  if (level === 'hsk8') return 'HSK 8';
  if (level === 'hsk9') return 'HSK 9';
  return 'HSK 3';
}
function getActiveRoadmapDays() {
  const adv = getAdvancedPack();
  if (adv) return getExpandedRoadmapDays(ui.hskLevel, adv.roadmapDays, adv.allVocab);
  return isHsk3()
    ? getExpandedRoadmapDays('hsk3', HSK3_ROADMAP_DAYS, HSK3_ALL_VOCAB)
    : getExpandedRoadmapDays('hsk4', ZH_ROADMAP_DAYS, ZH_ALL_VOCAB);
}
function getActiveAllVocab() {
  const adv = getAdvancedPack();
  if (adv) return getExpandedAllVocab(ui.hskLevel, adv.roadmapDays, adv.allVocab);
  return isHsk3()
    ? getExpandedAllVocab('hsk3', HSK3_ROADMAP_DAYS, HSK3_ALL_VOCAB)
    : getExpandedAllVocab('hsk4', ZH_ROADMAP_DAYS, ZH_ALL_VOCAB);
}
function getActivePhonemeDrills() {
  const daily = getTodaySpeakingDrill('zh');
  const adv = getAdvancedPack();
  if (adv) return [daily, ...adv.phonemeDrills];
  return [daily, ...(isHsk3() ? HSK3_PHONEME_DRILLS : ZH_PHONEME_DRILLS)];
}
function getActiveLiveClasses() {
  const adv = getAdvancedPack();
  if (adv) return adv.liveClasses;
  return isHsk3() ? HSK3_LIVE_CLASSES : ZH_LIVE_CLASSES;
}
function getActiveListeningDrills() {
  const adv = getAdvancedPack();
  if (adv) return adv.listeningDrills;
  return isHsk3() ? HSK3_LISTENING_DRILLS : ZH_LISTENING_DRILLS;
}
function getActiveScenarios() {
  const adv = getAdvancedPack();
  if (adv) return adv.scenarios;
  return isHsk3() ? HSK3_SCENARIOS : ZH_SCENARIOS;
}
function getActiveReflexPrompts() {
  const adv = getAdvancedPack();
  if (adv) return adv.reflexPrompts;
  return isHsk3() ? HSK3_REFLEX_PROMPTS : ZH_REFLEX_PROMPTS;
}
function getActiveGameStages() {
  const adv = getAdvancedPack();
  if (adv) return adv.gameStages;
  return isHsk3() ? HSK3_GAME_STAGES : ZH_GAME_STAGES;
}
function getDayDoneKey(dayNum) {
  if (ui.hskLevel === 'hsk4') return dayNum;
  return `${ui.hskLevel}-${dayNum}`;
}

const HSK_LEVEL_META = {
  hsk1: {
    title: '🌱 Đang học: HSK 1 Nền Tảng cho Vi (10 bài · 300 từ · 30 từ/bài · 5 câu đọc/bài)',
    sub: 'Trọng tâm HSK 1: 4 thanh điệu chuẩn, chào hỏi, gia đình, thời gian, mua sắm, hỏi đường & tập viết bút thuận.',
  },
  hsk2: {
    title: '🌿 Đang học: HSK 2 Sơ Trung Cấp cho Vi (10 bài · 300 từ · 30 từ/bài · 5 câu đọc/bài)',
    sub: 'Trọng tâm HSK 2: 因为...所以..., 正在...呢, 比, V+过, V+得 & 虽然...但是...',
  },
  hsk3: {
    title: '📘 Đang học: HSK 3 Tiêu chuẩn cho Vi (20 bài · 600 từ · 30 từ/bài · 5 lớp 1–1)',
    sub: 'Trọng tâm HSK 3: Bổ ngữ kết quả/xu hướng, So sánh 比, Câu chữ 把 & Bị động 被.',
  },
  hsk4: {
    title: '🎓 Đang học: HSK 4 Trung cấp cho Vi (28 ngày · 840 từ · 30 từ/bài · 5 lớp 1–1)',
    sub: 'Trọng tâm HSK 4: Cặp liên từ phức hợp, Câu ghép dài & HSKK Trung cấp.',
  },
  hsk5: {
    title: '🎯 Đang học: HSK 5 Trung Cao Cấp cho Vi (10 bài · 300 từ · 30 từ/bài & Thành ngữ)',
    sub: 'Trọng tâm HSK 5: 与其...不如..., 随着..., 换位思考, 性价比, 一举两得, 受益匪浅.',
  },
  hsk6: {
    title: '⚖️ Đang học: HSK 6 Cao Cấp cho Vi (10 bài · 300 từ · 30 từ/bài & Thành ngữ 4 chữ)',
    sub: 'Trọng tâm HSK 6: 固然...然而..., 权衡利弊, 独当一面, 求同存异, 融会贯通, 炉火纯青.',
  },
  hsk7: {
    title: '🏛 Đang học: HSK 7 Chuyên Sâu (HSK 3.0) cho Vi (10 bài · 300 từ · 2 lớp 1–1 · 3 nhập vai)',
    sub: 'Trọng tâm HSK 7: 纵观, 赋能, 迭代, 溯源, 权责分明, 条分缕析, 游刃有余.',
  },
  hsk8: {
    title: '🎙 Đang học: HSK 8 Học Thuật & Điều Hành cho Vi (10 bài · 300 từ · 2 lớp 1–1 · 3 nhập vai)',
    sub: 'Trọng tâm HSK 8: 高屋建瓴, 运筹帷幄, 审时度势, 实证, 公信力, 化危为机, 举重若轻.',
  },
  hsk9: {
    title: '👑 Đang học: HSK 9 Đỉnh Cao Tinh Thông cho Vi (10 bài · 300 từ · 2 lớp 1–1 · 3 nhập vai)',
    sub: 'Trọng tâm HSK 9: 抑或, 岂非, 弦外之音, 绵里藏针, 留白, 信达雅, 登峰造极.',
  },
};

function renderHskSwitcherBar() {
  const meta = HSK_LEVEL_META[ui.hskLevel] || HSK_LEVEL_META.hsk3;
  const btns = [
    ['hsk1', '🌱 HSK 1'],
    ['hsk2', '🌿 HSK 2'],
    ['hsk3', '📘 HSK 3'],
    ['hsk4', '🎓 HSK 4'],
    ['hsk5', '🎯 HSK 5'],
    ['hsk6', '⚖️ HSK 6'],
    ['hsk7', '🏛 HSK 7'],
    ['hsk8', '🎙 HSK 8'],
    ['hsk9', '👑 HSK 9'],
  ];
  return `
    <div class="auto-drop-banner" id="zh-hsk-level-bar" style="margin-bottom:14px;">
      <div style="display:flex; flex-direction:column; gap:2px; min-width:0;">
        <strong style="font-size:13.5px; color:var(--navy-900);">${meta.title}</strong>
        <span style="font-size:12px; color:var(--ink-secondary);">${meta.sub}</span>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${btns
          .map(
            ([lv, lbl]) =>
              `<button type="button" class="btn ${ui.hskLevel === lv ? 'btn-coral' : 'btn-secondary'} btn-sm" data-set-hsk-level="${lv}">${lbl}</button>`
          )
          .join('')}
      </div>
    </div>
  `;
}

const mainEl = document.getElementById('main-content');
const toastContainer = document.getElementById('toast-container');

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(title, detail = '') {
  if (!toastContainer) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<strong>${esc(title)}</strong>${detail ? `<span>${esc(detail)}</span>` : ''}`;
  toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function syncSpeechConfig() {
  const p = zhStorage.getState().profile;
  const provider = p.aiTtsProvider || (p.openaiApiKey ? 'openai' : 'browser');
  zhSpeechEngine.configure({
    voiceURI: p.preferredVoiceURI,
    rate: p.speechRate ?? 0.91,
    pitch: p.speechPitch ?? 0.93,
    voicePreset: p.voicePreset || 'warm-lin',
    aiTtsProvider: provider,
    openaiApiKey: p.openaiApiKey,
    openaiVoice: p.openaiVoice || 'sage',
    geminiApiKey: p.geminiApiKey,
    geminiVoice: p.geminiTtsVoice || 'Aoede',
  });
  document.body.classList.toggle('pinyin-hidden', !p.showPinyin);
}

function updateChromeStats() {
  const st = zhStorage.getState();
  const streakEl = document.getElementById('sidebar-streak-count');
  const dailyEl = document.getElementById('sidebar-daily-progress');
  const barEl = document.getElementById('sidebar-progress-bar');
  const voiceEl = document.getElementById('active-voice-label');
  const dueEl = document.getElementById('nav-vocab-due');
  const mStreak = document.getElementById('mobile-streak-chip');
  const mXp = document.getElementById('mobile-xp-chip');
  const brandName = document.getElementById('zh-brand-name');
  const mobileBrand = document.getElementById('mobile-zh-brand');
  const convLabel = document.getElementById('nav-conv-label');
  const roadmapLabel = document.getElementById('nav-roadmap-label');

  const spoken = st.stats.todaySpokenTurns || 0;
  const goal = st.profile.dailySpokenGoal || 20;
  const pct = Math.min(100, Math.round((spoken / goal) * 100));
  const activeVocab = getActiveAllVocab();

  if (streakEl) streakEl.textContent = `${st.stats.streak} ngày liên tiếp`;
  if (dailyEl) dailyEl.textContent = `${spoken} / ${goal} câu đã nói hôm nay`;
  if (barEl) barEl.style.width = `${pct}%`;
  if (voiceEl) voiceEl.textContent = zhSpeechEngine.getBestVoiceLabel();
  if (dueEl) dueEl.textContent = String(zhStorage.getDueVocabIds(activeVocab).length);
  if (mStreak) mStreak.textContent = `🔥 ${st.stats.streak}`;
  if (mXp) mXp.textContent = `🎙 ${spoken}`;

  const curTag = getHskTag();
  if (brandName) brandName.textContent = `HuaSpeak ${curTag}`;
  if (mobileBrand) mobileBrand.textContent = curTag;
  if (convLabel) convLabel.textContent = `Cô Linh ${curTag}`;
  if (roadmapLabel) roadmapLabel.textContent = `Lộ trình ${curTag} (${getActiveRoadmapDays().length} bài)`;

  document.querySelectorAll('#sidebar-hsk-switcher [data-set-hsk-level]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.setHskLevel === ui.hskLevel);
  });

  const mobileTabMap = {
    conversation: 'tutors',
    pronunciation: 'tutors',
    roadmap: 'learn',
    vocab: 'learn',
    reminders: 'progress',
  };
  const mobileActiveTab = mobileTabMap[ui.tab] || ui.tab;

  document.querySelectorAll('#desktop-nav [data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === ui.tab);
  });
  document.querySelectorAll('#mobile-nav [data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === mobileActiveTab);
  });
}

function renderCoachStage({ listeningUser = false, badgeText = 'Cô Linh (林老师) · Đang trực tuyến' } = {}) {
  const speaking = zhSpeechEngine.isSpeaking;
  const imgSrc = speaking ? './assets/coach-lin-speaking.jpg' : './assets/coach-lin-listening.jpg';
  const statusDot = speaking ? 'speaking' : listeningUser ? 'listening' : 'idle';
  const statusLabel = speaking
    ? 'Cô Linh đang nói tiếng Trung...'
    : listeningUser
      ? 'Cô Linh đang lắng nghe chị...'
      : badgeText;

  return `
    <div class="coach-stage-card ${speaking ? 'is-speaking' : ''} ${listeningUser ? 'is-listening' : ''}">
      <img src="${imgSrc}" alt="Cô Linh (林老师) dạy Tiếng Trung 1–1" class="coach-stage-img" />
      <div class="coach-stage-overlay">
        <span class="coach-live-badge">
          <span class="live-dot ${statusDot}"></span>
          <span>${esc(statusLabel)}</span>
        </span>
      </div>
    </div>
  `;
}

function renderWordScoreStrip(wordResults = []) {
  if (!wordResults.length) return '';
  return `
    <div class="word-score-strip">
      ${wordResults
        .map(
          (w) => `
        <button
          type="button"
          class="word-token ${w.status}"
          data-speak-word="${esc(w.word)}"
          title="Bấm để nghe lại phát âm chữ ${esc(w.word)}"
        >
          <span class="zh-hanzi" style="font-size:18px;">${esc(w.word)}</span>
          <small>${w.score}%</small>
        </button>
      `
        )
        .join('')}
    </div>
  `;
}

// Hiển thị bảng sửa lỗi chính tả chữ Hán / lượng từ / ngữ pháp (Gạch đỏ -> Sửa xanh)
function renderMandarinCorrectionBlock(correction, { dark = false, id = '' } = {}) {
  if (!correction) return '';
  const hasErr = Boolean(correction.hasMistakes && correction.mistakes?.length);
  const mistakesHtml = hasErr
    ? `
      <div class="zh-mistake-list">
        ${correction.mistakes
          .map(
            (m) => `
          <div class="zh-mistake-item">
            <div class="zh-diff-row">
              <span class="zh-error-type">${esc(m.type || 'Sửa lỗi')}</span>
              <span class="zh-wrong-pill">${esc(m.wrong)}</span>
              <span style="font-weight:700;">→</span>
              <span class="zh-right-pill">${esc(m.right)}</span>
            </div>
            <div class="zh-mistake-reason">💡 ${esc(m.reasonVi)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `
    : '';

  const speakTarget = correction.correctedSentence || correction.nativeUpgrade || correction.whatYouSaid;

  if (dark) {
    return `
      <div class="whiteboard-diff" ${id ? `id="${esc(id)}"` : ''}>
        <div class="wb-said">📝 <strong>Chị vừa nói:</strong> <span class="zh-hanzi">"${esc(correction.whatYouSaid)}"</span></div>
        ${
          hasErr
            ? `<div style="font-size:13px; font-weight:700; color:#fca5a5;">🔎 Phát hiện ${correction.mistakes.length} lỗi chính tả / cách nói — Cô Linh sửa ngay:</div>`
            : `<div style="font-size:13px; font-weight:700; color:#86efac;">✓ Không có lỗi chính tả hay ngữ pháp!</div>`
        }
        ${mistakesHtml}
        <div class="wb-upgrade zh-hanzi">
          ${hasErr ? '✅ Câu đúng sau khi sửa:' : '✨ Cách nói chuẩn Trung Quốc hơn:'} "${esc(correction.nativeUpgrade)}"
        </div>
        ${correction.nativePinyin ? `<div class="zh-pinyin" style="color:#ffd5c8;">${esc(correction.nativePinyin)}</div>` : ''}
        ${
          correction.bonusNative
            ? `
              <div style="font-size:12.5px; color:#fde68a;">
                🌟 Gợi ý nâng cấp khẩu ngữ bản xứ: <strong class="zh-hanzi">"${esc(correction.bonusNative.hanzi)}"</strong>
              </div>
            `
            : ''
        }
        ${!hasErr && correction.whyVi ? `<div style="font-size:12.5px; color:rgba(255,255,255,0.9);">💡 ${esc(correction.whyVi)}</div>` : ''}
        ${
          correction.keyExpr
            ? `<div style="font-size:12px; color:#fde68a;">🔑 Ghi nhớ: <strong>${esc(correction.keyExpr)}</strong></div>`
            : ''
        }
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
          <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(speakTarget)}">🔊 Nghe câu đúng</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(speakTarget)}">🐢 Nghe chậm</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="zh-correction-card ${hasErr ? 'has-errors' : 'clean'}" ${id ? `id="${esc(id)}"` : ''}>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <strong style="color:${hasErr ? '#b91c1c' : 'var(--good-700)'}; font-size:13.5px;">
          ${hasErr ? `✏️ Sửa ${correction.mistakes.length} lỗi chính tả / cách nói:` : '✓ Không có lỗi chính tả — Gợi ý nói chuẩn Trung Quốc hơn:'}
        </strong>
        <button type="button" class="btn btn-secondary btn-sm" style="padding:4px 10px;" data-speak-normal="${esc(speakTarget)}">🔊 Nghe câu đúng</button>
      </div>
      ${mistakesHtml}
      <div class="zh-hanzi" style="font-weight:700; font-size:15.5px; color:var(--navy-900);">
        ${hasErr ? '✅ Câu chuẩn: ' : '✨ '}"${esc(correction.nativeUpgrade)}"
      </div>
      ${correction.nativePinyin ? `<div class="zh-pinyin">${esc(correction.nativePinyin)}</div>` : ''}
      ${!hasErr && correction.whyVi ? `<span style="font-size:12.5px; color:var(--ink-secondary);">💡 ${esc(correction.whyVi)}</span>` : ''}
    </div>
  `;
}

// So sánh từng chữ Hán nói sai / thiếu khi luyện đọc câu mẫu
function renderCharMismatchFixes(wordResults = [], { dark = false } = {}) {
  const wrongChars = (wordResults || []).filter((w) => w.status !== 'good');
  if (!wrongChars.length) return '';
  return `
    <div class="zh-mistake-list" style="margin-top:6px;">
      <strong style="font-size:12.5px; color:${dark ? '#fca5a5' : '#b91c1c'};">✏️ Chữ đọc lệch âm / thiếu cần sửa:</strong>
      ${wrongChars
        .slice(0, 5)
        .map(
          (w) => `
        <div class="zh-mistake-item">
          <div class="zh-diff-row">
            <span class="zh-wrong-pill">${w.spoken ? `Nghe thành: ${esc(w.spoken)}` : 'Đọc thiếu chữ'}</span>
            <span>→</span>
            <span class="zh-right-pill">Đúng là: ${esc(w.word)}</span>
            <button type="button" class="btn btn-secondary btn-sm" style="padding:3px 9px;" data-speak-word="${esc(w.word)}">🔊 Nghe "${esc(w.word)}"</button>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

// ==================== LỚP HỌC 1–1 TRỰC TUYẾN CÙNG CÔ LINH ====================
function startLiveClass(classId) {
  const classes = getActiveLiveClasses();
  const cls = classes.find((c) => c.id === classId) || classes[0];
  zhSpeechEngine.stopSpeaking();
  zhSpeechEngine.stopListening();

  ui.convSubMode = 'classroom';
  ui.activeClassId = cls.id;
  ui.classPhase = 'warmup';
  ui.classLessonIdx = 0;
  ui.classRoleTurnIdx = 0;
  ui.classTeacherSpeech = cls.coachIntroZh;
  ui.classTeacherPinyin = cls.coachIntroPinyin;
  ui.classTeacherVi = cls.coachIntroVi;
  ui.classListening = false;
  ui.classInterim = '';
  ui.classThinking = false;
  ui.classLastScore = null;
  ui.classLastRecordingUrl = null;
  ui.classLastCorrection = null;
  ui.classLastFluency = null;
  ui.classHistory = [{ role: 'coach', text: cls.coachIntroZh }];
  ui.classSessionScores = [];
  ui.classSessionCpms = [];
  ui.classSessionTurns = 0;

  renderMain();
  setTimeout(() => zhSpeechEngine.speak(cls.coachIntroZh), 240);
}

function renderClassroomLobby() {
  const st = zhStorage.getState();
  const classes = getActiveLiveClasses();
  const completed = st.completedClasses || [];
  const completedInLevel = classes.filter((c) => completed.includes(c.id)).length;
  const nextCls = classes.find((c) => !completed.includes(c.id)) || classes[0];
  const hasAi = Boolean(st.profile.geminiApiKey);

  return `
    <section class="hero-mission">
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <span class="chip chip-coral">🎓 Lớp 1–1 ${getHskTag()} cùng Cô Linh (林老师)</span>
          <span class="chip chip-navy">${completedInLevel} / ${classes.length} buổi đã học</span>
          ${hasAi ? '<span class="chip chip-good">🧠 Gia sư AI đang bật</span>' : ''}
        </div>
        <h2 style="font-size:23px; color:#fff; line-height:1.3;">
          ${esc(nextCls.title)}
        </h2>
        <p style="font-size:14px; color:rgba(255,255,255,0.88); max-width:560px;">
          ${esc(nextCls.subtitle)}. Cô Linh giảng bảng trắng 3 mẫu câu + Pinyin, chấm từng chữ Hán và đóng vai trực tiếp sửa câu sang khẩu ngữ Trung Quốc chuẩn!
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px;">
          <button type="button" class="btn btn-coral" data-start-class="${esc(nextCls.id)}">
            🎓 Vào lớp ngay: Buổi ${nextCls.number} →
          </button>
          <button type="button" class="btn btn-secondary" data-conv-mode="listening">
            🎧 Tập Nghe ${getHskTag()} (Bỏ chữ)
          </button>
        </div>
      </div>

      ${renderCoachStage({ badgeText: `Cô Linh (林老师) · Sẵn sàng dạy 1–1 ${getHskTag()}` })}
    </section>

    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
      <strong style="font-size:14.5px; color:var(--navy-900);">🎓 Danh sách buổi học 1–1 ${getHskTag()}</strong>
      <button type="button" class="archive-toggle-pill ${isHideCompletedEnabled('zh') ? 'active' : ''}" data-toggle-hide-completed="zh">
        ${isHideCompletedEnabled('zh') ? '🧹 Tự cất lớp xong: BẬT' : '👀 Hiện cả lớp xong'}
      </button>
    </div>

    ${(() => {
      const activeClasses = [];
      const archivedClasses = [];
      for (const c of classes) {
        const isDone = completed.includes(c.id);
        const archKey = `zh-class-${c.id}`;
        if (isItemArchived('zh', archKey, isDone)) {
          archivedClasses.push({
            archiveKey: archKey,
            openValue: c.id,
            title: `${c.badge} · ${c.title}`,
            meta: isDone ? '✓ Đã học tốt' : '📦 Đã cất gọn',
          });
        } else {
          activeClasses.push({ c, isDone, archKey });
        }
      }
      return `
        ${
          activeClasses.length
            ? `
              <div class="scenario-grid">
                ${activeClasses
                  .map(
                    ({ c, isDone, archKey }) => `
                  <div class="scenario-card ${c.isOpenTutor ? 'featured' : ''}">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                      <span class="chip ${isDone ? 'chip-good' : 'chip-coral'}">${isDone ? '✓ Đã học' : esc(c.badge)}</span>
                      <div style="display:flex; align-items:center; gap:5px;">
                        <span class="chip chip-muted">⏱ ${esc(c.duration)}</span>
                        <button type="button" class="card-archive-btn" data-archive-item="${esc(archKey)}" data-archive-label="${esc(c.badge)}" title="Đã vững? Cất gọn cho đỡ rối">📦 Cất</button>
                      </div>
                    </div>
                    <h3 style="font-size:16.5px; color:var(--navy-900);">${esc(c.title)}</h3>
                    <p style="font-size:13.5px; color:var(--ink-secondary); flex:1;">${esc(c.subtitle)}</p>
                    <button type="button" class="btn ${isDone ? 'btn-secondary' : 'btn-primary'} btn-sm" data-start-class="${esc(c.id)}">
                      ${isDone ? '↺ Học lại buổi này' : `Vào Buổi ${c.number} cùng Cô Linh →`}
                    </button>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
            : `<div class="all-clear-banner"><span>🎉 Chị đã học vững / cất gọn toàn bộ lớp ${getHskTag()}!</span></div>`
        }
        ${renderArchiveDrawer({
          title: `Đã cất gọn (Lớp ${getHskTag()} đã học tốt)`,
          items: archivedClasses,
          esc,
          openActionAttr: 'data-start-class',
          openLabel: '↺ Học lại',
        })}
      `;
    })()}
  `;
}

function renderLiveClassroom() {
  const cls = getActiveLiveClasses().find((c) => c.id === ui.activeClassId);
  if (!cls) return renderClassroomLobby();

  const st = zhStorage.getState();
  const hasAi = Boolean(st.profile.geminiApiKey);
  const handsFree = st.profile.handsFreeMode === true && !zhSpeechEngine._isIOSDevice();
  const phases = [
    { key: 'warmup', label: '1. Khởi động' },
    { key: 'teach', label: '2. Bảng trắng' },
    { key: 'roleplay', label: '3. Đóng vai 1–1' },
    { key: 'report', label: '4. Nhận xét' },
  ];
  const curPhaseIdx = phases.findIndex((p) => p.key === ui.classPhase);
  const currentLesson = cls.lessons[ui.classLessonIdx] || cls.lessons[0];
  const currentRoleTurn = cls.roleplay.turns[ui.classRoleTurnIdx] || null;

  let whiteboardHtml = '';

  if (ui.classPhase === 'warmup') {
    whiteboardHtml = `
      <div class="whiteboard-head">
        <div>
          <span class="whiteboard-label">🖍 Bảng trắng · Bước 1: Khởi động giọng</span>
          <h3 style="font-size:17px; color:#fff; margin-top:2px;">Làm nóng miệng cùng Cô Linh</h3>
        </div>
        <span class="chip chip-coral">Buổi ${cls.number}</span>
      </div>

      <div class="whiteboard-formula" style="font-size:14px; font-weight:500;">
        💡 Gợi ý trả lời Cô Linh:<br />
        <strong>${esc(cls.warmupHintVi)}</strong>
      </div>

      ${
        ui.classLastCorrection
          ? `
            ${renderMandarinCorrectionBlock(ui.classLastCorrection, { dark: true, id: 'wb-live-feedback' })}
            <div style="display:flex; justify-content:flex-end;">
              <button type="button" class="btn btn-coral btn-sm" id="class-next-step-btn">Sang Phần 2: Học Bảng trắng →</button>
            </div>
          `
          : `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-top:auto;">
              <span style="font-size:12.5px; color:#ffd5c8;">🎙 Chị bấm Micro bên trái trả lời 1 câu tiếng Trung cho Cô nhé!</span>
              <button type="button" class="btn btn-secondary btn-sm" id="class-next-step-btn" style="background:rgba(255,255,255,0.14); color:#fff; border-color:rgba(255,255,255,0.24);">
                Vào thẳng Bảng trắng →
              </button>
            </div>
          `
      }
    `;
  } else if (ui.classPhase === 'teach') {
    const isLastLesson = ui.classLessonIdx >= cls.lessons.length - 1;
    whiteboardHtml = `
      <div class="whiteboard-head">
        <div>
          <span class="whiteboard-label">🖍 Bảng trắng · Mẫu câu ${ui.classLessonIdx + 1} / ${cls.lessons.length}</span>
          <h3 style="font-size:17px; color:#fff; margin-top:2px;">Công thức giao tiếp chuẩn bản xứ</h3>
        </div>
      </div>

      <div class="whiteboard-formula">
        <div class="zh-hanzi" style="font-size:19px;">${esc(currentLesson.formula)}</div>
        <div class="zh-pinyin" style="color:#ffd5c8; margin-top:4px;">${esc(currentLesson.pinyin)}</div>
        <div style="font-size:13px; color:rgba(255,255,255,0.84); font-weight:500; margin-top:4px;">→ ${esc(currentLesson.meaningVi)}</div>
      </div>

      <div class="whiteboard-diff">
        <strong style="color:#ffd5c8;">🎯 Lưu ý phát âm & thanh điệu của Cô Linh:</strong>
        <span>${esc(currentLesson.coachExplainVi)}</span>
        <div style="margin-top:6px; padding-top:8px; border-top:1px dashed rgba(255,255,255,0.2);">
          <span style="font-size:12px; opacity:0.82;">Câu luyện đọc ngay bây giờ:</span>
          <div class="zh-hanzi" style="font-size:18px; font-weight:700; color:#86efac; margin-top:2px;">"${esc(currentLesson.practiceTarget)}"</div>
          <div class="zh-pinyin" style="color:#fde68a;">${esc(currentLesson.practicePinyin)}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
          <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(currentLesson.practiceTarget)}">🔊 Nghe Cô đọc mẫu</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(currentLesson.practiceTarget)}">🐢 Chậm tách thanh điệu</button>
        </div>
      </div>

      ${
        ui.classLastScore
          ? `
            <div class="whiteboard-diff" id="wb-drill-score">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong>📊 Điểm đọc của chị:</strong>
                <span class="chip ${ui.classLastScore.overall >= 80 ? 'chip-good' : 'chip-coral'}">${ui.classLastScore.overall}%</span>
              </div>
              <div class="wb-said">Hệ thống nghe được: <span class="zh-hanzi">"${esc(ui.classLastScore.bestTranscript)}"</span></div>
              ${renderCharMismatchFixes(ui.classLastScore.wordResults, { dark: true })}
              <div style="font-size:12.5px; color:rgba(255,255,255,0.88);">💡 ${esc(ui.classLastScore.tips[0] || '')}</div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
                ${
                  ui.classLastRecordingUrl
                    ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(ui.classLastRecordingUrl)}">▶ Nghe giọng chị</button>`
                    : ''
                }
                <button type="button" class="btn btn-coral btn-sm" id="class-next-step-btn">
                  ${isLastLesson ? '🎭 Sang Phần 3: Đóng vai trực tiếp với Cô →' : `Học tiếp Mẫu ${ui.classLessonIdx + 2} →`}
                </button>
              </div>
            </div>
          `
          : `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-top:auto;">
              <span style="font-size:12.5px; color:#ffd5c8;">🎙 Bấm Micro bên trái đọc lại mẫu câu để Cô chấm nhé!</span>
              <button type="button" class="btn btn-secondary btn-sm" id="class-next-step-btn" style="background:rgba(255,255,255,0.14); color:#fff; border-color:rgba(255,255,255,0.24);">
                ${isLastLesson ? 'Sang Đóng vai →' : 'Mẫu tiếp →'}
              </button>
            </div>
          `
      }
    `;
  } else if (ui.classPhase === 'roleplay') {
    const totalTurns = cls.isOpenTutor ? 'Tự do' : `${Math.min(ui.classRoleTurnIdx + 1, cls.roleplay.turns.length)} / ${cls.roleplay.turns.length}`;
    whiteboardHtml = `
      <div class="whiteboard-head">
        <div>
          <span class="whiteboard-label">🖍 Bảng trắng Sửa lỗi Trực tiếp · Lượt ${totalTurns}</span>
          <h3 style="font-size:16.5px; color:#fff; margin-top:2px;">${cls.isOpenTutor ? (hasAi ? '🧠 Gia sư AI Tiếng Trung Trực tuyến' : '💬 Gia sư Tự do cùng Cô Linh') : '🎭 Thực hành Đóng vai 1–1'}</h3>
        </div>
      </div>

      <p style="font-size:13px; color:rgba(255,255,255,0.88);">🎬 ${esc(cls.roleplay.roleDescription)}</p>

      ${
        currentRoleTurn?.hintVi
          ? `<div class="whiteboard-formula" style="font-size:13.5px; font-weight:600;">💡 Gợi ý hướng trả lời: ${esc(currentRoleTurn.hintVi)}</div>`
          : ''
      }

      ${
        ui.classThinking
          ? `<div class="whiteboard-diff">⏳ <strong>Cô Linh đang lắng nghe & ghi nhận xét lên bảng trắng...</strong></div>`
          : ui.classLastCorrection
            ? `
              ${renderMandarinCorrectionBlock(ui.classLastCorrection, { dark: true, id: 'wb-live-feedback' })}
              ${
                ui.classLastFluency?.cpm
                  ? `<div style="font-size:12px; color:#fde68a;">⏱ Nhịp nói: <strong>${ui.classLastFluency.cpm} chữ/phút</strong> (${esc(ui.classLastFluency.paceLabel)})</div>`
                  : ''
              }
            `
            : `
              <div class="whiteboard-diff">
                <span>🎙 Hãy bật Micro nói tự nhiên bằng tiếng Trung. Ngay sau mỗi câu chị nói, Cô Linh sẽ <strong>tự động soát lỗi chính tả, lượng từ & ngữ pháp</strong> ngay trên ô này!</span>
              </div>
            `
      }

      <div style="display:flex; justify-content:flex-end; margin-top:auto;">
        <button type="button" class="btn btn-coral btn-sm" id="class-finish-report-btn">
          📋 Kết thúc buổi & Xem Nhận xét của Cô →
        </button>
      </div>
    `;
  } else {
    const avgScore = ui.classSessionScores.length
      ? Math.round(ui.classSessionScores.reduce((a, b) => a + b, 0) / ui.classSessionScores.length)
      : 88;
    const avgCpm = ui.classSessionCpms.length
      ? Math.round(ui.classSessionCpms.reduce((a, b) => a + b, 0) / ui.classSessionCpms.length)
      : null;
    const topWeak = zhStorage.getTopWeakWords(6);

    whiteboardHtml = `
      <div class="whiteboard-head">
        <div>
          <span class="whiteboard-label">📋 Phiếu Nhận xét Cuối buổi học 1–1</span>
          <h3 style="font-size:18px; color:#86efac; margin-top:2px;">🎉 Tuyệt vời! Hoàn thành ${esc(cls.title)}</h3>
        </div>
        <span class="chip chip-good">+80 XP</span>
      </div>

      <div class="score-metrics" style="color:var(--ink-primary);">
        <div class="metric-box">
          <span>Điểm phát âm</span>
          <strong>${avgScore}%</strong>
        </div>
        <div class="metric-box">
          <span>Số câu đã nói</span>
          <strong>${Math.max(1, ui.classSessionTurns)} câu</strong>
        </div>
        <div class="metric-box">
          <span>Nhịp nói TB</span>
          <strong>${avgCpm ? `${avgCpm} chữ/phút` : 'Tự nhiên'}</strong>
        </div>
      </div>

      <div class="whiteboard-diff">
        <strong style="color:#ffd5c8;">💬 Lời nhắn của Cô Linh (林老师):</strong>
        <p style="font-size:13.5px; color:rgba(255,255,255,0.92);">
          ${
            avgScore >= 85
              ? 'Buổi hôm nay chị nói tiếng Trung rất tự tin và 4 thanh điệu rõ ràng! Ngày mai mình ôn lại 3 mẫu câu trên bảng trắng và thử bật chế độ Ẩn chữ luyện tai nhé.'
              : 'Chị đã mạnh dạn nói trọn vẹn cả buổi — đó là bước khó nhất rồi! Chỉ cần mỗi ngày luyện 10 phút với Cô, giọng chị sẽ ngày càng mềm và tự nhiên hơn.'
          }
        </p>
        ${
          topWeak.length
            ? `
              <div style="margin-top:4px;">
                <span style="font-size:12px; color:#fde68a; display:block; margin-bottom:6px;">🎯 Bài tập 1 phút: Bấm nghe & đọc lại các chữ cần mài thanh điệu:</span>
                <div class="weak-words-strip">
                  ${topWeak.map((w) => `<button type="button" class="btn btn-secondary btn-sm zh-hanzi" data-speak-word="${esc(w.word)}">🔊 ${esc(w.word)}</button>`).join('')}
                </div>
              </div>
            `
            : ''
        }
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn btn-coral" id="class-back-lobby-btn">🎓 Chọn buổi học tiếp theo →</button>
        <button type="button" class="btn btn-secondary" data-start-class="${esc(cls.id)}">↺ Học lại buổi này</button>
      </div>
    `;
  }

  if (ui.classPhase === 'report') {
    return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;">
        <div class="chat-topbar">
          <div class="coach-identity">
            <button type="button" class="btn btn-secondary btn-sm" id="class-leave-btn">← Rời lớp</button>
            <div>
              <strong style="display:block; font-size:15.5px; color:var(--navy-900);">${esc(cls.title)}</strong>
              <span style="font-size:12.5px; color:var(--ink-muted);">Tổng kết buổi học 1–1 cùng Cô Linh</span>
            </div>
          </div>
        </div>
        <div class="whiteboard-card">
          ${whiteboardHtml}
        </div>
      </section>
    `;
  }

  const linSpeaking = zhSpeechEngine.isSpeaking;
  const hintOpen = Boolean(ui.zhHintOpen.liveclass);
  const kbdOpen = Boolean(ui.zhKbdOpen.liveclass);
  const isLastLesson = ui.classLessonIdx >= cls.lessons.length - 1;

  let inlineFeedbackHtml = '';
  if (ui.classThinking) {
    inlineFeedbackHtml = `<div class="live-inline-feedback thinking">⚡ Cô Linh đang chấm & đáp...</div>`;
  } else if (ui.classLastCorrection || ui.classLastScore) {
    const scorePct = ui.classLastScore?.overall;
    const cpm = ui.classLastFluency?.cpm;
    const firstMistake = ui.classLastCorrection?.mistakes?.[0];
    const upgradeText = ui.classLastCorrection?.nativeUpgrade;
    const nextActionBtn =
      ui.classPhase === 'warmup' || ui.classPhase === 'teach'
        ? `<button type="button" class="btn btn-coral btn-sm" style="padding:4px 10px; font-size:12px;" id="class-next-step-btn">${ui.classPhase === 'warmup' ? 'Tiếp →' : isLastLesson ? 'Đóng vai →' : 'Mẫu tiếp →'}</button>`
        : ui.classSessionTurns >= 2
          ? `<button type="button" class="btn btn-secondary btn-sm" style="padding:4px 9px; font-size:11.5px; background:rgba(255,255,255,0.14); color:#fff; border-color:rgba(255,255,255,0.22);" id="class-finish-report-btn">Tổng kết</button>`
          : '';

    inlineFeedbackHtml = `
      <div class="live-inline-feedback" id="zh-class-live-feedback">
        <div class="live-feedback-top">
          <span style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${scorePct ? `<strong style="color:${scorePct >= 75 ? '#86efac' : '#fde68a'};">🎯 ${scorePct}%</strong>` : ''}
            ${cpm ? `<span style="color:#fde68a; font-size:11.5px;">⏱ ${cpm} chữ/phút</span>` : ''}
            ${ui.classLastCorrection?.whatYouSaid ? `<span class="zh-hanzi" style="opacity:.82; font-size:12px;">"${esc(ui.classLastCorrection.whatYouSaid.slice(0, 22))}${ui.classLastCorrection.whatYouSaid.length > 22 ? '…' : ''}"</span>` : ''}
          </span>
          ${nextActionBtn}
        </div>
        ${
          firstMistake
            ? `
              <div class="live-feedback-upgrade">
                <span><strong style="color:#fca5a5;">Sửa nhanh:</strong> <s class="zh-hanzi" style="opacity:.75;">${esc(firstMistake.wrong)}</s> → <strong class="zh-hanzi" style="color:#86efac;">${esc(firstMistake.right)}</strong></span>
                <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(ui.classLastCorrection.correctedSentence || firstMistake.right)}" title="Nghe câu chuẩn">🔊</button>
              </div>
            `
            : upgradeText && upgradeText !== ui.classLastCorrection?.whatYouSaid
              ? `
                <div class="live-feedback-upgrade">
                  <span><strong style="color:#fde68a;">✨ Chuẩn Bắc Kinh:</strong> <strong class="zh-hanzi">"${esc(upgradeText)}"</strong></span>
                  <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(upgradeText)}" title="Nghe mẫu">🔊</button>
                </div>
              `
              : ''
        }
      </div>
    `;
  } else if (ui.classPhase === 'teach' && currentLesson) {
    inlineFeedbackHtml = `
      <div class="live-inline-feedback">
        <div class="live-feedback-top">
          <strong style="color:#fde68a;">📌 ${esc(currentLesson.formula)}</strong>
          <button type="button" class="btn btn-secondary btn-sm" style="padding:3px 8px; font-size:11.5px; background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.2);" id="class-next-step-btn">Bỏ qua →</button>
        </div>
        <div class="live-feedback-upgrade">
          <span class="zh-hanzi">"${esc(currentLesson.exampleZh)}"</span>
          <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(currentLesson.exampleZh)}" title="Nghe mẫu">🔊</button>
        </div>
      </div>
    `;
  }

  let classHintHtml = '';
  if (ui.classPhase === 'warmup' && cls.warmup?.starters?.[0]) {
    const st0 = cls.warmup.starters[0];
    classHintHtml = `<strong>💡 Gợi ý khởi động:</strong><br/><span class="zh-hanzi" style="font-size:14px; font-weight:700;">"${esc(st0.hanzi || st0)}"</span>${st0.pinyin ? `<br/><span style="color:#fde68a;">${esc(st0.pinyin)}</span>` : ''}`;
  } else if (ui.classPhase === 'teach' && currentLesson) {
    classHintHtml = `<strong>💡 Đọc theo mẫu:</strong><br/><span class="zh-hanzi" style="font-size:14px; font-weight:700;">"${esc(currentLesson.exampleZh)}"</span><br/><span style="color:#fde68a;">${esc(currentLesson.examplePinyin || '')}</span>`;
  } else if (ui.classPhase === 'roleplay' && currentRoleTurn) {
    classHintHtml = `<strong>💡 Gợi ý đáp:</strong> ${esc(currentRoleTurn.hintVi || '')}${currentRoleTurn.sampleZh ? `<br/><span class="zh-hanzi" style="font-weight:700;">"${esc(currentRoleTurn.sampleZh)}"</span>` : ''}`;
  }

  return `
    <section class="live-single-frame-wrap" id="zh-class-single-frame">
      <div class="elsa-speak-card compact has-prompt" data-zh-dock="liveclass">
        <div class="elsa-speak-top">
          <div class="live-frame-header">
            <div class="live-frame-id">
              <button type="button" class="live-back-pill" id="class-leave-btn" aria-label="Rời lớp" title="Rời lớp">←</button>
              <img
                src="${linSpeaking ? './assets/coach-lin-speaking.jpg' : './assets/coach-lin-listening.jpg'}"
                alt="Cô Linh"
                class="live-mini-avatar ${linSpeaking ? 'speaking' : ''}"
              />
              <div class="live-frame-title">
                <strong>${esc(cls.title.replace(/^Buổi \d+:\s*/, ''))}</strong>
                <span>${phases[curPhaseIdx]?.label || 'Lớp 1–1'} · ${hasAi ? '⚡ AI Bật' : handsFree ? '📞 Rảnh tay' : 'Chạm Mic'}</span>
              </div>
            </div>
            <div class="live-mini-controls">
              <button type="button" class="live-ctrl-pill ${handsFree ? 'active' : ''}" id="class-toggle-handsfree-btn" title="Tự bật Mic khi Cô nói xong">📞</button>
              <button type="button" class="live-ctrl-pill ${ui.classBlindMode ? 'active' : ''}" id="class-toggle-blind-btn" title="Ẩn chữ luyện tai">🎧</button>
              <button type="button" class="live-ctrl-pill ${ui.classShowVi ? 'active' : ''}" id="class-toggle-vi-btn" title="Hiện/Ẩn dịch Việt">👀</button>
            </div>
          </div>

          <div class="elsa-progress-bars" aria-hidden="true">
            ${phases.map((_, i) => `<span class="elsa-progress-seg ${i < curPhaseIdx ? 'done' : i === curPhaseIdx ? 'active' : ''}"></span>`).join('')}
          </div>

          <div class="elsa-prompt-row">
            <div class="elsa-prompt-text zh-hanzi ${ui.classBlindMode ? 'blind-text-blur' : ''}" id="class-speech-en-box">${esc(ui.classTeacherSpeech)}</div>
            <div class="elsa-play-group">
              <button type="button" class="elsa-play-btn" data-speak-normal="${esc(ui.classTeacherSpeech)}" aria-label="Nghe lại">${PLAY_SVG}</button>
              <button type="button" class="elsa-slow-btn" data-speak-slow="${esc(ui.classTeacherSpeech)}" aria-label="Nghe chậm">🐢</button>
            </div>
          </div>
          ${!ui.classBlindMode && ui.classTeacherPinyin ? `<div class="zh-pinyin" style="color:#fde68a; font-size:13px; margin-top:2px;">${esc(ui.classTeacherPinyin)}</div>` : ''}
          ${!ui.classBlindMode && ui.classShowVi && ui.classTeacherVi ? `<div class="elsa-prompt-vi">${esc(ui.classTeacherVi)}</div>` : ''}
        </div>

        <div class="elsa-stage-middle">
          <canvas id="class-waveform" class="waveform-canvas ${ui.classListening ? '' : 'hidden'}"></canvas>
          <div class="elsa-live-transcript ${ui.classListening && ui.classInterim ? '' : 'hidden'}" id="zh-class-live-tr">${ui.classListening && ui.classInterim ? `"${esc(ui.classInterim)}"` : ''}</div>
          ${inlineFeedbackHtml}
          ${hintOpen && classHintHtml ? `<div class="elsa-hint-box">${classHintHtml}</div>` : ''}
        </div>

        <div class="elsa-dock">
          <p class="elsa-dock-label ${ui.classListening ? 'listening' : ''}" id="class-mic-status">
            ${ui.classListening ? 'Đang nghe... Chạm để gửi' : 'Chạm Micro nói tiếng Trung'}
          </p>
          <div class="elsa-dock-row">
            <button type="button" class="elsa-side-btn ${hintOpen ? 'active' : ''}" data-zh-toggle-hint="liveclass" aria-label="Gợi ý">${BULB_SVG}</button>
            <button
              type="button"
              class="mic-btn-main ${ui.classListening ? 'listening' : ''}"
              id="class-mic-btn"
              aria-label="${ui.classListening ? 'Dừng nói' : 'Bấm Micro nói tiếng Trung'}"
            >
              ${ui.classListening ? STOP_SVG : MIC_SVG}
            </button>
            <button type="button" class="elsa-side-btn ${kbdOpen ? 'active' : ''}" data-zh-toggle-kbd="liveclass" aria-label="Gõ chữ">${KEYBOARD_SVG}</button>
          </div>
        </div>

        <div class="elsa-kbd-drawer ${kbdOpen ? '' : 'hidden'}" id="zh-kbd-liveclass">
          <input
            type="text"
            id="class-text-input"
            class="text-input zh-hanzi"
            placeholder="Hoặc gõ chữ Hán / Pinyin..."
            value="${esc(ui.classInterim)}"
          />
          <button type="button" class="elsa-kbd-send" id="class-text-submit">Gửi →</button>
        </div>
      </div>

      <details class="frame-details-drawer" id="zh-class-details-drawer">
        <summary>
          <span>📋 Chi tiết bảng trắng & Lịch sử (${ui.classHistory.length} câu)${hasAi ? ' · AI Bật' : ''}</span>
          <span style="font-size:11.5px; color:var(--ink-muted);">Mở ▾</span>
        </summary>
        <div class="frame-details-body">
          <div class="whiteboard-card" style="padding:14px;">
            ${whiteboardHtml}
          </div>
        </div>
      </details>
    </section>
  `;
}

async function handleLiveClassUserTurn(text, alternatives = null, recordingUrl = null, durationMs = 0) {
  const cls = getActiveLiveClasses().find((c) => c.id === ui.activeClassId);
  if (!cls || !String(text || '').trim()) return;

  const clean = String(text).trim();
  ui.classInterim = '';
  ui.classSessionTurns += 1;

  const fluency = computeMandarinFluency(clean, durationMs);
  ui.classLastFluency = fluency;
  if (fluency.cpm) ui.classSessionCpms.push(fluency.cpm);

  if (ui.classPhase === 'warmup') {
    zhStorage.addProgress({ xp: 15, minutes: 0.5, spokenTurns: 1 });
    ui.classLastCorrection = offlineMandarinCorrection(clean);
    ui.classTeacherSpeech = '说得太棒了！那我们现在来看白板上的三个实用句型吧。';
    ui.classTeacherPinyin = 'Shuō de tài bàng le! Nà wǒmen xiànzài lái kàn báibǎn shàng de sān gè shíyòng jùxíng ba.';
    ui.classTeacherVi = 'Chị nói hay quá! Bây giờ mình cùng xem 3 mẫu câu siêu thực tế trên bảng trắng nhé.';
    renderMain();
    if (zhStorage.getState().profile.handsFreeMode !== false) {
      zhSpeechEngine.speak(ui.classTeacherSpeech);
    }
    return;
  }

  if (ui.classPhase === 'teach') {
    const lesson = cls.lessons[ui.classLessonIdx] || cls.lessons[0];
    const alts = alternatives || [{ transcript: clean, confidence: 0.9 }];
    const scored = scoreMandarinSpeech(lesson.practiceTarget, alts, lesson.practicePinyin);
    ui.classLastScore = scored;
    ui.classLastRecordingUrl = recordingUrl;
    ui.classSessionScores.push(scored.overall);
    if (scored.weakWords.length) zhStorage.recordWeakWords(scored.weakWords);
    zhStorage.addProgress({ xp: 20, minutes: 1, score: scored.overall, spokenTurns: 1 });

    if (scored.overall >= 80) {
      playPassFanfare();
      ui.classTeacherSpeech = '太棒了！声调很标准，发音非常清楚！';
      ui.classTeacherPinyin = 'Tài bàng le! Shēngdiào hěn biāozhǔn, fāyīn fēicháng qīngchu!';
      ui.classTeacherVi = 'Xuất sắc! Thanh điệu rất chuẩn, phát âm cực kỳ rõ ràng!';
    } else {
      ui.classTeacherSpeech = '很不错！再注意一下声调，我们慢慢读一遍会更自然哦。';
      ui.classTeacherPinyin = 'Hěn búcuò! Zài zhùyì yíxià shēngdiào, wǒmen mànmàn dú yíbiàn huì gèng zìrán o.';
      ui.classTeacherVi = 'Khá tốt rồi! Chú ý thêm thanh điệu chút nữa là sẽ siêu tự nhiên nhé.';
    }
    renderMain();
    if (zhStorage.getState().profile.handsFreeMode !== false) {
      zhSpeechEngine.speak(ui.classTeacherSpeech);
    }
    return;
  }

  if (ui.classPhase === 'roleplay') {
    zhStorage.addProgress({ xp: 22, minutes: 1, spokenTurns: 1 });
    ui.classHistory.push({ role: 'user', text: clean });
    const apiKey = zhStorage.getState().profile.geminiApiKey;
    const currentTurn = cls.roleplay.turns[ui.classRoleTurnIdx];

    if (apiKey) {
      ui.classThinking = true;
      renderMain();
      try {
        const aiRes = await askGeminiMandarinTeacher({
          apiKey,
          classContext: `${cls.title} — ${cls.roleplay.roleDescription}`,
          history: ui.classHistory,
          userText: clean,
        });
        ui.classThinking = false;
        if (aiRes) {
          ui.classTeacherSpeech = aiRes.replyZh;
          ui.classTeacherPinyin = aiRes.replyPinyin;
          ui.classTeacherVi = aiRes.replyVi;
          ui.classLastCorrection = aiRes.correction;
          ui.classHistory.push({ role: 'coach', text: aiRes.replyZh });
          ui.classSessionScores.push(90);
          renderMain();
          if (zhStorage.getState().profile.handsFreeMode !== false) {
            zhSpeechEngine.speak(ui.classTeacherSpeech);
          }
          return;
        }
      } catch {
        ui.classThinking = false;
        showToast('Không kết nối được Gemini AI', 'Cô Linh chuyển sang chế độ sửa câu thông minh ngoại tuyến.');
      }
    }

    ui.classLastCorrection = offlineMandarinCorrection(clean, currentTurn?.fallbackUpgrade || null);
    ui.classSessionScores.push(86);

    if (ui.classRoleTurnIdx + 1 < cls.roleplay.turns.length) {
      ui.classRoleTurnIdx += 1;
      const nextTurn = cls.roleplay.turns[ui.classRoleTurnIdx];
      ui.classTeacherSpeech = nextTurn.coachZh;
      ui.classTeacherPinyin = nextTurn.coachPinyin;
      ui.classTeacherVi = nextTurn.coachVi;
    } else {
      ui.classTeacherSpeech = '说得太自然啦！你已经完全掌握了今天的情景对话，我们可以看看今天的课堂评价啦！';
      ui.classTeacherPinyin = 'Shuō de tài zìrán la! Nǐ yǐjīng wánquán zhǎngwò le jīntiān de qíngjǐng duìhuà, wǒmen kěyǐ kànkan jīntiān de kètáng píngjià la!';
      ui.classTeacherVi = 'Nói tự nhiên quá đi mất! Chị đã nắm trọn tình huống hôm nay rồi, mình cùng xem Phiếu nhận xét cuối buổi nhé!';
    }

    renderMain();
    if (zhStorage.getState().profile.handsFreeMode !== false) {
      zhSpeechEngine.speak(ui.classTeacherSpeech);
    }
  }
}

function advanceLiveClassStep() {
  const cls = getActiveLiveClasses().find((c) => c.id === ui.activeClassId);
  if (!cls) return;
  zhSpeechEngine.stopSpeaking();

  if (ui.classPhase === 'warmup') {
    ui.classPhase = 'teach';
    ui.classLessonIdx = 0;
    ui.classLastScore = null;
    ui.classLastCorrection = null;
    const l = cls.lessons[0];
    ui.classTeacherSpeech = `我们来看第一个句型：${l.practiceTarget}`;
    ui.classTeacherPinyin = `Wǒmen lái kàn dì yī gè jùxíng: ${l.practicePinyin}`;
    ui.classTeacherVi = `Mình cùng học mẫu câu đầu tiên: ${l.meaningVi}`;
  } else if (ui.classPhase === 'teach') {
    if (ui.classLessonIdx + 1 < cls.lessons.length) {
      ui.classLessonIdx += 1;
      ui.classLastScore = null;
      const l = cls.lessons[ui.classLessonIdx];
      ui.classTeacherSpeech = `太好了！接下来看下一个句型：${l.practiceTarget}`;
      ui.classTeacherPinyin = `Tài hǎo le! Jiēxiàlái kàn xià yí gè jùxíng: ${l.practicePinyin}`;
      ui.classTeacherVi = `Tốt lắm! Tiếp theo là mẫu câu: ${l.meaningVi}`;
    } else {
      ui.classPhase = 'roleplay';
      ui.classRoleTurnIdx = 0;
      ui.classLastCorrection = null;
      const t0 = cls.roleplay.turns[0];
      ui.classTeacherSpeech = t0.coachZh;
      ui.classTeacherPinyin = t0.coachPinyin;
      ui.classTeacherVi = t0.coachVi;
    }
  } else if (ui.classPhase === 'roleplay') {
    ui.classPhase = 'report';
    const avg = ui.classSessionScores.length
      ? Math.round(ui.classSessionScores.reduce((a, b) => a + b, 0) / ui.classSessionScores.length)
      : 88;
    zhStorage.markClassComplete(cls.id, avg);
    playPassFanfare();
    ui.classTeacherSpeech = '恭喜你顺利完成今天的中文课！你真的进步很快，明天见哦！';
    ui.classTeacherPinyin = 'Gōngxǐ nǐ shùnlì wánchéng jīntiān de Zhōngwén kè! Nǐ zhēnde jìnbù hěn kuài, míngtiān jiàn o!';
    ui.classTeacherVi = 'Chúc mừng chị hoàn thành buổi học tiếng Trung hôm nay! Chị tiến bộ nhanh thật đấy, hẹn mai gặp nhé!';
  }

  renderMain();
  setTimeout(() => zhSpeechEngine.speak(ui.classTeacherSpeech), 200);
}

// ==================== LUYỆN NGHE → TRẢ LỜI (BỎ CHỮ) ====================
function getActiveListeningList() {
  const all = getActiveListeningDrills();
  if (ui.listenPack === 'all') return all;
  return all.filter((d) => d.pack === ui.listenPack);
}

function goListeningDrill(delta) {
  const list = getActiveListeningList();
  ui.listenIdx = (ui.listenIdx + delta + list.length) % list.length;
  ui.listenRevealLevel = 0;
  ui.listenPickedIntent = null;
  ui.listenReplyResult = null;
  ui.listenCorrection = null;
  ui.listenRecordingUrl = null;
  ui.listenFluency = null;
  ui.listenInterim = '';
  renderMain();
  const next = list[ui.listenIdx % list.length];
  if (next) setTimeout(() => zhSpeechEngine.speak(next.audioText, { rate: 1.0 }), 200);
}

function evaluateListeningReply(text, alternatives = null, recordingUrl = null, durationMs = 0) {
  const clean = String(text || '').trim();
  if (!clean) return;
  const list = getActiveListeningList();
  const drill = list[ui.listenIdx % list.length];
  if (!drill) return;

  const fluency = computeMandarinFluency(clean, durationMs);
  ui.listenFluency = fluency;
  ui.listenRecordingUrl = recordingUrl;
  ui.listenInterim = '';
  ui.listenRevealLevel = 2;
  ui.listenCorrection = analyzeAndCorrectMandarin(clean, {
    hanzi: drill.modelReplies[0].hanzi,
    pinyin: drill.modelReplies[0].pinyin,
  });

  const alts = alternatives || [{ transcript: clean, confidence: 0.92 }];
  let best = scoreMandarinSpeech(drill.modelReplies[0].hanzi, alts, drill.modelReplies[0].pinyin);
  for (let i = 1; i < drill.modelReplies.length; i++) {
    const s = scoreMandarinSpeech(drill.modelReplies[i].hanzi, alts, drill.modelReplies[i].pinyin);
    if (s.overall > best.overall) best = s;
  }

  // Thưởng điểm phản xạ nếu chị bật đáp câu đầy đủ ý (kể cả khác từ với câu mẫu)
  if (fluency.charCount >= 4 && best.overall < 78) {
    best = { ...best, overall: Math.min(92, Math.max(78, best.overall + 30)) };
  }

  ui.listenReplyResult = best;
  zhStorage.addProgress({ xp: 25, minutes: 1, score: best.overall, spokenTurns: 1 });
  playPassFanfare();
  renderMain();
}

function renderBlindListeningView() {
  const allDrills = getActiveListeningDrills();
  const list = getActiveListeningList();
  const drill = list[ui.listenIdx % list.length] || allDrills[0];
  const curNum = (ui.listenIdx % list.length) + 1;
  const revealedFull = ui.listenRevealLevel >= 2 || Boolean(ui.listenReplyResult);
  const tag = getHskTag();

  return `
    <div class="drill-tabs">
      <button type="button" class="drill-pill ${ui.listenPack === 'life' ? 'active' : ''}" data-listen-pack="life">🎯 ${tag} · Đời sống (5)</button>
      <button type="button" class="drill-pill ${ui.listenPack === 'work' ? 'active' : ''}" data-listen-pack="work">💼 ${tag} · ${isHsk3() ? 'Học & Việc' : 'Công việc'} (5)</button>
      <button type="button" class="drill-pill ${ui.listenPack === 'trap' ? 'active' : ''}" data-listen-pack="trap">📝 Bẫy đề Nghe ${tag} (5)</button>
      <button type="button" class="drill-pill ${ui.listenPack === 'all' ? 'active' : ''}" data-listen-pack="all">Tất cả (${allDrills.length})</button>
    </div>

    <section class="card" style="display:flex; flex-direction:column; gap:18px;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="chip chip-coral">${esc(drill.packLabel)}</span>
          <span class="chip chip-navy">Bài luyện tai ${curNum} / ${list.length}</span>
          <span class="chip chip-muted">${esc(drill.speedLabel)}</span>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="listen-prev-btn">← Trước</button>
          <button type="button" class="btn btn-primary btn-sm" id="listen-next-btn">Bài tiếp →</button>
        </div>
      </div>

      <div class="classroom-grid">
        <div class="classroom-left">
          ${renderCoachStage({
            listeningUser: ui.listenListening,
            badgeText: revealedFull
              ? '✓ Đã mở chữ Hán, Pinyin & Giải mã biến điệu'
              : '🎧 Đang ẨN CHỮ — Chỉ nghe tiếng Trung bằng tai!',
          })}

          <div class="blind-audio-shield">
            <span class="whiteboard-label" style="color:#ffd5c8;">Bước 1 · Nghe không nhìn chữ Hán / Pinyin</span>

            ${
              revealedFull
                ? `
                  <div class="blind-mask-box" style="background:rgba(255,255,255,0.96); color:var(--ink-primary); border-style:solid;" id="listen-full-transcript">
                    <strong class="zh-hanzi" style="font-size:18px; display:block; color:var(--navy-900);">"${esc(drill.audioText)}"</strong>
                    <div class="zh-pinyin" style="margin-top:3px;">${esc(drill.audioPinyin)}</div>
                    <span style="font-size:13.5px; color:var(--ink-secondary); display:block; margin-top:4px;">${esc(drill.viTranscript)}</span>
                  </div>
                `
                : ui.listenRevealLevel === 1
                  ? `
                    <div class="blind-mask-box" id="listen-keywords-box">
                      <span style="font-size:12.5px; opacity:0.88;">🔑 Chỉ cần bắt 3 từ khóa này là hiểu ý & đáp lại được ngay:</span>
                      <div class="blind-keywords-row">
                        ${drill.keywords.map((k) => `<span class="blind-keyword-pill zh-hanzi">${esc(k)}</span>`).join('')}
                      </div>
                    </div>
                  `
                  : `
                    <div class="blind-mask-box" id="listen-blind-mask">
                      🔒 <strong>Chữ Hán & Pinyin đang bị khóa ẩn!</strong><br />
                      Bấm <em>Nghe tốc độ bản xứ</em> và tập bắt ý chính bằng tai trước khi mở chữ.
                    </div>
                  `
            }

            <div class="audio-controls-row">
              <button type="button" class="btn btn-coral btn-sm" id="listen-play-native-btn" data-speak-normal="${esc(drill.audioText)}">
                🔊 Nghe tốc độ bản xứ (1.0x)
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(drill.audioText)}">
                🐢 Nghe chậm tách thanh điệu (0.72x)
              </button>
              ${
                !revealedFull && ui.listenRevealLevel < 1
                  ? `<button type="button" class="btn btn-secondary btn-sm" id="listen-show-keywords-btn">🔑 Gợi ý 3 từ khóa</button>`
                  : ''
              }
              ${
                !revealedFull
                  ? `<button type="button" class="btn btn-ghost btn-sm" style="color:rgba(255,255,255,0.88);" id="listen-reveal-full-btn">👀 Mở chữ Hán & Pinyin</button>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:14px;">
          <div class="card-subtle" style="display:flex; flex-direction:column; gap:10px;">
            <span class="eyebrow" style="margin:0;">Bước 2 · Kiểm tra nhanh tai chị vừa bắt đúng ý chưa?</span>
            <strong style="font-size:15px; color:var(--navy-900);">${esc(drill.intentQuestion)}</strong>
            <div class="intent-options-list">
              ${drill.intentOptions
                .map((opt, idx) => {
                  const picked = ui.listenPickedIntent === idx;
                  let cls = 'intent-option-btn';
                  if (ui.listenPickedIntent !== null) {
                    if (opt.correct) cls += ' correct';
                    else if (picked) cls += ' wrong';
                  }
                  return `
                    <button type="button" class="${cls}" data-pick-listen-intent="${idx}">
                      <span>${esc(opt.label)}</span>
                      ${ui.listenPickedIntent !== null && opt.correct ? '<span>✓ Đúng ý!</span>' : picked && !opt.correct ? '<span>✗ Nghe lại</span>' : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="card-subtle" style="display:flex; flex-direction:column; gap:12px;">
            <span class="eyebrow" style="margin:0;">Bước 3 · Bật Micro đáp lại bằng tiếng Trung!</span>
            <div class="mic-stage" style="padding:4px 0;">
              <button
                type="button"
                class="mic-btn-main ${ui.listenListening ? 'listening' : ''}"
                id="listen-mic-btn"
                aria-label="${ui.listenListening ? 'Dừng nói' : 'Bật Micro trả lời bằng tiếng Trung'}"
              >
                ${ui.listenListening ? STOP_SVG : MIC_SVG}
              </button>
              <canvas id="listen-waveform" class="waveform-canvas ${ui.listenListening ? '' : 'hidden'}"></canvas>
              <p class="mic-hint" id="listen-mic-status">
                ${
                  ui.listenListening
                    ? ui.listenInterim
                      ? `Đang nghe câu trả lời: "${esc(ui.listenInterim)}"`
                      : 'Đang lắng nghe... Chị cứ đáp tự nhiên bằng tiếng Trung nhé!'
                    : 'Chỉ cần bắt được đại ý là bật Micro đáp lại ngay — sau đó app sẽ giải mã biến điệu & nói lướt!'
                }
              </p>
            </div>

            <div class="custom-practice-row">
              <input
                type="text"
                id="listen-text-input"
                class="text-input zh-hanzi"
                placeholder="Hoặc gõ câu trả lời tiếng Trung..."
                value="${esc(ui.listenInterim)}"
              />
              <button type="button" class="btn btn-coral btn-sm" id="listen-text-submit">Trả lời →</button>
            </div>
          </div>
        </div>
      </div>

      ${
        revealedFull
          ? `
            <div class="coach-tip-box" id="listen-linking-decoder">
              <strong>🔗 Giải mã Biến điệu & Nói lướt kiểu Trung Quốc:</strong><br />
              ${esc(drill.toneDecode)}
            </div>
          `
          : ''
      }

      ${
        ui.listenReplyResult
          ? `
            <div class="score-panel" id="listen-reply-feedback">
              <div class="score-header">
                <div class="score-ring ${ui.listenReplyResult.overall >= 80 ? 'good' : ui.listenReplyResult.overall >= 60 ? 'fair' : 'poor'}">${ui.listenReplyResult.overall}%</div>
                <div style="flex:1; min-width:200px;">
                  <strong style="font-size:16px; color:var(--navy-900); display:block;">🎉 Tuyệt vời! Chị đã nghe & bật đáp lại bằng tiếng Trung!</strong>
                  <span style="font-size:13px; color:var(--ink-secondary);">
                    Chị trả lời: "<strong class="zh-hanzi">${esc(ui.listenReplyResult.bestTranscript)}</strong>"
                    ${ui.listenFluency?.cpm ? ` · ⏱ <strong>${ui.listenFluency.cpm} chữ/phút</strong>` : ''}
                  </span>
                </div>
                ${
                  ui.listenRecordingUrl
                    ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(ui.listenRecordingUrl)}">▶ Nghe giọng chị</button>`
                    : ''
                }
              </div>

              ${renderMandarinCorrectionBlock(ui.listenCorrection, { dark: false, id: 'listen-correction-box' })}

              <div class="reflex-models-grid">
                ${drill.modelReplies
                  .map(
                    (rep, i) => `
                  <div class="reflex-model-card ${i === 0 ? 'native' : ''}">
                    <span class="chip ${i === 0 ? 'chip-good' : 'chip-navy'}" style="align-self:flex-start;">
                      ${i === 0 ? '★ Cách đáp chuẩn bản xứ #1' : 'Cách đáp tự nhiên #2'}
                    </span>
                    <p class="zh-hanzi" style="font-size:16px; font-weight:700; color:var(--ink-primary);">"${esc(rep.hanzi)}"</p>
                    <span class="zh-pinyin">${esc(rep.pinyin)}</span>
                    <button type="button" class="btn btn-secondary btn-sm" style="align-self:flex-start;" data-speak-normal="${esc(rep.hanzi)}">🔊 Nghe mẫu</button>
                  </div>
                `
                  )
                  .join('')}
              </div>

              <div style="display:flex; justify-content:flex-end;">
                <button type="button" class="btn btn-coral" id="listen-next-after-reply-btn">🎧 Sang bài luyện tai tiếp theo →</button>
              </div>
            </div>
          `
          : ''
      }
    </section>
  `;
}

// ==================== GỌI & NHẬP VAI 1–1 ====================
function startScenario(scenarioId, { excludeOpenerIds = [] } = {}) {
  const sc = getActiveScenarios().find((s) => s.id === scenarioId);
  if (!sc) return;
  zhSpeechEngine.stopSpeaking();
  ui.activeScenarioId = sc.id;
  ui.chatTurnIdx = 0;
  ui.chatInterim = '';
  ui.chatHintOpen = false;
  ui.chatHintTab = 0;
  ui.chatKbdOpen = false;

  let firstMsg = {
    role: 'coach',
    hanzi: sc.opener.hanzi,
    pinyin: sc.opener.pinyin,
    vi: sc.opener.vi,
    hints: sc.hints || sc.turns?.[0]?.hints || [],
  };
  if (sc.isFreeTalk) {
    const picked = pickDailyFreshOpener('zh', { excludeIds: excludeOpenerIds });
    ui.chatActiveOpenerId = picked.opener.id;
    ui.chatActiveTopicTag = picked.opener.topicTag || 'Chủ đề hôm nay';
    firstMsg = {
      role: 'coach',
      hanzi: picked.opener.hanzi,
      pinyin: picked.opener.pinyin,
      vi: picked.opener.vi,
      hints: picked.opener.hints || sc.hints || [],
    };
    if (picked.cycled) {
      showToast('🏆 Hoàn thành trọn bộ 18 chủ đề!', 'Hệ thống mở vòng nâng cao mới để Vi luyện phản xạ sâu hơn.');
    }
  } else {
    ui.chatActiveOpenerId = null;
    ui.chatActiveTopicTag = sc.level || '';
  }

  ui.chatMessages = [firstMsg];
  renderMain();
  window.scrollTo(0, 0);
  setTimeout(() => {
    const box = document.getElementById('chat-messages');
    if (box) box.scrollTop = box.scrollHeight;
    zhSpeechEngine.speak(firstMsg.hanzi);
  }, 220);
}

function generateFreeTalkReplyZh(userText) {
  const res = generateNaturalMandarinReply({
    userText,
    history: ui.chatMessages,
    passedPromptTexts: getPassedChatPromptTexts('zh'),
  });
  return {
    hanzi: res.hanzi,
    pinyin: res.pinyin,
    vi: res.vi,
    hints: res.hints || [],
  };
}

function handleUserChatSubmit(text) {
  const clean = String(text || '').trim();
  if (!clean) return;
  const sc = getActiveScenarios().find((s) => s.id === ui.activeScenarioId);
  if (!sc) return;

  const lastCoach = [...ui.chatMessages].reverse().find((m) => m.role === 'coach');
  if (lastCoach?.hanzi) {
    markChatPromptPassed('zh', {
      openerId: sc.isFreeTalk && ui.chatTurnIdx === 0 ? ui.chatActiveOpenerId : null,
      coachText: lastCoach.hanzi,
    });
  }

  ui.chatInterim = '';
  ui.chatHintOpen = false;
  ui.chatHintTab = 0;
  const upgrade = offlineMandarinCorrection(clean);
  ui.chatMessages.push({
    role: 'user',
    hanzi: clean,
    passedAutoNext: true,
    upgrade,
  });

  zhStorage.addProgress({ xp: 18, minutes: 0.8, spokenTurns: 1 });
  zhStorage.completeDailyMission('roleplay', 4, 30);
  markScenarioPassed('zh', sc.id);

  let reply = null;
  if (sc.isFreeTalk) {
    ui.chatTurnIdx += 1;
    reply = generateFreeTalkReplyZh(clean);
  } else if (ui.chatTurnIdx < sc.turns.length) {
    const t = sc.turns[ui.chatTurnIdx];
    ui.chatTurnIdx += 1;
    reply = { hanzi: t.coachHanzi, pinyin: t.coachPinyin, vi: t.coachVi, hints: t.hints || [] };
  } else {
    zhStorage.markScenarioComplete(sc.id);
    playPassFanfare();
    reply = {
      hanzi: '太棒了！你顺利完成了整个情景对话，表达非常自然流畅！',
      pinyin: 'Tài bàng le! Nǐ shùnlì wánchéng le zhěnggè qíngjǐng duìhuà, biǎodá fēicháng zìrán liúchàng!',
      vi: 'Xuất sắc! Chị đã hoàn thành trọn vẹn tình huống hội thoại với cách diễn đạt rất tự nhiên trôi chảy!',
      hints: [],
    };
  }

  ui.chatMessages.push({ role: 'coach', ...reply });
  renderMain();
  setTimeout(() => {
    const box = document.getElementById('chat-messages');
    if (box) box.scrollTop = box.scrollHeight;
    if (zhStorage.getState().profile.handsFreeMode !== false) {
      zhSpeechEngine.speak(reply.hanzi);
    }
  }, 150);
}

function renderActiveScenarioChat() {
  const sc = getActiveScenarios().find((s) => s.id === ui.activeScenarioId);
  if (!sc) return '';

  const lastCoachMsg = [...ui.chatMessages].reverse().find((m) => m.role === 'coach');
  const curHints =
    Array.isArray(lastCoachMsg?.hints) && lastCoachMsg.hints.length
      ? lastCoachMsg.hints
      : sc.isFreeTalk
        ? sc.hints || []
        : sc.turns[Math.max(0, ui.chatTurnIdx - 1)]?.hints || sc.turns[0]?.hints || sc.hints || [];
  const activeHintIdx = Math.min(Math.max(0, ui.chatHintTab || 0), Math.max(0, curHints.length - 1));
  const activeHint = curHints[activeHintIdx] || null;
  const evo = getChatEvolutionSummary('zh');
  const headerSub = sc.isFreeTalk
    ? `${ui.chatActiveTopicTag || 'Chủ đề hôm nay'} · Đạt ${evo.passedCount}/${evo.totalCount}`
    : `Cô Linh (林老师) · Trò chuyện 1–1`;

  return `
    <section class="card chat-workspace chat-studio-v2">
      <div class="chat-studio-header">
        <div class="chat-studio-head-top">
          <button type="button" class="chat-studio-back" id="chat-back-btn">← Đổi</button>
          <img src="${ui.chatListening ? './assets/coach-lin-listening.jpg' : './assets/coach-lin-speaking.jpg'}" alt="Cô Linh" class="chat-studio-avatar ${ui.chatListening ? 'listening' : ''}" />
          <div class="chat-studio-title-wrap">
            <strong class="chat-studio-title">${sc.icon} ${esc(sc.title)}</strong>
            <span class="chat-studio-sub">${esc(headerSub)}</span>
          </div>
        </div>
        <div class="chat-studio-tools">
          <button type="button" class="chat-tool-chip active" id="chat-next-topic-btn" title="Đổi sang chủ đề mới chưa học">
            🔀 ${sc.isFreeTalk ? 'Chủ đề mới' : 'Bài mới'}
          </button>
          <button
            type="button"
            class="chat-tool-chip ${zhSpeechEngine.getMicStopMode() === 'manual' ? 'active' : ''}"
            data-toggle-mic-mode="1"
            title="Chuyển chế độ dừng Mic: Tự dừng (không bao giờ tự tắt) hoặc Nghỉ 3 giây tự gửi"
          >
            ${zhSpeechEngine.getMicStopMode() === 'manual' ? '✋ Mic: Tự dừng' : '⏱ Mic: 3s'}
          </button>
          <button type="button" class="chat-tool-chip ${ui.chatShowVi ? 'active' : ''}" id="chat-toggle-vi-btn">
            ${ui.chatShowVi ? '🇻🇳 Dịch: BẬT' : '🇻🇳 Dịch: TẮT'}
          </button>
          <button type="button" class="chat-tool-chip ${ui.chatBlindMode ? 'blind-on' : ''}" id="chat-toggle-blind-btn">
            ${ui.chatBlindMode ? '🎧 Ẩn chữ: BẬT' : '🎧 Ẩn chữ'}
          </button>
        </div>
      </div>

      <div class="chat-messages" id="chat-messages">
        ${ui.chatMessages
          .map((m) => {
            if (m.role === 'coach') {
              return `
                <div class="chat-bubble coach">
                  <div class="chat-text-en zh-hanzi ${ui.chatBlindMode ? 'blind-text-blur' : ''}" ${ui.chatBlindMode ? 'data-peek-blind="true" title="Bấm để xem nhanh chữ Hán"' : ''}>
                    ${esc(m.hanzi)}
                  </div>
                  ${!ui.chatBlindMode && m.pinyin ? `<div class="zh-pinyin">${esc(m.pinyin)}</div>` : ''}
                  ${!ui.chatBlindMode && ui.chatShowVi && m.vi ? `<div class="chat-text-vi">🇻🇳 ${esc(m.vi)}</div>` : ''}
                  <div class="chat-bubble-actions">
                    <button type="button" class="chat-bubble-mini-btn" data-speak-normal="${esc(m.hanzi)}">🔊 Nghe lại</button>
                    <button type="button" class="chat-bubble-mini-btn" data-speak-slow="${esc(m.hanzi)}">🐢 Chậm</button>
                    ${m.vi ? `<button type="button" class="chat-bubble-mini-btn ${ui.chatShowVi ? 'active' : ''}" data-toggle-chat-vi="1">${ui.chatShowVi ? '🙈 Ẩn dịch' : '🇻🇳 Dịch'}</button>` : ''}
                  </div>
                </div>
              `;
            }
            return `
              <div class="chat-bubble user">
                <div class="chat-text-en zh-hanzi">${esc(m.hanzi)}</div>
                ${m.passedAutoNext ? `<div style="font-size:11.5px; opacity:0.88;">✅ Đạt · Đã tự động qua câu mới</div>` : ''}
              </div>
              ${
                m.upgrade
                  ? `<div style="align-self:flex-end; max-width:90%; width:100%;">${renderMandarinCorrectionBlock(m.upgrade, { dark: false })}</div>`
                  : ''
              }
            `;
          })
          .join('')}
      </div>

      <div class="chat-studio-dock">
        ${
          ui.chatListening || ui.chatInterim
            ? `
              <div class="chat-live-transcript" id="chat-live-transcript">
                <strong>${ui.chatListening ? '🔴 Đang nói:' : '🎙 Vừa nói:'}</strong>
                <span id="chat-live-transcript-text" class="zh-hanzi">${esc(
                  ui.chatInterim ||
                    (zhSpeechEngine.getMicStopMode() === 'manual'
                      ? 'Đang thu (KHÔNG tự tắt · nói xong chạm nút đỏ để gửi)...'
                      : 'Cô Linh đang lắng nghe Vi nói (nghỉ ~3s tự gửi · chạm nút đỏ gửi ngay)...')
                )}</span>
              </div>
            `
            : ''
        }

        ${
          ui.chatHintOpen && activeHint
            ? `
              <div class="chat-hint-tray" id="chat-hint-tray">
                <div class="chat-hint-tabs-row">
                  <div class="chat-hint-tabs">
                    ${curHints
                      .map(
                        (_, idx) => `
                      <button type="button" class="chat-hint-tab ${idx === activeHintIdx ? 'active' : ''}" data-chat-hint-tab="${idx}">
                        Gợi ý ${idx + 1}
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                  <button type="button" class="chat-hint-close" id="chat-close-hint-btn" aria-label="Đóng gợi ý">✕</button>
                </div>
                <div class="chat-hint-card-row">
                  <div class="chat-hint-copy">
                    <div class="zh-hanzi">${esc(activeHint.hanzi)}</div>
                    ${activeHint.pinyin ? `<div class="chat-hint-sub">${esc(activeHint.pinyin)}${activeHint.vi ? ` · ${esc(activeHint.vi)}` : ''}</div>` : ''}
                  </div>
                  <div class="chat-hint-acts">
                    <button type="button" class="f432-mini-btn" data-speak-normal="${esc(activeHint.hanzi)}" title="Nghe mẫu">🔊</button>
                    <button type="button" class="chat-hint-use-btn" data-use-hint="${esc(activeHint.hanzi)}">Dùng</button>
                  </div>
                </div>
              </div>
            `
            : ''
        }

        ${
          ui.chatKbdOpen
            ? `
              <div class="chat-kbd-row">
                <input type="text" id="chat-text-input" class="text-input zh-hanzi" placeholder="Gõ câu tiếng Trung gửi Cô Linh..." value="${esc(ui.chatInterim)}" />
                <button type="button" class="btn btn-coral btn-sm" id="chat-send-btn">Gửi →</button>
              </div>
            `
            : ''
        }

        <div class="chat-dock-bar">
          <button
            type="button"
            class="chat-dock-side-btn ${ui.chatHintOpen ? 'active' : ''}"
            id="chat-toggle-hint-btn"
            ${curHints.length ? '' : 'disabled'}
          >💡 Ý tưởng</button>

          <button
            type="button"
            class="chat-mic-pill-btn ${ui.chatListening ? 'listening' : ''}"
            id="chat-mic-btn"
            aria-label="${ui.chatListening ? 'Dừng và gửi' : 'Bật Micro nói tiếng Trung'}"
          >
            ${ui.chatListening ? STOP_SVG : MIC_SVG}
            <span>${ui.chatListening ? 'Đang nghe · Chạm gửi' : 'Bấm nói trả lời'}</span>
          </button>

          <button
            type="button"
            class="chat-dock-side-btn ${ui.chatKbdOpen ? 'active' : ''}"
            id="chat-toggle-kbd-btn"
            title="Gõ bàn phím"
          >⌨️</button>
        </div>
      </div>
    </section>
  `;
}

// ==================== PHẢN XẠ 5 GIÂY ====================
function getActiveReflexList() {
  const all = getActiveReflexPrompts();
  if (ui.reflexPack === 'all') return all;
  const filtered = all.filter((p) => {
    if (ui.reflexPack === 'life') return p.pack === 'life' || p.pack === 'culture';
    if (ui.reflexPack === 'exam') return p.pack === 'exam' || p.pack === 'tech';
    return p.pack === ui.reflexPack;
  });
  return filtered.length ? filtered : all;
}

function renderReflexView() {
  const allPrompts = getActiveReflexPrompts();
  const list = getActiveReflexList();
  const safeList = list.length ? list : allPrompts;
  const safeIdx = safeList.length ? ((ui.reflexIdx % safeList.length) + safeList.length) % safeList.length : 0;
  const prompt = safeList[safeIdx] || allPrompts[0];
  const tag = getHskTag();

  const countLife = allPrompts.filter((p) => p.pack === 'life' || p.pack === 'culture').length;
  const countWork = allPrompts.filter((p) => p.pack === 'work').length;
  const countExam = allPrompts.filter((p) => p.pack === 'exam' || p.pack === 'tech').length;
  const lifeLabel = isHsk3() ? 'HSK 3 · Đời sống' : ui.hskLevel === 'hsk4' ? 'HSK 4A · Đời sống' : `${tag} · Đời sống & Văn hóa`;
  const workLabel = isHsk3() ? 'HSK 3 · Học & Việc' : `${tag} · Công việc`;
  const examLabel = isHsk3() ? 'HSK 3 · Ngữ pháp & HSKK' : ui.hskLevel === 'hsk4' ? 'HSK 4B & HSKK' : `${tag} · Chuyên sâu`;

  return `
    <div class="drill-tabs">
      ${countLife ? `<button type="button" class="drill-pill ${ui.reflexPack === 'life' ? 'active' : ''}" data-reflex-pack="life">🎯 ${lifeLabel} (${countLife})</button>` : ''}
      ${countWork ? `<button type="button" class="drill-pill ${ui.reflexPack === 'work' ? 'active' : ''}" data-reflex-pack="work">💼 ${workLabel} (${countWork})</button>` : ''}
      ${countExam ? `<button type="button" class="drill-pill ${ui.reflexPack === 'exam' ? 'active' : ''}" data-reflex-pack="exam">📝 ${examLabel} (${countExam})</button>` : ''}
      <button type="button" class="drill-pill ${ui.reflexPack === 'all' ? 'active' : ''}" data-reflex-pack="all">Tất cả (${allPrompts.length})</button>
    </div>

    <section class="card" style="display:flex; flex-direction:column; gap:18px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div style="display:flex; gap:8px; align-items:center;">
          <span class="chip chip-coral">${esc(prompt?.packLabel || tag)}</span>
          <span class="chip chip-navy">Thẻ ${safeList.length ? safeIdx + 1 : 0} / ${safeList.length}</span>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="reflex-prev-btn">← Trước</button>
          <button type="button" class="btn btn-primary btn-sm" id="reflex-next-btn">Câu tiếp →</button>
        </div>
      </div>

      <div class="classroom-grid">
        <div class="classroom-left">
          ${renderCoachStage({ listeningUser: ui.reflexListening, badgeText: '⚡ Phản xạ 5 giây · Đáp liền miệng!' })}
          <div class="teacher-speech-box">
            <span style="font-size:11.5px; font-weight:700; color:var(--coral-600); text-transform:uppercase;">💬 Cô Linh hỏi nhanh:</span>
            <div class="teacher-speech-en zh-hanzi">"${esc(prompt.coachAsk)}"</div>
            <div class="zh-pinyin">${esc(prompt.coachPinyin)}</div>
            <div class="teacher-speech-vi">${esc(prompt.coachVi)}</div>
            <div style="display:flex; gap:8px; margin-top:4px;">
              <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(prompt.coachAsk)}">🔊 Nghe lại</button>
              <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(prompt.coachAsk)}">🐢 Chậm</button>
            </div>
          </div>
        </div>

        <div class="card-subtle" style="display:flex; flex-direction:column; gap:14px; justify-content:center;">
          <strong style="font-size:15px; color:var(--navy-900);">⚡ Bật Micro đáp ngay trong 5 giây!</strong>
          <div class="mic-stage">
            <button
              type="button"
              class="mic-btn-main ${ui.reflexListening ? 'listening' : ''}"
              id="reflex-mic-btn"
              aria-label="${ui.reflexListening ? 'Dừng nói' : 'Bật Micro đáp phản xạ'}"
            >
              ${ui.reflexListening ? STOP_SVG : MIC_SVG}
            </button>
            <canvas id="reflex-waveform" class="waveform-canvas ${ui.reflexListening ? '' : 'hidden'}"></canvas>
            <p class="mic-hint">
              ${ui.reflexListening ? (ui.reflexInterim ? `Đang nghe: "${esc(ui.reflexInterim)}"` : 'Nói ngay câu trả lời tiếng Trung đầu tiên chị nghĩ ra!') : 'Không cần hoàn hảo — cứ mở miệng bật ra tiếng Trung ngay!'}
            </p>
          </div>
          <div class="custom-practice-row">
            <input type="text" id="reflex-text-input" class="text-input zh-hanzi" placeholder="Hoặc gõ câu đáp tiếng Trung..." value="${esc(ui.reflexInterim)}" />
            <button type="button" class="btn btn-coral btn-sm" id="reflex-text-submit">Đáp →</button>
          </div>
        </div>
      </div>

      ${
        ui.reflexResult
          ? `
            <div class="score-panel">
              <div class="score-header">
                <div class="score-ring ${ui.reflexResult.overall >= 80 ? 'good' : 'fair'}">${ui.reflexResult.overall}%</div>
                <div style="flex:1;">
                  <strong style="color:var(--navy-900); font-size:16px;">⚡ Phản xạ rất nhanh!</strong>
                  <div style="font-size:13.5px; color:var(--ink-secondary);">Chị đáp: "<strong class="zh-hanzi">${esc(ui.reflexResult.bestTranscript)}</strong>"</div>
                </div>
                ${ui.reflexRecordingUrl ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(ui.reflexRecordingUrl)}">▶ Nghe giọng chị</button>` : ''}
              </div>
              ${renderMandarinCorrectionBlock(ui.reflexCorrection, { dark: false, id: 'reflex-correction-box' })}
              <div class="reflex-models-grid">
                ${prompt.models
                  .map(
                    (m, i) => `
                  <div class="reflex-model-card ${i === 0 ? 'native' : ''}">
                    <span class="chip ${i === 0 ? 'chip-good' : 'chip-navy'}" style="align-self:flex-start;">${i === 0 ? '★ Mẫu tự nhiên #1' : 'Mẫu tự nhiên #2'}</span>
                    <div class="zh-hanzi" style="font-size:16px; font-weight:700;">"${esc(m.hanzi)}"</div>
                    <div class="zh-pinyin">${esc(m.pinyin)}</div>
                    <button type="button" class="btn btn-secondary btn-sm" style="align-self:flex-start;" data-speak-normal="${esc(m.hanzi)}">🔊 Nghe mẫu</button>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
          : ''
      }
    </section>
  `;
}

// ==================== GAME NÓI CHUẨN QUA MÀN (12 MÀN) ====================
function renderGameView() {
  const st = zhStorage.getState();
  const g = st.game;
  const stages = getActiveGameStages();
  const stageObj = stages.find((s) => s.stage === ui.gameStageNum) || stages[0];
  const totalStars = Object.values(g.stageStars || {}).reduce((a, b) => a + b, 0);
  const res = ui.gameLastResult;

  return `
    <section class="card" style="display:flex; flex-direction:column; gap:18px;">
      <div class="game-hud">
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <span class="chip chip-coral">${esc(stageObj.arena)}</span>
          <span class="chip chip-navy">⭐ ${totalStars} / ${stages.length * 3} sao</span>
          <span class="chip chip-good">🔥 Chuỗi đúng: ${g.combo || 0}</span>
        </div>
        <div class="hearts-row" title="Lượt thử trong màn">
          ${[1, 2, 3].map((h) => `<span class="${h <= ui.gameHearts ? '' : 'heart-lost'}">❤️</span>`).join('')}
        </div>
      </div>

      <div class="classroom-grid">
        <div class="classroom-left">
          ${renderCoachStage({ listeningUser: ui.gameListening, badgeText: `🎮 ${stageObj.title}` })}
        </div>

        <div class="card-subtle" style="display:flex; flex-direction:column; gap:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong style="font-size:15px; color:var(--navy-900);">${esc(stageObj.title)}</strong>
            <span class="chip chip-coral">Cần đạt ≥ ${stageObj.passThreshold}%</span>
          </div>

          <div class="hanzi-chip-lg">${esc(stageObj.targetText)}</div>
          <div class="zh-pinyin" style="font-size:14.5px;">${esc(stageObj.targetPinyin)}</div>
          <p style="font-size:13.5px; color:var(--ink-secondary);">${esc(stageObj.vi)}</p>
          <p style="font-size:12.5px; color:var(--coral-600);">💡 ${esc(stageObj.tipVi)}</p>

          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(stageObj.targetText)}">🔊 Nghe chuẩn Bắc Kinh</button>
            <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(stageObj.targetText)}">🐢 Nghe chậm</button>
          </div>

          <div class="mic-stage" style="padding:8px 0;">
            <button
              type="button"
              class="mic-btn-main ${ui.gameListening ? 'listening' : ''}"
              id="game-mic-btn"
              aria-label="${ui.gameListening ? 'Dừng nói' : 'Bấm Micro đọc để qua màn'}"
            >
              ${ui.gameListening ? STOP_SVG : MIC_SVG}
            </button>
            <canvas id="game-waveform" class="waveform-canvas ${ui.gameListening ? '' : 'hidden'}"></canvas>
            <p class="mic-hint">
              ${ui.gameListening ? (ui.gameInterim ? `Đang nghe: "${esc(ui.gameInterim)}"` : 'Đọc to rõ câu trên để mở khóa màn tiếp theo!') : `Đạt từ ${stageObj.passThreshold}% trở lên để qua màn!`}
            </p>
          </div>

          <div class="custom-practice-row">
            <input type="text" id="game-text-input" class="text-input zh-hanzi" placeholder="Hoặc gõ câu chữ Hán / Pinyin để kiểm tra..." value="${esc(ui.gameInterim)}" />
            <button type="button" class="btn btn-coral btn-sm" id="game-text-submit">Chấm →</button>
          </div>
        </div>
      </div>

      ${
        res
          ? `
            <div class="game-banner ${res.passed ? 'pass' : 'fail'}">
              <div style="flex:1;">
                <strong style="font-size:16px; display:block;">
                  ${res.passed ? `🎉 QUA MÀN! Đạt ${res.score}% (${'⭐'.repeat(res.stars)})` : `💪 Chưa qua màn (${res.score}% / cần ${stageObj.passThreshold}%) — Thử lại nào!`}
                </strong>
                <span style="font-size:13.5px;">Nghe được: "${esc(res.scored.bestTranscript)}"</span>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                ${ui.gameLastRecordingUrl ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(ui.gameLastRecordingUrl)}">▶ Nghe giọng chị</button>` : ''}
                ${
                  res.passed && stageObj.stage < stages.length
                    ? `<button type="button" class="btn btn-coral btn-sm" data-select-game-stage="${stageObj.stage + 1}">Màn ${stageObj.stage + 1} →</button>`
                    : ''
                }
              </div>
            </div>
            ${renderWordScoreStrip(res.scored.wordResults)}
            ${renderCharMismatchFixes(res.scored.wordResults, { dark: false })}
          `
          : ''
      }

      <div>
        <h3 style="font-size:15.5px; color:var(--navy-900); margin-bottom:10px;">🗺 Bản đồ 12 màn chinh phục ${getHskTag()}</h3>
        <div class="stage-map-grid">
          ${stages.map((s) => {
            const unlocked = s.stage <= (g.unlockedStage || 1);
            const stars = g.stageStars?.[s.stage] || 0;
            const active = s.stage === ui.gameStageNum;
            return `
              <button
                type="button"
                class="stage-node ${active ? 'active-stage' : stars > 0 ? 'cleared' : !unlocked ? 'locked' : ''}"
                data-select-game-stage="${s.stage}"
                ${unlocked ? '' : 'disabled'}
              >
                <div style="display:flex; justify-content:space-between; width:100%;">
                  <strong style="font-size:13.5px;">${unlocked ? `Màn ${s.stage}` : `🔒 Màn ${s.stage}`}</strong>
                  <span>${stars ? '⭐'.repeat(stars) : `≥${s.passThreshold}%`}</span>
                </div>
                <span class="zh-hanzi" style="font-size:13px; color:var(--ink-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%;">${esc(s.targetText)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

// ==================== GIAO TIẾP TIẾNG TRUNG BẢN XỨ MỖI NGÀY (地道日常口语) ====================
function getActiveNativeTopic() {
  return ZH_DAILY_NATIVE_TOPICS.find((t) => t.id === ui.nativeTopicId) || getTodayNativeTopic();
}

function saveNativeCompletedIds() {
  try {
    localStorage.setItem('huaspeak_native_done_v1', JSON.stringify(ui.nativeCompletedIds));
  } catch (_) {}
}

function ensureDailyNativeReady() {
  const topic = getActiveNativeTopic();
  if (!ui.nativeMessages.length) {
    ui.nativeTurnIdx = 0;
    ui.nativeMessages = [
      {
        role: 'coach',
        hanzi: topic.opener.hanzi,
        pinyin: topic.opener.pinyin,
        vi: topic.opener.vi,
      },
    ];
  }
}

function startDailyNativeMic() {
  if (ui.nativeListening) return;
  zhSpeechEngine._primeSharedAudioForIOSZh?.();
  zhSpeechEngine.stopSpeaking();
  ui.nativeListening = true;
  ui.nativeStopping = false;
  ui.nativeInterim = '';
  const btn = document.getElementById('native-mic-btn');
  const inp = document.getElementById('native-text-input');
  const stEl = document.getElementById('native-mic-status');
  const trEl = document.getElementById('zh-native-live-tr');
  const started = zhSpeechEngine.startListening({
    canvasEl: document.getElementById('native-waveform'),
    fastMode: true,
    silenceMs: 2800,
    onInterim: (txt) => {
      ui.nativeInterim = txt;
      const inputEl = document.getElementById('native-text-input');
      if (inputEl) inputEl.value = txt;
      const liveSt = document.getElementById('native-mic-status');
      if (liveSt) liveSt.textContent = 'Đang nghe... Chạm để gửi';
      const liveTr = document.getElementById('zh-native-live-tr');
      if (liveTr) {
        liveTr.textContent = `"${txt}"`;
        liveTr.classList.remove('hidden');
      }
    },
    onResult: (r) => {
      ui.nativeListening = false;
      ui.nativeStopping = false;
      if (r?.transcript && r.transcript.trim()) {
        handleDailyNativeSubmit(r.transcript, r.recordingUrl);
      } else {
        renderMain();
      }
    },
    onError: (msg) => {
      ui.nativeListening = false;
      ui.nativeStopping = false;
      showToast('Thông báo Micro', msg);
      renderMain();
    },
    onEnd: () => {
      ui.nativeStopping = false;
      if (ui.nativeListening) {
        ui.nativeListening = false;
        renderMain();
      }
    },
  });
  if (started && btn) {
    btn.classList.add('listening');
    btn.innerHTML = STOP_SVG;
    if (stEl) {
      stEl.classList.add('listening');
      stEl.textContent = '🎙 Đang nghe... Chị cứ nói tiếng Trung luôn!';
    }
    if (trEl) {
      trEl.textContent = '';
      trEl.classList.add('hidden');
    }
    if (inp) inp.placeholder = '🎙 Đang nghe chị nói tiếng Trung...';
  } else if (!started) {
    ui.nativeListening = false;
    ui.nativeStopping = false;
    renderMain();
  }
}

function speakDailyNativeAndAutoListen(hanzi, topicId) {
  const canAutoMic =
    zhStorage.getState().profile.handsFreeMode === true && !zhSpeechEngine._isIOSDevice();
  zhSpeechEngine.speak(hanzi, {
    rate: 0.98,
    onEnd: () => {
      if (
        canAutoMic &&
        zhStorage.getState().profile.handsFreeMode === true &&
        ui.tab === 'conversation' &&
        ui.convSubMode === 'daily-native' &&
        ui.nativeTopicId === topicId &&
        !ui.nativeListening &&
        !ui.nativeThinking
      ) {
        setTimeout(() => {
          if (
            zhStorage.getState().profile.handsFreeMode === true &&
            ui.tab === 'conversation' &&
            ui.convSubMode === 'daily-native' &&
            ui.nativeTopicId === topicId &&
            !ui.nativeListening &&
            !ui.nativeThinking
          ) {
            startDailyNativeMic();
          }
        }, 220);
      }
    },
  });
}

function startDailyNativeTopic(topicId, autoSpeak = true) {
  const topic = ZH_DAILY_NATIVE_TOPICS.find((t) => t.id === topicId) || getTodayNativeTopic();
  zhSpeechEngine.stopSpeaking();
  zhSpeechEngine.stopListening({ abort: true });
  ui.convSubMode = 'daily-native';
  ui.nativeTopicId = topic.id;
  ui.nativeTurnIdx = 0;
  ui.nativeDynamicHints = [];
  ui.nativeListening = false;
  ui.nativeStopping = false;
  ui.nativeThinking = false;
  ui.nativeInterim = '';
  ui.nativeMessages = [
    {
      role: 'coach',
      hanzi: topic.opener.hanzi,
      pinyin: topic.opener.pinyin,
      vi: topic.opener.vi,
    },
  ];
  renderMain();
  if (autoSpeak) {
    setTimeout(() => speakDailyNativeAndAutoListen(topic.opener.hanzi, topic.id), 40);
  }
}

function hasOverlapWithHints(userText, hints = []) {
  const clean = String(userText || '').replace(/[\s，。！？,.!?]/gu, '');
  if (!clean || !hints.length) return false;
  for (const h of hints) {
    const target = String(h.hanzi || '').replace(/[\s，。！？,.!?]/gu, '');
    let hits = 0;
    for (const ch of new Set(clean)) {
      if (target.includes(ch)) hits += 1;
    }
    if (hits >= Math.min(3, Math.ceil(clean.length * 0.45))) return true;
  }
  return false;
}

function awardNativeTopicCompletionIfReady(topic) {
  if (ui.nativeTurnIdx >= topic.turns.length && !ui.nativeCompletedIds.includes(topic.id)) {
    ui.nativeCompletedIds.push(topic.id);
    saveNativeCompletedIds();
    zhStorage.addProgress({ xp: 35, minutes: 1, score: 92, spokenTurns: 0 });
    playPassFanfare();
    showToast('🎉 Hoàn thành Giao tiếp Bản xứ hôm nay!', '+35 XP · Chị nói ngày càng tự nhiên như người bản xứ rồi!');
  }
}

async function handleDailyNativeSubmit(rawText, recordingUrl = null) {
  const clean = String(rawText || '').trim();
  if (!clean) return;
  const topic = getActiveNativeTopic();
  ensureDailyNativeReady();

  ui.nativeInterim = '';
  ui.nativeListening = false;
  const curTurn = topic.turns[ui.nativeTurnIdx];
  const suggestedUpgrade = suggestNativeMandarinUpgrade(clean, curTurn?.nativeUpgrade || null);
  const correction = analyzeAndCorrectMandarin(clean, suggestedUpgrade);
  const score = curTurn?.hints?.[0]
    ? scoreMandarinSpeech(curTurn.hints[0].hanzi, [{ transcript: clean, confidence: 0.92 }], curTurn.hints[0].pinyin)
    : null;

  const userMsg = {
    role: 'user',
    hanzi: clean,
    recordingUrl,
    correction,
    nativeUpgrade: suggestedUpgrade && correction?.nativeUpgrade !== suggestedUpgrade.hanzi ? suggestedUpgrade : null,
    score: score ? Math.max(score.overall, clean.length >= 6 ? 82 : score.overall) : 86,
  };
  ui.nativeMessages.push(userMsg);
  zhStorage.addProgress({ xp: 20, minutes: 1, score: 88, spokenTurns: 1 });
  zhStorage.completeDailyMission('roleplay', 4, 30);
  if (ui.nativeTopicId) markScenarioPassed('zh', ui.nativeTopicId);

  const geminiKey = (zhStorage.getState().profile.geminiApiKey || '').trim();

  // Ưu tiên 1: Nếu chị đã bật AI Người thật (Gemini miễn phí) → Ứng biến sống động 100% ở MỌI lượt!
  if (geminiKey) {
    ui.nativeThinking = true;
    renderMain();
    requestAnimationFrame(() => {
      const box = document.getElementById('native-chat-box');
      if (box) box.scrollTop = box.scrollHeight;
    });
    try {
      const aiRes = await askGeminiMandarinTeacher({
        apiKey: geminiKey,
        mode: 'native-daily',
        topicTitle: `${topic.title} (${topic.tag})`,
        userText: clean,
        history: ui.nativeMessages.slice(-8).map((m) => ({ role: m.role, text: m.hanzi })),
      });
      ui.nativeThinking = false;
      if (aiRes?.replyZh) {
        if (aiRes.correction) userMsg.correction = aiRes.correction;
        if (aiRes.nativeUpgradeObj) userMsg.nativeUpgrade = aiRes.nativeUpgradeObj;
        ui.nativeTurnIdx += 1;
        ui.nativeDynamicHints = aiRes.nextHints || [];
        ui.nativeMessages.push({
          role: 'coach',
          hanzi: aiRes.replyZh,
          pinyin: aiRes.replyPinyin || '',
          vi: aiRes.replyVi || '',
        });
        awardNativeTopicCompletionIfReady(topic);
        renderMain();
        requestAnimationFrame(() => {
          const box = document.getElementById('native-chat-box');
          if (box) box.scrollTop = box.scrollHeight;
        });
        speakDailyNativeAndAutoListen(aiRes.replyZh, topic.id);
        return;
      }
    } catch (_) {
      ui.nativeThinking = false;
    }
  }

  // Ưu tiên 2 (Offline thông minh): Nếu chị nói ý tự do/ngoài kịch bản HOẶC đã xong 3 lượt dẫn dắt
  // → Cô Linh lắng nghe đúng ý chị vừa nói, phản ứng cảm xúc thật và nối lời tự nhiên!
  const matchedIntent = detectMandarinIntent(clean);
  const stayedOnScript = curTurn && hasOverlapWithHints(clean, curTurn.hints);

  if (curTurn && (!matchedIntent || stayedOnScript)) {
    ui.nativeTurnIdx += 1;
    ui.nativeDynamicHints = [];
    ui.nativeMessages.push({
      role: 'coach',
      hanzi: curTurn.coachReply.hanzi,
      pinyin: curTurn.coachReply.pinyin,
      vi: curTurn.coachReply.vi,
    });
    awardNativeTopicCompletionIfReady(topic);
    renderMain();
    requestAnimationFrame(() => {
      const box = document.getElementById('native-chat-box');
      if (box) box.scrollTop = box.scrollHeight;
    });
    speakDailyNativeAndAutoListen(curTurn.coachReply.hanzi, topic.id);
    return;
  }

  // Phản hồi tự nhiên theo đúng chủ đề & cảm xúc câu chị vừa nói (Offline Human Brain)
  const natural = generateNaturalMandarinReply({
    userText: clean,
    history: ui.nativeMessages,
    fallbackUpgrade: curTurn?.nativeUpgrade || null,
  });
  if (natural.nativeUpgrade) userMsg.nativeUpgrade = natural.nativeUpgrade;
  ui.nativeTurnIdx += 1;
  ui.nativeDynamicHints = natural.hints || [];
  ui.nativeMessages.push({
    role: 'coach',
    hanzi: natural.hanzi,
    pinyin: natural.pinyin,
    vi: natural.vi,
  });
  awardNativeTopicCompletionIfReady(topic);
  renderMain();
  requestAnimationFrame(() => {
    const box = document.getElementById('native-chat-box');
    if (box) box.scrollTop = box.scrollHeight;
  });
  speakDailyNativeAndAutoListen(natural.hanzi, topic.id);
}

function renderDailyNativeView() {
  ensureDailyNativeReady();
  const st = zhStorage.getState();
  const handsFree = st.profile.handsFreeMode === true && !zhSpeechEngine._isIOSDevice();
  const hasGeminiKey = Boolean((st.profile.geminiApiKey || '').trim());
  const topic = getActiveNativeTopic();
  const todayTopic = getTodayNativeTopic();
  const curTurn = topic.turns[ui.nativeTurnIdx];
  const activeHints = ui.nativeDynamicHints?.length ? ui.nativeDynamicHints : curTurn?.hints || [];
  const finishedAllTurns = ui.nativeTurnIdx >= topic.turns.length;
  const currentIdx = ZH_DAILY_NATIVE_TOPICS.findIndex((t) => t.id === topic.id);
  const nextTopic = ZH_DAILY_NATIVE_TOPICS[(currentIdx + 1) % ZH_DAILY_NATIVE_TOPICS.length];
  const lastCoach = [...ui.nativeMessages].reverse().find((m) => m.role === 'coach');
  const lastUser = [...ui.nativeMessages].reverse().find((m) => m.role === 'user');
  const linSpeaking = zhSpeechEngine.isSpeaking;
  const hintOpen = Boolean(ui.zhHintOpen.native);
  const kbdOpen = Boolean(ui.zhKbdOpen.native);

  const activeTopics = [];
  const archivedTopics = [];
  for (const t of ZH_DAILY_NATIVE_TOPICS) {
    const done = ui.nativeCompletedIds.includes(t.id);
    const archKey = `zh-native-${t.id}`;
    if (isItemArchived('zh', archKey, done)) {
      archivedTopics.push({
        archiveKey: archKey,
        openValue: t.id,
        title: `${t.icon} Ngày ${t.dayNum} · ${t.title}`,
        meta: done ? '✓ Đã luyện tốt' : '📦 Đã cất gọn',
      });
    } else {
      activeTopics.push({ t, done, archKey });
    }
  }

  // Inline compact feedback right inside the single frame (ZERO scrolling!)
  let inlineFeedbackHtml = '';
  if (ui.nativeThinking) {
    inlineFeedbackHtml = `<div class="live-inline-feedback thinking">⚡ Cô Linh đang đáp tự nhiên...</div>`;
  } else if (lastUser) {
    const firstMistake = lastUser.correction?.mistakes?.[0];
    const upgradeObj = lastUser.nativeUpgrade || (lastUser.correction?.nativeUpgrade && lastUser.correction.nativeUpgrade !== lastUser.hanzi
      ? { hanzi: lastUser.correction.nativeUpgrade, pinyin: lastUser.correction.nativePinyin || '' }
      : null);

    inlineFeedbackHtml = `
      <div class="live-inline-feedback" id="zh-native-live-feedback">
        <div class="live-feedback-top">
          <span style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; min-width:0;">
            <strong style="color:#86efac;">🎯 ${lastUser.score || 88}%</strong>
            <span class="zh-hanzi" style="opacity:.85; font-size:12.5px;">"${esc(lastUser.hanzi.slice(0, 26))}${lastUser.hanzi.length > 26 ? '…' : ''}"</span>
          </span>
          ${
            finishedAllTurns
              ? `<button type="button" class="btn btn-coral btn-sm" style="padding:3px 9px; font-size:11.5px;" data-start-native-topic="${esc(nextTopic.id)}">Chủ đề tiếp →</button>`
              : ''
          }
        </div>
        ${
          firstMistake
            ? `
              <div class="live-feedback-upgrade">
                <span><strong style="color:#fca5a5;">Sửa nhanh:</strong> <s class="zh-hanzi" style="opacity:.75;">${esc(firstMistake.wrong)}</s> → <strong class="zh-hanzi" style="color:#86efac;">${esc(firstMistake.right)}</strong></span>
                <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(lastUser.correction.correctedSentence || firstMistake.right)}" title="Nghe câu chuẩn">🔊</button>
              </div>
            `
            : upgradeObj?.hanzi
              ? `
                <div class="live-feedback-upgrade">
                  <span><strong style="color:#fde68a;">✨ Bản xứ hơn:</strong> <strong class="zh-hanzi">"${esc(upgradeObj.hanzi)}"</strong>${upgradeObj.pinyin ? ` <span style="opacity:.8; font-size:11.5px;">(${esc(upgradeObj.pinyin)})</span>` : ''}</span>
                  <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(upgradeObj.hanzi)}" title="Nghe mẫu bản xứ">🔊</button>
                </div>
              `
              : ''
        }
      </div>
    `;
  }

  return `
    <section class="live-single-frame-wrap" id="zh-native-single-frame">
      <div class="elsa-speak-card compact has-prompt" data-zh-dock="native">
        <div class="elsa-speak-top">
          <div class="live-frame-header">
            <div class="live-frame-id">
              <img
                src="${linSpeaking ? './assets/coach-lin-speaking.jpg' : './assets/coach-lin-listening.jpg'}"
                alt="Cô Linh"
                class="live-mini-avatar ${linSpeaking ? 'speaking' : ''}"
              />
              <div class="live-frame-title">
                <strong>${topic.icon} ${esc(topic.tag)}${topic.id === todayTopic.id ? ' · Hôm nay' : ''}</strong>
                <span>Cô Linh · ${hasGeminiKey ? '⚡ AI Bản xứ 100%' : handsFree ? '📞 Rảnh tay BẬT' : `Lượt ${Math.min(ui.nativeTurnIdx + 1, topic.turns.length)}/${topic.turns.length}`}</span>
              </div>
            </div>
            <div class="live-mini-controls">
              <button type="button" class="live-ctrl-pill" data-live-call-action="open" title="Gọi AI nói nghe liên tục & đổi chủ đề tự động" style="border-color:rgba(251,113,133,0.55); background:rgba(244,63,94,0.22); color:#fecdd3;">📞</button>
              <button type="button" class="live-ctrl-pill ${handsFree ? 'active' : ''}" id="native-toggle-handsfree-btn" title="Tự mở Micro khi Cô Linh nói xong">🎙</button>
              <button type="button" class="live-ctrl-pill ${ui.nativeBlindMode ? 'active' : ''}" id="native-toggle-blind-btn" title="Ẩn chữ luyện nghe">🎧</button>
              <button type="button" class="live-ctrl-pill ${ui.nativeShowVi ? 'active' : ''}" id="native-toggle-vi-btn" title="Hiện/Ẩn dịch Việt">👀</button>
              <button type="button" class="live-ctrl-pill" id="native-restart-btn" title="Nói lại chủ đề này">↺</button>
            </div>
          </div>

          ${
            lastCoach
              ? `
                <div class="elsa-prompt-row" style="margin-top:4px;">
                  <div class="elsa-prompt-text zh-hanzi ${ui.nativeBlindMode ? 'blind-text-blur' : ''}" data-peek-blind="true">${esc(lastCoach.hanzi)}</div>
                  <div class="elsa-play-group">
                    <button type="button" class="elsa-play-btn" data-speak-normal="${esc(lastCoach.hanzi)}" aria-label="Nghe bản xứ" title="Nghe giọng Bắc Kinh chuẩn">${PLAY_SVG}</button>
                    <button type="button" class="elsa-slow-btn" data-speak-slow="${esc(lastCoach.hanzi)}" aria-label="Nghe chậm" title="Nghe chậm">🐢</button>
                  </div>
                </div>
                ${!ui.nativeBlindMode && st.profile.showPinyin && lastCoach.pinyin ? `<div class="zh-pinyin" style="color:#fde68a; font-size:13px; margin-top:2px;">${esc(lastCoach.pinyin)}</div>` : ''}
                ${!ui.nativeBlindMode && ui.nativeShowVi && lastCoach.vi ? `<div class="elsa-prompt-vi">${esc(lastCoach.vi)}</div>` : ''}
                ${ui.nativeBlindMode ? `<div class="elsa-prompt-vi" style="font-size:12px;">🎧 Đang ẩn chữ luyện tai — bấm ▶ nghe hoặc chạm dòng mờ để xem.</div>` : ''}
              `
              : ''
          }
        </div>

        <div class="elsa-stage-middle">
          <canvas id="native-waveform" class="waveform-canvas ${ui.nativeListening ? '' : 'hidden'}"></canvas>
          <div class="elsa-live-transcript ${ui.nativeListening && ui.nativeInterim ? '' : 'hidden'}" id="zh-native-live-tr">${ui.nativeListening && ui.nativeInterim ? `"${esc(ui.nativeInterim)}"` : ''}</div>
          ${inlineFeedbackHtml}
          ${
            hintOpen && activeHints.length
              ? `
                <div class="elsa-hint-box" id="native-reply-hints">
                  <div style="display:flex; flex-direction:column; gap:7px;">
                    <strong style="color:#fde68a;">💬 Gợi ý đáp bản xứ (nghe mẫu hoặc bấm Gửi):</strong>
                    ${activeHints
                      .map(
                        (h) => `
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 8px; border-radius:9px; background:rgba(255,255,255,0.07);">
                        <div style="flex:1; min-width:0;">
                          <div class="zh-hanzi" style="font-size:14px; font-weight:700; color:#fff;">"${esc(h.hanzi)}"</div>
                          <div style="font-size:11.5px; color:#fde68a;">${esc(h.pinyin)}</div>
                          <div style="font-size:11.5px; opacity:.82;">${esc(h.vi)}</div>
                        </div>
                        <div style="display:flex; gap:5px; flex-shrink:0;">
                          <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(h.hanzi)}" title="Nghe mẫu">🔊</button>
                          <button type="button" class="elsa-kbd-send" style="padding:4px 9px; font-size:11.5px;" data-use-native-hint="${esc(h.hanzi)}">Gửi</button>
                        </div>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              `
              : ''
          }
        </div>

        <div class="elsa-dock">
          <p class="elsa-dock-label ${ui.nativeListening ? 'listening' : ''}" id="native-mic-status">
            ${ui.nativeListening ? 'Đang nghe... Chạm để gửi' : 'Chạm Micro nói tiếng Trung'}
          </p>
          <div class="elsa-dock-row">
            <button
              type="button"
              class="elsa-side-btn ${hintOpen ? 'active' : ''}"
              data-zh-toggle-hint="native"
              aria-label="Xem gợi ý đáp bản xứ"
              title="Gợi ý câu trả lời bản xứ"
            >
              ${BULB_SVG}
            </button>
            <button
              type="button"
              class="mic-btn-main ${ui.nativeListening ? 'listening' : ''}"
              id="native-mic-btn"
              aria-label="${ui.nativeListening ? 'Dừng nói' : 'Bật Micro giao tiếp bản xứ'}"
            >
              ${ui.nativeListening ? STOP_SVG : MIC_SVG}
            </button>
            <button
              type="button"
              class="elsa-side-btn ${kbdOpen ? 'active' : ''}"
              data-zh-toggle-kbd="native"
              aria-label="Mở khung gõ tiếng Trung"
              title="Gõ chữ Hán trả lời Cô Linh"
            >
              ${KEYBOARD_SVG}
            </button>
          </div>
        </div>

        <div class="elsa-kbd-drawer ${kbdOpen ? '' : 'hidden'}" id="zh-kbd-native">
          <input
            type="text"
            id="native-text-input"
            class="text-input zh-hanzi"
            placeholder="Gõ bất kỳ câu tiếng Trung nào..."
            value="${esc(ui.nativeInterim)}"
          />
          <button type="button" class="elsa-kbd-send" id="native-text-submit">Gửi →</button>
        </div>
      </div>

      <details class="frame-details-drawer" id="native-extras-drawer">
        <summary>
          <span>✨ Mẫu Bản xứ (${topic.textbookVsNative?.length || 0}) · Cụm đệm · Lịch sử (${ui.nativeMessages.length} câu)${hasGeminiKey ? ' · AI Bật' : ''}</span>
          <span style="font-size:11.5px; color:var(--ink-muted);">Mở ▾</span>
        </summary>
        <div class="frame-details-body">
          ${
            !hasGeminiKey
              ? `
                <div style="display:flex; flex-direction:column; gap:6px; padding:10px; border-radius:10px; background:var(--navy-50); border:1px dashed var(--border-hairline); font-size:12.5px;">
                  <strong>✨ Bật AI Nói như người Bắc Kinh thật 100% (Miễn phí · 15s):</strong>
                  <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                    <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">🔑 Lấy mã 15s ↗</a>
                    <input type="password" id="native-inline-gemini-input" class="text-input" style="flex:1; min-width:150px; padding:6px 9px; font-size:12.5px;" placeholder="Dán mã AIza..." />
                    <button type="button" class="btn btn-coral btn-sm" id="native-inline-gemini-save">Lưu & Bật</button>
                  </div>
                </div>
              `
              : ''
          }

          <div class="native-fillers-bar h-scroll-strip" aria-label="Cụm đệm lời bản xứ 1 chạm">
            <span style="font-size:12px; font-weight:700; color:var(--navy-900); white-space:nowrap; flex-shrink:0;">⚡ Cụm đệm:</span>
            ${ZH_NATIVE_FILLERS.map(
              (f) => `
              <button type="button" class="ambience-pill" data-speak-normal="${esc(f.hanzi)}" title="${esc(f.pinyin)} — ${esc(f.vi)}">
                🔊 <span class="zh-hanzi">${esc(f.hanzi)}</span> <span style="opacity:.75; font-size:11px;">(${esc(f.vi)})</span>
              </button>
            `
            ).join('')}
          </div>

          ${
            topic.textbookVsNative?.length
              ? `
                <div class="native-compare-grid">
                  ${topic.textbookVsNative
                    .map(
                      (pair) => `
                    <div class="native-compare-card">
                      <div class="native-compare-old">
                        <span>❌ Sách giáo khoa:</span>
                        <span class="zh-hanzi">${esc(pair.textbook)}</span>
                      </div>
                      <div class="native-compare-new">
                        <div style="flex:1; min-width:0;">
                          <span style="font-size:11px; font-weight:700; color:#166534; display:block;">✨ Người bản xứ nói thật:</span>
                          <strong class="zh-hanzi" style="font-size:15px; color:var(--navy-900); display:block;">"${esc(pair.native)}"</strong>
                          <div class="zh-pinyin" style="font-size:12px;">${esc(pair.pinyin)}</div>
                          <div style="font-size:12px; color:var(--ink-secondary);">${esc(pair.vi)}</div>
                        </div>
                        <button type="button" class="btn btn-coral btn-sm" data-speak-normal="${esc(pair.native)}">🔊</button>
                      </div>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              `
              : ''
          }

          <div class="chat-messages" id="native-chat-box" style="max-height:240px;">
            ${ui.nativeMessages
              .map((m) =>
                m.role === 'coach'
                  ? `<div class="chat-bubble coach"><div class="chat-text-en zh-hanzi">${esc(m.hanzi)}</div>${m.pinyin ? `<div class="zh-pinyin" style="font-size:12px;">${esc(m.pinyin)}</div>` : ''}${m.vi ? `<div class="chat-text-vi">${esc(m.vi)}</div>` : ''}</div>`
                  : `<div class="chat-bubble user"><div class="chat-text-en zh-hanzi">${esc(m.hanzi)}</div></div>`
              )
              .join('')}
          </div>
        </div>
      </details>

      <details class="frame-details-drawer">
        <summary>
          <span>🗓 Đổi chủ đề Bản xứ khác (${activeTopics.length} sẵn sàng · ${ui.nativeCompletedIds.length}/${ZH_DAILY_NATIVE_TOPICS.length} đã luyện)</span>
          <span style="font-size:11.5px; color:var(--ink-muted);">Mở ▾</span>
        </summary>
        <div class="frame-details-body">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <span style="font-size:12.5px; color:var(--ink-secondary);">Mỗi ngày app tự đổi 1 chủ đề mới, hoặc chị chọn nhanh:</span>
            <button type="button" class="archive-toggle-pill ${isHideCompletedEnabled('zh') ? 'active' : ''}" data-toggle-hide-completed="zh">
              ${isHideCompletedEnabled('zh') ? '🧹 Tự cất xong: BẬT' : '👀 Hiện cả xong'}
            </button>
          </div>
          <div class="scenario-grid">
            ${activeTopics
              .map(
                ({ t, done, archKey }) => `
              <div class="scenario-card ${t.id === topic.id ? 'featured' : ''}">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  <span class="chip ${t.id === topic.id ? 'chip-coral' : done ? 'chip-good' : 'chip-navy'}">${t.icon} Ngày ${t.dayNum} · ${esc(t.tag)}</span>
                  <button type="button" class="card-archive-btn" data-archive-item="${esc(archKey)}" data-archive-label="Ngày ${t.dayNum}" title="Cất gọn cho đỡ rối">📦 Cất</button>
                </div>
                <strong style="font-size:14px; color:var(--navy-900);">${esc(t.title)}</strong>
                <button type="button" class="btn ${t.id === topic.id ? 'btn-coral' : 'btn-secondary'} btn-sm" data-start-native-topic="${esc(t.id)}">
                  ${t.id === topic.id ? '✓ Đang trò chuyện' : '☕ Mở trò chuyện →'}
                </button>
              </div>
            `
              )
              .join('')}
          </div>
          ${renderArchiveDrawer({
            title: 'Chủ đề Bản xứ đã cất gọn',
            items: archivedTopics,
            esc,
            openActionAttr: 'data-start-native-topic',
            openLabel: '↺ Nói lại',
          })}
        </div>
      </details>
    </section>
  `;
}

// ==================== TAB CHÍNH: GIAO TIẾP 1–1 ====================
function renderConversationView() {
  const st = zhStorage.getState();
  const spokenToday = st.stats.todaySpokenTurns || 0;
  const spokenGoal = st.profile.dailySpokenGoal || 20;
  const scenarios = getActiveScenarios();
  const tag = getHskTag();

  if (ui.activeScenarioId) {
    return renderActiveScenarioChat();
  }

  if (ui.convSubMode === 'classroom' && ui.activeClassId) {
    return renderLiveClassroom();
  }

  let bodyHtml = '';
  if (ui.convSubMode === 'daily-native') {
    bodyHtml = renderDailyNativeView();
  } else if (ui.convSubMode === 'classroom') {
    bodyHtml = ui.activeClassId ? renderLiveClassroom() : renderClassroomLobby();
  } else if (ui.convSubMode === 'listening') {
    bodyHtml = renderBlindListeningView();
  } else if (ui.convSubMode === 'scenarios') {
    const activeSc = [];
    const archivedSc = [];
    for (const sc of scenarios) {
      const done = st.completedScenarios.includes(sc.id);
      const archKey = `zh-sc-${sc.id}`;
      if (isItemArchived('zh', archKey, done)) {
        archivedSc.push({
          archiveKey: archKey,
          openValue: sc.id,
          title: sc.title,
          meta: done ? '✓ Đã luyện tốt' : '📦 Đã cất gọn',
        });
      } else {
        activeSc.push({ sc, done, archKey });
      }
    }
    bodyHtml = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
        <strong style="font-size:14.5px; color:var(--navy-900);">📞 Kịch bản Nhập vai ${tag}</strong>
        <button type="button" class="archive-toggle-pill ${isHideCompletedEnabled('zh') ? 'active' : ''}" data-toggle-hide-completed="zh">
          ${isHideCompletedEnabled('zh') ? '🧹 Tự cất bài xong: BẬT' : '👀 Hiện cả bài xong'}
        </button>
      </div>
      ${
        activeSc.length
          ? `
            <div class="scenario-grid">
              ${activeSc
                .map(
                  ({ sc, done, archKey }) => `
                <div class="scenario-card ${sc.featured ? 'featured' : ''}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                    <span style="font-size:26px;">${sc.icon}</span>
                    <div style="display:flex; align-items:center; gap:5px;">
                      <span class="chip ${done ? 'chip-good' : 'chip-coral'}">${done ? '✓ Đã luyện' : esc(sc.level)}</span>
                      <button type="button" class="card-archive-btn" data-archive-item="${esc(archKey)}" data-archive-label="${esc(sc.title)}" title="Đã vững? Cất gọn cho đỡ rối">📦 Cất</button>
                    </div>
                  </div>
                  <h3 style="font-size:16px; color:var(--navy-900);">${esc(sc.title)}</h3>
                  <p style="font-size:13.5px; color:var(--ink-secondary); flex:1;">${esc(sc.desc)}</p>
                  <button type="button" class="btn ${sc.featured ? 'btn-coral' : 'btn-primary'} btn-sm" data-start-scenario="${esc(sc.id)}">
                    📞 Bắt đầu gọi 1–1 →
                  </button>
                </div>
              `
                )
                .join('')}
            </div>
          `
          : `<div class="all-clear-banner"><span>🎉 Chị đã luyện vững / cất gọn toàn bộ tình huống ${tag}!</span></div>`
      }
      ${renderArchiveDrawer({
        title: `Đã cất gọn (Nhập vai ${tag} đã vững)`,
        items: archivedSc,
        esc,
        openActionAttr: 'data-start-scenario',
        openLabel: '↺ Luyện lại',
      })}
    `;
  } else if (ui.convSubMode === 'reflex') {
    bodyHtml = renderReflexView();
  } else {
    bodyHtml = renderGameView();
  }

  return `
    ${
      ui.convSubMode !== 'daily-native'
        ? `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
            <div style="display:flex; gap:4px; align-items:center; flex-wrap:wrap;">
              ${[
                ['hsk1', 'HSK 1'],
                ['hsk2', 'HSK 2'],
                ['hsk3', 'HSK 3'],
                ['hsk4', 'HSK 4'],
                ['hsk5', 'HSK 5'],
                ['hsk6', 'HSK 6'],
                ['hsk7', '🏛 7'],
                ['hsk8', '🎙 8'],
                ['hsk9', '👑 9'],
              ]
                .map(
                  ([lv, lbl]) =>
                    `<button type="button" class="btn ${ui.hskLevel === lv ? 'btn-coral' : 'btn-secondary'} btn-sm" style="padding:4px 7px; font-size:11px;" data-set-hsk-level="${lv}">${lbl}</button>`
                )
                .join('')}
            </div>
            <div style="display:flex; gap:5px; align-items:center;">
              <button type="button" class="btn btn-secondary btn-sm" style="padding:4px 9px; font-size:12px;" id="toggle-global-pinyin-btn">
                ${st.profile.showPinyin ? '🔤 Pinyin' : '🔤 Ẩn PY'}
              </button>
              <span class="chip chip-coral" style="padding:4px 9px; font-size:11.5px;">🎙 ${spokenToday}/${spokenGoal}</span>
            </div>
          </div>
        `
        : ''
    }

    <div class="speaking-mode-bar h-scroll-strip" role="tablist" style="margin-bottom:6px;">
      <button type="button" class="mode-pill ${ui.convSubMode === 'daily-native' ? 'active' : ''}" data-conv-mode="daily-native">
        ☕ Bản xứ
      </button>
      <button type="button" class="mode-pill ${ui.convSubMode === 'classroom' ? 'active' : ''}" data-conv-mode="classroom">
        🎓 Lớp ${tag}
      </button>
      <button type="button" class="mode-pill ${ui.convSubMode === 'listening' ? 'active' : ''}" data-conv-mode="listening">
        🎧 Nghe
      </button>
      <button type="button" class="mode-pill ${ui.convSubMode === 'scenarios' ? 'active' : ''}" data-conv-mode="scenarios">
        📞 Nhập vai (${scenarios.length})
      </button>
      <button type="button" class="mode-pill ${ui.convSubMode === 'reflex' ? 'active' : ''}" data-conv-mode="reflex">
        ⚡ Phản xạ
      </button>
      <button type="button" class="mode-pill ${ui.convSubMode === 'game' ? 'active' : ''}" data-conv-mode="game">
        🎮 Game
      </button>
    </div>

    ${bodyHtml}
  `;
}

// ==================== TAB 2: LỘ TRÌNH CHUẨN HSK 3 → HSK 9 CHO VI ====================
function renderRoadmapView() {
  const st = zhStorage.getState();
  const completed = st.completedDays || [];
  const days = getActiveRoadmapDays();
  const doneInLevel = days.filter((d) => completed.includes(getDayDoneKey(d.day))).length;
  const advPack = getAdvancedPack();
  const weeks = advPack
    ? [
        { num: 1, title: `Phần 1 (${advPack.badge}) · Tư duy, Giao tiếp & Chiến lược cốt lõi`, days: days.filter((d) => d.week === 1) },
        { num: 2, title: `Phần 2 (${advPack.badge}) · Thành ngữ 4 chữ, Học thuật & Chinh phục ${advPack.tag}`, days: days.filter((d) => d.week === 2) },
      ].filter((w) => w.days.length)
    : isHsk3()
    ? [
        { num: 1, title: 'Tuần 1 (HSK 3 · Bài 1–5) · Kế hoạch, Bổ ngữ kết quả/xu hướng & Sức khỏe', days: days.filter((d) => d.week === 1) },
        { num: 2, title: 'Tuần 2 (HSK 3 · Bài 6–10) · Bổ ngữ khả năng, Thời gian & Câu so sánh (比 / 一样)', days: days.filter((d) => d.week === 2) },
        { num: 3, title: 'Tuần 3 (HSK 3 · Bài 11–15) · Làm chủ Câu chữ 把, Thói quen & 除了...以外', days: days.filter((d) => d.week === 3) },
        { num: 4, title: 'Tuần 4 (HSK 3 · Bài 16–20) · Nếu...thì, Câu bị động 被 & Chinh phục HSK 3', days: days.filter((d) => d.week === 4) },
      ]
    : [
        { num: 1, title: 'Tuần 1 (HSK 4A · Bài 1–6) · Tình cảm, Giao tiếp, Phỏng vấn & Tiêu dùng', days: days.filter((d) => d.week === 1) },
        { num: 2, title: 'Tuần 2 (HSK 4A · Bài 7–12) · Công việc, Áp lực, Sức khỏe & Du lịch', days: days.filter((d) => d.week === 2) },
        { num: 3, title: 'Tuần 3 (HSK 4B · Trọng tâm Ngữ pháp) · Cặp liên từ, Câu chữ 把 & Trình bày quan điểm', days: days.filter((d) => d.week === 3) },
        { num: 4, title: 'Tuần 4 (HSK 4B · Bài 16–20 & Ôn thi) · Văn hóa, Xã hội, Đối tác & Chinh phục HSK 4', days: days.filter((d) => d.week === 4) },
      ];

  return `
    ${renderHskSwitcherBar()}

    <div class="page-header">
      <div>
        <span class="eyebrow">${HSK_LEVEL_META[ui.hskLevel]?.title || 'Lộ trình chuẩn HSK cho Vi'}</span>
        <h1>Chinh phục ${getHskTag()} mỗi ngày 15 phút cùng Cô Linh</h1>
        <p class="page-sub">Mỗi bài học trọn từ vựng trọng tâm ${getHskTag()}, cấu trúc ngữ pháp/thành ngữ và câu thực chiến chấm điểm âm học F0.</p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <span class="chip chip-good" style="padding:7px 14px; font-size:13px;">✓ Đã hoàn thành ${doneInLevel} / ${days.length} bài</span>
        <button type="button" class="archive-toggle-pill ${isHideCompletedEnabled('zh') ? 'active' : ''}" data-toggle-hide-completed="zh">
          ${isHideCompletedEnabled('zh') ? '🧹 Tự cất bài xong: BẬT' : '👀 Hiện cả bài xong'}
        </button>
      </div>
    </div>

    ${weeks
      .map((w) => {
        const activeDays = [];
        const archivedDays = [];
        for (const d of w.days) {
          const isDone = completed.includes(getDayDoneKey(d.day));
          const archKey = `zh-day-${ui.hskLevel}-${d.day}`;
          if (isItemArchived('zh', archKey, isDone)) {
            archivedDays.push({
              archiveKey: archKey,
              openValue: String(d.day),
              title: `${isHsk3() ? `Bài ${d.day}` : `Ngày ${d.day}`} · ${d.title}`,
              meta: isDone ? '✓ Đã hoàn thành tốt' : '📦 Đã cất gọn',
            });
          } else {
            activeDays.push({ d, isDone, archKey });
          }
        }
        return `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;">
        <h2 style="font-size:17.5px; color:var(--navy-900);">${esc(w.title)}</h2>
        ${
          activeDays.length
            ? `
              <div class="days-grid">
                ${activeDays
                  .map(
                    ({ d, isDone, archKey }) => `
                      <div class="day-card ${isDone ? 'completed' : ''}" role="button" tabindex="0" data-open-day="${d.day}">
                        <div style="display:flex; justify-content:space-between; width:100%; align-items:center; gap:6px;">
                          <span class="chip ${isDone ? 'chip-good' : 'chip-navy'}">${isHsk3() ? `Bài ${d.day}` : `Ngày ${d.day}`}</span>
                          <button type="button" class="card-archive-btn" data-archive-item="${esc(archKey)}" data-archive-label="${isHsk3() ? `Bài ${d.day}` : `Ngày ${d.day}`}" title="Đã vững? Cất gọn cho đỡ rối">📦 Cất</button>
                        </div>
                        <span class="chip chip-coral zh-hanzi" style="font-size:11px; align-self:flex-start; max-width:100%; overflow:hidden; text-overflow:ellipsis;">${esc(d.grammarPattern || getHskTag())}</span>
                        <strong style="font-size:14px; color:var(--navy-900); margin-top:2px;">${esc(d.title)}</strong>
                        <span style="font-size:12.5px; color:var(--ink-secondary);">${esc(d.focus)}</span>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-top:auto; flex-wrap:wrap;">
                          <span class="zh-hanzi" style="font-size:13px; color:var(--coral-600);">${esc(d.words.map((x) => x.hanzi).slice(0, 3).join(' · '))}</span>
                          <span style="display:inline-flex; gap:4px; align-items:center; flex-wrap:wrap;">
                            ${getLessonYouTubeVideo(ui.hskLevel, d.day) ? `<span style="font-size:10.5px; font-weight:700; color:#dc2626; background:rgba(220,38,38,0.1); padding:2px 6px; border-radius:999px;">🎬 YT</span>` : ''}
                            <span style="font-size:11px; font-weight:700; color:var(--navy-700); background:rgba(30,41,59,0.08); padding:2px 7px; border-radius:999px;">${d.words.length} từ · ${(d.readingDrills || [d.drillPhrase]).length} câu</span>
                          </span>
                        </div>
                      </div>
                    `
                  )
                  .join('')}
              </div>
            `
            : `<div class="all-clear-banner"><span>🎉 Tuyệt vời! Chị đã hoàn thành / cất gọn trọn tuần này!</span></div>`
        }
        ${renderArchiveDrawer({
          title: 'Đã cất gọn trong tuần này',
          items: archivedDays,
          esc,
          openActionAttr: 'data-open-day',
          openLabel: '↺ Ôn lại',
        })}
      </section>
    `;
      })
      .join('')}
  `;
}

// ==================== TAB 3: LUYỆN 4 THANH ĐIỆU & PHÁT ÂM ====================
function renderPronunciationView() {
  const drills = getActivePhonemeDrills();
  const drill = drills.find((d) => d.id === ui.activeDrillId) || drills[0];
  const phrase = drill.phrases[ui.activePhraseIdx % drill.phrases.length] || drill.phrases[0];
  const activeText = ui.customPhrase.trim() || phrase.hanzi;
  const activePinyin = ui.customPhrase.trim() ? '' : phrase.pinyin;
  const activeVi = ui.customPhrase.trim() ? 'Câu tiếng Trung chị tự nhập để luyện đọc' : phrase.vi;
  const totalPhrases = drills.reduce((acc, d) => acc + (d.phrases?.length || 0), 0);
  const passedPhrases = drills.reduce(
    (acc, d) => acc + (d.phrases || []).filter((_, i) => isPhonemePassed('zh', d.id, i)).length,
    0
  );

  return `
    <section class="card studio-v2-shell">
      <!-- Compact Studio Header: Drill Selector + Phrase Chips -->
      <div class="studio-v2-header">
        <div class="studio-v2-drills" role="tablist">
          ${drills
            .map(
              (d) => `
            <button type="button" class="drill-pill ${d.id === drill.id ? 'active' : ''}" data-select-drill="${esc(d.id)}">
              ${esc(d.symbol)} · ${esc(d.name)}${isDrillFullyPassed('zh', d) ? ' ✓' : ''}
            </button>
          `
            )
            .join('')}
        </div>

        <div class="studio-v2-subbar">
          <div class="studio-v2-phrases">
            ${drill.phrases
              .map((_, idx) => {
                const passed = isPhonemePassed('zh', drill.id, idx);
                return `
                  <button type="button" class="studio-v2-phrase-chip ${!ui.customPhrase && ui.activePhraseIdx === idx ? 'active' : ''} ${passed ? 'passed' : ''}" data-select-phrase="${idx}">
                    Mẫu ${idx + 1}${passed ? ' ✓' : ''}
                  </button>
                `;
              })
              .join('')}
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <button
              type="button"
              class="chat-tool-chip ${zhSpeechEngine.getMicStopMode() === 'manual' ? 'active' : ''}"
              data-toggle-mic-mode="1"
              title="Chuyển chế độ dừng Mic: Tự dừng (không bao giờ tự tắt) hoặc Nghỉ 3 giây tự chấm"
              style="padding:3px 8px; font-size:10.5px;"
            >
              ${zhSpeechEngine.getMicStopMode() === 'manual' ? '✋ Mic: Tự dừng' : '⏱ Mic: 3s'}
            </button>
            <span style="font-size:11px; font-weight:800; color:#94a3b8; white-space:nowrap;">🎯 ${passedPhrases}/${totalPhrases}</span>
          </div>
        </div>
      </div>

      <!-- Flex Scrollable Center Stage: FULL Hanzi + Pinyin + Vietnamese + 1-row Audio + Score -->
      <div class="studio-v2-stage" id="studio-v2-stage">
        <div class="studio-v2-card">
          <div class="studio-v2-drill-meta">
            <span>${esc(getHskTag())}</span>
            <span>·</span>
            <span style="color:#fbbf24;">${esc(drill.symbol)} ${esc(drill.name)}</span>
          </div>
          <div class="studio-v2-sentence zh-hanzi" style="font-size:clamp(22px, 6vw, 27px);">${esc(activeText)}</div>
          ${activePinyin ? `<div class="studio-v2-ipa" style="color:#fde047;">${esc(activePinyin)}</div>` : ''}
          <div class="studio-v2-vi">🇻🇳 ${esc(activeVi)}</div>

          <div class="studio-v2-audio-row">
            <button type="button" class="studio-v2-audio-btn primary" data-speak-normal="${esc(activeText)}">
              🔊 Nghe chuẩn
            </button>
            <button type="button" class="studio-v2-audio-btn" data-speak-slow="${esc(activeText)}">
              🐢 Tách thanh
            </button>
            <button type="button" class="studio-v2-audio-btn accent" id="zh-studio-next-unpassed-btn">
              ✨ Câu mới ›
            </button>
          </div>
        </div>

        ${ui.studioCorrection ? renderMandarinCorrectionBlock(ui.studioCorrection, { dark: false, id: 'studio-correction-box' }) : ''}

        ${
          ui.studioScore
            ? `
              <div class="score-panel">
                <div class="score-header">
                  <div class="score-ring ${ui.studioScore.overall >= 80 ? 'good' : ui.studioScore.overall >= 60 ? 'fair' : 'poor'}">${ui.studioScore.overall}%</div>
                  <div style="flex:1;">
                    <strong style="font-size:15px;">Kết quả chấm từng chữ Hán</strong>
                    <div style="font-size:13px; color:var(--ink-secondary);">Nghe được: "<strong class="zh-hanzi">${esc(ui.studioScore.bestTranscript)}</strong>"</div>
                  </div>
                  ${ui.studioRecordingUrl ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(ui.studioRecordingUrl)}">▶ Nghe lại</button>` : ''}
                </div>
                ${renderWordScoreStrip(ui.studioScore.wordResults)}
                ${renderCharMismatchFixes(ui.studioScore.wordResults, { dark: false })}
                <div style="font-size:13px; color:var(--ink-secondary);">
                  ${ui.studioScore.tips.map((t) => `<div>💡 ${esc(t)}</div>`).join('')}
                </div>
              </div>
            `
            : ''
        }
      </div>

      <!-- PINNED BOTTOM VOICE & NON-BLOCKING TIP DOCK -->
      <div class="chat-studio-dock">
        <canvas id="studio-waveform" class="studio-v2-waveform ${ui.studioListening ? '' : 'hidden'}"></canvas>

        ${
          ui.studioListening || ui.studioInterim
            ? `
              <div class="chat-live-transcript" id="studio-live-transcript">
                <strong>${ui.studioListening ? '🔴 Đang nói:' : '🎙 Vừa nói:'}</strong>
                <span id="studio-mic-status" class="zh-hanzi">${esc(
                  ui.studioInterim ||
                    (zhSpeechEngine.getMicStopMode() === 'manual'
                      ? 'Đang thu (KHÔNG tự tắt · đọc xong chạm nút đỏ để chấm)...'
                      : 'Cô Linh đang lắng nghe Vi đọc (nghỉ ~3s tự chấm · chạm nút đỏ chấm ngay)...')
                )}</span>
              </div>
            `
            : ''
        }

        ${
          ui.studioTipOpen
            ? `
              <div class="chat-hint-tray" id="studio-tip-tray">
                <div class="chat-hint-tabs-row">
                  <strong style="font-size:12px; color:#7dd3fc;">💡 Mẹo khẩu hình Cô Linh (${esc(drill.symbol)})</strong>
                  <button type="button" class="chat-hint-close" id="studio-close-tip-btn" aria-label="Đóng mẹo">✕</button>
                </div>
                <div class="chat-hint-copy" style="font-weight:600; font-size:12.5px; color:#e2e8f0;">
                  ${esc(drill.tipVi)}
                </div>
              </div>
            `
            : ''
        }

        ${
          ui.studioKbdOpen
            ? `
              <div class="chat-kbd-row">
                <input type="text" id="studio-custom-input" class="text-input zh-hanzi" placeholder="Nhập câu tiếng Trung bất kỳ để soát lỗi & luyện..." value="${esc(ui.customPhrase)}" />
                <button type="button" class="btn btn-coral btn-sm" id="studio-custom-apply">Luyện →</button>
              </div>
            `
            : ''
        }

        <div class="chat-dock-bar">
          <button
            type="button"
            class="chat-dock-side-btn ${ui.studioTipOpen ? 'active' : ''}"
            id="studio-toggle-tip-btn"
            title="Xem mẹo khẩu hình thanh điệu"
          >💡 Mẹo</button>

          <button
            type="button"
            class="chat-mic-pill-btn ${ui.studioListening ? 'listening' : ''}"
            id="studio-mic-btn"
            aria-label="${ui.studioListening ? 'Dừng và chấm điểm' : 'Bấm đọc & chấm từng chữ Hán'}"
          >
            ${ui.studioListening ? STOP_SVG : MIC_SVG}
            <span>${ui.studioListening ? 'Đang nghe · Chạm chấm' : 'Bấm nói chấm điểm'}</span>
          </button>

          <button
            type="button"
            class="chat-dock-side-btn ${ui.studioKbdOpen ? 'active' : ''}"
            id="studio-toggle-kbd-btn"
            title="Nhập câu tự luyện"
          >⌨️</button>
        </div>
      </div>
    </section>
  `;
}

// ==================== TAB 4: TỪ VỰNG MỖI NGÀY (SRS) ====================
function getFilteredVocab() {
  const allVocab = getActiveAllVocab();
  const dueIds = new Set(zhStorage.getDueVocabIds(allVocab));
  if (ui.vocabFilter === 'due') {
    const due = allVocab.filter((w) => dueIds.has(w.id));
    return due.length ? due : allVocab;
  }
  if (ui.vocabFilter === 'all') return allVocab;
  const filtered = allVocab.filter((w) => w.category === ui.vocabFilter);
  return filtered.length ? filtered : allVocab;
}

function renderVocabView() {
  const allVocab = getActiveAllVocab();
  const list = getFilteredVocab();
  const safeList = list.length ? list : allVocab;
  const safeIdx = safeList.length ? ((ui.vocabCardIdx % safeList.length) + safeList.length) % safeList.length : 0;
  const word = safeList[safeIdx] || allVocab[0];
  const dueCount = zhStorage.getDueVocabIds(allVocab).length;
  const allIds = new Set(allVocab.map((w) => w.id));
  const masteredCount = Object.entries(zhStorage.getState().vocabSRS || {}).filter(
    ([id, v]) => allIds.has(id) && v.mastered
  ).length;
  const tag = getHskTag();

  const catCounts = new Map();
  for (const w of allVocab) {
    if (w.category) catCounts.set(w.category, (catCounts.get(w.category) || 0) + 1);
  }
  const catLabel = (cat) => {
    if (cat.endsWith('-life')) return `🎯 ${tag} Đời sống`;
    if (cat.endsWith('-work')) return `💼 ${tag} Công việc`;
    if (cat.endsWith('-grammar')) return `🔗 ${tag} Ngữ pháp`;
    if (cat.endsWith('-exam')) return `📝 ${tag} Ôn thi`;
    if (cat.endsWith('-tech')) return `🤖 ${tag} AI & Số`;
    if (cat.endsWith('-law')) return `⚖️ ${tag} Pháp lý`;
    if (cat.endsWith('-culture')) return `🍵 ${tag} Văn hóa`;
    if (cat.endsWith('-biz')) return `📊 ${tag} Kinh tế`;
    return `📚 ${cat}`;
  };

  return `
    ${renderHskSwitcherBar()}

    <div class="page-header">
      <div>
        <span class="eyebrow">Thẻ nhớ thông minh SRS · ${allVocab.length} từ cốt lõi ${tag} (30 từ / bài · Tiếng Trung Giản Thể)</span>
        <h1>Học từ vựng ${tag} kèm Pinyin &amp; Phát âm chuẩn</h1>
        <p class="page-sub">Bấm lật thẻ xem nghĩa và ví dụ thực tế, bấm Micro đọc thử rồi chọn mức độ ghi nhớ để hệ thống nhắc ôn đúng lúc.</p>
      </div>
      <div style="display:flex; gap:8px;">
        <span class="chip chip-coral">Cần ôn: ${dueCount}</span>
        <span class="chip chip-good">Đã thuộc: ${masteredCount}</span>
      </div>
    </div>

    <div class="drill-tabs">
      <button type="button" class="drill-pill ${ui.vocabFilter === 'due' ? 'active' : ''}" data-vocab-filter="due">🔥 Cần ôn hôm nay (${dueCount})</button>
      ${[...catCounts.entries()]
        .map(
          ([cat, cnt]) =>
            `<button type="button" class="drill-pill ${ui.vocabFilter === cat ? 'active' : ''}" data-vocab-filter="${esc(cat)}">${catLabel(cat)} (${cnt})</button>`
        )
        .join('')}
      <button type="button" class="drill-pill ${ui.vocabFilter === 'all' ? 'active' : ''}" data-vocab-filter="all">Tất cả (${allVocab.length})</button>
    </div>

    <div class="flashcard-stage">
      <section class="card flashcard-front" style="display:flex; flex-direction:column; align-items:center; text-align:center; gap:14px; padding:30px 24px;">
        <span class="chip chip-navy">Thẻ ${safeList.length ? safeIdx + 1 : 0} / ${safeList.length} · ${isHsk3() ? `Bài ${word.day}` : `Ngày ${word.day}`}</span>
        <div class="flashcard-word">${esc(word.hanzi)}</div>
        <div class="zh-pinyin" style="font-size:18px;">${esc(word.pinyin)}</div>

        <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
          <button type="button" class="btn btn-coral btn-sm" data-speak-word="${esc(word.hanzi)}">🔊 Nghe phát âm</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(word.hanzi)}">🐢 Nghe chậm</button>
          <button type="button" class="btn btn-primary btn-sm" data-zh-write-hanzi="${esc(word.hanzi)}" data-zh-write-pinyin="${esc(word.pinyin)}" data-zh-write-vi="${esc(word.vi)}">✍️ Tập viết nét</button>
          <button type="button" class="btn btn-secondary btn-sm" id="vocab-flip-btn">
            ${ui.vocabFlipped ? '🙈 Ẩn nghĩa' : '👀 Lật xem nghĩa & ví dụ'}
          </button>
        </div>

        ${
          ui.vocabFlipped
            ? `
              <div style="width:100%; border-top:1px dashed var(--border-strong); padding-top:14px; display:flex; flex-direction:column; gap:6px;">
                <strong style="font-size:18px; color:var(--navy-900);">${esc(word.vi)}</strong>
                <div class="zh-hanzi" style="font-size:16px; color:var(--ink-primary); margin-top:4px;">"${esc(word.exampleHanzi)}"</div>
                <div class="zh-pinyin">${esc(word.examplePinyin)}</div>
                <div style="font-size:13.5px; color:var(--ink-secondary);">${esc(word.exampleVi)}</div>
                <button type="button" class="btn btn-ghost btn-sm" style="align-self:center;" data-speak-normal="${esc(word.exampleHanzi)}">🔊 Nghe câu ví dụ</button>
              </div>
            `
            : ''
        }

        <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-top:8px;">
          <button type="button" class="btn btn-secondary btn-sm" data-srs-grade="again" data-word-id="${esc(word.id)}">🔁 Học lại</button>
          <button type="button" class="btn btn-primary btn-sm" data-srs-grade="good" data-word-id="${esc(word.id)}">✓ Nhớ tốt (+1 ngày)</button>
          <button type="button" class="btn btn-coral btn-sm" data-srs-grade="easy" data-word-id="${esc(word.id)}">⭐ Rất dễ (+3 ngày)</button>
        </div>
      </section>

      <section class="card" style="display:flex; flex-direction:column; gap:14px; justify-content:center; align-items:center; text-align:center;">
        <span class="eyebrow">Luyện đọc từ này ngay</span>
        <strong style="font-size:16px; color:var(--navy-900);">Bấm Micro đọc to chữ <span class="zh-hanzi" style="color:var(--coral-600);">${esc(word.hanzi)}</span></strong>
        <button
          type="button"
          class="mic-btn-main ${ui.vocabListening ? 'listening' : ''}"
          id="vocab-mic-btn"
          aria-label="Bấm Micro đọc từ vựng tiếng Trung"
        >
          ${ui.vocabListening ? STOP_SVG : MIC_SVG}
        </button>
        ${
          ui.vocabSpeakScore
            ? `
              <div class="score-ring ${ui.vocabSpeakScore.overall >= 80 ? 'good' : 'fair'}">${ui.vocabSpeakScore.overall}%</div>
              <span style="font-size:13.5px; color:var(--ink-secondary);">Nghe được: <strong class="zh-hanzi">"${esc(ui.vocabSpeakScore.bestTranscript)}"</strong></span>
            `
            : `<p class="mic-hint">Nói rõ thanh điệu để hệ thống chấm điểm và ghi nhận vào lộ trình ôn tập!</p>`
        }
      </section>
    </div>
  `;
}

// ==================== TAB 5: NHẮC LỊCH & GIỌNG TIẾNG TRUNG ====================
function renderRemindersView() {
  const st = zhStorage.getState();
  const voices = zhSpeechEngine.getMandarinVoices();
  const perm = getNotificationPermissionZh();
  const dayLabels = [
    { d: 1, t: 'T2' },
    { d: 2, t: 'T3' },
    { d: 3, t: 'T4' },
    { d: 4, t: 'T5' },
    { d: 5, t: 'T6' },
    { d: 6, t: 'T7' },
    { d: 0, t: 'CN' },
  ];

  return `
    <div class="page-header">
      <div>
        <span class="eyebrow">Cài đặt Giọng Tiếng Trung Phổ Thông & Nhắc hẹn mỗi ngày</span>
        <h1>Tùy chỉnh Giọng đọc & Lịch học cho Chị</h1>
        <p class="page-sub">Toàn bộ cài đặt và tiến độ tại trang Tiếng Trung này được lưu tách biệt hoàn toàn với trang Tiếng Anh.</p>
      </div>
    </div>

    <div class="settings-grid">
      <section class="card" style="display:flex; flex-direction:column; gap:14px;">
        <h2 style="font-size:17px; color:var(--navy-900);">🔊 Giọng đọc Tiếng Trung (zh-CN) & Hiển thị Pinyin</h2>

        <label class="field-label">
          <span>Chọn giọng Phổ thông có sẵn trên thiết bị</span>
          <select id="voice-select" class="text-input">
            <option value="">Tự động chọn giọng Trung chuẩn nhất (${esc(zhSpeechEngine.getBestVoiceLabel())})</option>
            ${voices
              .map(
                (v) =>
                  `<option value="${esc(v.voiceURI)}" ${st.profile.preferredVoiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`
              )
              .join('')}
          </select>
        </label>

        <label class="field-label">
          <span>Tốc độ đọc của Cô Linh: <strong id="rate-val">${st.profile.speechRate.toFixed(2)}x</strong></span>
          <input type="range" id="rate-slider" min="0.72" max="1.15" step="0.02" value="${st.profile.speechRate}" />
        </label>

        <label style="display:flex; align-items:center; gap:10px; font-size:14px; font-weight:600;">
          <input type="checkbox" id="pinyin-toggle-check" ${st.profile.showPinyin ? 'checked' : ''} />
          <span>Luôn hiện phiên âm Pinyin dưới chữ Hán (bỏ tích khi chị đã quen mặt chữ)</span>
        </label>

        <button type="button" class="btn btn-coral btn-sm" id="test-voice-btn" style="align-self:flex-start;">
          🔊 Nghe thử giọng Cô Linh
        </button>

        <div style="border-top:1px dashed var(--border-strong); padding-top:12px; display:flex; flex-direction:column; gap:10px;">
          <strong style="font-size:14px; color:var(--navy-900);">✨ Tùy chọn nâng cấp Giọng siêu thật & Gia sư AI (không bắt buộc)</strong>
          <label class="field-label">
            <span>Khóa OpenAI TTS (nếu có — đọc tiếng Trung Bắc Kinh tự nhiên như người thật)</span>
            <input type="password" id="openai-key-input" class="text-input" placeholder="Nhập khóa API tùy chọn (lưu ngay trên máy chị)..." value="${esc(st.profile.openaiApiKey || '')}" />
          </label>
          <label class="field-label">
            <span>Khóa Gemini AI miễn phí (để Cô Linh trò chuyện tự do mọi chủ đề)</span>
            <input type="password" id="gemini-key-input" class="text-input" placeholder="Nhập khóa Gemini tùy chọn..." value="${esc(st.profile.geminiApiKey || '')}" />
          </label>
          <button type="button" class="btn btn-primary btn-sm" id="save-ai-keys-btn" style="align-self:flex-start;">💾 Lưu cài đặt giọng & AI</button>
        </div>
      </section>

      <section class="card" style="display:flex; flex-direction:column; gap:14px;">
        <h2 style="font-size:17px; color:var(--navy-900);">⏰ Nhắc giờ học Tiếng Trung mỗi ngày</h2>

        <label style="display:flex; align-items:center; gap:10px; font-size:14px; font-weight:600;">
          <input type="checkbox" id="reminder-enabled" ${st.reminder.enabled ? 'checked' : ''} />
          <span>Bật nhắc hẹn luyện nói 15 phút hàng ngày</span>
        </label>

        <label class="field-label">
          <span>Giờ nhắc mỗi ngày</span>
          <input type="time" id="reminder-time" class="text-input" value="${esc(st.reminder.time)}" />
        </label>

        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${dayLabels
            .map(
              (x) => `
            <button type="button" class="btn ${st.reminder.days.includes(x.d) ? 'btn-primary' : 'btn-secondary'} btn-sm" data-toggle-rday="${x.d}">
              ${x.t}
            </button>
          `
            )
            .join('')}
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-coral btn-sm" id="enable-notif-btn">
            🔔 ${perm === 'granted' ? 'Gửi thử thông báo' : 'Bật thông báo trình duyệt'}
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="download-ics-btn">
            📅 Tải file lịch nhắc (.ics) vào điện thoại
          </button>
        </div>

        <div style="border-top:1px dashed var(--border-strong); padding-top:12px; display:flex; flex-direction:column; gap:10px;">
          <strong style="font-size:14px; color:var(--navy-900);">💾 Sao lưu tiến độ Tiếng Trung riêng</strong>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="export-progress-btn">⬇ Tải file sao lưu</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              ⬆ Khôi phục file
              <input type="file" id="import-progress-input" accept="application/json" class="hidden" />
            </label>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ==================== MODAL BÀI HỌC NGÀY (LỘ TRÌNH 28 NGÀY) ====================
function openLessonModal(dayNum) {
  ui.modalDayNum = dayNum;
  ui.modalStep = 0;
  ui.modalVocabPage = 0;
  ui.modalVocabSearch = '';
  ui.modalDrillIdx = 0;
  ui.modalDrillScores = {};
  ui.modalVideoPlaying = false;
  ui.modalScore = null;
  ui.modalRecordingUrl = null;
  ui.modalInterim = '';
  renderLessonModal();
  document.getElementById('lesson-modal')?.classList.remove('hidden');
}

function closeLessonModal() {
  zhSpeechEngine.stopSpeaking();
  zhSpeechEngine.stopListening();
  ui.modalVideoPlaying = false;
  ui.modalDayNum = null;
  document.getElementById('lesson-modal')?.classList.add('hidden');
}

function renderLessonYouTubeCard(level, dayNum) {
  const yt = getLessonYouTubeVideo(level, dayNum);
  if (!yt) return '';

  const watchUrl = getYouTubeWatchUrl(yt.id);
  const thumbUrl = getYouTubeThumbUrl(yt.id);
  const embedUrl = getYouTubeEmbedUrl(yt.id);

  return `
    <div id="modal-yt-card" class="card-subtle" style="width:100%; max-width:520px; text-align:left; padding:12px; display:flex; flex-direction:column; gap:10px; border:1px solid rgba(220,38,38,0.22); background:rgba(254,242,242,0.45);">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <span style="font-size:11.5px; font-weight:800; color:#b91c1c; letter-spacing:0.02em;">🎬 VIDEO BÀI GIẢNG YOUTUBE</span>
        <span style="font-size:11px; color:var(--ink-secondary);">${esc(yt.channel)}</span>
      </div>
      <div style="font-size:13.5px; font-weight:700; color:var(--navy-900); line-height:1.35;">${esc(yt.title)}</div>
      <div style="font-size:12.5px; color:var(--ink-secondary); line-height:1.4;">${esc(yt.noteVi)}</div>
      ${
        ui.modalVideoPlaying
          ? `
            <div style="position:relative; width:100%; padding-top:56.25%; border-radius:12px; overflow:hidden; background:#0f172a;">
              <iframe
                src="${esc(embedUrl)}"
                title="${esc(yt.title)}"
                style="position:absolute; inset:0; width:100%; height:100%; border:0;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
          `
          : `
            <button type="button" id="modal-yt-play-btn" style="position:relative; width:100%; padding:0; border:0; border-radius:12px; overflow:hidden; cursor:pointer; background:#0f172a; aspect-ratio:16/9; display:block;" aria-label="Phát video bài giảng YouTube">
              <img src="${esc(thumbUrl)}" alt="${esc(yt.title)}" loading="lazy" style="width:100%; height:100%; object-fit:cover; display:block; opacity:0.92;" />
              <span style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:linear-gradient(180deg, rgba(15,23,42,0.1), rgba(15,23,42,0.38));">
                <span style="width:54px; height:38px; border-radius:11px; background:#dc2626; color:#fff; display:flex; align-items:center; justify-content:center; font-size:18px; box-shadow:0 6px 20px rgba(0,0,0,0.35);">▶</span>
              </span>
            </button>
          `
      }
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        ${
          ui.modalVideoPlaying
            ? `<button type="button" class="btn btn-secondary btn-sm" id="modal-yt-collapse-btn">Thu gọn video</button>`
            : `<button type="button" class="btn btn-coral btn-sm" id="modal-yt-play-cta">▶ Xem video ngay</button>`
        }
        <a href="${esc(watchUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="text-decoration:none;">↗ Mở trên YouTube</a>
      </div>
    </div>
  `;
}

function renderSentenceStructureCard(dayObj) {
  const struct = getSentenceStructureBreakdown(dayObj);
  if (!struct || !Array.isArray(struct.parts) || !struct.parts.length) return '';

  const chipsHtml = struct.parts
    .map((p, idx) => {
      const [hanzi, , , , , roleKey] = p;
      const meta = ROLE_META[roleKey] || ROLE_META.p;
      return `
        <button
          type="button"
          class="zh-struct-chip"
          style="--chip-bg:${meta.bg}; --chip-border:${meta.border}; --chip-text:${meta.text};"
          data-speak-normal="${esc(hanzi)}"
          title="Bấm để nghe phát âm cụm ${esc(hanzi)}"
        >
          <span class="zh-struct-chip-idx">${idx + 1}</span>
          <span>${esc(hanzi)}</span>
        </button>
      `;
    })
    .join('');

  const rowsHtml = struct.parts
    .map((p, idx) => {
      const [hanzi, pinyin, roleLabel, meaning, why, roleKey] = p;
      const meta = ROLE_META[roleKey] || ROLE_META.p;
      return `
        <div
          class="zh-struct-row"
          style="--chip-bg:${meta.bg}; --chip-border:${meta.border}; --chip-text:${meta.text};"
        >
          <div class="zh-struct-row-top">
            <div class="zh-struct-word-grp">
              <span class="zh-struct-idx">#${idx + 1}</span>
              <span class="zh-struct-hanzi">${esc(hanzi)}</span>
              ${pinyin ? `<span class="zh-struct-py">${esc(pinyin)}</span>` : ''}
              ${meaning ? `<span class="zh-struct-mean">— ${esc(meaning)}</span>` : ''}
            </div>
            <div class="zh-struct-actions">
              <span class="zh-struct-role">${esc(roleLabel)}</span>
              <button
                type="button"
                class="zh-struct-say-btn"
                data-speak-normal="${esc(hanzi)}"
                aria-label="Nghe cụm ${esc(hanzi)}"
              >🔊</button>
            </div>
          </div>
          <p class="zh-struct-why">${esc(why)}</p>
        </div>
      `;
    })
    .join('');

  return `
    <details class="zh-struct-card" id="modal-struct-card" open>
      <summary class="zh-struct-summary">
        <span>🧩 Phân tích cấu trúc &amp; vị trí từng chữ</span>
        <span class="zh-struct-meta">${struct.parts.length} cụm · ▾</span>
      </summary>
      <div class="zh-struct-body">
        <div class="zh-struct-formula">
          <strong>Công thức:</strong> ${esc(struct.formula)}
        </div>
        <div class="zh-struct-map" aria-label="Sơ đồ thứ tự từng cụm trong câu">
          ${chipsHtml}
        </div>
        <div class="zh-struct-list">
          ${rowsHtml}
        </div>
        ${
          struct.tip
            ? `<div class="zh-struct-tip"><strong>💡 Mẹo nhớ cho Vi:</strong> ${esc(struct.tip)}</div>`
            : ''
        }
      </div>
    </details>
  `;
}

function renderLessonModal() {
  const dayObj = getActiveRoadmapDays().find((d) => d.day === ui.modalDayNum);
  if (!dayObj) return;

  const eyebrow = document.getElementById('lesson-modal-eyebrow');
  const title = document.getElementById('lesson-modal-title');
  const stepper = document.getElementById('lesson-stepper');
  const body = document.getElementById('lesson-modal-body');

  const allWords = dayObj.words || [];
  const drills =
    Array.isArray(dayObj.readingDrills) && dayObj.readingDrills.length
      ? dayObj.readingDrills
      : [
          {
            hanzi: dayObj.drillPhrase,
            pinyin: dayObj.drillPinyin,
            vi: dayObj.drillVi,
            tag: 'Trọng tâm ★',
            isCore: true,
          },
        ];
  const curDrillIdx = Math.max(0, Math.min(ui.modalDrillIdx || 0, drills.length - 1));
  const curDrill = drills[curDrillIdx];
  const scoredCount = Object.keys(ui.modalDrillScores || {}).length;
  const activeScore = (ui.modalDrillScores || {})[curDrillIdx] || ui.modalScore;

  if (eyebrow) eyebrow.textContent = `${getHskTag()} · ${isHsk3() ? `Bài ${dayObj.day}` : `Ngày ${dayObj.day}`} · Tuần ${dayObj.week}`;
  if (title) title.textContent = dayObj.title;

  const steps = [
    `1. ${allWords.length} Từ vựng`,
    `2. Luyện đọc (${drills.length} câu)`,
    '3. Hoàn thành',
  ];
  if (stepper) {
    stepper.innerHTML = steps
      .map((s, idx) => `<div class="step-pill ${idx === ui.modalStep ? 'active' : idx < ui.modalStep ? 'done' : ''}" data-modal-jump-step="${idx}" style="cursor:pointer;">${s}</div>`)
      .join('');
  }

  if (!body) return;
  if (ui.modalStep === 0) {
    const q = String(ui.modalVocabSearch || '').trim().toLowerCase();
    const filteredWords = q
      ? allWords.filter(
          (w) =>
            String(w.hanzi || '').includes(q) ||
            String(w.pinyin || '').toLowerCase().includes(q) ||
            String(w.vi || '').toLowerCase().includes(q)
        )
      : allWords;
    const pageSize = 10;
    const totalPages = Math.max(1, Math.ceil(filteredWords.length / pageSize));
    const showAll = ui.modalVocabPage === -1 || Boolean(q);
    const safePage = showAll ? 0 : Math.max(0, Math.min(ui.modalVocabPage || 0, totalPages - 1));
    const pageWords = showAll ? filteredWords : filteredWords.slice(safePage * pageSize, (safePage + 1) * pageSize);

    body.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:10px;">
        <div style="display:flex; flex-direction:column; gap:8px;">
          <input
            type="text"
            id="modal-vocab-search"
            class="text-input"
            placeholder="🔍 Tìm nhanh trong ${allWords.length} từ (Hán tự, Pinyin hoặc nghĩa Việt)..."
            value="${esc(ui.modalVocabSearch || '')}"
            style="font-size:13px; padding:8px 12px;"
          />
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            ${Array.from({ length: totalPages }, (_, p) => {
              const start = p * pageSize + 1;
              const end = Math.min(filteredWords.length, (p + 1) * pageSize);
              return `<button type="button" class="btn ${!showAll && safePage === p ? 'btn-coral' : 'btn-secondary'} btn-sm" data-modal-vpage="${p}" style="padding:4px 9px; font-size:12px;">${start}–${end}</button>`;
            }).join('')}
            <button type="button" class="btn ${showAll ? 'btn-coral' : 'btn-secondary'} btn-sm" data-modal-vpage="-1" style="padding:4px 9px; font-size:12px;">Tất cả (${filteredWords.length})</button>
          </div>
        </div>

        ${pageWords
          .map((w, idx) => {
            const absNum = allWords.indexOf(w) + 1 || idx + 1;
            return `
          <div class="card-subtle" style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:10px 12px;">
            <div style="min-width:0; flex:1;">
              <div style="display:flex; gap:8px; align-items:baseline; flex-wrap:wrap;">
                <span style="font-size:11px; font-weight:700; color:var(--ink-muted); min-width:20px;">#${absNum}</span>
                <strong class="zh-hanzi" style="font-size:19px; color:var(--navy-900);">${esc(w.hanzi)}</strong>
                <span class="zh-pinyin" style="font-size:13px;">${esc(w.pinyin)}</span>
                <span style="font-size:13.5px; font-weight:600; color:var(--ink-primary);">— ${esc(w.vi)}</span>
              </div>
              <div class="zh-hanzi" style="font-size:13px; color:var(--ink-secondary); margin-top:4px; line-height:1.45;">
                ${esc(w.exampleHanzi)}
                ${w.examplePinyin ? `<div class="zh-pinyin" style="font-size:12px; color:var(--ink-muted); margin-top:1px;">${esc(w.examplePinyin)}</div>` : ''}
                <div style="font-size:12.5px; color:var(--ink-secondary); margin-top:1px;">${esc(w.exampleVi)}</div>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:5px; flex-shrink:0;">
              <button type="button" class="btn btn-secondary btn-sm" style="padding:4px 8px; font-size:12px;" data-speak-word="${esc(w.hanzi)}">🔊</button>
              <button type="button" class="btn btn-secondary btn-sm" style="padding:4px 8px; font-size:12px;" data-zh-write-hanzi="${esc(w.hanzi)}" data-zh-write-pinyin="${esc(w.pinyin)}" data-zh-write-vi="${esc(w.vi)}" title="Tập viết nét">✍</button>
            </div>
          </div>
        `;
          })
          .join('')}

        ${!pageWords.length ? `<p style="text-align:center; color:var(--ink-secondary); font-size:13.5px; padding:12px;">Không tìm thấy từ khớp với "${esc(ui.modalVocabSearch)}".</p>` : ''}

        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-top:8px;">
          ${
            !showAll && safePage < totalPages - 1
              ? `<button type="button" class="btn btn-secondary btn-sm" id="modal-vpage-next-btn">Xem tiếp ${(safePage + 1) * pageSize + 1}–${Math.min(filteredWords.length, (safePage + 2) * pageSize)} →</button>`
              : `<span style="font-size:12px; color:var(--ink-muted);">Đang xem ${pageWords.length} / ${allWords.length} từ</span>`
          }
          ${getLessonYouTubeVideo(ui.hskLevel, dayObj.day) ? `<button type="button" class="btn btn-secondary btn-sm" id="modal-jump-yt-btn">🎬 Video YouTube</button>` : ''}
          <button type="button" class="btn btn-coral" id="modal-next-btn">Sang Bước 2: Luyện đọc (${drills.length} câu) →</button>
        </div>
      </div>
    `;
  } else if (ui.modalStep === 1) {
    body.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:12px; align-items:center; text-align:center;">
        <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:center; width:100%;">
          ${drills
            .map((d, idx) => {
              const sc = (ui.modalDrillScores || {})[idx];
              const isActive = idx === curDrillIdx;
              const badge = sc ? ` ✓${sc.overall}%` : '';
              return `<button type="button" class="btn ${isActive ? 'btn-coral' : sc ? 'btn-primary' : 'btn-secondary'} btn-sm" data-modal-drill-idx="${idx}" style="padding:4px 9px; font-size:12px;">Câu ${idx + 1}${d.isCore ? ' ★' : ''}${badge}</button>`;
            })
            .join('')}
        </div>

        <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; justify-content:center;">
          <span class="chip chip-coral">${esc(curDrill.tag || (curDrill.isCore ? 'Trọng tâm ★' : 'Mở rộng'))}</span>
          <span class="chip chip-navy">Đã chấm: ${scoredCount} / ${drills.length} câu</span>
        </div>

        <div class="hanzi-chip-lg" style="font-size:21px; line-height:1.5; max-width:100%;">"${esc(curDrill.hanzi)}"</div>
        <div class="zh-pinyin" style="font-size:14px;">${esc(curDrill.pinyin)}</div>
        <p style="font-size:13.5px; color:var(--ink-secondary); margin:0;">${esc(curDrill.vi)}</p>
        <div style="font-size:12px; color:var(--ink-muted);">Trọng tâm bài: ${esc(dayObj.focus)}</div>

        <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
          <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(curDrill.hanzi)}">🔊 Nghe mẫu</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(curDrill.hanzi)}">🐢 Nghe chậm</button>
          ${curDrill.isCore ? `<button type="button" class="btn btn-secondary btn-sm" id="modal-jump-struct-btn">🧩 Cấu trúc câu</button>` : ''}
          ${getLessonYouTubeVideo(ui.hskLevel, dayObj.day) ? `<button type="button" class="btn btn-secondary btn-sm" id="modal-jump-yt-step2-btn">🎬 Video giảng</button>` : ''}
        </div>

        <button type="button" class="mic-btn-main ${ui.modalListening ? 'listening' : ''}" id="modal-mic-btn">
          ${ui.modalListening ? STOP_SVG : MIC_SVG}
        </button>
        <p class="mic-hint">${ui.modalListening ? (ui.modalInterim ? `Đang nghe: "${esc(ui.modalInterim)}"` : 'Chị đọc câu trên vào Micro nhé!') : `Bấm Micro đọc câu ${curDrillIdx + 1}/${drills.length}`}</p>

        ${curDrill.isCore ? renderSentenceStructureCard(dayObj) : ''}

        ${renderLessonYouTubeCard(ui.hskLevel, dayObj.day)}

        <div class="custom-practice-row" style="width:100%; max-width:460px;">
          <input type="text" id="modal-text-input" class="text-input zh-hanzi" placeholder="Hoặc gõ câu chữ Hán / Pinyin..." value="${esc(ui.modalInterim)}" />
          <button type="button" class="btn btn-coral btn-sm" id="modal-text-submit">Chấm →</button>
        </div>

        ${
          activeScore
            ? `
              <div style="width:100%; display:flex; flex-direction:column; gap:10px; align-items:center;">
                <div class="score-ring ${activeScore.overall >= 80 ? 'good' : 'fair'}">${activeScore.overall}%</div>
                ${renderWordScoreStrip(activeScore.wordResults)}
              </div>
            `
            : ''
        }

        <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; width:100%; margin-top:4px;">
          <button type="button" class="btn btn-secondary btn-sm" id="modal-back-vocab-btn">← Xem lại ${allWords.length} từ</button>
          ${
            curDrillIdx < drills.length - 1
              ? `<button type="button" class="btn btn-primary btn-sm" id="modal-next-drill-btn">Câu tiếp theo (${curDrillIdx + 2}/${drills.length}) →</button>`
              : ''
          }
          <button type="button" class="btn btn-coral btn-sm" id="modal-finish-btn">✓ Hoàn thành Bài ${dayObj.day} (+80 XP) →</button>
        </div>
      </div>
    `;
  } else {
    const scoresArr = Object.values(ui.modalDrillScores || {}).map((s) => s.overall);
    const avgScore = scoresArr.length ? Math.round(scoresArr.reduce((a, b) => a + b, 0) / scoresArr.length) : 86;
    body.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:14px; align-items:center; text-align:center; padding:18px 0;">
        <div style="font-size:46px;">🎉</div>
        <h3 style="font-size:21px; color:var(--navy-900);">Chúc mừng chị hoàn thành Ngày ${dayObj.day}!</h3>
        <p style="font-size:14px; color:var(--ink-secondary);">Đã mở trọn <strong>${allWords.length} từ vựng</strong> · Luyện đạt <strong>${scoredCount}/${drills.length} câu đọc</strong>${scoresArr.length ? ` (TB ${avgScore}%)` : ''}. +80 XP đã cộng vào tiến độ!</p>
        <button type="button" class="btn btn-coral" id="modal-done-close-btn">Quay lại lộ trình →</button>
      </div>
    `;
  }

  stepper?.querySelectorAll('[data-modal-jump-step]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetStep = Number(el.dataset.modalJumpStep);
      if (Number.isFinite(targetStep)) {
        ui.modalStep = targetStep;
        renderLessonModal();
      }
    });
  });

  body.querySelectorAll('[data-modal-vpage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.modalVocabPage = Number(btn.dataset.modalVpage);
      ui.modalVocabSearch = '';
      renderLessonModal();
    });
  });

  document.getElementById('modal-vpage-next-btn')?.addEventListener('click', () => {
    ui.modalVocabPage = (ui.modalVocabPage || 0) + 1;
    renderLessonModal();
    const modalBody = document.getElementById('lesson-modal-body');
    if (modalBody) modalBody.scrollTop = 0;
  });

  const searchInput = document.getElementById('modal-vocab-search');
  if (searchInput) {
    searchInput.addEventListener('input', (ev) => {
      ui.modalVocabSearch = ev.target.value;
      const pos = ev.target.selectionStart || ui.modalVocabSearch.length;
      renderLessonModal();
      const restored = document.getElementById('modal-vocab-search');
      if (restored) {
        restored.focus();
        try { restored.setSelectionRange(pos, pos); } catch {}
      }
    });
  }

  document.getElementById('modal-next-btn')?.addEventListener('click', () => {
    ui.modalStep = 1;
    ui.modalScore = (ui.modalDrillScores || {})[curDrillIdx] || null;
    renderLessonModal();
    const modalBody = document.getElementById('lesson-modal-body');
    if (modalBody) modalBody.scrollTop = 0;
    const modalDialog = modalBody?.closest('.modal-card, .modal-sheet, .modal-dialog');
    if (modalDialog) modalDialog.scrollTop = 0;
    setTimeout(() => zhSpeechEngine.speak(curDrill.hanzi), 200);
  });

  document.getElementById('modal-back-vocab-btn')?.addEventListener('click', () => {
    ui.modalStep = 0;
    renderLessonModal();
  });

  body.querySelectorAll('[data-modal-drill-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.modalDrillIdx = Number(btn.dataset.modalDrillIdx);
      ui.modalInterim = '';
      ui.modalScore = (ui.modalDrillScores || {})[ui.modalDrillIdx] || null;
      renderLessonModal();
      const picked = drills[ui.modalDrillIdx];
      if (picked) setTimeout(() => zhSpeechEngine.speak(picked.hanzi), 180);
    });
  });

  document.getElementById('modal-next-drill-btn')?.addEventListener('click', () => {
    const nextIdx = Math.min(drills.length - 1, curDrillIdx + 1);
    ui.modalDrillIdx = nextIdx;
    ui.modalInterim = '';
    ui.modalScore = (ui.modalDrillScores || {})[nextIdx] || null;
    renderLessonModal();
    setTimeout(() => zhSpeechEngine.speak(drills[nextIdx].hanzi), 180);
  });

  document.getElementById('modal-jump-struct-btn')?.addEventListener('click', () => {
    const card = document.getElementById('modal-struct-card');
    if (card) {
      card.open = true;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  document.getElementById('modal-jump-yt-btn')?.addEventListener('click', () => {
    ui.modalStep = 1;
    ui.modalScore = (ui.modalDrillScores || {})[curDrillIdx] || null;
    renderLessonModal();
    setTimeout(() => {
      document.getElementById('modal-yt-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  });

  document.getElementById('modal-jump-yt-step2-btn')?.addEventListener('click', () => {
    document.getElementById('modal-yt-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  const playYt = () => {
    zhSpeechEngine.stopSpeaking();
    ui.modalVideoPlaying = true;
    renderLessonModal();
    setTimeout(() => {
      document.getElementById('modal-yt-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };
  document.getElementById('modal-yt-play-btn')?.addEventListener('click', playYt);
  document.getElementById('modal-yt-play-cta')?.addEventListener('click', playYt);
  document.getElementById('modal-yt-collapse-btn')?.addEventListener('click', () => {
    ui.modalVideoPlaying = false;
    renderLessonModal();
  });

  document.getElementById('modal-mic-btn')?.addEventListener('click', () => {
    if (ui.modalListening) {
      zhSpeechEngine.stopListening();
      ui.modalListening = false;
      renderLessonModal();
      return;
    }
    ui.modalListening = true;
    renderLessonModal();
    zhSpeechEngine.startListening({
      onInterim: (txt) => {
        ui.modalInterim = txt;
      },
      onResult: (r) => {
        ui.modalListening = false;
        const sc = scoreMandarinSpeech(curDrill.hanzi, r.alternatives, curDrill.pinyin);
        ui.modalScore = sc;
        ui.modalDrillScores = { ...(ui.modalDrillScores || {}), [curDrillIdx]: sc };
        ui.modalRecordingUrl = r.recordingUrl;
        if (sc.overall >= 80) playPassFanfare();
        renderLessonModal();
      },
      onError: (msg) => {
        ui.modalListening = false;
        showToast('Thông báo Micro', msg);
        renderLessonModal();
      },
      onEnd: () => {
        if (ui.modalListening) {
          ui.modalListening = false;
          renderLessonModal();
        }
      },
    });
  });

  document.getElementById('modal-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('modal-text-input')?.value?.trim();
    if (!val) return;
    const sc = scoreMandarinSpeech(curDrill.hanzi, [{ transcript: val, confidence: 0.92 }], curDrill.pinyin);
    ui.modalScore = sc;
    ui.modalDrillScores = { ...(ui.modalDrillScores || {}), [curDrillIdx]: sc };
    if (sc.overall >= 80) playPassFanfare();
    renderLessonModal();
  });

  document.getElementById('modal-finish-btn')?.addEventListener('click', () => {
    const scoresArr = Object.values(ui.modalDrillScores || {}).map((s) => s.overall);
    const avgScore = scoresArr.length ? Math.round(scoresArr.reduce((a, b) => a + b, 0) / scoresArr.length) : 86;
    zhStorage.markDayComplete(getDayDoneKey(dayObj.day), avgScore);
    playPassFanfare();
    ui.modalStep = 2;
    renderLessonModal();
    renderMain();
  });

  document.getElementById('modal-done-close-btn')?.addEventListener('click', closeLessonModal);
}

// ==================== RENDER CHÍNH & GẮN SỰ KIỆN ====================
function renderMain() {
  if (!mainEl) return;
  const st = zhStorage.getState();
  let html = '';

  if (ui.elsa.activeTool) {
    html = renderActiveToolZhRouter({
      activeTool: ui.elsa.activeTool,
      state: st,
      elsaUi: ui.elsa,
    });
  } else if (ui.tab === 'today') {
    html = renderTodayHubZhView({
      state: st,
      weeklyDays: zhStorage.getWeeklyActivityDays(),
      hskLevel: ui.hskLevel,
      missionTargets: {
        tone: getNextUnpassedPhoneme('zh', getActivePhonemeDrills()),
        roleplay: getNextUnpassedScenario('zh', getActiveScenarios()),
        grammar: getNextUnpassedGrammar('zh', ZH_GRAMMAR_TUTOR_LESSONS),
      },
    });
  } else if (ui.tab === 'learn') {
    html = renderLearnChaptersZhView({
      state: st,
      elsaUi: ui.elsa,
      hskLevel: ui.hskLevel,
      renderRoadmapView,
      renderVocabView,
    });
  } else if (ui.tab === 'tutors') {
    html = renderTutorsHubZhView({ state: st, elsaUi: ui.elsa });
  } else if (ui.tab === 'explore') {
    html = renderExploreHubZhView({ state: st, elsaUi: ui.elsa });
  } else if (ui.tab === 'progress') {
    html = renderProgressHubZhView({ state: st, elsaUi: ui.elsa });
  } else if (ui.tab === 'conversation') {
    html = renderConversationView();
  } else if (ui.tab === 'roadmap') {
    html = renderRoadmapView();
  } else if (ui.tab === 'pronunciation') {
    html = renderPronunciationView();
  } else if (ui.tab === 'vocab') {
    html = renderVocabView();
  } else if (ui.tab === 'reminders') {
    html = renderRemindersView();
  } else {
    html = renderTodayHubZhView({
      state: st,
      weeklyDays: zhStorage.getWeeklyActivityDays(),
      hskLevel: ui.hskLevel,
      missionTargets: {
        tone: getNextUnpassedPhoneme('zh', getActivePhonemeDrills()),
        roleplay: getNextUnpassedScenario('zh', getActiveScenarios()),
        grammar: getNextUnpassedGrammar('zh', ZH_GRAMMAR_TUTOR_LESSONS),
      },
    });
  }

  mainEl.innerHTML = html;
  updateChromeStats();
  bindViewHandlers();
}

function stopZhElsaTimersAndMic() {
  clearZhAutoAdvanceTimer();
  if (zhSaTimer) { clearInterval(zhSaTimer); zhSaTimer = null; }
  if (zhMtgTimer) { clearInterval(zhMtgTimer); zhMtgTimer = null; }
  ui.elsa.saListening = false;
  ui.elsa.dictListening = false;
  ui.elsa.videoListening = false;
  ui.elsa.shadowListening = false;
  ui.elsa.mtgRecording = false;
  ui.elsa.grammarListening = false;
  ui.elsa.studySetListening = false;
}

function switchTab(nextTab) {
  clearZhAutoAdvanceTimer();
  zhSpeechEngine.stopSpeaking();
  zhSpeechEngine.stopListening({ abort: true });
  stopZhElsaTimersAndMic();
  ui.elsa.activeTool = null;
  ui.tab = nextTab;
  ui.nativeListening = false;
  ui.nativeStopping = false;
  ui.classListening = false;
  ui.classStopping = false;
  ui.listenListening = false;
  ui.chatListening = false;
  ui.reflexListening = false;
  ui.gameListening = false;
  ui.studioListening = false;
  ui.vocabListening = false;
  renderMain();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openZhRoute(route) {
  if (!route) return;
  clearZhAutoAdvanceTimer();
  zhSpeechEngine.stopSpeaking();
  zhSpeechEngine.stopListening({ abort: true });
  stopZhElsaTimersAndMic();
  if (route.hskLevel) {
    const normalizedLv = normalizeHskLevel(route.hskLevel);
    ui.hskLevel = normalizedLv;
    try { localStorage.setItem('huaspeak_hsk_level', normalizedLv); } catch (_) {}
  }
  if (route.tool) {
    ui.elsa.activeTool = route.tool;
    if (route.tool === 'grammar-tutor' && typeof route.idx === 'number') {
      ui.elsa.grammarIdx = route.idx % ZH_GRAMMAR_TUTOR_LESSONS.length;
      ui.elsa.grammarScore = null;
    } else if (route.tool === 'short-videos' && typeof route.idx === 'number') {
      ui.elsa.videoIdx = route.idx % ZH_SHORT_VIDEO_CLIPS.length;
      ui.elsa.videoScore = null;
    } else if (route.tool === 'shadowing' && typeof route.idx === 'number') {
      ui.elsa.shadowIdx = route.idx % ZH_SHADOWING_PACKS.length;
      ui.elsa.shadowScore = null;
    } else if (route.tool === 'speech-analyzer' && typeof route.idx === 'number') {
      ui.elsa.saPromptIdx = route.idx % ZH_SPEECH_ANALYZER_PROMPTS.length;
    }
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  ui.elsa.activeTool = null;
  if (route.tab === 'conversation') {
    ui.tab = 'conversation';
    if (route.mode) ui.convSubMode = route.mode;
    if (route.scenarioId && route.mode === 'scenarios') {
      startScenario(route.scenarioId);
      return;
    }
    if (route.mode === 'daily-native') ensureDailyNativeReady();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (route.tab === 'pronunciation') {
    if (route.drillId) {
      ui.activeDrillId = route.drillId;
      ui.activePhraseIdx = typeof route.phraseIdx === 'number' ? route.phraseIdx : 0;
      ui.customPhrase = '';
      ui.studioScore = null;
    }
    ui.tab = 'pronunciation';
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (route.tab === 'pronunciation' || route.tab === 'vocab' || route.tab === 'learn' || route.tab === 'roadmap') {
    if (route.tab === 'vocab') {
      ui.elsa.learnSubMode = 'vocab';
      switchTab('learn');
    } else {
      switchTab(route.tab);
    }
  }
}

function openZhJourneyModal() {
  const modal = document.getElementById('zh-journey-modal');
  const body = document.getElementById('zh-journey-modal-body');
  if (!modal || !body) return;
  const journey = computeHSKJourney(zhStorage.getState());
  body.innerHTML = renderHskJourneyModalHtml(journey);
  modal.classList.remove('hidden');
  document.getElementById('close-zh-journey-modal')?.addEventListener('click', closeZhJourneyModal);
  document.getElementById('ack-zh-journey-modal')?.addEventListener('click', closeZhJourneyModal);
}

function closeZhJourneyModal() {
  document.getElementById('zh-journey-modal')?.classList.add('hidden');
}

function openZhVoiceStudioModal() {
  const modal = document.getElementById('zh-voice-studio-modal');
  const body = document.getElementById('zh-voice-studio-modal-body');
  if (!modal || !body) return;

  const renderModal = () => {
    const st = zhStorage.getState();
    const voices = zhSpeechEngine.getMandarinVoices();
    const activeVoice = zhSpeechEngine.getSelectedVoice();
    body.innerHTML = renderVoiceStudioZhModalHtml({
      state: st,
      voices,
      activeVoice,
      voiceLabel: zhSpeechEngine.getBestVoiceLabel(),
    });

    document.getElementById('close-zh-voice-modal')?.addEventListener('click', closeZhVoiceStudioModal);

    body.querySelectorAll('[data-pick-zh-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const presetId = btn.dataset.pickZhPreset;
        const preset = zhSpeechEngine.applyVoicePreset(presetId);
        zhStorage.updateProfile({
          voicePreset: preset.id,
          speechRate: preset.rate,
          speechPitch: preset.pitch,
          openaiVoice: preset.openaiVoice,
          geminiTtsVoice: preset.geminiVoice,
        });
        syncSpeechConfig();
        renderModal();
        zhSpeechEngine.speak('你好！今天我们一起轻松地练习中文吧。');
      });
    });

    const rateSlider = document.getElementById('zvs-rate-slider');
    const rateVal = document.getElementById('zvs-rate-val');
    rateSlider?.addEventListener('input', () => {
      const v = Number(rateSlider.value);
      if (rateVal) rateVal.textContent = `${v.toFixed(2)}x`;
      zhStorage.updateProfile({ speechRate: v });
      syncSpeechConfig();
    });

    const pitchSlider = document.getElementById('zvs-pitch-slider');
    const pitchVal = document.getElementById('zvs-pitch-val');
    pitchSlider?.addEventListener('input', () => {
      const v = Number(pitchSlider.value);
      if (pitchVal) pitchVal.textContent = v.toFixed(2);
      zhStorage.updateProfile({ speechPitch: v });
      syncSpeechConfig();
    });

    document.getElementById('zvs-device-voice')?.addEventListener('change', (e) => {
      zhStorage.updateProfile({ preferredVoiceURI: e.target.value });
      syncSpeechConfig();
      updateChromeStats();
    });

    document.getElementById('zvs-provider')?.addEventListener('change', (e) => {
      zhStorage.updateProfile({ aiTtsProvider: e.target.value });
      syncSpeechConfig();
      renderModal();
    });

    const saveStudioFields = () => {
      const provider = document.getElementById('zvs-provider')?.value || zhStorage.getState().profile.aiTtsProvider || 'browser';
      const geminiTtsVoice = document.getElementById('zvs-gemini-voice')?.value || zhStorage.getState().profile.geminiTtsVoice || 'Aoede';
      const geminiApiKey = document.getElementById('zvs-gemini-key')?.value?.trim();
      const openaiVoice = document.getElementById('zvs-oai-voice')?.value || zhStorage.getState().profile.openaiVoice || 'sage';
      const openaiApiKey = document.getElementById('zvs-oai-key')?.value?.trim();
      const elevenLabsVoice = document.getElementById('zvs-el-voice')?.value || zhStorage.getState().profile.elevenLabsVoice || 'EXAVITQu4vr4xnSDxMaL';
      const elevenLabsApiKey = document.getElementById('zvs-el-key')?.value?.trim();
      const patch = { aiTtsProvider: provider, geminiTtsVoice, openaiVoice, elevenLabsVoice };
      if (geminiApiKey !== undefined) patch.geminiApiKey = geminiApiKey;
      if (openaiApiKey !== undefined) patch.openaiApiKey = openaiApiKey;
      if (elevenLabsApiKey !== undefined) patch.elevenLabsApiKey = elevenLabsApiKey;
      zhStorage.updateProfile(patch);
      zhSpeechEngine._geminiCooldownUntil = 0;
      syncSpeechConfig();
      updateChromeStats();
    };

    document.getElementById('zvs-audition-btn')?.addEventListener('click', async () => {
      saveStudioFields();
      const prov = zhStorage.getState().profile?.aiTtsProvider || 'browser';
      if (prov === 'gemini' || prov === 'openai' || prov === 'elevenlabs') {
        zhSpeechEngine.lastAiTtsStatus = null;
        const lbl =
          prov === 'gemini'
            ? `Gemini 2.5 · ${zhSpeechEngine.geminiVoice}`
            : prov === 'elevenlabs'
              ? 'ElevenLabs Studio'
              : `OpenAI HD · ${zhSpeechEngine.openaiVoice}`;
        showToast('⏳ Đang tải giọng AI Tiếng Trung...', lbl);
      }
      await zhSpeechEngine.speak('你好！今天我们一起轻松地练习中文吧，发音清晰又自然。', { forceRetry: true });
      const stTts = zhSpeechEngine.lastAiTtsStatus;
      if ((prov === 'gemini' || prov === 'openai' || prov === 'elevenlabs') && stTts) {
        const name = prov === 'gemini' ? 'Gemini Studio' : prov === 'elevenlabs' ? 'ElevenLabs Studio' : 'OpenAI HD';
        if (stTts.ok) {
          showToast(`✅ Đang phát giọng ${name} (${stTts.voice})!`, 'Âm thanh iOS đã mở khóa thành công.');
        } else {
          showToast(`⚠️ ${name} chưa phát được`, `${stTts.error || 'Lỗi API'} → Đang tạm dùng giọng thiết bị.`);
        }
      }
    });

    document.getElementById('zvs-save-btn')?.addEventListener('click', () => {
      saveStudioFields();
      closeZhVoiceStudioModal();
      renderMain();
      showToast('🎙 Đã lưu cấu hình Giọng Tiếng Trung trầm ấm!', zhSpeechEngine.getBestVoiceLabel());
    });
  };

  renderModal();
  modal.classList.remove('hidden');
}

function closeZhVoiceStudioModal() {
  document.getElementById('zh-voice-studio-modal')?.classList.add('hidden');
}

function bindZhElsaHandlers() {
  document.getElementById('open-zh-journey-modal-btn')?.addEventListener('click', openZhJourneyModal);

  // Custom Roleplay launcher
  document.getElementById('zh-launch-custom-rp-btn')?.addEventListener('click', () => {
    const topicVal = (document.getElementById('zh-custom-rp-topic')?.value || '').trim();
    const partnerVal = (document.getElementById('zh-custom-rp-partner')?.value || 'Bạn bản xứ Trung Quốc').trim();
    if (!topicVal) {
      showToast('Chị nhập chủ đề muốn nhập vai nhé!', 'Ví dụ: Đặt bàn ăn lẩu Tứ Xuyên, trả giá mua đồ ở chợ...');
      return;
    }
    zhStorage.addCustomRoleplay({ topic: topicVal, partner: partnerVal });
    ui.elsa.customRoleplayOpen = false;
    const customId = `zh-custom-rp-${Date.now()}`;
    const list = getActiveScenarios();
    list.unshift({
      id: customId,
      title: topicVal,
      subtitle: `Nhập vai tự do cùng ${partnerVal}`,
      level: getHskTag(),
      isFreeTalk: true,
      opener: {
        hanzi: `你好！今天我们来聊聊“${topicVal}”吧，你先说说你的想法？`,
        pinyin: `Nǐ hǎo! Jīntiān wǒmen lái liáo liao "${topicVal}" ba, nǐ xiān shuōshuo nǐ de xiǎngfǎ?`,
        vi: `Chào chị! Hôm nay mình cùng nhập vai "${topicVal}" nhé, chị nói trước ý của chị đi!`,
      },
      turns: [],
    });
    ui.elsa.activeTool = null;
    ui.tab = 'conversation';
    ui.convSubMode = 'scenarios';
    startScenario(customId);
    showToast('🎭 Đã mở tình huống nhập vai riêng!', 'Cô Linh đang chờ chị mở lời bằng tiếng Trung.');
  });

  // 1. Speech Analyzer (5 trục tiếng Trung)
  const saInput = document.getElementById('zh-sa-transcript-input');
  saInput?.addEventListener('input', () => {
    ui.elsa.saTranscript = saInput.value;
  });

  const runZhSaAnalyze = (overrideText = null) => {
    const txt = (
      overrideText !== null
        ? overrideText
        : document.getElementById('zh-sa-transcript-input')?.value || ui.elsa.saTranscript || ''
    ).trim();
    if (!txt) {
      showToast('Chưa có câu tiếng Trung để chấm!', 'Chị bấm Mic nói 15–30 giây hoặc gõ chữ Hán vào ô nhé.');
      return;
    }
    const promptObj = ZH_SPEECH_ANALYZER_PROMPTS[ui.elsa.saPromptIdx || 0];
    const report = analyzeMandarinFreeSpeech(txt, ui.elsa.saElapsedSec || 18, promptObj);
    ui.elsa.saTranscript = txt;
    ui.elsa.saResult = report;
    zhStorage.recordSpeechAnalysis(report);
    playPassFanfare();
    showToast(`🧠 Đã chấm 5 trục: ${report.overall}% · ${report.hsk}`, '+45 XP & +6 💎 đã cập nhật vào Tiến độ!');
    renderMain();
  };

  document.getElementById('zh-sa-mic-btn')?.addEventListener('click', () => {
    if (ui.elsa.saListening) {
      if (ui.elsa.saStopping) {
        ui.elsa.saStopping = false;
        ui.elsa.saListening = false;
        if (zhSaTimer) { clearInterval(zhSaTimer); zhSaTimer = null; }
        zhSpeechEngine.stopListening({ abort: true });
        renderMain();
        return;
      }
      ui.elsa.saStopping = true;
      const cap = document.querySelector('.elsa-mic-caption');
      if (cap) cap.textContent = '⚡ Đang nhận diện & chấm 5 trục...';
      if (zhSaTimer) { clearInterval(zhSaTimer); zhSaTimer = null; }
      zhSpeechEngine.stopListening();
      return;
    }
    zhSpeechEngine.stopSpeaking();
    ui.elsa.saListening = true;
    ui.elsa.saStopping = false;
    ui.elsa.saStartTs = Date.now();
    ui.elsa.saElapsedSec = 0;
    const baseText = (document.getElementById('zh-sa-transcript-input')?.value || ui.elsa.saTranscript || '').trim();
    ui.elsa.saTranscript = baseText;

    // Khởi động Micro ĐỒNG BỘ trước khi renderMain() để iOS Safari không mất user gesture!
    const started = zhSpeechEngine.startListening({
      fastMode: true,
      silenceMs: 3500,
      onInterim: (txt) => {
        const merged = [baseText, txt].filter(Boolean).join(' ').trim();
        const box = document.getElementById('zh-sa-transcript-input');
        if (box) box.value = merged;
        const cap = document.querySelector('.elsa-mic-caption');
        if (cap) cap.textContent = `🎙 Đang nghe: "${txt.slice(-34)}"`;
      },
      onResult: (r) => {
        if (zhSaTimer) { clearInterval(zhSaTimer); zhSaTimer = null; }
        ui.elsa.saListening = false;
        ui.elsa.saStopping = false;
        const spoken = String(r?.transcript || '').trim();
        if (spoken) {
          const merged = [baseText, spoken].filter(Boolean).join(' ').trim();
          ui.elsa.saTranscript = merged;
          runZhSaAnalyze(merged);
          return;
        }
        renderMain();
      },
      onError: (msg) => {
        if (zhSaTimer) { clearInterval(zhSaTimer); zhSaTimer = null; }
        ui.elsa.saListening = false;
        ui.elsa.saStopping = false;
        showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        if (zhSaTimer) { clearInterval(zhSaTimer); zhSaTimer = null; }
        const wasListening = ui.elsa.saListening || ui.elsa.saStopping;
        ui.elsa.saListening = false;
        ui.elsa.saStopping = false;
        if (wasListening) renderMain();
      },
    });

    if (!started) {
      ui.elsa.saListening = false;
      return;
    }

    if (zhSaTimer) clearInterval(zhSaTimer);
    zhSaTimer = setInterval(() => {
      ui.elsa.saElapsedSec = Math.round((Date.now() - ui.elsa.saStartTs) / 1000);
      const cap = document.querySelector('.elsa-mic-caption');
      if (cap && ui.elsa.saListening && !ui.elsa.saStopping) {
        const m = String(Math.floor(ui.elsa.saElapsedSec / 60)).padStart(2, '0');
        const s = String(ui.elsa.saElapsedSec % 60).padStart(2, '0');
        cap.textContent = `🔴 Đang ghi âm (${m}:${s}) — Bấm lần nữa để chấm ngay`;
      }
    }, 1000);
    renderMain();
  });

  document.getElementById('zh-sa-analyze-btn')?.addEventListener('click', () => runZhSaAnalyze());

  // 2. Từ điển Phát âm Hán – Việt
  const runZhDict = (override = null) => {
    const inp = document.getElementById('zh-dict-search-input');
    const q = (override !== null ? override : inp?.value || ui.elsa.dictQuery || '').trim();
    if (!q) return;
    ui.elsa.dictQuery = q;
    ui.elsa.dictScore = null;
    const entry = lookupChineseDictionaryTerm(q, getActiveAllVocab());
    ui.elsa.dictEntry = entry;
    renderMain();
    if (entry?.hanzi) zhSpeechEngine.speak(entry.hanzi, { rate: 0.88 });
  };

  document.getElementById('zh-dict-search-btn')?.addEventListener('click', () => runZhDict());
  document.getElementById('zh-dict-search-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); runZhDict(); }
  });
  document.querySelectorAll('[data-zh-dict-quick]').forEach((btn) => {
    btn.addEventListener('click', () => runZhDict(btn.dataset.zhDictQuick));
  });

  document.getElementById('zh-dict-mic-btn')?.addEventListener('click', () => {
    const entry = ui.elsa.dictEntry;
    if (!entry?.hanzi) return;
    if (ui.elsa.dictListening) {
      zhSpeechEngine.stopListening();
      return;
    }
    zhSpeechEngine.stopSpeaking();
    ui.elsa.dictListening = true;
    const started = zhSpeechEngine.startListening({
      fastMode: true,
      silenceMs: 2800,
      onResult: (r) => {
        const res = scoreMandarinSpeech(entry.hanzi, r.alternatives, entry.pinyin || '');
        ui.elsa.dictScore = res;
        ui.elsa.dictListening = false;
        zhStorage.recordSkillScore('pronunciation', res.overall);
        zhStorage.addProgress({ xp: 15, minutes: 0.5, score: res.overall, spokenTurns: 1 });
        if (res.overall >= 72) playPassFanfare();
        renderMain();
      },
      onError: (msg) => { ui.elsa.dictListening = false; showToast('Thông báo Micro', msg); renderMain(); },
      onEnd: () => { if (ui.elsa.dictListening) { ui.elsa.dictListening = false; renderMain(); } },
    });
    if (!started) ui.elsa.dictListening = false;
    renderMain();
  });

  // 3. Video Ngắn (Short Videos)
  document.getElementById('zh-video-mic-btn')?.addEventListener('click', () => {
    const clip = ZH_SHORT_VIDEO_CLIPS[ui.elsa.videoIdx || 0];
    if (!clip) return;
    if (ui.elsa.videoListening) {
      zhSpeechEngine.stopListening();
      return;
    }
    zhSpeechEngine.stopSpeaking();
    ui.elsa.videoListening = true;
    const started = zhSpeechEngine.startListening({
      fastMode: true,
      silenceMs: 2800,
      onResult: (r) => {
        const res = scoreMandarinSpeech(clip.targetPhrase, r.alternatives, clip.pinyin || '');
        ui.elsa.videoScore = res;
        ui.elsa.videoListening = false;
        zhStorage.recordSkillScore('intonation', res.overall);
        zhStorage.addProgress({ xp: 25, minutes: 1, score: res.overall, spokenTurns: 1 });
        if (res.overall >= 72) playPassFanfare();
        renderMain();
      },
      onError: (msg) => { ui.elsa.videoListening = false; showToast('Thông báo Micro', msg); renderMain(); },
      onEnd: () => { if (ui.elsa.videoListening) { ui.elsa.videoListening = false; renderMain(); } },
    });
    if (!started) ui.elsa.videoListening = false;
    renderMain();
  });

  // 4. Shadowing Nhại giọng Bắc Kinh (Infinite Continuous Topics)
  const getCurrentZhShadowCtx = () => {
    const ctx = getActiveShadowingTopic('zh', ui.elsa.shadowTopicId);
    const sentences = ctx.topic.sentences || ZH_SHADOWING_PACKS;
    const idx = Math.max(0, Math.min(sentences.length - 1, ui.elsa.shadowIdx || 0));
    const item = sentences[idx] || sentences[0];
    return { ...ctx, sentences, idx, item };
  };

  const triggerAdvanceZhShadowTopic = async () => {
    if (ui.elsa.shadowGenerating) return;
    const { topic } = getCurrentZhShadowCtx();
    ui.elsa.shadowGenerating = true;
    renderMain();
    try {
      const res = await advanceOrCreateNextTopic('zh', topic.id);
      ui.elsa.shadowTopicId = res.topic.id;
      ui.elsa.shadowIdx = 0;
      ui.elsa.shadowScore = null;
      showToast('🎉 Chủ đề Shadowing mới', res.message);
    } catch {
      showToast('Thông báo', 'Chưa mở được chủ đề mới, chị Vi thử bấm lại nhé.');
    } finally {
      ui.elsa.shadowGenerating = false;
      renderMain();
    }
  };

  document.querySelectorAll('[data-zh-shadow-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.zhShadowTopic;
      if (!tid) return;
      ui.elsa.shadowTopicId = tid;
      selectShadowingTopic('zh', tid);
      ui.elsa.shadowIdx = 0;
      ui.elsa.shadowScore = null;
      renderMain();
    });
  });

  document.getElementById('zh-shadow-add-topic-btn')?.addEventListener('click', triggerAdvanceZhShadowTopic);
  document.getElementById('zh-shadow-advance-topic-btn')?.addEventListener('click', triggerAdvanceZhShadowTopic);

  document.getElementById('zh-shadow-custom-toggle-btn')?.addEventListener('click', () => {
    ui.elsa.shadowCustomOpen = !ui.elsa.shadowCustomOpen;
    renderMain();
  });

  const handleCustomZhShadowSubmit = async () => {
    const input = document.getElementById('zh-shadow-custom-input');
    const customPrompt = (input?.value || '').trim();
    if (!customPrompt) {
      showToast('Nhập chủ đề muốn tạo', 'VD: Đi khám bệnh, Đặt trà sữa, Họp với sếp Trung...');
      return;
    }
    if (ui.elsa.shadowGenerating) return;
    ui.elsa.shadowGenerating = true;
    renderMain();
    try {
      const res = await generateNewShadowingTopic('zh', customPrompt);
      ui.elsa.shadowTopicId = res.topic.id;
      ui.elsa.shadowIdx = 0;
      ui.elsa.shadowScore = null;
      ui.elsa.shadowCustomOpen = false;
      showToast('✨ Đã tạo chủ đề mới!', `${res.topic.icon} ${res.topic.title} (6 câu luyện ngay)`);
    } catch {
      showToast('Thông báo', 'Chưa tạo được chủ đề lúc này, chị Vi thử lại nhé.');
    } finally {
      ui.elsa.shadowGenerating = false;
      renderMain();
    }
  };
  document.getElementById('zh-shadow-custom-submit-btn')?.addEventListener('click', handleCustomZhShadowSubmit);
  document.getElementById('zh-shadow-custom-input')?.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') handleCustomZhShadowSubmit();
  });

  document.getElementById('zh-shadow-play-btn')?.addEventListener('click', () => {
    const { item } = getCurrentZhShadowCtx();
    if (item) zhSpeechEngine.speak(item.text, { rate: ui.elsa.shadowSpeed || 0.92 });
  });
  document.getElementById('zh-shadow-next-btn')?.addEventListener('click', async () => {
    const { sentences, idx } = getCurrentZhShadowCtx();
    if (idx < sentences.length - 1) {
      ui.elsa.shadowIdx = idx + 1;
      ui.elsa.shadowScore = null;
      renderMain();
    } else {
      await triggerAdvanceZhShadowTopic();
    }
  });
  document.getElementById('zh-shadow-mic-btn')?.addEventListener('click', () => {
    const { topic, item } = getCurrentZhShadowCtx();
    if (!item) return;
    if (ui.elsa.shadowListening) {
      zhSpeechEngine.stopListening();
      return;
    }
    zhSpeechEngine.stopSpeaking();
    ui.elsa.shadowListening = true;
    const started = zhSpeechEngine.startListening({
      fastMode: true,
      silenceMs: 2800,
      onResult: (r) => {
        const res = scoreMandarinSpeech(item.text, r.alternatives, item.pinyin || '');
        ui.elsa.shadowScore = res;
        ui.elsa.shadowListening = false;
        const { topicJustCompleted } = markShadowSentencePracticed('zh', item.id, topic.id);
        zhStorage.recordSkillScore('fluency', res.overall);
        zhStorage.recordSkillScore('intonation', res.overall);
        zhStorage.addProgress({ xp: 25, minutes: 1, score: res.overall, spokenTurns: 1 });
        if (res.overall >= 80) playComboChime(2);
        else if (res.overall >= 72) playPassFanfare();
        if (topicJustCompleted) {
          showToast(`🎉 Xong chủ đề ${topic.title}!`, 'Bấm "Mở ngay chủ đề mới ›" để luyện tiếp không gián đoạn.');
        }
        renderMain();
      },
      onError: (msg) => { ui.elsa.shadowListening = false; showToast('Thông báo Micro', msg); renderMain(); },
      onEnd: () => { if (ui.elsa.shadowListening) { ui.elsa.shadowListening = false; renderMain(); } },
    });
    if (!started) ui.elsa.shadowListening = false;
    renderMain();
  });

  // 5. Ghi âm hội thoại & phân tích
  const startZhMtgSegment = () => {
    if (!ui.elsa.mtgRecording) return;
    zhSpeechEngine.startListening({
      fastMode: true,
      silenceMs: 2800,
      onInterim: (txt) => {
        ui.elsa.mtgInterim = txt;
        const log = document.querySelector('.elsa-meeting-log');
        if (log) {
          let el = log.querySelector('.elsa-log-item.interim');
          if (!el) {
            el = document.createElement('div');
            el.className = 'elsa-log-item interim';
            log.appendChild(el);
          }
          el.innerHTML = `<span>...</span><p class="zh-hanzi">${esc(txt)}</p>`;
          log.scrollTop = log.scrollHeight;
        }
      },
      onResult: (r) => {
        if (r?.transcript?.trim()) {
          const sec = Math.max(0, Math.round((Date.now() - (ui.elsa.mtgStartTs || Date.now())) / 1000));
          const ts = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
          ui.elsa.mtgEntries.push({ ts, text: r.transcript.trim() });
        }
        ui.elsa.mtgInterim = '';
        if (ui.elsa.mtgRecording) {
          renderMain();
          setTimeout(() => startZhMtgSegment(), 220);
        } else {
          renderMain();
        }
      },
      onError: () => {
        if (zhMtgTimer) { clearInterval(zhMtgTimer); zhMtgTimer = null; }
        ui.elsa.mtgRecording = false;
        ui.elsa.mtgInterim = '';
        renderMain();
      },
      onEnd: () => {
        if (!ui.elsa.mtgRecording) renderMain();
      },
    });
  };

  document.getElementById('zh-mtg-toggle-btn')?.addEventListener('click', () => {
    if (ui.elsa.mtgRecording) {
      ui.elsa.mtgRecording = false;
      zhSpeechEngine.stopListening();
      if (zhMtgTimer) { clearInterval(zhMtgTimer); zhMtgTimer = null; }
      return;
    }
    zhSpeechEngine.stopSpeaking();
    ui.elsa.mtgRecording = true;
    ui.elsa.mtgStartTs = Date.now() - (ui.elsa.mtgElapsedSec || 0) * 1000;
    startZhMtgSegment();
    if (zhMtgTimer) clearInterval(zhMtgTimer);
    zhMtgTimer = setInterval(() => {
      ui.elsa.mtgElapsedSec = Math.round((Date.now() - ui.elsa.mtgStartTs) / 1000);
      const clk = document.querySelector('.elsa-meeting-clock');
      if (clk) {
        const m = String(Math.floor(ui.elsa.mtgElapsedSec / 60)).padStart(2, '0');
        const s = String(ui.elsa.mtgElapsedSec % 60).padStart(2, '0');
        clk.textContent = `${m}:${s}`;
      }
    }, 1000);
    renderMain();
  });

  document.getElementById('zh-mtg-add-line-btn')?.addEventListener('click', () => {
    const inp = document.getElementById('zh-mtg-manual-line');
    const txt = (inp?.value || '').trim();
    if (!txt) return;
    const sec = ui.elsa.mtgElapsedSec || ui.elsa.mtgEntries.length * 12;
    const ts = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    ui.elsa.mtgEntries.push({ ts, text: txt });
    ui.elsa.mtgElapsedSec = Math.max(ui.elsa.mtgElapsedSec, sec + 8);
    renderMain();
  });

  document.getElementById('zh-mtg-analyze-btn')?.addEventListener('click', () => {
    if (ui.elsa.mtgRecording) {
      ui.elsa.mtgRecording = false;
      zhSpeechEngine.stopListening();
      if (zhMtgTimer) { clearInterval(zhMtgTimer); zhMtgTimer = null; }
    }
    if (!ui.elsa.mtgEntries.length) {
      showToast('Chưa có câu tiếng Trung nào!', 'Chị bấm ghi âm hoặc thêm 1 câu tiếng Trung rồi bấm Phân tích nhé.');
      return;
    }
    const report = analyzeMandarinMeeting(ui.elsa.mtgEntries, ui.elsa.mtgElapsedSec || 35);
    ui.elsa.mtgReport = report;
    zhStorage.saveMeetingRecord(report);
    playPassFanfare();
    showToast(`🎧 Báo cáo hội thoại hoàn tất (${report.overall}%)`, '+55 XP & +8 💎 đã lưu!');
    renderMain();
  });

  document.getElementById('zh-mtg-clear-btn')?.addEventListener('click', () => {
    ui.elsa.mtgRecording = false;
    zhSpeechEngine.stopListening({ abort: true });
    if (zhMtgTimer) { clearInterval(zhMtgTimer); zhMtgTimer = null; }
    ui.elsa.mtgEntries = [];
    ui.elsa.mtgInterim = '';
    ui.elsa.mtgElapsedSec = 0;
    ui.elsa.mtgReport = null;
    renderMain();
  });

  // 6. Gia sư Ngữ pháp nói (HSK 3-4)
  document.getElementById('zh-grammar-next-btn')?.addEventListener('click', () => {
    ui.elsa.grammarIdx = ((ui.elsa.grammarIdx || 0) + 1) % ZH_GRAMMAR_TUTOR_LESSONS.length;
    ui.elsa.grammarScore = null;
    renderMain();
  });

  document.getElementById('zh-grammar-mic-btn')?.addEventListener('click', () => {
    const item = ZH_GRAMMAR_TUTOR_LESSONS[ui.elsa.grammarIdx || 0];
    if (!item) return;
    if (ui.elsa.grammarListening) {
      zhSpeechEngine.stopListening();
      return;
    }
    zhSpeechEngine.stopSpeaking();
    ui.elsa.grammarListening = true;
    const started = zhSpeechEngine.startListening({
      fastMode: true,
      silenceMs: 2800,
      onResult: (r) => {
        const res = scoreMandarinSpeech(item.correctSentence, r.alternatives, item.pinyin || '');
        ui.elsa.grammarScore = res;
        ui.elsa.grammarListening = false;
        if (res.overall >= 72) {
          const { roundCount } = markGrammarPassed('zh', item.id);
          const nextG = getNextUnpassedGrammar('zh', ZH_GRAMMAR_TUTOR_LESSONS, { afterIdx: ui.elsa.grammarIdx || 0 });
          zhStorage.markGrammarDone(item.id, res.overall);
          playPassFanfare();
          showToast(`📐 Đạt ${res.overall}% (${roundCount} câu hôm nay)!`, `Tự chuyển sang bài mới: ${nextG.lesson.title}`);
          clearZhAutoAdvanceTimer();
          zhAutoAdvanceTimer = setTimeout(() => {
            if (ui.elsa.activeTool !== 'grammar-tutor') return;
            ui.elsa.grammarIdx = nextG.idx;
            ui.elsa.grammarScore = null;
            renderMain();
          }, 1800);
        } else {
          zhStorage.recordSkillScore('grammar', res.overall);
        }
        renderMain();
      },
      onError: (msg) => { ui.elsa.grammarListening = false; showToast('Thông báo Micro', msg); renderMain(); },
      onEnd: () => { if (ui.elsa.grammarListening) { ui.elsa.grammarListening = false; renderMain(); } },
    });
    if (!started) ui.elsa.grammarListening = false;
    renderMain();
  });

  // 7. Study Set Runner
  document.getElementById('zh-studyset-next-btn')?.addEventListener('click', () => {
    const setObj = ZH_STUDY_SETS.find((s) => s.id === ui.elsa.activeStudySetId) || ZH_STUDY_SETS[0];
    ui.elsa.studySetPhraseIdx = ((ui.elsa.studySetPhraseIdx || 0) + 1) % setObj.phrases.length;
    ui.elsa.studySetScore = null;
    renderMain();
  });

  document.getElementById('zh-studyset-mic-btn')?.addEventListener('click', () => {
    const setObj = ZH_STUDY_SETS.find((s) => s.id === ui.elsa.activeStudySetId) || ZH_STUDY_SETS[0];
    const phrase = setObj.phrases[ui.elsa.studySetPhraseIdx || 0];
    if (!phrase) return;
    if (ui.elsa.studySetListening) {
      zhSpeechEngine.stopListening();
      return;
    }
    zhSpeechEngine.stopSpeaking();
    ui.elsa.studySetListening = true;
    const started = zhSpeechEngine.startListening({
      fastMode: true,
      silenceMs: 2800,
      onResult: (r) => {
        const res = scoreMandarinSpeech(phrase.text, r.alternatives, phrase.pinyin || '');
        ui.elsa.studySetScore = res;
        ui.elsa.studySetListening = false;
        zhStorage.recordSkillScore('pronunciation', res.overall);
        zhStorage.addProgress({ xp: 20, minutes: 0.8, score: res.overall, spokenTurns: 1 });
        if (res.overall >= 72) playPassFanfare();
        renderMain();
      },
      onError: (msg) => { ui.elsa.studySetListening = false; showToast('Thông báo Micro', msg); renderMain(); },
      onEnd: () => { if (ui.elsa.studySetListening) { ui.elsa.studySetListening = false; renderMain(); } },
    });
    if (!started) ui.elsa.studySetListening = false;
    renderMain();
  });
}

function bindViewHandlers() {
  bindZhElsaHandlers();
  // Bật/tắt Pinyin toàn trang
  document.getElementById('toggle-global-pinyin-btn')?.addEventListener('click', () => {
    const cur = zhStorage.getState().profile.showPinyin;
    zhStorage.updateProfile({ showPinyin: !cur });
    syncSpeechConfig();
    renderMain();
  });

  // Giao tiếp Bản xứ Mỗi ngày
  document.getElementById('native-toggle-handsfree-btn')?.addEventListener('click', () => {
    const cur = zhStorage.getState().profile.handsFreeMode !== false;
    zhStorage.updateProfile({ handsFreeMode: !cur });
    renderMain();
    showToast(
      !cur ? '📞 Đã bật Tám chuyện rảnh tay!' : 'Đã tắt tự bật Micro',
      !cur
        ? 'Sau khi Cô Linh nói xong, Micro sẽ tự mở để chị trò chuyện liền mạch như gọi điện.'
        : 'Chị tự bấm nút Micro khi muốn nói.'
    );
  });

  document.getElementById('native-inline-gemini-save')?.addEventListener('click', () => {
    const val = document.getElementById('native-inline-gemini-input')?.value?.trim();
    if (!val) {
      showToast('Chưa có mã AI', 'Chị dán mã Gemini API Key (bắt đầu bằng AIza...) vào ô rồi bấm Lưu nhé!');
      return;
    }
    zhStorage.updateProfile({ geminiApiKey: val });
    resetZhTeacherCooldown();
    renderMain();
    showToast('✨ Đã bật AI Người thật 100%!', 'Từ câu tiếp theo Cô Linh sẽ ứng biến sống động như người Bắc Kinh thật!');
  });

  document.getElementById('native-toggle-blind-btn')?.addEventListener('click', () => {
    ui.nativeBlindMode = !ui.nativeBlindMode;
    renderMain();
  });

  document.getElementById('native-toggle-vi-btn')?.addEventListener('click', () => {
    ui.nativeShowVi = !ui.nativeShowVi;
    renderMain();
  });

  document.getElementById('native-restart-btn')?.addEventListener('click', () => {
    startDailyNativeTopic(ui.nativeTopicId, true);
  });

  // Toggle gợi ý 💡 & bàn phím ⌨️ trong khung 1 màn hình Tiếng Trung
  document.querySelectorAll('[data-zh-toggle-hint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.zhToggleHint;
      ui.zhHintOpen[k] = !ui.zhHintOpen[k];
      renderMain();
    });
  });

  document.querySelectorAll('[data-zh-toggle-kbd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.zhToggleKbd;
      ui.zhKbdOpen[k] = !ui.zhKbdOpen[k];
      renderMain();
      if (ui.zhKbdOpen[k]) {
        const inp = document.getElementById(k === 'native' ? 'native-text-input' : 'class-text-input');
        inp?.focus();
      }
    });
  });

  document.getElementById('native-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('native-text-input')?.value?.trim();
    if (val) {
      zhSpeechEngine._primeSharedAudioForIOSZh?.();
      ui.zhKbdOpen.native = false;
      ui.zhHintOpen.native = false;
      handleDailyNativeSubmit(val);
    }
  });

  document.getElementById('native-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = e.currentTarget.value.trim();
      if (val) {
        zhSpeechEngine._primeSharedAudioForIOSZh?.();
        ui.zhKbdOpen.native = false;
        ui.zhHintOpen.native = false;
        handleDailyNativeSubmit(val);
      }
    }
  });

  document.getElementById('native-mic-btn')?.addEventListener('click', () => {
    if (ui.nativeListening) {
      if (ui.nativeStopping) {
        ui.nativeStopping = false;
        ui.nativeListening = false;
        zhSpeechEngine.stopListening({ abort: true });
        renderMain();
        return;
      }
      ui.nativeStopping = true;
      const stEl = document.getElementById('native-mic-status');
      if (stEl) stEl.textContent = ui.nativeInterim ? '⚡ Đang gửi...' : 'Đang dừng...';
      zhSpeechEngine.stopListening();
      return;
    }
    startDailyNativeMic();
  });

  // Lớp học 1–1
  document.getElementById('class-leave-btn')?.addEventListener('click', () => {
    zhSpeechEngine.stopSpeaking();
    zhSpeechEngine.stopListening({ abort: true });
    ui.classListening = false;
    ui.classStopping = false;
    ui.activeClassId = null;
    renderMain();
  });

  document.getElementById('class-toggle-blind-btn')?.addEventListener('click', () => {
    ui.classBlindMode = !ui.classBlindMode;
    renderMain();
  });

  document.getElementById('class-speech-en-box')?.addEventListener('click', (e) => {
    if (ui.classBlindMode) e.currentTarget.classList.toggle('blind-text-blur');
  });

  document.getElementById('class-toggle-handsfree-btn')?.addEventListener('click', () => {
    const cur = zhStorage.getState().profile.handsFreeMode !== false;
    zhStorage.updateProfile({ handsFreeMode: !cur });
    renderMain();
  });

  document.getElementById('class-toggle-vi-btn')?.addEventListener('click', () => {
    ui.classShowVi = !ui.classShowVi;
    renderMain();
  });

  document.getElementById('class-next-step-btn')?.addEventListener('click', advanceLiveClassStep);

  document.getElementById('class-finish-report-btn')?.addEventListener('click', () => {
    ui.classPhase = 'roleplay';
    advanceLiveClassStep();
  });

  document.getElementById('class-back-lobby-btn')?.addEventListener('click', () => {
    ui.activeClassId = null;
    renderMain();
  });

  document.getElementById('class-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('class-text-input')?.value?.trim();
    if (val) {
      ui.zhKbdOpen.liveclass = false;
      ui.zhHintOpen.liveclass = false;
      handleLiveClassUserTurn(val);
    }
  });

  document.getElementById('class-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = e.currentTarget.value.trim();
      if (val) {
        ui.zhKbdOpen.liveclass = false;
        ui.zhHintOpen.liveclass = false;
        handleLiveClassUserTurn(val);
      }
    }
  });

  document.getElementById('class-mic-btn')?.addEventListener('click', () => {
    if (ui.classListening) {
      if (ui.classStopping) {
        ui.classStopping = false;
        ui.classListening = false;
        zhSpeechEngine.stopListening({ abort: true });
        renderMain();
        return;
      }
      ui.classStopping = true;
      const stEl = document.getElementById('class-mic-status');
      if (stEl) stEl.textContent = ui.classInterim ? '⚡ Đang gửi...' : 'Đang dừng...';
      zhSpeechEngine.stopListening();
      return;
    }
    ui.classListening = true;
    ui.classStopping = false;
    ui.classInterim = '';
    const btn = document.getElementById('class-mic-btn');
    const stEl = document.getElementById('class-mic-status');
    const trEl = document.getElementById('zh-class-live-tr');
    const started = zhSpeechEngine.startListening({
      canvasEl: document.getElementById('class-waveform'),
      fastMode: true,
      onInterim: (txt) => {
        ui.classInterim = txt;
        if (stEl) stEl.textContent = 'Đang nghe... Chạm để gửi';
        if (trEl) {
          trEl.textContent = `"${txt}"`;
          trEl.classList.remove('hidden');
        }
      },
      onResult: (r) => {
        ui.classListening = false;
        ui.classStopping = false;
        if (r?.transcript && r.transcript.trim()) {
          handleLiveClassUserTurn(r.transcript, r.alternatives, r.recordingUrl, r.durationMs);
        } else {
          renderMain();
        }
      },
      onError: (msg) => {
        ui.classListening = false;
        ui.classStopping = false;
        showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        ui.classStopping = false;
        if (ui.classListening) {
          ui.classListening = false;
          renderMain();
        }
      },
    });
    if (started && btn) {
      btn.classList.add('listening');
      btn.innerHTML = STOP_SVG;
      if (stEl) {
        stEl.classList.add('listening');
        stEl.textContent = '🎙 Đang nghe... Chị cứ nói tiếng Trung luôn!';
      }
    } else if (!started) {
      ui.classListening = false;
      ui.classStopping = false;
      renderMain();
    }
  });

  // Luyện nghe → Trả lời (Bỏ chữ)
  document.getElementById('listen-prev-btn')?.addEventListener('click', () => goListeningDrill(-1));
  document.getElementById('listen-next-btn')?.addEventListener('click', () => goListeningDrill(1));
  document.getElementById('listen-next-after-reply-btn')?.addEventListener('click', () => goListeningDrill(1));

  document.getElementById('listen-show-keywords-btn')?.addEventListener('click', () => {
    ui.listenRevealLevel = Math.max(ui.listenRevealLevel, 1);
    renderMain();
  });

  document.getElementById('listen-reveal-full-btn')?.addEventListener('click', () => {
    ui.listenRevealLevel = 2;
    renderMain();
  });

  document.getElementById('listen-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('listen-text-input')?.value?.trim();
    if (val) evaluateListeningReply(val);
  });

  document.getElementById('listen-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = e.currentTarget.value.trim();
      if (val) evaluateListeningReply(val);
    }
  });

  document.getElementById('listen-mic-btn')?.addEventListener('click', () => {
    if (ui.listenListening) {
      zhSpeechEngine.stopListening();
      ui.listenListening = false;
      renderMain();
      return;
    }
    ui.listenListening = true;
    renderMain();
    zhSpeechEngine.startListening({
      canvasEl: document.getElementById('listen-waveform'),
      onInterim: (txt) => {
        ui.listenInterim = txt;
        const stEl = document.getElementById('listen-mic-status');
        if (stEl) stEl.textContent = `Đang nghe câu trả lời: "${txt}"`;
      },
      onResult: (r) => {
        ui.listenListening = false;
        if (r?.transcript && r.transcript.trim()) {
          evaluateListeningReply(r.transcript, r.alternatives, r.recordingUrl, r.durationMs);
        } else {
          renderMain();
        }
      },
      onError: (msg) => {
        ui.listenListening = false;
        showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        if (ui.listenListening) {
          ui.listenListening = false;
          renderMain();
        }
      },
    });
  });

  // Gọi & Nhập vai 1–1
  document.getElementById('chat-back-btn')?.addEventListener('click', () => {
    zhSpeechEngine.stopSpeaking();
    zhSpeechEngine.stopListening({ abort: true });
    ui.chatListening = false;
    ui.activeScenarioId = null;
    renderMain();
  });

  document.getElementById('chat-next-topic-btn')?.addEventListener('click', () => {
    const scenarios = getActiveScenarios();
    const sc = scenarios.find((s) => s.id === ui.activeScenarioId);
    if (!sc) return;
    if (sc.isFreeTalk) {
      startScenario(sc.id, {
        excludeOpenerIds: ui.chatActiveOpenerId ? [ui.chatActiveOpenerId] : [],
      });
      showToast('🔀 Đã đổi chủ đề mới!', 'Tự động bỏ qua các câu Vi đã đạt trước đó.');
    } else {
      const pool = scenarios.filter((s) => !s.isFreeTalk && s.id !== sc.id);
      const nextSc =
        getNextUnpassedScenario('zh', pool, { afterId: sc.id })?.scenario ||
        pickNextUnpassedScenario(scenarios, [], sc.id);
      if (nextSc?.id) {
        startScenario(nextSc.id);
        showToast('🔀 Đã chuyển tình huống mới!', nextSc.title);
      }
    }
  });

  document.getElementById('chat-toggle-blind-btn')?.addEventListener('click', () => {
    ui.chatBlindMode = !ui.chatBlindMode;
    renderMain();
  });

  document.getElementById('chat-toggle-vi-btn')?.addEventListener('click', () => {
    ui.chatShowVi = !ui.chatShowVi;
    renderMain();
  });

  document.querySelectorAll('[data-toggle-chat-vi]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.chatShowVi = !ui.chatShowVi;
      renderMain();
    });
  });

  const scrollZhChat = () => {
    const box = document.getElementById('chat-messages');
    if (box) box.scrollTop = box.scrollHeight;
  };
  document.getElementById('chat-toggle-hint-btn')?.addEventListener('click', () => {
    ui.chatHintOpen = !ui.chatHintOpen;
    renderMain();
    scrollZhChat();
  });
  document.getElementById('chat-close-hint-btn')?.addEventListener('click', () => {
    ui.chatHintOpen = false;
    renderMain();
  });
  document.querySelectorAll('[data-chat-hint-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.chatHintTab = Number(btn.dataset.chatHintTab) || 0;
      renderMain();
    });
  });
  document.getElementById('chat-toggle-kbd-btn')?.addEventListener('click', () => {
    ui.chatKbdOpen = !ui.chatKbdOpen;
    renderMain();
    scrollZhChat();
    if (ui.chatKbdOpen) setTimeout(() => document.getElementById('chat-text-input')?.focus(), 40);
  });

  document.getElementById('chat-send-btn')?.addEventListener('click', () => {
    const val = document.getElementById('chat-text-input')?.value?.trim();
    if (val) handleUserChatSubmit(val);
  });

  document.getElementById('chat-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = e.currentTarget.value.trim();
      if (val) handleUserChatSubmit(val);
    }
  });

  document.getElementById('chat-mic-btn')?.addEventListener('click', () => {
    if (ui.chatListening) {
      zhSpeechEngine.stopListening();
      ui.chatListening = false;
      renderMain();
      return;
    }
    ui.chatListening = true;
    renderMain();
    zhSpeechEngine.startListening({
      onInterim: (rawTxt) => {
        const txt = typeof rawTxt === 'string' ? rawTxt : String(rawTxt?.transcript || '');
        ui.chatInterim = txt;
        const liveEl = document.getElementById('chat-live-transcript-text');
        if (liveEl) liveEl.textContent = txt || 'Cô Linh đang lắng nghe Vi nói...';
        const inp = document.getElementById('chat-text-input');
        if (inp) inp.value = txt;
      },
      onResult: (r) => {
        ui.chatListening = false;
        if (r?.transcript && r.transcript.trim()) {
          handleUserChatSubmit(r.transcript);
        } else {
          renderMain();
        }
      },
      onError: (msg) => {
        ui.chatListening = false;
        showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        if (ui.chatListening) {
          ui.chatListening = false;
          renderMain();
        }
      },
    });
  });

  // Phản xạ 5 giây
  const goReflex = (delta) => {
    const list = getActiveReflexList();
    ui.reflexIdx = (ui.reflexIdx + delta + list.length) % list.length;
    ui.reflexResult = null;
    ui.reflexCorrection = null;
    ui.reflexRecordingUrl = null;
    ui.reflexInterim = '';
    renderMain();
    const p = list[ui.reflexIdx % list.length];
    if (p) setTimeout(() => zhSpeechEngine.speak(p.coachAsk), 200);
  };

  document.getElementById('reflex-prev-btn')?.addEventListener('click', () => goReflex(-1));
  document.getElementById('reflex-next-btn')?.addEventListener('click', () => goReflex(1));

  const submitReflex = (txt, alts = null, recUrl = null) => {
    const list = getActiveReflexList();
    const p = list[ui.reflexIdx % list.length];
    if (!p || !String(txt || '').trim()) return;
    const scored = scoreMandarinSpeech(p.models[0].hanzi, alts || [{ transcript: txt, confidence: 0.9 }], p.models[0].pinyin);
    if (String(txt).trim().length >= 3 && scored.overall < 80) scored.overall = Math.min(92, scored.overall + 25);
    ui.reflexResult = scored;
    ui.reflexCorrection = analyzeAndCorrectMandarin(txt, { hanzi: p.models[0].hanzi, pinyin: p.models[0].pinyin });
    ui.reflexRecordingUrl = recUrl;
    ui.reflexInterim = '';
    zhStorage.addProgress({ xp: 18, minutes: 0.6, score: scored.overall, spokenTurns: 1 });
    playPassFanfare();
    renderMain();
  };

  document.getElementById('reflex-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('reflex-text-input')?.value?.trim();
    if (val) submitReflex(val);
  });

  document.getElementById('reflex-mic-btn')?.addEventListener('click', () => {
    if (ui.reflexListening) {
      zhSpeechEngine.stopListening();
      ui.reflexListening = false;
      renderMain();
      return;
    }
    ui.reflexListening = true;
    renderMain();
    zhSpeechEngine.startListening({
      canvasEl: document.getElementById('reflex-waveform'),
      onInterim: (txt) => {
        ui.reflexInterim = txt;
      },
      onResult: (r) => {
        ui.reflexListening = false;
        if (r?.transcript && r.transcript.trim()) {
          submitReflex(r.transcript, r.alternatives, r.recordingUrl);
        } else {
          renderMain();
        }
      },
      onError: (msg) => {
        ui.reflexListening = false;
        showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        if (ui.reflexListening) {
          ui.reflexListening = false;
          renderMain();
        }
      },
    });
  });

  // Game Nói chuẩn qua màn
  const gradeGame = (txt, alts = null, recUrl = null) => {
    const stages = getActiveGameStages();
    const stageObj = stages.find((s) => s.stage === ui.gameStageNum) || stages[0];
    const scored = scoreMandarinSpeech(stageObj.targetText, alts || [{ transcript: txt, confidence: 0.92 }], stageObj.targetPinyin);
    const attempt = zhStorage.recordGameAttempt(stageObj.stage, scored.overall, stageObj.passThreshold, stages.length);
    if (scored.weakWords.length) zhStorage.recordWeakWords(scored.weakWords);
    if (attempt.passed) {
      playPassFanfare();
    } else {
      playFailTone();
      ui.gameHearts = Math.max(0, ui.gameHearts - 1);
      if (ui.gameHearts === 0) {
        ui.gameHearts = 3;
        showToast('Hồi lại 3 tim ❤️', 'Chị nghe chậm tách thanh điệu rồi thử lại nhé!');
      }
    }
    ui.gameLastResult = { ...attempt, score: scored.overall, scored };
    ui.gameLastRecordingUrl = recUrl;
    ui.gameInterim = '';
    renderMain();
  };

  document.getElementById('game-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('game-text-input')?.value?.trim();
    if (val) gradeGame(val);
  });

  document.getElementById('game-mic-btn')?.addEventListener('click', () => {
    if (ui.gameListening) {
      zhSpeechEngine.stopListening();
      ui.gameListening = false;
      renderMain();
      return;
    }
    ui.gameListening = true;
    renderMain();
    zhSpeechEngine.startListening({
      canvasEl: document.getElementById('game-waveform'),
      onInterim: (txt) => {
        ui.gameInterim = txt;
      },
      onResult: (r) => {
        ui.gameListening = false;
        gradeGame(r.transcript, r.alternatives, r.recordingUrl);
      },
      onError: (msg) => {
        ui.gameListening = false;
        showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        if (ui.gameListening) {
          ui.gameListening = false;
          renderMain();
        }
      },
    });
  });

  // Phòng thu 4 thanh điệu
  document.getElementById('studio-custom-apply')?.addEventListener('click', () => {
    const raw = document.getElementById('studio-custom-input')?.value?.trim() || '';
    ui.studioCorrection = raw ? analyzeAndCorrectMandarin(raw) : null;
    ui.customPhrase = ui.studioCorrection?.hasMistakes ? ui.studioCorrection.correctedSentence : raw;
    ui.studioScore = null;
    renderMain();
  });

  document.getElementById('studio-mic-btn')?.addEventListener('click', () => {
    if (ui.studioListening) {
      zhSpeechEngine.stopListening();
      ui.studioListening = false;
      renderMain();
      return;
    }
    const drills = getActivePhonemeDrills();
    const drill = drills.find((d) => d.id === ui.activeDrillId) || drills[0];
    const phrase = drill.phrases[ui.activePhraseIdx % drill.phrases.length] || drill.phrases[0];
    const targetText = ui.customPhrase.trim() || phrase.hanzi;
    const targetPy = ui.customPhrase.trim() ? '' : phrase.pinyin;

    ui.studioListening = true;
    renderMain();
    zhSpeechEngine.startListening({
      canvasEl: document.getElementById('studio-waveform'),
      onInterim: (rawTxt) => {
        const txt = typeof rawTxt === 'string' ? rawTxt : String(rawTxt?.transcript || '');
        ui.studioInterim = txt;
        const stEl = document.getElementById('studio-mic-status');
        if (stEl) stEl.textContent = txt || 'Cô Linh đang lắng nghe Vi đọc...';
      },
      onResult: (r) => {
        ui.studioListening = false;
        ui.studioScore = scoreMandarinSpeech(targetText, r.alternatives, targetPy);
        ui.studioCorrection = analyzeAndCorrectMandarin(r.transcript);
        ui.studioRecordingUrl = r.recordingUrl;
        if (ui.studioScore.weakWords.length) zhStorage.recordWeakWords(ui.studioScore.weakWords);
        zhStorage.addProgress({ xp: 15, minutes: 0.7, score: ui.studioScore.overall, spokenTurns: 1 });
        zhStorage.recordSkillScore('pronunciation', ui.studioScore.overall);
        zhStorage.completeDailyMission('tone', 3, 25);
        if (ui.studioScore.overall >= 75 && !ui.customPhrase.trim()) {
          const { roundCount } = markPhonemePassed('zh', drill.id, ui.activePhraseIdx);
          const nextP = getNextUnpassedPhoneme('zh', drills, {
            afterDrillId: drill.id,
            afterPhraseIdx: ui.activePhraseIdx,
          });
          playComboChime(Math.min(6, roundCount));
          if (nextP) {
            showToast(
              `🎉 Đạt ${ui.studioScore.overall}%! Tự qua câu mới...`,
              `${nextP.drill.name} · Mẫu ${nextP.phraseIdx + 1} (${nextP.totalPassed}/${nextP.totalPhrases} câu đã đạt)`
            );
            clearZhAutoAdvanceTimer();
            zhAutoAdvanceTimer = setTimeout(() => {
              if (ui.tab !== 'pronunciation' || ui.elsa.activeTool) return;
              ui.activeDrillId = nextP.drill.id;
              ui.activePhraseIdx = nextP.phraseIdx;
              ui.customPhrase = '';
              ui.studioScore = null;
              ui.studioRecordingUrl = null;
              renderMain();
            }, 1800);
          }
        } else if (ui.studioScore.overall >= 80) {
          playPassFanfare();
        }
        renderMain();
      },
      onError: (msg) => {
        ui.studioListening = false;
        showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        if (ui.studioListening) {
          ui.studioListening = false;
          renderMain();
        }
      },
    });
  });

  document.getElementById('studio-toggle-tip-btn')?.addEventListener('click', () => {
    ui.studioTipOpen = !ui.studioTipOpen;
    renderMain();
  });
  document.getElementById('studio-close-tip-btn')?.addEventListener('click', () => {
    ui.studioTipOpen = false;
    renderMain();
  });
  document.getElementById('studio-toggle-kbd-btn')?.addEventListener('click', () => {
    ui.studioKbdOpen = !ui.studioKbdOpen;
    renderMain();
    if (ui.studioKbdOpen) setTimeout(() => document.getElementById('studio-custom-input')?.focus(), 40);
  });

  document.getElementById('zh-studio-next-unpassed-btn')?.addEventListener('click', () => {
    clearZhAutoAdvanceTimer();
    const drills = getActivePhonemeDrills();
    const curDrill = drills.find((d) => d.id === ui.activeDrillId) || drills[0];
    const nextP = getNextUnpassedPhoneme('zh', drills, {
      afterDrillId: curDrill.id,
      afterPhraseIdx: ui.activePhraseIdx,
    });
    if (nextP) {
      ui.activeDrillId = nextP.drill.id;
      ui.activePhraseIdx = nextP.phraseIdx;
      ui.customPhrase = '';
      ui.studioScore = null;
      ui.studioRecordingUrl = null;
      renderMain();
    }
  });

  // Từ vựng SRS
  document.getElementById('vocab-flip-btn')?.addEventListener('click', () => {
    ui.vocabFlipped = !ui.vocabFlipped;
    renderMain();
  });

  document.getElementById('vocab-mic-btn')?.addEventListener('click', () => {
    if (ui.vocabListening) {
      zhSpeechEngine.stopListening();
      ui.vocabListening = false;
      renderMain();
      return;
    }
    const list = getFilteredVocab();
    const word = list[ui.vocabCardIdx % list.length];
    if (!word) return;
    ui.vocabListening = true;
    renderMain();
    zhSpeechEngine.startListening({
      onResult: (r) => {
        ui.vocabListening = false;
        ui.vocabSpeakScore = scoreMandarinSpeech(word.hanzi, r.alternatives, word.pinyin);
        if (ui.vocabSpeakScore.overall >= 80) playPassFanfare();
        renderMain();
      },
      onError: (msg) => {
        ui.vocabListening = false;
        showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        if (ui.vocabListening) {
          ui.vocabListening = false;
          renderMain();
        }
      },
    });
  });

  // Cài đặt & Nhắc lịch
  document.getElementById('voice-select')?.addEventListener('change', (e) => {
    zhStorage.updateProfile({ preferredVoiceURI: e.target.value });
    syncSpeechConfig();
    updateChromeStats();
    showToast('Đã đổi giọng đọc Tiếng Trung!');
  });

  document.getElementById('rate-slider')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    const lbl = document.getElementById('rate-val');
    if (lbl) lbl.textContent = `${val.toFixed(2)}x`;
    zhStorage.updateProfile({ speechRate: val });
    syncSpeechConfig();
  });

  document.getElementById('pinyin-toggle-check')?.addEventListener('change', (e) => {
    zhStorage.updateProfile({ showPinyin: e.target.checked });
    syncSpeechConfig();
  });

  document.getElementById('test-voice-btn')?.addEventListener('click', () => {
    zhSpeechEngine.speak('你好呀！我是林老师，很高兴每天陪你练习中文！');
  });

  document.getElementById('save-ai-keys-btn')?.addEventListener('click', () => {
    const openaiApiKey = document.getElementById('openai-key-input')?.value?.trim() || '';
    const geminiApiKey = document.getElementById('gemini-key-input')?.value?.trim() || '';
    zhStorage.updateProfile({ openaiApiKey, geminiApiKey });
    syncSpeechConfig();
    updateChromeStats();
    showToast('Đã lưu cài đặt giọng & Gia sư AI Tiếng Trung!');
  });

  document.getElementById('reminder-enabled')?.addEventListener('change', (e) => {
    zhStorage.updateReminder({ enabled: e.target.checked });
  });

  document.getElementById('reminder-time')?.addEventListener('change', (e) => {
    zhStorage.updateReminder({ time: e.target.value });
    showToast('Đã cập nhật giờ nhắc học Tiếng Trung!');
  });

  document.getElementById('enable-notif-btn')?.addEventListener('click', async () => {
    if (getNotificationPermissionZh() === 'granted') {
      sendTestNotificationZh();
      showToast('Đã gửi thử thông báo nhắc học Tiếng Trung!');
      return;
    }
    const perm = await requestNotificationPermissionZh();
    if (perm === 'granted') {
      sendTestNotificationZh();
      showToast('Đã bật thông báo nhắc học hàng ngày!');
    } else {
      showToast('Chưa cấp quyền thông báo', 'Chị có thể tải file lịch .ics để nhắc chuẩn trên điện thoại!');
    }
    renderMain();
  });

  document.getElementById('download-ics-btn')?.addEventListener('click', () => {
    const r = zhStorage.getState().reminder;
    downloadCalendarICSZh(r.time, r.days);
    showToast('Đã tải file lịch nhắc Tiếng Trung (.ics)!');
  });

  document.getElementById('export-progress-btn')?.addEventListener('click', () => {
    const blob = new Blob([zhStorage.exportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `huaspeak-tieng-trung-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Đã tải file sao lưu tiến độ Tiếng Trung!');
  });

  document.getElementById('import-progress-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        zhStorage.importJSON(String(reader.result));
        syncSpeechConfig();
        showToast('Khôi phục tiến độ Tiếng Trung thành công!');
        renderMain();
      } catch (err) {
        showToast('Lỗi khôi phục', err.message);
      }
    };
    reader.readAsText(file);
  });
}

// ==================== ỦY QUYỀN SỰ KIỆN CLICK TOÀN TRANG ====================
document.addEventListener('click', (e) => {
  const peekTarget = e.target.closest('[data-peek-blind="true"]');
  if (peekTarget && !e.target.closest('button')) {
    peekTarget.classList.toggle('blind-text-blur');
    return;
  }

  const target = e.target.closest('button, [data-tab], [data-open-day]');
  if (!target) return;

  if (target.dataset.archiveItem) {
    e.stopPropagation();
    archiveItem('zh', target.dataset.archiveItem);
    renderMain();
    showToast(
      `📦 Đã cất gọn "${target.dataset.archiveLabel || 'bài học'}"!`,
      'Giao diện gọn hơn rồi — chị bấm ngăn "Đã cất gọn" bên dưới để mở ôn lại bất cứ lúc nào.'
    );
    return;
  }

  if (target.dataset.restoreArchive) {
    e.stopPropagation();
    restoreItem('zh', target.dataset.restoreArchive);
    renderMain();
    showToast('↩ Đã đưa bài học trở lại danh sách chính!');
    return;
  }

  if (target.dataset.toggleHideCompleted) {
    const enabled = toggleHideCompleted('zh');
    renderMain();
    showToast(
      enabled ? '🧹 Đã bật Tự cất bài hoàn thành!' : '👀 Đang hiện cả bài đã học xong',
      enabled
        ? 'Các bài chị đã học xong sẽ tự cất vào ngăn "Đã cất gọn" cho đỡ rối mắt.'
        : 'Tất cả bài đã học và chưa học đang hiển thị cùng nhau.'
    );
    return;
  }

  if (target.dataset.tab) {
    switchTab(target.dataset.tab);
    return;
  }

  if (target.dataset.setHskLevel) {
    const rawLv = target.dataset.setHskLevel;
    const nextLv = normalizeHskLevel(rawLv);
    if (nextLv !== ui.hskLevel) {
      zhSpeechEngine.stopSpeaking();
      zhSpeechEngine.stopListening();
      ui.hskLevel = nextLv;
      try {
        localStorage.setItem('huaspeak_hsk_level', nextLv);
      } catch (_) {}
      // Reset active sub-views cleanly when switching HSK level
      ui.activeClassId = null;
      ui.activeScenarioId = null;
      ui.listenIdx = 0;
      ui.listenRevealLevel = 0;
      ui.listenPickedIntent = null;
      ui.listenReplyResult = null;
      ui.listenCorrection = null;
      ui.reflexIdx = 0;
      ui.reflexResult = null;
      ui.reflexCorrection = null;
      ui.gameStageNum = 1;
      ui.gameLastResult = null;
      ui.activeDrillId = '';
      ui.activePhraseIdx = 0;
      ui.vocabFilter = 'due';
      ui.vocabCardIdx = 0;
      ui.vocabFlipped = false;
      renderMain();
      const meta = HSK_LEVEL_META[nextLv] || HSK_LEVEL_META.hsk3;
      showToast(`✅ Đã chuyển sang ${getHskTag(nextLv)} cho Vi!`, meta.sub);
    }
    return;
  }

  if (target.dataset.startNativeTopic) {
    startDailyNativeTopic(target.dataset.startNativeTopic, true);
    return;
  }

  if (target.dataset.useNativeHint) {
    zhSpeechEngine._primeSharedAudioForIOSZh?.();
    handleDailyNativeSubmit(target.dataset.useNativeHint);
    return;
  }

  if (target.dataset.convMode) {
    zhSpeechEngine.stopSpeaking();
    zhSpeechEngine.stopListening();
    ui.convSubMode = target.dataset.convMode;
    ui.activeScenarioId = null;
    if (ui.convSubMode !== 'classroom') ui.activeClassId = null;
    const stages = getActiveGameStages();
    if (ui.convSubMode === 'game') {
      const unlocked = zhStorage.getState().game?.unlockedStage || 1;
      ui.gameStageNum = Math.min(stages.length, unlocked);
      ui.gameLastResult = null;
      ui.gameHearts = 3;
    }
    renderMain();
    if (ui.convSubMode === 'daily-native') {
      ensureDailyNativeReady();
      const last = [...ui.nativeMessages].reverse().find((m) => m.role === 'coach');
      if (last) setTimeout(() => zhSpeechEngine.speak(last.hanzi, { rate: 0.98 }), 220);
    } else if (ui.convSubMode === 'listening') {
      const list = getActiveListeningList();
      const drill = list[ui.listenIdx % list.length];
      if (drill) setTimeout(() => zhSpeechEngine.speak(drill.audioText, { rate: 1.0 }), 220);
    } else if (ui.convSubMode === 'reflex') {
      const list = getActiveReflexList();
      const p = list[ui.reflexIdx % list.length];
      if (p) setTimeout(() => zhSpeechEngine.speak(p.coachAsk), 220);
    } else if (ui.convSubMode === 'game') {
      const s = stages.find((x) => x.stage === ui.gameStageNum);
      if (s) setTimeout(() => zhSpeechEngine.speak(s.targetText), 240);
    }
    return;
  }

  if (target.dataset.startClass) {
    startLiveClass(target.dataset.startClass);
    return;
  }

  if (target.dataset.listenPack) {
    zhSpeechEngine.stopSpeaking();
    ui.listenPack = target.dataset.listenPack;
    ui.listenIdx = 0;
    ui.listenRevealLevel = 0;
    ui.listenPickedIntent = null;
    ui.listenReplyResult = null;
    ui.listenRecordingUrl = null;
    ui.listenFluency = null;
    ui.listenInterim = '';
    renderMain();
    const list = getActiveListeningList();
    if (list[0]) setTimeout(() => zhSpeechEngine.speak(list[0].audioText, { rate: 1.0 }), 200);
    return;
  }

  if (target.dataset.pickListenIntent !== undefined) {
    const idx = Number(target.dataset.pickListenIntent);
    const list = getActiveListeningList();
    const drill = list[ui.listenIdx % list.length];
    ui.listenPickedIntent = idx;
    if (drill?.intentOptions?.[idx]?.correct) playUnlockClick();
    else playFailTone();
    renderMain();
    return;
  }

  if (target.dataset.startScenario) {
    startScenario(target.dataset.startScenario);
    return;
  }

  if (target.dataset.toggleMicMode) {
    const nextMode = zhSpeechEngine.toggleMicStopMode();
    showToast(
      nextMode === 'manual' ? '✋ Đã bật Mic: Tự dừng (Không tự tắt)' : '⏱ Đã bật Mic: Thông minh (~3 giây)',
      nextMode === 'manual'
        ? 'Vi nói chậm hay ngắt nghỉ thoải mái — chỉ khi chạm nút Đỏ thì Mic mới dừng & chấm điểm!'
        : 'Tự chờ ~3.8s nếu mới nói 1-3 chữ và ~2.8s khi hết câu, hoặc chạm nút Đỏ gửi ngay.'
    );
    renderMain();
    return;
  }

  if (target.dataset.useHint) {
    handleUserChatSubmit(target.dataset.useHint);
    return;
  }

  if (target.dataset.reflexPack) {
    zhSpeechEngine.stopSpeaking();
    ui.reflexPack = target.dataset.reflexPack;
    ui.reflexIdx = 0;
    ui.reflexResult = null;
    ui.reflexRecordingUrl = null;
    ui.reflexInterim = '';
    renderMain();
    const list = getActiveReflexList();
    if (list[0]) setTimeout(() => zhSpeechEngine.speak(list[0].coachAsk), 200);
    return;
  }

  if (target.dataset.selectGameStage) {
    const num = Number(target.dataset.selectGameStage);
    const unlocked = zhStorage.getState().game?.unlockedStage || 1;
    if (num <= unlocked) {
      playUnlockClick();
      ui.gameStageNum = num;
      ui.gameLastResult = null;
      ui.gameHearts = 3;
      ui.gameInterim = '';
      renderMain();
      const s = getActiveGameStages().find((x) => x.stage === num);
      if (s) setTimeout(() => zhSpeechEngine.speak(s.targetText), 200);
    }
    return;
  }

  if (target.dataset.openDay) {
    openLessonModal(Number(target.dataset.openDay));
    return;
  }

  if (target.dataset.selectDrill) {
    clearZhAutoAdvanceTimer();
    ui.activeDrillId = target.dataset.selectDrill;
    ui.activePhraseIdx = 0;
    ui.customPhrase = '';
    ui.studioScore = null;
    renderMain();
    return;
  }

  if (target.dataset.selectPhrase !== undefined) {
    clearZhAutoAdvanceTimer();
    ui.activePhraseIdx = Number(target.dataset.selectPhrase);
    ui.customPhrase = '';
    ui.studioScore = null;
    renderMain();
    return;
  }

  if (target.dataset.vocabFilter) {
    ui.vocabFilter = target.dataset.vocabFilter;
    ui.vocabCardIdx = 0;
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    renderMain();
    return;
  }

  if (target.dataset.srsGrade && target.dataset.wordId) {
    zhStorage.reviewVocab(target.dataset.wordId, target.dataset.srsGrade, ui.vocabSpeakScore?.overall ?? null);
    ui.vocabCardIdx += 1;
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    renderMain();
    return;
  }

  if (target.dataset.toggleRday !== undefined) {
    const dayNum = Number(target.dataset.toggleRday);
    const cur = new Set(zhStorage.getState().reminder.days);
    if (cur.has(dayNum)) cur.delete(dayNum);
    else cur.add(dayNum);
    zhStorage.updateReminder({ days: [...cur] });
    renderMain();
    return;
  }

  if (target.dataset.openZhVoiceStudio) {
    openZhVoiceStudioModal();
    return;
  }

  if (target.dataset.openZhTool) {
    const toolId = target.dataset.openZhTool;
    zhSpeechEngine.stopSpeaking();
    zhSpeechEngine.stopListening({ abort: true });
    stopZhElsaTimersAndMic();
    if (toolId === 'voice-coach') {
      openZhRoute({ tab: 'conversation', mode: 'daily-native' });
      return;
    }
    ui.elsa.activeTool = toolId;
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (target.dataset.closeZhTool) {
    zhSpeechEngine.stopSpeaking();
    zhSpeechEngine.stopListening({ abort: true });
    stopZhElsaTimersAndMic();
    ui.elsa.activeTool = null;
    renderMain();
    return;
  }

  if (target.dataset.zhElsaAction) {
    const act = target.dataset.zhElsaAction;
    if (act === 'open-mission-tone') {
      const nextP = getNextUnpassedPhoneme('zh', getActivePhonemeDrills());
      openZhRoute({
        tab: 'pronunciation',
        drillId: nextP?.drill?.id || null,
        phraseIdx: nextP ? nextP.phraseIdx : 0,
      });
      return;
    }
    if (act === 'open-mission-roleplay' || act === 'open-daily-native') {
      if (act === 'open-mission-roleplay') {
        const nextS = getNextUnpassedScenario('zh', getActiveScenarios());
        if (nextS?.scenario?.id) {
          openZhRoute({ tab: 'conversation', mode: 'scenarios', scenarioId: nextS.scenario.id });
          return;
        }
      }
      openZhRoute({ tab: 'conversation', mode: 'daily-native' });
      return;
    }
    if (act === 'open-mission-grammar') {
      const nextG = getNextUnpassedGrammar('zh', ZH_GRAMMAR_TUTOR_LESSONS);
      openZhRoute({ tool: 'grammar-tutor', idx: nextG ? nextG.idx : 0 });
      return;
    }
    if (act === 'open-live-class') {
      openZhRoute({ tab: 'conversation', mode: 'classroom' });
      return;
    }
    if (act === 'open-listening') {
      openZhRoute({ tab: 'conversation', mode: 'listening' });
      return;
    }
    if (act === 'open-scenarios') {
      openZhRoute({ tab: 'conversation', mode: 'scenarios' });
      return;
    }
    if (act === 'open-vocab') {
      ui.elsa.learnSubMode = 'vocab';
      switchTab('learn');
      return;
    }
    if (act === 'surprise-roleplay') {
      const pool = getActiveScenarios().filter((s) => s && s.id);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) {
        ui.elsa.activeTool = null;
        ui.tab = 'conversation';
        ui.convSubMode = 'scenarios';
        startScenario(pick.id);
        showToast('🎁 Tình huống bất ngờ!', `Đang mở "${pick.title}" — Chị sẵn sàng nói tiếng Trung nhé!`);
      }
      return;
    }
    if (act === 'toggle-custom-roleplay') {
      ui.elsa.customRoleplayOpen = !ui.elsa.customRoleplayOpen;
      renderMain();
      return;
    }
  }

  if (target.dataset.zhLearnSub) {
    ui.elsa.learnSubMode = target.dataset.zhLearnSub;
    renderMain();
    return;
  }

  if (target.dataset.zhSelectChapter !== undefined) {
    ui.elsa.activeChapterIdx = Number(target.dataset.zhSelectChapter) || 0;
    renderMain();
    return;
  }

  if (target.dataset.zhStartLesson) {
    const lessonId = target.dataset.zhStartLesson;
    for (const ch of ZH_CHAPTER_ROADMAP) {
      const found = ch.lessons.find((l) => l.id === lessonId);
      if (found) {
        zhStorage.markChapterLessonDone(lessonId);
        openZhRoute(found.route);
        return;
      }
    }
    return;
  }

  if (target.dataset.zhTutorFilter) {
    ui.elsa.tutorFilter = target.dataset.zhTutorFilter;
    renderMain();
    return;
  }

  if (target.dataset.zhExploreSeg) {
    ui.elsa.exploreSeg = target.dataset.zhExploreSeg;
    renderMain();
    return;
  }

  if (target.dataset.zhExploreTopic) {
    ui.elsa.exploreTopic = target.dataset.zhExploreTopic;
    renderMain();
    return;
  }

  if (target.dataset.zhBookmarkSet) {
    e.stopPropagation();
    const saved = zhStorage.toggleBookmarkSet(target.dataset.zhBookmarkSet);
    renderMain();
    showToast(saved ? '🔖 Đã lưu bộ học!' : 'Đã bỏ lưu bộ học', 'Chị xem lại ở mục Khám phá → Bộ học của chị.');
    return;
  }

  if (target.dataset.zhOpenStudySet) {
    ui.elsa.activeStudySetId = target.dataset.zhOpenStudySet;
    ui.elsa.studySetPhraseIdx = 0;
    ui.elsa.studySetScore = null;
    ui.elsa.activeTool = 'study-set';
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (target.dataset.zhOpenCourse) {
    const course = ZH_FEATURED_COURSES.find((c) => c.id === target.dataset.zhOpenCourse);
    if (course?.route) openZhRoute(course.route);
    return;
  }

  if (target.dataset.zhStartCustomRp) {
    const rp = (zhStorage.getState().elsa?.customRoleplays || []).find((r) => r.id === target.dataset.zhStartCustomRp);
    if (rp) {
      const customId = `zh-custom-rp-${Date.now()}`;
      getActiveScenarios().unshift({
        id: customId,
        title: rp.topic,
        subtitle: `Nhập vai tự do cùng ${rp.partner || 'Bạn bản xứ'}`,
        level: getHskTag(),
        isFreeTalk: true,
        opener: {
          hanzi: `你好！我们今天来聊聊“${rp.topic}”吧！`,
          pinyin: `Nǐ hǎo! Wǒmen jīntiān lái liáo liao "${rp.topic}" ba!`,
          vi: `Chào chị! Hôm nay mình cùng nhập vai "${rp.topic}" nhé!`,
        },
        turns: [],
      });
      ui.elsa.activeTool = null;
      ui.tab = 'conversation';
      ui.convSubMode = 'scenarios';
      startScenario(customId);
    }
    return;
  }

  if (target.dataset.zhProgressSub) {
    ui.elsa.progressSub = target.dataset.zhProgressSub;
    renderMain();
    return;
  }

  if (target.dataset.zhSaPrompt !== undefined) {
    ui.elsa.saPromptIdx = Number(target.dataset.zhSaPrompt) || 0;
    ui.elsa.saResult = null;
    renderMain();
    return;
  }

  if (target.dataset.zhVideoIdx !== undefined) {
    ui.elsa.videoIdx = Number(target.dataset.zhVideoIdx) || 0;
    ui.elsa.videoScore = null;
    renderMain();
    return;
  }

  if (target.dataset.zhSpeakClip) {
    const clip = ZH_SHORT_VIDEO_CLIPS.find((c) => c.id === target.dataset.zhSpeakClip);
    if (clip) {
      zhSpeechEngine.speak(`${clip.setupLine} ${clip.targetPhrase}`);
    }
    return;
  }

  if (target.dataset.zhShadowIdx !== undefined) {
    ui.elsa.shadowIdx = Number(target.dataset.zhShadowIdx) || 0;
    ui.elsa.shadowScore = null;
    renderMain();
    return;
  }

  if (target.dataset.zhShadowSpeed !== undefined) {
    ui.elsa.shadowSpeed = Number(target.dataset.zhShadowSpeed) || 0.92;
    renderMain();
    return;
  }

  if (target.dataset.zhGrammarIdx !== undefined) {
    ui.elsa.grammarIdx = Number(target.dataset.zhGrammarIdx) || 0;
    ui.elsa.grammarScore = null;
    renderMain();
    return;
  }

  if (target.dataset.speakWord) {
    zhSpeechEngine.speak(target.dataset.speakWord, { rate: 0.88 });
    return;
  }

  if (target.dataset.speakNormal) {
    zhSpeechEngine.speak(target.dataset.speakNormal);
    return;
  }

  if (target.dataset.speakSlow) {
    zhSpeechEngine.speakSlow(target.dataset.speakSlow);
    return;
  }

  if (target.dataset.playRecording) {
    zhSpeechEngine.playUserRecording(target.dataset.playRecording);
    return;
  }
});

// ==================== KHỞI TẠO ỨNG DỤNG TIẾNG TRUNG ====================
document.getElementById('close-lesson-modal')?.addEventListener('click', closeLessonModal);
document.getElementById('lesson-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'lesson-modal') closeLessonModal();
});
document.getElementById('zh-journey-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'zh-journey-modal') closeZhJourneyModal();
});
document.getElementById('zh-voice-studio-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'zh-voice-studio-modal') closeZhVoiceStudioModal();
});

zhSpeechEngine.onChange(() => {
  updateChromeStats();
  document.querySelectorAll('.coach-stage-card').forEach((card) => {
    const img = card.querySelector('.coach-stage-img');
    if (img) {
      img.src = zhSpeechEngine.isSpeaking ? './assets/coach-lin-speaking.jpg' : './assets/coach-lin-listening.jpg';
    }
    card.classList.toggle('is-speaking', zhSpeechEngine.isSpeaking);
  });
});

zhStorage.onChange(() => updateChromeStats());
syncSpeechConfig();
renderMain();
startReminderTickerZh(zhStorage, (msg) => showToast('⏰ Nhắc học Tiếng Trung', msg));

if ('serviceWorker' in navigator) {
  let swReloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (swReloaded) return;
    swReloaded = true;
    window.location.reload();
  });
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
