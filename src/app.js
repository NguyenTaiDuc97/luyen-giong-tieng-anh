// USpeak Daily — Main Application Controller
import { ALL_DAYS, PHONEME_DRILLS, ROADMAP_WEEKS } from './data/curriculum.js';
import {
  CONVERSATION_SCENARIOS,
  SPEAKING_REFLEX_PROMPTS,
  generateFreeTalkReply,
} from './data/conversations.js';
import { GAME_ARENAS, GAME_STAGES } from './data/game.js';
import { LIVE_CLASSES } from './data/live-classes.js';
import { LISTENING_DRILLS, getActiveListeningDrills } from './data/listening-drills.js';
import {
  DAILY_UPGRADE_SCHEDULE,
  EVOLUTION_PHASES,
  getActiveUpgradeDay,
  getNextDropCountdownVN,
} from './data/daily-upgrades-state.js';
import {
  AMERICAN_STALL_OPENERS,
  PRESSURE_QA_ROUNDS,
  TWO_SECOND_CHALLENGES,
  VI_TO_US_TEMPLATES,
  buildPersonalWarmupDrills,
  convertVietnameseWithAIOrOffline,
  evaluateZeroHesitation,
  upgradeVoiceDiaryEntry,
} from './engine/daily-upgrades.js';
import {
  MINI_PODCAST_DIALOGUES,
  NUMBER_TRAP_QUIZ,
  SURPRISE_CALL_SCENARIOS,
  buildAutoCoachPrescription,
  formatSpokenToExecutiveEmail,
} from './engine/daily-upgrades-30.js';
import {
  renderBootcamp15Card,
  renderExtendedUpgradeTool,
} from './engine/daily-upgrades-30-ui.js';
import { speechEngine, classifyVoiceQuality, VOICE_PRESETS } from './engine/speech.js';
import { scoreOpenSpeech, scorePronunciation } from './engine/scorer.js';
import { storage } from './engine/storage.js';
import { reminderEngine, isValidEmail } from './engine/reminders.js';
import { playComboChime, playFailTone, playPassFanfare, playUnlockClick } from './engine/sfx.js';
import {
  analyzeTeacherCorrectionOffline,
  analyzeVoiceAudioWithAI,
  askLiveAITeacher,
  computeFluencyMetrics,
} from './engine/ai-teacher.js';
import { ambienceEngine, AMBIENCE_PRESETS } from './engine/ambience.js';
import { extractAudioEnvelope, drawABComparisonCanvas } from './engine/audio-compare.js';
import { generateMeetingPrepPack, MEETING_PREP_PRESETS } from './engine/meeting-prep.js';
import {
  renderScaffoldLevelBar,
  renderScaffoldMaskBox,
  renderReplyCoachCard,
} from './engine/listening-scaffold.js';
import {
  isHideCompletedEnabled,
  toggleHideCompleted,
  isItemArchived,
  archiveItem,
  restoreItem,
  renderArchiveDrawer,
} from './engine/archive-store.js';
import { openAiCoachModal, dispatchFlowAction } from './engine/ai-learning-coach.js';
import { applySavedFontScale, cycleFontScale, openUniversalSearchModal } from './engine/smart-ux-hub.js';
import { openAddictiveFeedModal, openInteractiveDramaModal } from './engine/addictive-flow-feed.js';
import { openBossArenaModal, openFortuneWheelModal } from './engine/speaking-boss-arena.js';
import {
  CHAPTER_ROADMAP,
  EXPLORE_TOPICS,
  FEATURED_COURSES,
  GRAMMAR_TUTOR_LESSONS,
  SHADOWING_PACKS,
  SHORT_VIDEO_CLIPS,
  SPEECH_ANALYZER_PROMPTS,
  STUDY_SETS,
  analyzeFreeSpeech,
  analyzeMeetingTranscript,
  computeCEFRJourney,
  lookupDictionaryTerm,
} from './data/elsa-suite-data.js';
import {
  renderActiveToolRouter,
  renderExploreHubView,
  renderJourneyModalHtml,
  renderLearnChaptersView,
  renderProgressHubView,
  renderTodayHubView,
  renderTutorsHubView,
  renderVoiceStudioModalHtml,
} from './engine/elsa-suite-ui.js';
import { PRO_EXECUTIVE_PACKS, getAllEnProPhrases } from './data/pro-curriculum-pack.js';
import { createProStudioController } from './engine/pro-studio-ui.js';
import {
  advanceOrCreateNextTopic,
  generateNewShadowingTopic,
  getActiveShadowingTopic,
  markShadowSentencePracticed,
  selectShadowingTopic,
} from './engine/shadowing-topics.js';
import { createImmersionStudioController } from './engine/immersion-studio.js';
import { createLiveVoiceCallController } from './engine/live-voice-call.js';
import { pickDailyIndex } from './engine/daily-rotation.js';
import {
  getNextUnpassedGrammar,
  getNextUnpassedPhoneme,
  getNextUnpassedScenario,
  isDrillFullyPassed,
  isPhonemePassed,
  markGrammarPassed,
  markPhonemePassed,
  markScenarioPassed,
} from './engine/mission-progress.js';
import {
  pickDailyFreshOpener,
  markChatPromptPassed,
  getPassedChatPromptTexts,
  getChatEvolutionSummary,
  pickNextUnpassedScenario,
} from './engine/daily-chat-evolution.js';
import { getTodaySpeakingDrill } from './data/daily-content-drops.js';
import { openNumbersMasteryModal } from './engine/numbers-mastery-studio.js';

function getActiveEnPhonemeDrills() {
  return [getTodaySpeakingDrill('en'), ...PHONEME_DRILLS];
}

let autoAdvanceTimer = null;
function clearAutoAdvanceTimer() {
  if (autoAdvanceTimer) {
    clearTimeout(autoAdvanceTimer);
    autoAdvanceTimer = null;
  }
}

const proStudioEn = createProStudioController({
  lang: 'en',
  speechEngine,
  packs: PRO_EXECUTIVE_PACKS,
  allPhrases: getAllEnProPhrases(),
  onSessionReward: (xp) => {
    try {
      storage.addXp?.(xp);
      renderMain?.();
    } catch {}
  },
  onToast: (msg) => {
    try { showToast?.(msg); } catch {}
  },
});

const immersionEn = createImmersionStudioController({
  lang: 'en',
  speechEngine,
  onReward: (xp) => {
    try {
      storage.addXp?.(xp);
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

const liveCallEn = createLiveVoiceCallController({
  lang: 'en',
  speechEngine,
  getApiKey: () => {
    try { return (storage.getState().profile?.geminiApiKey || '').trim(); } catch { return ''; }
  },
  askAi: async ({ apiKey, userText, topic, history, turnIdx }) => {
    const res = await askLiveAITeacher({
      geminiApiKey: apiKey,
      userText,
      classTitle: `Live Call — ${topic?.label || 'Executive English'}`,
      roleContext: 'Continuous hands-free voice call. Keep reply short (1-2 sentences) and ask an engaging follow-up question.',
      history,
      fallbackTurnIndex: turnIdx,
    });
    if (res?.source !== 'gemini' || !res?.teacherReplyEn) return null;
    return {
      text: res.teacherReplyEn,
      phonetic: '',
      vi: res.teacherReplyVi || '',
      hints: (res.hints || []).map((h) => ({ text: h.text || h, phonetic: '', vi: '' })).filter((h) => h.text),
      upgrade: res.correction?.nativeUpgrade && res.correction.nativeUpgrade !== userText
        ? { text: res.correction.nativeUpgrade, whyVi: res.correction.whyVi || '' }
        : null,
    };
  },
  offlineFallback: ({ userText, turnSeed }) => {
    const corr = analyzeTeacherCorrectionOffline(userText);
    return {
      text: turnSeed?.text || '',
      phonetic: turnSeed?.phonetic || '',
      vi: turnSeed?.vi || '',
      hints: turnSeed?.hints || [],
      upgrade: corr?.nativeUpgrade && corr.nativeUpgrade !== userText
        ? { text: corr.nativeUpgrade, whyVi: corr.whyVi || '' }
        : null,
    };
  },
  onTurnComplete: ({ xp, blind }) => {
    try {
      storage.recordActivity({ xp, minutes: 1, spokenTurns: 1, score: blind ? 92 : 88, label: 'Live AI Voice Call 2.0' });
      storage.recordSkillScore('fluency', 90);
      storage.recordSkillScore('listening', blind ? 94 : 86);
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

  const runFlowActionEn = (action) => {
    if (action === 'live-call') return liveCallEn.open();
    if (action === 'fluency-432') return proStudioEn.openFluencyStudio('432');
    if (action === 'fluency-retell') return proStudioEn.openFluencyStudio('retell');
    if (action === 'fluency-native') return proStudioEn.openFluencyStudio('native');
    if (action === 'commute-vault') return proStudioEn.openCommuteMode('vault');
    if (action === 'commute-packs') return proStudioEn.openCommuteMode('packs');
    if (action === 'srs') return proStudioEn.openSrsDeckModal();
    if (action === 'reflex-brain') return proStudioEn.openReflexBrainModal();
  };

  window.addEventListener('uspeak:flow-action', (e) => {
    if (!e?.detail?.lang || e.detail.lang === 'en') {
      runFlowActionEn(e.detail?.action);
    }
  });

  const launchAddictiveFeedEn = () =>
    openAddictiveFeedModal({
      lang: 'en',
      speechEngine,
      onReward: ({ xp = 15, gems = 0, label = 'Lướt Phản Xạ 60s' }) => {
        try {
          storage.recordActivity({ xp, minutes: 1, spokenTurns: 1, score: 92, label });
          if (gems > 0) {
            const st = storage.getState();
            st.stats.gems = (st.stats.gems || 0) + gems;
            storage.saveState?.();
          }
          renderMain?.();
        } catch {}
      },
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
      onSwitchToDrama: () => launchDramaStudioEn(),
    });

  const launchDramaStudioEn = () =>
    openInteractiveDramaModal({
      lang: 'en',
      speechEngine,
      onReward: ({ xp = 35, gems = 2, label = 'Phim Ngắn Tương Tác' }) => {
        try {
          storage.recordActivity({ xp, minutes: 2, spokenTurns: 2, score: 94, label });
          if (gems > 0) {
            const st = storage.getState();
            st.stats.gems = (st.stats.gems || 0) + gems;
            storage.saveState?.();
          }
          renderMain?.();
        } catch {}
      },
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
      onSwitchToFeed: () => launchAddictiveFeedEn(),
    });

  const rewardArcadeEn = ({ xp = 25, gems = 0, label = 'Đấu Trường Boss' }) => {
    try {
      storage.recordActivity({ xp, minutes: 1, spokenTurns: 1, score: 92, label });
      if (gems > 0) {
        const st = storage.getState();
        st.stats.gems = (st.stats.gems || 0) + gems;
        storage.saveState?.();
      }
      renderMain?.();
    } catch {}
  };

  const launchBossArenaEn = () =>
    openBossArenaModal({
      lang: 'en',
      speechEngine,
      onReward: rewardArcadeEn,
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
      onOpenWheel: () => launchFortuneWheelEn(),
    });

  const launchFortuneWheelEn = () =>
    openFortuneWheelModal({
      lang: 'en',
      onReward: rewardArcadeEn,
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
      onOpenBoss: () => launchBossArenaEn(),
    });

  const launchNumbersLabEn = (initialTab = 'drill') =>
    openNumbersMasteryModal({
      speechEngine,
      initialTab,
      onReward: rewardArcadeEn,
      onToast: (msg) => { try { showToast?.(msg); } catch {} },
    });

  document.addEventListener('click', (e) => {
    const numLabBtn = e.target?.closest?.('[data-open-numbers-lab]');
    if (numLabBtn) {
      launchNumbersLabEn(numLabBtn.dataset.openNumbersTab || 'drill');
      return;
    }
    const bossBtn = e.target?.closest?.('[data-open-boss-arena]');
    if (bossBtn) {
      launchBossArenaEn();
      return;
    }
    const wheelBtn = e.target?.closest?.('[data-open-fortune-wheel]');
    if (wheelBtn) {
      launchFortuneWheelEn();
      return;
    }
    const adxFeedBtn = e.target?.closest?.('[data-open-addictive-feed]');
    if (adxFeedBtn) {
      launchAddictiveFeedEn();
      return;
    }
    const adxDramaBtn = e.target?.closest?.('[data-open-drama-studio]');
    if (adxDramaBtn) {
      launchDramaStudioEn();
      return;
    }
    const uxSearchBtn = e.target?.closest?.('[data-open-ux-search]');
    if (uxSearchBtn) {
      openUniversalSearchModal({
        lang: 'en',
        speechEngine,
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
        lang: 'en',
        appState: storage.getState(),
        speechEngine,
        onApplyVoice: ({ presetId, rate }) => {
          const preset = speechEngine.applyVoicePreset(presetId, { autoPickBestVoice: true });
          const bestVoice = speechEngine.getActiveVoice();
          storage.updateProfile({
            voicePreset: preset.id,
            speechRate: Number(rate) || preset.rate,
            speechPitch: preset.pitch,
            preferredVoice: bestVoice ? bestVoice.name : '',
            geminiTtsVoice: preset.geminiVoice,
            aiTtsVoice: preset.openaiVoice,
          });
          try { syncSpeechEngineFromStorage?.(); } catch {}
          try { renderMain?.(); } catch {}
        },
        onToast: (msg) => { try { showToast?.(msg); } catch {} },
      });
      return;
    }
    const flowBtn = e.target?.closest?.('[data-ai-flow-action]');
    if (flowBtn) {
      dispatchFlowAction('en', flowBtn.dataset.aiFlowAction);
      return;
    }
    const callBtn = e.target?.closest?.('[data-live-call-action]');
    if (callBtn) {
      liveCallEn.handleAction(callBtn.dataset.liveCallAction, callBtn.dataset.liveCallTopic || null);
      return;
    }
    const immBtn = e.target?.closest?.('[data-immersion-action]');
    if (immBtn) {
      immersionEn.handleAction(immBtn.dataset.immersionAction);
      return;
    }
    const btn = e.target?.closest?.('[data-pro-action]');
    if (!btn) return;
    proStudioEn.handleAction(btn.dataset.proAction);
  });
}

function loadSavedScaffoldLevel() {
  try {
    const raw = Number(localStorage.getItem('uspeak_scaffold_level'));
    if (raw >= 1 && raw <= 4) return raw;
  } catch (_) {}
  return 1; // Default to Bậc 1 (🟢 Dễ — ẩn 2–3 từ + gợi ý cách trả lời) so user catches rhythm immediately
}

const ui = {
  tab: 'today',
  elsa: {
    activeTool: null, // null | 'speech-analyzer' | 'dictionary' | 'short-videos' | 'shadowing' | 'meeting-recorder' | 'grammar-tutor' | 'study-set'
    learnSubMode: 'chapters', // chapters | roadmap90 | vocab
    activeChapterIdx: 0,
    tutorFilter: 'all', // all | lang | pro
    exploreSeg: 'sets', // sets | courses | topics
    progressSub: 'profile', // profile | achievements | leaderboard
    customRoleplayOpen: false,
    customRpTopic: '',
    customRpPartner: 'US Business Partner',
    // Speech Analyzer state
    saPromptIdx: pickDailyIndex(SPEECH_ANALYZER_PROMPTS.length, { lang: 'en', salt: 1 }),
    saListening: false,
    saStartTs: 0,
    saElapsedSec: 0,
    saTranscript: '',
    saResult: null,
    // Dictionary state
    dictQuery: '',
    dictEntry: null,
    dictLoading: false,
    dictListening: false,
    dictScore: null,
    // Short Videos state
    videoIdx: pickDailyIndex(SHORT_VIDEO_CLIPS.length, { lang: 'en', salt: 2 }),
    videoListening: false,
    videoScore: null,
    // Shadowing state
    shadowTopicId: null,
    shadowIdx: 0,
    shadowSpeed: 1.0,
    shadowListening: false,
    shadowScore: null,
    shadowGenerating: false,
    shadowCustomOpen: false,
    // Meeting Recorder state
    mtgRecording: false,
    mtgStartTs: 0,
    mtgElapsedSec: 0,
    mtgEntries: [],
    mtgInterim: '',
    mtgReport: null,
    // Grammar Tutor state
    grammarIdx: getNextUnpassedGrammar('en', GRAMMAR_TUTOR_LESSONS)?.idx ?? 0,
    grammarListening: false,
    grammarScore: null,
    // Study Set runner state
    activeStudySetId: STUDY_SETS[pickDailyIndex(STUDY_SETS.length, { lang: 'en', salt: 4 })]?.id || 'set-ev-exec',
    studySetPhraseIdx: 0,
    studySetListening: false,
    studySetScore: null,
  },
  emailSending: false,
  emailStatus: null, // { type: 'ok' | 'warn' | 'err', text: string }
  // Gói 1: Focus Mode, Real-World Ambience & Live Voice Call (Car Mode)
  focusMode: false,
  listenAmbience: 'quiet', // quiet | meeting | cafe | airport
  listenVariety: false,
  listenVoiceCycle: 0,
  voiceCallOpen: false,
  voiceCallTopic: 'ev', // ev | negotiation | travel | daily
  voiceCallBlind: false,
  voiceCallState: 'idle', // idle | speaking | listening | thinking | summary
  voiceCallTurns: 0,
  voiceCallSeconds: 0,
  voiceCallCaptionEn: '',
  voiceCallCaptionVi: '',
  voiceCallLastCorrection: null,
  voiceCallInterim: '',
  voiceCallKbdOpen: false,
  voiceCallHistory: [],
  // Gói 2: AI Real-Audio Analysis & A/B Waveform state
  studioAiAudio: null,
  studioAiLoading: false,
  studioUserEnvelope: null,
  studioAbPhase: 'idle', // idle | native | user
  // Gói 3: Instant 3-Min Executive Meeting Prep state
  meetingBriefInput: '',
  meetingPrepActive: null,
  meetingPrepLoading: false,
  meetingRpIdx: 0,
  meetingRpListening: false,
  meetingRpInterim: '',
  meetingRpFeedback: null,
  // Pronunciation Studio state (always lands on next unpassed sentence!)
  activeDrillId: getNextUnpassedPhoneme('en', getActiveEnPhonemeDrills())?.drill?.id || getActiveEnPhonemeDrills()[0].id,
  activePhraseIdx: getNextUnpassedPhoneme('en', getActiveEnPhonemeDrills())?.phraseIdx || 0,
  customSentence: '',
  studioScore: null,
  studioRecordingUrl: null,
  studioListening: false,
  studioInterim: '',
  studioTipOpen: false,
  studioKbdOpen: false,
  // Conversation & Speaking Reflex state
  convSubMode: 'classroom', // classroom | listening | scenarios | reflex | game
  activeScenarioId: null,
  chatMessages: [],
  chatTurnIndex: 0,
  chatShowVi: true,
  chatBlindMode: false,
  chatHintOpen: false,
  chatHintTab: 0,
  chatKbdOpen: false,
  chatActiveOpenerId: null,
  chatActiveTopicTag: '',
  chatListening: false,
  chatInterim: '',
  chatFinished: false,
  // Live 1-on-1 Online Classroom state
  activeClassId: null,
  classPhase: 'warmup', // warmup | teach | roleplay | report
  classLessonIdx: 0,
  classRoleTurnIdx: 0,
  classShowVi: true,
  classBlindMode: false,
  classListening: false,
  classStopping: false,
  classThinking: false,
  classInterim: '',
  classTeacherSpeech: '',
  classTeacherVi: '',
  classLastScore: null,
  classLastCorrection: null,
  classLastFluency: null,
  classLastRecordingUrl: null,
  classDialogue: [],
  classSessionScores: [],
  classSessionWpms: [],
  classSessionTurns: 0,
  // Blind Listening-to-Speaking Trainer state
  listenPack: 'ev', // ev | fast | work | life | all
  listenIdx: 0,
  listenScaffoldLevel: loadSavedScaffoldLevel(), // 1=Dễ (ẩn 2–3 từ), 2=Vừa (50%), 3=Từ khóa, 4=Ẩn hết
  replyCoachForceShow: false,
  listenRevealLevel: 0, // 0 = follow scaffold level, 2 = full transcript + linking decode
  listenPickedIntent: null,
  listenListening: false,
  listenInterim: '',
  listenReplyResult: null,
  listenCorrection: null,
  listenRecordingUrl: null,
  listenFluency: null,
  // 5-Minute Turbo Speaking Sprint state (3-Speed Shadowing + Blind Clip + Weak-Word Laser Drill)
  turboStep: 0, // 0 = Speed Shadowing, 1 = Blind Reflex, 2 = Weak-Word Laser Drill
  turboSeed: 0,
  turboSpeed: 1.0, // 0.82 | 1.0 | 1.15
  turboListening: false,
  turboInterim: '',
  turboShadowScore: null,
  turboBlindRevealFull: false,
  turboBlindResult: null,
  turboBlindCorrection: null,
  turboWeakIdx: 0,
  turboWeakCleared: [],
  turboWeakScore: null,
  turboRecordingUrl: null,
  // Speaking Reflex Gym state
  reflexPack: 'ev', // ev | work | life | all
  reflexIdx: 0,
  reflexListening: false,
  reflexInterim: '',
  reflexResult: null,
  reflexRecordingUrl: null,
  // Speak-To-Pass Game state
  gameStageNum: 1,
  gameHearts: 3,
  gameCombo: 0,
  gameListening: false,
  gameInterim: '',
  gameLastResult: null, // { passed, scoreObj, stars, recordingUrl }
  // Vocab SRS state
  vocabFilter: 'ev-exec', // ev-exec | due | learning | mastered | all
  vocabCardIdx: 0,
  vocabFlipped: false,
  vocabSpeakScore: null,
  vocabListening: false,
  // Lesson Runner Modal state
  lessonDayNum: null,
  lessonStep: 'vocab', // vocab | sentences | roleplay
  lessonItemIdx: 0,
  lessonScore: null,
  lessonRecordingUrl: null,
  lessonListening: false,
  lessonInterim: '',
  // ELSA-style speaking dock toggles per view key
  elsaHintOpen: {},
  elsaKbdOpen: {},
  // Streamlined UX navigation, filters & collapsible panels
  roadmapWeek: null, // null = auto active week, or week number 1..13, or 'all'
  radarExpanded: false,
  classFilter: 'all', // all | ev | biz | life
  scenarioFilter: 'all', // all | ev | biz | life
  vocabAddOpen: false,
  // 30-Day 8:00 AM Auto-Upgrades Hub state
  activeUpgradeFeature: 'bootcamp15', // bootcamp15 | warmup60 | reflex2s | ... | infiniteCoach
  upgradePhaseFilter: 1, // 1 | 2 | 3 | 4
  bootcampStage: 0,
  bootcampListenIdx: 0,
  bcListening: false,
  bcInterim: '',
  bcLastResult: null,
  extIdx: 0,
  extListening: false,
  extInterim: '',
  extFeedback: null,
  extQuizPicked: null,
  extQuizScore: 0,
  surpriseAnswered: false,
  extEmailDraft: null,
  warmupIdx: 0,
  warmupCleared: [],
  warmupScore: null,
  warmupListening: false,
  warmupInterim: '',
  r2Idx: 0,
  r2Countdown: 0,
  r2Listening: false,
  r2StartTs: 0,
  r2Interim: '',
  r2Result: null,
  diaryListening: false,
  diaryInterim: '',
  diaryResult: null,
  radioPlaying: false,
  radioPack: 'all',
  radioIdx: 0,
  radioStepText: '',
  vi2usInput: '',
  vi2usLoading: false,
  vi2usResult: null,
  pqaIdx: 0,
  pqaListening: false,
  pqaInterim: '',
  pqaFeedback: null,
  replayListening: false,
  replayInterim: '',
  replayLastScore: null,
};

const MIC_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`;
const STOP_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="3"/></svg>`;
const BULB_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/></svg>`;
const KEYBOARD_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8"/></svg>`;
const PLAY_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>`;

// Reusable ELSA-inspired dark ambient speaking card & dock
function renderElsaSpeakDock({
  dockKey,
  micBtnId,
  waveformId = '',
  statusId = '',
  listening = false,
  interim = '',
  idleLabel = 'Chạm để nói',
  listeningLabel = 'Đang nghe... Chạm để gửi',
  headerHtml = '',
  promptEyebrow = '',
  promptText = '',
  promptVi = '',
  promptId = '',
  promptAudio = '',
  blindBlur = false,
  blindHint = '',
  stepsTotal = 0,
  stepActiveIdx = 0,
  feedbackHtml = '',
  hintHtml = '',
  inputId = '',
  submitId = '',
  inputPlaceholder = 'Hoặc gõ câu tiếng Anh của anh...',
  submitLabel = 'Gửi →',
  compact = false,
}) {
  const hintOpen = Boolean(ui.elsaHintOpen[dockKey]);
  const kbdOpen = Boolean(ui.elsaKbdOpen[dockKey]);
  const hasPrompt = Boolean(promptText || stepsTotal > 0 || headerHtml);
  const speakTarget = promptAudio || promptText;

  const progressHtml =
    stepsTotal > 0
      ? `
        <div class="elsa-progress-bars" aria-hidden="true">
          ${Array.from({ length: stepsTotal })
            .map(
              (_, i) =>
                `<span class="elsa-progress-seg ${i < stepActiveIdx ? 'done' : i === stepActiveIdx ? 'active' : ''}"></span>`
            )
            .join('')}
        </div>
      `
      : '';

  const topHtml = hasPrompt
    ? `
      <div class="elsa-speak-top">
        ${headerHtml}
        ${progressHtml}
        ${promptEyebrow ? `<div class="elsa-prompt-eyebrow">${esc(promptEyebrow)}</div>` : ''}
        ${
          promptText
            ? `
              <div class="elsa-prompt-row">
                <div
                  class="elsa-prompt-text ${blindBlur ? 'blind-text-blur' : ''}"
                  ${promptId ? `id="${esc(promptId)}"` : ''}
                  ${blindBlur ? 'title="Bấm để tạm mở xem chữ"' : ''}
                >${esc(promptText)}</div>
                ${
                  speakTarget
                    ? `
                      <div class="elsa-play-group">
                        <button type="button" class="elsa-play-btn" data-speak-normal="${esc(speakTarget)}" aria-label="Nghe giọng Mỹ chuẩn" title="Nghe giọng Mỹ chuẩn">
                          ${PLAY_SVG}
                        </button>
                        <button type="button" class="elsa-slow-btn" data-speak-slow="${esc(speakTarget)}" aria-label="Nghe chậm" title="Nghe chậm tách âm">
                          🐢
                        </button>
                      </div>
                    `
                    : ''
                }
              </div>
            `
            : ''
        }
        ${!blindBlur && promptVi ? `<div class="elsa-prompt-vi">${esc(promptVi)}</div>` : ''}
        ${blindBlur && blindHint ? `<div class="elsa-prompt-vi" style="font-size:12px;">${esc(blindHint)}</div>` : ''}
      </div>
    `
    : '';

  const eqBarsHtml = `<div class="studio-eq-bars ${listening ? 'active' : ''}" id="elsa-eq-${esc(dockKey)}" aria-hidden="true">${'<span></span>'.repeat(15)}</div>`;

  const liveMiddleHtml = `
    <div class="elsa-stage-middle">
      ${eqBarsHtml}
      ${waveformId ? `<canvas id="${esc(waveformId)}" class="waveform-canvas ${listening ? '' : 'hidden'}"></canvas>` : ''}
      <div class="elsa-live-transcript ${listening && interim ? '' : 'hidden'}" id="elsa-live-tr-${esc(dockKey)}">${listening && interim ? `"${esc(interim)}"` : ''}</div>
      ${feedbackHtml}
      ${
        hintHtml && hintOpen
          ? `<div class="elsa-hint-box" id="elsa-hint-${esc(dockKey)}">${hintHtml}</div>`
          : ''
      }
    </div>
  `;

  const leftBtnHtml = hintHtml
    ? `
      <button
        type="button"
        class="elsa-side-btn ${hintOpen ? 'active' : ''}"
        data-elsa-toggle-hint="${esc(dockKey)}"
        aria-label="Xem gợi ý mẫu câu"
        title="${hintOpen ? 'Ẩn gợi ý' : 'Bấm xem gợi ý câu mẫu'}"
      >
        ${BULB_SVG}
      </button>
    `
    : `<span class="elsa-side-placeholder" aria-hidden="true"></span>`;

  const rightBtnHtml = inputId
    ? `
      <button
        type="button"
        class="elsa-side-btn ${kbdOpen ? 'active' : ''}"
        data-elsa-toggle-kbd="${esc(dockKey)}"
        aria-label="Mở khung gõ chữ"
        title="${kbdOpen ? 'Ẩn khung gõ chữ' : 'Gõ câu tiếng Anh bằng bàn phím'}"
      >
        ${KEYBOARD_SVG}
      </button>
    `
    : `<span class="elsa-side-placeholder" aria-hidden="true"></span>`;

  const kbdDrawerHtml = inputId
    ? `
      <div class="elsa-kbd-drawer ${kbdOpen ? '' : 'hidden'}" id="elsa-kbd-${esc(dockKey)}">
        <input
          type="text"
          id="${esc(inputId)}"
          class="text-input"
          placeholder="${esc(inputPlaceholder)}"
          value="${esc(interim)}"
        />
        <button type="button" class="elsa-kbd-send" id="${esc(submitId)}">${esc(submitLabel)}</button>
      </div>
    `
    : '';

  return `
    <div class="elsa-speak-card ${compact ? 'compact' : ''} ${hasPrompt ? 'has-prompt' : ''}" data-elsa-dock="${esc(dockKey)}">
      ${topHtml}
      ${liveMiddleHtml}
      <div class="elsa-dock">
        <p class="elsa-dock-label ${listening ? 'listening' : ''}" ${statusId ? `id="${esc(statusId)}"` : ''}>
          ${listening ? esc(listeningLabel) : esc(idleLabel)}
        </p>
        <div class="elsa-dock-row">
          ${leftBtnHtml}
          <button
            type="button"
            class="mic-btn-main ${listening ? 'listening' : ''}"
            id="${esc(micBtnId)}"
            aria-label="${listening ? 'Dừng nói' : idleLabel}"
          >
            ${listening ? STOP_SVG : MIC_SVG}
          </button>
          ${rightBtnHtml}
        </div>
      </div>
      ${kbdDrawerHtml}
    </div>
  `;
}

// ==================== GÓI 2: 5-SKILL ELSA RADAR CHART (PURE SVG) ====================
function renderSkillRadarCard() {
  const radar = storage.getSkillRadarMetrics();
  const cx = 145;
  const cy = 124;
  const maxR = 68;
  const n = radar.axes.length;

  const pointAt = (idx, ratio) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / n;
    return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
  };

  const gridRings = [0.25, 0.5, 0.75, 1]
    .map((r) => {
      const pts = radar.axes.map((_, i) => pointAt(i, r).map((v) => v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(16,50,94,0.12)" stroke-width="1" />`;
    })
    .join('');

  const spokes = radar.axes
    .map((_, i) => {
      const [x, y] = pointAt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(16,50,94,0.12)" stroke-width="1" />`;
    })
    .join('');

  const dataPts = radar.axes
    .map((ax, i) => pointAt(i, Math.max(0.18, ax.score / 100)).map((v) => v.toFixed(1)).join(','))
    .join(' ');

  const dataDots = radar.axes
    .map((ax, i) => {
      const [x, y] = pointAt(i, Math.max(0.18, ax.score / 100));
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#0084ff" stroke="#ffffff" stroke-width="1.5" />`;
    })
    .join('');

  const axisLabels = radar.axes
    .map((ax, i) => {
      const [x, y] = pointAt(i, 1.24);
      const anchor = Math.abs(x - cx) < 10 ? 'middle' : x > cx ? 'start' : 'end';
      return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" font-size="10.5" font-weight="700" fill="#10325E">${esc(ax.short)}</text>`;
    })
    .join('');

  return `
    <section class="card radar-card-shell" id="skill-radar-section">
      <div class="radar-summary-bar">
        <div class="radar-summary-main">
          <span class="chip chip-coral" id="radar-overall-chip">📊 ELSA Score: ${radar.overall}%</span>
          <div class="radar-mini-pills">
            ${radar.axes
              .map(
                (ax) => `<span class="radar-mini-pill">${esc(ax.short)} <strong>${ax.score}%</strong></span>`
              )
              .join('')}
          </div>
        </div>
        <div class="radar-summary-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="radar-backup-btn">💾 Sao lưu</button>
          <button type="button" class="btn btn-ghost btn-sm" id="toggle-radar-btn" aria-expanded="${ui.radarExpanded ? 'true' : 'false'}">
            ${ui.radarExpanded ? 'Thu gọn ▲' : 'Biểu đồ ▼'}
          </button>
        </div>
      </div>

      ${
        ui.radarExpanded
          ? `
            <div class="skill-radar-card" style="margin-top:16px; padding-top:14px; border-top:1px solid var(--border-hairline);">
              <div class="skill-radar-svg-wrap">
                <svg viewBox="0 0 290 245" width="276" height="234" style="max-width:100%; height:auto;" role="img" aria-label="Biểu đồ Radar 5 kỹ năng tiếng Anh">
                  ${gridRings}
                  ${spokes}
                  <polygon points="${dataPts}" fill="rgba(0,132,255,0.22)" stroke="#0084ff" stroke-width="2.2" />
                  ${dataDots}
                  ${axisLabels}
                </svg>
              </div>

              <div class="skill-radar-bars">
                ${radar.axes
                  .map(
                    (ax) => `
                  <div class="skill-bar-row">
                    <div class="skill-bar-head">
                      <span>${esc(ax.label)}</span>
                      <span style="color:#0077eb;">${ax.score}%</span>
                    </div>
                    <div class="skill-bar-track">
                      <div class="skill-bar-fill" style="width:${ax.score}%;"></div>
                    </div>
                  </div>
                `
                  )
                  .join('')}
                <p style="font-size:12.5px; color:var(--ink-muted); margin-top:4px;">
                  💡 Tự cập nhật sau mỗi bài Phát âm, Nghe ẩn chữ, Lớp 1–1, Gọi rảnh tay và Ôn từ vựng.
                </p>
              </div>
            </div>
          `
          : ''
      }
    </section>
  `;
}

// ==================== GÓI 2: A/B WAVEFORM & REAL-AUDIO PHONEME PANEL ====================
function renderABComparePanel({ canvasId, targetText, recordingUrl, scoreObj, aiAudio, aiLoading = false, btnId = 'studio-ab-play-btn' }) {
  if (!scoreObj) return '';
  const hasGeminiKey = Boolean(storage.getState().profile?.geminiApiKey);
  const issues = aiAudio?.phonemeIssues || [];

  return `
    <div class="ab-compare-card" id="ab-compare-panel">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
        <div>
          <span style="font-size:11.5px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:#7dd3fc;">
            🌊 So sánh A/B Sóng âm & Soi lỗi Trọng âm / Âm vị
          </span>
          <div style="font-size:12.5px; color:#cbd5e1; margin-top:2px;">
            ${
              aiLoading
                ? '⏳ Gemini Audio đang nghe trực tiếp file giọng thật của anh...'
                : aiAudio?.source === 'gemini-audio'
                  ? '🧠 Đã chấm trực tiếp từ file giọng thật bằng Gemini Audio!'
                  : hasGeminiKey
                    ? '🎯 Phân tích khẩu hình, trọng âm & âm cuối chuẩn Mỹ (ghi âm bằng Mic để kích hoạt Gemini Audio)'
                    : '🎯 Đang chạy bộ soi Trọng âm & Âm vị Offline (cài Gemini API Key miễn phí để AI nghe trực tiếp file ghi âm)'
            }
          </div>
        </div>
        <button type="button" class="elsa-kbd-send" style="padding:8px 14px;" id="${esc(btnId)}">
          ${ui.studioAbPhase === 'native' ? '🔊 Đang phát Giọng Mỹ...' : ui.studioAbPhase === 'user' ? '🎙 Đang phát Giọng anh...' : '🔁 Nghe So sánh A/B (Mỹ ↔ Anh)'}
        </button>
      </div>

      <div class="ab-legend">
        <span><span class="ab-dot" style="background:#38bdf8;"></span>Nhịp & đỉnh trọng âm Giọng Mỹ chuẩn (trên)</span>
        <span><span class="ab-dot" style="background:${scoreObj.overall >= 80 ? '#34d399' : '#fb7185'};"></span>Sóng năng lượng Giọng anh (dưới)</span>
      </div>

      <canvas id="${esc(canvasId)}" class="ab-canvas" width="560" height="104"></canvas>

      ${
        aiAudio
          ? `
            <div style="display:flex; gap:8px; flex-wrap:wrap; font-size:12px;">
              <span class="chip" style="background:rgba(56,189,248,0.16); color:#bae6fd; border:1px solid rgba(56,189,248,0.3);">Phát âm: <strong>${aiAudio.pronunciation}%</strong></span>
              <span class="chip" style="background:rgba(129,140,248,0.18); color:#c7d2fe; border:1px solid rgba(129,140,248,0.3);">Trọng âm: <strong>${aiAudio.stress}%</strong></span>
              <span class="chip" style="background:rgba(52,211,153,0.16); color:#a7f3d0; border:1px solid rgba(52,211,153,0.3);">Âm cuối: <strong>${aiAudio.endingSounds}%</strong></span>
              <span class="chip" style="background:rgba(251,191,36,0.16); color:#fde68a; border:1px solid rgba(251,191,36,0.3);">Ngữ điệu: <strong>${aiAudio.intonation}%</strong></span>
            </div>
            <div style="font-size:13px; color:#e2e8f0; line-height:1.5;">💬 ${esc(aiAudio.coachingVi)}</div>
          `
          : ''
      }

      ${
        issues.length
          ? `
            <div class="phoneme-trap-grid">
              ${issues
                .map(
                  (it) => `
                <div class="phoneme-trap-item ${it.severity === 'fix' ? 'fix' : ''}">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
                    <strong style="color:#ffffff; font-size:14px;">${esc(it.stress || it.word)}</strong>
                    <button type="button" class="elsa-slow-btn" style="width:28px; height:28px; font-size:12px;" data-speak-word="${esc(it.word)}" title="Nghe từ này">🔊</button>
                  </div>
                  <span style="font-size:11.5px; color:#fde68a; font-weight:700;">🎯 ${esc(it.sound)}</span>
                  <span style="font-size:12px; color:#dbeafe; line-height:1.45;">${esc(it.mouthTipVi)}</span>
                </div>
              `
                )
                .join('')}
            </div>
          `
          : ''
      }
    </div>
  `;
}

// ==================== GÓI 3: INSTANT 3-MIN EXECUTIVE MEETING PREP ====================
function renderMeetingPrepView() {
  const savedList = storage.getMeetingPreps();
  const pack = ui.meetingPrepActive;
  const hasGemini = Boolean(storage.getState().profile?.geminiApiKey);

  let packHtml = '';
  if (pack) {
    const turn = pack.roleplay?.[ui.meetingRpIdx % pack.roleplay.length] || pack.roleplay?.[0];
    const turnNum = (ui.meetingRpIdx % pack.roleplay.length) + 1;

    packHtml = `
      <section class="card" style="display:flex; flex-direction:column; gap:18px;" id="meeting-prep-pack">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="chip chip-coral">📋 ${esc(pack.badge)}</span>
            <span class="chip chip-navy">${pack.source === 'gemini' ? '🧠 Tạo riêng bằng Gemini AI' : '⚡ Bộ thực chiến Giám đốc EV'}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="meeting-prep-clear-btn">← Tạo cuộc họp khác</button>
        </div>

        <div class="card-subtle" style="font-size:13.5px; color:var(--ink-primary);">
          <strong>📌 Đề bài cuộc họp của anh:</strong> ${esc(pack.brief)}
        </div>

        <div>
          <h3 style="font-size:15.5px; color:var(--navy-900); margin-bottom:10px;">1️⃣ 5 cụm từ "đắt giá" dùng ngay trong cuộc họp (Bấm để nghe giọng Mỹ)</h3>
          <div class="meeting-phrase-grid">
            ${(pack.powerPhrases || [])
              .map(
                (p) => `
              <div class="meeting-phrase-card">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
                  <strong style="color:var(--navy-900); font-size:14.5px;">${esc(p.word)}</strong>
                  <button type="button" class="btn btn-ghost btn-sm" style="padding:3px 7px;" data-speak-normal="${esc(p.word)}">🔊</button>
                </div>
                <span style="font-family:var(--font-mono); font-size:11.5px; color:var(--coral-600);">${esc(p.ipa || '')}</span>
                <span style="font-size:12.5px; color:var(--ink-secondary);">${esc(p.vi)}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <h3 style="font-size:15.5px; color:var(--navy-900);">2️⃣ 3 câu mẫu mở đầu, xử lý phản biện & chốt họp chuẩn Giám đốc</h3>
          ${(pack.scripts || [])
            .map(
              (s) => `
            <div class="meeting-script-card">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span style="font-size:12px; font-weight:700; color:#0077eb; text-transform:uppercase;">${esc(s.stage)}</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(s.en)}">🔊 Nghe Mỹ</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(s.en)}">🐢 Chậm</button>
                </div>
              </div>
              <div style="font-size:15px; font-weight:700; color:var(--navy-900); line-height:1.45;">"${esc(s.en)}"</div>
              <div style="font-size:13px; color:var(--ink-secondary);">${esc(s.vi)}</div>
            </div>
          `
            )
            .join('')}
        </div>

        ${
          turn
            ? `
              <div style="display:flex; flex-direction:column; gap:12px;">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                  <h3 style="font-size:15.5px; color:var(--navy-900);">3️⃣ Tập dượt Đóng vai Họp thật (Lượt ${turnNum} / ${pack.roleplay.length})</h3>
                  <div style="display:flex; gap:6px;">
                    <button type="button" class="btn btn-secondary btn-sm" id="meeting-rp-prev">← Lượt trước</button>
                    <button type="button" class="btn btn-primary btn-sm" id="meeting-rp-next">Lượt tiếp →</button>
                  </div>
                </div>

                ${renderElsaSpeakDock({
                  dockKey: 'meeting-prep',
                  micBtnId: 'meeting-rp-mic-btn',
                  waveformId: 'meeting-rp-waveform',
                  statusId: 'meeting-rp-status',
                  listening: ui.meetingRpListening,
                  interim: ui.meetingRpInterim,
                  idleLabel: 'Chạm để nói đáp lại đối tác',
                  listeningLabel: 'Đang nghe anh trả lời họp...',
                  promptEyebrow: `Đối tác / Ban Giám đốc hỏi · Lượt ${turnNum}/${pack.roleplay.length}`,
                  promptText: turn.partnerEn,
                  promptVi: turn.partnerVi,
                  promptAudio: turn.partnerEn,
                  stepsTotal: pack.roleplay.length,
                  stepActiveIdx: turnNum - 1,
                  hintHtml: `<strong>💡 Chiến lược đáp:</strong> ${esc(turn.hintVi)}<br/><em>Mẫu chuẩn Mỹ: "${esc(turn.sampleEn)}"</em>`,
                  inputId: 'meeting-rp-input',
                  submitId: 'meeting-rp-submit',
                  inputPlaceholder: 'Hoặc gõ câu trả lời tiếng Anh của anh...',
                  submitLabel: 'Trả lời →',
                })}

                ${
                  ui.meetingRpFeedback
                    ? `
                      <div class="score-panel" id="meeting-rp-feedback-box">
                        <div class="score-header">
                          <div class="score-ring ${ui.meetingRpFeedback.overall >= 80 ? 'good' : 'fair'}">${ui.meetingRpFeedback.overall}%</div>
                          <div style="flex:1;">
                            <strong style="color:var(--navy-900);">🎯 Phản xạ họp của anh: ${ui.meetingRpFeedback.overall}%</strong>
                            <div style="font-size:13px; color:var(--ink-secondary);">Anh nói: "${esc(ui.meetingRpFeedback.transcript)}"</div>
                          </div>
                          <button type="button" class="btn btn-coral btn-sm" id="meeting-rp-next-after">Lượt họp tiếp →</button>
                        </div>
                        ${renderEnglishCorrectionBlock(ui.meetingRpFeedback.correction, { dark: false, id: 'meeting-rp-correction' })}
                        <div class="coach-tip-box">
                          <strong>★ Câu đáp mẫu chuẩn Giám đốc Mỹ:</strong><br/>
                          "${esc(turn.sampleEn)}"
                          <button type="button" class="btn btn-secondary btn-sm" style="margin-left:8px;" data-speak-normal="${esc(turn.sampleEn)}">🔊 Nghe mẫu</button>
                        </div>
                      </div>
                    `
                    : ''
                }
              </div>
            `
            : ''
        }
      </section>
    `;
  }

  return `
    <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="meeting-prep-builder">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
        <div>
          <span class="eyebrow" style="margin:0;">Tính năng độc quyền Giám đốc · ELSA không có</span>
          <h2 style="font-size:20px; color:var(--navy-900); margin-top:2px;">📋 Chuẩn bị Cuộc họp Cấp tốc trong 3 Phút</h2>
          <p style="font-size:13.5px; color:var(--ink-secondary); margin-top:3px;">
            Nhập 1 dòng tiếng Việt về cuộc họp ngày mai — app tự tạo ngay <strong>5 cụm từ vàng + 3 câu mở đầu/phản biện + 4 lượt đóng vai tập dượt</strong>!
          </p>
        </div>
        <span class="chip ${hasGemini ? 'chip-good' : 'chip-navy'}">${hasGemini ? '🧠 Gemini AI Sẵn sàng' : '⚡ Chạy tức thì Offline'}</span>
      </div>

      <div class="meeting-prep-presets">
        ${MEETING_PREP_PRESETS.map(
          (pr) => `
          <button type="button" class="ambience-pill" data-meeting-preset="${esc(pr.brief)}">${esc(pr.label)}</button>
        `
        ).join('')}
      </div>

      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <input
          type="text"
          id="meeting-brief-input"
          class="text-input"
          style="flex:1; min-width:240px;"
          placeholder="VD: Mai họp đối tác về trễ tiến độ trạm sạc 2 tuần và đàm phán giữ nguyên giá..."
          value="${esc(ui.meetingBriefInput)}"
        />
        <button type="button" class="btn btn-coral" id="generate-meeting-prep-btn" ${ui.meetingPrepLoading ? 'disabled' : ''}>
          ${ui.meetingPrepLoading ? '⏳ Đang dựng bài họp...' : '⚡ Tạo bài họp 3 phút ngay →'}
        </button>
      </div>

      ${
        savedList.length
          ? `
            <div style="display:flex; flex-direction:column; gap:6px; padding-top:6px; border-top:1px solid var(--border-hairline);">
              <span style="font-size:12px; font-weight:700; color:var(--ink-muted); text-transform:uppercase;">📌 Cuộc họp đã chuẩn bị gần đây (Bấm để tập lại trước giờ họp):</span>
              <div class="meeting-saved-list">
                ${savedList
                  .map(
                    (item) => `
                  <button type="button" class="btn btn-secondary btn-sm" data-load-meeting-prep="${esc(item.id)}">
                    📋 ${esc(item.badge)} · ${esc(item.brief.slice(0, 34))}${item.brief.length > 34 ? '…' : ''}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
          : ''
      }
    </section>

    ${packHtml}
  `;
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Reusable Red -> Green English spoken error & naturalness correction card
function renderEnglishCorrectionBlock(correction, { dark = false, id = '' } = {}) {
  if (!correction) return '';
  const hasErr = Boolean(correction.hasMistakes && correction.mistakes?.length);
  const mistakesHtml = hasErr
    ? `
      <div class="en-mistake-list">
        ${correction.mistakes
          .map(
            (m) => `
          <div class="en-mistake-item">
            <div class="en-diff-row">
              <span class="en-error-type">${esc(m.type || 'Sửa lỗi')}</span>
              <span class="en-wrong-pill">${esc(m.wrong)}</span>
              <span style="font-weight:700;">→</span>
              <span class="en-right-pill">${esc(m.right)}</span>
            </div>
            <div class="en-mistake-reason">💡 ${esc(m.reasonVi)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `
    : '';

  const speakTarget = correction.nativeUpgrade || correction.correctedSentence || correction.whatYouSaid;

  if (dark) {
    return `
      <div class="whiteboard-diff" ${id ? `id="${esc(id)}"` : ''}>
        <div class="wb-said">📝 <strong>Anh vừa nói:</strong> "${esc(correction.whatYouSaid)}"</div>
        ${
          hasErr
            ? `<div style="font-size:13px; font-weight:700; color:#fca5a5;">🔎 Phát hiện ${correction.mistakes.length} lỗi ngữ pháp / cách diễn đạt — Cô Emma sửa ngay:</div>`
            : `<div style="font-size:13px; font-weight:700; color:#86efac;">✓ Không có lỗi ngữ pháp!</div>`
        }
        ${mistakesHtml}
        <div class="wb-upgrade">
          ${hasErr ? '✅ Câu chuẩn Mỹ sau khi sửa:' : '✨ Cô Emma nâng cấp chuẩn Mỹ:'} "${esc(speakTarget)}"
        </div>
        ${!hasErr && correction.whyVi ? `<div style="font-size:12.5px; color:rgba(255,255,255,0.9);">💡 ${esc(correction.whyVi)}</div>` : ''}
        ${
          correction.keyExpr
            ? `<div style="font-size:12px; color:#ffb49e;">🔑 Cụm vàng: <strong>${esc(correction.keyExpr)}</strong></div>`
            : ''
        }
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
          <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(speakTarget)}">🔊 Nghe câu Cô sửa</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(speakTarget)}">🐢 Chậm</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="en-correction-card ${hasErr ? 'has-errors' : 'clean'}" ${id ? `id="${esc(id)}"` : ''}>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <strong style="color:${hasErr ? '#b91c1c' : 'var(--good-700)'}; font-size:13.5px;">
          ${hasErr ? `✏️ Sửa ${correction.mistakes.length} lỗi ngữ pháp / cách nói:` : '✓ Không có lỗi ngữ pháp — Gợi ý nói chuẩn Mỹ hơn:'}
        </strong>
        <button type="button" class="btn btn-secondary btn-sm" style="padding:4px 10px;" data-speak-normal="${esc(speakTarget)}">🔊 Nghe câu đúng</button>
      </div>
      ${mistakesHtml}
      <div style="font-weight:700; font-size:15px; color:var(--navy-900);">
        ${hasErr ? '✅ Câu đúng: ' : '✨ '}"${esc(speakTarget)}"
      </div>
      ${!hasErr && correction.whyVi ? `<span style="font-size:12.5px; color:var(--ink-secondary);">💡 ${esc(correction.whyVi)}</span>` : ''}
    </div>
  `;
}

function showToast(title, body = '') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<strong>${esc(title)}</strong>${body ? `<span>${esc(body)}</span>` : ''}`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 4200);
}

function renderCoachStage({
  captionEn = '',
  captionVi = '',
  listeningUser = false,
  compact = false,
  badgeText = '',
} = {}) {
  const isSpeaking = speechEngine.isSpeaking;
  const statusLabel = listeningUser
    ? 'Đang lắng nghe anh nói...'
    : isSpeaking
      ? 'Coach Emma đang nói...'
      : badgeText || 'Coach Emma · Trực tuyến (en-US)';

  return `
    <div class="coach-stage ${compact ? 'coach-stage-compact' : ''} ${isSpeaking ? 'speaking' : ''} ${listeningUser ? 'listening-user' : ''}" data-coach-stage="true">
      <img
        src="./assets/coach-desk-listening.jpg"
        alt="Coach Emma đang ngồi trước bàn làm việc lắng nghe anh"
        class="coach-frame coach-frame-listening"
      />
      <img
        src="./assets/coach-desk-speaking.jpg"
        alt="Coach Emma đang trò chuyện tiếng Anh chuẩn Mỹ với anh"
        class="coach-frame coach-frame-speaking ${isSpeaking ? 'pulse-on' : ''}"
      />
      <div class="coach-stage-overlay-top">
        <div class="coach-live-badge" data-coach-status-badge>
          <span class="coach-live-dot"></span>
          <span data-coach-status-text>${esc(statusLabel)}</span>
          <span class="voice-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        ${
          captionEn && !compact
            ? `<button type="button" class="coach-live-badge" style="border:0;" data-speak-normal="${esc(captionEn)}" title="Nghe lại câu này">🔊 Nghe lại</button>`
            : ''
        }
      </div>
      ${
        captionEn
          ? `
            <div class="coach-stage-captions">
              <div class="coach-caption-en">"${esc(captionEn)}"</div>
              ${captionVi ? `<div class="coach-caption-vi">${esc(captionVi)}</div>` : ''}
            </div>
          `
          : ''
      }
    </div>
  `;
}

function renderClickableWords(sentence, scoreResult = null, focusWords = []) {
  const rawWords = String(sentence || '').trim().split(/\s+/).filter(Boolean);
  const focusSet = new Set(focusWords.map((w) => w.toLowerCase()));

  return rawWords
    .map((word, idx) => {
      const clean = word.replace(/[^a-zA-Z'-]/g, '');
      const wordEval = scoreResult?.words?.[idx];
      let cls = 'word-token';
      if (wordEval) {
        cls += ` score-${wordEval.status}`;
      } else if (focusSet.has(clean.toLowerCase())) {
        cls += ' focus-word';
      }
      const title = wordEval
        ? `${wordEval.score}% — Bấm để nghe giọng Mỹ từ "${clean}"`
        : `Bấm để nghe phát âm Mỹ từ "${clean}"`;
      return `<button type="button" class="${cls}" data-speak-word="${esc(clean)}" title="${esc(title)}">${esc(word)}</button>`;
    })
    .join('');
}

function renderScorePanel(scoreObj, recordingUrl, targetText) {
  if (!scoreObj) return '';
  const ringClass = scoreObj.overall >= 80 ? 'good' : scoreObj.overall >= 60 ? 'fair' : 'poor';
  return `
    <div class="score-panel">
      <div class="score-header">
        <div class="score-ring ${ringClass}">${scoreObj.overall}%</div>
        <div style="flex:1; min-width:190px;">
          <strong style="font-size:16px; display:block; color:var(--navy-900);">${esc(scoreObj.verdict)}</strong>
          <span style="font-size:13px; color:var(--ink-secondary);">Bấm vào từng từ màu vàng/đỏ phía trên để nghe lại phát âm Mỹ từng từ.</span>
        </div>
        <div class="score-metrics">
          <div class="metric-box">
            <span>Chính xác</span>
            <strong>${scoreObj.accuracy}%</strong>
          </div>
          <div class="metric-box">
            <span>Âm cuối Mỹ</span>
            <strong>${scoreObj.endingSounds}%</strong>
          </div>
          <div class="metric-box">
            <span>Trôi chảy</span>
            <strong>${scoreObj.fluency}%</strong>
          </div>
        </div>
      </div>

      <div class="heard-line">
        <strong>Hệ thống nghe được:</strong> "${esc(scoreObj.bestTranscript)}"
      </div>

      <div class="audio-controls-row" style="justify-content:flex-start;">
        ${
          recordingUrl
            ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(recordingUrl)}">▶ Nghe lại giọng của anh</button>`
            : ''
        }
        <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(targetText)}">🐢 So sánh với giọng Mỹ chậm</button>
      </div>

      <div class="coach-tip-box">
        <strong>Gợi ý chỉnh khẩu hình chuẩn Mỹ:</strong>
        <ul class="tips-list" style="margin-top:6px;">
          ${scoreObj.tips.map((t) => `<li>${esc(t)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

// ==================== GLOBAL SHELL SYNC ====================
function syncShellMeta() {
  const st = storage.getState();
  const spokenGoal = st.profile.dailySpokenGoal || 20;
  const spokenToday = st.stats.todaySpokenTurns || 0;
  const pct = Math.min(100, Math.round((spokenToday / spokenGoal) * 100));

  const streakEl = document.getElementById('sidebar-streak-count');
  const progText = document.getElementById('sidebar-daily-progress');
  const progBar = document.getElementById('sidebar-progress-bar');
  const mobStreak = document.getElementById('mobile-streak-chip');
  const mobXp = document.getElementById('mobile-xp-chip');
  const dueBadge = document.getElementById('nav-vocab-due');
  const voiceLabel = document.getElementById('active-voice-label');

  if (streakEl) streakEl.textContent = `${st.stats.streak} ngày liên tiếp`;
  if (progText) progText.textContent = `🎙 ${spokenToday} / ${spokenGoal} câu đã nói hôm nay`;
  if (progBar) progBar.style.width = `${pct}%`;
  if (mobStreak) mobStreak.textContent = `🔥 ${st.stats.streak}`;
  if (mobXp) mobXp.textContent = `🎙 ${spokenToday}`;

  const dueCount = storage.getAllVocab().filter((w) => w.isDue).length;
  if (dueBadge) dueBadge.textContent = dueCount > 99 ? '99+' : String(dueCount);

  const activeVoice = speechEngine.getActiveVoice();
  if (voiceLabel) {
    if (st.profile.aiTtsProvider === 'gemini' && st.profile.geminiApiKey) {
      voiceLabel.textContent = `Gemini AI (${st.profile.geminiTtsVoice || 'Sulafat'})`;
    } else if (st.profile.aiTtsProvider === 'openai' && st.profile.aiTtsApiKey) {
      voiceLabel.textContent = `OpenAI HD (${st.profile.aiTtsVoice || 'sage'})`;
    } else {
      const preset = VOICE_PRESETS[st.profile.voicePreset || 'warm-coach'] || VOICE_PRESETS['warm-coach'];
      const vName = activeVoice ? activeVoice.name.replace(/Microsoft |Google |Online \(Natural\) - /g, '') : 'US English';
      voiceLabel.textContent = `${vName} · ${preset.short.replace(/^[^\s]+\s/, '')}`;
    }
  }

  // Update active tab highlights (map deep legacy views onto their ELSA parent tab on mobile nav)
  const mobileParentMap = {
    today: 'today',
    learn: 'learn',
    roadmap: 'learn',
    vocab: 'learn',
    tutors: 'tutors',
    conversation: 'tutors',
    pronunciation: 'tutors',
    explore: 'explore',
    progress: 'progress',
    reminders: 'progress',
  };
  const mobileActive = mobileParentMap[ui.tab] || 'today';
  document.querySelectorAll('#desktop-nav [data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === ui.tab);
  });
  document.querySelectorAll('#mobile-nav [data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === mobileActive);
  });
}

// ==================== VIEW 1: DAILY ROADMAP ====================
function renderRoadmapView() {
  const st = storage.getState();
  const currentDayNum = st.roadmap.currentDay || 1;
  const todayLesson = ALL_DAYS.find((d) => d.day === currentDayNum) || ALL_DAYS[0];
  const avgScore = storage.getAverageScore();
  const dueVocabCount = storage.getAllVocab().filter((w) => w.isDue).length;
  const completedCount = st.roadmap.completedDays.length;

  const activeWeekObj =
    ROADMAP_WEEKS.find((w) => w.days.some((d) => d.day === currentDayNum)) || ROADMAP_WEEKS[0];
  const selectedWeek = ui.roadmapWeek ?? activeWeekObj.week;
  const visibleWeeks =
    selectedWeek === 'all'
      ? ROADMAP_WEEKS
      : ROADMAP_WEEKS.filter((w) => w.week === Number(selectedWeek));

  const shortWeekLabel = (w) => {
    const map = {
      1: 'Nền tảng',
      2: 'Âm khó',
      3: 'Công sở',
      4: 'Tự tin Mỹ',
      5: 'EV & Pin',
      6: 'Đại lý & VIP',
      7: 'Đàm phán',
      8: 'Lãnh đạo EV',
      9: 'Mỹ đời sống',
      10: 'Tài chính CFO',
      11: 'Tuyển & KPI',
      12: 'AI & Pin mới',
      13: 'Mỹ Đỉnh cao',
    };
    return map[w.week] || `Tuần ${w.week}`;
  };

  return `
    <div class="page-header compact-header">
      <div>
        <span class="eyebrow">Lộ trình ${ALL_DAYS.length} ngày · 13 tuần</span>
        <h1>Chào ${esc(st.profile.name)}, luyện giọng Mỹ nhé!</h1>
      </div>
      <div class="header-actions-row">
        <button class="btn btn-coral btn-sm" data-open-day="29" id="quick-ev-exec-btn">⚡ Chuyên đề EV</button>
        <button class="btn btn-secondary btn-sm" id="quick-remind-btn">🔔 ${esc(st.reminders.morningTime)}</button>
      </div>
    </div>

    <section class="hero-mission">
      <div style="position:relative; z-index:1;">
        <span class="eyebrow">Nhiệm vụ hôm nay · Ngày ${todayLesson.day} / ${ALL_DAYS.length}</span>
        <h2>${esc(todayLesson.title)}</h2>
        <p class="hero-desc">${esc(todayLesson.tip)}</p>
        <div class="hero-meta-row">
          <span class="hero-pill">🎯 ${esc(todayLesson.focusSound)}</span>
          <span class="hero-pill">⏱ ${todayLesson.durationMin} phút</span>
          <span class="hero-pill">✨ +${todayLesson.xp} XP</span>
        </div>
        <div class="hero-actions">
          <button class="btn btn-coral btn-lg" data-open-day="${todayLesson.day}" id="start-today-lesson-btn">
            Học Ngày ${todayLesson.day} ngay →
          </button>
          <button class="btn btn-secondary btn-lg" id="hero-open-chat-btn" style="background:rgba(255,255,255,0.14); color:#fff; border-color:rgba(255,255,255,0.28);">
            📞 Gọi với Emma
          </button>
        </div>
      </div>
      <div class="hero-coach-desktop" style="position:relative; z-index:1; display:flex; flex-direction:column; gap:8px; align-items:center;">
        ${renderCoachStage({
          compact: true,
          badgeText: 'Coach Emma · Sẵn sàng',
        })}
        <button
          type="button"
          class="btn btn-sm"
          style="background:rgba(255,255,255,0.16); color:#fff; border-color:rgba(255,255,255,0.25); width:100%;"
          data-speak-normal="Hey there! Good to see you today. Let's practice your American accent together!"
        >
          👋 Nghe Emma chào
        </button>
      </div>
    </section>

    <section class="stats-strip" aria-label="Thống kê tiến độ">
      <div class="stat-tile">
        <span class="stat-label">Chuỗi học</span>
        <div class="stat-value">🔥 ${st.stats.streak} ngày</div>
        <div class="stat-note">Kỷ lục: ${st.stats.bestStreak} ngày</div>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Phát âm Mỹ TB</span>
        <div class="stat-value">${avgScore ? `${avgScore}%` : '—'}</div>
        <div class="stat-note">${avgScore >= 80 ? 'Rất chuẩn Mỹ' : 'Luyện 1 bài hôm nay'}</div>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Tiến độ</span>
        <div class="stat-value">${completedCount} / ${ALL_DAYS.length}</div>
        <div class="stat-note">${st.stats.totalXp} XP tích lũy</div>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Từ cần ôn</span>
        <div class="stat-value">${dueVocabCount} từ</div>
        <div class="stat-note"><button class="btn btn-ghost btn-sm" style="padding:2px 0; color:var(--coral-600);" id="jump-vocab-btn">Ôn ngay →</button></div>
      </div>
    </section>

    ${renderSkillRadarCard()}

    <section class="roadmap-browser">
      <div class="roadmap-browser-head">
        <strong style="font-size:15px; color:var(--navy-900);">📅 Chọn Tuần học (${ROADMAP_WEEKS.length} tuần · ${ALL_DAYS.length} ngày)</strong>
        <button type="button" class="archive-toggle-pill ${isHideCompletedEnabled('en') ? 'active' : ''}" data-toggle-hide-completed="en">
          ${isHideCompletedEnabled('en') ? '🧹 Tự cất bài xong: BẬT' : '👀 Đang hiện cả bài xong'}
        </button>
      </div>
      <div class="week-selector-bar h-scroll-strip" role="tablist" aria-label="Chọn tuần lộ trình">
        ${ROADMAP_WEEKS.map((w) => {
          const doneInWeek = w.days.filter((d) => st.roadmap.completedDays.includes(d.day)).length;
          const isSelected = selectedWeek !== 'all' && Number(selectedWeek) === w.week;
          return `
            <button type="button" class="week-pill ${isSelected ? 'active' : ''}" data-roadmap-week="${w.week}">
              <span>T${w.week} · ${esc(shortWeekLabel(w))}</span>
              <span class="week-pill-count">${doneInWeek === w.days.length ? '✓' : `${doneInWeek}/${w.days.length}`}</span>
            </button>
          `;
        }).join('')}
        <button type="button" class="week-pill ${selectedWeek === 'all' ? 'active' : ''}" data-roadmap-week="all">
          <span>📋 Tất cả (${ALL_DAYS.length})</span>
        </button>
      </div>
    </section>

    ${visibleWeeks
      .map((w) => {
        const activeDays = [];
        const archivedDays = [];
        for (const d of w.days) {
          const isDone = st.roadmap.completedDays.includes(d.day);
          const archKey = `day-${d.day}`;
          if (isItemArchived('en', archKey, isDone)) {
            archivedDays.push({
              archiveKey: archKey,
              openValue: String(d.day),
              title: `Ngày ${d.day} · ${d.title}`,
              meta: isDone ? '✓ Đã hoàn thành tốt' : '📦 Đã cất gọn',
            });
          } else {
            activeDays.push({ d, isDone, archKey });
          }
        }

        return `
          <section class="week-block">
            <div class="week-head">
              <h3>${esc(w.title)}</h3>
              <p>${esc(w.goal)}</p>
            </div>
            ${
              activeDays.length
                ? `
                  <div class="days-grid">
                    ${activeDays
                      .map(({ d, isDone, archKey }) => {
                        const isCurrent = d.day === currentDayNum;
                        const prog = st.roadmap.dayStepProgress[String(d.day)] || {};
                        return `
                          <div class="day-card ${isDone ? 'completed' : ''} ${isCurrent ? 'current' : ''}" role="button" tabindex="0" data-open-day="${d.day}">
                            <div class="day-card-top">
                              <span class="day-num">Ngày ${d.day}</span>
                              <div style="display:flex; align-items:center; gap:5px;">
                                ${
                                  isDone
                                    ? '<span class="chip chip-good">✓ Xong</span>'
                                    : isCurrent
                                      ? '<span class="chip chip-coral">Hôm nay</span>'
                                      : `<span class="chip chip-muted">${d.durationMin}p</span>`
                                }
                                <button type="button" class="card-archive-btn" data-archive-item="${archKey}" data-archive-label="Ngày ${d.day}" title="Đã học vững? Cất gọn cho đỡ rối">📦 Cất</button>
                              </div>
                            </div>
                            <div class="day-title">${esc(d.title)}</div>
                            <div class="day-focus">🎯 ${esc(d.focusSound)}</div>
                            <div class="day-steps-dots">
                              <span class="step-dot ${prog.vocab ? 'done' : ''}">1. Từ</span>
                              <span class="step-dot ${prog.sentences ? 'done' : ''}">2. Câu</span>
                              <span class="step-dot ${prog.roleplay ? 'done' : ''}">3. Nói</span>
                            </div>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                `
                : `
                  <div class="all-clear-banner">
                    <span>🎉 Tuyệt vời! Anh đã hoàn thành / cất gọn toàn bộ tuần này.</span>
                  </div>
                `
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

// ==================== VIEW 2: PRONUNCIATION STUDIO (ELSA MODE) ====================
function renderPronunciationView() {
  const drills = getActiveEnPhonemeDrills();
  const drill = drills.find((d) => d.id === ui.activeDrillId) || drills[0];
  const isCustom = ui.activeDrillId === 'custom';
  const phraseObj = isCustom
    ? {
        text: ui.customSentence || 'Hello, I am practicing my American English pronunciation today.',
        ipa: 'Bấm vào từng từ để nghe phát âm Mỹ chuẩn',
        vi: 'Câu luyện tập tự nhập của anh — hệ thống chấm từng từ và âm cuối chuẩn Mỹ.',
        focus: [],
      }
    : drill.phrases[ui.activePhraseIdx % drill.phrases.length];

  const totalPhrases = drills.reduce((acc, d) => acc + (d.phrases?.length || 0), 0);
  const passedPhrases = drills.reduce(
    (acc, d) => acc + (d.phrases || []).filter((_, i) => isPhonemePassed('en', d.id, i)).length,
    0
  );

  return `
    <section class="card studio-v2-shell">
      <!-- Compact Studio Header: Drill Selector + Phrase Chips -->
      <div class="studio-v2-header">
        <div class="studio-v2-drills" id="studio-drill-tabs" role="tablist">
          ${drills
            .map(
              (d) => `
            <button type="button" class="drill-pill ${ui.activeDrillId === d.id ? 'active' : ''}" data-select-drill="${d.id}">
              <span class="drill-symbol">${esc(d.symbol)}</span>
              <span>${esc(d.title)}${isDrillFullyPassed('en', d) ? ' ✓' : ''}</span>
            </button>
          `
            )
            .join('')}
          <button type="button" class="drill-pill ${isCustom ? 'active' : ''}" data-select-drill="custom">
            <span class="drill-symbol">✎</span>
            <span>Tự nhập câu</span>
          </button>
        </div>

        ${
          isCustom
            ? `
              <div class="chat-kbd-row">
                <input
                  type="text"
                  id="custom-sentence-input"
                  class="text-input"
                  placeholder="Nhập câu tiếng Anh anh muốn luyện..."
                  value="${esc(ui.customSentence)}"
                />
                <button type="button" class="btn btn-primary btn-sm" id="apply-custom-sentence-btn">Luyện →</button>
              </div>
            `
            : `
              <div class="studio-v2-subbar">
                <div class="studio-v2-phrases">
                  ${drill.phrases
                    .map((_, i) => {
                      const passed = isPhonemePassed('en', drill.id, i);
                      return `
                        <button type="button" class="studio-v2-phrase-chip ${ui.activePhraseIdx === i ? 'active' : ''} ${passed ? 'passed' : ''}" data-select-phrase="${i}">
                          Câu ${i + 1}${passed ? ' ✓' : ''}
                        </button>
                      `;
                    })
                    .join('')}
                </div>
                <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
                  <button
                    type="button"
                    class="chat-tool-chip ${speechEngine.getMicStopMode() === 'manual' ? 'active' : ''}"
                    data-toggle-mic-mode="1"
                    title="Chuyển chế độ dừng Mic: Tự dừng (không bao giờ tự tắt) hoặc Nghỉ 3 giây tự chấm"
                    style="padding:3px 8px; font-size:10.5px;"
                  >
                    ${speechEngine.getMicStopMode() === 'manual' ? '✋ Mic: Tự dừng' : '⏱ Mic: 3s'}
                  </button>
                  <span style="font-size:11px; font-weight:800; color:#94a3b8; white-space:nowrap;">🎯 ${passedPhrases}/${totalPhrases}</span>
                </div>
              </div>
            `
        }
      </div>

      <!-- Flex Scrollable Center Stage: FULL sentence + IPA + Vietnamese + 1-row Audio + Score -->
      <div class="studio-v2-stage" id="studio-v2-stage">
        <div class="studio-v2-card">
          ${
            !isCustom
              ? `<div class="studio-v2-drill-meta"><span>${esc(drill.title)}</span><span>·</span><span style="font-family:var(--font-mono); color:#fbbf24;">${esc(drill.symbol)}</span></div>`
              : `<div class="studio-v2-drill-meta"><span>✎ Câu luyện tự nhập</span></div>`
          }
          <div class="studio-v2-sentence clickable-sentence" id="studio-sentence-words">
            ${renderClickableWords(phraseObj.text, ui.studioScore, phraseObj.focus)}
          </div>
          <div class="studio-v2-ipa">${esc(phraseObj.ipa)}</div>
          <div class="studio-v2-vi">🇻🇳 ${esc(phraseObj.vi)}</div>

          <div class="studio-v2-audio-row">
            <button type="button" class="studio-v2-audio-btn primary" data-speak-normal="${esc(phraseObj.text)}" id="studio-play-normal">
              🔊 Nghe chuẩn
            </button>
            <button type="button" class="studio-v2-audio-btn" data-speak-slow="${esc(phraseObj.text)}" id="studio-play-slow">
              🐢 Chậm 0.7x
            </button>
            ${
              !isCustom
                ? `<button type="button" class="studio-v2-audio-btn accent" id="studio-next-unpassed-btn">✨ Câu mới ›</button>`
                : `<span></span>`
            }
          </div>
        </div>

        ${renderScorePanel(ui.studioScore, ui.studioRecordingUrl, phraseObj.text)}
        ${renderABComparePanel({
          canvasId: 'studio-ab-canvas',
          targetText: phraseObj.text,
          recordingUrl: ui.studioRecordingUrl,
          scoreObj: ui.studioScore,
          aiAudio: ui.studioAiAudio,
          aiLoading: ui.studioAiLoading,
          btnId: 'studio-ab-play-btn',
        })}
      </div>

      <!-- PINNED BOTTOM VOICE & NON-BLOCKING TIP DOCK (ZERO SCROLLING NEEDED!) -->
      <div class="chat-studio-dock">
        <canvas id="studio-waveform" class="studio-v2-waveform ${ui.studioListening ? '' : 'hidden'}"></canvas>

        <!-- LIVE SPOKEN TRANSCRIPT STRIP: ALWAYS ABOVE TIP TRAY so tips NEVER cover words being spoken! -->
        ${
          ui.studioListening || ui.studioInterim
            ? `
              <div class="chat-live-transcript" id="studio-live-transcript">
                <strong>${ui.studioListening ? '🔴 Đang nói:' : '🎙 Vừa nói:'}</strong>
                <span id="studio-mic-status">${esc(
                  ui.studioInterim ||
                    (speechEngine.getMicStopMode() === 'manual'
                      ? 'Đang thu (KHÔNG tự tắt · đọc xong chạm nút đỏ để chấm)...'
                      : 'Đang lắng nghe giọng anh (nghỉ ~3s tự chấm · chạm nút đỏ chấm ngay)...')
                )}</span>
              </div>
            `
            : ''
        }

        <!-- COMPACT COLLAPSIBLE TIP TRAY -->
        ${
          ui.studioTipOpen
            ? `
              <div class="chat-hint-tray" id="studio-tip-tray">
                <div class="chat-hint-tabs-row">
                  <strong style="font-size:12px; color:#7dd3fc;">💡 Mẹo khẩu hình giọng Mỹ (${esc(drill.symbol || 'US')})</strong>
                  <button type="button" class="chat-hint-close" id="studio-close-tip-btn" aria-label="Đóng mẹo">✕</button>
                </div>
                <div class="chat-hint-copy" style="font-weight:600; font-size:12.5px; color:#e2e8f0;">
                  ${esc(drill.tip || 'Đọc chậm rõ âm cuối và nhấn mạnh từ khóa chính! Bấm vào từng từ phía trên để nghe riêng từ đó.')}
                </div>
              </div>
            `
            : ''
        }

        <!-- OPTIONAL INLINE KEYBOARD ROW -->
        ${
          ui.studioKbdOpen
            ? `
              <div class="chat-kbd-row">
                <input type="text" id="studio-fallback-input" class="text-input" placeholder="Gõ lại câu anh đọc để chấm nhanh..." />
                <button type="button" class="btn btn-coral btn-sm" id="studio-fallback-check">Chấm →</button>
              </div>
            `
            : ''
        }

        <!-- ALWAYS-VISIBLE PINNED BOTTOM MIC BAR -->
        <div class="chat-dock-bar">
          <button
            type="button"
            class="chat-dock-side-btn ${ui.studioTipOpen ? 'active' : ''}"
            id="studio-toggle-tip-btn"
            title="Xem mẹo khẩu hình (không che lời đang nói)"
          >💡 Mẹo</button>

          <button
            type="button"
            class="chat-mic-pill-btn ${ui.studioListening ? 'listening' : ''}"
            id="studio-mic-btn"
            aria-label="${ui.studioListening ? 'Dừng và chấm điểm' : 'Bấm đọc & chấm giọng Mỹ'}"
          >
            ${ui.studioListening ? STOP_SVG : MIC_SVG}
            <span>${ui.studioListening ? 'Đang nghe · Chạm chấm' : 'Bấm nói chấm điểm'}</span>
          </button>

          <button
            type="button"
            class="chat-dock-side-btn ${ui.studioKbdOpen ? 'active' : ''}"
            id="studio-toggle-kbd-btn"
            title="Gõ bàn phím"
          >⌨️</button>
        </div>
      </div>
    </section>
  `;
}

// ==================== VIEW 3: CONVERSATION COACH ====================
// ==================== VIEW 3: CONVERSATION & SPEAKING REFLEX HUB ====================
function getActiveReflexList() {
  if (ui.reflexPack === 'all') return SPEAKING_REFLEX_PROMPTS;
  return SPEAKING_REFLEX_PROMPTS.filter((p) => p.pack === ui.reflexPack);
}

function renderReflexGym() {
  const list = getActiveReflexList();
  const prompt = list[ui.reflexIdx % list.length] || SPEAKING_REFLEX_PROMPTS[0];
  const currentNum = (ui.reflexIdx % list.length) + 1;

  return `
    <div class="drill-tabs">
      <button type="button" class="drill-pill ${ui.reflexPack === 'ev' ? 'active' : ''}" data-reflex-pack="ev">⚡ Giám đốc & Xe điện (6)</button>
      <button type="button" class="drill-pill ${ui.reflexPack === 'work' ? 'active' : ''}" data-reflex-pack="work">💼 Họp & Công sở (6)</button>
      <button type="button" class="drill-pill ${ui.reflexPack === 'life' ? 'active' : ''}" data-reflex-pack="life">☕ Đời sống & Du lịch (6)</button>
      <button type="button" class="drill-pill ${ui.reflexPack === 'all' ? 'active' : ''}" data-reflex-pack="all">Tất cả (${SPEAKING_REFLEX_PROMPTS.length})</button>
    </div>

    <section class="card" style="display:flex; flex-direction:column; gap:18px;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="chip chip-coral">${esc(prompt.packLabel)}</span>
          <span class="chip chip-muted">Tình huống ${currentNum} / ${list.length}</span>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="reflex-prev-btn">← Trước</button>
          <button type="button" class="btn btn-primary btn-sm" id="reflex-next-btn">Tình huống tiếp →</button>
        </div>
      </div>

      ${renderCoachStage({
        captionEn: prompt.coachAsk,
        captionVi: 'Nghe Emma hỏi và bật câu tiếng Anh đáp lại ngay — đừng sợ sai ngữ pháp!',
        listeningUser: ui.reflexListening,
        badgeText: 'Phản xạ nói 5 giây · Coach Emma hỏi',
      })}

      <div class="reflex-situation-box">
        <span class="eyebrow" style="margin:0;">Tình huống thực tế dành cho anh</span>
        <div class="reflex-situation-vi">${esc(prompt.situationVi)}</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
          <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(prompt.coachAsk)}">🔊 Nghe Emma hỏi lại</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(prompt.coachAsk)}">🐢 Nghe chậm</button>
        </div>
      </div>

      ${renderElsaSpeakDock({
        dockKey: 'reflex',
        micBtnId: 'reflex-mic-btn',
        waveformId: 'reflex-waveform',
        statusId: 'reflex-mic-status',
        listening: ui.reflexListening,
        interim: ui.reflexInterim,
        idleLabel: 'Chạm để nói',
        listeningLabel: 'Đang lắng nghe... Chạm để gửi',
        promptEyebrow: `Phản xạ 5 giây · Tình huống ${currentNum}/${list.length}`,
        promptText: prompt.coachAsk,
        promptVi: prompt.situationVi,
        promptAudio: prompt.coachAsk,
        stepsTotal: Math.min(list.length, 6),
        stepActiveIdx: (currentNum - 1) % Math.min(list.length, 6),
        hintHtml: prompt.modelAnswers?.length
          ? `<strong>💡 Gợi ý cách đáp chuẩn Mỹ:</strong><br/>"${esc(prompt.modelAnswers[0].text)}"`
          : '<strong>💡 Mẹo:</strong> Nói ngắn gọn đúng trọng tâm trong 1–2 câu, đừng sợ sai ngữ pháp!',
        inputId: 'reflex-text-input',
        submitId: 'reflex-text-submit',
        inputPlaceholder: 'Gõ nhanh câu anh định nói để Emma nâng cấp...',
        submitLabel: 'Gửi →',
      })}

      ${
        ui.reflexResult
          ? `
            <div class="score-panel">
              <div class="score-header">
                <div class="score-ring ${ui.reflexResult.overall >= 80 ? 'good' : ui.reflexResult.overall >= 60 ? 'fair' : 'poor'}">${ui.reflexResult.overall}%</div>
                <div style="flex:1; min-width:200px;">
                  <strong style="font-size:16px; color:var(--navy-900); display:block;">${esc(ui.reflexResult.verdict)}</strong>
                  <span style="font-size:13px; color:var(--ink-secondary);">Anh vừa nói: "<strong>${esc(ui.reflexResult.bestTranscript)}</strong>"</span>
                </div>
                ${
                  ui.reflexRecordingUrl
                    ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(ui.reflexRecordingUrl)}">▶ Nghe lại giọng anh</button>`
                    : ''
                }
              </div>

              <div class="reflex-models-grid">
                <div class="reflex-model-card">
                  <span class="chip chip-navy" style="align-self:flex-start;">Cách nói Đơn giản & Rõ ý</span>
                  <p style="font-size:15px; font-weight:600; color:var(--ink-primary);">"${esc(prompt.modelBasic)}"</p>
                  <button type="button" class="btn btn-secondary btn-sm" style="align-self:flex-start;" data-speak-normal="${esc(prompt.modelBasic)}">🔊 Nghe mẫu</button>
                </div>
                <div class="reflex-model-card native">
                  <span class="chip chip-good" style="align-self:flex-start;">★ Cách người Mỹ Bản xứ / Giám đốc nói</span>
                  <p style="font-size:15px; font-weight:600; color:var(--ink-primary);">"${esc(prompt.modelNative)}"</p>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(prompt.modelNative)}">🔊 Nghe bản chuẩn Mỹ</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(prompt.modelNative)}">🐢 Chậm</button>
                  </div>
                </div>
              </div>

              <div class="coach-tip-box">
                <strong>🔑 Cụm đắt giá nên nhớ thành phản xạ:</strong> <span style="font-family:var(--font-display); font-weight:700; color:var(--coral-600);">"${esc(prompt.keyPhrase)}"</span> — Hãy bấm Nghe rồi đọc to lại 1 lần để khóa vào trí nhớ cơ miệng!
              </div>
            </div>
          `
          : `
            <div style="text-align:center;">
              <button type="button" class="btn btn-ghost btn-sm" id="reflex-reveal-btn">💡 Bí ý tưởng? Xem 2 câu mẫu chuẩn Mỹ trước rồi nói lại</button>
            </div>
          `
      }
    </section>
  `;
}

function renderSpeakGame() {
  const st = storage.getState();
  const game = st.game || { unlockedStage: 1, stageStars: {}, stageBestScore: {}, bestCombo: 0 };
  const unlocked = Math.max(1, game.unlockedStage || 1);
  if (ui.gameStageNum > unlocked) ui.gameStageNum = unlocked;

  const stageObj = GAME_STAGES.find((s) => s.stage === ui.gameStageNum) || GAME_STAGES[0];
  const totalStars = Object.values(game.stageStars || {}).reduce((a, b) => a + b, 0);
  const maxStars = GAME_STAGES.length * 3;
  const last = ui.gameLastResult;
  const lastScoreVal = last?.scoreObj?.overall ?? 0;
  const passedNow = Boolean(last?.passed);
  const nextStage = GAME_STAGES.find((s) => s.stage === stageObj.stage + 1);
  const outOfHearts = ui.gameHearts <= 0 && !passedNow;

  const heartsHtml = [0, 1, 2]
    .map((i) => `<span class="${i < ui.gameHearts ? '' : 'heart-lost'}">❤️</span>`)
    .join('');

  return `
    <section class="card" style="display:flex; flex-direction:column; gap:18px;">
      <div class="game-hud">
        <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
          <div class="hearts-row" title="Mạng còn lại của lượt chơi">${heartsHtml}</div>
          <span class="chip chip-coral">🔥 Combo x${ui.gameCombo} (Kỷ lục: x${game.bestCombo || 0})</span>
          <span class="chip chip-navy">⭐ ${totalStars} / ${maxStars} sao</span>
        </div>
        <span class="chip ${stageObj.isMiniBoss ? 'chip-coral' : 'chip-good'}" style="font-size:13px;">
          🔒 Chuẩn qua ải: ≥ ${stageObj.passScore}%
        </span>
      </div>

      ${renderCoachStage({
        captionEn: stageObj.targetText,
        captionVi: stageObj.vi,
        listeningUser: ui.gameListening,
        badgeText: `${stageObj.title} · Đọc đạt ≥ ${stageObj.passScore}% mới qua!`,
      })}

      <div class="target-sentence-box">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; justify-content:center;">
          <span class="chip ${stageObj.isMiniBoss ? 'chip-coral' : 'chip-navy'}">${esc(stageObj.title)}</span>
          <span class="chip chip-muted">+${stageObj.xp} XP khi qua cửa</span>
        </div>

        <div class="clickable-sentence" id="game-target-words">
          ${renderClickableWords(stageObj.targetText, last?.scoreObj || null, stageObj.focus)}
        </div>
        <div class="ipa-line">${esc(stageObj.ipa)}</div>
        <div class="vi-translation">${esc(stageObj.vi)}</div>

        <div class="gate-bar-wrap" style="max-width:480px; margin-top:6px;">
          <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:600; color:var(--ink-secondary);">
            <span>Điểm của anh: ${last ? `${lastScoreVal}%` : 'Chưa thử'}</span>
            <span>Mốc mở cổng: ${stageObj.passScore}%</span>
          </div>
          <div class="gate-bar-track">
            <div class="gate-bar-fill ${passedNow ? 'passed' : ''}" style="width:${last ? lastScoreVal : 0}%"></div>
            <div class="gate-threshold-pin" style="left:${stageObj.passScore}%" title="Mức chuẩn qua cửa ${stageObj.passScore}%"></div>
          </div>
        </div>

        <div class="audio-controls-row" style="margin-top:8px;">
          <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(stageObj.targetText)}">🔊 Nghe Emma đọc mẫu</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(stageObj.targetText)}">🐢 Nghe chậm tách âm</button>
        </div>
      </div>

      <div class="coach-tip-box">
        <strong>⚠️ Bẫy phát âm cần vượt qua ở cửa này:</strong> ${esc(stageObj.trapTip)}
      </div>

      ${
        last
          ? passedNow
            ? `
              <div class="game-banner pass" id="game-pass-banner">
                <div>
                  <strong style="font-size:17px; display:block;">🎉 QUA ẢI THÀNH CÔNG! (${lastScoreVal}% ≥ ${stageObj.passScore}%) ${'⭐'.repeat(last.stars)}</strong>
                  <span style="font-size:13.5px;">+${stageObj.xp} XP · Giọng Mỹ chuẩn sắc nét! ${nextStage ? `Cửa ${nextStage.stage} đã được mở khóa!` : 'Anh đã phá đảo toàn bộ 12 cửa ải!'}</span>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  ${
                    last.recordingUrl
                      ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(last.recordingUrl)}">▶ Nghe lại giọng anh</button>`
                      : ''
                  }
                  ${
                    nextStage
                      ? `<button type="button" class="btn btn-coral" id="game-next-stage-btn">🚪 Sang Cửa ${nextStage.stage} ngay →</button>`
                      : `<button type="button" class="btn btn-primary" id="game-replay-stage-btn">🏆 Chơi lại lấy 3 sao</button>`
                  }
                </div>
              </div>
            `
            : `
              <div class="game-banner fail" id="game-fail-banner">
                <div>
                  <strong style="font-size:16.5px; display:block;">🔒 CHƯA ĐẠT CHUẨN QUA ẢI (${lastScoreVal}% / cần ≥ ${stageObj.passScore}%)</strong>
                  <span style="font-size:13.5px;">Hệ thống nghe được: "<em>${esc(last.scoreObj.bestTranscript)}</em>". Bấm vào các từ tô đỏ/vàng phía trên để nghe lại rồi đọc lại nhé!</span>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(stageObj.targetText)}">🐢 Nghe chậm lại</button>
                  ${
                    outOfHearts
                      ? `<button type="button" class="btn btn-coral btn-sm" id="game-refill-hearts-btn">❤️ Hồi 3 tim & Thử lại</button>`
                      : ''
                  }
                </div>
              </div>
            `
          : ''
      }

      ${
        outOfHearts
          ? `
            <div style="text-align:center; padding:8px 0;">
              <p style="font-size:14px; color:var(--ink-secondary); margin-bottom:10px;">Anh vừa hết 3 tim ở lượt này — nghe chậm 1 lần rồi hồi tim chinh phục lại cửa ${stageObj.stage} nhé!</p>
              <button type="button" class="btn btn-coral btn-lg" id="game-refill-hearts-main-btn">❤️ Hồi đầy 3 tim & Đọc lại ngay</button>
            </div>
          `
          : `
            ${renderElsaSpeakDock({
              dockKey: 'game',
              micBtnId: 'game-mic-btn',
              waveformId: 'game-waveform',
              statusId: 'game-mic-status',
              listening: ui.gameListening,
              interim: ui.gameInterim,
              idleLabel: `Chạm để nói (đạt ≥ ${stageObj.passScore}% qua cửa ${stageObj.stage})`,
              listeningLabel: 'Đang nghe anh đọc... Chạm để chấm',
              hintHtml: stageObj.tip
                ? `<strong>💡 Mẹo phát âm qua ải:</strong> ${esc(stageObj.tip)}`
                : `<strong>💡 Mẹo:</strong> Bấm nghe chậm 0.75x trước rồi đọc nhấn rõ âm cuối.`,
              inputId: 'game-text-input',
              submitId: 'game-text-submit',
              inputPlaceholder: 'Hoặc gõ câu để chấm thử...',
              submitLabel: 'Chấm →',
              compact: true,
            })}
          `
      }
    </section>

    <section style="display:flex; flex-direction:column; gap:18px;">
      ${GAME_ARENAS.map((arena) => {
        const stages = GAME_STAGES.filter((s) => s.arenaId === arena.id);
        return `
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div class="week-head">
              <h3>${esc(arena.title)}</h3>
              <p>${esc(arena.subtitle)}</p>
            </div>
            <div class="stage-map-grid">
              ${stages
                .map((s) => {
                  const isUnlocked = s.stage <= unlocked;
                  const stars = (game.stageStars || {})[String(s.stage)] || 0;
                  const best = (game.stageBestScore || {})[String(s.stage)] || 0;
                  const isActive = s.stage === stageObj.stage;
                  return `
                    <button
                      type="button"
                      class="stage-node ${isActive ? 'active-stage' : ''} ${stars > 0 ? 'cleared' : ''} ${!isUnlocked ? 'locked' : ''}"
                      data-select-game-stage="${s.stage}"
                      ${!isUnlocked ? 'disabled' : ''}
                    >
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                        <span style="font-size:11.5px; font-weight:700; color:var(--ink-muted);">${isUnlocked ? `CỬA ${s.stage}` : `🔒 KHÓA`}</span>
                        <span style="font-size:12px;">${stars > 0 ? '⭐'.repeat(stars) : `≥${s.passScore}%`}</span>
                      </div>
                      <strong style="font-size:13.5px; color:var(--navy-900);">${esc(s.title.replace(/^Cửa \d+: |^Boss \d+: |^Final Boss \d+: /, ''))}</strong>
                      <span style="font-size:11.5px; color:var(--ink-secondary);">
                        ${best > 0 ? `Cao nhất: ${best}%` : isUnlocked ? 'Sẵn sàng thử thách' : `Qua Cửa ${s.stage - 1} để mở`}
                      </span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `;
      }).join('')}
    </section>
  `;
}

function renderLiveClassroom() {
  const st = storage.getState();
  const completed = st.teacher?.completedClasses || [];
  const weakWords = storage.getTopWeakWords(8);
  const hasGemini = Boolean((st.profile.geminiApiKey || '').trim());

  // Lobby: choose a live 1-on-1 online class
  if (!ui.activeClassId) {
    const nextClass = LIVE_CLASSES.find((c) => !completed.includes(c.id)) || LIVE_CLASSES[0];
    const classifyClass = (cls) => {
      const hay = `${cls.id} ${cls.badge} ${cls.title} ${cls.subtitle}`.toLowerCase();
      if (hay.includes('ev') || hay.includes('xe điện') || hay.includes('pin') || hay.includes('showroom') || hay.includes('ota') || hay.includes('adas')) return 'ev';
      if (hay.includes('cfo') || hay.includes('ngân sách') || hay.includes('họp') || hay.includes('quản lý') || hay.includes('kpi') || hay.includes('đàm phán') || hay.includes('giám đốc') || hay.includes('vip') || hay.includes('tài chính')) return 'biz';
      return 'life';
    };
    const filteredClasses =
      ui.classFilter === 'all'
        ? LIVE_CLASSES
        : LIVE_CLASSES.filter((c) => classifyClass(c) === ui.classFilter);
    const evCount = LIVE_CLASSES.filter((c) => classifyClass(c) === 'ev').length;
    const bizCount = LIVE_CLASSES.filter((c) => classifyClass(c) === 'biz').length;
    const lifeCount = LIVE_CLASSES.filter((c) => classifyClass(c) === 'life').length;

    return `
      <section class="quick-start-banner">
        <div class="quick-start-left">
          <img src="./assets/coach-emma.jpg" alt="Coach Emma" class="quick-start-avatar" width="56" height="56" />
          <div class="quick-start-copy">
            <span class="quick-start-eyebrow">${hasGemini ? '🧠 Gia sư AI Gemini 1–1' : '🎓 Lớp 1–1 cùng Cô Emma'} · Đã học ${completed.length}/${LIVE_CLASSES.length}</span>
            <strong>Tiếp theo: ${esc(nextClass.title)}</strong>
          </div>
        </div>
        <div class="quick-start-actions">
          <button type="button" class="btn btn-coral" data-start-class="${esc(nextClass.id)}" id="join-next-live-class-btn">
            🎓 Vào Buổi ${nextClass.number} ngay →
          </button>
          <button type="button" class="btn btn-secondary btn-sm" data-start-class="class-5-free-ai-tutor">
            🧠 Gia sư Tự do
          </button>
        </div>
      </section>

      ${
        weakWords.length
          ? `
            <section class="card-subtle" style="padding:12px 14px; display:flex; flex-direction:column; gap:8px;">
              <strong style="font-size:13px; color:var(--navy-900);">🎯 Từ anh hay đọc lệch (bấm để nghe chuẩn Mỹ):</strong>
              <div class="weak-words-strip">
                ${weakWords
                  .map(
                    (w) => `
                  <button type="button" class="btn btn-secondary btn-sm" data-speak-word="${esc(w.word)}" title="Bấm nghe phát âm chuẩn Mỹ">
                    🔊 ${esc(w.word)} <span style="color:var(--poor-600); font-size:11.5px;">(${w.lastScore}%)</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </section>
          `
          : ''
      }

      <div class="drill-tabs h-scroll-strip" role="tablist" aria-label="Lọc buổi học 1-1">
        <button type="button" class="drill-pill ${ui.classFilter === 'all' ? 'active' : ''}" data-class-filter="all">Tất cả (${LIVE_CLASSES.length})</button>
        <button type="button" class="drill-pill ${ui.classFilter === 'ev' ? 'active' : ''}" data-class-filter="ev">⚡ EV & Pin (${evCount})</button>
        <button type="button" class="drill-pill ${ui.classFilter === 'biz' ? 'active' : ''}" data-class-filter="biz">💼 Giám đốc & CFO (${bizCount})</button>
        <button type="button" class="drill-pill ${ui.classFilter === 'life' ? 'active' : ''}" data-class-filter="life">☕ Đời sống Mỹ (${lifeCount})</button>
        <button type="button" class="archive-toggle-pill ${isHideCompletedEnabled('en') ? 'active' : ''}" data-toggle-hide-completed="en" style="flex-shrink:0;">
          ${isHideCompletedEnabled('en') ? '🧹 Tự cất lớp xong: BẬT' : '👀 Hiện cả lớp xong'}
        </button>
      </div>

      ${(() => {
        const activeClasses = [];
        const archivedClasses = [];
        for (const cls of filteredClasses) {
          const isDone = completed.includes(cls.id);
          const archKey = `class-${cls.id}`;
          if (isItemArchived('en', archKey, isDone)) {
            archivedClasses.push({
              archiveKey: archKey,
              openValue: cls.id,
              title: `${cls.badge} · ${cls.title}`,
              meta: isDone ? '✓ Đã hoàn thành lớp' : '📦 Đã cất gọn',
            });
          } else {
            activeClasses.push({ cls, isDone, archKey });
          }
        }
        return `
          ${
            activeClasses.length
              ? `
                <section class="scenario-grid">
                  ${activeClasses
                    .map(
                      ({ cls, isDone, archKey }) => `
                      <div class="scenario-card ${cls.number <= 3 || cls.isOpenTutor ? 'featured' : ''}" role="button" tabindex="0" data-start-class="${esc(cls.id)}">
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                          <span class="chip ${cls.isOpenTutor ? 'chip-good' : 'chip-coral'}">${esc(cls.badge)}</span>
                          <div style="display:flex; align-items:center; gap:5px;">
                            ${isDone ? '<span class="chip chip-good">✓ Đã học</span>' : `<span class="chip chip-muted">⏱ ${esc(cls.duration)}</span>`}
                            <button type="button" class="card-archive-btn" data-archive-item="${esc(archKey)}" data-archive-label="${esc(cls.badge)}" title="Đã vững? Cất gọn cho đỡ rối">📦 Cất</button>
                          </div>
                        </div>
                        <h3 style="font-size:16px; color:var(--navy-900);">${esc(cls.title)}</h3>
                        <p style="font-size:13px; color:var(--ink-secondary); flex:1;">${esc(cls.subtitle)}</p>
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; font-size:12.5px; font-weight:700; color:var(--navy-800); padding-top:4px;">
                          <span>${esc(cls.level)}</span>
                          <span style="white-space:nowrap; flex-shrink:0;">Vào lớp →</span>
                        </div>
                      </div>
                    `
                    )
                    .join('')}
                </section>
              `
              : `<div class="all-clear-banner"><span>🎉 Anh đã hoàn thành / cất gọn toàn bộ lớp trong mục này!</span></div>`
          }
          ${renderArchiveDrawer({
            title: 'Đã cất gọn (Lớp 1–1 đã học tốt)',
            items: archivedClasses,
            esc,
            openActionAttr: 'data-start-class',
            openLabel: '↺ Vào ôn lại',
          })}
        `;
      })()}
    `;
  }

  // Active 1-on-1 Live Online Classroom
  const cls = LIVE_CLASSES.find((c) => c.id === ui.activeClassId) || LIVE_CLASSES[0];
  const handsFree = st.profile.handsFreeCall === true && !speechEngine._isIOSDevice();
  const hasAi = Boolean((st.profile.geminiApiKey || '').trim());
  const phases = [
    { key: 'warmup', label: '1. Khởi động' },
    { key: 'teach', label: '2. Bảng trắng' },
    { key: 'roleplay', label: '3. Đóng vai 1–1' },
    { key: 'report', label: '4. Nhận xét cuối buổi' },
  ];
  const curPhaseIdx = phases.findIndex((p) => p.key === ui.classPhase);
  const currentLesson = cls.lessons[ui.classLessonIdx % Math.max(1, cls.lessons.length)];
  const currentRoleTurn = cls.roleplay.turns[ui.classRoleTurnIdx];

  // Build Whiteboard Right Column Content by Phase
  let whiteboardHtml = '';

  if (ui.classPhase === 'warmup') {
    whiteboardHtml = `
      <div class="whiteboard-head">
        <div>
          <span class="whiteboard-label">🖍 Bảng trắng Trực tuyến · Phần 1/4</span>
          <h3 style="font-size:17px; color:#fff; margin-top:2px;">${esc(cls.warmup.whiteboardTitle)}</h3>
        </div>
        <span class="chip" style="background:rgba(255,255,255,0.14); color:#fff;">Warm-up</span>
      </div>
      <p style="font-size:13.5px; color:rgba(255,255,255,0.85);">${esc(cls.warmup.whiteboardNote)}</p>

      <div style="display:flex; flex-direction:column; gap:8px;">
        <span style="font-size:12px; font-weight:700; color:#ffb49e;">Gợi ý câu mở lời (Bấm 🔊 nghe Cô đọc mẫu):</span>
        ${cls.warmup.starters
          .map(
            (s) => `
          <div class="whiteboard-example" style="flex-direction:row; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px;">
            <span style="font-size:13.5px; font-weight:600;">"${esc(s)}"</span>
            <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(s)}">🔊</button>
          </div>
        `
          )
          .join('')}
      </div>

      ${
        ui.classLastCorrection
          ? `
            ${renderEnglishCorrectionBlock(ui.classLastCorrection, { dark: true, id: 'wb-drawer-feedback' })}
            ${
              ui.classLastFluency?.wpm
                ? `<div style="font-size:12px; color:#fde68a;">⏱ Tốc độ nói: <strong>${ui.classLastFluency.wpm} từ/phút</strong> — ${esc(ui.classLastFluency.paceLabel)}</div>`
                : ''
            }
            <div style="display:flex; justify-content:flex-end;">
              <button type="button" class="btn btn-coral btn-sm" id="class-next-step-btn">Sang Phần 2: Cô giảng Bảng trắng →</button>
            </div>
          `
          : `
            <button type="button" class="btn btn-secondary btn-sm" id="class-next-step-btn" style="align-self:flex-end; background:rgba(255,255,255,0.14); color:#fff; border-color:rgba(255,255,255,0.24);">
              Bỏ qua khởi động → Vào Bảng trắng
            </button>
          `
      }
    `;
  } else if (ui.classPhase === 'teach') {
    const isLastLesson = ui.classLessonIdx >= cls.lessons.length - 1;
    whiteboardHtml = `
      <div class="whiteboard-head">
        <div>
          <span class="whiteboard-label">🖍 Bảng trắng Trực tuyến · Mẫu ${ui.classLessonIdx + 1}/${cls.lessons.length}</span>
          <h3 style="font-size:16.5px; color:#fff; margin-top:2px;">${esc(currentLesson.title)}</h3>
        </div>
      </div>

      <div class="whiteboard-formula">
        📌 Công thức: ${esc(currentLesson.formula)}
      </div>

      <p style="font-size:13px; color:rgba(255,255,255,0.85);">💡 ${esc(currentLesson.whyVi)}</p>

      <div class="whiteboard-example">
        <div class="clickable-sentence" style="font-size:18px; justify-content:flex-start;">
          ${renderClickableWords(currentLesson.exampleEn, ui.classLastScore || null)}
        </div>
        <div style="font-family:var(--font-mono); font-size:12.5px; color:var(--navy-800);">${esc(currentLesson.exampleIpa)}</div>
        <div style="font-size:13px; color:var(--ink-secondary);">${esc(currentLesson.exampleVi)}</div>
        <div style="font-size:12px; font-weight:700; color:var(--coral-600);">🎯 Trọng tâm âm Mỹ: ${esc(currentLesson.keyHighlight)}</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
          <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(currentLesson.exampleEn)}">🔊 Cô đọc mẫu</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(currentLesson.exampleEn)}">🐢 Cô đọc chậm</button>
        </div>
      </div>

      ${
        ui.classLastScore
          ? `
            <div class="whiteboard-diff" id="wb-drawer-feedback">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <strong style="color:${ui.classLastScore.overall >= 75 ? '#86efac' : '#fde68a'}; font-size:15px;">
                  ${ui.classLastScore.overall >= 75 ? '✓ Rất tốt!' : '🔁 Thử đọc rõ thêm 1 lần nhé!'} Điểm phát âm: ${ui.classLastScore.overall}%
                </strong>
                ${
                  ui.classLastFluency?.wpm
                    ? `<span style="font-size:12px; color:#fde68a;">⏱ ${ui.classLastFluency.wpm} từ/phút</span>`
                    : ''
                }
              </div>
              <div class="wb-said">Hệ thống nghe được: "${esc(ui.classLastScore.bestTranscript)}"</div>
              <div style="font-size:12.5px; color:rgba(255,255,255,0.85);">💡 ${esc(ui.classLastScore.tips[0] || '')}</div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
                ${
                  ui.classLastRecordingUrl
                    ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(ui.classLastRecordingUrl)}">▶ Nghe giọng anh</button>`
                    : ''
                }
                <button type="button" class="btn btn-coral btn-sm" id="class-next-step-btn">
                  ${isLastLesson ? '🎭 Vào Phần 3: Đóng vai trực tiếp với Cô →' : `Học tiếp Mẫu ${ui.classLessonIdx + 2} →`}
                </button>
              </div>
            </div>
          `
          : `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
              <span style="font-size:12.5px; color:#ffb49e;">🎙 Anh bấm Micro bên trái đọc lại mẫu câu này để Cô chấm nhé!</span>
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
          <h3 style="font-size:16.5px; color:#fff; margin-top:2px;">${cls.isOpenTutor ? (hasAi ? '🧠 Gia sư AI Gemini Trực tuyến' : '💬 Gia sư Tự do cùng Cô Emma') : '🎭 Thực hành Đóng vai 1–1'}</h3>
        </div>
      </div>

      <p style="font-size:13px; color:rgba(255,255,255,0.85);">🎬 ${esc(cls.roleplay.roleDescription)}</p>

      ${
        currentRoleTurn?.hintVi
          ? `
            <div class="whiteboard-formula" style="font-size:13.5px; font-weight:600;">
              💡 Gợi ý hướng trả lời: ${esc(currentRoleTurn.hintVi)}
            </div>
          `
          : ''
      }

      ${
        ui.classThinking
          ? `<div class="whiteboard-diff">⏳ <strong>Cô Emma đang lắng nghe & ghi nhận xét lên bảng trắng...</strong></div>`
          : ui.classLastCorrection
            ? `
              ${renderEnglishCorrectionBlock(ui.classLastCorrection, { dark: true, id: 'wb-drawer-feedback' })}
              ${
                ui.classLastFluency?.wpm
                  ? `<div style="font-size:12px; color:#fde68a;">⏱ Nhịp nói: <strong>${ui.classLastFluency.wpm} từ/phút</strong> (${esc(ui.classLastFluency.paceLabel)})</div>`
                  : ''
              }
            `
            : `
              <div class="whiteboard-diff">
                <span>🎙 Hãy bật Micro nói tự nhiên theo ý anh. Ngay sau mỗi câu anh nói, Cô Emma sẽ <strong>tự động soát lỗi ngữ pháp & viết bản Sửa chuẩn Mỹ</strong> lên đúng ô này!</span>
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
    // Phase 4: Teacher End-of-Class Report Card
    const avgScore = ui.classSessionScores.length
      ? Math.round(ui.classSessionScores.reduce((a, b) => a + b, 0) / ui.classSessionScores.length)
      : 86;
    const avgWpm = ui.classSessionWpms.length
      ? Math.round(ui.classSessionWpms.reduce((a, b) => a + b, 0) / ui.classSessionWpms.length)
      : null;
    const topWeak = storage.getTopWeakWords(5);

    whiteboardHtml = `
      <div class="whiteboard-head">
        <div>
          <span class="whiteboard-label">📋 Phiếu Nhận xét Cuối buổi học 1–1</span>
          <h3 style="font-size:18px; color:#86efac; margin-top:2px;">🎉 Xuất sắc! Hoàn thành ${esc(cls.title)}</h3>
        </div>
        <span class="chip chip-good">+80 XP</span>
      </div>

      <div class="score-metrics" style="color:var(--ink-primary);">
        <div class="metric-box">
          <span>Điểm giao tiếp</span>
          <strong>${avgScore}%</strong>
        </div>
        <div class="metric-box">
          <span>Số câu đã nói</span>
          <strong>${Math.max(1, ui.classSessionTurns)} câu</strong>
        </div>
        <div class="metric-box">
          <span>Nhịp nói TB</span>
          <strong>${avgWpm ? `${avgWpm} WPM` : 'Tự nhiên'}</strong>
        </div>
      </div>

      <div class="whiteboard-diff">
        <strong style="color:#ffb49e;">💬 Lời nhắn của Cô Emma cho anh:</strong>
        <p style="font-size:13.5px; color:rgba(255,255,255,0.9);">
          ${
            avgScore >= 85
              ? 'Buổi hôm nay anh phản xạ rất tự tin và ngữ điệu Mỹ rõ ràng! Hãy áp dụng ngay 3 mẫu câu bảng trắng vào cuộc họp hoặc trao đổi công việc tuần này.'
              : 'Anh đã dám mở miệng nói trọn vẹn cả buổi — đó là bước quan trọng nhất! Ngày mai mình ôn nhẹ 2 phút các từ bên dưới là giọng sẽ mượt hơn rõ rệt.'
          }
        </p>
        ${
          topWeak.length
            ? `
              <div style="margin-top:4px;">
                <span style="font-size:12px; color:#fde68a; display:block; margin-bottom:6px;">🎯 Bài tập 1 phút: Bấm nghe & đọc lại các từ cần mài giũa:</span>
                <div class="weak-words-strip">
                  ${topWeak.map((w) => `<button type="button" class="btn btn-secondary btn-sm" data-speak-word="${esc(w.word)}">🔊 ${esc(w.word)}</button>`).join('')}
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
              <span style="font-size:12.5px; color:var(--ink-muted);">Tổng kết buổi học 1–1 cùng Cô Emma</span>
            </div>
          </div>
        </div>
        <aside class="whiteboard-panel" id="teacher-whiteboard">
          ${whiteboardHtml}
        </aside>
      </section>
    `;
  }

  // Build compact in-frame header (mini avatar + 1-row controls — NO giant separate banner!)
  const emmaSpeaking = speechEngine.isSpeaking;
  const frameHeaderHtml = `
    <div class="live-frame-header">
      <div class="live-frame-id">
        <button type="button" class="live-back-pill" id="class-leave-btn" aria-label="Rời lớp" title="Rời lớp">←</button>
        <img
          src="${emmaSpeaking ? './assets/coach-desk-speaking.jpg' : './assets/coach-desk-listening.jpg'}"
          alt="Coach Emma"
          class="live-mini-avatar ${emmaSpeaking ? 'speaking' : ''}"
        />
        <div class="live-frame-title">
          <strong>${cls.isOpenTutor ? '🧠 Gia sư AI Emma' : esc(cls.title.replace(/^Buổi \d+:\s*/, ''))}</strong>
          <span>${cls.isOpenTutor ? (hasAi ? '⚡ Gemini AI · Phản hồi nhanh' : '⚡ Offline thông minh · 1 chạm nói') : `${phases[curPhaseIdx]?.label || 'Lớp 1–1'} · ${handsFree ? 'Rảnh tay BẬT' : 'Chạm Mic'}`}</span>
        </div>
      </div>
      <div class="live-mini-controls">
        <button type="button" class="live-ctrl-pill ${handsFree ? 'active' : ''}" id="class-toggle-handsfree-btn" title="Tự bật Mic khi Emma nói xong">📞</button>
        <button type="button" class="live-ctrl-pill ${ui.classBlindMode ? 'active' : ''}" id="class-toggle-blind-btn" title="Ẩn chữ luyện nghe bằng tai">🎧</button>
        <button type="button" class="live-ctrl-pill ${ui.classShowVi ? 'active' : ''}" id="class-toggle-vi-btn" title="Hiện/Ẩn dịch tiếng Việt">👀</button>
      </div>
    </div>
  `;

  // Build ultra-concise in-frame feedback right above the Mic button (ZERO scrolling down!)
  let inlineFeedbackHtml = '';
  const isLastLesson = ui.classLessonIdx >= cls.lessons.length - 1;
  if (ui.classThinking) {
    inlineFeedbackHtml = `<div class="live-inline-feedback thinking">⚡ Cô Emma đang trả lời...</div>`;
  } else if (ui.classLastCorrection || ui.classLastScore) {
    const scorePct = ui.classLastScore?.overall;
    const wpm = ui.classLastFluency?.wpm;
    const firstMistake = ui.classLastCorrection?.mistakes?.[0];
    const upgradeText = ui.classLastCorrection?.nativeUpgrade;
    const nextActionBtn =
      ui.classPhase === 'warmup' || ui.classPhase === 'teach'
        ? `<button type="button" class="btn btn-coral btn-sm" style="padding:4px 10px; font-size:12px;" id="class-next-step-btn">${ui.classPhase === 'warmup' ? 'Tiếp →' : isLastLesson ? 'Đóng vai →' : 'Mẫu tiếp →'}</button>`
        : ui.classSessionTurns >= 2
          ? `<button type="button" class="btn btn-secondary btn-sm" style="padding:4px 9px; font-size:11.5px; background:rgba(255,255,255,0.14); color:#fff; border-color:rgba(255,255,255,0.22);" id="class-finish-report-btn">Tổng kết</button>`
          : '';

    inlineFeedbackHtml = `
      <div class="live-inline-feedback" id="wb-live-feedback">
        <div class="live-feedback-top">
          <span style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${scorePct ? `<strong style="color:${scorePct >= 75 ? '#86efac' : '#fde68a'};">🎯 ${scorePct}%</strong>` : ''}
            ${wpm ? `<span style="color:#fde68a; font-size:11.5px;">⏱ ${wpm} WPM</span>` : ''}
            ${ui.classLastCorrection?.whatYouSaid ? `<span style="opacity:.78; font-size:11.5px;">"${esc(ui.classLastCorrection.whatYouSaid.slice(0, 42))}${ui.classLastCorrection.whatYouSaid.length > 42 ? '…' : ''}"</span>` : ''}
          </span>
          ${nextActionBtn}
        </div>
        ${
          firstMistake
            ? `
              <div class="live-feedback-upgrade">
                <span><strong style="color:#fca5a5;">Sửa nhanh:</strong> <s style="opacity:.75;">${esc(firstMistake.wrong)}</s> → <strong style="color:#86efac;">${esc(firstMistake.right)}</strong></span>
                <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(ui.classLastCorrection.correctedSentence || firstMistake.right)}" title="Nghe câu đúng">🔊</button>
              </div>
            `
            : upgradeText && upgradeText !== ui.classLastCorrection?.whatYouSaid
              ? `
                <div class="live-feedback-upgrade">
                  <span><strong style="color:#fde68a;">✨ Tự nhiên hơn:</strong> "${esc(upgradeText)}"</span>
                  <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(upgradeText)}" title="Nghe mẫu chuẩn Mỹ">🔊</button>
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
          <span>"${esc(currentLesson.exampleEn)}"</span>
          <button type="button" class="elsa-slow-btn" data-speak-normal="${esc(currentLesson.exampleEn)}" title="Nghe mẫu">🔊</button>
        </div>
      </div>
    `;
  }

  // Concise hint content inside the lightbulb toggle
  let classHintHtml = '';
  if (ui.classPhase === 'warmup') {
    classHintHtml = `<strong>💡 Gợi ý nhanh:</strong>${cls.warmup?.starters?.[0] ? `<br/><em>"${esc(cls.warmup.starters[0])}"</em>` : ' Trả lời 1–2 câu tự nhiên theo ý anh.'}`;
  } else if (ui.classPhase === 'teach' && currentLesson) {
    classHintHtml = `<strong>💡 Đọc theo mẫu:</strong><br/><em>"${esc(currentLesson.exampleEn)}"</em><br/><span style="opacity:.8;">${esc(currentLesson.exampleVi)}</span>`;
  } else if (ui.classPhase === 'roleplay') {
    if (currentRoleTurn?.hintVi) {
      classHintHtml = `<strong>💡 Gợi ý đáp nhanh:</strong> ${esc(currentRoleTurn.hintVi)}${currentRoleTurn.targetUpgrade ? `<br/><em>"${esc(currentRoleTurn.targetUpgrade)}"</em>` : ''}`;
    } else {
      classHintHtml = `<strong>💡 Nói tự do bất cứ chủ đề nào:</strong><br/><em>"Today was pretty packed with EV meetings, how about you?"</em>`;
    }
  }

  return `
    <section class="live-single-frame-wrap" id="live-single-frame">
      ${renderElsaSpeakDock({
        dockKey: 'liveclass',
        micBtnId: 'class-mic-btn',
        waveformId: 'class-waveform',
        statusId: 'class-mic-status',
        listening: ui.classListening,
        interim: ui.classInterim,
        idleLabel: 'Chạm Micro nói ngay',
        listeningLabel: 'Đang nghe... Chạm để gửi',
        headerHtml: frameHeaderHtml,
        promptText: ui.classTeacherSpeech,
        promptVi: ui.classShowVi ? ui.classTeacherVi : '',
        promptId: 'class-speech-en-box',
        promptAudio: ui.classTeacherSpeech,
        blindBlur: ui.classBlindMode,
        blindHint: '🎧 Đang ẩn chữ — bấm ▶ nghe hoặc chạm dòng mờ để xem.',
        stepsTotal: cls.isOpenTutor ? 0 : phases.length,
        stepActiveIdx: curPhaseIdx,
        feedbackHtml: inlineFeedbackHtml,
        hintHtml: classHintHtml,
        inputId: 'class-text-input',
        submitId: 'class-text-submit',
        inputPlaceholder: 'Hoặc gõ nhanh câu tiếng Anh...',
        submitLabel: 'Gửi →',
        compact: true,
      })}

      <details class="frame-details-drawer" id="class-details-drawer">
        <summary>
          <span>📋 Chi tiết bảng trắng & Lịch sử (${ui.classDialogue.length} câu)${hasAi ? ' · ✨ AI Bật' : ''}</span>
          <span style="font-size:11.5px; color:var(--ink-muted);">Mở ▾</span>
        </summary>
        <div class="frame-details-body">
          ${
            !hasAi
              ? `
                <div style="display:flex; flex-direction:column; gap:6px; padding:10px; border-radius:10px; background:var(--navy-50); border:1px dashed var(--border-hairline); font-size:12.5px;">
                  <strong>✨ Bật AI Gemini miễn phí (phản hồi nhanh 0.8s, ứng biến mọi chủ đề):</strong>
                  <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                    <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">🔑 Lấy mã 15s ↗</a>
                    <input type="password" id="class-inline-gemini-input" class="text-input" style="flex:1; min-width:150px; padding:6px 9px; font-size:12.5px;" placeholder="Dán mã AIza..." />
                    <button type="button" class="btn btn-coral btn-sm" id="class-inline-gemini-save">Lưu & Bật</button>
                  </div>
                </div>
              `
              : ''
          }
          <aside class="whiteboard-panel" id="teacher-whiteboard" style="padding:14px;">
            ${whiteboardHtml}
          </aside>
        </div>
      </details>
    </section>
  `;
}

// ==================== BLIND LISTENING-TO-SPEAKING TRAINER (BỎ NHÌN CHỮ) ====================
function getEffectiveUpgradeDay() {
  try {
    const p = new URLSearchParams(window.location.search).get('previewDay');
    if (p !== null && p !== '' && !Number.isNaN(Number(p))) {
      return Math.max(0, Math.min(30, Number(p)));
    }
  } catch (_) {}
  return getActiveUpgradeDay();
}

function getEffectiveListeningDrills() {
  return getActiveListeningDrills(getEffectiveUpgradeDay());
}

function getActiveListeningList() {
  const all = getEffectiveListeningDrills();
  if (ui.listenPack === 'all') return all;
  return all.filter((d) => d.pack === ui.listenPack);
}

function renderBlindListeningView() {
  const allDrills = getEffectiveListeningDrills();
  const list = getActiveListeningList();
  const drill = list[ui.listenIdx % list.length] || allDrills[0];
  const curNum = (ui.listenIdx % list.length) + 1;
  const revealedFull = ui.listenRevealLevel >= 2 || Boolean(ui.listenReplyResult);
  const activeDay = getEffectiveUpgradeDay();
  const countdown = getNextDropCountdownVN(new Date(), activeDay);

  const countPack = (p) => allDrills.filter((d) => d.pack === p).length;

  return `
    <div class="auto-drop-banner" id="listening-auto-drop-banner">
      <div style="display:flex; flex-direction:column; gap:2px; min-width:0;">
        <strong style="font-size:13.5px; color:var(--navy-900);">✨ Kho Luyện Nghe Ẩn Chữ: ${allDrills.length} / 430 bài (Ngày ${activeDay}/30)</strong>
        <span style="font-size:12px; color:var(--ink-secondary);">${esc(countdown.label)}</span>
      </div>
      <button type="button" class="btn btn-coral btn-sm" data-conv-mode="upgrades">✨ Lịch 30 ngày →</button>
    </div>

    <div class="drill-tabs h-scroll-strip">
      <button type="button" class="drill-pill ${ui.listenPack === 'ev' ? 'active' : ''}" data-listen-pack="ev">⚡ EV (${countPack('ev')})</button>
      <button type="button" class="drill-pill ${ui.listenPack === 'phone' ? 'active' : ''}" data-listen-pack="phone">📞 Điện thoại/Zoom (${countPack('phone')})</button>
      <button type="button" class="drill-pill ${ui.listenPack === 'fast' ? 'active' : ''}" data-listen-pack="fast">🇺🇸 Nói lướt (${countPack('fast')})</button>
      <button type="button" class="drill-pill ${ui.listenPack === 'work' ? 'active' : ''}" data-listen-pack="work">💼 Công sở (${countPack('work')})</button>
      <button type="button" class="drill-pill ${ui.listenPack === 'life' ? 'active' : ''}" data-listen-pack="life">☕ Đời sống (${countPack('life')})</button>
      <button type="button" class="drill-pill ${ui.listenPack === 'all' ? 'active' : ''}" data-listen-pack="all">Tất cả (${allDrills.length})</button>
    </div>

    <section class="card" style="display:flex; flex-direction:column; gap:14px;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="chip chip-coral">${esc(drill.packLabel)}</span>
          <span class="chip chip-navy">${curNum} / ${list.length}</span>
          <span class="chip chip-muted">${esc(drill.speedLabel)}</span>
        </div>
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn btn-secondary btn-sm" id="listen-prev-btn">← Trước</button>
          <button type="button" class="btn btn-primary btn-sm" id="listen-next-btn">Tiếp →</button>
        </div>
      </div>

      <div class="ambience-bar h-scroll-strip" id="listen-ambience-bar">
        <span style="font-size:12px; font-weight:700; color:var(--navy-900); white-space:nowrap; flex-shrink:0;">🎧 Nền âm:</span>
        ${AMBIENCE_PRESETS.map(
          (p) => `
          <button type="button" class="ambience-pill ${ui.listenAmbience === p.id ? 'active' : ''}" data-set-ambience="${p.id}" title="${esc(p.desc)}">
            ${esc(p.label)}
          </button>
        `
        ).join('')}
        <button type="button" class="ambience-pill ${ui.listenVariety ? 'active' : ''}" id="toggle-listen-variety-btn" title="Xoay tua giọng Nam/Nữ Mỹ & tăng nhẹ tốc độ 1.08x như gặp đối tác ngoài đời">
          ${ui.listenVariety ? '🔀 1.08x: BẬT' : '🔀 Đổi giọng 1.08x'}
        </button>
      </div>

      <div class="classroom-grid">
        <div class="classroom-left">
          ${renderCoachStage({
            listeningUser: ui.listenListening,
            badgeText: revealedFull
              ? '✓ Đã mở chữ & giải mã nối âm Mỹ'
              : ui.listenAmbience !== 'quiet'
                ? `🎧 Đang ẨN CHỮ · Môi trường: ${AMBIENCE_PRESETS.find((x) => x.id === ui.listenAmbience)?.label || ''}`
                : '🎧 Đang ẨN CHỮ — Chỉ nghe giọng Mỹ bằng tai!',
          })}

          <div class="blind-audio-shield">
            <span class="whiteboard-label" style="color:#ffb49e;">Bước 1 · Chọn mức ẩn chữ từ Dễ → Khó để tai bắt nhịp dần</span>
            ${renderScaffoldLevelBar(ui.listenScaffoldLevel, esc)}
            ${renderScaffoldMaskBox({
              drill,
              level: ui.listenScaffoldLevel,
              revealedFull,
              esc,
            })}

            <div class="audio-controls-row">
              <button type="button" class="btn btn-coral btn-sm" id="listen-play-native-btn">
                🔊 ${ui.listenVariety ? 'Nghe 1.08x' : 'Nghe 1.0x'}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(drill.audioText)}">
                🐢 Chậm 0.74x
              </button>
              ${
                !revealedFull
                  ? `<button type="button" class="btn btn-ghost btn-sm" style="color:rgba(255,255,255,0.9);" id="listen-reveal-full-btn">👀 Mở hết chữ</button>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:14px;">
          <div class="card-subtle" style="display:flex; flex-direction:column; gap:10px;">
            <span class="eyebrow" style="margin:0;">Bước 2 · Kiểm tra nhanh tai anh vừa bắt đúng ý chưa?</span>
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

          ${renderReplyCoachCard({
            drill,
            level: ui.listenScaffoldLevel,
            showFullReplies: ui.replyCoachForceShow,
            esc,
          })}

          ${renderElsaSpeakDock({
            dockKey: 'listening',
            micBtnId: 'listen-mic-btn',
            waveformId: 'listen-waveform',
            statusId: 'listen-mic-status',
            listening: ui.listenListening,
            interim: ui.listenInterim,
            idleLabel: 'Chạm để nói',
            listeningLabel: 'Đang lắng nghe... Chạm để gửi',
            promptEyebrow: 'Bước 3 · Bật Micro trả lời câu anh vừa nghe!',
            hintHtml: `<strong>💡 Từ khóa chính:</strong> ${drill.keywords.map((k) => `<code>${esc(k)}</code>`).join(' · ')}<br/><em>Mẫu đáp: "${esc(drill.modelReplies?.[0] || '')}"</em>`,
            inputId: 'listen-text-input',
            submitId: 'listen-text-submit',
            inputPlaceholder: 'Hoặc gõ câu trả lời tiếng Anh...',
            submitLabel: 'Trả lời →',
            compact: true,
          })}
        </div>
      </div>

      ${
        revealedFull
          ? `
            <div class="coach-tip-box" id="listen-linking-decoder">
              <strong>🔗 Giải mã Nối âm / Nuốt âm kiểu Mỹ (Tại sao nghe nhanh bị lướt?):</strong><br />
              ${esc(drill.linkingDecode)}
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
                  <strong style="font-size:16px; color:var(--navy-900); display:block;">🎉 Tuyệt vời! Anh đã nghe & bật trả lời thành công!</strong>
                  <span style="font-size:13px; color:var(--ink-secondary);">
                    Anh trả lời: "<strong>${esc(ui.listenReplyResult.bestTranscript)}</strong>"
                    ${ui.listenFluency?.wpm ? ` · ⏱ <strong>${ui.listenFluency.wpm} từ/phút</strong>` : ''}
                  </span>
                </div>
                ${
                  ui.listenRecordingUrl
                    ? `<button type="button" class="btn btn-secondary btn-sm" data-play-recording="${esc(ui.listenRecordingUrl)}">▶ Nghe giọng anh</button>`
                    : ''
                }
              </div>

              ${renderEnglishCorrectionBlock(ui.listenCorrection, { dark: false, id: 'listen-correction-box' })}

              <div class="reflex-models-grid">
                ${drill.modelReplies
                  .map(
                    (rep, i) => `
                  <div class="reflex-model-card ${i === 0 ? 'native' : ''}">
                    <span class="chip ${i === 0 ? 'chip-good' : 'chip-navy'}" style="align-self:flex-start;">
                      ${i === 0 ? '★ Cách đáp chuẩn Mỹ #1' : 'Cách đáp tự nhiên #2'}
                    </span>
                    <p style="font-size:14.5px; font-weight:600; color:var(--ink-primary);">"${esc(rep)}"</p>
                    <button type="button" class="btn btn-secondary btn-sm" style="align-self:flex-start;" data-speak-normal="${esc(rep)}">🔊 Nghe mẫu</button>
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

// ==================== CHẾ ĐỘ HỌC NHANH CẢI TIẾN: TĂNG TỐC 5 PHÚT (3 BƯỚC) ====================
const TURBO_SHADOW_CHUNKS = [
  {
    text: "Let's touch base tomorrow so we're all on the same page.",
    ipa: '/lets tʌtʃ beɪs təˈmɔːr.oʊ soʊ wɪr ɔːl ɑːn ðə seɪm peɪdʒ/',
    vi: 'Ngày mai mình cập nhật nhanh để cả nhóm cùng thống nhất một hướng nhé.',
    tip: 'Nối mượt "touch-base" và "all-on-the-same-page" thành 2 nhịp liền hơi.',
  },
  {
    text: 'Ultra-fast charging is a total game changer for commercial fleets.',
    ipa: '/ˈʌl.trə fæst ˈtʃɑːr.dʒɪŋ ɪz ə ˈtoʊ.t̬əl ˈɡeɪm ˌtʃeɪn.dʒɚ fɔːr kəˈmɝː.ʃəl fliːts/',
    vi: 'Sạc siêu nhanh thực sự thay đổi hoàn toàn cuộc chơi cho các đội xe thương mại.',
    tip: 'Nhấn mạnh "game changer" và bật rõ âm /s/ cuối ở "fleets".',
  },
  {
    text: 'I hear your budget target, and we can unlock a higher discount tier at fifty units.',
    ipa: '/aɪ hɪr jʊr ˈbʌdʒ.ɪt ˈtɑːr.ɡɪt ænd wiː kæn ʌnˈlɑːk ə ˈhaɪ.ɚ ˈdɪs.kaʊnt tɪr æt ˈfɪf.ti ˈjuː.nɪts/',
    vi: 'Tôi hiểu mục tiêu ngân sách của anh, và mình có thể mở bậc chiết khấu cao hơn ở mức 50 xe.',
    tip: 'Đọc liền cụm "unlock-a-higher-discount-tier" không ngắt rời từng chữ.',
  },
  {
    text: 'Let me start with the key takeaway: our regional EV sales jumped thirty percent.',
    ipa: '/let miː stɑːrt wɪð ðə kiː ˈteɪk.ə.weɪ aʊr ˈriː.dʒən.əl ˌiːˈviː seɪlz dʒʌmpt ˈθɝː.t̬i pɚˈsent/',
    vi: 'Để tôi bắt đầu bằng điểm mấu chốt: doanh số xe điện khu vực tăng 30%.',
    tip: 'Nghỉ nửa giây sau "takeaway" rồi nhấn mạnh con số "thirty percent".',
  },
  {
    text: 'We take full ownership of this delay and are sending two loaner vehicles today.',
    ipa: '/wiː teɪk fʊl ˈoʊ.nɚ.ʃɪp ʌv ðɪs dɪˈleɪ ænd ɑːr ˈsen.dɪŋ tuː ˈloʊ.nɚ ˈviː.ə.kəlz təˈdeɪ/',
    vi: 'Chúng tôi nhận hoàn toàn trách nhiệm về sự chậm trễ này và sẽ gửi 2 xe thay thế ngay hôm nay.',
    tip: 'Nuốt âm H trong "vehicles" (/ˈviː.ə.kəlz/) và nhấn "full ownership".',
  },
];

const DEFAULT_LASER_WORDS = ['vehicle', 'negotiate', 'schedule', 'warranty', 'sustainable', 'entrepreneur'];

function getTurboSprintBundle() {
  const shadow = TURBO_SHADOW_CHUNKS[ui.turboSeed % TURBO_SHADOW_CHUNKS.length];
  const fastDrills = LISTENING_DRILLS.filter((d) => d.pack === 'fast' || d.pack === 'ev');
  const blindDrill = fastDrills[ui.turboSeed % fastDrills.length] || LISTENING_DRILLS[0];
  const weakList = storage.getTopWeakWords(6).map((w) => w.word);
  const laserWords = weakList.length >= 3 ? weakList : DEFAULT_LASER_WORDS;
  return { shadow, blindDrill, laserWords, isPersonalWeak: weakList.length >= 3 };
}

function renderTurboSprintView() {
  const { shadow, blindDrill, laserWords, isPersonalWeak } = getTurboSprintBundle();
  const activeWeakWord = laserWords[ui.turboWeakIdx % laserWords.length] || laserWords[0];
  const steps = [
    { idx: 0, title: 'Phút 1–2 · Shadowing 3 Tốc Độ', sub: '0.82x → 1.0x → 1.15x (Khớp cơ miệng)' },
    { idx: 1, title: 'Phút 3 · Nghe Ẩn Chữ Nói Lướt', sub: 'Bỏ phụ đề → Bật đáp + Sửa lỗi' },
    { idx: 2, title: 'Phút 4–5 · Diệt Từ Yếu Laser', sub: isPersonalWeak ? 'Từ chính anh hay đọc sai' : '6 từ Giám đốc EV hay đọc nhầm' },
  ];

  let stepBody = '';

  if (ui.turboStep === 0) {
    stepBody = `
      <div class="classroom-grid">
        <div class="classroom-left">
          ${renderCoachStage({
            listeningUser: ui.turboListening,
            badgeText: `🚀 Shadowing ${ui.turboSpeed.toFixed(2)}x · Nói đuổi theo Cô Emma`,
          })}
          <div class="coach-tip-box">
            <strong>🧠 Tại sao Shadowing 3 tốc độ giúp nói nhanh gấp 3 lần?</strong><br />
            Khi anh tập đọc đuổi theo tốc độ <strong>1.15x</strong> (nhanh hơn bình thường), cơ miệng tự nối âm mượt và khi gặp người Mỹ nói <strong>1.0x</strong> ngoài đời, tai anh sẽ thấy họ nói rất chậm & dễ hiểu!
          </div>
        </div>

        <div class="card-subtle" style="display:flex; flex-direction:column; gap:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="chip chip-coral">Bước 1 · Nhại đuổi 3 tốc độ</span>
            <button type="button" class="btn btn-secondary btn-sm" id="turbo-shuffle-btn">🔄 Đổi bộ câu mới</button>
          </div>

          <div class="clickable-sentence" style="font-size:19px; justify-content:flex-start;">
            ${renderClickableWords(shadow.text, ui.turboShadowScore || null)}
          </div>
          <div style="font-family:var(--font-mono); font-size:12.5px; color:var(--navy-800);">${esc(shadow.ipa)}</div>
          <div style="font-size:13.5px; color:var(--ink-secondary);">${esc(shadow.vi)}</div>
          <div style="font-size:12.5px; color:var(--coral-600); font-weight:600;">🎯 ${esc(shadow.tip)}</div>

          <div class="speed-ladder">
            <button type="button" class="btn ${ui.turboSpeed === 0.82 ? 'btn-primary' : 'btn-secondary'} btn-sm" data-turbo-play-speed="0.82">🐢 1. Chậm 0.82x</button>
            <button type="button" class="btn ${ui.turboSpeed === 1.0 ? 'btn-primary' : 'btn-secondary'} btn-sm" data-turbo-play-speed="1.0">🔊 2. Mỹ thật 1.0x</button>
            <button type="button" class="btn ${ui.turboSpeed === 1.15 ? 'btn-coral' : 'btn-secondary'} btn-sm" data-turbo-play-speed="1.15">⚡ 3. Vượt tốc 1.15x</button>
          </div>

          ${renderElsaSpeakDock({
            dockKey: 'turbo-shadow',
            micBtnId: 'turbo-shadow-mic-btn',
            waveformId: 'turbo-waveform',
            statusId: 'turbo-mic-status',
            listening: ui.turboListening,
            interim: ui.turboInterim,
            idleLabel: 'Chạm để nói',
            listeningLabel: 'Đang nghe... Nói liền nhịp Mỹ!',
            hintHtml: `<strong>💡 Mẹo Shadowing:</strong> ${esc(shadow.tip)}<br/><em>${esc(shadow.ipa)}</em>`,
            inputId: 'turbo-shadow-input',
            submitId: 'turbo-shadow-submit',
            inputPlaceholder: 'Hoặc gõ câu để chấm nhanh...',
            submitLabel: 'Chấm →',
            compact: true,
          })}

          ${
            ui.turboShadowScore
              ? `
                <div class="score-panel" id="turbo-shadow-result">
                  <div class="score-header">
                    <div class="score-ring ${ui.turboShadowScore.overall >= 80 ? 'good' : 'fair'}">${ui.turboShadowScore.overall}%</div>
                    <div style="flex:1;">
                      <strong style="color:var(--navy-900);">Điểm Shadowing: ${ui.turboShadowScore.overall}%</strong>
                      <div style="font-size:13px; color:var(--ink-secondary);">Nghe được: "${esc(ui.turboShadowScore.bestTranscript)}"</div>
                    </div>
                    <button type="button" class="btn btn-coral btn-sm" data-turbo-step="1">Sang Bước 2: Nghe Ẩn Chữ →</button>
                  </div>
                </div>
              `
              : `<button type="button" class="btn btn-secondary btn-sm" style="align-self:flex-end;" data-turbo-step="1">Sang Bước 2 →</button>`
          }
        </div>
      </div>
    `;
  } else if (ui.turboStep === 1) {
    const turboRevealed = Boolean(ui.turboBlindResult) || ui.turboBlindRevealFull;
    stepBody = `
      <div class="classroom-grid">
        <div class="classroom-left">
          ${renderCoachStage({
            listeningUser: ui.turboListening,
            badgeText: ui.turboBlindResult
              ? '✓ Đã giải mã & sửa lỗi!'
              : ui.listenScaffoldLevel === 1
                ? '🟢 Bậc 1 (Dễ) · Ẩn vài chữ + Gợi ý trả lời'
                : ui.listenScaffoldLevel === 2
                  ? '🟡 Bậc 2 (Vừa) · Ẩn 50% chữ + Khung đáp'
                  : ui.listenScaffoldLevel === 3
                    ? '🟠 Bậc 3 · Chỉ 3 từ khóa chính'
                    : '🔴 Bậc 4 · Nghe ẩn chữ 100% thực chiến',
          })}
          <div class="blind-audio-shield">
            <span class="whiteboard-label" style="color:#ffb49e;">Bước 2 · Nghe câu Mỹ (Dễ → Khó) → Bật đáp theo nhịp!</span>
            ${renderScaffoldLevelBar(ui.listenScaffoldLevel, esc)}
            ${renderScaffoldMaskBox({
              drill: blindDrill,
              level: ui.listenScaffoldLevel,
              revealedFull: turboRevealed,
              esc,
            })}
            <div class="audio-controls-row">
              <button type="button" class="btn btn-coral btn-sm" data-speak-normal="${esc(blindDrill.audioText)}">🔊 Nghe 1.0x</button>
              <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(blindDrill.audioText)}">🐢 Chậm 0.74x</button>
              ${
                !turboRevealed
                  ? `<button type="button" class="btn btn-ghost btn-sm" style="color:rgba(255,255,255,0.9);" id="turbo-reveal-full-btn">👀 Mở hết chữ</button>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div class="card-subtle" style="display:flex; flex-direction:column; gap:12px;">
          <span class="chip chip-navy" style="align-self:flex-start;">${esc(blindDrill.packLabel)} · ${esc(blindDrill.speedLabel)}</span>

          ${renderReplyCoachCard({
            drill: blindDrill,
            level: ui.listenScaffoldLevel,
            showFullReplies: ui.replyCoachForceShow,
            esc,
          })}

          ${renderElsaSpeakDock({
            dockKey: 'turbo-blind',
            micBtnId: 'turbo-blind-mic-btn',
            waveformId: 'turbo-waveform',
            listening: ui.turboListening,
            interim: ui.turboInterim,
            idleLabel: 'Chạm để nói',
            listeningLabel: 'Trả lời ngay bằng tiếng Anh!',
            promptEyebrow: 'Cô Emma tự bắt & sửa lỗi nói ngay lập tức',
            hintHtml: `<strong>💡 Từ khóa gợi ý:</strong> ${(blindDrill.keywords || []).map((k) => `<code>${esc(k)}</code>`).join(' · ')}<br/><em>Mẫu đáp: "${esc(blindDrill.modelReplies?.[0] || '')}"</em>`,
            inputId: 'turbo-blind-input',
            submitId: 'turbo-blind-submit',
            inputPlaceholder: 'Hoặc gõ câu trả lời tiếng Anh...',
            submitLabel: 'Đáp →',
            compact: true,
          })}

          ${
            ui.turboBlindResult
              ? `
                <div class="coach-tip-box"><strong>🔗 Giải mã nối âm:</strong> ${esc(blindDrill.linkingDecode)}</div>
                ${renderEnglishCorrectionBlock(ui.turboBlindCorrection, { dark: false, id: 'turbo-blind-correction' })}
                <button type="button" class="btn btn-coral btn-sm" style="align-self:flex-end;" data-turbo-step="2">Sang Bước 3: Diệt Từ Yếu →</button>
              `
              : `<button type="button" class="btn btn-secondary btn-sm" style="align-self:flex-end;" data-turbo-step="2">Sang Bước 3 →</button>`
          }
        </div>
      </div>
    `;
  } else {
    stepBody = `
      <div class="classroom-grid">
        <div class="classroom-left">
          ${renderCoachStage({
            listeningUser: ui.turboListening,
            badgeText: `🎯 Diệt từ yếu: "${activeWeakWord}"`,
          })}
          <div class="coach-tip-box">
            <strong>🎯 Phương pháp Diệt điểm yếu có chủ đích (Deliberate Practice):</strong><br />
            Thay vì học dàn trải 100 từ đã biết, chỉ cần sửa dứt điểm đúng 5–6 từ anh hay phát âm sai (≥85%) là giọng Mỹ của anh nghe khác hẳn ngay!
          </div>
        </div>

        <div class="card-subtle" style="display:flex; flex-direction:column; gap:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong style="color:var(--navy-900); font-size:15px;">
              ${isPersonalWeak ? '🎯 Các từ chính anh cần mài giũa:' : '🎯 6 từ Giám đốc EV người Việt hay đọc sai nhất:'}
            </strong>
            <span class="chip chip-good">Đã diệt: ${ui.turboWeakCleared.length} / ${laserWords.length}</span>
          </div>

          <div class="weak-laser-grid">
            ${laserWords
              .map((w, i) => {
                const cleared = ui.turboWeakCleared.includes(w);
                const active = i === ui.turboWeakIdx % laserWords.length;
                return `
                  <button type="button" class="weak-laser-chip ${cleared ? 'cleared' : active ? 'active' : ''}" data-turbo-weak-idx="${i}">
                    ${cleared ? '✓ ' : ''}${esc(w)}
                  </button>
                `;
              })
              .join('')}
          </div>

          ${renderElsaSpeakDock({
            dockKey: 'turbo-weak',
            micBtnId: 'turbo-weak-mic-btn',
            listening: ui.turboListening,
            interim: ui.turboInterim,
            idleLabel: `Chạm để nói "${activeWeakWord}" (≥ 85%)`,
            listeningLabel: 'Đang chấm phát âm chuẩn Mỹ...',
            promptEyebrow: 'Diệt từ yếu Laser · Nghe mẫu rồi bật đọc to rõ',
            promptText: activeWeakWord,
            promptAudio: activeWeakWord,
            hintHtml: `<strong>💡 Mẹo:</strong> Bấm nút ▶ màu tím bên trên nghe rõ trọng âm và âm cuối của <strong>${esc(activeWeakWord)}</strong> rồi đọc dứt khoát!`,
            compact: true,
          })}

          ${
            ui.turboWeakScore
              ? `
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 14px; border-radius:10px; background:${ui.turboWeakScore.overall >= 85 ? 'var(--good-100)' : 'var(--fair-100)'};">
                  <strong>${ui.turboWeakScore.overall >= 85 ? `🎉 Chuẩn Mỹ (${ui.turboWeakScore.overall}%) — Đã diệt xong "${esc(activeWeakWord)}"!` : `💪 Đạt ${ui.turboWeakScore.overall}% — Nghe lại rồi đọc rõ thêm chút nữa nhé!`}</strong>
                  <button type="button" class="btn btn-primary btn-sm" id="turbo-next-weak-btn">Từ tiếp →</button>
                </div>
              `
              : ''
          }
        </div>
      </div>
    `;
  }

  return `
    <section class="card" style="display:flex; flex-direction:column; gap:16px;" id="turbo-sprint-view">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <span class="eyebrow" style="margin:0;">Phương pháp Học nhanh Cải tiến · 5 Phút/Ngày Hiệu quả Gấp 3</span>
          <h2 style="font-size:20px; color:var(--navy-900); margin-top:2px;">🚀 Chuỗi Tăng Tốc 5 Phút (Shadowing + Nghe Ẩn Chữ + Diệt Từ Yếu)</h2>
        </div>
        <span class="chip chip-coral">+60 XP / Chuỗi</span>
      </div>

      <div class="turbo-steps-grid">
        ${steps
          .map(
            (s) => `
          <button type="button" class="turbo-step-pill ${ui.turboStep === s.idx ? 'active' : ui.turboStep > s.idx ? 'done' : ''}" data-turbo-step="${s.idx}">
            <strong style="font-size:13.5px; color:var(--navy-900);">${ui.turboStep > s.idx ? '✓ ' : ''}${esc(s.title)}</strong>
            <span style="font-size:12px; color:var(--ink-secondary);">${esc(s.sub)}</span>
          </button>
        `
          )
          .join('')}
      </div>

      ${stepBody}
    </section>
  `;
}

// ==================== 6-DAY 8:00 AM AUTO-UPGRADES HUB ====================
function getSavedDiaryEntries() {
  try {
    return JSON.parse(localStorage.getItem('uspeak_voice_diary_v1') || '[]');
  } catch (_) {
    return [];
  }
}

function saveDiaryEntry(entry) {
  const list = getSavedDiaryEntries();
  list.unshift({ ...entry, id: `diary-${Date.now()}` });
  try {
    localStorage.setItem('uspeak_voice_diary_v1', JSON.stringify(list.slice(0, 14)));
  } catch (_) {}
}

function getSavedBenchmarks() {
  try {
    return JSON.parse(localStorage.getItem('uspeak_voice_benchmarks_v1') || '[]');
  } catch (_) {
    return [];
  }
}

function saveVoiceBenchmark(entry) {
  const list = getSavedBenchmarks();
  list.unshift({ ...entry, id: `bm-${Date.now()}` });
  try {
    localStorage.setItem('uspeak_voice_benchmarks_v1', JSON.stringify(list.slice(0, 10)));
  } catch (_) {}
}

function renderDailyUpgradesHub() {
  const activeDay = getEffectiveUpgradeDay();
  const countdown = getNextDropCountdownVN(new Date(), activeDay);
  const allDrills = getEffectiveListeningDrills();
  const isWarmupBonus = ui.activeUpgradeFeature === 'warmup60';
  const selectedItem = isWarmupBonus
    ? {
        day: 0,
        phase: 1,
        featureId: 'warmup60',
        icon: '🔥',
        shortTitle: 'Diệt lỗi 60s',
        title: 'Khởi động 60 Giây — Tự Săn & Diệt 3 Lỗi Nói Cá Nhân',
        unlockLabel: 'Đã mở sẵn ngay',
        highlights: [],
      }
    : DAILY_UPGRADE_SCHEDULE.find((x) => x.featureId === ui.activeUpgradeFeature) || DAILY_UPGRADE_SCHEDULE[0];
  const isSelectedUnlocked = selectedItem.day <= activeDay;

  let featureBody = '';

  if (!isSelectedUnlocked) {
    featureBody = `
      <section class="card" style="text-align:center; display:flex; flex-direction:column; gap:12px; align-items:center; padding:26px 18px;">
        <div style="font-size:34px;">🔒</div>
        <span class="chip chip-coral">${esc(selectedItem.unlockLabel)}</span>
        <h3 style="font-size:19px; color:var(--navy-900);">${selectedItem.icon} ${esc(selectedItem.title)}</h3>
        <div style="display:flex; flex-direction:column; gap:6px; max-width:520px; text-align:left; font-size:13.5px; color:var(--ink-secondary);">
          ${selectedItem.highlights.map((h) => `<div>✅ ${esc(h)}</div>`).join('')}
        </div>
        <p style="font-size:13px; color:var(--ink-muted);">
          Hệ thống GitHub Actions sẽ <strong>tự động nâng cấp lúc 08:00 sáng (giờ VN)</strong> suốt 30 ngày mà anh không cần nhắc!
        </p>
        <button type="button" class="btn btn-primary btn-sm" data-select-upgrade="bootcamp15">← Quay lại Bootcamp 15p đang mở hôm nay</button>
      </section>
    `;
  } else if (selectedItem.featureId === 'bootcamp15') {
    featureBody = renderBootcamp15Card({ ui, storage, allDrills, renderElsaSpeakDock, esc });
  } else if (selectedItem.featureId === 'warmup60') {
    const drills = buildPersonalWarmupDrills(storage);
    const cur = drills[ui.warmupIdx % drills.length] || drills[0];
    const clearedCount = ui.warmupCleared.length;
    featureBody = `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="upgrade-warmup60-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
          <div>
            <span class="chip chip-coral">🔥 Hôm nay · Khởi động 60 Giây</span>
            <h3 style="font-size:18px; color:var(--navy-900); margin-top:4px;">Tự Săn & Diệt 3 Lỗi Nói Cá Nhân (Đạt ≥ 85% để xóa lỗi)</h3>
          </div>
          <span class="chip ${clearedCount >= 3 ? 'chip-good' : 'chip-navy'}">✓ Đã diệt: ${clearedCount}/3</span>
        </div>

        <div class="drill-tabs h-scroll-strip">
          ${drills
            .map(
              (d, i) => `
            <button type="button" class="drill-pill ${i === ui.warmupIdx % drills.length ? 'active' : ''}" data-warmup-idx="${i}">
              ${ui.warmupCleared.includes(d.id) ? '✓ ' : `${i + 1}. `}${esc(d.word)}
            </button>
          `
            )
            .join('')}
        </div>

        <div class="coach-tip-box">
          <strong>🎯 Điểm cần sửa ngay:</strong> ${esc(cur.trapVi)}<br />
          <span style="font-family:var(--font-mono); font-size:12px; color:var(--navy-800);">${esc(cur.ipa)}</span>
        </div>

        ${renderElsaSpeakDock({
          dockKey: 'warmup60',
          micBtnId: 'warmup-mic-btn',
          waveformId: 'warmup-waveform',
          statusId: 'warmup-status',
          listening: ui.warmupListening,
          interim: ui.warmupInterim,
          idleLabel: 'Chạm để đọc lại câu này (≥ 85% qua bài)',
          listeningLabel: 'Đang chấm giọng Mỹ của anh...',
          promptEyebrow: `Lỗi ${((ui.warmupIdx % drills.length) + 1)}/3 · ${cur.isPersonal ? 'Từ chính anh từng đọc lệch' : 'Lỗi Việt-Anh hay gặp'}`,
          promptText: cur.sentence,
          promptAudio: cur.sentence,
          stepsTotal: drills.length,
          stepActiveIdx: ui.warmupIdx % drills.length,
          hintHtml: `<strong>💡 Cách đặt miệng:</strong> ${esc(cur.trapVi)}`,
          inputId: 'warmup-text-input',
          submitId: 'warmup-text-submit',
          inputPlaceholder: 'Hoặc gõ lại câu vừa đọc để chấm nhanh...',
          submitLabel: 'Chấm →',
          compact: true,
        })}

        ${
          ui.warmupScore
            ? `
              <div class="score-panel">
                <div class="score-header">
                  <div class="score-ring ${ui.warmupScore.overall >= 85 ? 'good' : 'fair'}">${ui.warmupScore.overall}%</div>
                  <div style="flex:1;">
                    <strong style="color:var(--navy-900);">
                      ${ui.warmupScore.overall >= 85 ? '🎉 Đã diệt dứt điểm lỗi này!' : '🔁 Thử đọc rõ thêm 1 lần nữa đạt ≥ 85% nhé!'}
                    </strong>
                    <div style="font-size:13px; color:var(--ink-secondary);">Nghe được: "${esc(ui.warmupScore.bestTranscript)}"</div>
                  </div>
                  <button type="button" class="btn btn-coral btn-sm" id="warmup-next-btn">Lỗi tiếp theo →</button>
                </div>
              </div>
            `
            : ''
        }
      </section>
    `;
  } else if (selectedItem.featureId === 'reflex2s') {
    const ch = TWO_SECOND_CHALLENGES[ui.r2Idx % TWO_SECOND_CHALLENGES.length];
    featureBody = `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="upgrade-reflex2s-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
          <div>
            <span class="chip chip-coral">⏱ Ngày 1 · Phản xạ 2 Giây (Hết "À… Ừm…")</span>
            <h3 style="font-size:18px; color:var(--navy-900); margin-top:4px;">Nghe câu hỏi → Bật miệng ngay trong 2 giây!</h3>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-secondary btn-sm" id="r2-prev-btn">← Câu trước</button>
            <button type="button" class="btn btn-primary btn-sm" id="r2-next-btn">Câu tiếp →</button>
          </div>
        </div>

        <div class="card-subtle" style="display:flex; flex-direction:column; gap:8px;">
          <strong style="font-size:13px; color:var(--navy-900);">⚡ 6 Cụm câu giờ chuẩn Giám đốc Mỹ (bấm để nghe & dùng mở miệng ngay):</strong>
          <div class="h-scroll-strip" style="gap:6px;">
            ${AMERICAN_STALL_OPENERS.map(
              (op) => `
              <button type="button" class="ambience-pill" data-speak-normal="${esc(op.en)}" title="${esc(op.vi)}">
                🔊 ${esc(op.en)}
              </button>
            `
            ).join('')}
          </div>
        </div>

        ${renderElsaSpeakDock({
          dockKey: 'reflex2s',
          micBtnId: 'r2-mic-btn',
          waveformId: 'r2-waveform',
          statusId: 'r2-status',
          listening: ui.r2Listening,
          interim: ui.r2Interim,
          idleLabel: 'Bấm ▶ nghe câu hỏi → Chạm Mic bật miệng ngay!',
          listeningLabel: '⏱ Đang đo tốc độ bật miệng & từ đệm...',
          promptEyebrow: `Thử thách 2 giây · Câu ${(ui.r2Idx % TWO_SECOND_CHALLENGES.length) + 1}/${TWO_SECOND_CHALLENGES.length}`,
          promptText: ch.partnerEn,
          promptVi: ch.partnerVi,
          promptAudio: ch.partnerEn,
          stepsTotal: TWO_SECOND_CHALLENGES.length,
          stepActiveIdx: ui.r2Idx % TWO_SECOND_CHALLENGES.length,
          hintHtml: `<strong>💡 Mẫu bật miệng chuẩn Mỹ:</strong><br/><em>"${esc(ch.starterEn)}"</em>`,
          inputId: 'r2-text-input',
          submitId: 'r2-text-submit',
          inputPlaceholder: 'Hoặc gõ câu mở miệng nhanh của anh...',
          submitLabel: 'Chấm 2s →',
          compact: true,
        })}

        ${
          ui.r2Result
            ? `
              <div class="score-panel">
                <div class="score-header">
                  <div class="score-ring ${ui.r2Result.score >= 80 ? 'good' : 'fair'}">${ui.r2Result.score}%</div>
                  <div style="flex:1;">
                    <strong style="color:var(--navy-900);">${esc(ui.r2Result.verdict)}</strong>
                    <div style="font-size:12.5px; color:var(--ink-secondary);">
                      Từ đã nói: ${ui.r2Result.wordCount} · Từ đệm "um/uh": ${ui.r2Result.fillerCount} · Dùng câu mở Mỹ: ${ui.r2Result.usedProOpener ? '✓ Có' : 'Chưa'}
                    </div>
                  </div>
                </div>
              </div>
            `
            : ''
        }
      </section>
    `;
  } else if (selectedItem.featureId === 'diary60') {
    const entries = getSavedDiaryEntries();
    featureBody = `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="upgrade-diary60-card">
        <div>
          <span class="chip chip-coral">🎙 Ngày 2 · Nhật ký Nói 60 Giây cuối ngày</span>
          <h3 style="font-size:18px; color:var(--navy-900); margin-top:4px;">Kể tự do chuyện hôm nay → Nâng cấp thành 2 bản chuẩn Mỹ</h3>
        </div>

        ${renderElsaSpeakDock({
          dockKey: 'diary60',
          micBtnId: 'diary-mic-btn',
          waveformId: 'diary-waveform',
          statusId: 'diary-status',
          listening: ui.diaryListening,
          interim: ui.diaryInterim,
          idleLabel: 'Chạm Mic kể tự do chuyện hôm nay (15–60 giây)',
          listeningLabel: '🎙 Đang thu Nhật ký nói của anh... Chạm để nâng cấp',
          hintHtml: '<strong>💡 Gợi ý kể 3 câu:</strong> Hôm nay ở công ty/showroom có gì nổi bật? Anh vừa xử lý việc gì? Ngày mai ưu tiên số 1 là gì?',
          inputId: 'diary-text-input',
          submitId: 'diary-text-submit',
          inputPlaceholder: 'Hoặc gõ 2–3 câu tiếng Anh tóm tắt ngày hôm nay...',
          submitLabel: 'Nâng cấp Mỹ →',
          compact: true,
        })}

        ${
          ui.diaryResult
            ? `
              <div class="card-subtle" style="display:flex; flex-direction:column; gap:10px;">
                <strong style="color:var(--navy-900);">✨ 2 Phiên bản chuẩn Mỹ nâng cấp từ lời anh vừa kể:</strong>
                ${renderEnglishCorrectionBlock(ui.diaryResult.correction, { dark: false, id: 'diary-correction' })}
                <div class="meeting-script-card">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span style="font-size:12px; font-weight:700; color:#0077eb;">☕ BẢN 1 · TỰ NHIÊN HÀNG NGÀY</span>
                    <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(ui.diaryResult.casualUS)}">🔊 Nghe Mỹ</button>
                  </div>
                  <div style="font-size:14.5px; font-weight:600; color:var(--navy-900);">"${esc(ui.diaryResult.casualUS)}"</div>
                </div>
                <div class="meeting-script-card">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span style="font-size:12px; font-weight:700; color:var(--coral-600);">⚡ BẢN 2 · PHONG THÁI GIÁM ĐỐC MỸ</span>
                    <button type="button" class="btn btn-coral btn-sm" data-speak-normal="${esc(ui.diaryResult.execUS)}">🔊 Nghe Mỹ</button>
                  </div>
                  <div style="font-size:14.5px; font-weight:600; color:var(--navy-900);">"${esc(ui.diaryResult.execUS)}"</div>
                </div>
              </div>
            `
            : ''
        }

        ${
          entries.length
            ? `
              <div style="display:flex; flex-direction:column; gap:6px;">
                <strong style="font-size:13.5px; color:var(--navy-900);">📓 Nhật ký đã lưu (${entries.length}):</strong>
                ${entries
                  .slice(0, 4)
                  .map(
                    (en) => `
                  <div class="card-subtle" style="padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <div style="min-width:0;">
                      <div style="font-size:11.5px; color:var(--ink-muted);">${esc(en.date)} · ${en.wordCount} từ</div>
                      <div style="font-size:13px; color:var(--navy-900); font-weight:600;">"${esc(en.execUS)}"</div>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(en.execUS)}">🔊</button>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
            : ''
        }
      </section>
    `;
  } else if (selectedItem.featureId === 'driveRadio') {
    const radioList =
      ui.radioPack === 'all' ? allDrills : allDrills.filter((d) => d.pack === ui.radioPack);
    const curDrill = radioList[ui.radioIdx % Math.max(1, radioList.length)] || allDrills[0];
    featureBody = `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="upgrade-radio-card">
        <div>
          <span class="chip chip-coral">🚗 Ngày 3 · Radio Lái xe 10 Phút (Auto-Play Rảnh tay)</span>
          <h3 style="font-size:18px; color:var(--navy-900); margin-top:4px;">Bấm 1 nút rồi cất điện thoại: Mỹ chuẩn → Dừng 3s nhại → Chậm → Tiếp bài!</h3>
        </div>

        <div class="drill-tabs h-scroll-strip">
          <button type="button" class="drill-pill ${ui.radioPack === 'all' ? 'active' : ''}" data-radio-pack="all">Tất cả (${allDrills.length})</button>
          <button type="button" class="drill-pill ${ui.radioPack === 'ev' ? 'active' : ''}" data-radio-pack="ev">⚡ EV</button>
          <button type="button" class="drill-pill ${ui.radioPack === 'phone' ? 'active' : ''}" data-radio-pack="phone">📞 Điện thoại/Zoom</button>
          <button type="button" class="drill-pill ${ui.radioPack === 'fast' ? 'active' : ''}" data-radio-pack="fast">🇺🇸 Nói lướt</button>
        </div>

        <div class="quick-start-banner" style="flex-direction:column; align-items:stretch; gap:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="quick-start-eyebrow">${ui.radioPlaying ? `🔊 ${esc(ui.radioStepText || 'Đang phát tự động...')}` : '🎧 Sẵn sàng phát rảnh tay trên ô tô'}</span>
            <span class="chip" style="background:rgba(255,255,255,0.16); color:#fff;">Bài ${(ui.radioIdx % Math.max(1, radioList.length)) + 1}/${radioList.length}</span>
          </div>
          <div style="font-size:16.5px; font-weight:700; line-height:1.45;">"${esc(curDrill.audioText)}"</div>
          <div style="font-size:13.5px; color:#dbeafe;">${esc(curDrill.viTranscript)}</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn ${ui.radioPlaying ? 'btn-secondary' : 'btn-coral'}" id="radio-toggle-btn">
              ${ui.radioPlaying ? '⏹ Dừng Radio' : '▶ Bật Radio Lái xe ngay'}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" id="radio-next-btn">Bài tiếp ⏭</button>
          </div>
        </div>
      </section>
    `;
  } else if (selectedItem.featureId === 'vi2us') {
    featureBody = `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="upgrade-vi2us-card">
        <div>
          <span class="chip chip-coral">⚡ Ngày 4 · Dịch Ý Việt → 3 Câu Chuẩn Mỹ Trong 1 Giây</span>
          <h3 style="font-size:18px; color:var(--navy-900); margin-top:4px;">Nhập ý tiếng Việt → Ra ngay 3 sắc thái Mỹ để nói liền!</h3>
        </div>

        <div class="h-scroll-strip" style="gap:6px;">
          ${VI_TO_US_TEMPLATES.map(
            (t) => `
            <button type="button" class="ambience-pill" data-vi2us-preset="${esc(t.intentLabel)}">${esc(t.intentLabel)}</button>
          `
          ).join('')}
        </div>

        <div class="custom-practice-row">
          <input type="text" id="vi2us-input" class="text-input" placeholder="VD: Bên anh muốn chốt giao lô xe điện trước cuối tháng..." value="${esc(ui.vi2usInput)}" />
          <button type="button" class="btn btn-coral" id="vi2us-convert-btn" ${ui.vi2usLoading ? 'disabled' : ''}>
            ${ui.vi2usLoading ? '⏳ Đang chuyển...' : '⚡ Ra 3 câu Mỹ'}
          </button>
        </div>

        ${
          ui.vi2usResult
            ? `
              <div style="display:flex; flex-direction:column; gap:10px;">
                <span class="chip chip-navy" style="align-self:flex-start;">🎯 ${esc(ui.vi2usResult.matchedTitle)}</span>
                <div class="meeting-script-card">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span style="font-size:12px; font-weight:700; color:#16a34a;">😊 1. THÂN THIỆN / TỰ NHIÊN</span>
                    <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(ui.vi2usResult.friendly)}">🔊 Nghe</button>
                  </div>
                  <div style="font-size:14.5px; font-weight:700; color:var(--navy-900);">"${esc(ui.vi2usResult.friendly)}"</div>
                </div>
                <div class="meeting-script-card">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span style="font-size:12px; font-weight:700; color:#0077eb;">🤝 2. LỊCH SỰ / CHUYÊN NGHIỆP</span>
                    <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(ui.vi2usResult.polite)}">🔊 Nghe</button>
                  </div>
                  <div style="font-size:14.5px; font-weight:700; color:var(--navy-900);">"${esc(ui.vi2usResult.polite)}"</div>
                </div>
                <div class="meeting-script-card">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span style="font-size:12px; font-weight:700; color:var(--coral-600);">⚡ 3. CHỐT CỨNG GIÁM ĐỐC</span>
                    <button type="button" class="btn btn-coral btn-sm" data-speak-normal="${esc(ui.vi2usResult.executive)}">🔊 Nghe</button>
                  </div>
                  <div style="font-size:14.5px; font-weight:700; color:var(--navy-900);">"${esc(ui.vi2usResult.executive)}"</div>
                </div>
              </div>
            `
            : ''
        }
      </section>
    `;
  } else if (selectedItem.featureId === 'pressureQA') {
    const rd = PRESSURE_QA_ROUNDS[ui.pqaIdx % PRESSURE_QA_ROUNDS.length];
    featureBody = `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="upgrade-pqa-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
          <div>
            <span class="chip chip-coral">🔥 Ngày 5 · Phòng Chất vấn Áp lực Cao</span>
            <h3 style="font-size:18px; color:var(--navy-900); margin-top:4px;">${esc(rd.role)} (Vòng ${(ui.pqaIdx % PRESSURE_QA_ROUNDS.length) + 1}/${PRESSURE_QA_ROUNDS.length})</h3>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-secondary btn-sm" id="pqa-prev-btn">← Trước</button>
            <button type="button" class="btn btn-primary btn-sm" id="pqa-next-btn">Vòng tiếp →</button>
          </div>
        </div>

        ${renderElsaSpeakDock({
          dockKey: 'pressureQA',
          micBtnId: 'pqa-mic-btn',
          waveformId: 'pqa-waveform',
          statusId: 'pqa-status',
          listening: ui.pqaListening,
          interim: ui.pqaInterim,
          idleLabel: 'Chạm Mic phản biện bình tĩnh kiểu Giám đốc',
          listeningLabel: '🔥 Đang chấm độ sắc bén & thuyết phục...',
          promptEyebrow: rd.role,
          promptText: rd.askEn,
          promptVi: rd.askVi,
          promptAudio: rd.askEn,
          stepsTotal: PRESSURE_QA_ROUNDS.length,
          stepActiveIdx: ui.pqaIdx % PRESSURE_QA_ROUNDS.length,
          hintHtml: `<strong>💡 Chiến lược xử lý:</strong> ${esc(rd.strategyVi)}<br/><em>Mẫu CEO: "${esc(rd.sampleEn)}"</em>`,
          inputId: 'pqa-text-input',
          submitId: 'pqa-text-submit',
          inputPlaceholder: 'Hoặc gõ câu phản biện tiếng Anh của anh...',
          submitLabel: 'Phản biện →',
          compact: true,
        })}

        ${
          ui.pqaFeedback
            ? `
              <div class="score-panel">
                <div class="score-header">
                  <div class="score-ring ${ui.pqaFeedback.overall >= 80 ? 'good' : 'fair'}">${ui.pqaFeedback.overall}%</div>
                  <div style="flex:1;">
                    <strong style="color:var(--navy-900);">🎯 Độ thuyết phục: ${ui.pqaFeedback.overall}%</strong>
                    <div style="font-size:13px; color:var(--ink-secondary);">Anh đáp: "${esc(ui.pqaFeedback.transcript)}"</div>
                  </div>
                </div>
                ${renderEnglishCorrectionBlock(ui.pqaFeedback.correction, { dark: false, id: 'pqa-correction' })}
                <div class="coach-tip-box">
                  <strong>★ Mẫu đáp chốt hạ của Giám đốc Mỹ:</strong> "${esc(rd.sampleEn)}"
                  <button type="button" class="btn btn-secondary btn-sm" style="margin-left:6px;" data-speak-normal="${esc(rd.sampleEn)}">🔊 Nghe</button>
                </div>
              </div>
            `
            : ''
        }
      </section>
    `;
  } else if (selectedItem.featureId === 'voiceReplay') {
    const benchmarks = getSavedBenchmarks();
    const benchmarkSentence =
      'Good morning everyone! Our electric vehicle lineup delivered thirty percent growth this quarter, backed by a ten-year battery warranty and nationwide fast charging.';
    featureBody = `
      <section class="card" style="display:flex; flex-direction:column; gap:14px;" id="upgrade-replay-card">
        <div>
          <span class="chip chip-coral">📈 Ngày 6 · So sánh Giọng Tuần 1 vs Tuần 2</span>
          <h3 style="font-size:18px; color:var(--navy-900); margin-top:4px;">Ghi âm 1 câu chuẩn Giám đốc để nghe lại sự lột xác của chính mình!</h3>
        </div>

        ${renderElsaSpeakDock({
          dockKey: 'voiceReplay',
          micBtnId: 'replay-mic-btn',
          waveformId: 'replay-waveform',
          statusId: 'replay-status',
          listening: ui.replayListening,
          interim: ui.replayInterim,
          idleLabel: 'Chạm Mic ghi lưu mốc giọng hôm nay',
          listeningLabel: '🎙 Đang thu mốc giọng của anh...',
          promptEyebrow: 'Câu chuẩn đo tiến bộ giọng Mỹ',
          promptText: benchmarkSentence,
          promptAudio: benchmarkSentence,
          inputId: 'replay-text-input',
          submitId: 'replay-text-submit',
          inputPlaceholder: 'Hoặc gõ lại để lưu điểm chấm mốc...',
          submitLabel: 'Lưu mốc →',
          compact: true,
        })}

        ${
          benchmarks.length
            ? `
              <div style="display:flex; flex-direction:column; gap:8px;">
                <strong style="font-size:14px; color:var(--navy-900);">🏆 Các mốc tiến bộ giọng nói đã lưu (${benchmarks.length}):</strong>
                ${benchmarks
                  .map(
                    (b, i) => `
                  <div class="card-subtle" style="padding:10px 14px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
                    <div>
                      <strong style="color:var(--navy-900);">${i === 0 ? '🆕 Mốc mới nhất' : `Mốc #${benchmarks.length - i}`} · ${esc(b.date)}</strong>
                      <div style="font-size:12.5px; color:var(--ink-secondary);">"${esc(b.transcript)}"</div>
                    </div>
                    <span class="chip ${b.score >= 85 ? 'chip-good' : 'chip-coral'}">ELSA: ${b.score}%</span>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
            : `<p style="font-size:13px; color:var(--ink-muted);">Chưa có mốc nào — anh bấm Mic đọc câu trên để lưu Mốc #1 ngay hôm nay nhé!</p>`
        }
      </section>
    `;
  } else {
    featureBody = renderExtendedUpgradeTool(selectedItem.featureId, {
      ui,
      storage,
      allDrills,
      renderElsaSpeakDock,
      esc,
    });
  }

  const activePhase = ui.upgradePhaseFilter || 1;
  const phaseItems = DAILY_UPGRADE_SCHEDULE.filter((x) => x.phase === activePhase);

  return `
    <section class="quick-start-banner" id="daily-upgrades-banner">
      <div class="quick-start-left">
        <div class="quick-start-avatar" style="display:flex; align-items:center; justify-content:center; font-size:26px; background:rgba(255,255,255,0.16);">✨</div>
        <div class="quick-start-copy">
          <span class="quick-start-eyebrow">TỰ ĐỘNG TIẾN HÓA 08:00 SÁNG MỖI NGÀY (30 NGÀY LIÊN TIẾP)</span>
          <strong>Đã mở Ngày ${activeDay}/30 · ${allDrills.length}/430 bài Luyện Nghe Ẩn Chữ</strong>
          <span style="font-size:12.5px; color:#dbeafe;">${esc(countdown.label)}</span>
        </div>
      </div>
      <div class="quick-start-actions">
        <button type="button" class="btn btn-coral btn-sm" data-conv-mode="listening">🎧 Vào ${allDrills.length} bài Nghe →</button>
      </div>
    </section>

    <div class="drill-tabs h-scroll-strip" role="tablist" aria-label="Công cụ tự động đang mở">
      <button type="button" class="drill-pill ${selectedItem.featureId === 'bootcamp15' ? 'active' : ''}" data-select-upgrade="bootcamp15">
        🚀 Bootcamp 15p
      </button>
      <button type="button" class="drill-pill ${selectedItem.featureId === 'warmup60' ? 'active' : ''}" data-select-upgrade="warmup60">
        🔥 Diệt lỗi 60s
      </button>
      ${DAILY_UPGRADE_SCHEDULE.filter((x) => x.day >= 1)
        .map((item) => {
          const unlocked = item.day <= activeDay;
          const isActive = item.featureId === selectedItem.featureId;
          return `
          <button type="button" class="drill-pill ${isActive ? 'active' : ''}" data-select-upgrade="${esc(item.featureId)}">
            ${unlocked ? item.icon : '🔒'} N${item.day} · ${esc(item.shortTitle)}
          </button>
        `;
        })
        .join('')}
    </div>

    ${featureBody}

    <details class="archive-drawer" style="margin-top:4px;">
      <summary class="archive-drawer-summary">
        <span>🗓 <strong>Xem danh sách 30 công cụ tự nâng cấp</strong> (đang mở ${activeDay + 1}/31 · 430 bài Nghe)</span>
        <span class="archive-drawer-hint">Bấm mở / thu gọn</span>
      </summary>
      <div style="display:flex; flex-direction:column; gap:12px; padding:12px 14px 14px;">
        <div class="drill-tabs h-scroll-strip" role="tablist">
          ${EVOLUTION_PHASES.map(
            (ph) => `
            <button type="button" class="drill-pill ${activePhase === ph.id ? 'active' : ''}" data-upgrade-phase="${ph.id}">
              ${esc(ph.label)}
            </button>
          `
          ).join('')}
        </div>
        <div style="font-size:13px; font-weight:700; color:var(--coral-600);">
          🎯 ${esc(EVOLUTION_PHASES.find((p) => p.id === activePhase)?.title || '')}
        </div>
        <div class="upgrade-timeline-grid">
          ${phaseItems
            .map((item) => {
              const unlocked = item.day <= activeDay;
              return `
              <button type="button" class="upgrade-timeline-card ${unlocked ? 'unlocked' : 'locked'} ${item.featureId === selectedItem.featureId ? 'active' : ''}" data-select-upgrade="${esc(item.featureId)}">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  <span class="chip ${unlocked ? 'chip-good' : 'chip-muted'}">${unlocked ? '✓ Đã mở' : esc(item.unlockLabel)}</span>
                  <span style="font-size:11.5px; font-weight:700; color:var(--coral-600);">+${item.listeningAdded} bài Nghe</span>
                </div>
                <strong style="font-size:13.5px; color:var(--navy-900); text-align:left;">${item.icon} ${esc(item.title)}</strong>
              </button>
            `;
            })
            .join('')}
        </div>
      </div>
    </details>
  `;
}

function renderConversationView() {
  const st = storage.getState();
  const spokenToday = st.stats.todaySpokenTurns || 0;
  const spokenGoal = st.profile.dailySpokenGoal || 20;
  const activeListeningCount = getEffectiveListeningDrills().length;
  const activeUpgradeDay = getEffectiveUpgradeDay();

  const classifyScenario = (sc) => {
    const hay = `${sc.id} ${sc.badge} ${sc.title} ${sc.subtitle}`.toLowerCase();
    if (sc.id.startsWith('ev-') || hay.includes('xe điện') || hay.includes('pin') || hay.includes('showroom') || hay.includes('trạm sạc') || hay.includes('triển lãm')) return 'ev';
    if (hay.includes('cfo') || hay.includes('ngân sách') || hay.includes('họp') || hay.includes('phỏng vấn') || hay.includes('quản lý') || hay.includes('đàm phán') || hay.includes('vip') || hay.includes('thuê') || hay.includes('b2b')) return 'biz';
    return 'life';
  };

  if (!ui.activeScenarioId) {
    if (ui.convSubMode === 'classroom' && ui.activeClassId) {
      return renderLiveClassroom();
    }

    const filteredScenarios =
      ui.scenarioFilter === 'all'
        ? CONVERSATION_SCENARIOS
        : CONVERSATION_SCENARIOS.filter((s) => classifyScenario(s) === ui.scenarioFilter);
    const scEvCount = CONVERSATION_SCENARIOS.filter((s) => classifyScenario(s) === 'ev').length;
    const scBizCount = CONVERSATION_SCENARIOS.filter((s) => classifyScenario(s) === 'biz').length;
    const scLifeCount = CONVERSATION_SCENARIOS.filter((s) => classifyScenario(s) === 'life').length;

    return `
      <div class="page-header compact-header">
        <div>
          <span class="eyebrow">Gia sư Mỹ 1–1 · Lộ trình 90 ngày · Tự tiến hóa 30 ngày</span>
          <h1>Giao tiếp cùng Cô Emma</h1>
        </div>
        <div class="header-actions-row">
          <button type="button" class="btn btn-coral btn-sm" id="open-voice-call-btn">📞 Gọi rảnh tay</button>
          <button type="button" class="btn btn-secondary btn-sm" id="toggle-focus-mode-btn" title="Toàn màn hình tập trung như ELSA">
            ${ui.focusMode ? '✕ Thoát' : '⛶ Tập trung'}
          </button>
          <span class="chip chip-navy" style="padding:5px 10px; font-size:12px;">🎙 ${spokenToday}/${spokenGoal}</span>
        </div>
      </div>

      <div class="speaking-mode-bar h-scroll-strip" role="tablist" aria-label="Chế độ luyện giao tiếp">
        <button type="button" class="mode-pill ${ui.convSubMode === 'classroom' ? 'active' : ''}" data-conv-mode="classroom">
          🎓 Lớp 1–1 (${LIVE_CLASSES.length})
        </button>
        <button type="button" class="mode-pill ${ui.convSubMode === 'listening' ? 'active' : ''}" data-conv-mode="listening">
          🎧 Nghe (${activeListeningCount})
        </button>
        <button type="button" class="mode-pill ${ui.convSubMode === 'upgrades' ? 'active' : ''}" data-conv-mode="upgrades">
          ✨ Tiến hóa 30d (${activeUpgradeDay}/30)
        </button>
        <button type="button" class="mode-pill ${ui.convSubMode === 'turbo' ? 'active' : ''}" data-conv-mode="turbo">
          🚀 Tăng tốc 5p
        </button>
        <button type="button" class="mode-pill ${ui.convSubMode === 'meetingprep' ? 'active' : ''}" data-conv-mode="meetingprep">
          📋 Họp 3p
        </button>
        <button type="button" class="mode-pill ${ui.convSubMode === 'scenarios' ? 'active' : ''}" data-conv-mode="scenarios">
          📞 Nhập vai (${CONVERSATION_SCENARIOS.length})
        </button>
        <button type="button" class="mode-pill ${ui.convSubMode === 'reflex' ? 'active' : ''}" data-conv-mode="reflex">
          ⚡ Phản xạ 5s
        </button>
        <button type="button" class="mode-pill ${ui.convSubMode === 'game' ? 'active' : ''}" data-conv-mode="game">
          🎮 Game
        </button>
      </div>

      ${
        ui.convSubMode === 'classroom'
          ? renderLiveClassroom()
          : ui.convSubMode === 'upgrades'
            ? renderDailyUpgradesHub()
            : ui.convSubMode === 'turbo'
              ? renderTurboSprintView()
              : ui.convSubMode === 'meetingprep'
                ? renderMeetingPrepView()
                : ui.convSubMode === 'listening'
                  ? renderBlindListeningView()
                  : ui.convSubMode === 'reflex'
                    ? renderReflexGym()
                    : ui.convSubMode === 'game'
                      ? renderSpeakGame()
                      : `
            <section class="quick-start-banner">
              <div class="quick-start-left">
                <img src="./assets/coach-emma.jpg" alt="Coach Emma" class="quick-start-avatar" width="56" height="56" />
                <div class="quick-start-copy">
                  <span class="quick-start-eyebrow">📞 Gọi rảnh tay 1–1 · Tự bật Mic sau khi Emma nói</span>
                  <strong>Chọn tình huống thực chiến hoặc nói chuyện tự do</strong>
                </div>
              </div>
              <div class="quick-start-actions">
                <button type="button" class="btn btn-coral" data-start-scenario="daily-freetalk">📞 Nói tự do ngay →</button>
                <button type="button" class="btn btn-primary btn-sm" data-start-scenario="ev-director-meeting">⚡ Họp Giám đốc EV</button>
              </div>
            </section>

            <div class="drill-tabs h-scroll-strip" role="tablist" aria-label="Lọc tình huống nhập vai">
              <button type="button" class="drill-pill ${ui.scenarioFilter === 'all' ? 'active' : ''}" data-scenario-filter="all">Tất cả (${CONVERSATION_SCENARIOS.length})</button>
              <button type="button" class="drill-pill ${ui.scenarioFilter === 'ev' ? 'active' : ''}" data-scenario-filter="ev">⚡ Giám đốc EV (${scEvCount})</button>
              <button type="button" class="drill-pill ${ui.scenarioFilter === 'biz' ? 'active' : ''}" data-scenario-filter="biz">💼 Công sở & CFO (${scBizCount})</button>
              <button type="button" class="drill-pill ${ui.scenarioFilter === 'life' ? 'active' : ''}" data-scenario-filter="life">☕ Đời sống Mỹ (${scLifeCount})</button>
              <button type="button" class="archive-toggle-pill ${isHideCompletedEnabled('en') ? 'active' : ''}" data-toggle-hide-completed="en" style="flex-shrink:0;">
                ${isHideCompletedEnabled('en') ? '🧹 Tự cất bài xong: BẬT' : '👀 Hiện cả bài xong'}
              </button>
            </div>

            ${(() => {
              const activeScenarios = [];
              const archivedScenarios = [];
              for (const sc of filteredScenarios) {
                const archKey = `sc-${sc.id}`;
                if (isItemArchived('en', archKey, false)) {
                  archivedScenarios.push({
                    archiveKey: archKey,
                    openValue: sc.id,
                    title: sc.title,
                    meta: `${sc.badge} · 📦 Đã cất gọn`,
                  });
                } else {
                  activeScenarios.push({ sc, archKey });
                }
              }
              return `
                ${
                  activeScenarios.length
                    ? `
                      <section class="scenario-grid">
                        ${activeScenarios
                          .map(
                            ({ sc, archKey }) => `
                          <div class="scenario-card ${sc.mode === 'freetalk' || sc.id.startsWith('ev-') ? 'featured' : ''}" role="button" tabindex="0" data-start-scenario="${sc.id}">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                              <span class="chip ${sc.mode === 'freetalk' || sc.id.startsWith('ev-') ? 'chip-coral' : 'chip-navy'}">${esc(sc.badge)}</span>
                              <div style="display:flex; align-items:center; gap:5px;">
                                <span class="chip chip-muted">${esc(sc.duration)}</span>
                                <button type="button" class="card-archive-btn" data-archive-item="${esc(archKey)}" data-archive-label="${esc(sc.title)}" title="Đã vững? Cất gọn cho đỡ rối">📦 Cất</button>
                              </div>
                            </div>
                            <h3 style="font-size:16px; color:var(--navy-900);">${esc(sc.title)}</h3>
                            <p style="font-size:13px; color:var(--ink-secondary); flex:1;">${esc(sc.subtitle)}</p>
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; font-size:12.5px; font-weight:600; color:var(--navy-800); padding-top:4px;">
                              <span>${esc(sc.level)}</span>
                              <span style="white-space:nowrap; flex-shrink:0;">Bắt đầu →</span>
                            </div>
                          </div>
                        `
                          )
                          .join('')}
                      </section>
                    `
                    : `<div class="all-clear-banner"><span>🎉 Anh đã cất gọn toàn bộ tình huống trong mục này!</span></div>`
                }
                ${renderArchiveDrawer({
                  title: 'Đã cất gọn (Tình huống đã vững)',
                  items: archivedScenarios,
                  esc,
                  openActionAttr: 'data-start-scenario',
                  openLabel: '↺ Luyện lại',
                })}
              `;
            })()}
          `
      }
    `;
  }

  const sc = CONVERSATION_SCENARIOS.find((s) => s.id === ui.activeScenarioId) || CONVERSATION_SCENARIOS[0];
  const lastCoachMsg = [...ui.chatMessages].reverse().find((m) => m.role === 'coach');
  const currentHints = lastCoachMsg?.hints || [];
  const activeHintIdx = Math.min(Math.max(0, ui.chatHintTab || 0), Math.max(0, currentHints.length - 1));
  const activeHint = currentHints[activeHintIdx] || null;
  const handsFree = st.profile.handsFreeCall === true && !speechEngine._isIOSDevice();
  const evo = getChatEvolutionSummary('en');
  const headerSub =
    sc.mode === 'freetalk'
      ? `${ui.chatActiveTopicTag || 'Chủ đề hôm nay'} · Đạt ${evo.passedCount}/${evo.totalCount}`
      : `Coach Emma · Lượt ${Math.min(ui.chatTurnIndex + 1, sc.turns?.length || 1)}/${sc.turns?.length || 1} · 🎙 ${spokenToday}/${spokenGoal}`;

  return `
    <section class="card chat-workspace chat-studio-v2">
      <!-- Compact Top Studio Header -->
      <div class="chat-studio-header">
        <div class="chat-studio-head-top">
          <button type="button" class="chat-studio-back" id="back-scenarios-btn">← Đổi</button>
          <img src="${ui.chatListening ? './assets/coach-desk-listening.jpg' : './assets/coach-desk-speaking.jpg'}" alt="Coach Emma" class="chat-studio-avatar ${ui.chatListening ? 'listening' : ''}" />
          <div class="chat-studio-title-wrap">
            <strong class="chat-studio-title">${esc(sc.title)}</strong>
            <span class="chat-studio-sub">${esc(headerSub)}</span>
          </div>
          <button type="button" class="chat-studio-back" id="restart-chat-btn" title="Đổi câu mở đầu mới">↺</button>
        </div>
        <div class="chat-studio-tools">
          <button type="button" class="chat-tool-chip active" id="chat-next-topic-btn" title="Đổi sang chủ đề mới chưa học">
            🔀 ${sc.mode === 'freetalk' ? 'Chủ đề mới' : 'Bài mới'}
          </button>
          <button
            type="button"
            class="chat-tool-chip ${speechEngine.getMicStopMode() === 'manual' ? 'active' : ''}"
            data-toggle-mic-mode="1"
            title="Chuyển chế độ dừng Mic: Tự dừng (không bao giờ tự tắt) hoặc Nghỉ 3 giây tự gửi"
          >
            ${speechEngine.getMicStopMode() === 'manual' ? '✋ Mic: Tự dừng' : '⏱ Mic: 3s'}
          </button>
          <button type="button" class="chat-tool-chip ${ui.chatShowVi ? 'active' : ''}" id="toggle-vi-chat-btn">
            ${ui.chatShowVi ? '🇻🇳 Dịch: BẬT' : '🇻🇳 Dịch: TẮT'}
          </button>
          <button type="button" class="chat-tool-chip ${ui.chatBlindMode ? 'blind-on' : ''}" id="chat-toggle-blind-btn">
            ${ui.chatBlindMode ? '🎧 Ẩn chữ: BẬT' : '🎧 Ẩn chữ'}
          </button>
          <button type="button" class="chat-tool-chip ${handsFree ? 'active' : ''}" id="toggle-handsfree-btn">
            ${handsFree ? '📞 Rảnh tay: BẬT' : '📞 Rảnh tay'}
          </button>
        </div>
      </div>

      <!-- Flex Scrollable Chat History (AI bubbles always show Vietnamese translation!) -->
      <div class="chat-messages" id="chat-messages-box">
        ${ui.chatMessages
          .map((m) => {
            if (m.role === 'coach') {
              return `
                <div class="chat-bubble coach">
                  <div class="chat-text-en ${ui.chatBlindMode ? 'blind-text-blur' : ''}" data-peek-blind="true">${esc(m.text)}</div>
                  ${!ui.chatBlindMode && ui.chatShowVi && m.vi ? `<div class="chat-text-vi">🇻🇳 ${esc(m.vi)}</div>` : ''}
                  <div class="chat-bubble-actions">
                    <button type="button" class="chat-bubble-mini-btn" data-speak-normal="${esc(m.text)}">🔊 Nghe lại</button>
                    <button type="button" class="chat-bubble-mini-btn" data-speak-slow="${esc(m.text)}">🐢 Chậm</button>
                    ${m.vi ? `<button type="button" class="chat-bubble-mini-btn ${ui.chatShowVi ? 'active' : ''}" data-toggle-chat-vi="1">${ui.chatShowVi ? '🙈 Ẩn dịch' : '🇻🇳 Dịch'}</button>` : ''}
                  </div>
                </div>
              `;
            }
            return `
              <div class="chat-bubble user">
                <div class="chat-text-en">${esc(m.text)}</div>
                ${
                  m.score
                    ? `<div style="font-size:12px; opacity:0.9;">🎯 Phản xạ & Phát âm Mỹ: <strong>${m.score.overall}%</strong>${m.passedAutoNext ? ' · ✅ Đạt (qua câu mới)' : ''}</div>`
                    : ''
                }
              </div>
              ${
                m.upgrade
                  ? `
                    <div class="upgrade-callout">
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                        <span><strong>✨ Nâng cấp chuẩn Mỹ:</strong> Thay <em>"${esc(m.upgrade.original)}"</em> bằng <strong>"${esc(m.upgrade.better)}"</strong></span>
                        <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(m.upgrade.better)}">🔊 Nghe mẫu</button>
                      </div>
                      <div style="margin-top:4px; color:var(--ink-secondary);">${esc(m.upgrade.why)}</div>
                    </div>
                  `
                  : ''
              }
              ${
                m.tip
                  ? `
                    <div class="upgrade-callout">
                      <strong>💡 Mẹo giao tiếp từ Emma:</strong> ${esc(m.tip)}
                    </div>
                  `
                  : ''
              }
            `;
          })
          .join('')}
        ${ui.chatThinking ? `<div class="chat-bubble coach"><div class="chat-text-vi">⏳ Coach Emma đang nghĩ câu đáp tự nhiên như người thật...</div></div>` : ''}
      </div>

      <!-- PINNED BOTTOM VOICE & NON-BLOCKING HINT DOCK (ZERO SCROLLING NEEDED!) -->
      <div class="chat-studio-dock">
        ${
          ui.chatFinished
            ? `
              <div style="text-align:center; display:flex; flex-direction:column; gap:8px; align-items:center; padding:4px 0;">
                <strong style="font-size:15px; color:#6ee7b7;">🎉 Xuất sắc! Hoàn thành "${esc(sc.title)}" (+40 XP)</strong>
                <div style="display:flex; gap:8px; width:100%;">
                  <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" id="restart-chat-finish-btn">↺ Nói lại</button>
                  <button type="button" class="btn btn-coral btn-sm" style="flex:1;" id="back-scenarios-finish-btn">🚀 Tình huống mới →</button>
                </div>
              </div>
            `
            : `
              <!-- LIVE SPOKEN TRANSCRIPT STRIP: ALWAYS ABOVE HINTS so hints NEVER cover words anh is speaking! -->
              ${
                ui.chatListening || ui.chatInterim
                  ? `
                    <div class="chat-live-transcript" id="chat-live-transcript">
                      <strong>${ui.chatListening ? '🔴 Đang nói:' : '🎙 Vừa nói:'}</strong>
                      <span id="chat-live-transcript-text">${esc(
                        ui.chatInterim ||
                          (speechEngine.getMicStopMode() === 'manual'
                            ? 'Đang thu (KHÔNG tự tắt · nói xong chạm nút đỏ để gửi)...'
                            : 'Đang lắng nghe giọng anh (nghỉ ~3s tự gửi · chạm nút đỏ gửi ngay)...')
                      )}</span>
                    </div>
                  `
                  : ''
              }

              <!-- COMPACT SINGLE-CARD TABBED HINT TRAY (1 hint at a time -> never hides chat or Mic!) -->
              ${
                ui.chatHintOpen && activeHint
                  ? `
                    <div class="chat-hint-tray" id="chat-hint-tray">
                      <div class="chat-hint-tabs-row">
                        <div class="chat-hint-tabs">
                          ${currentHints
                            .map(
                              (h, idx) => `
                            <button type="button" class="chat-hint-tab ${idx === activeHintIdx ? 'active' : ''}" data-chat-hint-tab="${idx}">
                              ${esc(h.level || `Gợi ý ${idx + 1}`)}
                            </button>
                          `
                            )
                            .join('')}
                        </div>
                        <button type="button" class="chat-hint-close" id="chat-close-hint-btn" aria-label="Đóng gợi ý">✕</button>
                      </div>
                      <div class="chat-hint-card-row">
                        <div class="chat-hint-copy">${esc(activeHint.text)}</div>
                        <div class="chat-hint-acts">
                          <button type="button" class="f432-mini-btn" data-speak-normal="${esc(activeHint.text)}" title="Nghe mẫu giọng Mỹ">🔊</button>
                          <button type="button" class="chat-hint-use-btn" data-use-hint="${esc(activeHint.text)}">Dùng</button>
                        </div>
                      </div>
                    </div>
                  `
                  : ''
              }

              <!-- OPTIONAL INLINE KEYBOARD ROW -->
              ${
                ui.chatKbdOpen
                  ? `
                    <div class="chat-kbd-row">
                      <input type="text" id="chat-text-input" class="text-input" placeholder="Gõ câu tiếng Anh gửi Emma..." value="${esc(ui.chatInterim)}" />
                      <button type="button" class="btn btn-coral btn-sm" id="chat-send-btn">Gửi →</button>
                    </div>
                  `
                  : ''
              }

              <!-- ALWAYS-VISIBLE PINNED BOTTOM MIC BAR -->
              <div class="chat-dock-bar">
                <button
                  type="button"
                  class="chat-dock-side-btn ${ui.chatHintOpen ? 'active' : ''}"
                  id="chat-toggle-hint-btn"
                  ${currentHints.length ? '' : 'disabled'}
                  title="Xem 3 gợi ý trả lời (không che lời đang nói)"
                >💡 Ý tưởng</button>

                <button
                  type="button"
                  class="chat-mic-pill-btn ${ui.chatListening ? 'listening' : ''}"
                  id="chat-mic-btn"
                  aria-label="${ui.chatListening ? 'Dừng và gửi' : 'Bấm nói trả lời'}"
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
            `
        }
      </div>
    </section>
  `;
}

// ==================== VIEW 4: DAILY VOCABULARY & SRS ====================
function renderVocabView() {
  const allVocab = storage.getAllVocab();
  const dueList = allVocab.filter((w) => w.isDue);
  const evExecList = allVocab.filter((w) => w.category === 'ev-exec');
  const learningList = allVocab.filter((w) => w.status === 'learning');
  const masteredList = allVocab.filter((w) => w.status === 'mastered');

  const baseFiltered =
    ui.vocabFilter === 'due'
      ? dueList
      : ui.vocabFilter === 'ev-exec'
        ? evExecList
        : ui.vocabFilter === 'learning'
          ? learningList
          : ui.vocabFilter === 'mastered'
            ? masteredList
            : allVocab;

  const q = String(ui.vocabSearch || '').trim().toLowerCase();
  const filtered = q
    ? allVocab.filter(
        (w) =>
          (w.word || '').toLowerCase().includes(q) ||
          (w.vi || '').toLowerCase().includes(q) ||
          (w.topic || '').toLowerCase().includes(q) ||
          (w.example || '').toLowerCase().includes(q)
      )
    : baseFiltered;

  const safeIdx = filtered.length ? ((ui.vocabCardIdx % filtered.length) + filtered.length) % filtered.length : 0;
  const activeCard = filtered.length ? filtered[safeIdx] : null;

  return `
    <div class="page-header compact-header">
      <div>
        <span class="eyebrow">Spaced Repetition · Kho ${allVocab.length} từ thực chiến</span>
        <h1>Kho từ vựng mỗi ngày</h1>
      </div>
      <div class="header-actions-row">
        <button type="button" class="btn ${ui.vocabAddOpen ? 'btn-primary' : 'btn-secondary'} btn-sm" id="toggle-add-vocab-btn">
          ${ui.vocabAddOpen ? '✕ Đóng thêm từ' : '+ Thêm từ riêng'}
        </button>
      </div>
    </div>

    <div class="custom-practice-row">
      <input
        type="search"
        id="vocab-search-input"
        class="text-input"
        placeholder="🔍 Tìm nhanh trong ${allVocab.length} từ (vd: capex, margin, trạm sạc, AI...)"
        value="${esc(ui.vocabSearch || '')}"
      />
      ${
        q
          ? `<button type="button" class="btn btn-secondary btn-sm" id="vocab-search-clear-btn">✕ Xóa (${filtered.length})</button>`
          : ''
      }
    </div>

    <div class="drill-tabs h-scroll-strip" role="tablist" aria-label="Lọc kho từ vựng">
      <button type="button" class="drill-pill ${!q && ui.vocabFilter === 'ev-exec' ? 'active' : ''}" data-vocab-filter="ev-exec">⚡ Giám đốc & EV (${evExecList.length})</button>
      <button type="button" class="drill-pill ${!q && ui.vocabFilter === 'due' ? 'active' : ''}" data-vocab-filter="due">Cần ôn (${dueList.length})</button>
      <button type="button" class="drill-pill ${!q && ui.vocabFilter === 'learning' ? 'active' : ''}" data-vocab-filter="learning">Đang học (${learningList.length})</button>
      <button type="button" class="drill-pill ${!q && ui.vocabFilter === 'mastered' ? 'active' : ''}" data-vocab-filter="mastered">Đã thuộc (${masteredList.length})</button>
      <button type="button" class="drill-pill ${!q && ui.vocabFilter === 'all' ? 'active' : ''}" data-vocab-filter="all">Tất cả (${allVocab.length})</button>
    </div>

    ${
      ui.vocabAddOpen
        ? `
          <section class="card" id="add-vocab-drawer">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
              <h3 style="font-size:16px; color:var(--navy-900);">+ Thêm từ vựng cá nhân vào kho ôn tập</h3>
              <button type="button" class="icon-btn" id="close-add-vocab-btn" aria-label="Đóng">✕</button>
            </div>
            <form id="add-vocab-form" class="add-vocab-inline-grid">
              <div class="form-group" style="margin:0;">
                <label for="new-word">Từ / Cụm tiếng Anh *</label>
                <input id="new-word" class="text-input" required placeholder="VD: benchmark, touch base..." />
              </div>
              <div class="form-group" style="margin:0;">
                <label for="new-vi">Nghĩa tiếng Việt *</label>
                <input id="new-vi" class="text-input" required placeholder="VD: chuẩn so sánh, trao đổi nhanh..." />
              </div>
              <div class="form-group" style="margin:0;">
                <label for="new-ipa">Phiên âm IPA</label>
                <input id="new-ipa" class="text-input" placeholder="VD: /ˈbentʃ.mɑːrk/" />
              </div>
              <div class="form-group" style="margin:0;">
                <label for="new-example">Câu ví dụ tiếng Anh</label>
                <input id="new-example" class="text-input" placeholder="VD: Let's touch base tomorrow." />
              </div>
              <div style="grid-column: 1 / -1; display:flex; justify-content:flex-end;">
                <button type="submit" class="btn btn-primary">Lưu vào kho ôn tập</button>
              </div>
            </form>
          </section>
        `
        : ''
    }

    <section class="flashcard-stage single-col">
      <div>
        ${
          activeCard
            ? `
              <div class="flashcard" id="active-vocab-flashcard">
                <div class="vocab-card-topbar">
                  <button type="button" class="btn btn-secondary btn-sm" id="vocab-prev-btn" aria-label="Từ trước">← Trước</button>
                  <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; justify-content:center;">
                    <span class="chip chip-navy">${esc(activeCard.topic)}</span>
                    <span class="chip chip-muted">${safeIdx + 1} / ${filtered.length}</span>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" id="vocab-next-btn" aria-label="Từ tiếp theo">Tiếp →</button>
                </div>

                <div class="flashcard-word">${esc(activeCard.word)}</div>
                <div class="ipa-line">${esc(activeCard.ipa)} · ${esc(activeCard.pos)}</div>

                <div class="audio-controls-row">
                  <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(activeCard.word)}">🔊 Nghe từ</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(activeCard.word)}">🐢 Chậm</button>
                  <button type="button" class="btn ${ui.vocabListening ? 'btn-coral' : 'btn-secondary'} btn-sm" id="vocab-speak-check-btn">
                    ${ui.vocabListening ? '⏹ Đang nghe...' : '🎙 Đọc thử'}
                  </button>
                </div>

                ${
                  ui.vocabSpeakScore
                    ? `
                      <div class="chip ${ui.vocabSpeakScore.overall >= 80 ? 'chip-good' : 'chip-fair'}" style="font-size:13px; padding:6px 14px;">
                        Điểm phát âm: ${ui.vocabSpeakScore.overall}% — "${esc(ui.vocabSpeakScore.bestTranscript)}"
                      </div>
                    `
                    : ''
                }

                ${
                  ui.vocabFlipped
                    ? `
                      <div class="flashcard-meaning">${esc(activeCard.vi)}</div>
                      <div class="flashcard-example">
                        <div>"${esc(activeCard.example)}"</div>
                        <button type="button" class="btn btn-ghost btn-sm" style="margin-top:6px;" data-speak-normal="${esc(activeCard.example)}">🔊 Nghe câu ví dụ</button>
                      </div>
                      <div class="coach-tip-box" style="width:100%; text-align:left;">
                        <strong>Mẹo phát âm:</strong> ${esc(activeCard.tip)}
                      </div>
                      <div class="srs-actions">
                        <button type="button" class="btn btn-secondary btn-sm" data-srs-grade="again" data-word-id="${esc(activeCard.id)}">Ôn lại ngay</button>
                        <button type="button" class="btn btn-primary btn-sm" data-srs-grade="good" data-word-id="${esc(activeCard.id)}">Đã nhớ (+2 ngày)</button>
                        <button type="button" class="btn btn-coral btn-sm" data-srs-grade="easy" data-word-id="${esc(activeCard.id)}">Rất dễ (+7 ngày)</button>
                      </div>
                    `
                    : `
                      <button type="button" class="btn btn-secondary" id="flip-vocab-btn" style="margin-top:6px;">
                        👀 Lật xem nghĩa & câu ví dụ
                      </button>
                    `
                }
              </div>
            `
            : `
              <div class="flashcard">
                <strong style="font-size:18px; color:var(--good-700);">🎉 Không có từ nào khớp bộ lọc này.</strong>
                <p style="color:var(--ink-secondary); font-size:13.5px;">Anh bấm "Tất cả" hoặc xóa ô tìm kiếm để xem đủ ${allVocab.length} từ nhé.</p>
              </div>
            `
        }
      </div>
    </section>

    <section style="display:flex; flex-direction:column; gap:10px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <h3 style="font-size:16px; color:var(--navy-900);">Danh sách từ vựng (${filtered.length} từ)</h3>
        <span style="font-size:12px; color:var(--ink-muted);">Chạm vào từ bất kỳ để đưa lên thẻ học</span>
      </div>
      <div class="vocab-list">
        ${filtered
          .slice(0, 30)
          .map(
            (v, idx) => `
          <div class="vocab-row-card clickable ${activeCard && v.id === activeCard.id ? 'active-row' : ''}" data-vocab-jump-idx="${idx}">
            <div class="vocab-row-head">
              <span class="vocab-row-word">${esc(v.word)}</span>
              <div style="display:flex; gap:4px;">
                <button type="button" class="icon-btn" style="width:32px;height:32px;font-size:13px;" data-speak-normal="${esc(v.word)}" title="Nghe giọng Mỹ">🔊</button>
                ${
                  v.id.startsWith('custom-')
                    ? `<button type="button" class="icon-btn" style="width:32px;height:32px;font-size:12px;" data-delete-word="${esc(v.id)}" title="Xóa từ">✕</button>`
                    : ''
                }
              </div>
            </div>
            <span style="font-family:var(--font-mono); font-size:12px; color:var(--ink-muted);">${esc(v.ipa)}</span>
            <span style="font-size:13.5px; color:var(--ink-primary); font-weight:500;">${esc(v.vi)}</span>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
              <span class="chip ${v.status === 'mastered' ? 'chip-good' : v.isDue ? 'chip-coral' : 'chip-muted'}" style="font-size:11px;">
                ${v.status === 'mastered' ? 'Đã thuộc' : v.isDue ? 'Cần ôn' : `Ôn: ${v.srs.nextReview}`}
              </span>
              <span style="font-size:11.5px; color:var(--ink-muted);">${v.day ? `Ngày ${v.day}` : 'Cá nhân'}</span>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>
  `;
}

// ==================== VIEW 5: REMINDERS, ALARM CLOCK, EMAIL & US VOICE STUDIO ====================
function renderRemindersView() {
  const st = storage.getState();
  const rem = st.reminders;
  const voices = speechEngine.getUSVoices();
  const activeVoice = speechEngine.getActiveVoice();
  const devCtx = reminderEngine.getDeviceNotificationContext();
  const perm = devCtx.permission;
  const nextAlarm = reminderEngine.getNextAlarmInfo();
  const gasCode = reminderEngine.generateGoogleAppsScriptCode();
  const dayLabels = [
    { d: 1, label: 'T2' },
    { d: 2, label: 'T3' },
    { d: 3, label: 'T4' },
    { d: 4, label: 'T5' },
    { d: 5, label: 'T6' },
    { d: 6, label: 'T7' },
    { d: 0, label: 'CN' },
  ];

  const lastSentStr = rem.lastEmailSentAt
    ? new Date(rem.lastEmailSentAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })
    : '';

  const deviceStatus = devCtx.isIOS && !devCtx.isStandalone
    ? {
        badgeClass: 'chip-fair',
        badgeText: '⚠️ Đang mở trong Safari iPhone',
        desc: 'Safari của Apple <strong>chặn thông báo web ra màn hình khóa</strong> và tạm dừng đồng hồ khi anh tắt app. Để iPhone hiện thông báo &amp; kêu chuông ngoài màn hình khóa <strong>100% kể cả khi khóa máy</strong>, anh bấm nút cam bên dưới để cài thẳng vào <strong>Lịch iPhone</strong> (chỉ làm 1 lần, lặp lại hằng ngày):',
      }
    : devCtx.isIOS && devCtx.isStandalone
      ? {
          badgeClass: 'chip-good',
          badgeText: '✓ Đã cài App trên iPhone',
          desc: 'Anh có thể bật thông báo hệ thống ngay trên máy, đồng thời bấm nút cam bên dưới để cài vào <strong>Lịch iPhone</strong> giúp <strong>100% báo thức nổ ngoài màn hình khóa</strong> kể cả khi anh đóng hẳn app!',
        }
      : perm === 'granted'
        ? {
            badgeClass: 'chip-good',
            badgeText: '✓ Đã bật thông báo trên máy',
            desc: 'Thông báo hệ thống đã sẵn sàng khi mở trình duyệt. Để iPhone / điện thoại <strong>reo chuông &amp; hiện màn hình khóa 100% kể cả khi tắt hẳn app</strong>, anh bấm cài 1 lần vào Lịch bên dưới:',
          }
        : {
            badgeClass: 'chip-navy',
            badgeText: '📲 Báo thức đang chỉ hiện trong app',
            desc: 'Trình duyệt web không thể tự bật màn hình khóa khi anh đóng tab. Anh bấm <strong>1 nút bên dưới</strong> để cài thẳng vào <strong>Lịch iPhone / điện thoại</strong> — đúng giờ Sáng &amp; Tối máy tự rung, reo chuông và hiện link mở thẳng app học!',
          };

  return `
    <div class="page-header">
      <div>
        <span class="eyebrow">Báo thức Màn hình khóa iPhone · Gửi về Email & Giọng Mỹ</span>
        <h1>Báo thức trên máy, Email & Giọng Mỹ</h1>
        <p class="page-sub">Cài 1 chạm để iPhone / điện thoại tự hiện thông báo ngoài màn hình khóa kể cả khi tắt Safari, kết hợp chuông trong app & Email nhắc học hằng ngày.</p>
      </div>
    </div>

    <div class="settings-grid">
      <section class="card">
        <h2 style="font-size:19px; color:var(--navy-900); margin-bottom:14px;">⏰ Đồng hồ Báo thức học mỗi ngày</h2>

        <div class="alarm-countdown-banner" id="alarm-countdown-banner">
          <div class="alarm-countdown-left">
            <div class="alarm-countdown-icon" aria-hidden="true">⏰</div>
            <div>
              <span class="alarm-countdown-label">${nextAlarm ? `Báo thức tiếp theo · ${esc(nextAlarm.dayLabel)}` : 'Trạng thái báo thức'}</span>
              <span class="alarm-countdown-title">
                ${nextAlarm ? `${esc(nextAlarm.timeStr)} — ${esc(nextAlarm.label)}` : 'Chưa bật khung giờ nào'}
              </span>
            </div>
          </div>
          <span class="alarm-countdown-pill" id="alarm-countdown-text">
            ${nextAlarm ? `⏳ ${esc(nextAlarm.countdownText)}` : 'Đang tắt'}
          </span>
        </div>

        <div class="alarm-slot-row">
          <label for="rem-morning-enabled">
            <input type="checkbox" id="rem-morning-enabled" ${rem.morningEnabled !== false ? 'checked' : ''} />
            <span>☀️ Buổi Sáng (5 từ vựng & khởi động giọng)</span>
          </label>
          <input type="time" id="rem-morning-time" class="text-input" value="${esc(rem.morningTime)}" aria-label="Giờ báo thức sáng" />
        </div>

        <div class="alarm-slot-row">
          <label for="rem-evening-enabled">
            <input type="checkbox" id="rem-evening-enabled" ${rem.eveningEnabled !== false ? 'checked' : ''} />
            <span>🌙 Buổi Tối (Giao tiếp 1–1 & Tăng tốc 5 phút)</span>
          </label>
          <input type="time" id="rem-evening-time" class="text-input" value="${esc(rem.eveningTime)}" aria-label="Giờ báo thức tối" />
        </div>

        <div class="form-group" style="margin-top:12px;">
          <label>Lặp lại vào các ngày trong tuần</label>
          <div class="days-toggle-row">
            ${dayLabels
              .map(
                (item) => `
              <button type="button" class="day-toggle ${(rem.daysOfWeek || []).includes(item.d) ? 'active' : ''}" data-toggle-dow="${item.d}">
                ${item.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <label style="display:flex; align-items:center; gap:9px; font-size:13.5px; color:var(--ink-primary); margin:12px 0 14px; cursor:pointer;">
          <input type="checkbox" id="rem-sound-toggle" ${rem.alarmSoundEnabled !== false ? 'checked' : ''} />
          <span>🔊 Phát nhạc chuông báo thức khi đang mở app (có nút Báo lại sau 10 phút)</span>
        </label>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <button type="button" class="btn btn-primary" id="save-reminders-btn">💾 Lưu giờ báo thức (${esc(rem.morningTime)} &amp; ${esc(rem.eveningTime)})</button>
        </div>

        <div class="phone-alarm-hero" id="phone-alarm-hero">
          <div class="phone-alarm-hero-head">
            <strong>📲 Hiện thông báo trên Màn hình khóa iPhone / Điện thoại</strong>
            <span class="chip ${deviceStatus.badgeClass}">${deviceStatus.badgeText}</span>
          </div>
          <p class="phone-alarm-hero-desc">${deviceStatus.desc}</p>

          <button type="button" class="btn btn-coral" id="download-ics-btn" style="width:100%;">
            📲 Cài Báo thức vào Màn hình khóa iPhone / Lịch máy (.ics)
          </button>
          <div class="phone-alarm-steps">
            <span><strong>1.</strong> Bấm nút cam trên → chọn <strong>Tải về</strong></span>
            <span><strong>2.</strong> Chạm file <code>USpeak-Daily-Bao-Thuc-iPhone.ics</code> → bấm <strong>Thêm tất cả</strong> vào Lịch</span>
            <span><strong>3.</strong> Đúng <strong>${esc(rem.morningTime)}</strong> &amp; <strong>${esc(rem.eveningTime)}</strong> mỗi ngày, iPhone tự hiện thông báo màn hình khóa + kêu chuông + có link bấm vào học ngay!</span>
          </div>

          <div class="gcal-btn-row" style="margin-top:4px;">
            <button type="button" class="btn btn-secondary btn-sm" id="gcal-morning-btn">📆 Google Calendar · Sáng (${esc(rem.morningTime)})</button>
            <button type="button" class="btn btn-secondary btn-sm" id="gcal-evening-btn">📆 Google Calendar · Tối (${esc(rem.eveningTime)})</button>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
            <button type="button" class="btn btn-secondary btn-sm" id="enable-browser-notif-btn" style="flex:1;">
              ${
                perm === 'granted'
                  ? '🔔 Gửi thử thông báo ra màn hình máy'
                  : devCtx.isIOS && !devCtx.isStandalone
                    ? '📱 Cách bật thông báo App trên iPhone'
                    : '🔔 Bật &amp; thử thông báo trên máy'
              }
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="test-alarm-ring-btn" style="flex:1;">
              🔊 Reo thử chuông trong app
            </button>
          </div>

          <details class="ios-pwa-guide" ${devCtx.isIOS && !devCtx.isStandalone ? 'open' : ''}>
            <summary>📱 Cách cài USpeak thành App trên Màn hình chính iPhone (nhận thông báo iOS)</summary>
            <ol>
              <li>Trên thanh dưới của <strong>Safari</strong>, bấm nút <strong>Chia sẻ (⬆️)</strong>.</li>
              <li>Cuộn xuống chọn <strong>Thêm vào Màn hình chính (Add to Home Screen)</strong> → bấm <strong>Thêm</strong>.</li>
              <li>Mở icon <strong>USpeak Daily</strong> từ Màn hình chính iPhone → vào mục <strong>Nhắc lịch</strong> bấm <strong>Bật &amp; thử thông báo trên máy</strong>.</li>
            </ol>
            <p style="margin:6px 0 0; font-size:12px; color:var(--ink-muted);">
              💡 Lưu ý của Apple: Ngay cả khi cài ra Màn hình chính, iPhone vẫn có thể tạm dừng web khi anh khóa máy lâu — vì vậy <strong>cài thêm vào Lịch iPhone (nút cam ở trên)</strong> là cách chắc chắn 100% không bao giờ lỡ báo thức!
            </p>
          </details>
        </div>

        <hr style="border:none; border-top:1px solid var(--border-hairline); margin:20px 0 18px;" />

        <h2 style="font-size:18px; color:var(--navy-900); margin-bottom:10px;">📧 Báo thức gửi thẳng về Email của anh</h2>
        <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:12px; line-height:1.5;">
          Nhập Email để nhận thư báo thức kèm <strong>5 từ vựng hôm nay + link vào học ngay</strong>. Có sẵn cách tự động gửi hằng ngày kể cả khi anh tắt máy/đóng trình duyệt!
        </p>

        <div class="form-group">
          <label for="rem-email-input">Địa chỉ Email nhận báo thức của anh</label>
          <input
            type="email"
            id="rem-email-input"
            class="text-input"
            placeholder="vd: ten.cua.anh@gmail.com"
            value="${esc(rem.email || '')}"
          />
        </div>

        <label style="display:flex; align-items:center; gap:9px; font-size:13px; color:var(--ink-primary); margin-bottom:12px; cursor:pointer;">
          <input type="checkbox" id="rem-email-enabled" ${rem.emailEnabled !== false ? 'checked' : ''} />
          <span>Tự động gửi Email báo thức mỗi khi chuông trên app reo</span>
        </label>

        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-coral" id="send-test-email-btn" style="flex:1;" ${ui.emailSending ? 'disabled' : ''}>
            ${ui.emailSending ? '⏳ Đang gửi Email...' : '📨 Gửi Email nhắc học thử ngay'}
          </button>
        </div>

        ${
          ui.emailStatus
            ? `<div class="email-status-box ${esc(ui.emailStatus.type)}" id="email-send-status">${esc(ui.emailStatus.text)}</div>`
            : lastSentStr
              ? `<div class="email-status-box ok" id="email-send-status">✓ Lần gửi Email gần nhất: <strong>${esc(lastSentStr)}</strong> tới <strong>${esc(rem.email)}</strong></div>`
              : `<div class="email-status-box" id="email-send-status">💡 Lần đầu bấm <strong>Gửi Email nhắc học thử ngay</strong>, hộp thư sẽ nhận 1 email xác nhận 1-bấm từ FormSubmit để chống spam — bấm 1 lần là từ sau thư báo thức vào thẳng Inbox!</div>`
        }

        <details class="card-subtle" style="margin-top:12px;">
          <summary style="font-size:13px; font-weight:700; color:var(--navy-900); cursor:pointer;">⚡ Tự gửi Email HTML từ chính Gmail của anh (Google Apps Script — 60 giây, miễn phí)</summary>
          <div style="margin-top:10px; font-size:12.5px; color:var(--ink-secondary); line-height:1.55;">
            Cách này chạy trực tiếp trong tài khoản Gmail của anh, <strong>không cần mật khẩu ứng dụng</strong>, tự động gửi thư báo thức HTML đẹp lúc <strong>${esc(rem.morningTime)}</strong> & <strong>${esc(rem.eveningTime)}</strong> mỗi ngày kể cả khi tắt điện thoại:<br />
            1. Lưu email anh ở ô trên → bấm <strong>Copy mã bên dưới</strong>.<br />
            2. Mở <a href="https://script.google.com" target="_blank" rel="noopener" style="color:var(--coral-600); font-weight:700;">script.google.com</a> → <em>Dự án mới</em> → dán đè code → bấm <strong>Chạy (Run)</strong> hàm <code>setupUSpeakDailyAlarm</code> 1 lần duy nhất!
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="copy-gas-btn">📋 Copy mã Google Apps Script</button>
              <a href="https://script.google.com/home/projects/create" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">↗ Mở Google Apps Script</a>
            </div>
            <pre class="gas-code-pre" id="gas-script-code">${esc(gasCode)}</pre>

            <div class="form-group" style="margin-top:12px; margin-bottom:0;">
              <label for="rem-webhook-url">Tùy chọn: Dán URL Web App của Apps Script (để nút Gửi thử gửi trực tiếp từ Gmail anh)</label>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <input type="url" id="rem-webhook-url" class="text-input" style="flex:1;" placeholder="https://script.google.com/macros/s/.../exec" value="${esc(rem.emailWebhookUrl || '')}" />
                <button type="button" class="btn btn-secondary btn-sm" id="save-webhook-btn">Lưu URL</button>
              </div>
            </div>
          </div>
        </details>

        <details class="card-subtle" style="margin-top:10px;">
          <summary style="font-size:13px; font-weight:700; color:var(--navy-900); cursor:pointer;">🤖 Tự gửi Email HTML bằng GitHub Actions (đã cài sẵn trong Repo)</summary>
          <div style="margin-top:10px; font-size:12.5px; color:var(--ink-secondary); line-height:1.55;">
            Em đã cài sẵn workflow <code>.github/workflows/daily-email-reminder.yml</code> tự động lấy <strong>5 từ vựng thật của ngày hôm nay</strong> trong lộ trình 90 ngày để gửi về mail lúc <strong>07:30 sáng</strong> & <strong>21:00 tối (giờ VN)</strong>.<br />
            Anh chỉ cần thêm 3 Secrets (<code>REMINDER_TO_EMAIL</code>, <code>SMTP_USER</code>, <code>SMTP_PASS</code> là Gmail App Password) tại:
            <div style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;">
              <a href="https://github.com/NguyenTaiDuc97/luyen-giong-tieng-anh/settings/secrets/actions" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">🔑 Mở GitHub Secrets</a>
              <a href="https://github.com/NguyenTaiDuc97/luyen-giong-tieng-anh/actions/workflows/daily-email-reminder.yml" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">▶ Chạy thử gửi Mail ngay</a>
            </div>
          </div>
        </details>
      </section>

      <section class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
          <h2 style="font-size:19px; color:var(--navy-900);">🎙 Giọng đọc chuẩn Mỹ (en-US)</h2>
          ${(() => {
            const q = speechEngine.getActiveVoiceQuality();
            return `<span class="chip ${q.tier === 'neural' ? 'chip-good' : q.tier === 'hd' ? 'chip-navy' : 'chip-fair'}">${esc(q.label)}</span>`;
          })()}
        </div>

        <div class="form-group">
          <label for="us-voice-select">Chọn giọng Coach người Mỹ (ưu tiên giọng AI Tự nhiên / HD lên đầu)</label>
          <select id="us-voice-select" class="select-input">
            ${
              voices.length
                ? voices
                    .map((v) => {
                      const q = classifyVoiceQuality(v);
                      const tag = q.tier === 'neural' ? '★ AI Tự nhiên · ' : q.tier === 'hd' ? '★ HD · ' : '';
                      return `
                  <option value="${esc(v.name)}" ${activeVoice && activeVoice.name === v.name ? 'selected' : ''}>
                    ${tag}${esc(v.name)} (${esc(v.lang)})
                  </option>
                `;
                    })
                    .join('')
                : '<option value="">Mặc định hệ thống (en-US)</option>'
            }
          </select>
        </div>

        <div class="form-group">
          <label for="voice-rate-slider">Tốc độ nói trôi chảy của Coach Emma</label>
          <div class="range-row">
            <input type="range" id="voice-rate-slider" min="0.76" max="1.12" step="0.02" value="${st.profile.speechRate ?? 0.91}" />
            <span class="range-val" id="voice-rate-val">${Number(st.profile.speechRate ?? 0.91).toFixed(2)}x</span>
          </div>
        </div>

        <div class="form-group">
          <label for="voice-pitch-slider">Độ trầm ấm của tông giọng (thấp = trầm êm hơn)</label>
          <div class="range-row">
            <input type="range" id="voice-pitch-slider" min="0.78" max="1.04" step="0.02" value="${st.profile.speechPitch ?? 0.91}" />
            <span class="range-val" id="voice-pitch-val">${Number(st.profile.speechPitch ?? 0.91).toFixed(2)}</span>
          </div>
        </div>

        <label style="display:flex; align-items:center; gap:9px; font-size:13px; color:var(--ink-primary); margin-bottom:14px; cursor:pointer;">
          <input type="checkbox" id="native-word-audio-toggle" ${st.profile.useNativeWordAudio !== false ? 'checked' : ''} />
          <span>Ưu tiên âm thanh thu âm người Mỹ bản xứ thật cho từng từ vựng</span>
        </label>

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
          <button type="button" class="btn btn-primary btn-sm" data-open-voice-studio="1">🎙 Mở Studio Giọng Trầm Ấm</button>
          <button type="button" class="btn btn-secondary btn-sm" id="audition-voice-btn">🔊 Nghe thử</button>
          <button type="button" class="btn btn-secondary btn-sm" id="audition-slow-btn">🐢 Nghe chậm</button>
        </div>

        <div class="voice-quality-tip">
          <strong>💡 Bí quyết giọng Mỹ trầm ấm như người thật 100% (miễn phí):</strong><br />
          • <strong>Trên iPhone/Mac:</strong> Vào <em>Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Anh (Mỹ)</em> và tải giọng <strong>Ava (Nâng cao)</strong> hoặc <strong>Evan (Nâng cao)</strong>.<br />
          • <strong>Trên máy tính/Android:</strong> Mở bằng <strong>Microsoft Edge</strong> để có sẵn giọng Neural <em>Andrew / Ava Online (Natural)</em> cực trầm ấm.
        </div>

        <details class="card-subtle" style="margin-bottom:16px;">
          <summary style="font-size:13px; font-weight:700; color:var(--navy-900); cursor:pointer;">✨ Tùy chọn nâng cao: Giọng AI Phòng thu (Gemini 2.5 / OpenAI HD)</summary>
          <div style="margin-top:12px;">
            <div class="form-group">
              <label for="ai-tts-provider">Chế độ giọng đọc</label>
              <select id="ai-tts-provider" class="select-input">
                <option value="browser" ${st.profile.aiTtsProvider === 'browser' || !st.profile.aiTtsProvider ? 'selected' : ''}>Giọng Mỹ miễn phí của thiết bị (chế độ trầm ấm)</option>
                <option value="gemini" ${st.profile.aiTtsProvider === 'gemini' ? 'selected' : ''}>Gemini 2.5 Studio Audio (Siêu trầm ấm — dùng key Gemini)</option>
                <option value="openai" ${st.profile.aiTtsProvider === 'openai' ? 'selected' : ''}>OpenAI Studio HD (tts-1-hd — Như người thật)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="ai-tts-voice">Nhân vật giọng Mỹ (OpenAI HD)</label>
              <select id="ai-tts-voice" class="select-input">
                <option value="sage" ${st.profile.aiTtsVoice === 'sage' ? 'selected' : ''}>Sage — Trầm ấm, tự nhiên nhất (Khuyên dùng)</option>
                <option value="onyx" ${st.profile.aiTtsVoice === 'onyx' ? 'selected' : ''}>Onyx — Nam Mỹ trầm sâu, uy lực Giám đốc</option>
                <option value="echo" ${st.profile.aiTtsVoice === 'echo' ? 'selected' : ''}>Echo — Nam Mỹ êm dịu</option>
                <option value="nova" ${st.profile.aiTtsVoice === 'nova' ? 'selected' : ''}>Nova — Nữ Mỹ ấm áp, năng động</option>
                <option value="shimmer" ${st.profile.aiTtsVoice === 'shimmer' ? 'selected' : ''}>Shimmer — Nữ Mỹ dịu dàng, rõ âm</option>
              </select>
            </div>
            <div class="form-group">
              <label for="ai-tts-key">OpenAI API Key (chỉ lưu cục bộ trên trình duyệt của anh)</label>
              <input type="password" id="ai-tts-key" class="text-input" placeholder="sk-..." value="${esc(st.profile.aiTtsApiKey || '')}" />
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="save-ai-tts-btn">Lưu cài đặt giọng AI</button>
          </div>
        </details>

        <details class="card-subtle" style="margin-bottom:16px;">
          <summary style="font-size:13px; font-weight:700; color:var(--navy-900); cursor:pointer;">🧠 Tùy chọn nâng cao: Nối AI Gemini thật cho Cô Emma (Miễn phí)</summary>
          <div style="margin-top:12px;">
            <p style="font-size:12.5px; color:var(--ink-secondary); margin-bottom:10px;">
              Nhập Gemini API Key miễn phí từ <strong>Google AI Studio</strong> để Cô Emma hiểu & sửa trực tiếp <em>mọi chủ đề ngoài đời thực</em> không giới hạn trên Bảng trắng! (Key chỉ lưu trên trình duyệt của anh).
            </p>
            <div class="form-group">
              <label for="gemini-api-key-input">Gemini API Key (Tùy chọn)</label>
              <input type="password" id="gemini-api-key-input" class="text-input" placeholder="AIza..." value="${esc(st.profile.geminiApiKey || '')}" />
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="save-gemini-key-btn">Lưu kết nối Gia sư AI</button>
          </div>
        </details>

        <div class="form-group">
          <label for="profile-name-input">Tên gọi của anh trong app</label>
          <input type="text" id="profile-name-input" class="text-input" value="${esc(st.profile.name)}" />
        </div>

        <div class="form-group">
          <label for="daily-goal-select">Mục tiêu luyện tập mỗi ngày</label>
          <select id="daily-goal-select" class="select-input">
            ${[5, 10, 15, 20, 30]
              .map(
                (m) => `<option value="${m}" ${st.profile.dailyGoalMin === m ? 'selected' : ''}>${m} phút / ngày</option>`
              )
              .join('')}
          </select>
        </div>

        <button type="button" class="btn btn-secondary" id="save-profile-btn" style="width:100%; margin-bottom:16px;">Lưu hồ sơ cá nhân</button>

        <div class="card-subtle" style="display:flex; flex-direction:column; gap:8px;">
          <strong style="font-size:13.5px;">Sao lưu & Chuyển tiến độ sang máy khác</strong>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="export-progress-btn">⬇ Tải file sao lưu (.json)</button>
            <label class="btn btn-secondary btn-sm" style="margin:0;">
              ⬆ Khôi phục (.json)
              <input type="file" id="import-progress-input" accept=".json" class="hidden" />
            </label>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ==================== LESSON RUNNER MODAL ====================
function openLessonModal(dayNum) {
  ui.lessonDayNum = dayNum;
  ui.lessonStep = 'vocab';
  ui.lessonItemIdx = 0;
  ui.lessonScore = null;
  ui.lessonRecordingUrl = null;
  ui.lessonListening = false;
  ui.lessonInterim = '';

  const modal = document.getElementById('lesson-modal');
  modal.classList.remove('hidden');
  renderLessonModal();
}

function closeLessonModal() {
  speechEngine.stopSpeaking();
  speechEngine.stopListening();
  ui.lessonListening = false;
  ui.lessonDayNum = null;
  document.getElementById('lesson-modal').classList.add('hidden');
  renderMain();
}

function renderLessonModal() {
  if (!ui.lessonDayNum) return;
  const lesson = ALL_DAYS.find((d) => d.day === ui.lessonDayNum);
  if (!lesson) return;
  const st = storage.getState();
  const prog = st.roadmap.dayStepProgress[String(lesson.day)] || {};

  document.getElementById('lesson-modal-eyebrow').textContent = `Ngày ${lesson.day} · ${lesson.focusSound}`;
  document.getElementById('lesson-modal-title').textContent = lesson.title;

  const stepper = document.getElementById('lesson-stepper');
  stepper.innerHTML = [
    { key: 'vocab', label: '1. Từ vựng' },
    { key: 'sentences', label: '2. Luyện câu Mỹ' },
    { key: 'roleplay', label: '3. Phản xạ ngắn' },
  ]
    .map(
      (s) => `
    <button type="button" class="stepper-tab ${ui.lessonStep === s.key ? 'active' : ''} ${prog[s.key] ? 'done' : ''}" data-lesson-step="${s.key}">
      ${prog[s.key] ? '✓ ' : ''}${s.label}
    </button>
  `
    )
    .join('');

  const body = document.getElementById('lesson-modal-body');

  if (ui.lessonStep === 'vocab') {
    const item = lesson.vocab[ui.lessonItemIdx % lesson.vocab.length];
    const isLast = ui.lessonItemIdx >= lesson.vocab.length - 1;
    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="chip chip-navy">Từ ${ui.lessonItemIdx + 1} / ${lesson.vocab.length}</span>
        <span style="font-size:13px; color:var(--ink-muted);">Nghe chuẩn Mỹ rồi đọc lại to rõ</span>
      </div>
      <div class="target-sentence-box">
        <div class="clickable-sentence">${renderClickableWords(item.word, ui.lessonScore)}</div>
        <div class="ipa-line">${esc(item.ipa)} · ${esc(item.pos)}</div>
        <div style="font-size:17px; font-weight:700; color:var(--navy-900);">${esc(item.vi)}</div>
        <div class="vi-translation">"${esc(item.example)}"</div>
        <div class="audio-controls-row" style="margin-top:6px;">
          <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(item.word)}">🔊 Nghe từ</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(item.word)}">🐢 Chậm</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-normal="${esc(item.example)}">💬 Nghe câu ví dụ</button>
        </div>
      </div>
      <div class="coach-tip-box"><strong>Mẹo khẩu hình:</strong> ${esc(item.tip)}</div>
      <div class="mic-stage">
        <button type="button" class="mic-btn-main ${ui.lessonListening ? 'listening' : ''}" id="lesson-mic-btn" data-lesson-target="${esc(item.word)}">
          ${ui.lessonListening ? STOP_SVG : MIC_SVG}
        </button>
        <canvas id="lesson-waveform" class="waveform-canvas ${ui.lessonListening ? '' : 'hidden'}"></canvas>
        <p class="mic-hint">${ui.lessonListening ? `Đang nghe... ${esc(ui.lessonInterim)}` : `Nhấn Micro để đọc thử từ "${esc(item.word)}"`}</p>
      </div>
      ${renderScorePanel(ui.lessonScore, ui.lessonRecordingUrl, item.word)}
      <div style="display:flex; justify-content:space-between; gap:10px; margin-top:6px;">
        <button type="button" class="btn btn-secondary" id="lesson-prev-btn" ${ui.lessonItemIdx === 0 ? 'disabled' : ''}>← Trước</button>
        <button type="button" class="btn btn-primary" id="lesson-next-btn">${isLast ? 'Hoàn thành Từ vựng → Sang Luyện câu' : 'Từ tiếp theo →'}</button>
      </div>
    `;
  } else if (ui.lessonStep === 'sentences') {
    const item = lesson.sentences[ui.lessonItemIdx % lesson.sentences.length];
    const isLast = ui.lessonItemIdx >= lesson.sentences.length - 1;
    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="chip chip-navy">Câu ${ui.lessonItemIdx + 1} / ${lesson.sentences.length}</span>
        <span style="font-size:13px; color:var(--ink-muted);">Shadowing ngữ điệu & nối âm Mỹ</span>
      </div>
      <div class="coach-tip-box"><strong>Trọng tâm hôm nay:</strong> ${esc(lesson.tip)}</div>
      <div class="target-sentence-box">
        <div class="clickable-sentence">${renderClickableWords(item.text, ui.lessonScore)}</div>
        <div class="ipa-line">${esc(item.ipa)}</div>
        <div class="vi-translation">${esc(item.vi)}</div>
        <div class="audio-controls-row" style="margin-top:6px;">
          <button type="button" class="btn btn-primary btn-sm" data-speak-normal="${esc(item.text)}">🔊 Nghe câu chuẩn Mỹ</button>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-slow="${esc(item.text)}">🐢 Nghe chậm (0.7x)</button>
        </div>
      </div>
      <div class="mic-stage">
        <button type="button" class="mic-btn-main ${ui.lessonListening ? 'listening' : ''}" id="lesson-mic-btn" data-lesson-target="${esc(item.text)}">
          ${ui.lessonListening ? STOP_SVG : MIC_SVG}
        </button>
        <canvas id="lesson-waveform" class="waveform-canvas ${ui.lessonListening ? '' : 'hidden'}"></canvas>
        <p class="mic-hint">${ui.lessonListening ? `Đang nghe... ${esc(ui.lessonInterim)}` : 'Nhấn Micro và đọc cả câu theo đúng nhịp giọng Mỹ'}</p>
      </div>
      ${renderScorePanel(ui.lessonScore, ui.lessonRecordingUrl, item.text)}
      <div style="display:flex; justify-content:space-between; gap:10px; margin-top:6px;">
        <button type="button" class="btn btn-secondary" id="lesson-prev-btn" ${ui.lessonItemIdx === 0 ? 'disabled' : ''}>← Trước</button>
        <button type="button" class="btn btn-primary" id="lesson-next-btn">${isLast ? 'Hoàn thành Shadowing → Sang Phản xạ' : 'Câu tiếp theo →'}</button>
      </div>
    `;
  } else {
    const item = lesson.roleplay[ui.lessonItemIdx % lesson.roleplay.length];
    const isLast = ui.lessonItemIdx >= lesson.roleplay.length - 1;
    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="chip chip-coral">Lượt phản xạ ${ui.lessonItemIdx + 1} / ${lesson.roleplay.length}</span>
        <span style="font-size:13px; color:var(--ink-muted);">Nghe Coach Emma hỏi và nói câu đáp lại</span>
      </div>
      <div class="card-subtle" style="display:flex; gap:12px; align-items:flex-start;">
        <img src="./assets/coach-emma.jpg" alt="Coach Emma" class="coach-avatar-sm" />
        <div style="flex:1;">
          <strong style="font-size:13px; color:var(--navy-900);">Coach Emma hỏi:</strong>
          <p style="font-size:16px; font-weight:600; margin:4px 0;">"${esc(item.coach)}"</p>
          <p style="font-size:13px; color:var(--ink-secondary);">${esc(item.vi)}</p>
          <button type="button" class="btn btn-secondary btn-sm" style="margin-top:8px;" data-speak-normal="${esc(item.coach)}">🔊 Nghe câu hỏi của Emma</button>
        </div>
      </div>
      <div class="target-sentence-box">
        <span class="eyebrow" style="margin:0;">Câu đáp gợi ý chuẩn Mỹ</span>
        <div class="clickable-sentence">${renderClickableWords(item.suggestion, ui.lessonScore)}</div>
        <button type="button" class="btn btn-ghost btn-sm" data-speak-normal="${esc(item.suggestion)}">🔊 Nghe mẫu câu đáp</button>
      </div>
      <div class="mic-stage">
        <button type="button" class="mic-btn-main ${ui.lessonListening ? 'listening' : ''}" id="lesson-mic-btn" data-lesson-target="${esc(item.suggestion)}">
          ${ui.lessonListening ? STOP_SVG : MIC_SVG}
        </button>
        <canvas id="lesson-waveform" class="waveform-canvas ${ui.lessonListening ? '' : 'hidden'}"></canvas>
        <p class="mic-hint">${ui.lessonListening ? `Đang nghe... ${esc(ui.lessonInterim)}` : 'Nhấn Micro và trả lời Coach Emma bằng tiếng Anh'}</p>
      </div>
      ${renderScorePanel(ui.lessonScore, ui.lessonRecordingUrl, item.suggestion)}
      <div style="display:flex; justify-content:space-between; gap:10px; margin-top:6px;">
        <button type="button" class="btn btn-secondary" id="lesson-prev-btn" ${ui.lessonItemIdx === 0 ? 'disabled' : ''}>← Trước</button>
        <button type="button" class="btn btn-coral" id="lesson-next-btn">${isLast ? `✓ Hoàn thành Ngày ${lesson.day} (+${lesson.xp} XP)` : 'Lượt tiếp theo →'}</button>
      </div>
    `;
  }
}

// ==================== CONVERSATION CONTROLLER ====================
async function startChatMic() {
  if (ui.chatListening || !ui.activeScenarioId || ui.chatFinished) return;
  if (!speechEngine.supportsRecognition()) return;

  ui.chatListening = true;
  ui.chatInterim = '';
  renderMain();

  await speechEngine.startListening({
    onInterim: (rawText) => {
      const text = typeof rawText === 'string' ? rawText : String(rawText?.transcript || '');
      ui.chatInterim = text;
      const liveEl = document.getElementById('chat-live-transcript-text');
      if (liveEl) liveEl.textContent = text || 'Đang lắng nghe giọng anh...';
      const inp = document.getElementById('chat-text-input');
      if (inp) inp.value = text;
    },
    onResult: ({ transcript }) => {
      if (transcript) handleUserChatSubmit(transcript);
    },
    onError: (msg) => showToast('Lưu ý Micro', msg),
    onEnd: () => {
      ui.chatListening = false;
      renderMain();
    },
  });
}

function speakCoachTurnAndAutoListen(coachText, scenarioId) {
  const profile = storage.getState().profile;
  if (!profile.autoSpeakCoach) return;
  const shouldAutoMic =
    profile.handsFreeCall === true &&
    !speechEngine._isIOSDevice() &&
    speechEngine.supportsRecognition();

  if (ui.tab !== 'conversation' || ui.activeScenarioId !== scenarioId || ui.chatFinished) return;
  speechEngine.speak(coachText, {
    onEnd: () => {
      if (
        shouldAutoMic &&
        storage.getState().profile.handsFreeCall === true &&
        ui.tab === 'conversation' &&
        ui.activeScenarioId === scenarioId &&
        !ui.chatFinished &&
        !ui.chatListening
      ) {
        setTimeout(() => {
          if (ui.tab === 'conversation' && ui.activeScenarioId === scenarioId && !ui.chatListening) {
            startChatMic();
          }
        }, 220);
      }
    },
  });
}

function startScenario(scenarioId, { excludeOpenerIds = [] } = {}) {
  const sc = CONVERSATION_SCENARIOS.find((s) => s.id === scenarioId);
  if (!sc) return;

  speechEngine.stopSpeaking();
  speechEngine.stopListening();
  ui.activeScenarioId = sc.id;
  ui.chatTurnIndex = 0;
  ui.chatFinished = false;
  ui.chatInterim = '';
  ui.chatListening = false;
  ui.chatHintOpen = false;
  ui.chatHintTab = 0;
  ui.chatKbdOpen = false;

  let firstTurn = sc.turns?.[0] || sc.opening;
  if (sc.mode === 'freetalk') {
    const picked = pickDailyFreshOpener('en', { excludeIds: excludeOpenerIds });
    firstTurn = picked.opener;
    ui.chatActiveOpenerId = picked.opener.id;
    ui.chatActiveTopicTag = picked.opener.topicTag || 'Chủ đề hôm nay';
    if (picked.cycled) {
      showToast('🏆 Hoàn thành trọn bộ 24 chủ đề!', 'Hệ thống mở vòng nâng cao mới để anh luyện phản xạ sâu hơn.');
    }
  } else {
    ui.chatActiveOpenerId = null;
    ui.chatActiveTopicTag = sc.badge || '';
  }

  ui.chatMessages = [
    {
      role: 'coach',
      text: firstTurn.coach,
      vi: firstTurn.vi,
      hints: firstTurn.hints || [],
    },
  ];
  renderMain();
  window.scrollTo(0, 0);
  scrollChatBottom();
  speakCoachTurnAndAutoListen(firstTurn.coach, sc.id);
}

async function handleUserChatSubmit(rawText) {
  const text = String(rawText || '').trim();
  if (!text || ui.chatFinished) return;

  ui.chatHintOpen = false;
  ui.chatHintTab = 0;

  const sc = CONVERSATION_SCENARIOS.find((s) => s.id === ui.activeScenarioId);
  if (!sc) return;

  const lastCoach = [...ui.chatMessages].reverse().find((m) => m.role === 'coach');
  const evalScore = scoreOpenSpeech(text, lastCoach?.hints || []);
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const isPassed = wordCount >= 3 && evalScore.overall >= 65;

  if (isPassed && lastCoach?.text) {
    markChatPromptPassed('en', {
      openerId: sc.mode === 'freetalk' && ui.chatTurnIndex === 0 ? ui.chatActiveOpenerId : null,
      coachText: lastCoach.text,
    });
  }

  storage.recordActivity({
    xp: 15,
    minutes: 1,
    spokenTurns: 1,
    score: evalScore.overall,
    label: `Chat ${sc.id}`,
  });
  storage.completeDailyMission('roleplay', 8, 45);
  markScenarioPassed('en', sc.id);

  if (sc.mode === 'freetalk') {
    const geminiKey = (storage.getState().profile.geminiApiKey || '').trim();
    const userMsg = {
      role: 'user',
      text,
      score: evalScore,
      passedAutoNext: isPassed,
      upgrade: null,
    };
    ui.chatMessages.push(userMsg);
    ui.chatTurnIndex += 1;
    ui.chatInterim = '';

    if (geminiKey) {
      ui.chatThinking = true;
      renderMain();
      scrollChatBottom();
      const aiRes = await askLiveAITeacher({
        geminiApiKey: geminiKey,
        classTitle: sc.title,
        roleContext: 'Natural daily 1-on-1 spoken English chat with a Vietnamese EV Director.',
        history: ui.chatMessages.slice(-8).map((m) => ({ role: m.role, text: m.text })),
        userText: text,
        fallbackTurnIndex: ui.chatTurnIndex,
      });
      ui.chatThinking = false;
      if (aiRes?.teacherReplyEn) {
        if (aiRes.correction?.nativeUpgrade && aiRes.correction.nativeUpgrade !== text) {
          userMsg.upgrade = {
            original: text,
            better: aiRes.correction.nativeUpgrade,
            why: aiRes.correction.whyVi || 'Cách người Mỹ diễn đạt tự nhiên hơn.',
          };
        }
        ui.chatMessages.push({
          role: 'coach',
          text: aiRes.teacherReplyEn,
          vi: aiRes.teacherReplyVi || '',
          hints: aiRes.hints || [],
        });
        renderMain();
        scrollChatBottom();
        speakCoachTurnAndAutoListen(aiRes.teacherReplyEn, sc.id);
        return;
      }
    }

    const reply = generateFreeTalkReply(
      text,
      ui.chatTurnIndex,
      ui.chatMessages,
      getPassedChatPromptTexts('en')
    );
    userMsg.upgrade = reply.upgrade || null;
    ui.chatMessages.push({
      role: 'coach',
      text: reply.coach,
      vi: reply.vi,
      hints: reply.hints,
    });
    renderMain();
    scrollChatBottom();
    speakCoachTurnAndAutoListen(reply.coach, sc.id);
    return;
  }

  // Structured roleplay progression
  const currentTurn = sc.turns[ui.chatTurnIndex];
  ui.chatMessages.push({
    role: 'user',
    text,
    score: evalScore,
    passedAutoNext: isPassed,
    tip: currentTurn?.upgradeTip || null,
  });

  ui.chatTurnIndex += 1;
  ui.chatInterim = '';

  if (ui.chatTurnIndex < sc.turns.length) {
    const nextTurn = sc.turns[ui.chatTurnIndex];
    ui.chatMessages.push({
      role: 'coach',
      text: nextTurn.coach,
      vi: nextTurn.vi,
      hints: nextTurn.hints,
    });
    renderMain();
    scrollChatBottom();
    speakCoachTurnAndAutoListen(nextTurn.coach, sc.id);
  } else {
    ui.chatFinished = true;
    storage.recordActivity({ xp: 40, minutes: 2, label: `Done ${sc.id}` });
    renderMain();
    scrollChatBottom();
    showToast('Hoàn thành hội thoại!', '+40 XP · Bấm "Tình huống mới →" để chuyển sang bài chưa học.');
  }
}

function evaluateReflexResponse(spokenText, recordingUrl = null) {
  const text = String(spokenText || '').trim();
  if (!text) return;
  const list = getActiveReflexList();
  const prompt = list[ui.reflexIdx % list.length];
  if (!prompt) return;

  const evalScore = scoreOpenSpeech(text, [prompt.modelBasic, prompt.modelNative]);
  ui.reflexResult = evalScore;
  ui.reflexRecordingUrl = recordingUrl;
  ui.reflexInterim = '';
  storage.recordActivity({
    xp: 18,
    minutes: 1,
    spokenTurns: 1,
    score: evalScore.overall,
    label: `Reflex ${prompt.id}`,
  });
  renderMain();
}

function evaluateGameAttempt(spokenText, alternatives = [], recordingUrl = null) {
  const text = String(spokenText || '').trim();
  if (!text) return;

  const stageObj = GAME_STAGES.find((s) => s.stage === ui.gameStageNum) || GAME_STAGES[0];
  const scoreObj = scorePronunciation(stageObj.targetText, text, alternatives);
  storage.recordWeakWords(scoreObj);
  const passed = scoreObj.overall >= stageObj.passScore;

  ui.gameInterim = '';

  if (passed) {
    ui.gameCombo += 1;
    const { stars } = storage.recordGameStagePass({
      stage: stageObj.stage,
      score: scoreObj.overall,
      passScore: stageObj.passScore,
      xp: stageObj.xp,
      combo: ui.gameCombo,
      totalStages: GAME_STAGES.length,
    });
    ui.gameLastResult = { passed: true, scoreObj, stars, recordingUrl };
    playPassFanfare();
    showToast(
      `🎉 Qua Cửa ${stageObj.stage} thành công! (${scoreObj.overall}%)`,
      `${'⭐'.repeat(stars)} · +${stageObj.xp} XP · Combo x${ui.gameCombo}`
    );
  } else {
    ui.gameHearts = Math.max(0, ui.gameHearts - 1);
    ui.gameCombo = 0;
    storage.recordActivity({
      xp: 5,
      minutes: 0.5,
      spokenTurns: 1,
      score: scoreObj.overall,
      label: `Game Retry ${stageObj.stage}`,
    });
    ui.gameLastResult = { passed: false, scoreObj, stars: 0, recordingUrl };
    playFailTone();
  }

  renderMain();
}

// ==================== LIVE 1-ON-1 ONLINE CLASSROOM CONTROLLER ====================
function syncClassMicDom(listening, interim = '') {
  const btn = document.getElementById('class-mic-btn');
  if (btn) {
    btn.classList.toggle('listening', listening);
    btn.innerHTML = listening ? STOP_SVG : MIC_SVG;
    btn.setAttribute('aria-label', listening ? 'Dừng nói' : 'Chạm Micro nói ngay');
  }
  const stEl = document.getElementById('class-mic-status');
  if (stEl) {
    stEl.classList.toggle('listening', listening);
    stEl.textContent = listening
      ? interim
        ? 'Đang nghe... Chạm để gửi ngay'
        : '🎙 Đang nghe... Anh cứ nói luôn!'
      : 'Chạm Micro nói ngay';
  }
  const trEl = document.getElementById('elsa-live-tr-liveclass');
  if (trEl) {
    if (listening && interim) {
      trEl.textContent = `"${interim}"`;
      trEl.classList.remove('hidden');
    } else {
      trEl.textContent = '';
      trEl.classList.add('hidden');
    }
  }
}

function startClassMic() {
  if (ui.classListening || !ui.activeClassId || ui.classPhase === 'report' || ui.classThinking) return;
  if (!speechEngine.supportsRecognition()) {
    showToast('Lưu ý Micro', 'Trình duyệt này chưa hỗ trợ Micro trực tiếp — anh bấm biểu tượng bàn phím ⌨️ để gõ nhanh nhé!');
    return;
  }

  ui.classListening = true;
  ui.classStopping = false;
  ui.classInterim = '';
  const canvas = document.getElementById('class-waveform');

  // Khởi chạy SpeechRecognition ĐỒNG BỘ ngay trong cú chạm (0ms delay, giữ nguyên user gesture trên iOS!)
  const started = speechEngine.startListening({
    canvas,
    fastMode: true,
    onInterim: (txt) => {
      ui.classInterim = txt;
      syncClassMicDom(true, txt);
      const inp = document.getElementById('class-text-input');
      if (inp) inp.value = txt;
    },
    onResult: ({ transcript, alternatives, recordingUrl, durationMs }) => {
      ui.classListening = false;
      ui.classStopping = false;
      syncClassMicDom(false, '');
      if (transcript) {
        handleLiveClassSpeech(transcript, { alternatives, recordingUrl, durationMs });
      }
    },
    onError: (msg) => {
      ui.classListening = false;
      ui.classStopping = false;
      syncClassMicDom(false, '');
      showToast('Lưu ý Micro', msg);
    },
    onEnd: () => {
      ui.classStopping = false;
      if (ui.classListening) {
        ui.classListening = false;
        syncClassMicDom(false, '');
      }
    },
  });

  if (started) {
    syncClassMicDom(true, '');
  } else {
    ui.classListening = false;
    ui.classStopping = false;
    syncClassMicDom(false, '');
  }
}

function speakTeacherAndAutoListen(textEn, classId, { allowAutoMic = true } = {}) {
  const profile = storage.getState().profile;
  if (!profile.autoSpeakCoach || !textEn) return;
  // Trên iOS Safari: KHÔNG tự gọi Mic từ setTimeout sau khi TTS đọc xong vì iOS sẽ bật popup hỏi quyền Micro!
  // Anh chỉ cần chạm trực tiếp nút Micro là thu ngay lập tức.
  const shouldAutoMic =
    allowAutoMic &&
    profile.handsFreeCall === true &&
    !speechEngine._isIOSDevice() &&
    speechEngine.supportsRecognition();

  setTimeout(() => {
    if (ui.tab !== 'conversation' || ui.activeClassId !== classId || ui.classPhase === 'report') return;
    speechEngine.speak(textEn, {
      onEnd: () => {
        if (
          shouldAutoMic &&
          storage.getState().profile.handsFreeCall === true &&
          ui.tab === 'conversation' &&
          ui.activeClassId === classId &&
          ui.classPhase !== 'report' &&
          !ui.classListening &&
          !ui.classThinking
        ) {
          setTimeout(() => {
            if (ui.activeClassId === classId && !ui.classListening && !ui.classThinking && ui.classPhase !== 'report') {
              startClassMic();
            }
          }, 360);
        }
      },
    });
  }, 180);
}

function startLiveClass(classId) {
  const cls = LIVE_CLASSES.find((c) => c.id === classId);
  if (!cls) return;

  speechEngine.stopSpeaking();
  speechEngine.stopListening();

  ui.tab = 'conversation';
  ui.convSubMode = 'classroom';
  ui.activeScenarioId = null;
  ui.activeClassId = cls.id;

  // Với "Gia sư AI Tự do" → vào thẳng hội thoại trực tiếp ngắn gọn 1 câu, không dài dòng!
  const openDirect = Boolean(cls.isOpenTutor);
  const openingEn = openDirect
    ? "Hey! How's your day going — what do you want to chat about today?"
    : cls.warmup.teacherEn;
  const openingVi = openDirect
    ? 'Chào anh! Hôm nay của anh sao rồi — anh muốn nói về chuyện gì nào?'
    : cls.warmup.teacherVi;

  ui.classPhase = openDirect ? 'roleplay' : 'warmup';
  ui.classLessonIdx = 0;
  ui.classRoleTurnIdx = 0;
  ui.classListening = false;
  ui.classThinking = false;
  ui.classInterim = '';
  ui.classTeacherSpeech = openingEn;
  ui.classTeacherVi = openingVi;
  ui.classLastScore = null;
  ui.classLastCorrection = null;
  ui.classLastFluency = null;
  ui.classLastRecordingUrl = null;
  ui.classDialogue = [{ role: 'coach', text: openingEn }];
  ui.classSessionScores = [];
  ui.classSessionWpms = [];
  ui.classSessionTurns = 0;

  renderMain();
  speakTeacherAndAutoListen(openingEn, cls.id);
}

function finishLiveClass() {
  const cls = LIVE_CLASSES.find((c) => c.id === ui.activeClassId);
  if (!cls) return;
  speechEngine.stopListening();
  ui.classListening = false;
  ui.classPhase = 'report';
  ui.classTeacherSpeech =
    "Awesome job in class today! You spoke clearly and stepped right out of your comfort zone. See you in our next session!";
  ui.classTeacherVi =
    'Hôm nay anh học tuyệt vời lắm! Anh đã nói rõ ràng và bước ra khỏi vùng an toàn. Hẹn gặp anh ở buổi học tiếp theo nhé!';
  storage.markClassCompleted(cls.id);
  playPassFanfare();
  renderMain();
  setTimeout(() => speechEngine.speak(ui.classTeacherSpeech), 250);
}

function advanceLiveClass() {
  const cls = LIVE_CLASSES.find((c) => c.id === ui.activeClassId);
  if (!cls) return;
  speechEngine.stopSpeaking();
  speechEngine.stopListening();
  ui.classListening = false;
  ui.classLastScore = null;
  ui.classLastCorrection = null;
  ui.classLastFluency = null;
  ui.classLastRecordingUrl = null;
  ui.classInterim = '';

  if (ui.classPhase === 'warmup') {
    ui.classPhase = 'teach';
    ui.classLessonIdx = 0;
    const lesson = cls.lessons[0];
    ui.classTeacherSpeech = lesson.teacherIntro;
    ui.classTeacherVi = `Cô viết Mẫu 1 lên bảng trắng: "${lesson.exampleVi}". Anh nghe Cô đọc mẫu rồi đọc lại to rõ nhé!`;
    renderMain();
    speakTeacherAndAutoListen(lesson.teacherIntro, cls.id);
    return;
  }

  if (ui.classPhase === 'teach') {
    if (ui.classLessonIdx + 1 < cls.lessons.length) {
      ui.classLessonIdx += 1;
      const lesson = cls.lessons[ui.classLessonIdx];
      ui.classTeacherSpeech = lesson.teacherIntro;
      ui.classTeacherVi = `Sang Mẫu ${ui.classLessonIdx + 1} trên bảng trắng: "${lesson.exampleVi}". Anh đọc nhại theo Cô nhé!`;
      renderMain();
      speakTeacherAndAutoListen(lesson.teacherIntro, cls.id);
    } else {
      ui.classPhase = 'roleplay';
      ui.classRoleTurnIdx = 0;
      if (cls.isOpenTutor) {
        ui.classTeacherSpeech =
          "Awesome! Now let's talk freely about whatever is on your mind today — your EV projects, a meeting coming up, or your week. Go ahead!";
        ui.classTeacherVi =
          'Tuyệt vời! Bây giờ mình trò chuyện tự do về bất kỳ chủ đề nào anh muốn nhé — dự án xe điện, cuộc họp sắp tới hay tuần này của anh. Anh cứ nói tự nhiên!';
      } else {
        const firstTurn = cls.roleplay.turns[0];
        ui.classTeacherSpeech = firstTurn.coach;
        ui.classTeacherVi = firstTurn.vi;
      }
      ui.classDialogue.push({ role: 'coach', text: ui.classTeacherSpeech });
      renderMain();
      speakTeacherAndAutoListen(ui.classTeacherSpeech, cls.id);
    }
    return;
  }

  finishLiveClass();
}

async function handleLiveClassSpeech(rawText, { alternatives = [], recordingUrl = null, durationMs = 0 } = {}) {
  const text = String(rawText || '').trim();
  const cls = LIVE_CLASSES.find((c) => c.id === ui.activeClassId);
  if (!text || !cls || ui.classPhase === 'report') return;

  const fluency = computeFluencyMetrics(text, durationMs);
  ui.classLastFluency = fluency;
  ui.classLastRecordingUrl = recordingUrl;
  ui.classInterim = '';
  ui.classSessionTurns += 1;
  if (fluency.wpm) ui.classSessionWpms.push(fluency.wpm);

  // Phase 1: Warm-up
  if (ui.classPhase === 'warmup') {
    const scoreObj = scoreOpenSpeech(text, cls.warmup.starters);
    const correction = analyzeTeacherCorrectionOffline(text, cls.warmup.starters[0]);
    ui.classLastScore = scoreObj;
    ui.classLastCorrection = correction;
    ui.classSessionScores.push(scoreObj.overall);
    storage.recordActivity({ xp: 15, minutes: 1, spokenTurns: 1, score: scoreObj.overall, label: `Class Warmup ${cls.id}` });
    ui.classTeacherSpeech =
      "Love it! Great warm-up! Take a quick look at my suggestion on the whiteboard, then hit the button when you're ready for our first golden pattern!";
    ui.classTeacherVi =
      'Tuyệt lắm! Khởi động rất tự nhiên! Anh xem nhanh gợi ý của Cô trên bảng trắng rồi bấm sang Phần 2 học 3 mẫu câu vàng nhé!';
    renderMain();
    speakTeacherAndAutoListen(ui.classTeacherSpeech, cls.id, { allowAutoMic: false });
    return;
  }

  // Phase 2: Whiteboard Formula Drill
  if (ui.classPhase === 'teach') {
    const lesson = cls.lessons[ui.classLessonIdx % cls.lessons.length];
    const scoreObj = scorePronunciation(lesson.exampleEn, text, alternatives);
    storage.recordWeakWords(scoreObj);
    ui.classLastScore = scoreObj;
    ui.classSessionScores.push(scoreObj.overall);
    storage.recordActivity({ xp: 20, minutes: 1, spokenTurns: 1, score: scoreObj.overall, label: `Class Drill ${cls.id}` });

    if (scoreObj.overall >= 75) {
      playPassFanfare();
      ui.classTeacherSpeech = `Nice job! That scored ${scoreObj.overall} percent — super clear! Ready for the next step on the whiteboard?`;
      ui.classTeacherVi = `Rất tốt! Đạt ${scoreObj.overall}% — phát âm rất rõ! Anh sẵn sàng sang bước tiếp theo trên bảng trắng chưa?`;
    } else {
      ui.classTeacherSpeech = `Good try! You got ${scoreObj.overall} percent. Check the highlighted words on the whiteboard and try saying it one more time clearly.`;
      ui.classTeacherVi = `Cố lên anh! Đạt ${scoreObj.overall}%. Anh xem mấy từ tô màu trên bảng trắng rồi đọc lại chậm rõ thêm 1 lần nữa nhé!`;
    }
    renderMain();
    speakTeacherAndAutoListen(ui.classTeacherSpeech, cls.id, { allowAutoMic: false });
    return;
  }

  // Phase 3: Guided Live Roleplay OR Open AI Tutor
  ui.classDialogue.push({ role: 'user', text });

  if (cls.isOpenTutor || (storage.getState().profile.geminiApiKey || '').trim()) {
    const currentTurn = !cls.isOpenTutor ? cls.roleplay.turns[ui.classRoleTurnIdx] : null;
    ui.classThinking = true;
    renderMain();

    const aiRes = await askLiveAITeacher({
      apiKey: storage.getState().profile.geminiApiKey,
      userText: text,
      history: ui.classDialogue,
      classTitle: cls.title,
      roleContext: cls.roleplay.roleDescription,
      fallbackTurnIndex: ui.classRoleTurnIdx,
      suggestedUpgrade: currentTurn?.targetUpgrade || '',
    });

    ui.classThinking = false;
    const scoreObj = scoreOpenSpeech(text, currentTurn ? [currentTurn.targetUpgrade] : []);
    ui.classLastScore = scoreObj;
    ui.classLastCorrection = aiRes.correction;
    ui.classSessionScores.push(scoreObj.overall);
    storage.recordActivity({ xp: 22, minutes: 1.5, spokenTurns: 1, score: scoreObj.overall, label: `Live Class ${cls.id}` });

    if (!cls.isOpenTutor) {
      ui.classRoleTurnIdx += 1;
      if (ui.classRoleTurnIdx >= cls.roleplay.turns.length) {
        finishLiveClass();
        return;
      }
      const nextScript = cls.roleplay.turns[ui.classRoleTurnIdx];
      ui.classTeacherSpeech = aiRes.source === 'gemini' ? aiRes.teacherReplyEn : nextScript.coach;
      ui.classTeacherVi = aiRes.source === 'gemini' ? aiRes.teacherReplyVi : nextScript.vi;
    } else {
      ui.classRoleTurnIdx += 1;
      ui.classTeacherSpeech = aiRes.teacherReplyEn;
      ui.classTeacherVi = aiRes.teacherReplyVi;
    }

    ui.classDialogue.push({ role: 'coach', text: ui.classTeacherSpeech });
    renderMain();
    speakTeacherAndAutoListen(ui.classTeacherSpeech, cls.id);
    return;
  }

  // Structured Offline Roleplay (no Gemini key)
  const curTurn = cls.roleplay.turns[ui.classRoleTurnIdx];
  const scoreObj = scoreOpenSpeech(text, curTurn ? [curTurn.targetUpgrade] : []);
  const correction = analyzeTeacherCorrectionOffline(text, curTurn?.targetUpgrade || '');
  ui.classLastScore = scoreObj;
  ui.classLastCorrection = correction;
  ui.classSessionScores.push(scoreObj.overall);
  storage.recordActivity({ xp: 20, minutes: 1.5, spokenTurns: 1, score: scoreObj.overall, label: `Live Class ${cls.id}` });

  ui.classRoleTurnIdx += 1;
  if (ui.classRoleTurnIdx < cls.roleplay.turns.length) {
    const nextTurn = cls.roleplay.turns[ui.classRoleTurnIdx];
    ui.classTeacherSpeech = nextTurn.coach;
    ui.classTeacherVi = nextTurn.vi;
    ui.classDialogue.push({ role: 'coach', text: nextTurn.coach });
    renderMain();
    speakTeacherAndAutoListen(nextTurn.coach, cls.id);
  } else {
    finishLiveClass();
  }
}

function evaluateListeningReply(spokenText, { recordingUrl = null, durationMs = 0 } = {}) {
  const text = String(spokenText || '').trim();
  if (!text) return;
  const list = getActiveListeningList();
  const drill = list[ui.listenIdx % list.length];
  if (!drill) return;

  const evalScore = scoreOpenSpeech(text, drill.modelReplies);
  const fluency = computeFluencyMetrics(text, durationMs);
  ui.listenReplyResult = evalScore;
  ui.listenCorrection = analyzeTeacherCorrectionOffline(text, drill.modelReplies[0] || '');
  ui.listenRecordingUrl = recordingUrl;
  ui.listenFluency = fluency;
  ui.listenRevealLevel = 2; // Auto-reveal full transcript + linking decoder AFTER user replies!
  ui.listenInterim = '';
  storage.recordActivity({
    xp: 22,
    minutes: 1,
    spokenTurns: 1,
    score: evalScore.overall,
    label: `Blind Listen ${drill.id}`,
  });
  playPassFanfare();
  renderMain();
}

function goListeningDrill(delta) {
  speechEngine.stopSpeaking();
  speechEngine.stopListening();
  const list = getActiveListeningList();
  ui.listenIdx = (ui.listenIdx + delta + list.length) % list.length;
  ui.listenRevealLevel = 0;
  ui.replyCoachForceShow = false;
  ui.listenPickedIntent = null;
  ui.listenReplyResult = null;
  ui.listenCorrection = null;
  ui.listenRecordingUrl = null;
  ui.listenFluency = null;
  ui.listenInterim = '';
  ui.listenListening = false;
  renderMain();
  const next = list[ui.listenIdx];
  if (next) setTimeout(() => speechEngine.speak(next.audioText, { rate: 1.0 }), 220);
}

function scrollChatBottom() {
  const box = document.getElementById('chat-messages-box');
  if (box) box.scrollTop = box.scrollHeight;
}

// ==================== ELSA SUITE CONTROLLERS & TIMERS ====================
let elsaSaTimer = null;
let elsaMtgTimer = null;

function stopElsaActiveListening() {
  if (elsaSaTimer) { clearInterval(elsaSaTimer); elsaSaTimer = null; }
  if (elsaMtgTimer) { clearInterval(elsaMtgTimer); elsaMtgTimer = null; }
  ui.elsa.saListening = false;
  ui.elsa.dictListening = false;
  ui.elsa.videoListening = false;
  ui.elsa.shadowListening = false;
  ui.elsa.mtgRecording = false;
  ui.elsa.grammarListening = false;
  ui.elsa.studySetListening = false;
}

function openJourneyModal() {
  const modal = document.getElementById('journey-modal');
  const host = document.getElementById('journey-modal-body');
  if (!modal || !host) return;
  const journey = computeCEFRJourney(storage.getState(), storage.getSkillRadarMetrics());
  host.innerHTML = renderJourneyModalHtml(journey);
  modal.classList.remove('hidden');
  document.getElementById('close-journey-modal')?.addEventListener('click', closeJourneyModal);
  document.getElementById('ack-journey-modal')?.addEventListener('click', closeJourneyModal);
}

function closeJourneyModal() {
  document.getElementById('journey-modal')?.classList.add('hidden');
}

function syncSpeechEngineFromStorage() {
  const st = storage.getState();
  const p = st.profile || {};
  if (p.preferredVoice) {
    speechEngine.setVoiceByName(p.preferredVoice);
  }
  speechEngine.setProsody({
    voicePreset: p.voicePreset || 'warm-coach',
    rate: p.speechRate ?? 0.91,
    pitch: p.speechPitch ?? 0.91,
    useNativeWordAudio: p.useNativeWordAudio !== false,
    aiTtsConfig: {
      provider: p.aiTtsProvider || 'browser',
      voice: p.aiTtsVoice || 'sage',
      apiKey: p.aiTtsApiKey || '',
      geminiApiKey: p.geminiApiKey || '',
      geminiVoice: p.geminiTtsVoice || 'Sulafat',
      elevenLabsApiKey: p.elevenLabsApiKey || '',
      elevenLabsVoice: p.elevenLabsVoice || 'nPczCjzI2devNBz1zQrb',
    },
  });
}

function openVoiceStudioModal() {
  const modal = document.getElementById('voice-studio-modal');
  const host = document.getElementById('voice-studio-modal-body');
  if (!modal || !host) return;
  const st = storage.getState();
  const voices = speechEngine.getUSVoices();
  const activeVoice = speechEngine.getActiveVoice();
  const quality = speechEngine.getActiveVoiceQuality();
  host.innerHTML = renderVoiceStudioModalHtml({
    state: st,
    voices,
    activeVoice,
    qualityLabel: quality.label,
  });
  modal.classList.remove('hidden');

  const auditionSample = async () => {
    syncSpeechEngineFromStorage();
    const prov = storage.getState().profile?.aiTtsProvider || 'browser';
    if (prov === 'gemini' || prov === 'openai' || prov === 'elevenlabs') {
      speechEngine.lastAiTtsStatus = null;
      const provLabel =
        prov === 'gemini'
          ? `Gemini 2.5 · ${speechEngine.aiTtsConfig.geminiVoice}`
          : prov === 'elevenlabs'
            ? 'ElevenLabs Studio'
            : `OpenAI HD · ${speechEngine.aiTtsConfig.voice}`;
      showToast('⏳ Đang tải giọng AI Studio...', provLabel);
    }
    await speechEngine.speak("Hi! Take a deep breath and relax. Let's practice smooth, warm American English together today.", { forceRetry: true });
    const stTts = speechEngine.lastAiTtsStatus;
    if ((prov === 'gemini' || prov === 'openai' || prov === 'elevenlabs') && stTts) {
      const name = prov === 'gemini' ? 'Gemini Studio' : prov === 'elevenlabs' ? 'ElevenLabs Studio' : 'OpenAI HD';
      if (stTts.ok) {
        showToast(`✅ Đang phát giọng ${name} (${stTts.voice})!`, 'Đã mở khóa âm thanh iOS thành công.');
      } else {
        showToast(`⚠️ ${name} chưa phát được`, `${stTts.error || 'Lỗi API'} → Đang tạm dùng giọng thiết bị.`);
      }
    }
  };

  document.getElementById('close-voice-studio-modal')?.addEventListener('click', closeVoiceStudioModal);

  host.querySelectorAll('[data-pick-voice-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetId = btn.dataset.pickVoicePreset;
      const preset = speechEngine.applyVoicePreset(presetId, { autoPickBestVoice: true });
      const bestVoice = speechEngine.getActiveVoice();
      storage.updateProfile({
        voicePreset: preset.id,
        speechRate: preset.rate,
        speechPitch: preset.pitch,
        preferredVoice: bestVoice ? bestVoice.name : '',
        geminiTtsVoice: preset.geminiVoice,
        aiTtsVoice: preset.openaiVoice,
      });
      syncShellMeta();
      openVoiceStudioModal();
      auditionSample();
      showToast(`${preset.short} — ${preset.label}`, preset.desc);
    });
  });

  const rateEl = document.getElementById('vs-rate-slider');
  const rateVal = document.getElementById('vs-rate-val');
  rateEl?.addEventListener('input', () => {
    const val = Number(rateEl.value);
    if (rateVal) rateVal.textContent = `${val.toFixed(2)}x`;
    storage.updateProfile({ speechRate: val });
    syncSpeechEngineFromStorage();
  });

  const pitchEl = document.getElementById('vs-pitch-slider');
  const pitchVal = document.getElementById('vs-pitch-val');
  pitchEl?.addEventListener('input', () => {
    const val = Number(pitchEl.value);
    if (pitchVal) pitchVal.textContent = val.toFixed(2);
    storage.updateProfile({ speechPitch: val });
    syncSpeechEngineFromStorage();
  });

  document.getElementById('vs-device-voice')?.addEventListener('change', (e) => {
    const name = e.target.value;
    storage.updateProfile({ preferredVoice: name });
    speechEngine.setVoiceByName(name);
    syncShellMeta();
    auditionSample();
  });

  document.getElementById('vs-provider')?.addEventListener('change', (e) => {
    storage.updateProfile({ aiTtsProvider: e.target.value });
    syncSpeechEngineFromStorage();
    syncShellMeta();
    openVoiceStudioModal();
  });

  const saveKeysFromModal = () => {
    const gemKeyEl = document.getElementById('vs-gemini-key');
    const oaiKeyEl = document.getElementById('vs-oai-key');
    const elKeyEl = document.getElementById('vs-el-key');
    const patch = {};
    if (gemKeyEl) patch.geminiApiKey = gemKeyEl.value.trim();
    if (oaiKeyEl) patch.aiTtsApiKey = oaiKeyEl.value.trim();
    if (elKeyEl) patch.elevenLabsApiKey = elKeyEl.value.trim();
    if (Object.keys(patch).length) storage.updateProfile(patch);
    speechEngine._geminiCooldownUntil = 0;
    syncSpeechEngineFromStorage();
    syncShellMeta();
  };

  document.getElementById('vs-gemini-voice')?.addEventListener('change', (e) => {
    storage.updateProfile({ geminiTtsVoice: e.target.value });
    saveKeysFromModal();
    auditionSample();
  });

  document.getElementById('vs-oai-voice')?.addEventListener('change', (e) => {
    storage.updateProfile({ aiTtsVoice: e.target.value });
    saveKeysFromModal();
    auditionSample();
  });

  document.getElementById('vs-el-voice')?.addEventListener('change', (e) => {
    storage.updateProfile({ elevenLabsVoice: e.target.value });
    saveKeysFromModal();
    auditionSample();
  });

  document.getElementById('vs-audition-btn')?.addEventListener('click', () => {
    saveKeysFromModal();
    auditionSample();
  });

  document.getElementById('vs-save-btn')?.addEventListener('click', () => {
    saveKeysFromModal();
    closeVoiceStudioModal();
    renderMain();
    showToast('🎙 Đã lưu cài đặt giọng AI trầm ấm!', 'Áp dụng ngay trên toàn bộ ứng dụng.');
  });
}

function closeVoiceStudioModal() {
  document.getElementById('voice-studio-modal')?.classList.add('hidden');
}

function registerCustomRoleplayScenario(rp) {
  if (!rp || !rp.id) return;
  if (!CONVERSATION_SCENARIOS.some((s) => s.id === rp.id)) {
    CONVERSATION_SCENARIOS.unshift(rp);
  }
}

function openElsaRoute(route) {
  if (!route) return;
  clearAutoAdvanceTimer();
  speechEngine.stopSpeaking();
  speechEngine.stopListening();
  stopElsaActiveListening();
  if (route.tool) {
    if (route.tool === 'numbers-lab') {
      openNumbersMasteryModal({
        speechEngine,
        initialTab: route.initialTab || 'drill',
        onReward: ({ xp = 20, gems = 1, label = 'Luyện Đọc Số' }) => {
          try {
            storage.recordActivity({ xp, minutes: 1, spokenTurns: 1, score: 92, label });
            if (gems > 0) {
              const st = storage.getState();
              st.stats.gems = (st.stats.gems || 0) + gems;
              storage.saveState?.();
            }
            renderMain?.();
          } catch {}
        },
        onToast: (msg) => { try { showToast?.(msg); } catch {} },
      });
      return;
    }
    if (route.tool === 'grammar-tutor' && typeof route.idx === 'number') {
      ui.elsa.grammarIdx = route.idx;
      ui.elsa.grammarScore = null;
    }
    if (route.tool === 'shadowing' && typeof route.idx === 'number') ui.elsa.shadowIdx = route.idx;
    if (route.tool === 'short-videos' && typeof route.idx === 'number') ui.elsa.videoIdx = route.idx;
    if (route.tool === 'speech-analyzer' && typeof route.idx === 'number') ui.elsa.saPromptIdx = route.idx;
    ui.elsa.activeTool = route.tool;
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  ui.elsa.activeTool = null;
  if (route.tab === 'pronunciation') {
    const drills = getActiveEnPhonemeDrills();
    if (typeof route.drillIdx === 'number' && drills[route.drillIdx]) {
      ui.activeDrillId = drills[route.drillIdx].id;
      ui.activePhraseIdx = typeof route.phraseIdx === 'number' ? route.phraseIdx : 0;
      ui.studioScore = null;
      ui.studioRecordingUrl = null;
    }
    switchTab('pronunciation');
    return;
  }
  if (route.tab === 'conversation') {
    ui.convSubMode = route.mode || 'classroom';
    ui.tab = 'conversation';
    if (route.scenarioId && route.mode === 'scenarios') {
      startScenario(route.scenarioId);
      return;
    }
    if (route.mode === 'classroom' && typeof route.classIdx === 'number' && LIVE_CLASSES[route.classIdx]) {
      startLiveClass(LIVE_CLASSES[route.classIdx].id);
      return;
    }
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (route.tab) switchTab(route.tab);
}

// ==================== MAIN RENDER & EVENT DELEGATION ====================
function renderMain() {
  syncShellMeta();
  const main = document.getElementById('main-content');
  if (!main) return;

  const state = storage.getState();
  if (ui.elsa.activeTool) {
    main.innerHTML = renderActiveToolRouter({ activeTool: ui.elsa.activeTool, state, elsaUi: ui.elsa });
  } else if (ui.tab === 'today') {
    main.innerHTML = renderTodayHubView({
      state,
      weeklyDays: storage.getWeeklyActivityDays(),
      radarMetrics: storage.getSkillRadarMetrics(),
      activeTool: null,
      elsaUi: ui.elsa,
      missionTargets: {
        phoneme: getNextUnpassedPhoneme('en', getActiveEnPhonemeDrills()),
        roleplay: getNextUnpassedScenario('en', CONVERSATION_SCENARIOS),
        grammar: getNextUnpassedGrammar('en', GRAMMAR_TUTOR_LESSONS),
      },
    });
  } else if (ui.tab === 'learn') {
    main.innerHTML = renderLearnChaptersView({
      state,
      elsaUi: ui.elsa,
      renderRoadmapView,
      renderVocabView,
    });
  } else if (ui.tab === 'tutors') {
    main.innerHTML = renderTutorsHubView({ state, elsaUi: ui.elsa });
  } else if (ui.tab === 'explore') {
    main.innerHTML = renderExploreHubView({ state, elsaUi: ui.elsa });
  } else if (ui.tab === 'progress') {
    main.innerHTML = renderProgressHubView({
      state,
      radarMetrics: storage.getSkillRadarMetrics(),
      elsaUi: ui.elsa,
    });
  } else if (ui.tab === 'roadmap') main.innerHTML = renderRoadmapView();
  else if (ui.tab === 'pronunciation') main.innerHTML = renderPronunciationView();
  else if (ui.tab === 'conversation') main.innerHTML = renderConversationView();
  else if (ui.tab === 'vocab') main.innerHTML = renderVocabView();
  else if (ui.tab === 'reminders') main.innerHTML = renderRemindersView();

  bindViewSpecificHandlers();

  // Gently center active pills inside horizontal scroll strips (horizontal-only, never jumps vertical scroll)
  requestAnimationFrame(() => {
    document.querySelectorAll('.h-scroll-strip').forEach((strip) => {
      const active = strip.querySelector('.active');
      if (!active) return;
      const targetLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
      strip.scrollLeft = Math.max(0, targetLeft);
    });
  });
}

function switchTab(nextTab) {
  clearAutoAdvanceTimer();
  speechEngine.stopSpeaking();
  speechEngine.stopListening();
  stopElsaActiveListening();
  ui.elsa.activeTool = null;
  ui.studioListening = false;
  ui.chatListening = false;
  ui.reflexListening = false;
  ui.gameListening = false;
  ui.classListening = false;
  ui.listenListening = false;
  ui.vocabListening = false;
  ui.tab = nextTab;
  renderMain();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindElsaSuiteHandlers() {
  // 1. Open Journey Modal (CEFR / IELTS / GSE)
  document.querySelectorAll('#open-journey-modal-btn').forEach((btn) => {
    btn.addEventListener('click', openJourneyModal);
  });

  // 2. Custom Roleplay Builder Launch
  document.getElementById('launch-custom-rp-btn')?.addEventListener('click', () => {
    const topicEl = document.getElementById('custom-rp-topic');
    const partnerEl = document.getElementById('custom-rp-partner');
    const topic = (topicEl?.value || '').trim();
    const partner = (partnerEl?.value || 'US Business Partner').trim();
    if (!topic) {
      showToast('Anh hãy nhập bối cảnh muốn luyện nhé!', 'VD: Đàm phán hợp đồng lô xe điện hoặc Tiếp khách VIP.');
      topicEl?.focus();
      return;
    }
    const id = `custom-rp-${Date.now()}`;
    const customSc = {
      id,
      mode: 'freetalk',
      category: 'ev',
      level: 'B2 · Tự tạo',
      title: topic,
      subtitle: `Nhập vai 1–1 cùng ${partner}`,
      partnerRole: partner,
      opening: {
        coach: `Hi! Great to connect with you today regarding "${topic}". How would you like to kick off our conversation?`,
        vi: `Chào anh! Rất vui được trao đổi về "${topic}". Anh muốn bắt đầu cuộc trò chuyện như thế nào?`,
        hints: [
          `Thanks for making time today. Let's walk through the key points first.`,
          `I'd love to align on our main goal and timeline today.`,
          `Let me share a quick overview before we dive into the details.`,
        ],
      },
    };
    storage.addCustomRoleplay(customSc);
    registerCustomRoleplayScenario(customSc);
    ui.elsa.customRoleplayOpen = false;
    ui.elsa.customRpTopic = '';
    ui.tab = 'conversation';
    ui.convSubMode = 'scenarios';
    startScenario(id);
    showToast('🎭 Đã tạo tình huống nhập vai riêng!', 'Coach Emma đang chờ anh bắt đầu nói.');
  });

  // 3. Speech Analyzer (5-axis free speech)
  const saInput = document.getElementById('sa-transcript-input');
  saInput?.addEventListener('input', () => {
    ui.elsa.saTranscript = saInput.value;
  });

  const runEnSaAnalyze = (overrideText = null) => {
    const txt = (
      overrideText !== null
        ? overrideText
        : document.getElementById('sa-transcript-input')?.value || ui.elsa.saTranscript || ''
    ).trim();
    if (!txt) {
      showToast('Chưa có nội dung để phân tích!', 'Anh bấm Mic nói 15–30 giây hoặc gõ câu tiếng Anh vào ô nhé.');
      return;
    }
    const promptObj = SPEECH_ANALYZER_PROMPTS[ui.elsa.saPromptIdx || 0];
    const report = analyzeFreeSpeech(txt, ui.elsa.saElapsedSec || 18, promptObj);
    ui.elsa.saTranscript = txt;
    ui.elsa.saResult = report;
    storage.recordSpeechAnalysis(report);
    playPassFanfare();
    showToast(`🧠 Đã chấm 5 trục: ${report.overall}% · CEFR ${report.cefr}`, '+45 XP & +6 💎 đã cập nhật vào biểu đồ Tiến độ!');
    renderMain();
  };

  document.getElementById('sa-mic-btn')?.addEventListener('click', () => {
    if (ui.elsa.saListening) {
      if (ui.elsa.saStopping) {
        ui.elsa.saStopping = false;
        ui.elsa.saListening = false;
        if (elsaSaTimer) { clearInterval(elsaSaTimer); elsaSaTimer = null; }
        speechEngine.stopListening({ abort: true });
        renderMain();
        return;
      }
      ui.elsa.saStopping = true;
      const cap = document.querySelector('.elsa-mic-caption');
      if (cap) cap.textContent = '⚡ Đang nhận diện & chấm 5 trục...';
      if (elsaSaTimer) { clearInterval(elsaSaTimer); elsaSaTimer = null; }
      speechEngine.stopListening();
      return;
    }
    speechEngine.stopSpeaking();
    ui.elsa.saListening = true;
    ui.elsa.saStopping = false;
    ui.elsa.saStartTs = Date.now();
    ui.elsa.saElapsedSec = 0;
    const baseText = (document.getElementById('sa-transcript-input')?.value || ui.elsa.saTranscript || '').trim();
    ui.elsa.saTranscript = baseText;

    const started = speechEngine.startListening({
      fastMode: true,
      onInterim: (txt) => {
        const merged = [baseText, txt].filter(Boolean).join(' ').trim();
        const box = document.getElementById('sa-transcript-input');
        if (box) box.value = merged;
        const cap = document.querySelector('.elsa-mic-caption');
        if (cap) cap.textContent = `🎙 Đang nghe: "${txt.slice(-38)}"`;
      },
      onResult: (payload) => {
        if (elsaSaTimer) { clearInterval(elsaSaTimer); elsaSaTimer = null; }
        ui.elsa.saListening = false;
        ui.elsa.saStopping = false;
        const spoken = (typeof payload === 'string' ? payload : payload?.transcript || '').trim();
        if (spoken) {
          const merged = [baseText, spoken].filter(Boolean).join(' ').trim();
          ui.elsa.saTranscript = merged;
          runEnSaAnalyze(merged);
          return;
        }
        renderMain();
      },
      onError: (msg) => {
        if (elsaSaTimer) { clearInterval(elsaSaTimer); elsaSaTimer = null; }
        ui.elsa.saListening = false;
        ui.elsa.saStopping = false;
        if (msg) showToast('Thông báo Micro', msg);
        renderMain();
      },
      onEnd: () => {
        if (elsaSaTimer) { clearInterval(elsaSaTimer); elsaSaTimer = null; }
        const was = ui.elsa.saListening || ui.elsa.saStopping;
        ui.elsa.saListening = false;
        ui.elsa.saStopping = false;
        if (was) renderMain();
      },
    });

    if (!started) {
      ui.elsa.saListening = false;
      return;
    }

    if (elsaSaTimer) clearInterval(elsaSaTimer);
    elsaSaTimer = setInterval(() => {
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

  document.getElementById('sa-analyze-btn')?.addEventListener('click', () => runEnSaAnalyze());

  // 4. Interactive Speaking Dictionary
  const runDictSearch = async (termOverride = null) => {
    const inp = document.getElementById('dict-search-input');
    const q = (termOverride !== null ? termOverride : inp?.value || ui.elsa.dictQuery || '').trim();
    if (!q) return;
    ui.elsa.dictQuery = q;
    ui.elsa.dictLoading = true;
    ui.elsa.dictScore = null;
    renderMain();
    const res = await lookupDictionaryTerm(q, storage.getAllVocab());
    ui.elsa.dictLoading = false;
    ui.elsa.dictEntry = res;
    renderMain();
    if (res?.word) speechEngine.speak(res.word, { rate: 0.92 });
  };

  document.getElementById('dict-search-btn')?.addEventListener('click', () => runDictSearch());
  document.getElementById('dict-search-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); runDictSearch(); }
  });
  document.querySelectorAll('[data-dict-quick]').forEach((btn) => {
    btn.addEventListener('click', () => runDictSearch(btn.dataset.dictQuick));
  });

  document.getElementById('dict-mic-btn')?.addEventListener('click', () => {
    const targetWord = ui.elsa.dictEntry?.word;
    if (!targetWord) return;
    if (ui.elsa.dictListening) {
      speechEngine.stopListening();
      ui.elsa.dictListening = false;
      renderMain();
      return;
    }
    speechEngine.stopSpeaking();
    ui.elsa.dictListening = true;
    renderMain();
  const extractSpeechResult = (payload, extraAlts = []) => {
    if (payload && typeof payload === 'object') {
      return {
        transcript: String(payload.transcript || '').trim(),
        alternatives: Array.isArray(payload.alternatives) ? payload.alternatives : [],
      };
    }
    return {
      transcript: String(payload || '').trim(),
      alternatives: Array.isArray(extraAlts) ? extraAlts : [],
    };
  };

    speechEngine.startListening({
      onResult: (payload, extraAlts) => {
        const { transcript, alternatives } = extractSpeechResult(payload, extraAlts);
        const res = scorePronunciation(targetWord, transcript, alternatives);
        ui.elsa.dictScore = res;
        ui.elsa.dictListening = false;
        storage.recordSkillScore('pronunciation', res.overall);
        storage.recordActivity({ xp: 15, minutes: 0.5, spokenTurns: 1, score: res.overall, label: `Dict ${targetWord}` });
        if (res.overall >= 72) playPassFanfare();
        renderMain();
      },
      onError: () => { ui.elsa.dictListening = false; renderMain(); },
      onEnd: () => { ui.elsa.dictListening = false; renderMain(); },
    });
  });

  document.getElementById('dict-save-vocab-btn')?.addEventListener('click', () => {
    const e = ui.elsa.dictEntry;
    if (!e) return;
    storage.addCustomWord({
      word: e.word,
      ipa: e.ipa,
      vi: e.vi || e.enDef || 'Từ vựng đã tra từ điển',
      example: e.example,
      tip: e.tip,
    });
    showToast(`📘 Đã lưu "${e.word}" vào kho Từ vựng!`, 'Anh có thể ôn lại trong mục Học → Từ vựng EV.');
    syncShellMeta();
  });

  // 5. Short Videos BETA Mic
  document.getElementById('video-mic-btn')?.addEventListener('click', () => {
    const clip = SHORT_VIDEO_CLIPS[ui.elsa.videoIdx || 0];
    if (!clip) return;
    if (ui.elsa.videoListening) {
      speechEngine.stopListening();
      ui.elsa.videoListening = false;
      renderMain();
      return;
    }
    speechEngine.stopSpeaking();
    ui.elsa.videoListening = true;
    renderMain();
    speechEngine.startListening({
      onResult: (payload, extraAlts) => {
        const { transcript, alternatives } =
          payload && typeof payload === 'object'
            ? { transcript: String(payload.transcript || '').trim(), alternatives: Array.isArray(payload.alternatives) ? payload.alternatives : [] }
            : { transcript: String(payload || '').trim(), alternatives: Array.isArray(extraAlts) ? extraAlts : [] };
        const res = scorePronunciation(clip.targetPhrase, transcript, alternatives);
        ui.elsa.videoScore = res;
        ui.elsa.videoListening = false;
        storage.recordSkillScore('intonation', res.overall);
        storage.recordActivity({ xp: 25, minutes: 1, spokenTurns: 1, score: res.overall, label: `Video ${clip.id}` });
        if (res.overall >= 72) playPassFanfare();
        renderMain();
      },
      onError: () => { ui.elsa.videoListening = false; renderMain(); },
      onEnd: () => { ui.elsa.videoListening = false; renderMain(); },
    });
  });

  // 6. Shadowing Coach (Infinite Continuous Topics)
  const getCurrentShadowCtx = () => {
    const ctx = getActiveShadowingTopic('en', ui.elsa.shadowTopicId);
    const sentences = ctx.topic.sentences || SHADOWING_PACKS;
    const idx = Math.max(0, Math.min(sentences.length - 1, ui.elsa.shadowIdx || 0));
    const item = sentences[idx] || sentences[0];
    return { ...ctx, sentences, idx, item };
  };

  const triggerAdvanceShadowTopic = async () => {
    if (ui.elsa.shadowGenerating) return;
    const { topic } = getCurrentShadowCtx();
    ui.elsa.shadowGenerating = true;
    renderMain();
    try {
      const res = await advanceOrCreateNextTopic('en', topic.id);
      ui.elsa.shadowTopicId = res.topic.id;
      ui.elsa.shadowIdx = 0;
      ui.elsa.shadowScore = null;
      showToast?.('🎉 Chủ đề Shadowing mới', res.message);
    } catch {
      showToast?.('Thông báo', 'Chưa mở được chủ đề mới, anh thử bấm lại nhé.');
    } finally {
      ui.elsa.shadowGenerating = false;
      renderMain();
    }
  };

  document.querySelectorAll('[data-shadow-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.shadowTopic;
      if (!tid) return;
      ui.elsa.shadowTopicId = tid;
      selectShadowingTopic('en', tid);
      ui.elsa.shadowIdx = 0;
      ui.elsa.shadowScore = null;
      renderMain();
    });
  });

  document.getElementById('shadow-add-topic-btn')?.addEventListener('click', triggerAdvanceShadowTopic);
  document.getElementById('shadow-advance-topic-btn')?.addEventListener('click', triggerAdvanceShadowTopic);

  document.getElementById('shadow-custom-toggle-btn')?.addEventListener('click', () => {
    ui.elsa.shadowCustomOpen = !ui.elsa.shadowCustomOpen;
    renderMain();
  });

  const handleCustomShadowSubmit = async () => {
    const input = document.getElementById('shadow-custom-input');
    const customPrompt = (input?.value || '').trim();
    if (!customPrompt) {
      showToast?.('Nhập chủ đề muốn tạo', 'VD: Đánh golf, Họp kỹ sư pin, Đi ăn nhà hàng Mỹ...');
      return;
    }
    if (ui.elsa.shadowGenerating) return;
    ui.elsa.shadowGenerating = true;
    renderMain();
    try {
      const res = await generateNewShadowingTopic('en', customPrompt);
      ui.elsa.shadowTopicId = res.topic.id;
      ui.elsa.shadowIdx = 0;
      ui.elsa.shadowScore = null;
      ui.elsa.shadowCustomOpen = false;
      showToast?.('✨ Đã tạo chủ đề mới!', `${res.topic.icon} ${res.topic.title} (6 câu luyện ngay)`);
    } catch {
      showToast?.('Thông báo', 'Chưa tạo được chủ đề lúc này, anh thử lại nhé.');
    } finally {
      ui.elsa.shadowGenerating = false;
      renderMain();
    }
  };
  document.getElementById('shadow-custom-submit-btn')?.addEventListener('click', handleCustomShadowSubmit);
  document.getElementById('shadow-custom-input')?.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') handleCustomShadowSubmit();
  });

  document.getElementById('shadow-play-btn')?.addEventListener('click', () => {
    const { item } = getCurrentShadowCtx();
    if (item) speechEngine.speak(item.text, { rate: ui.elsa.shadowSpeed || 1.0 });
  });
  document.getElementById('shadow-next-btn')?.addEventListener('click', async () => {
    const { sentences, idx } = getCurrentShadowCtx();
    if (idx < sentences.length - 1) {
      ui.elsa.shadowIdx = idx + 1;
      ui.elsa.shadowScore = null;
      renderMain();
    } else {
      await triggerAdvanceShadowTopic();
    }
  });
  document.getElementById('shadow-mic-btn')?.addEventListener('click', () => {
    const { topic, item } = getCurrentShadowCtx();
    if (!item) return;
    if (ui.elsa.shadowListening) {
      speechEngine.stopListening();
      ui.elsa.shadowListening = false;
      renderMain();
      return;
    }
    speechEngine.stopSpeaking();
    ui.elsa.shadowListening = true;
    renderMain();
    speechEngine.startListening({
      onResult: (payload, extraAlts) => {
        const { transcript, alternatives } =
          payload && typeof payload === 'object'
            ? { transcript: String(payload.transcript || '').trim(), alternatives: Array.isArray(payload.alternatives) ? payload.alternatives : [] }
            : { transcript: String(payload || '').trim(), alternatives: Array.isArray(extraAlts) ? extraAlts : [] };
        const res = scorePronunciation(item.text, transcript, alternatives);
        ui.elsa.shadowScore = res;
        ui.elsa.shadowListening = false;
        const { topicJustCompleted } = markShadowSentencePracticed('en', item.id, topic.id);
        storage.recordSkillScore('fluency', res.overall);
        storage.recordSkillScore('intonation', res.overall);
        storage.recordActivity({ xp: 25, minutes: 1, spokenTurns: 1, score: res.overall, label: `Shadow ${item.id}` });
        if (res.overall >= 80) playComboChime(2);
        else if (res.overall >= 72) playPassFanfare();
        if (topicJustCompleted) {
          showToast?.(`🎉 Xong chủ đề ${topic.title}!`, 'Bấm "Mở ngay chủ đề mới ›" để học tiếp không gián đoạn.');
        }
        renderMain();
      },
      onError: () => { ui.elsa.shadowListening = false; renderMain(); },
      onEnd: () => { ui.elsa.shadowListening = false; renderMain(); },
    });
  });

  // 7. Live Meeting Recorder
  const startMtgSegment = () => {
    if (!ui.elsa.mtgRecording) return;
    speechEngine.startListening({
      onInterim: (rawTxt) => {
        const txt = typeof rawTxt === 'string' ? rawTxt : String(rawTxt?.transcript || '');
        ui.elsa.mtgInterim = txt;
        const log = document.querySelector('.elsa-meeting-log');
        if (log) {
          let el = log.querySelector('.elsa-log-item.interim');
          if (!el) {
            el = document.createElement('div');
            el.className = 'elsa-log-item interim';
            log.appendChild(el);
          }
          el.innerHTML = `<span>...</span><p>${txt}</p>`;
          log.scrollTop = log.scrollHeight;
        }
      },
      onResult: (payload) => {
        const transcript = (typeof payload === 'string' ? payload : String(payload?.transcript || '')).trim();
        if (transcript) {
          const sec = Math.max(0, Math.round((Date.now() - (ui.elsa.mtgStartTs || Date.now())) / 1000));
          const ts = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
          ui.elsa.mtgEntries.push({ ts, text: transcript });
        }
        ui.elsa.mtgInterim = '';
        if (ui.elsa.mtgRecording) {
          renderMain();
          setTimeout(() => startMtgSegment(), 220);
        } else {
          renderMain();
        }
      },
      onError: () => {
        if (elsaMtgTimer) { clearInterval(elsaMtgTimer); elsaMtgTimer = null; }
        ui.elsa.mtgRecording = false;
        ui.elsa.mtgInterim = '';
        renderMain();
      },
      onEnd: () => {
        if (!ui.elsa.mtgRecording) renderMain();
      },
    });
  };

  document.getElementById('mtg-toggle-btn')?.addEventListener('click', () => {
    if (ui.elsa.mtgRecording) {
      ui.elsa.mtgRecording = false;
      speechEngine.stopListening();
      if (elsaMtgTimer) { clearInterval(elsaMtgTimer); elsaMtgTimer = null; }
      renderMain();
      return;
    }
    speechEngine.stopSpeaking();
    ui.elsa.mtgRecording = true;
    ui.elsa.mtgStartTs = Date.now() - (ui.elsa.mtgElapsedSec || 0) * 1000;
    if (elsaMtgTimer) clearInterval(elsaMtgTimer);
    elsaMtgTimer = setInterval(() => {
      ui.elsa.mtgElapsedSec = Math.round((Date.now() - ui.elsa.mtgStartTs) / 1000);
      const clk = document.querySelector('.elsa-meeting-clock');
      if (clk) {
        const m = String(Math.floor(ui.elsa.mtgElapsedSec / 60)).padStart(2, '0');
        const s = String(ui.elsa.mtgElapsedSec % 60).padStart(2, '0');
        clk.textContent = `${m}:${s}`;
      }
    }, 1000);
    renderMain();
    startMtgSegment();
  });

  document.getElementById('mtg-add-line-btn')?.addEventListener('click', () => {
    const inp = document.getElementById('mtg-manual-line');
    const txt = (inp?.value || '').trim();
    if (!txt) return;
    const sec = ui.elsa.mtgElapsedSec || ui.elsa.mtgEntries.length * 12;
    const ts = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    ui.elsa.mtgEntries.push({ ts, text: txt });
    ui.elsa.mtgElapsedSec = Math.max(ui.elsa.mtgElapsedSec, sec + 8);
    renderMain();
  });

  document.getElementById('mtg-analyze-btn')?.addEventListener('click', () => {
    if (ui.elsa.mtgRecording) {
      ui.elsa.mtgRecording = false;
      speechEngine.stopListening();
      if (elsaMtgTimer) { clearInterval(elsaMtgTimer); elsaMtgTimer = null; }
    }
    if (!ui.elsa.mtgEntries.length) {
      showToast('Chưa có câu nào trong phiên họp!', 'Anh bấm nút ghi âm hoặc thêm 1 câu tiếng Anh rồi bấm Phân tích nhé.');
      return;
    }
    const report = analyzeMeetingTranscript(ui.elsa.mtgEntries, ui.elsa.mtgElapsedSec || 35);
    ui.elsa.mtgReport = report;
    storage.saveMeetingRecord(report);
    playPassFanfare();
    showToast(`🎧 Báo cáo cuộc họp hoàn tất (${report.overall}%)`, '+55 XP & +8 💎 đã lưu!');
    renderMain();
  });

  document.getElementById('mtg-clear-btn')?.addEventListener('click', () => {
    ui.elsa.mtgRecording = false;
    speechEngine.stopListening();
    if (elsaMtgTimer) { clearInterval(elsaMtgTimer); elsaMtgTimer = null; }
    ui.elsa.mtgEntries = [];
    ui.elsa.mtgInterim = '';
    ui.elsa.mtgElapsedSec = 0;
    ui.elsa.mtgReport = null;
    renderMain();
  });

  // 8. Spoken Grammar Tutor
  document.getElementById('grammar-next-btn')?.addEventListener('click', () => {
    ui.elsa.grammarIdx = ((ui.elsa.grammarIdx || 0) + 1) % GRAMMAR_TUTOR_LESSONS.length;
    ui.elsa.grammarScore = null;
    renderMain();
  });
  document.getElementById('grammar-mic-btn')?.addEventListener('click', () => {
    const item = GRAMMAR_TUTOR_LESSONS[ui.elsa.grammarIdx || 0];
    if (!item) return;
    if (ui.elsa.grammarListening) {
      speechEngine.stopListening();
      ui.elsa.grammarListening = false;
      renderMain();
      return;
    }
    speechEngine.stopSpeaking();
    ui.elsa.grammarListening = true;
    renderMain();
    speechEngine.startListening({
      onResult: (payload, extraAlts) => {
        const { transcript, alternatives } =
          payload && typeof payload === 'object'
            ? { transcript: String(payload.transcript || '').trim(), alternatives: Array.isArray(payload.alternatives) ? payload.alternatives : [] }
            : { transcript: String(payload || '').trim(), alternatives: Array.isArray(extraAlts) ? extraAlts : [] };
        const res = scorePronunciation(item.correctSentence, transcript, alternatives);
        ui.elsa.grammarScore = res;
        ui.elsa.grammarListening = false;
        if (res.overall >= 72) {
          const { roundCount } = markGrammarPassed('en', item.id);
          const nextG = getNextUnpassedGrammar('en', GRAMMAR_TUTOR_LESSONS, { afterIdx: ui.elsa.grammarIdx || 0 });
          storage.markGrammarDone(item.id, res.overall);
          playPassFanfare();
          showToast(`📐 Đạt ${res.overall}% (${roundCount} câu hôm nay)!`, `Tự chuyển sang bài mới: ${nextG.lesson.title}`);
          clearAutoAdvanceTimer();
          autoAdvanceTimer = setTimeout(() => {
            if (ui.elsa.activeTool !== 'grammar-tutor') return;
            ui.elsa.grammarIdx = nextG.idx;
            ui.elsa.grammarScore = null;
            renderMain();
          }, 1800);
        } else {
          storage.recordSkillScore('grammar', res.overall);
        }
        renderMain();
      },
      onError: () => { ui.elsa.grammarListening = false; renderMain(); },
      onEnd: () => { ui.elsa.grammarListening = false; renderMain(); },
    });
  });

  // 9. Study Set Runner
  document.getElementById('studyset-next-btn')?.addEventListener('click', () => {
    const setObj = STUDY_SETS.find((s) => s.id === ui.elsa.activeStudySetId) || STUDY_SETS[0];
    ui.elsa.studySetPhraseIdx = ((ui.elsa.studySetPhraseIdx || 0) + 1) % setObj.phrases.length;
    ui.elsa.studySetScore = null;
    renderMain();
  });
  document.getElementById('studyset-mic-btn')?.addEventListener('click', () => {
    const setObj = STUDY_SETS.find((s) => s.id === ui.elsa.activeStudySetId) || STUDY_SETS[0];
    const phrase = setObj.phrases[ui.elsa.studySetPhraseIdx || 0];
    if (!phrase) return;
    if (ui.elsa.studySetListening) {
      speechEngine.stopListening();
      ui.elsa.studySetListening = false;
      renderMain();
      return;
    }
    speechEngine.stopSpeaking();
    ui.elsa.studySetListening = true;
    renderMain();
    speechEngine.startListening({
      onResult: (payload, extraAlts) => {
        const { transcript, alternatives } =
          payload && typeof payload === 'object'
            ? { transcript: String(payload.transcript || '').trim(), alternatives: Array.isArray(payload.alternatives) ? payload.alternatives : [] }
            : { transcript: String(payload || '').trim(), alternatives: Array.isArray(extraAlts) ? extraAlts : [] };
        const res = scorePronunciation(phrase.text, transcript, alternatives);
        ui.elsa.studySetScore = res;
        ui.elsa.studySetListening = false;
        storage.recordSkillScore('pronunciation', res.overall);
        storage.recordActivity({ xp: 20, minutes: 0.8, spokenTurns: 1, score: res.overall, label: `Set ${setObj.id}` });
        if (res.overall >= 72) playPassFanfare();
        renderMain();
      },
      onError: () => { ui.elsa.studySetListening = false; renderMain(); },
      onEnd: () => { ui.elsa.studySetListening = false; renderMain(); },
    });
  });
}

function bindViewSpecificHandlers() {
  bindElsaSuiteHandlers();
  // 5-Minute Turbo Speaking Sprint handlers
  document.getElementById('turbo-shuffle-btn')?.addEventListener('click', () => {
    speechEngine.stopSpeaking();
    ui.turboSeed += 1;
    ui.turboShadowScore = null;
    ui.turboBlindRevealFull = false;
    ui.turboBlindResult = null;
    ui.turboBlindCorrection = null;
    ui.replyCoachForceShow = false;
    ui.turboInterim = '';
    renderMain();
    const { shadow } = getTurboSprintBundle();
    setTimeout(() => speechEngine.speak(shadow.text, { rate: ui.turboSpeed }), 180);
  });

  document.getElementById('turbo-reveal-full-btn')?.addEventListener('click', () => {
    ui.turboBlindRevealFull = true;
    renderMain();
  });

  const gradeTurboShadow = (transcript, alternatives = []) => {
    const { shadow } = getTurboSprintBundle();
    const res = scorePronunciation(shadow.text, transcript, alternatives);
    storage.recordWeakWords(res);
    ui.turboShadowScore = res;
    ui.turboInterim = '';
    storage.recordActivity({ xp: 20, minutes: 1.5, spokenTurns: 1, score: res.overall, label: 'Turbo Shadowing' });
    if (res.overall >= 75) playPassFanfare();
    renderMain();
  };

  document.getElementById('turbo-shadow-submit')?.addEventListener('click', () => {
    const val = document.getElementById('turbo-shadow-input')?.value?.trim();
    if (val) gradeTurboShadow(val, [val]);
  });

  document.getElementById('turbo-shadow-mic-btn')?.addEventListener('click', async () => {
    if (ui.turboListening) {
      speechEngine.stopListening();
      ui.turboListening = false;
      renderMain();
      return;
    }
    ui.turboListening = true;
    ui.turboInterim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('turbo-waveform'),
      onInterim: (txt) => {
        ui.turboInterim = txt;
        const stEl = document.getElementById('turbo-mic-status');
        if (stEl) stEl.textContent = `Đang nghe: "${txt}"`;
      },
      onResult: ({ transcript, alternatives }) => {
        ui.turboListening = false;
        gradeTurboShadow(transcript, alternatives);
      },
      onError: (msg) => {
        ui.turboListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });

  const gradeTurboBlind = (transcript) => {
    const { blindDrill } = getTurboSprintBundle();
    ui.turboBlindResult = scoreOpenSpeech(transcript, blindDrill.modelReplies);
    ui.turboBlindCorrection = analyzeTeacherCorrectionOffline(transcript, blindDrill.modelReplies[0] || '');
    ui.turboInterim = '';
    storage.recordActivity({ xp: 20, minutes: 1.5, spokenTurns: 1, score: ui.turboBlindResult.overall, label: 'Turbo Blind Reflex' });
    playPassFanfare();
    renderMain();
  };

  document.getElementById('turbo-blind-submit')?.addEventListener('click', () => {
    const val = document.getElementById('turbo-blind-input')?.value?.trim();
    if (val) gradeTurboBlind(val);
  });

  document.getElementById('turbo-blind-mic-btn')?.addEventListener('click', async () => {
    if (ui.turboListening) {
      speechEngine.stopListening();
      ui.turboListening = false;
      renderMain();
      return;
    }
    ui.turboListening = true;
    ui.turboInterim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('turbo-waveform'),
      onInterim: (txt) => {
        ui.turboInterim = txt;
      },
      onResult: ({ transcript }) => {
        ui.turboListening = false;
        gradeTurboBlind(transcript);
      },
      onError: (msg) => {
        ui.turboListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });

  document.getElementById('turbo-weak-mic-btn')?.addEventListener('click', async () => {
    if (ui.turboListening) {
      speechEngine.stopListening();
      ui.turboListening = false;
      renderMain();
      return;
    }
    const { laserWords } = getTurboSprintBundle();
    const targetWord = laserWords[ui.turboWeakIdx % laserWords.length];
    ui.turboListening = true;
    renderMain();
    await speechEngine.startListening({
      onResult: ({ transcript, alternatives }) => {
        ui.turboListening = false;
        const res = scorePronunciation(targetWord, transcript, alternatives);
        ui.turboWeakScore = res;
        if (res.overall >= 85 && !ui.turboWeakCleared.includes(targetWord)) {
          ui.turboWeakCleared.push(targetWord);
          playPassFanfare();
        }
        storage.recordActivity({ xp: 15, minutes: 0.5, spokenTurns: 1, score: res.overall, label: `Laser Word ${targetWord}` });
        renderMain();
      },
      onError: (msg) => {
        ui.turboListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });

  document.getElementById('turbo-next-weak-btn')?.addEventListener('click', () => {
    const { laserWords } = getTurboSprintBundle();
    ui.turboWeakIdx = (ui.turboWeakIdx + 1) % laserWords.length;
    ui.turboWeakScore = null;
    renderMain();
    speechEngine.speak(laserWords[ui.turboWeakIdx], { rate: 0.9, conversational: false });
  });

  // Blind Listening-to-Speaking Trainer handlers
  document.getElementById('listen-prev-btn')?.addEventListener('click', () => goListeningDrill(-1));
  document.getElementById('listen-next-btn')?.addEventListener('click', () => goListeningDrill(1));
  document.getElementById('listen-next-after-reply-btn')?.addEventListener('click', () => goListeningDrill(1));

  document.getElementById('listen-show-keywords-btn')?.addEventListener('click', () => {
    ui.listenRevealLevel = 1;
    renderMain();
  });

  document.getElementById('listen-reveal-full-btn')?.addEventListener('click', () => {
    ui.listenRevealLevel = 2;
    renderMain();
  });

  document.getElementById('listen-text-submit')?.addEventListener('click', () => {
    const inp = document.getElementById('listen-text-input');
    if (inp && inp.value.trim()) evaluateListeningReply(inp.value.trim());
  });

  document.getElementById('listen-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      evaluateListeningReply(e.target.value.trim());
    }
  });

  document.getElementById('listen-mic-btn')?.addEventListener('click', async () => {
    if (ui.listenListening) {
      speechEngine.stopListening();
      ui.listenListening = false;
      renderMain();
      return;
    }
    ui.listenListening = true;
    ui.listenInterim = '';
    renderMain();

    const canvas = document.getElementById('listen-waveform');
    await speechEngine.startListening({
      canvas,
      onInterim: (txt) => {
        ui.listenInterim = txt;
        const stEl = document.getElementById('listen-mic-status');
        if (stEl) stEl.textContent = `Đang nghe câu trả lời của anh: "${txt}"`;
      },
      onResult: ({ transcript, recordingUrl, durationMs }) => {
        if (transcript) evaluateListeningReply(transcript, { recordingUrl, durationMs });
      },
      onError: (msg) => showToast('Lưu ý Micro', msg),
      onEnd: () => {
        ui.listenListening = false;
        renderMain();
      },
    });
  });

  // Blind blur mode toggles in Live Classroom & Active Calls
  document.getElementById('class-toggle-blind-btn')?.addEventListener('click', () => {
    ui.classBlindMode = !ui.classBlindMode;
    renderMain();
    showToast(
      ui.classBlindMode ? '🎧 Đã bật chế độ Ẩn chữ Cô!' : 'Đã hiện lại chữ tiếng Anh',
      ui.classBlindMode ? 'Chỉ dùng tai nghe Cô nói và trả lời nhé (bấm vào dòng mờ nếu cần liếc xem).' : ''
    );
  });

  document.getElementById('class-speech-en-box')?.addEventListener('click', (e) => {
    if (ui.classBlindMode) {
      e.currentTarget.classList.toggle('blind-text-blur');
    }
  });

  document.getElementById('chat-toggle-blind-btn')?.addEventListener('click', () => {
    ui.chatBlindMode = !ui.chatBlindMode;
    renderMain();
    showToast(
      ui.chatBlindMode ? '🎧 Đã bật chế độ Ẩn chữ luyện tai!' : 'Đã hiện lại chữ trong hội thoại'
    );
  });

  // Live 1-on-1 Online Classroom handlers
  document.getElementById('class-leave-btn')?.addEventListener('click', () => {
    speechEngine.stopSpeaking();
    speechEngine.stopListening();
    ui.classListening = false;
    ui.activeClassId = null;
    renderMain();
  });

  document.getElementById('class-back-lobby-btn')?.addEventListener('click', () => {
    speechEngine.stopSpeaking();
    ui.activeClassId = null;
    renderMain();
  });

  document.getElementById('class-toggle-vi-btn')?.addEventListener('click', () => {
    ui.classShowVi = !ui.classShowVi;
    renderMain();
  });

  document.getElementById('class-toggle-handsfree-btn')?.addEventListener('click', () => {
    const cur = storage.getState().profile.handsFreeCall !== false;
    storage.updateProfile({ handsFreeCall: !cur });
    renderMain();
    showToast(!cur ? '📞 Đã bật Gọi rảnh tay trong lớp!' : 'Đã tắt tự bật Micro trong lớp');
  });

  document.getElementById('class-next-step-btn')?.addEventListener('click', () => {
    advanceLiveClass();
  });

  document.getElementById('class-finish-report-btn')?.addEventListener('click', () => {
    finishLiveClass();
  });

  document.getElementById('class-text-submit')?.addEventListener('click', () => {
    const inp = document.getElementById('class-text-input');
    if (inp && inp.value.trim()) {
      ui.elsaKbdOpen.liveclass = false;
      handleLiveClassSpeech(inp.value.trim());
    }
  });

  document.getElementById('class-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      ui.elsaKbdOpen.liveclass = false;
      handleLiveClassSpeech(e.target.value.trim());
    }
  });

  document.getElementById('class-mic-btn')?.addEventListener('click', () => {
    if (ui.classListening) {
      if (ui.classStopping) {
        ui.classStopping = false;
        ui.classListening = false;
        speechEngine.stopListening({ abort: true });
        syncClassMicDom(false, '');
        return;
      }
      ui.classStopping = true;
      const stEl = document.getElementById('class-mic-status');
      if (stEl) stEl.textContent = ui.classInterim ? '⚡ Đang gửi...' : 'Đang dừng...';
      speechEngine.stopListening();
      return;
    }
    startClassMic();
  });

  document.getElementById('class-inline-gemini-save')?.addEventListener('click', () => {
    const geminiApiKey = document.getElementById('class-inline-gemini-input')?.value?.trim() || '';
    if (!geminiApiKey) {
      showToast('Chưa có mã AI', 'Anh dán mã Gemini (AIza...) vào ô rồi bấm Lưu nhé!');
      return;
    }
    storage.updateProfile({ geminiApiKey });
    renderMain();
    showToast('✨ Đã bật AI Gemini nhanh!', 'Từ câu tiếp theo Cô Emma sẽ phản hồi thông minh trong <1 giây!');
  });

  document.getElementById('save-gemini-key-btn')?.addEventListener('click', () => {
    const geminiApiKey = document.getElementById('gemini-api-key-input')?.value.trim() || '';
    storage.updateProfile({ geminiApiKey });
    renderMain();
    showToast(
      geminiApiKey ? '🧠 Đã kết nối Gia sư AI Gemini thành công!' : 'Đã xóa Gemini API Key',
      geminiApiKey ? 'Cô Emma giờ đã có thể trò chuyện & sửa lỗi không giới hạn mọi chủ đề!' : 'Đang dùng bộ Gia sư thông minh tích hợp sẵn.'
    );
  });

  // Speak-To-Pass Game handlers
  document.getElementById('game-next-stage-btn')?.addEventListener('click', () => {
    playUnlockClick();
    const nextNum = Math.min(GAME_STAGES.length, ui.gameStageNum + 1);
    ui.gameStageNum = nextNum;
    ui.gameLastResult = null;
    ui.gameInterim = '';
    ui.gameHearts = 3;
    renderMain();
    const stObj = GAME_STAGES.find((s) => s.stage === nextNum);
    if (stObj) setTimeout(() => speechEngine.speak(stObj.targetText), 200);
  });

  document.getElementById('game-replay-stage-btn')?.addEventListener('click', () => {
    ui.gameLastResult = null;
    ui.gameHearts = 3;
    ui.gameInterim = '';
    renderMain();
  });

  const refillHearts = () => {
    ui.gameHearts = 3;
    ui.gameLastResult = null;
    ui.gameInterim = '';
    renderMain();
    showToast('❤️ Đã hồi đầy 3 tim!', 'Nghe kỹ nhịp giọng Mỹ rồi đọc lại để phá cửa nhé anh!');
  };
  document.getElementById('game-refill-hearts-btn')?.addEventListener('click', refillHearts);
  document.getElementById('game-refill-hearts-main-btn')?.addEventListener('click', refillHearts);

  document.getElementById('game-text-submit')?.addEventListener('click', () => {
    const inp = document.getElementById('game-text-input');
    if (inp && inp.value.trim()) evaluateGameAttempt(inp.value.trim());
  });

  document.getElementById('game-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      evaluateGameAttempt(e.target.value.trim());
    }
  });

  document.getElementById('game-mic-btn')?.addEventListener('click', async () => {
    if (ui.gameListening) {
      speechEngine.stopListening();
      ui.gameListening = false;
      renderMain();
      return;
    }
    ui.gameListening = true;
    ui.gameInterim = '';
    renderMain();

    const canvas = document.getElementById('game-waveform');
    await speechEngine.startListening({
      canvas,
      onInterim: (text) => {
        ui.gameInterim = text;
        const stEl = document.getElementById('game-mic-status');
        if (stEl) stEl.textContent = `Đang nghe anh đọc: "${text}"`;
      },
      onResult: ({ transcript, alternatives, recordingUrl }) => {
        if (transcript) evaluateGameAttempt(transcript, alternatives, recordingUrl);
      },
      onError: (msg) => showToast('Lưu ý Micro', msg),
      onEnd: () => {
        ui.gameListening = false;
        renderMain();
      },
    });
  });

  // Roadmap & 5-Skill Radar quick actions
  document.getElementById('quick-remind-btn')?.addEventListener('click', () => switchTab('reminders'));
  document.getElementById('jump-vocab-btn')?.addEventListener('click', () => switchTab('vocab'));
  document.getElementById('hero-open-chat-btn')?.addEventListener('click', () => {
    openVoiceCallModal('ev');
  });
  document.getElementById('radar-backup-btn')?.addEventListener('click', () => {
    const dataStr = JSON.stringify(storage.getState(), null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `USpeak-Daily-Backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('💾 Đã tải file sao lưu tiến độ!', 'Anh lưu file này để khôi phục khi đổi điện thoại/trình duyệt nhé.');
  });

  // Gói 1: Full-Screen Voice Call (Car Mode) & Focus Mode toggles
  document.getElementById('open-voice-call-btn')?.addEventListener('click', () => {
    openVoiceCallModal(ui.voiceCallTopic || 'ev');
  });
  document.getElementById('toggle-focus-mode-btn')?.addEventListener('click', () => {
    setFocusMode(!ui.focusMode);
    renderMain();
  });

  // Gói 1: Real-World Ambience & Multi-Voice Listening playback
  document.getElementById('toggle-listen-variety-btn')?.addEventListener('click', () => {
    ui.listenVariety = !ui.listenVariety;
    showToast(
      ui.listenVariety ? '🔀 Đã bật Giọng đa dạng 1.08x!' : 'Đã tắt xoay giọng đa dạng',
      ui.listenVariety ? 'Mỗi lần bấm nghe sẽ xoay giọng Mỹ khác nhau & tăng tốc nhẹ như ngoài đời!' : ''
    );
    renderMain();
  });

  document.getElementById('listen-play-native-btn')?.addEventListener('click', () => {
    const list = getActiveListeningList();
    const drill = list[ui.listenIdx % list.length] || LISTENING_DRILLS[0];
    if (!drill) return;
    const useAmbience = ui.listenAmbience && ui.listenAmbience !== 'quiet';
    if (useAmbience) ambienceEngine.start(ui.listenAmbience);
    const voiceOffset = ui.listenVariety ? ++ui.listenVoiceCycle : 0;
    const rate = ui.listenVariety ? 1.08 : 1.0;
    speechEngine.speak(drill.audioText, {
      rate,
      voiceOffset,
      onEnd: () => {
        if (useAmbience) setTimeout(() => ambienceEngine.stop(), 450);
      },
      onError: () => ambienceEngine.stop(),
    });
  });

  // Gói 2: Pronunciation Studio + AI Real-Audio Phoneme Analyzer + A/B Waveform
  const getStudioTargetText = () => {
    const drills = getActiveEnPhonemeDrills();
    const drill = drills.find((d) => d.id === ui.activeDrillId) || drills[0];
    return ui.activeDrillId === 'custom'
      ? ui.customSentence || 'Hello, I am practicing my American English pronunciation today.'
      : drill.phrases[ui.activePhraseIdx % drill.phrases.length].text;
  };

  const runStudioEvaluation = async (targetText, transcript, alternatives = [], recordingUrl = null) => {
    const res = scorePronunciation(targetText, transcript, alternatives);
    ui.studioScore = res;
    ui.studioRecordingUrl = recordingUrl;
    ui.studioUserEnvelope = null;
    ui.studioAiLoading = true;
    ui.studioAiAudio = null;

    storage.recordActivity({
      xp: res.overall >= 80 ? 20 : 10,
      minutes: 1,
      spokenTurns: 1,
      score: res.overall,
      label: 'Pronunciation Lab',
    });
    storage.recordWeakWords(res);
    storage.recordSkillScore('pronunciation', res.overall);
    storage.completeDailyMission('phoneme', 5, 30);

    const drills = getActiveEnPhonemeDrills();
    const activeDrill = drills.find((d) => d.id === ui.activeDrillId) || drills[0];
    if (res.overall >= 75 && ui.activeDrillId !== 'custom' && activeDrill) {
      const { roundCount } = markPhonemePassed('en', activeDrill.id, ui.activePhraseIdx);
      const nextP = getNextUnpassedPhoneme('en', drills, {
        afterDrillId: activeDrill.id,
        afterPhraseIdx: ui.activePhraseIdx,
      });
      playComboChime(Math.min(6, roundCount));
      if (nextP) {
        showToast(
          `🎉 Đạt ${res.overall}%! Tự qua câu mới...`,
          `${nextP.drill.title} · Câu ${nextP.phraseIdx + 1} (${nextP.totalPassed}/${nextP.totalPhrases} câu đã đạt)`
        );
        clearAutoAdvanceTimer();
        autoAdvanceTimer = setTimeout(() => {
          if (ui.tab !== 'pronunciation' || ui.elsa.activeTool) return;
          ui.activeDrillId = nextP.drill.id;
          ui.activePhraseIdx = nextP.phraseIdx;
          ui.studioScore = null;
          ui.studioRecordingUrl = null;
          ui.studioAiAudio = null;
          ui.studioAiLoading = false;
          renderMain();
        }, 1800);
      }
    }
    renderMain();

    const [envelope, audioB64] = await Promise.all([
      recordingUrl ? extractAudioEnvelope(recordingUrl) : Promise.resolve(null),
      recordingUrl ? speechEngine.getLastRecordingBase64() : Promise.resolve(null),
    ]);

    const geminiApiKey = storage.getState().profile?.geminiApiKey || '';
    const aiRes = await analyzeVoiceAudioWithAI({
      base64Audio: audioB64?.base64 || null,
      mimeType: audioB64?.mimeType || 'audio/webm',
      targetText,
      transcript,
      wordScores: res.words || [],
      overall: res.overall,
      geminiApiKey,
    });

    ui.studioUserEnvelope = envelope;
    ui.studioAiAudio = aiRes;
    ui.studioAiLoading = false;
    storage.recordSkillScore('intonation', aiRes.intonation || res.overall);
    renderMain();
  };

  document.getElementById('studio-next-unpassed-btn')?.addEventListener('click', () => {
    clearAutoAdvanceTimer();
    const drills = getActiveEnPhonemeDrills();
    const curDrill = drills.find((d) => d.id === ui.activeDrillId) || drills[0];
    const nextP = getNextUnpassedPhoneme('en', drills, {
      afterDrillId: curDrill.id,
      afterPhraseIdx: ui.activePhraseIdx,
    });
    if (nextP) {
      ui.activeDrillId = nextP.drill.id;
      ui.activePhraseIdx = nextP.phraseIdx;
      ui.studioScore = null;
      ui.studioRecordingUrl = null;
      ui.studioAiAudio = null;
      ui.studioAiLoading = false;
      renderMain();
    }
  });

  // Draw A/B Waveform Canvas immediately after Pronunciation view renders
  const abCanvas = document.getElementById('studio-ab-canvas');
  if (abCanvas && ui.studioScore) {
    drawABComparisonCanvas(abCanvas, {
      targetText: getStudioTargetText(),
      userEnvelope: ui.studioUserEnvelope,
      overallScore: ui.studioScore.overall,
    });
  }

  document.getElementById('studio-ab-play-btn')?.addEventListener('click', () => {
    const targetText = getStudioTargetText();
    speechEngine.playABCompare(targetText, ui.studioRecordingUrl, {
      onPhase: (phase) => {
        ui.studioAbPhase = phase === 'done' ? 'idle' : phase;
        const btn = document.getElementById('studio-ab-play-btn');
        if (btn) {
          btn.textContent =
            phase === 'native'
              ? '🔊 Đang phát Giọng Mỹ...'
              : phase === 'user'
                ? '🎙 Đang phát Giọng anh...'
                : '🔁 Nghe So sánh A/B (Mỹ ↔ Anh)';
        }
      },
    });
  });

  document.getElementById('apply-custom-sentence-btn')?.addEventListener('click', () => {
    const val = document.getElementById('custom-sentence-input')?.value.trim();
    if (val) {
      ui.customSentence = val;
      ui.studioScore = null;
      ui.studioAiAudio = null;
      ui.studioUserEnvelope = null;
      ui.studioRecordingUrl = null;
      renderMain();
      speechEngine.speak(val);
    }
  });

  document.getElementById('studio-mic-btn')?.addEventListener('click', async () => {
    if (ui.studioListening) {
      speechEngine.stopListening();
      ui.studioListening = false;
      renderMain();
      return;
    }
    const targetText = getStudioTargetText();
    ui.studioListening = true;
    ui.studioInterim = '';
    renderMain();

    const canvas = document.getElementById('studio-waveform');
    await speechEngine.startListening({
      canvas,
      onInterim: (text) => {
        ui.studioInterim = text;
        const stEl = document.getElementById('studio-mic-status');
        if (stEl) stEl.textContent = `Đang nghe: "${text}"`;
      },
      onResult: ({ transcript, alternatives, recordingUrl }) => {
        if (transcript) {
          runStudioEvaluation(targetText, transcript, alternatives, recordingUrl);
        }
      },
      onError: (msg) => {
        showToast('Lưu ý Micro', msg);
      },
      onEnd: () => {
        ui.studioListening = false;
        renderMain();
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
    if (ui.studioKbdOpen) setTimeout(() => document.getElementById('studio-fallback-input')?.focus(), 40);
  });

  document.getElementById('studio-fallback-check')?.addEventListener('click', () => {
    const val = document.getElementById('studio-fallback-input')?.value.trim();
    if (!val) return;
    runStudioEvaluation(getStudioTargetText(), val, [], null);
  });
  document.getElementById('studio-fallback-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = e.currentTarget.value.trim();
      if (val) runStudioEvaluation(getStudioTargetText(), val, [], null);
    }
  });

  // Gói 3: Instant 3-Min Executive Meeting Prep handlers
  const triggerGenerateMeetingPrep = async (briefOverride = null) => {
    const inputEl = document.getElementById('meeting-brief-input');
    const brief = String(briefOverride ?? inputEl?.value ?? ui.meetingBriefInput ?? '').trim();
    if (!brief) {
      showToast('Chưa có nội dung cuộc họp', 'Anh nhập 1 dòng mô tả cuộc họp ngày mai hoặc bấm 1 chủ đề mẫu phía trên nhé!');
      inputEl?.focus();
      return;
    }
    ui.meetingBriefInput = brief;
    ui.meetingPrepLoading = true;
    renderMain();
    try {
      const geminiApiKey = storage.getState().profile?.geminiApiKey || '';
      const pack = await generateMeetingPrepPack(brief, geminiApiKey);
      storage.saveMeetingPrep(pack);
      ui.meetingPrepActive = pack;
      ui.meetingRpIdx = 0;
      ui.meetingRpFeedback = null;
      ui.meetingRpInterim = '';
      showToast('⚡ Đã dựng xong bài họp cấp tốc 3 phút!', 'Nghe 5 cụm từ vàng rồi vào đóng vai tập dượt ngay nhé anh!');
    } catch (err) {
      showToast('Không tạo được bài họp', err?.message || 'Thử lại nhé anh.');
    } finally {
      ui.meetingPrepLoading = false;
      renderMain();
    }
  };

  document.getElementById('generate-meeting-prep-btn')?.addEventListener('click', () => {
    triggerGenerateMeetingPrep();
  });

  document.getElementById('meeting-brief-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      triggerGenerateMeetingPrep();
    }
  });

  document.getElementById('meeting-prep-clear-btn')?.addEventListener('click', () => {
    ui.meetingPrepActive = null;
    ui.meetingRpFeedback = null;
    renderMain();
  });

  const advanceMeetingTurn = (delta) => {
    const pack = ui.meetingPrepActive;
    if (!pack?.roleplay?.length) return;
    ui.meetingRpIdx = (ui.meetingRpIdx + delta + pack.roleplay.length) % pack.roleplay.length;
    ui.meetingRpFeedback = null;
    ui.meetingRpInterim = '';
    renderMain();
    const nextTurn = pack.roleplay[ui.meetingRpIdx];
    if (nextTurn?.partnerEn) setTimeout(() => speechEngine.speak(nextTurn.partnerEn), 220);
  };

  document.getElementById('meeting-rp-prev')?.addEventListener('click', () => advanceMeetingTurn(-1));
  document.getElementById('meeting-rp-next')?.addEventListener('click', () => advanceMeetingTurn(1));
  document.getElementById('meeting-rp-next-after')?.addEventListener('click', () => advanceMeetingTurn(1));

  const evaluateMeetingReply = (text) => {
    const clean = String(text || '').trim();
    const pack = ui.meetingPrepActive;
    if (!clean || !pack?.roleplay?.length) return;
    const turn = pack.roleplay[ui.meetingRpIdx % pack.roleplay.length];
    const scoreObj = scoreOpenSpeech(clean, turn.sampleEn || '');
    const correction = analyzeTeacherCorrectionOffline(clean, turn.sampleEn || '');
    ui.meetingRpFeedback = {
      overall: scoreObj.overall,
      transcript: clean,
      correction,
    };
    ui.meetingRpInterim = '';
    storage.recordActivity({ xp: 20, minutes: 1, spokenTurns: 1, score: scoreObj.overall, label: 'Meeting Prep' });
    storage.recordSkillScore('fluency', scoreObj.overall);
    storage.recordSkillScore('execVocab', Math.min(98, scoreObj.overall + 5));
    renderMain();
    if (turn.sampleEn) setTimeout(() => speechEngine.speak(turn.sampleEn), 300);
  };

  document.getElementById('meeting-rp-submit')?.addEventListener('click', () => {
    const val = document.getElementById('meeting-rp-input')?.value.trim();
    if (val) evaluateMeetingReply(val);
  });

  document.getElementById('meeting-rp-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = e.target.value.trim();
      if (val) evaluateMeetingReply(val);
    }
  });

  document.getElementById('meeting-rp-mic-btn')?.addEventListener('click', async () => {
    if (ui.meetingRpListening) {
      speechEngine.stopListening();
      ui.meetingRpListening = false;
      renderMain();
      return;
    }
    ui.meetingRpListening = true;
    ui.meetingRpInterim = '';
    renderMain();
    const canvas = document.getElementById('meeting-rp-waveform');
    await speechEngine.startListening({
      canvas,
      onInterim: (text) => {
        ui.meetingRpInterim = text;
        const stEl = document.getElementById('meeting-rp-status');
        if (stEl) stEl.textContent = `Đang nghe: "${text}"`;
      },
      onResult: ({ transcript }) => {
        if (transcript) evaluateMeetingReply(transcript);
      },
      onError: (msg) => showToast('Lưu ý Micro', msg),
      onEnd: () => {
        ui.meetingRpListening = false;
        renderMain();
      },
    });
  });

  // Speaking Reflex Gym handlers
  document.getElementById('reflex-prev-btn')?.addEventListener('click', () => {
    const list = getActiveReflexList();
    ui.reflexIdx = (ui.reflexIdx - 1 + list.length) % list.length;
    ui.reflexResult = null;
    ui.reflexRecordingUrl = null;
    ui.reflexInterim = '';
    renderMain();
    speechEngine.speak(list[ui.reflexIdx].coachAsk);
  });

  document.getElementById('reflex-next-btn')?.addEventListener('click', () => {
    const list = getActiveReflexList();
    ui.reflexIdx = (ui.reflexIdx + 1) % list.length;
    ui.reflexResult = null;
    ui.reflexRecordingUrl = null;
    ui.reflexInterim = '';
    renderMain();
    speechEngine.speak(list[ui.reflexIdx].coachAsk);
  });

  document.getElementById('reflex-reveal-btn')?.addEventListener('click', () => {
    const list = getActiveReflexList();
    const prompt = list[ui.reflexIdx % list.length];
    ui.reflexResult = {
      overall: 85,
      verdict: 'Nghe 2 câu mẫu rồi bấm Micro đọc lại thành phản xạ nhé!',
      bestTranscript: '(Xem mẫu trước khi nói)',
    };
    renderMain();
    if (prompt) speechEngine.speak(prompt.modelNative);
  });

  document.getElementById('reflex-text-submit')?.addEventListener('click', () => {
    const inp = document.getElementById('reflex-text-input');
    if (inp && inp.value.trim()) evaluateReflexResponse(inp.value.trim());
  });

  document.getElementById('reflex-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      evaluateReflexResponse(e.target.value.trim());
    }
  });

  document.getElementById('reflex-mic-btn')?.addEventListener('click', async () => {
    if (ui.reflexListening) {
      speechEngine.stopListening();
      ui.reflexListening = false;
      renderMain();
      return;
    }
    ui.reflexListening = true;
    ui.reflexInterim = '';
    renderMain();

    const canvas = document.getElementById('reflex-waveform');
    await speechEngine.startListening({
      canvas,
      onInterim: (text) => {
        ui.reflexInterim = text;
        const stEl = document.getElementById('reflex-mic-status');
        if (stEl) stEl.textContent = `Đang nghe anh nói: "${text}"`;
      },
      onResult: ({ transcript, recordingUrl }) => {
        if (transcript) evaluateReflexResponse(transcript, recordingUrl);
      },
      onError: (msg) => showToast('Lưu ý Micro', msg),
      onEnd: () => {
        ui.reflexListening = false;
        renderMain();
      },
    });
  });

  // Conversation Coach handlers
  document.getElementById('back-scenarios-btn')?.addEventListener('click', () => {
    speechEngine.stopSpeaking();
    speechEngine.stopListening();
    ui.chatListening = false;
    ui.activeScenarioId = null;
    renderMain();
  });
  document.getElementById('back-scenarios-finish-btn')?.addEventListener('click', () => {
    speechEngine.stopSpeaking();
    speechEngine.stopListening();
    ui.chatListening = false;
    const pool = CONVERSATION_SCENARIOS.filter((s) => s.mode !== 'freetalk' && s.id !== ui.activeScenarioId);
    const nextSc =
      getNextUnpassedScenario('en', pool, { afterId: ui.activeScenarioId })?.scenario ||
      pickNextUnpassedScenario(CONVERSATION_SCENARIOS, [], ui.activeScenarioId);
    if (nextSc?.id && nextSc.id !== ui.activeScenarioId) {
      startScenario(nextSc.id);
      showToast('🚀 Đã chuyển tình huống mới!', nextSc.title);
      return;
    }
    ui.activeScenarioId = null;
    renderMain();
  });
  document.getElementById('restart-chat-btn')?.addEventListener('click', () => {
    startScenario(ui.activeScenarioId, {
      excludeOpenerIds: ui.chatActiveOpenerId ? [ui.chatActiveOpenerId] : [],
    });
  });
  document.getElementById('restart-chat-finish-btn')?.addEventListener('click', () => startScenario(ui.activeScenarioId));
  document.getElementById('chat-next-topic-btn')?.addEventListener('click', () => {
    const sc = CONVERSATION_SCENARIOS.find((s) => s.id === ui.activeScenarioId);
    if (!sc) return;
    if (sc.mode === 'freetalk') {
      startScenario(sc.id, {
        excludeOpenerIds: ui.chatActiveOpenerId ? [ui.chatActiveOpenerId] : [],
      });
      showToast('🔀 Đã đổi chủ đề mới!', 'Tự động bỏ qua các câu anh đã đạt trước đó.');
    } else {
      const pool = CONVERSATION_SCENARIOS.filter((s) => s.mode !== 'freetalk' && s.id !== sc.id);
      const nextSc =
        getNextUnpassedScenario('en', pool, { afterId: sc.id })?.scenario ||
        pickNextUnpassedScenario(CONVERSATION_SCENARIOS, [], sc.id);
      if (nextSc?.id) {
        startScenario(nextSc.id);
        showToast('🔀 Đã chuyển tình huống mới!', nextSc.title);
      }
    }
  });
  document.getElementById('toggle-vi-chat-btn')?.addEventListener('click', () => {
    ui.chatShowVi = !ui.chatShowVi;
    renderMain();
    scrollChatBottom();
  });
  document.querySelectorAll('[data-toggle-chat-vi]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.chatShowVi = !ui.chatShowVi;
      renderMain();
      scrollChatBottom();
    });
  });
  document.getElementById('chat-toggle-hint-btn')?.addEventListener('click', () => {
    ui.chatHintOpen = !ui.chatHintOpen;
    renderMain();
    scrollChatBottom();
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
    scrollChatBottom();
    if (ui.chatKbdOpen) setTimeout(() => document.getElementById('chat-text-input')?.focus(), 40);
  });
  document.getElementById('toggle-handsfree-btn')?.addEventListener('click', () => {
    const cur = storage.getState().profile.handsFreeCall !== false;
    storage.updateProfile({ handsFreeCall: !cur });
    renderMain();
    showToast(
      !cur ? '📞 Đã bật chế độ Gọi rảnh tay!' : 'Đã tắt tự bật Micro',
      !cur ? 'Sau khi Emma nói xong, Micro sẽ tự bật để anh trả lời liền mạch.' : 'Anh tự bấm nút Micro khi muốn nói.'
    );
  });

  document.getElementById('chat-send-btn')?.addEventListener('click', () => {
    const inp = document.getElementById('chat-text-input');
    if (inp && inp.value.trim()) handleUserChatSubmit(inp.value.trim());
  });

  document.getElementById('chat-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      handleUserChatSubmit(e.target.value.trim());
    }
  });

  document.getElementById('chat-mic-btn')?.addEventListener('click', async () => {
    if (ui.chatListening) {
      speechEngine.stopListening();
      ui.chatListening = false;
      renderMain();
      return;
    }
    await startChatMic();
  });

  document.getElementById('chat-inline-gemini-save')?.addEventListener('click', () => {
    const val = document.getElementById('chat-inline-gemini-input')?.value?.trim();
    if (!val) {
      showToast('Chưa có mã AI', 'Anh dán mã Gemini API Key (bắt đầu bằng AIza...) vào ô rồi bấm Lưu nhé!');
      return;
    }
    storage.updateProfile({ geminiApiKey: val });
    renderMain();
    showToast('✨ Đã bật AI Người thật 100%!', 'Từ câu tiếp theo Emma sẽ ứng biến tự nhiên như người Mỹ thật!');
  });

  // Vocab handlers
  document.getElementById('flip-vocab-btn')?.addEventListener('click', () => {
    ui.vocabFlipped = true;
    renderMain();
  });

  document.getElementById('vocab-speak-check-btn')?.addEventListener('click', async () => {
    if (ui.vocabListening) {
      speechEngine.stopListening();
      ui.vocabListening = false;
      renderMain();
      return;
    }
    const allVocab = storage.getAllVocab();
    const q = String(ui.vocabSearch || '').trim().toLowerCase();
    const list = q
      ? allVocab.filter(
          (w) =>
            (w.word || '').toLowerCase().includes(q) ||
            (w.vi || '').toLowerCase().includes(q) ||
            (w.topic || '').toLowerCase().includes(q) ||
            (w.example || '').toLowerCase().includes(q)
        )
      : ui.vocabFilter === 'due'
        ? allVocab.filter((w) => w.isDue)
        : ui.vocabFilter === 'ev-exec'
          ? allVocab.filter((w) => w.category === 'ev-exec')
          : ui.vocabFilter === 'learning'
            ? allVocab.filter((w) => w.status === 'learning')
            : ui.vocabFilter === 'mastered'
              ? allVocab.filter((w) => w.status === 'mastered')
              : allVocab;
    const safeIdx = list.length ? ((ui.vocabCardIdx % list.length) + list.length) % list.length : 0;
    const card = list[safeIdx];
    if (!card) return;

    ui.vocabListening = true;
    renderMain();

    await speechEngine.startListening({
      onResult: ({ transcript, alternatives }) => {
        const res = scorePronunciation(card.word, transcript, alternatives);
        ui.vocabSpeakScore = res;
        ui.vocabFlipped = true;
        storage.recordActivity({ xp: 10, minutes: 0.5, score: res.overall, label: `Vocab ${card.word}` });
      },
      onError: (msg) => showToast('Lưu ý Micro', msg),
      onEnd: () => {
        ui.vocabListening = false;
        renderMain();
      },
    });
  });

  document.getElementById('vocab-search-input')?.addEventListener('input', (e) => {
    const pos = e.target.selectionStart || 0;
    ui.vocabSearch = e.target.value;
    ui.vocabCardIdx = 0;
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    renderMain();
    const inp = document.getElementById('vocab-search-input');
    if (inp) {
      inp.focus();
      try { inp.setSelectionRange(pos, pos); } catch (_) {}
    }
  });

  document.getElementById('toggle-radar-btn')?.addEventListener('click', () => {
    ui.radarExpanded = !ui.radarExpanded;
    renderMain();
  });

  document.getElementById('toggle-add-vocab-btn')?.addEventListener('click', () => {
    ui.vocabAddOpen = !ui.vocabAddOpen;
    renderMain();
    if (ui.vocabAddOpen) {
      setTimeout(() => document.getElementById('new-word')?.focus(), 40);
    }
  });

  document.getElementById('close-add-vocab-btn')?.addEventListener('click', () => {
    ui.vocabAddOpen = false;
    renderMain();
  });

  document.getElementById('vocab-prev-btn')?.addEventListener('click', () => {
    ui.vocabCardIdx -= 1;
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    renderMain();
  });

  document.getElementById('vocab-next-btn')?.addEventListener('click', () => {
    ui.vocabCardIdx += 1;
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    renderMain();
  });

  document.getElementById('vocab-search-clear-btn')?.addEventListener('click', () => {
    ui.vocabSearch = '';
    ui.vocabCardIdx = 0;
    renderMain();
  });

  document.getElementById('add-vocab-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const word = document.getElementById('new-word').value.trim();
    const vi = document.getElementById('new-vi').value.trim();
    const ipa = document.getElementById('new-ipa').value.trim();
    const example = document.getElementById('new-example').value.trim();
    if (!word || !vi) return;
    storage.addCustomWord({ word, vi, ipa, example });
    ui.vocabFilter = 'due';
    ui.vocabCardIdx = 0;
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    ui.vocabAddOpen = false;
    renderMain();
    showToast('Đã thêm từ vựng mới!', `"${word}" đã sẵn sàng luyện phát âm giọng Mỹ.`);
    speechEngine.speak(word);
  });

  // Reminders, Alarm Clock & Email Settings handlers
  const collectReminderForm = () => {
    const morningTime = document.getElementById('rem-morning-time')?.value || '07:30';
    const eveningTime = document.getElementById('rem-evening-time')?.value || '21:00';
    const morningEnabled = Boolean(document.getElementById('rem-morning-enabled')?.checked ?? true);
    const eveningEnabled = Boolean(document.getElementById('rem-evening-enabled')?.checked ?? true);
    const alarmSoundEnabled = Boolean(document.getElementById('rem-sound-toggle')?.checked ?? true);
    const email = (document.getElementById('rem-email-input')?.value || '').trim();
    const emailEnabled = Boolean(document.getElementById('rem-email-enabled')?.checked ?? true);
    const webhookInput = document.getElementById('rem-webhook-url');
    const patch = {
      morningTime,
      eveningTime,
      morningEnabled,
      eveningEnabled,
      alarmSoundEnabled,
      email,
      emailEnabled,
      enabled: morningEnabled || eveningEnabled,
    };
    if (webhookInput) patch.emailWebhookUrl = webhookInput.value.trim();
    return patch;
  };

  document.getElementById('save-reminders-btn')?.addEventListener('click', () => {
    const patch = collectReminderForm();
    if (patch.email && !isValidEmail(patch.email)) {
      ui.emailStatus = { type: 'err', text: 'Địa chỉ Email chưa đúng định dạng (vd: ten@gmail.com). Anh kiểm tra lại nhé!' };
      renderMain();
      return;
    }
    storage.updateReminders(patch);
    ui.emailStatus = patch.email
      ? { type: 'ok', text: `✓ Đã lưu Email nhận báo thức: ${patch.email}. Anh có thể bấm "Gửi Email nhắc học thử ngay" để kiểm tra hộp thư!` }
      : null;
    const mailNote = patch.email ? ` · Email: ${patch.email}` : '';
    showToast('Đã lưu lịch báo thức & Email!', `Sáng ${patch.morningTime} · Tối ${patch.eveningTime}${mailNote}`);
    renderMain();
  });

  document.getElementById('test-alarm-ring-btn')?.addEventListener('click', () => {
    const patch = collectReminderForm();
    storage.updateReminders(patch);
    reminderEngine.triggerAlarm({
      slotId: 'test',
      timeStr: patch.morningTime || '07:30',
      label: 'Báo thức thử — Đến giờ luyện giọng Mỹ cùng Coach Emma!',
      isTest: true,
      autoSendEmail: false,
    });
  });

  document.getElementById('send-test-email-btn')?.addEventListener('click', async () => {
    const patch = collectReminderForm();
    if (!isValidEmail(patch.email)) {
      ui.emailStatus = {
        type: 'err',
        text: 'Anh vui lòng nhập địa chỉ Email hợp lệ vào ô trên trước khi bấm gửi nhắc học nhé!',
      };
      renderMain();
      document.getElementById('rem-email-input')?.focus();
      return;
    }
    storage.updateReminders(patch);
    ui.emailSending = true;
    ui.emailStatus = { type: 'warn', text: `⏳ Đang gửi Email báo thức học tiếng Anh tới ${patch.email}...` };
    renderMain();

    const result = await reminderEngine.sendEmailReminder({
      email: patch.email,
      slotLabel: `Báo thức học hằng ngày (${patch.morningTime} sáng & ${patch.eveningTime} tối)`,
      timeStr: patch.morningTime,
      isTest: true,
    });

    ui.emailSending = false;
    ui.emailStatus = {
      type: result.ok ? (result.needsActivation ? 'warn' : 'ok') : 'err',
      text: result.message,
    };
    showToast(result.ok ? 'Đã gửi lệnh báo thức về Email!' : 'Chưa gửi được Email', result.message);
    renderMain();
  });

  document.getElementById('gcal-morning-btn')?.addEventListener('click', () => {
    storage.updateReminders(collectReminderForm());
    const url = reminderEngine.buildGoogleCalendarUrl('morning');
    window.open(url, '_blank', 'noopener');
    showToast('Đang mở Google Calendar (Lịch Sáng)', 'Anh bấm Lưu (Save) và bật thông báo Email + Thông báo để Google tự nhắc mỗi sáng nhé!');
  });

  document.getElementById('gcal-evening-btn')?.addEventListener('click', () => {
    storage.updateReminders(collectReminderForm());
    const url = reminderEngine.buildGoogleCalendarUrl('evening');
    window.open(url, '_blank', 'noopener');
    showToast('Đang mở Google Calendar (Lịch Tối)', 'Anh bấm Lưu (Save) để Google Calendar tự gửi Email & reo chuông mỗi tối nhé!');
  });

  document.getElementById('download-ics-btn')?.addEventListener('click', () => {
    const patch = collectReminderForm();
    storage.updateReminders(patch);
    reminderEngine.downloadCalendarICS();
    const ctx = reminderEngine.getDeviceNotificationContext();
    showToast(
      ctx.isIOS ? '📲 Đã tạo lịch báo thức iPhone (.ics)!' : '📲 Đã tải file lịch báo thức (.ics)!',
      ctx.isIOS
        ? `Bấm "Tải về" → chạm file vừa tải → bấm "Thêm tất cả" để iPhone nổ thông báo màn hình khóa lúc ${patch.morningTime} & ${patch.eveningTime}!`
        : `Mở file vừa tải để thêm báo thức màn hình khóa hằng ngày (${patch.morningTime} & ${patch.eveningTime}) vào Lịch trên máy.`
    );
  });

  document.getElementById('copy-gas-btn')?.addEventListener('click', async () => {
    const patch = collectReminderForm();
    if (patch.email && isValidEmail(patch.email)) {
      storage.updateReminders(patch);
    }
    const code = reminderEngine.generateGoogleAppsScriptCode();
    try {
      await navigator.clipboard.writeText(code);
      showToast('Đã copy mã Google Apps Script!', 'Anh dán vào script.google.com rồi bấm Chạy hàm setupUSpeakDailyAlarm nhé!');
    } catch (_) {
      const pre = document.getElementById('gas-script-code');
      if (pre) {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      showToast('Đã bôi đen đoạn mã!', 'Anh bấm Ctrl+C / Cmd+C để copy nhé.');
    }
  });

  document.getElementById('save-webhook-btn')?.addEventListener('click', () => {
    const url = (document.getElementById('rem-webhook-url')?.value || '').trim();
    if (url && !url.startsWith('https://')) {
      showToast('URL chưa hợp lệ', 'URL Web App của Google Apps Script phải bắt đầu bằng https://');
      return;
    }
    storage.updateReminders({ ...collectReminderForm(), emailWebhookUrl: url });
    showToast(url ? 'Đã lưu URL Gmail Webhook!' : 'Đã xóa URL Webhook (chuyển về gửi mặc định)');
    renderMain();
  });

  document.getElementById('enable-browser-notif-btn')?.addEventListener('click', async () => {
    const res = await reminderEngine.sendTestSystemNotification();
    if (res.ok) {
      showToast(
        '🔔 Đã gửi thông báo ra màn hình máy!',
        'Anh kiểm tra thanh thông báo hệ thống trên điện thoại / máy tính vừa hiện lên nhé! Để 100% báo kể cả khi tắt hẳn app, anh cài thêm nút cam Lịch iPhone.'
      );
    } else if (res.reason === 'ios-safari-needs-homescreen') {
      const guide = document.querySelector('.ios-pwa-guide');
      if (guide) {
        guide.open = true;
        guide.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast(
        'iPhone Safari chặn thông báo web!',
        'Anh bấm Chia sẻ (⬆️) → Thêm vào Màn hình chính, HOẶC bấm nút cam "Cài Báo thức vào Màn hình khóa iPhone (.ics)" ở ngay trên để báo 100% kể cả khi khóa máy!'
      );
    } else if (res.reason === 'unsupported') {
      showToast(
        'Trình duyệt chưa hỗ trợ thông báo web',
        'Anh bấm nút cam "Cài Báo thức vào Màn hình khóa iPhone / Lịch máy (.ics)" để máy tự nổ thông báo & chuông đúng giờ nhé!'
      );
    } else {
      showToast(
        'Máy đang chặn quyền thông báo cho trang này',
        'Anh bật lại Thông báo trong Cài đặt trình duyệt, hoặc bấm nút cam cài vào Lịch máy (.ics) để báo ngoài màn hình khóa!'
      );
    }
    renderMain();
  });

  document.getElementById('us-voice-select')?.addEventListener('change', (e) => {
    speechEngine.setVoiceByName(e.target.value);
    storage.updateProfile({ preferredVoice: e.target.value });
    syncShellMeta();
    renderMain();
    speechEngine.speak("Hey! I'm Emma, your American English speaking coach. Ready to practice?");
  });

  document.getElementById('voice-rate-slider')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    const label = document.getElementById('voice-rate-val');
    if (label) label.textContent = `${val.toFixed(2)}x`;
    speechEngine.setProsody({ rate: val });
    storage.updateProfile({ speechRate: val });
  });

  document.getElementById('voice-pitch-slider')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    const label = document.getElementById('voice-pitch-val');
    if (label) label.textContent = val.toFixed(2);
    speechEngine.setProsody({ pitch: val });
    storage.updateProfile({ speechPitch: val });
  });

  document.getElementById('native-word-audio-toggle')?.addEventListener('change', (e) => {
    const checked = Boolean(e.target.checked);
    speechEngine.setProsody({ useNativeWordAudio: checked });
    storage.updateProfile({ useNativeWordAudio: checked });
    showToast(checked ? 'Đã bật âm thanh người Mỹ thật cho từ vựng' : 'Đã tắt thu âm từ điển, dùng giọng hệ thống');
  });

  document.getElementById('save-ai-tts-btn')?.addEventListener('click', () => {
    const aiTtsProvider = document.getElementById('ai-tts-provider')?.value || 'browser';
    const aiTtsVoice = document.getElementById('ai-tts-voice')?.value || 'sage';
    const aiTtsApiKey = document.getElementById('ai-tts-key')?.value.trim() || '';
    storage.updateProfile({ aiTtsProvider, aiTtsVoice, aiTtsApiKey });
    syncSpeechEngineFromStorage();
    syncShellMeta();
    renderMain();
    const msg =
      aiTtsProvider === 'gemini'
        ? 'Đang bật Gemini 2.5 Studio Audio (nhớ điền Gemini API Key phía dưới nhé!).'
        : aiTtsProvider === 'openai' && aiTtsApiKey
          ? `Đang dùng OpenAI Studio HD (${aiTtsVoice}).`
          : 'Đang dùng giọng Mỹ trầm ấm miễn phí của thiết bị.';
    showToast('🎙 Đã lưu cài đặt giọng AI!', msg);
    speechEngine.speak("Hi! Take a deep breath and relax. Let's practice smooth, warm American English together today.");
  });

  document.getElementById('audition-voice-btn')?.addEventListener('click', () => {
    speechEngine.speak("Hi! Take a deep breath and relax. Let's practice smooth, warm American English together today.");
  });

  document.getElementById('audition-slow-btn')?.addEventListener('click', () => {
    speechEngine.speakSlow("Hey there! Let's practice clear, natural American English together every day.");
  });

  document.getElementById('save-profile-btn')?.addEventListener('click', () => {
    const name = document.getElementById('profile-name-input')?.value.trim() || 'Anh Đức';
    const dailyGoalMin = Number(document.getElementById('daily-goal-select')?.value) || 15;
    storage.updateProfile({ name, dailyGoalMin });
    showToast('Đã lưu hồ sơ!', `Mục tiêu hằng ngày: ${dailyGoalMin} phút.`);
    renderMain();
  });

  document.getElementById('export-progress-btn')?.addEventListener('click', () => {
    const blob = new Blob([storage.exportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uspeak-daily-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Đã tải file sao lưu tiến độ!');
  });

  document.getElementById('import-progress-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        storage.importJSON(String(reader.result));
        showToast('Khôi phục tiến độ thành công!');
        renderMain();
      } catch (err) {
        showToast('Lỗi khôi phục', err.message);
      }
    };
    reader.readAsText(file);
  });
  bindDailyUpgradeHandlers();
}

let radioTimerId = null;

function stopDriveRadio() {
  ui.radioPlaying = false;
  ui.radioStepText = '';
  if (radioTimerId) {
    clearTimeout(radioTimerId);
    radioTimerId = null;
  }
  speechEngine.stopSpeaking();
}

function playNextRadioCycle() {
  if (!ui.radioPlaying) return;
  const all = getEffectiveListeningDrills();
  const list = ui.radioPack === 'all' ? all : all.filter((d) => d.pack === ui.radioPack);
  const item = list[ui.radioIdx % Math.max(1, list.length)] || all[0];
  if (!item) return;

  ui.radioStepText = '1/3 · Đọc giọng Mỹ chuẩn (1.0x)...';
  renderMain();
  speechEngine.speak(item.audioText, {
    rate: 1.0,
    onEnd: () => {
      if (!ui.radioPlaying) return;
      ui.radioStepText = '2/3 · Dừng 3 giây cho anh nhại theo...';
      renderMain();
      radioTimerId = setTimeout(() => {
        if (!ui.radioPlaying) return;
        ui.radioStepText = '3/3 · Đọc chậm tách nối âm (0.76x)...';
        renderMain();
        speechEngine.speak(item.audioText, {
          rate: 0.76,
          onEnd: () => {
            if (!ui.radioPlaying) return;
            radioTimerId = setTimeout(() => {
              if (!ui.radioPlaying) return;
              ui.radioIdx += 1;
              playNextRadioCycle();
            }, 1400);
          },
        });
      }, 3000);
    },
  });
}

function bindDailyUpgradeHandlers() {
  // Day 0: Warmup 60s Mistake Loop
  const gradeWarmup = (transcript, alternatives = []) => {
    const drills = buildPersonalWarmupDrills(storage);
    const cur = drills[ui.warmupIdx % drills.length];
    if (!cur) return;
    const res = scorePronunciation(cur.sentence, transcript, alternatives);
    ui.warmupScore = res;
    ui.warmupInterim = '';
    if (res.overall >= 85 && !ui.warmupCleared.includes(cur.id)) {
      ui.warmupCleared.push(cur.id);
      playPassFanfare();
      showToast('🎉 Đã diệt lỗi thành công!', `Đạt ${res.overall}% cho "${cur.word}"!`);
    }
    storage.recordActivity({ xp: 15, minutes: 1, spokenTurns: 1, score: res.overall, label: '60s Mistake Warmup' });
    renderMain();
  };

  document.getElementById('warmup-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('warmup-text-input')?.value?.trim();
    if (val) gradeWarmup(val, [val]);
  });

  document.getElementById('warmup-next-btn')?.addEventListener('click', () => {
    ui.warmupIdx += 1;
    ui.warmupScore = null;
    ui.warmupInterim = '';
    renderMain();
  });

  document.getElementById('warmup-mic-btn')?.addEventListener('click', async () => {
    if (ui.warmupListening) {
      speechEngine.stopListening();
      ui.warmupListening = false;
      renderMain();
      return;
    }
    ui.warmupListening = true;
    ui.warmupInterim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('warmup-waveform'),
      onInterim: (txt) => {
        ui.warmupInterim = txt;
      },
      onResult: ({ transcript, alternatives }) => {
        ui.warmupListening = false;
        if (transcript) gradeWarmup(transcript, alternatives);
        else renderMain();
      },
      onError: (msg) => {
        ui.warmupListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });

  // Day 1: 2-Second Zero-Hesitation Drill
  const gradeR2 = (transcript) => {
    const latencyMs = ui.r2StartTs ? Math.max(800, Date.now() - ui.r2StartTs) : 2000;
    ui.r2Result = evaluateZeroHesitation(transcript, latencyMs);
    ui.r2Interim = '';
    storage.recordActivity({ xp: 18, minutes: 1, spokenTurns: 1, score: ui.r2Result.score, label: '2s Reflex' });
    if (ui.r2Result.score >= 80) playPassFanfare();
    renderMain();
  };

  document.getElementById('r2-prev-btn')?.addEventListener('click', () => {
    ui.r2Idx = (ui.r2Idx - 1 + TWO_SECOND_CHALLENGES.length) % TWO_SECOND_CHALLENGES.length;
    ui.r2Result = null;
    renderMain();
  });
  document.getElementById('r2-next-btn')?.addEventListener('click', () => {
    ui.r2Idx = (ui.r2Idx + 1) % TWO_SECOND_CHALLENGES.length;
    ui.r2Result = null;
    renderMain();
  });
  document.getElementById('r2-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('r2-text-input')?.value?.trim();
    if (val) gradeR2(val);
  });
  document.getElementById('r2-mic-btn')?.addEventListener('click', async () => {
    if (ui.r2Listening) {
      speechEngine.stopListening();
      ui.r2Listening = false;
      renderMain();
      return;
    }
    ui.r2Listening = true;
    ui.r2StartTs = Date.now();
    ui.r2Interim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('r2-waveform'),
      onInterim: (txt) => {
        ui.r2Interim = txt;
      },
      onResult: ({ transcript }) => {
        ui.r2Listening = false;
        if (transcript) gradeR2(transcript);
        else renderMain();
      },
      onError: (msg) => {
        ui.r2Listening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });

  // Day 2: 60s Daily Voice Diary
  const submitDiary = (raw) => {
    const res = upgradeVoiceDiaryEntry(raw);
    ui.diaryResult = res;
    ui.diaryInterim = '';
    saveDiaryEntry(res);
    storage.recordActivity({ xp: 25, minutes: 2, spokenTurns: 2, score: 88, label: '60s Voice Diary' });
    playPassFanfare();
    showToast('🎙 Đã lưu & nâng cấp Nhật ký nói!', 'Nghe 2 bản chuẩn Mỹ bên dưới nhé anh.');
    renderMain();
  };

  document.getElementById('diary-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('diary-text-input')?.value?.trim();
    if (val) submitDiary(val);
  });
  document.getElementById('diary-mic-btn')?.addEventListener('click', async () => {
    if (ui.diaryListening) {
      speechEngine.stopListening();
      ui.diaryListening = false;
      renderMain();
      return;
    }
    ui.diaryListening = true;
    ui.diaryInterim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('diary-waveform'),
      onInterim: (txt) => {
        ui.diaryInterim = txt;
      },
      onResult: ({ transcript }) => {
        ui.diaryListening = false;
        if (transcript) submitDiary(transcript);
        else renderMain();
      },
      onError: (msg) => {
        ui.diaryListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });

  // Day 3: 10-Min Drive Radio
  document.getElementById('radio-toggle-btn')?.addEventListener('click', () => {
    if (ui.radioPlaying) {
      stopDriveRadio();
      renderMain();
    } else {
      ui.radioPlaying = true;
      playNextRadioCycle();
    }
  });
  document.getElementById('radio-next-btn')?.addEventListener('click', () => {
    const wasPlaying = ui.radioPlaying;
    stopDriveRadio();
    ui.radioIdx += 1;
    if (wasPlaying) {
      ui.radioPlaying = true;
      playNextRadioCycle();
    } else {
      renderMain();
    }
  });

  // Day 4: Vietnamese -> 3 US Tones
  const runVi2Us = async (textVal) => {
    const clean = String(textVal || '').trim();
    if (!clean) return;
    ui.vi2usInput = clean;
    ui.vi2usLoading = true;
    renderMain();
    const key = storage.getState().profile?.geminiApiKey || '';
    ui.vi2usResult = await convertVietnameseWithAIOrOffline(clean, key);
    ui.vi2usLoading = false;
    renderMain();
  };
  document.getElementById('vi2us-input')?.addEventListener('input', (e) => {
    ui.vi2usInput = e.target.value;
  });
  document.getElementById('vi2us-convert-btn')?.addEventListener('click', () => {
    runVi2Us(document.getElementById('vi2us-input')?.value || ui.vi2usInput);
  });

  // Day 5: Tough Q&A Pressure Simulator
  const gradePqa = (transcript) => {
    const rd = PRESSURE_QA_ROUNDS[ui.pqaIdx % PRESSURE_QA_ROUNDS.length];
    const evalObj = scoreOpenSpeech(transcript, [rd.sampleEn]);
    const correction = analyzeTeacherCorrectionOffline(transcript, rd.sampleEn);
    ui.pqaFeedback = { overall: evalObj.overall, transcript, correction };
    ui.pqaInterim = '';
    storage.recordActivity({ xp: 25, minutes: 2, spokenTurns: 1, score: evalObj.overall, label: 'Pressure Q&A' });
    if (evalObj.overall >= 80) playPassFanfare();
    renderMain();
  };
  document.getElementById('pqa-prev-btn')?.addEventListener('click', () => {
    ui.pqaIdx = (ui.pqaIdx - 1 + PRESSURE_QA_ROUNDS.length) % PRESSURE_QA_ROUNDS.length;
    ui.pqaFeedback = null;
    renderMain();
  });
  document.getElementById('pqa-next-btn')?.addEventListener('click', () => {
    ui.pqaIdx = (ui.pqaIdx + 1) % PRESSURE_QA_ROUNDS.length;
    ui.pqaFeedback = null;
    renderMain();
  });
  document.getElementById('pqa-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('pqa-text-input')?.value?.trim();
    if (val) gradePqa(val);
  });
  document.getElementById('pqa-mic-btn')?.addEventListener('click', async () => {
    if (ui.pqaListening) {
      speechEngine.stopListening();
      ui.pqaListening = false;
      renderMain();
      return;
    }
    ui.pqaListening = true;
    ui.pqaInterim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('pqa-waveform'),
      onInterim: (txt) => {
        ui.pqaInterim = txt;
      },
      onResult: ({ transcript }) => {
        ui.pqaListening = false;
        if (transcript) gradePqa(transcript);
        else renderMain();
      },
      onError: (msg) => {
        ui.pqaListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });

  // Day 6: Voice Progress Benchmark Replay
  const saveReplay = (transcript, alternatives = []) => {
    const benchmarkSentence =
      'Good morning everyone! Our electric vehicle lineup delivered thirty percent growth this quarter, backed by a ten-year battery warranty and nationwide fast charging.';
    const res = scorePronunciation(benchmarkSentence, transcript, alternatives);
    saveVoiceBenchmark({
      date: new Date().toLocaleDateString('vi-VN'),
      score: res.overall,
      transcript: res.bestTranscript || transcript,
    });
    ui.replayLastScore = res;
    ui.replayInterim = '';
    playPassFanfare();
    showToast('📈 Đã lưu mốc tiến bộ giọng nói!', `Điểm ELSA mốc hôm nay: ${res.overall}%`);
    renderMain();
  };
  document.getElementById('replay-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('replay-text-input')?.value?.trim();
    if (val) saveReplay(val, [val]);
  });
  document.getElementById('replay-mic-btn')?.addEventListener('click', async () => {
    if (ui.replayListening) {
      speechEngine.stopListening();
      ui.replayListening = false;
      renderMain();
      return;
    }
    ui.replayListening = true;
    ui.replayInterim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('replay-waveform'),
      onInterim: (txt) => {
        ui.replayInterim = txt;
      },
      onResult: ({ transcript, alternatives }) => {
        ui.replayListening = false;
        if (transcript) saveReplay(transcript, alternatives);
        else renderMain();
      },
      onError: (msg) => {
        ui.replayListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });

  // Day 0: Bootcamp 15p Auto-Chained 4-Stage Handlers
  const gradeBootcamp = (transcript, alternatives = []) => {
    const stage = ui.bootcampStage || 0;
    const allDrills = getEffectiveListeningDrills();
    if (stage === 0) {
      const drills = buildPersonalWarmupDrills(storage);
      const cur = drills[ui.warmupIdx % drills.length] || drills[0];
      const res = scorePronunciation(cur.sentence, transcript, alternatives);
      ui.bcLastResult = {
        score: res.overall,
        title: res.overall >= 80 ? '🎉 Chuẩn Mỹ! Đã diệt lỗi Chặng 1!' : '🔁 Thử đọc rõ hơn hoặc bấm qua Chặng 2!',
        detail: `Nghe được: "${res.bestTranscript || transcript}"`,
      };
      if (res.overall >= 80) playPassFanfare();
    } else if (stage === 1) {
      const clip = allDrills[(ui.bootcampListenIdx || 0) % allDrills.length];
      const ev = scoreOpenSpeech(transcript, clip?.modelReplies || []);
      ui.bcLastResult = {
        score: ev.overall,
        title: '🎧 Đã mở giải mã Nghe Ẩn Chữ!',
        detail: `Anh trả lời: "${transcript}" · Nối âm: ${clip?.linkingDecode || ''}`,
      };
      playPassFanfare();
    } else if (stage === 2) {
      const ev = evaluateZeroHesitation(transcript, 1800);
      ui.bcLastResult = {
        score: ev.score,
        title: ev.verdict,
        detail: `Đã bật ${ev.wordCount} từ · Từ đệm um/uh: ${ev.fillerCount}`,
      };
      if (ev.score >= 80) playPassFanfare();
    }
    ui.bcInterim = '';
    storage.recordActivity({ xp: 20, minutes: 2, spokenTurns: 1, score: ui.bcLastResult?.score || 85, label: 'Bootcamp 15p' });
    renderMain();
  };

  document.getElementById('bc-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('bc-text-input')?.value?.trim();
    if (val) gradeBootcamp(val, [val]);
  });
  document.getElementById('bc-mic-btn')?.addEventListener('click', async () => {
    if (ui.bcListening) {
      speechEngine.stopListening();
      ui.bcListening = false;
      renderMain();
      return;
    }
    ui.bcListening = true;
    ui.bcInterim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('bc-waveform'),
      onInterim: (txt) => {
        ui.bcInterim = txt;
      },
      onResult: ({ transcript, alternatives }) => {
        ui.bcListening = false;
        if (transcript) gradeBootcamp(transcript, alternatives);
        else renderMain();
      },
      onError: (msg) => {
        ui.bcListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });
  const advanceBootcampStage = () => {
    ui.bootcampStage = ((ui.bootcampStage || 0) + 1) % 4;
    ui.bcLastResult = null;
    ui.bcInterim = '';
    renderMain();
  };
  document.getElementById('bc-next-stage-btn')?.addEventListener('click', advanceBootcampStage);
  document.getElementById('bc-advance-after-btn')?.addEventListener('click', advanceBootcampStage);
  document.getElementById('bc-reset-btn')?.addEventListener('click', () => {
    ui.bootcampStage = 0;
    ui.bootcampListenIdx = (ui.bootcampListenIdx || 0) + 1;
    ui.bcLastResult = null;
    renderMain();
  });
  document.getElementById('bc-launch-call-btn')?.addEventListener('click', () => {
    storage.recordActivity({ xp: 100, minutes: 5, spokenTurns: 2, score: 90, label: 'Completed Bootcamp 15p' });
    openVoiceCallModal('ev');
  });

  // Days 7 -> 30 Extended Interactive Tools Handlers
  document.getElementById('autocoach-launch-btn')?.addEventListener('click', () => {
    const rx = buildAutoCoachPrescription(storage);
    if (rx.plan.tab && rx.plan.tab !== 'conversation') {
      switchTab(rx.plan.tab);
      return;
    }
    if (rx.plan.mode) ui.convSubMode = rx.plan.mode;
    if (rx.plan.feature) ui.activeUpgradeFeature = rx.plan.feature;
    renderMain();
  });

  document.getElementById('ext-speed-auto-btn')?.addEventListener('click', () => {
    const allDrills = getEffectiveListeningDrills();
    const clip = allDrills[(ui.extIdx || 0) % allDrills.length];
    if (!clip) return;
    showToast('⏩ Đang phát 3 nấc tăng tốc', '1.0x → 1.15x → 1.25x liên tiếp!');
    speechEngine.speak(clip.audioText, {
      rate: 1.0,
      onEnd: () => {
        setTimeout(() => {
          speechEngine.speak(clip.audioText, {
            rate: 1.15,
            onEnd: () => {
              setTimeout(() => speechEngine.speak(clip.audioText, { rate: 1.25 }), 500);
            },
          });
        }, 500);
      },
    });
  });

  document.getElementById('ext-podcast-play-btn')?.addEventListener('click', () => {
    const pod = MINI_PODCAST_DIALOGUES[(ui.extIdx || 0) % MINI_PODCAST_DIALOGUES.length];
    if (!pod?.lines?.length) return;
    const playLine = (i) => {
      if (i >= pod.lines.length) return;
      const ln = pod.lines[i];
      speechEngine.speak(ln.text, {
        rate: 1.0,
        voiceOffset: ln.voiceOffset,
        onEnd: () => setTimeout(() => playLine(i + 1), 350),
      });
    };
    playLine(0);
  });

  document.getElementById('ext-answer-call-btn')?.addEventListener('click', () => {
    ui.surpriseAnswered = true;
    const sc = SURPRISE_CALL_SCENARIOS[(ui.extIdx || 0) % SURPRISE_CALL_SCENARIOS.length];
    playUnlockClick();
    renderMain();
    if (sc) setTimeout(() => speechEngine.speak(sc.urgentLineEn, { rate: 1.04 }), 180);
  });

  document.getElementById('ext-noise-play-btn')?.addEventListener('click', (e) => {
    const txt = e.currentTarget.dataset.noiseText;
    if (!txt) return;
    const envs = ['airport', 'cafe', 'meeting'];
    const env = envs[(ui.extIdx || 0) % envs.length];
    ambienceEngine.start(env);
    speechEngine.speak(txt, {
      rate: 1.08,
      voiceOffset: (ui.extIdx || 0) + 1,
      onEnd: () => setTimeout(() => ambienceEngine.stop(), 400),
      onError: () => ambienceEngine.stop(),
    });
  });

  document.getElementById('ext-copy-email-btn')?.addEventListener('click', async () => {
    if (!ui.extEmailDraft?.emailText) return;
    try {
      await navigator.clipboard.writeText(ui.extEmailDraft.emailText);
      showToast('📋 Đã copy Email chuẩn Mỹ!', 'Anh dán vào Gmail/Outlook/WhatsApp gửi luôn nhé.');
    } catch (_) {
      showToast('Email đã sẵn sàng', 'Anh bôi đen copy đoạn Email bên dưới nhé.');
    }
  });

  document.getElementById('ext-toggle-immersion-btn')?.addEventListener('click', () => {
    const cur = Boolean(storage.getState().profile?.immersion100);
    storage.updateProfile({ immersion100: !cur });
    ui.classShowVi = cur;
    ui.chatShowVi = cur;
    showToast(!cur ? '🌎 Đã bật 100% English Immersion!' : 'Đã tắt Immersion — hiện lại dịch Việt');
    renderMain();
  });

  document.getElementById('ext-next-btn')?.addEventListener('click', () => {
    ui.extIdx = (ui.extIdx || 0) + 1;
    ui.extFeedback = null;
    ui.extQuizPicked = null;
    ui.surpriseAnswered = false;
    ui.extInterim = '';
    renderMain();
  });

  const handleExtSpeakSubmit = (transcript) => {
    const feat = ui.activeUpgradeFeature;
    if (feat === 'voiceToEmail') {
      ui.extEmailDraft = formatSpokenToExecutiveEmail(transcript);
      ui.extInterim = '';
      playPassFanfare();
      showToast('📧 Đã soạn xong Email chuẩn Giám đốc Mỹ!');
      renderMain();
      return;
    }
    const wordCount = String(transcript || '').trim().split(/\s+/).filter(Boolean).length;
    const ev = scoreOpenSpeech(transcript, []);
    const score = feat === 'fluencyMarathon' ? Math.min(98, Math.max(ev.overall, 60 + wordCount)) : ev.overall;
    ui.extFeedback = {
      score,
      title: score >= 80 ? '🎉 Nói rất mượt & tự tin chuẩn Mỹ!' : '👍 Rất tốt — nói dài thêm chút nữa sẽ càng tự nhiên!',
      detail: `Anh nói (${wordCount} từ): "${transcript}"`,
    };
    ui.extInterim = '';
    storage.recordActivity({ xp: 20, minutes: 1.5, spokenTurns: 1, score, label: `Upgrade ${feat}` });
    if (score >= 80) playPassFanfare();
    renderMain();
  };

  document.getElementById('ext-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('ext-text-input')?.value?.trim();
    if (val) handleExtSpeakSubmit(val);
  });

  document.getElementById('ext-mic-btn')?.addEventListener('click', async () => {
    if (ui.extListening) {
      speechEngine.stopListening();
      ui.extListening = false;
      renderMain();
      return;
    }
    ui.extListening = true;
    ui.extInterim = '';
    renderMain();
    await speechEngine.startListening({
      canvas: document.getElementById('ext-waveform'),
      onInterim: (txt) => {
        ui.extInterim = txt;
      },
      onResult: ({ transcript }) => {
        ui.extListening = false;
        if (transcript) handleExtSpeakSubmit(transcript);
        else renderMain();
      },
      onError: (msg) => {
        ui.extListening = false;
        showToast('Lưu ý Micro', msg);
        renderMain();
      },
    });
  });
}

// ==================== GLOBAL CLICK DELEGATION ====================
document.addEventListener('click', async (e) => {
  // Allow tapping a blurred coach chat bubble to briefly peek at the text
  const peekTarget = e.target.closest('[data-peek-blind="true"]');
  if (peekTarget && !e.target.closest('button')) {
    peekTarget.classList.toggle('blind-text-blur');
    return;
  }

  // Click any word row in Vocab list to load it directly onto the flashcard
  const vocabRow = e.target.closest('[data-vocab-jump-idx]');
  if (vocabRow && !e.target.closest('button')) {
    ui.vocabCardIdx = Number(vocabRow.dataset.vocabJumpIdx) || 0;
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    renderMain();
    document.getElementById('active-vocab-flashcard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const target = e.target.closest('button, [data-tab], [data-open-day], [data-start-class], [data-start-scenario]');
  if (!target) return;

  // Smart Archive: 1-tap tuck away mastered items or restore from archive drawer
  if (target.dataset.archiveItem) {
    e.stopPropagation();
    archiveItem('en', target.dataset.archiveItem);
    renderMain();
    showToast(
      `📦 Đã cất gọn "${target.dataset.archiveLabel || 'bài học'}"!`,
      'Giao diện gọn hơn rồi — anh bấm mục "Đã cất gọn" bên dưới để mở ôn lại bất cứ lúc nào.'
    );
    return;
  }

  if (target.dataset.restoreArchive) {
    e.stopPropagation();
    restoreItem('en', target.dataset.restoreArchive);
    renderMain();
    showToast('↩ Đã đưa bài học trở lại danh sách chính!');
    return;
  }

  if (target.dataset.toggleHideCompleted) {
    const enabled = toggleHideCompleted('en');
    renderMain();
    showToast(
      enabled ? '🧹 Đã bật Tự cất bài hoàn thành!' : '👀 Đang hiện cả bài đã học xong',
      enabled
        ? 'Các bài anh đã học xong sẽ tự cất vào ngăn "Đã cất gọn" cho đỡ rối mắt.'
        : 'Tất cả bài đã học và chưa học đang hiển thị cùng nhau.'
    );
    return;
  }

  // Navigation tabs
  if (target.dataset.tab) {
    stopDriveRadio();
    switchTab(target.dataset.tab);
    return;
  }

  // ==================== ELSA SUITE CLICK DELEGATION ====================
  if (target.dataset.openVoiceStudio) {
    openVoiceStudioModal();
    return;
  }

  if (target.dataset.closeElsaTool) {
    speechEngine.stopSpeaking();
    speechEngine.stopListening();
    stopElsaActiveListening();
    ui.elsa.activeTool = null;
    renderMain();
    return;
  }

  if (target.dataset.openElsaTool) {
    const toolId = target.dataset.openElsaTool;
    speechEngine.stopSpeaking();
    speechEngine.stopListening();
    stopElsaActiveListening();
    if (toolId === 'numbers-lab') {
      openNumbersMasteryModal({
        speechEngine,
        initialTab: 'drill',
        onReward: ({ xp = 20, gems = 1, label = 'Luyện Đọc Số' }) => {
          try {
            storage.recordActivity({ xp, minutes: 1, spokenTurns: 1, score: 92, label });
            if (gems > 0) {
              const st = storage.getState();
              st.stats.gems = (st.stats.gems || 0) + gems;
              storage.saveState?.();
            }
            renderMain?.();
          } catch {}
        },
        onToast: (msg) => { try { showToast?.(msg); } catch {} },
      });
      return;
    }
    if (toolId === 'voice-coach') {
      switchTab('pronunciation');
      return;
    }
    ui.elsa.activeTool = toolId;
    if (toolId === 'dictionary' && !ui.elsa.dictEntry) {
      lookupDictionaryTerm('schedule', storage.getAllVocab()).then((res) => {
        ui.elsa.dictEntry = res;
        renderMain();
      });
    }
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (target.dataset.elsaAction) {
    const act = target.dataset.elsaAction;
    if (act === 'open-evolution-today') {
      const pubDay = getActiveUpgradeDay();
      const todayUpgrade =
        DAILY_UPGRADE_SCHEDULE.find((item) => item.day === pubDay) || DAILY_UPGRADE_SCHEDULE[0];
      ui.elsa.activeTool = null;
      ui.tab = 'conversation';
      ui.convSubMode = 'upgrades';
      if (todayUpgrade?.featureId) ui.activeUpgradeFeature = todayUpgrade.featureId;
      renderMain();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (act === 'open-mission-phoneme') {
      const nextP = getNextUnpassedPhoneme('en', getActiveEnPhonemeDrills());
      openElsaRoute({
        tab: 'pronunciation',
        drillIdx: nextP ? nextP.drillIdx : 0,
        phraseIdx: nextP ? nextP.phraseIdx : 0,
      });
      return;
    }
    if (act === 'open-mission-roleplay') {
      const nextS = getNextUnpassedScenario('en', CONVERSATION_SCENARIOS);
      openElsaRoute({
        tab: 'conversation',
        mode: 'scenarios',
        scenarioId: nextS?.scenario?.id || null,
      });
      return;
    }
    if (act === 'open-mission-grammar') {
      const nextG = getNextUnpassedGrammar('en', GRAMMAR_TUTOR_LESSONS);
      openElsaRoute({ tool: 'grammar-tutor', idx: nextG ? nextG.idx : 0 });
      return;
    }
    if (act === 'open-live-class') {
      openElsaRoute({ tab: 'conversation', mode: 'classroom' });
      return;
    }
    if (act === 'open-listening') {
      openElsaRoute({ tab: 'conversation', mode: 'listening' });
      return;
    }
    if (act === 'open-scenarios') {
      openElsaRoute({ tab: 'conversation', mode: 'scenarios' });
      return;
    }
    if (act === 'open-vocab') {
      ui.elsa.learnSubMode = 'vocab';
      switchTab('learn');
      return;
    }
    if (act === 'surprise-roleplay') {
      const pool = CONVERSATION_SCENARIOS.filter((s) => s && s.id);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) {
        ui.elsa.activeTool = null;
        ui.tab = 'conversation';
        ui.convSubMode = 'scenarios';
        startScenario(pick.id);
        showToast('🎁 Tình huống bất ngờ!', `Đang mở "${pick.title}" — Anh sẵn sàng nói nhé!`);
      }
      return;
    }
    if (act === 'toggle-custom-roleplay') {
      ui.elsa.customRoleplayOpen = !ui.elsa.customRoleplayOpen;
      renderMain();
      return;
    }
  }

  if (target.dataset.startCustomRp) {
    const rpId = target.dataset.startCustomRp;
    const saved = (storage.getState().elsa?.customRoleplays || []).find((r) => r.id === rpId);
    if (saved) {
      registerCustomRoleplayScenario(saved);
      ui.elsa.activeTool = null;
      ui.tab = 'conversation';
      ui.convSubMode = 'scenarios';
      startScenario(saved.id);
    }
    return;
  }

  if (target.dataset.learnSub) {
    ui.elsa.learnSubMode = target.dataset.learnSub;
    renderMain();
    return;
  }

  if (target.dataset.selectChapter !== undefined) {
    ui.elsa.activeChapterIdx = Number(target.dataset.selectChapter) || 0;
    renderMain();
    return;
  }

  if (target.dataset.startChapterLesson) {
    const lessonId = target.dataset.startChapterLesson;
    for (const ch of CHAPTER_ROADMAP) {
      const found = ch.lessons.find((l) => l.id === lessonId);
      if (found) {
        storage.markChapterLessonDone(found.id);
        openElsaRoute(found.route);
        return;
      }
    }
    return;
  }

  if (target.dataset.tutorFilter) {
    ui.elsa.tutorFilter = target.dataset.tutorFilter;
    renderMain();
    return;
  }

  if (target.dataset.exploreSeg) {
    ui.elsa.exploreSeg = target.dataset.exploreSeg;
    renderMain();
    return;
  }

  if (target.dataset.bookmarkSet) {
    e.stopPropagation();
    const added = storage.toggleBookmarkSet(target.dataset.bookmarkSet);
    showToast(added ? '★ Đã lưu bộ học tập!' : '☆ Đã bỏ lưu bộ học tập');
    renderMain();
    return;
  }

  if (target.dataset.openStudySet) {
    ui.elsa.activeStudySetId = target.dataset.openStudySet;
    ui.elsa.studySetPhraseIdx = 0;
    ui.elsa.studySetScore = null;
    ui.elsa.activeTool = 'study-set';
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (target.dataset.openCourse) {
    const course = FEATURED_COURSES.find((c) => c.id === target.dataset.openCourse);
    if (course) openElsaRoute(course.route);
    return;
  }

  if (target.dataset.exploreTopic) {
    const topic = EXPLORE_TOPICS.find((t) => t.id === target.dataset.exploreTopic);
    if (topic) openElsaRoute(topic.route);
    return;
  }

  if (target.dataset.progressSub) {
    ui.elsa.progressSub = target.dataset.progressSub;
    renderMain();
    return;
  }

  if (target.dataset.saPrompt !== undefined) {
    ui.elsa.saPromptIdx = Number(target.dataset.saPrompt) || 0;
    ui.elsa.saResult = null;
    ui.elsa.saTranscript = '';
    ui.elsa.saElapsedSec = 0;
    renderMain();
    return;
  }

  if (target.dataset.videoIdx !== undefined) {
    ui.elsa.videoIdx = Number(target.dataset.videoIdx) || 0;
    ui.elsa.videoScore = null;
    renderMain();
    return;
  }

  if (target.dataset.speakClip) {
    const clip = SHORT_VIDEO_CLIPS.find((c) => c.id === target.dataset.speakClip);
    if (clip) {
      speechEngine.stopSpeaking();
      speechEngine.speak(`${clip.setupLine} ${clip.targetPhrase}`, { rate: 0.94 });
    }
    return;
  }

  if (target.dataset.shadowIdx !== undefined) {
    ui.elsa.shadowIdx = Number(target.dataset.shadowIdx) || 0;
    ui.elsa.shadowScore = null;
    renderMain();
    return;
  }

  if (target.dataset.shadowSpeed !== undefined) {
    ui.elsa.shadowSpeed = Number(target.dataset.shadowSpeed) || 1.0;
    renderMain();
    return;
  }

  if (target.dataset.grammarIdx !== undefined) {
    ui.elsa.grammarIdx = Number(target.dataset.grammarIdx) || 0;
    ui.elsa.grammarScore = null;
    renderMain();
    return;
  }

  if (target.dataset.speakText) {
    speechEngine.speak(target.dataset.speakText, { rate: 0.94 });
    return;
  }

  if (target.dataset.speakSlow) {
    speechEngine.speak(target.dataset.speakSlow, { rate: 0.78 });
    return;
  }

  // Daily 8:00 AM Upgrades Hub selectors
  if (target.dataset.selectUpgrade) {
    stopDriveRadio();
    ui.activeUpgradeFeature = target.dataset.selectUpgrade;
    ui.extFeedback = null;
    ui.extQuizPicked = null;
    ui.surpriseAnswered = false;
    renderMain();
    return;
  }

  if (target.dataset.upgradePhase !== undefined) {
    ui.upgradePhaseFilter = Number(target.dataset.upgradePhase) || 1;
    renderMain();
    return;
  }

  if (target.dataset.bcStage !== undefined) {
    ui.bootcampStage = Number(target.dataset.bcStage) || 0;
    ui.bcLastResult = null;
    renderMain();
    return;
  }

  if (target.dataset.extQuizPick !== undefined) {
    const pick = Number(target.dataset.extQuizPick);
    ui.extQuizPicked = pick;
    const feat = ui.activeUpgradeFeature;
    const allDrills = getEffectiveListeningDrills();
    const isQuiz = feat === 'numberTrap';
    const item = isQuiz
      ? NUMBER_TRAP_QUIZ[(ui.extIdx || 0) % NUMBER_TRAP_QUIZ.length]
      : allDrills[(feat === 'finalMockTest' ? allDrills.length - 10 + ((ui.extIdx || 0) % 10) : ui.extIdx || 0) % allDrills.length];
    const isCorrect = isQuiz ? pick === item.correct : Boolean(item?.intentOptions?.[pick]?.correct);
    if (isCorrect) {
      ui.extQuizScore = (ui.extQuizScore || 0) + 1;
      playPassFanfare();
    } else {
      playFailTone();
    }
    renderMain();
    return;
  }

  if (target.dataset.setGlobalRate) {
    const r = Number(target.dataset.setGlobalRate) || 1.0;
    storage.updateProfile({ preferredSpeechRate: r });
    showToast(`🎚 Đã đặt tốc độ giọng Cô Emma: ${r}x`, 'Áp dụng ngay trên toàn bộ ứng dụng!');
    renderMain();
    return;
  }

  if (target.dataset.warmupIdx !== undefined) {
    ui.warmupIdx = Number(target.dataset.warmupIdx);
    ui.warmupScore = null;
    ui.warmupInterim = '';
    renderMain();
    return;
  }

  if (target.dataset.radioPack) {
    stopDriveRadio();
    ui.radioPack = target.dataset.radioPack;
    ui.radioIdx = 0;
    renderMain();
    return;
  }

  if (target.dataset.vi2usPreset) {
    ui.vi2usInput = target.dataset.vi2usPreset;
    const key = storage.getState().profile?.geminiApiKey || '';
    ui.vi2usLoading = true;
    renderMain();
    ui.vi2usResult = await convertVietnameseWithAIOrOffline(ui.vi2usInput, key);
    ui.vi2usLoading = false;
    renderMain();
    return;
  }

  // Roadmap Week Selector tabs
  if (target.dataset.roadmapWeek !== undefined) {
    ui.roadmapWeek = target.dataset.roadmapWeek === 'all' ? 'all' : Number(target.dataset.roadmapWeek);
    renderMain();
    return;
  }

  // Live Class & Scenario category filters
  if (target.dataset.classFilter) {
    ui.classFilter = target.dataset.classFilter;
    renderMain();
    return;
  }

  if (target.dataset.scenarioFilter) {
    ui.scenarioFilter = target.dataset.scenarioFilter;
    renderMain();
    return;
  }

  // ELSA speaking dock: toggle inline hint bulb or keyboard input drawer
  if (target.dataset.elsaToggleHint) {
    const key = target.dataset.elsaToggleHint;
    ui.elsaHintOpen[key] = !ui.elsaHintOpen[key];
    renderMain();
    return;
  }

  if (target.dataset.elsaToggleKbd) {
    const key = target.dataset.elsaToggleKbd;
    ui.elsaKbdOpen[key] = !ui.elsaKbdOpen[key];
    renderMain();
    if (ui.elsaKbdOpen[key]) {
      setTimeout(() => {
        document.querySelector(`#elsa-kbd-${key} input`)?.focus();
      }, 30);
    }
    return;
  }

  // Gói 1: Real-World Ambience preset selection
  if (target.dataset.setAmbience) {
    ui.listenAmbience = target.dataset.setAmbience;
    ambienceEngine.stop();
    if (ui.listenAmbience !== 'quiet') {
      ambienceEngine.start(ui.listenAmbience);
      setTimeout(() => {
        if (!speechEngine.isSpeaking) ambienceEngine.stop();
      }, 1500);
    }
    renderMain();
    return;
  }

  // Gói 3: 1-tap Meeting Prep Preset & Saved Meeting Load
  if (target.dataset.meetingPreset) {
    const brief = target.dataset.meetingPreset;
    ui.meetingBriefInput = brief;
    ui.meetingPrepLoading = true;
    renderMain();
    try {
      const geminiApiKey = storage.getState().profile?.geminiApiKey || '';
      const pack = await generateMeetingPrepPack(brief, geminiApiKey);
      storage.saveMeetingPrep(pack);
      ui.meetingPrepActive = pack;
      ui.meetingRpIdx = 0;
      ui.meetingRpFeedback = null;
      ui.meetingRpInterim = '';
      showToast('⚡ Đã tạo bài họp 3 phút!', 'Nghe 5 cụm từ vàng rồi vào đóng vai tập dượt ngay nhé anh!');
    } catch (_) {}
    ui.meetingPrepLoading = false;
    renderMain();
    return;
  }

  if (target.dataset.loadMeetingPrep) {
    const found = storage.getMeetingPreps().find((p) => p.id === target.dataset.loadMeetingPrep);
    if (found) {
      ui.meetingBriefInput = found.brief;
      ui.meetingPrepActive = found;
      ui.meetingRpIdx = 0;
      ui.meetingRpFeedback = null;
      ui.meetingRpInterim = '';
      renderMain();
    }
    return;
  }

  // Speaking Hub sub-modes (Classroom vs Turbo Sprint vs Meeting Prep vs Blind Listening vs Call/Scenarios vs Speaking Reflex Gym vs Speak-To-Pass Game)
  if (target.dataset.convMode) {
    speechEngine.stopSpeaking();
    speechEngine.stopListening();
    ambienceEngine.stop();
    ui.convSubMode = target.dataset.convMode;
    ui.reflexListening = false;
    ui.listenListening = false;
    ui.turboListening = false;
    ui.gameListening = false;
    ui.classListening = false;
    if (ui.convSubMode !== 'classroom') {
      ui.activeClassId = null;
    }
    if (ui.convSubMode === 'game') {
      const unlocked = storage.getState().game?.unlockedStage || 1;
      ui.gameStageNum = Math.min(GAME_STAGES.length, unlocked);
      ui.gameLastResult = null;
      ui.gameHearts = 3;
    }
    renderMain();
    if (ui.convSubMode === 'turbo') {
      const { shadow } = getTurboSprintBundle();
      if (shadow) setTimeout(() => speechEngine.speak(shadow.text, { rate: ui.turboSpeed }), 220);
    } else if (ui.convSubMode === 'listening') {
      const list = getActiveListeningList();
      const drill = list[ui.listenIdx % list.length];
      if (drill) setTimeout(() => speechEngine.speak(drill.audioText, { rate: 1.0 }), 220);
    } else if (ui.convSubMode === 'reflex') {
      const list = getActiveReflexList();
      const prompt = list[ui.reflexIdx % list.length];
      if (prompt) setTimeout(() => speechEngine.speak(prompt.coachAsk), 220);
    } else if (ui.convSubMode === 'game') {
      const stObj = GAME_STAGES.find((s) => s.stage === ui.gameStageNum);
      if (stObj) setTimeout(() => speechEngine.speak(stObj.targetText), 240);
    }
    return;
  }

  if (target.dataset.turboStep !== undefined) {
    speechEngine.stopSpeaking();
    speechEngine.stopListening();
    ui.turboStep = Number(target.dataset.turboStep);
    ui.turboListening = false;
    ui.turboInterim = '';
    renderMain();
    const { shadow, blindDrill, laserWords } = getTurboSprintBundle();
    if (ui.turboStep === 0 && shadow) setTimeout(() => speechEngine.speak(shadow.text, { rate: ui.turboSpeed }), 200);
    else if (ui.turboStep === 1 && blindDrill) setTimeout(() => speechEngine.speak(blindDrill.audioText, { rate: 1.0 }), 200);
    else if (ui.turboStep === 2 && laserWords[0]) setTimeout(() => speechEngine.speak(laserWords[ui.turboWeakIdx % laserWords.length], { rate: 0.9, conversational: false }), 200);
    return;
  }

  if (target.dataset.turboPlaySpeed) {
    ui.turboSpeed = Number(target.dataset.turboPlaySpeed) || 1.0;
    const { shadow } = getTurboSprintBundle();
    renderMain();
    if (shadow) speechEngine.speak(shadow.text, { rate: ui.turboSpeed });
    return;
  }

  if (target.dataset.turboWeakIdx !== undefined) {
    ui.turboWeakIdx = Number(target.dataset.turboWeakIdx);
    ui.turboWeakScore = null;
    renderMain();
    const { laserWords } = getTurboSprintBundle();
    const w = laserWords[ui.turboWeakIdx % laserWords.length];
    if (w) speechEngine.speak(w, { rate: 0.9, conversational: false });
    return;
  }

  if (target.dataset.setScaffoldLevel !== undefined) {
    const lv = Math.max(1, Math.min(4, Number(target.dataset.setScaffoldLevel) || 1));
    ui.listenScaffoldLevel = lv;
    ui.listenRevealLevel = 0;
    ui.turboBlindRevealFull = false;
    ui.replyCoachForceShow = false;
    try {
      localStorage.setItem('uspeak_scaffold_level', String(lv));
    } catch (_) {}
    renderMain();
    return;
  }

  if (target.dataset.toggleReplyCoach !== undefined) {
    ui.replyCoachForceShow = target.dataset.toggleReplyCoach === '1';
    renderMain();
    return;
  }

  if (target.dataset.listenPack) {
    speechEngine.stopSpeaking();
    ui.listenPack = target.dataset.listenPack;
    ui.listenIdx = 0;
    ui.listenRevealLevel = 0;
    ui.replyCoachForceShow = false;
    ui.listenPickedIntent = null;
    ui.listenReplyResult = null;
    ui.listenCorrection = null;
    ui.listenRecordingUrl = null;
    ui.listenFluency = null;
    ui.listenInterim = '';
    renderMain();
    const list = getActiveListeningList();
    if (list[0]) setTimeout(() => speechEngine.speak(list[0].audioText, { rate: 1.0 }), 200);
    return;
  }

  if (target.dataset.pickListenIntent !== undefined) {
    const idx = Number(target.dataset.pickListenIntent);
    const list = getActiveListeningList();
    const drill = list[ui.listenIdx % list.length];
    ui.listenPickedIntent = idx;
    if (drill?.intentOptions?.[idx]?.correct) {
      playUnlockClick();
    } else {
      playFailTone();
    }
    renderMain();
    return;
  }

  if (target.dataset.startClass) {
    startLiveClass(target.dataset.startClass);
    return;
  }

  if (target.dataset.selectGameStage) {
    const num = Number(target.dataset.selectGameStage);
    const unlocked = storage.getState().game?.unlockedStage || 1;
    if (num <= unlocked) {
      playUnlockClick();
      ui.gameStageNum = num;
      ui.gameLastResult = null;
      ui.gameHearts = 3;
      ui.gameInterim = '';
      renderMain();
      const stObj = GAME_STAGES.find((s) => s.stage === num);
      if (stObj) setTimeout(() => speechEngine.speak(stObj.targetText), 200);
    }
    return;
  }

  if (target.dataset.reflexPack) {
    speechEngine.stopSpeaking();
    ui.reflexPack = target.dataset.reflexPack;
    ui.reflexIdx = 0;
    ui.reflexResult = null;
    ui.reflexRecordingUrl = null;
    ui.reflexInterim = '';
    renderMain();
    const list = getActiveReflexList();
    if (list[0]) setTimeout(() => speechEngine.speak(list[0].coachAsk), 200);
    return;
  }

  // Click any single English word to hear US pronunciation (uses native human US recording when available)
  if (target.dataset.speakWord) {
    speechEngine.speak(target.dataset.speakWord, { rate: 0.9, conversational: false });
    return;
  }

  if (target.dataset.speakNormal) {
    speechEngine.speak(target.dataset.speakNormal);
    return;
  }

  if (target.dataset.speakSlow) {
    speechEngine.speakSlow(target.dataset.speakSlow);
    return;
  }

  if (target.dataset.playRecording) {
    speechEngine.playUserRecording(target.dataset.playRecording);
    return;
  }

  // Roadmap day open
  if (target.dataset.openDay) {
    openLessonModal(Number(target.dataset.openDay));
    return;
  }

  // Pronunciation drill switch
  if (target.dataset.selectDrill) {
    clearAutoAdvanceTimer();
    ui.activeDrillId = target.dataset.selectDrill;
    ui.activePhraseIdx = 0;
    ui.studioScore = null;
    ui.studioRecordingUrl = null;
    renderMain();
    return;
  }

  if (target.dataset.selectPhrase !== undefined) {
    clearAutoAdvanceTimer();
    ui.activePhraseIdx = Number(target.dataset.selectPhrase);
    ui.studioScore = null;
    ui.studioRecordingUrl = null;
    renderMain();
    return;
  }

  // Conversation scenario start & hints
  if (target.dataset.startScenario) {
    startScenario(target.dataset.startScenario);
    return;
  }

  if (target.dataset.toggleMicMode) {
    const nextMode = speechEngine.toggleMicStopMode();
    showToast(
      nextMode === 'manual' ? '✋ Đã bật Mic: Tự dừng (Không tự tắt)' : '⏱ Đã bật Mic: Thông minh (~3 giây)',
      nextMode === 'manual'
        ? 'Anh nói chậm hay ngắt nghỉ thoải mái — chỉ khi anh bấm nút Đỏ thì Mic mới dừng & chấm điểm!'
        : 'Tự chờ ~3.8s nếu mới nói 1-2 từ và ~2.8s khi hết câu, hoặc bấm nút Đỏ gửi ngay.'
    );
    renderMain();
    return;
  }

  if (target.dataset.useHint) {
    handleUserChatSubmit(target.dataset.useHint);
    return;
  }

  // Vocab filters & SRS grading
  if (target.dataset.vocabFilter) {
    ui.vocabFilter = target.dataset.vocabFilter;
    ui.vocabSearch = '';
    ui.vocabCardIdx = 0;
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    renderMain();
    return;
  }

  if (target.dataset.srsGrade && target.dataset.wordId) {
    storage.reviewVocab(target.dataset.wordId, target.dataset.srsGrade, ui.vocabSpeakScore?.overall ?? null);
    ui.vocabFlipped = false;
    ui.vocabSpeakScore = null;
    ui.vocabCardIdx += 1;
    renderMain();
    showToast(
      target.dataset.srsGrade === 'again' ? 'Đã đưa vào cuối danh sách ôn' : 'Đã lưu lịch ôn lặp lại ngắt quãng!',
      '+12 XP · Hệ thống sẽ tự nhắc ôn đúng điểm rơi trí nhớ.'
    );
    return;
  }

  if (target.dataset.deleteWord) {
    storage.deleteCustomWord(target.dataset.deleteWord);
    renderMain();
    showToast('Đã xóa từ vựng cá nhân.');
    return;
  }

  // Reminder days of week toggle
  if (target.dataset.toggleDow !== undefined) {
    const dow = Number(target.dataset.toggleDow);
    const cur = [...(storage.getState().reminders.daysOfWeek || [])];
    const idx = cur.indexOf(dow);
    if (idx >= 0) cur.splice(idx, 1);
    else cur.push(dow);
    storage.updateReminders({ daysOfWeek: cur });
    renderMain();
    return;
  }

  // Lesson modal controls
  if (target.id === 'close-lesson-modal') {
    closeLessonModal();
    return;
  }

  if (target.dataset.lessonStep) {
    ui.lessonStep = target.dataset.lessonStep;
    ui.lessonItemIdx = 0;
    ui.lessonScore = null;
    ui.lessonRecordingUrl = null;
    renderLessonModal();
    return;
  }

  if (target.id === 'lesson-mic-btn') {
    if (ui.lessonListening) {
      speechEngine.stopListening();
      ui.lessonListening = false;
      renderLessonModal();
      return;
    }
    const targetPhrase = target.dataset.lessonTarget;
    ui.lessonListening = true;
    ui.lessonInterim = '';
    renderLessonModal();

    const canvas = document.getElementById('lesson-waveform');
    await speechEngine.startListening({
      canvas,
      onInterim: (txt) => {
        ui.lessonInterim = txt;
      },
      onResult: ({ transcript, alternatives, recordingUrl }) => {
        const res = scorePronunciation(targetPhrase, transcript, alternatives);
        ui.lessonScore = res;
        ui.lessonRecordingUrl = recordingUrl;
        storage.recordActivity({ xp: res.overall >= 80 ? 15 : 8, minutes: 1, score: res.overall, label: `Day ${ui.lessonDayNum}` });
        syncShellMeta();
      },
      onError: (msg) => showToast('Lưu ý Micro', msg),
      onEnd: () => {
        ui.lessonListening = false;
        renderLessonModal();
      },
    });
    return;
  }

  if (target.id === 'lesson-prev-btn') {
    if (ui.lessonItemIdx > 0) {
      ui.lessonItemIdx -= 1;
      ui.lessonScore = null;
      ui.lessonRecordingUrl = null;
      renderLessonModal();
    }
    return;
  }

  if (target.id === 'lesson-next-btn') {
    const lesson = ALL_DAYS.find((d) => d.day === ui.lessonDayNum);
    if (!lesson) return;
    const listLen =
      ui.lessonStep === 'vocab'
        ? lesson.vocab.length
        : ui.lessonStep === 'sentences'
          ? lesson.sentences.length
          : lesson.roleplay.length;

    if (ui.lessonItemIdx < listLen - 1) {
      ui.lessonItemIdx += 1;
      ui.lessonScore = null;
      ui.lessonRecordingUrl = null;
      renderLessonModal();
    } else if (ui.lessonStep === 'vocab') {
      storage.markDayStep(lesson.day, 'vocab');
      storage.recordActivity({ xp: 20, minutes: 3, label: `Day ${lesson.day} Vocab` });
      ui.lessonStep = 'sentences';
      ui.lessonItemIdx = 0;
      ui.lessonScore = null;
      ui.lessonRecordingUrl = null;
      renderLessonModal();
    } else if (ui.lessonStep === 'sentences') {
      storage.markDayStep(lesson.day, 'sentences');
      storage.recordActivity({ xp: 25, minutes: 4, label: `Day ${lesson.day} Sentences` });
      ui.lessonStep = 'roleplay';
      ui.lessonItemIdx = 0;
      ui.lessonScore = null;
      ui.lessonRecordingUrl = null;
      renderLessonModal();
    } else {
      storage.markDayStep(lesson.day, 'roleplay');
      storage.recordActivity({ xp: lesson.xp, minutes: 3, label: `Completed Day ${lesson.day}` });
      closeLessonModal();
      showToast(`🎉 Chúc mừng hoàn thành Ngày ${lesson.day}!`, `+${lesson.xp} XP · Ngày ${Math.min(ALL_DAYS.length, lesson.day + 1)} đã mở khóa.`);
    }
  }
});

// Close modal on backdrop click or Escape
document.getElementById('lesson-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'lesson-modal') closeLessonModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && ui.lessonDayNum) closeLessonModal();
});

// ==================== BOOTSTRAP ====================
function syncCoachStages({ speaking, pulse }) {
  document.querySelectorAll('[data-coach-stage="true"]').forEach((stage) => {
    stage.classList.toggle('speaking', Boolean(speaking));
    const speakImg = stage.querySelector('.coach-frame-speaking');
    if (speakImg) {
      speakImg.classList.toggle('pulse-on', Boolean(speaking && pulse));
    }
    const statusText = stage.querySelector('[data-coach-status-text]');
    if (statusText && !stage.classList.contains('listening-user')) {
      statusText.textContent = speaking
        ? 'Coach Emma đang nói...'
        : 'Coach Emma · Trực tuyến (en-US)';
    }
  });
}

function openAlarmModal(payload) {
  const modal = document.getElementById('alarm-modal');
  if (!modal || !payload) return;

  const badgeEl = document.getElementById('alarm-modal-badge');
  const timeEl = document.getElementById('alarm-modal-time');
  const titleEl = document.getElementById('alarm-modal-title');
  const descEl = document.getElementById('alarm-modal-desc');
  const metaEl = document.getElementById('alarm-modal-meta');
  const emailEl = document.getElementById('alarm-modal-email-status');

  if (badgeEl) badgeEl.textContent = payload.isTest ? '🔔 BÁO THỨC THỬ (USPEAK DAILY)' : '⏰ BÁO THỨC HỌC TIẾNG ANH';
  if (timeEl) timeEl.textContent = payload.timeStr || '07:30';
  if (titleEl) titleEl.textContent = payload.label || 'Đến giờ luyện giọng Mỹ cùng Coach Emma!';
  if (descEl) {
    descEl.textContent = `Chỉ 5 phút Tăng tốc hoặc 10 phút Giao tiếp 1–1 để giữ chuỗi ${payload.streak || 1} ngày liên tiếp!`;
  }
  if (metaEl) {
    metaEl.innerHTML = `📘 Hôm nay: <strong>Ngày ${payload.dayNum || 1}/${ALL_DAYS.length} — ${esc(payload.dayTitle || '')}</strong>`;
  }
  if (emailEl) {
    if (payload.emailStatusText) {
      emailEl.textContent = `📧 ${payload.emailStatusText}`;
      emailEl.classList.remove('hidden');
    } else {
      emailEl.classList.add('hidden');
    }
  }

  modal.classList.remove('hidden');
}

function closeAlarmModal() {
  const modal = document.getElementById('alarm-modal');
  if (modal) modal.classList.add('hidden');
}

// ==================== GÓI 1: FULL-SCREEN FOCUS MODE & LIVE VOICE CALL (CAR MODE) ====================
function setFocusMode(enabled) {
  ui.focusMode = Boolean(enabled);
  document.body.classList.toggle('focus-mode', ui.focusMode);
  const exitBtn = document.getElementById('focus-exit-btn');
  if (exitBtn) exitBtn.classList.toggle('hidden', !ui.focusMode);
}

const VOICE_CALL_TOPICS = {
  ev: {
    label: '⚡ Giám đốc EV',
    openerEn: "Hey! Thanks for picking up. Quick question — how are our EV sales and charging station rollout looking this week?",
    openerVi: 'Chào anh! Cảm ơn anh đã bắt máy. Hỏi nhanh nhé — tuần này doanh số xe điện và tiến độ trạm sạc bên anh thế nào rồi?',
  },
  negotiation: {
    label: '🤝 Đàm phán giá',
    openerEn: "Hey, good to connect! Before we sign the deal, our team wanted to see if you can offer a five-percent discount on the first batch.",
    openerVi: 'Chào anh, rất vui được kết nối! Trước khi ký, bên em muốn hỏi anh có thể chiết khấu 5% cho lô đầu tiên không?',
  },
  travel: {
    label: '✈️ Công tác VIP',
    openerEn: "Welcome! How was your flight? Are you ready for dinner with our international partners tonight?",
    openerVi: 'Chào mừng anh! Chuyến bay ổn chứ? Tối nay anh đã sẵn sàng dùng bữa cùng đối tác quốc tế chưa?',
  },
  daily: {
    label: '☕ Giao tiếp Mỹ',
    openerEn: "Hey! How's it going today? Tell me one thing you're excited about or working on right now.",
    openerVi: 'Chào anh! Hôm nay anh thế nào? Kể em nghe một việc anh đang hứng thú hoặc đang tập trung làm lúc này nhé.',
  },
};

let voiceCallTimerId = null;

function formatCallDuration(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function openVoiceCallModal(topic = 'ev') {
  const map = {
    ev: 'ev-leadership',
    negotiation: 'deal-pricing',
    travel: 'vip-travel',
    daily: 'morning-coffee',
  };
  liveCallEn.open(map[topic] || topic || null);
  return;
  speechEngine.stopListening();
  ambienceEngine.stop();

  const chosen = VOICE_CALL_TOPICS[topic] ? topic : 'ev';
  const cfg = VOICE_CALL_TOPICS[chosen];

  ui.voiceCallOpen = true;
  ui.voiceCallTopic = chosen;
  ui.voiceCallState = 'speaking';
  ui.voiceCallTurns = 0;
  ui.voiceCallSeconds = 0;
  ui.voiceCallCaptionEn = cfg.openerEn;
  ui.voiceCallCaptionVi = cfg.openerVi;
  ui.voiceCallLastCorrection = null;
  ui.voiceCallInterim = '';
  ui.voiceCallHistory = [{ role: 'coach', text: cfg.openerEn }];

  if (voiceCallTimerId) clearInterval(voiceCallTimerId);
  voiceCallTimerId = setInterval(() => {
    if (!ui.voiceCallOpen || ui.voiceCallState === 'summary') return;
    ui.voiceCallSeconds += 1;
    const tEl = document.getElementById('voice-call-timer');
    if (tEl) tEl.textContent = `● ${formatCallDuration(ui.voiceCallSeconds)}`;
  }, 1000);

  const modal = document.getElementById('voice-call-modal');
  if (modal) modal.classList.remove('hidden');
  renderVoiceCallModal();

  playUnlockClick();
  speechEngine.speak(cfg.openerEn, {
    onEnd: () => {
      if (ui.voiceCallOpen && ui.voiceCallState === 'speaking') {
        startVoiceCallListening();
      }
    },
  });
}

async function startVoiceCallListening() {
  if (!ui.voiceCallOpen || ui.voiceCallState === 'summary') return;
  ui.voiceCallState = 'listening';
  ui.voiceCallInterim = '';
  renderVoiceCallModal();

  if (!speechEngine.supportsRecognition()) {
    ui.voiceCallState = 'idle';
    renderVoiceCallModal();
    return;
  }

  const canvas = document.getElementById('voice-call-waveform');
  await speechEngine.startListening({
    canvas,
    onInterim: (text) => {
      ui.voiceCallInterim = text;
      const el = document.getElementById('voice-call-live-said');
      if (el) el.textContent = `"${text}"`;
    },
    onResult: ({ transcript }) => {
      if (transcript && ui.voiceCallOpen) {
        handleVoiceCallUserTurn(transcript);
      }
    },
    onError: () => {
      if (ui.voiceCallOpen && ui.voiceCallState === 'listening') {
        ui.voiceCallState = 'idle';
        renderVoiceCallModal();
      }
    },
    onEnd: () => {
      if (ui.voiceCallOpen && ui.voiceCallState === 'listening') {
        ui.voiceCallState = 'idle';
        renderVoiceCallModal();
      }
    },
  });
}

async function handleVoiceCallUserTurn(rawText) {
  const userText = String(rawText || '').trim();
  if (!userText || !ui.voiceCallOpen) return;

  speechEngine.stopListening();
  ui.voiceCallState = 'thinking';
  ui.voiceCallTurns += 1;
  ui.voiceCallInterim = '';
  ui.voiceCallHistory.push({ role: 'user', text: userText });
  renderVoiceCallModal();

  const geminiApiKey = storage.getState().profile?.geminiApiKey || '';
  const aiRes = await askLiveAITeacher({
    userText,
    classTitle: `Hands-Free Voice Call — ${VOICE_CALL_TOPICS[ui.voiceCallTopic]?.label || 'Executive English'}`,
    phaseLabel: 'Live Phone Call',
    expectedPattern: '',
    history: ui.voiceCallHistory.slice(-6),
    geminiApiKey,
    fallbackTurnIndex: ui.voiceCallTurns,
  });

  if (!ui.voiceCallOpen) return;

  ui.voiceCallLastCorrection = aiRes.correction;
  ui.voiceCallCaptionEn = aiRes.teacherReplyEn;
  ui.voiceCallCaptionVi = aiRes.teacherReplyVi || '';
  ui.voiceCallHistory.push({ role: 'coach', text: aiRes.teacherReplyEn });
  ui.voiceCallState = 'speaking';

  storage.recordActivity({ xp: 20, minutes: 1, spokenTurns: 1, score: aiRes.correction?.hasMistakes ? 78 : 92, label: 'Voice Call Car Mode' });
  storage.recordSkillScore('fluency', aiRes.correction?.hasMistakes ? 78 : 92);
  storage.recordSkillScore('listening', ui.voiceCallBlind ? 92 : 84);
  renderVoiceCallModal();

  speechEngine.speak(aiRes.teacherReplyEn, {
    onEnd: () => {
      if (ui.voiceCallOpen && ui.voiceCallState === 'speaking') {
        setTimeout(() => {
          if (ui.voiceCallOpen && ui.voiceCallState === 'speaking') {
            startVoiceCallListening();
          }
        }, 350);
      }
    },
  });
}

function endVoiceCallModal(showSummaryFirst = true) {
  speechEngine.stopSpeaking();
  speechEngine.stopListening();
  if (voiceCallTimerId) {
    clearInterval(voiceCallTimerId);
    voiceCallTimerId = null;
  }

  if (showSummaryFirst && ui.voiceCallTurns > 0 && ui.voiceCallState !== 'summary') {
    ui.voiceCallState = 'summary';
    renderVoiceCallModal();
    return;
  }

  ui.voiceCallOpen = false;
  ui.voiceCallState = 'idle';
  const modal = document.getElementById('voice-call-modal');
  if (modal) modal.classList.add('hidden');
  renderMain();
}

function renderVoiceCallModal() {
  const container = document.getElementById('voice-call-body');
  if (!container || !ui.voiceCallOpen) return;

  if (ui.voiceCallState === 'summary') {
    container.innerHTML = `
      <div class="voice-call-top">
        <span class="chip chip-good">✓ Kết thúc cuộc gọi</span>
        <span class="voice-call-timer">⏱ ${formatCallDuration(ui.voiceCallSeconds)}</span>
      </div>
      <div class="voice-call-center">
        <div class="voice-call-avatar-ring">
          <img src="./assets/coach-emma.jpg" alt="Coach Emma" />
        </div>
        <h2 id="voice-call-status-title" style="font-size:22px; margin:0;">Tuyệt vời anh Đức!</h2>
        <p style="font-size:14px; color:#cbd5e1; margin:0;">
          Anh vừa gọi rảnh tay <strong>${formatCallDuration(ui.voiceCallSeconds)}</strong> và bật nói thành công <strong>${ui.voiceCallTurns} lượt tiếng Anh</strong> (+${ui.voiceCallTurns * 20} XP)!
        </p>
        ${renderEnglishCorrectionBlock(ui.voiceCallLastCorrection, { dark: true, id: 'voice-call-summary-fix' })}
        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:8px;">
          <button type="button" class="elsa-kbd-send" style="padding:12px 22px;" id="vc-call-again-btn">📞 Gọi thêm cuộc nữa</button>
          <button type="button" class="btn btn-secondary" id="vc-close-final-btn">Đóng về trang chính</button>
        </div>
      </div>
      <div></div>
    `;
    document.getElementById('vc-call-again-btn')?.addEventListener('click', () => openVoiceCallModal(ui.voiceCallTopic));
    document.getElementById('vc-close-final-btn')?.addEventListener('click', () => endVoiceCallModal(false));
    return;
  }

  const isSpeaking = ui.voiceCallState === 'speaking';
  const isListening = ui.voiceCallState === 'listening';
  const isThinking = ui.voiceCallState === 'thinking';
  const imgSrc = isSpeaking ? './assets/coach-desk-speaking.jpg' : './assets/coach-desk-listening.jpg';
  const stateLabel = isSpeaking
    ? '🔊 Cô Emma đang nói... (Tự mở Mic sau khi nói xong)'
    : isListening
      ? '🎙 Đang lắng nghe anh... Cứ nói tự nhiên, ngưng 1.5s tự gửi!'
      : isThinking
        ? '🧠 Cô Emma đang suy nghĩ & soát lỗi...'
        : '✨ Chạm Micro bên dưới để trả lời Cô Emma';

  container.innerHTML = `
    <div>
      <div class="voice-call-top">
        <span class="voice-call-timer" id="voice-call-timer">● ${formatCallDuration(ui.voiceCallSeconds)}</span>
        <div style="display:flex; gap:6px;">
          <button type="button" class="voice-call-topic-pill ${ui.voiceCallBlind ? 'active' : ''}" id="vc-toggle-blind-btn">
            ${ui.voiceCallBlind ? '🎧 Tắt chữ: BẬT' : '🎧 Tắt chữ (Luyện tai)'}
          </button>
          <button type="button" class="voice-call-topic-pill" id="vc-close-top-btn" aria-label="Đóng cuộc gọi">✕</button>
        </div>
      </div>

      <div class="voice-call-topics" style="margin-top:12px;">
        ${Object.entries(VOICE_CALL_TOPICS)
          .map(
            ([key, t]) => `
          <button type="button" class="voice-call-topic-pill ${ui.voiceCallTopic === key ? 'active' : ''}" data-vc-topic="${key}">
            ${esc(t.label)}
          </button>
        `
          )
          .join('')}
      </div>
    </div>

    <div class="voice-call-center">
      <div class="voice-call-avatar-ring ${isSpeaking ? 'speaking' : isListening ? 'listening' : ''}">
        <img src="${imgSrc}" alt="Coach Emma Live Call" />
      </div>
      <div>
        <h2 id="voice-call-status-title" style="font-size:21px; margin:0 0 4px;">Coach Emma · Gọi rảnh tay</h2>
        <div style="font-size:13px; color:#7dd3fc; font-weight:600;">${esc(stateLabel)}</div>
      </div>

      <div class="voice-call-caption" id="vc-caption-box">
        ${
          ui.voiceCallBlind
            ? `<span style="opacity:0.8; font-size:14px;">🔒 Đang tắt chữ để luyện tai thật như gọi đối tác nước ngoài!</span>`
            : `
              <div>"${esc(ui.voiceCallCaptionEn)}"</div>
              ${ui.voiceCallCaptionVi ? `<div style="font-size:12.5px; font-weight:400; color:#cbd5e1; margin-top:6px;">${esc(ui.voiceCallCaptionVi)}</div>` : ''}
            `
        }
      </div>

      <canvas id="voice-call-waveform" class="waveform-canvas ${isListening ? '' : 'hidden'}"></canvas>
      ${isListening ? `<div id="voice-call-live-said" style="font-size:14px; color:#bae6fd;">${ui.voiceCallInterim ? `"${esc(ui.voiceCallInterim)}"` : 'Nói tiếng Anh ngay lúc này...'}</div>` : ''}

      ${
        ui.voiceCallLastCorrection?.hasMistakes
          ? renderEnglishCorrectionBlock(ui.voiceCallLastCorrection, { dark: true, id: 'vc-inline-fix' })
          : ''
      }
    </div>

    <div style="display:flex; flex-direction:column; gap:12px;">
      <div class="voice-call-controls">
        <button type="button" class="elsa-side-btn" id="vc-replay-btn" title="Nghe lại câu Cô Emma vừa nói">
          ${PLAY_SVG}
        </button>

        <button type="button" class="mic-btn-main ${isListening ? 'listening' : ''}" id="vc-mic-btn" aria-label="${isListening ? 'Dừng nói' : 'Nói ngay'}">
          ${isListening ? STOP_SVG : MIC_SVG}
        </button>

        <button type="button" class="elsa-side-btn ${ui.voiceCallKbdOpen ? 'active' : ''}" id="vc-kbd-toggle-btn" title="Gõ nhanh nếu đang ở nơi ồn">
          ${KEYBOARD_SVG}
        </button>

        <button type="button" class="voice-call-hangup" id="vc-hangup-btn" aria-label="Kết thúc cuộc gọi" title="Kết thúc cuộc gọi">
          📵
        </button>
      </div>

      <div class="elsa-kbd-drawer ${ui.voiceCallKbdOpen ? '' : 'hidden'}" id="vc-kbd-drawer">
        <input type="text" id="vc-text-input" class="text-input" placeholder="Gõ câu trả lời tiếng Anh..." />
        <button type="button" class="elsa-kbd-send" id="vc-text-submit">Gửi →</button>
      </div>
    </div>
  `;

  document.getElementById('vc-close-top-btn')?.addEventListener('click', () => endVoiceCallModal(false));
  document.getElementById('vc-hangup-btn')?.addEventListener('click', () => endVoiceCallModal(true));
  document.getElementById('vc-toggle-blind-btn')?.addEventListener('click', () => {
    ui.voiceCallBlind = !ui.voiceCallBlind;
    renderVoiceCallModal();
  });
  document.getElementById('vc-replay-btn')?.addEventListener('click', () => {
    if (ui.voiceCallCaptionEn) speechEngine.speak(ui.voiceCallCaptionEn);
  });
  document.getElementById('vc-mic-btn')?.addEventListener('click', () => {
    if (ui.voiceCallState === 'listening') {
      speechEngine.stopListening();
      ui.voiceCallState = 'idle';
      renderVoiceCallModal();
    } else {
      speechEngine.stopSpeaking();
      startVoiceCallListening();
    }
  });
  document.getElementById('vc-kbd-toggle-btn')?.addEventListener('click', () => {
    ui.voiceCallKbdOpen = !ui.voiceCallKbdOpen;
    renderVoiceCallModal();
    if (ui.voiceCallKbdOpen) setTimeout(() => document.getElementById('vc-text-input')?.focus(), 30);
  });
  document.getElementById('vc-text-submit')?.addEventListener('click', () => {
    const val = document.getElementById('vc-text-input')?.value.trim();
    if (val) handleVoiceCallUserTurn(val);
  });
  document.getElementById('vc-text-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = e.target.value.trim();
      if (val) handleVoiceCallUserTurn(val);
    }
  });
  container.querySelectorAll('[data-vc-topic]').forEach((btn) => {
    btn.addEventListener('click', () => openVoiceCallModal(btn.dataset.vcTopic));
  });
}

function init() {
  document.getElementById('focus-exit-btn')?.addEventListener('click', () => {
    setFocusMode(false);
    renderMain();
  });

  syncSpeechEngineFromStorage();

  speechEngine.onSpeakingState((state) => {
    syncCoachStages(state);
  });

  speechEngine.onVoicesReady(() => {
    syncShellMeta();
    if (ui.tab === 'reminders') renderMain();
  });

  document.getElementById('alarm-start-study-btn')?.addEventListener('click', () => {
    reminderEngine.dismissAlarm();
    closeAlarmModal();
    ui.convSubMode = 'turbo';
    switchTab('conversation');
    showToast('🚀 Đã tắt chuông — Bắt đầu Tăng tốc 5 phút!', 'Chúc anh có buổi luyện giọng Mỹ thật sung sức!');
  });

  document.getElementById('alarm-snooze-btn')?.addEventListener('click', () => {
    reminderEngine.snoozeAlarm(10);
    closeAlarmModal();
    showToast('⏰ Đã hẹn báo lại sau 10 phút!', 'USpeak Daily sẽ reo chuông nhắc lại anh sau 10 phút nữa.');
    if (ui.tab === 'reminders') renderMain();
  });

  document.getElementById('alarm-dismiss-btn')?.addEventListener('click', () => {
    reminderEngine.dismissAlarm();
    closeAlarmModal();
    if (ui.tab === 'reminders') renderMain();
  });

  document.getElementById('alarm-sync-phone-btn')?.addEventListener('click', () => {
    reminderEngine.dismissAlarm();
    closeAlarmModal();
    reminderEngine.downloadCalendarICS();
    switchTab('reminders');
    showToast(
      '📲 Đang cài Báo thức ra Màn hình khóa iPhone!',
      'Anh bấm Tải về → chạm file .ics → bấm "Thêm tất cả" vào Lịch iPhone để máy tự báo kể cả khi tắt Safari nhé!'
    );
  });

  reminderEngine.start(
    ({ title, body }) => {
      showToast(title, body);
    },
    (payload) => {
      openAlarmModal(payload);
    }
  );

  // Refresh countdown banner every minute when viewing Reminders tab
  setInterval(() => {
    if (ui.tab === 'reminders') {
      const next = reminderEngine.getNextAlarmInfo();
      const pill = document.getElementById('alarm-countdown-text');
      if (pill) pill.textContent = next ? `⏳ ${next.countdownText}` : 'Đang tắt';
    }
  }, 60000);

  if ('serviceWorker' in navigator) {
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded) return;
      swReloaded = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Hydrate user-created custom roleplays into scenario pool
  (storage.getState().elsa?.customRoleplays || []).forEach((rp) => registerCustomRoleplayScenario(rp));

  // Close modals on backdrop click
  document.getElementById('journey-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'journey-modal') closeJourneyModal();
  });
  document.getElementById('voice-studio-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'voice-studio-modal') closeVoiceStudioModal();
  });

  renderMain();
}

init();

