// USpeak Daily — Persistent Local State, Streak Tracker & Spaced Repetition (SRS) Vocab Manager

import { ALL_DEFAULT_VOCAB } from '../data/curriculum.js';

const STORAGE_KEY = 'uspeak_daily_state_v1';

function todayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysISO(baseISO, days) {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function defaultState() {
  const today = todayISO();
  return {
    profile: {
      name: 'Anh Đức',
      dailyGoalMin: 15,
      dailySpokenGoal: 20,
      preferredVoice: '',
      voicePreset: 'warm-coach',
      speechRate: 0.91,
      speechPitch: 0.91,
      useNativeWordAudio: true,
      handsFreeCall: false,
      aiTtsProvider: 'browser', // 'browser' | 'gemini' | 'openai'
      aiTtsApiKey: '',
      aiTtsVoice: 'sage',
      geminiApiKey: '',
      geminiTtsVoice: 'Sulafat',
      voiceTuningVersion: 2,
      autoSpeakCoach: true,
    },
    stats: {
      streak: 1,
      bestStreak: 1,
      lastPracticeDate: today,
      totalXp: 0,
      todayXp: 0,
      todayMinutes: 0,
      todaySpokenTurns: 0,
      totalSpokenTurns: 0,
      todayDate: today,
      gems: 10,
      activeDates: [],
      scoresHistory: [], // { date, score, label }
    },
    roadmap: {
      currentDay: 1,
      completedDays: [], // [1, 2, ...]
      dayStepProgress: {}, // { "1": { vocab: true, sentences: false, roleplay: false } }
    },
    vocab: {
      srs: {}, // { [wordId]: { level: 0..4, nextReview: 'YYYY-MM-DD', lastScore: 88, reviews: 1 } }
      customWords: [], // { id, word, ipa, pos, vi, example, tip, day: 0, topic: 'Từ vựng cá nhân' }
    },
    reminders: {
      enabled: true,
      morningEnabled: true,
      eveningEnabled: true,
      alarmSoundEnabled: true,
      morningTime: '07:30',
      morningLabel: 'Ôn 5 từ vựng & khởi động giọng Mỹ',
      eveningTime: '21:00',
      eveningLabel: 'Luyện phát âm & giao tiếp 10 phút với Coach Emma',
      daysOfWeek: [1, 2, 3, 4, 5, 6, 0], // All 7 days
      email: '',
      emailEnabled: true,
      emailWebhookUrl: '',
      lastEmailSentAt: null,
      snoozeUntil: null,
      lastFiredKeys: {}, // { '2026-12-17_morning': true }
    },
    game: {
      unlockedStage: 1,
      stageStars: {}, // { "1": 3 }
      stageBestScore: {}, // { "1": 94 }
      bestCombo: 0,
    },
    teacher: {
      completedClasses: [],
      weakWords: {}, // { "vehicle": { count: 2, lastScore: 55 } }
    },
    skills: {
      pronunciation: [], // recent scores 0..100
      intonation: [],
      fluency: [],
      listening: [],
      execVocab: [],
      grammar: [],
    },
    meetingPreps: [], // saved 3-min instant meeting prep packs
    elsa: {
      missionDate: today,
      completedMissions: [], // ['phoneme', 'roleplay', 'grammar']
      completedChapterLessons: [], // ['ch1-l1', ...]
      completedGrammar: [], // ['gram-1', ...]
      speechAnalyses: [], // recent 5-axis analyses
      savedMeetings: [], // recent recorded meeting reports
      bookmarkedSets: [], // ['set-ev-exec', ...]
      customRoleplays: [], // user-created roleplay scenarios
    },
  };
}

class StorageManager {
  constructor() {
    this.state = this._load();
    this._rolloverDayIfNeeded();
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const mergedProfile = { ...base.profile, ...(parsed.profile || {}) };
      // One-time auto-upgrade from legacy bright/harsh pitch (1.02) to warm & fluent voice (0.91)
      if (!parsed.profile || (parsed.profile.voiceTuningVersion || 0) < 2) {
        if (typeof mergedProfile.speechPitch !== 'number' || mergedProfile.speechPitch >= 0.98) {
          mergedProfile.speechPitch = 0.91;
        }
        if (typeof mergedProfile.speechRate !== 'number' || mergedProfile.speechRate === 0.94) {
          mergedProfile.speechRate = 0.91;
        }
        mergedProfile.voicePreset = mergedProfile.voicePreset || 'warm-coach';
        mergedProfile.voiceTuningVersion = 2;
      }
      return {
        ...base,
        ...parsed,
        profile: mergedProfile,
        stats: { ...base.stats, ...(parsed.stats || {}) },
        roadmap: { ...base.roadmap, ...(parsed.roadmap || {}) },
        vocab: { ...base.vocab, ...(parsed.vocab || {}) },
        reminders: { ...base.reminders, ...(parsed.reminders || {}) },
        game: { ...base.game, ...(parsed.game || {}) },
        teacher: { ...base.teacher, ...(parsed.teacher || {}) },
        skills: { ...base.skills, ...(parsed.skills || {}) },
        meetingPreps: Array.isArray(parsed.meetingPreps) ? parsed.meetingPreps : [],
        elsa: { ...base.elsa, ...(parsed.elsa || {}) },
      };
    } catch (_) {
      return defaultState();
    }
  }

  _rolloverDayIfNeeded() {
    const today = todayISO();
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    if (this.state.elsa.missionDate !== today) {
      this.state.elsa.missionDate = today;
      this.state.elsa.completedMissions = [];
    }
    if (this.state.stats.todayDate !== today) {
      const yesterday = addDaysISO(today, -1);
      if (this.state.stats.lastPracticeDate !== yesterday && this.state.stats.lastPracticeDate !== today) {
        // Streak resets only when a full day was missed
        this.state.stats.streak = 0;
      }
      this.state.stats.todayDate = today;
      this.state.stats.todayXp = 0;
      this.state.stats.todayMinutes = 0;
      this.state.stats.todaySpokenTurns = 0;
      this.save();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (_) {
      // ignore quota errors
    }
  }

  getState() {
    this._rolloverDayIfNeeded();
    return this.state;
  }

  recordActivity({ xp = 10, minutes = 1, spokenTurns = 0, score = null, label = '' } = {}) {
    this._rolloverDayIfNeeded();
    const today = todayISO();

    if (this.state.stats.lastPracticeDate !== today) {
      const yesterday = addDaysISO(today, -1);
      if (this.state.stats.lastPracticeDate === yesterday) {
        this.state.stats.streak += 1;
      } else {
        this.state.stats.streak = Math.max(1, this.state.stats.streak || 1);
      }
      this.state.stats.lastPracticeDate = today;
    } else if (this.state.stats.streak === 0) {
      this.state.stats.streak = 1;
    }

    this.state.stats.bestStreak = Math.max(this.state.stats.bestStreak, this.state.stats.streak);
    if (!Array.isArray(this.state.stats.activeDates)) this.state.stats.activeDates = [];
    if (!this.state.stats.activeDates.includes(today)) {
      this.state.stats.activeDates.push(today);
      if (this.state.stats.activeDates.length > 60) {
        this.state.stats.activeDates = this.state.stats.activeDates.slice(-60);
      }
    }
    this.state.stats.totalXp += xp;
    this.state.stats.todayXp += xp;
    this.state.stats.todayMinutes = Math.round((this.state.stats.todayMinutes + minutes) * 10) / 10;
    if (spokenTurns > 0) {
      this.state.stats.todaySpokenTurns = (this.state.stats.todaySpokenTurns || 0) + spokenTurns;
      this.state.stats.totalSpokenTurns = (this.state.stats.totalSpokenTurns || 0) + spokenTurns;
    }

    if (typeof score === 'number' && score > 0) {
      this.state.stats.scoresHistory.push({
        date: today,
        score,
        label,
      });
      if (this.state.stats.scoresHistory.length > 60) {
        this.state.stats.scoresHistory = this.state.stats.scoresHistory.slice(-60);
      }
    }
    this.save();
  }

  markDayStep(dayNum, stepKey) {
    const key = String(dayNum);
    if (!this.state.roadmap.dayStepProgress[key]) {
      this.state.roadmap.dayStepProgress[key] = { vocab: false, sentences: false, roleplay: false };
    }
    this.state.roadmap.dayStepProgress[key][stepKey] = true;

    const p = this.state.roadmap.dayStepProgress[key];
    if (p.vocab && p.sentences && p.roleplay) {
      if (!this.state.roadmap.completedDays.includes(dayNum)) {
        this.state.roadmap.completedDays.push(dayNum);
        this.state.roadmap.completedDays.sort((a, b) => a - b);
      }
      if (this.state.roadmap.currentDay <= dayNum && dayNum < 35) {
        this.state.roadmap.currentDay = dayNum + 1;
      }
    }
    this.save();
  }

  getAllVocab() {
    const custom = this.state.vocab.customWords || [];
    const srsMap = this.state.vocab.srs || {};
    const today = todayISO();

    return [...custom, ...ALL_DEFAULT_VOCAB].map((item) => {
      const srs = srsMap[item.id] || { level: 0, nextReview: today, lastScore: null, reviews: 0 };
      const isDue = srs.level === 0 || srs.nextReview <= today;
      const status = srs.level >= 3 ? 'mastered' : srs.reviews > 0 ? 'learning' : 'new';
      return {
        ...item,
        srs,
        isDue,
        status,
      };
    });
  }

  reviewVocab(wordId, quality = 'good', score = null) {
    // quality: 'again' | 'good' | 'easy'
    const today = todayISO();
    const cur = this.state.vocab.srs[wordId] || { level: 0, nextReview: today, lastScore: null, reviews: 0 };
    let nextLevel = cur.level;
    let intervalDays = 1;

    if (quality === 'again') {
      nextLevel = Math.max(0, cur.level - 1);
      intervalDays = 0; // review again today
    } else if (quality === 'good') {
      nextLevel = Math.min(4, cur.level + 1);
      intervalDays = [1, 2, 4, 7, 14][nextLevel] || 7;
    } else if (quality === 'easy') {
      nextLevel = Math.min(4, cur.level + 2);
      intervalDays = [2, 4, 7, 14, 30][nextLevel] || 14;
    }

    this.state.vocab.srs[wordId] = {
      level: nextLevel,
      nextReview: addDaysISO(today, intervalDays),
      lastScore: typeof score === 'number' ? score : cur.lastScore,
      reviews: cur.reviews + 1,
    };

    this.recordActivity({ xp: quality === 'again' ? 5 : 12, minutes: 0.5, score, label: `Vocab ${wordId}` });
    this.save();
  }

  addCustomWord({ word, ipa, vi, example, tip }) {
    const id = `custom-${Date.now()}`;
    const entry = {
      id,
      day: 0,
      topic: 'Từ vựng cá nhân',
      word: word.trim(),
      ipa: (ipa || '').trim() || '/.../',
      pos: 'custom',
      vi: vi.trim(),
      example: (example || '').trim() || `I use "${word.trim()}" in my daily English practice.`,
      tip: (tip || '').trim() || 'Nghe giọng Mỹ chuẩn rồi đọc lại to rõ 3 lần để nhớ sâu.',
    };
    this.state.vocab.customWords.unshift(entry);
    this.save();
    return entry;
  }

  deleteCustomWord(wordId) {
    this.state.vocab.customWords = (this.state.vocab.customWords || []).filter((w) => w.id !== wordId);
    delete this.state.vocab.srs[wordId];
    this.save();
  }

  updateProfile(patch) {
    this.state.profile = { ...this.state.profile, ...patch };
    this.save();
  }

  updateReminders(patch) {
    this.state.reminders = { ...this.state.reminders, ...patch };
    this.save();
  }

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || !parsed.stats || !parsed.roadmap) {
      throw new Error('File sao lưu không hợp lệ.');
    }
    this.state = { ...defaultState(), ...parsed };
    this.save();
    return this.state;
  }

  recordGameStagePass({ stage, score, passScore, xp = 40, combo = 1, totalStages = 12 }) {
    const key = String(stage);
    const stars = score >= 92 ? 3 : score >= Math.min(90, passScore + 6) ? 2 : 1;
    const prevStars = this.state.game.stageStars[key] || 0;
    const prevBest = this.state.game.stageBestScore[key] || 0;

    this.state.game.stageStars[key] = Math.max(prevStars, stars);
    this.state.game.stageBestScore[key] = Math.max(prevBest, score);
    this.state.game.bestCombo = Math.max(this.state.game.bestCombo || 0, combo);

    if (stage >= this.state.game.unlockedStage && stage < totalStages) {
      this.state.game.unlockedStage = stage + 1;
    }

    this.recordActivity({
      xp,
      minutes: 1,
      spokenTurns: 1,
      score,
      label: `Game Stage ${stage}`,
    });
    this.save();
    return { stars, unlockedStage: this.state.game.unlockedStage };
  }

  recordWeakWords(scoreObj) {
    if (!scoreObj?.words?.length) return;
    const map = this.state.teacher.weakWords || {};
    for (const w of scoreObj.words) {
      const clean = String(w.normalized || w.display || '')
        .toLowerCase()
        .replace(/[^a-z'-]/g, '');
      if (!clean || clean.length < 3) continue;
      if (w.score < 72) {
        const cur = map[clean] || { count: 0, lastScore: w.score };
        map[clean] = { count: cur.count + 1, lastScore: w.score };
      } else if (w.score >= 90 && map[clean]) {
        // Mastered! Reduce weakness count
        map[clean].count -= 1;
        if (map[clean].count <= 0) delete map[clean];
      }
    }
    this.state.teacher.weakWords = map;
    this.save();
  }

  getTopWeakWords(limit = 8) {
    const map = this.state.teacher?.weakWords || {};
    return Object.entries(map)
      .map(([word, info]) => ({ word, ...info }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  markClassCompleted(classId) {
    if (!this.state.teacher.completedClasses.includes(classId)) {
      this.state.teacher.completedClasses.push(classId);
    }
    this.recordActivity({ xp: 80, minutes: 8, label: `Live Class ${classId}` });
    this.save();
  }

  getAverageScore() {
    const hist = this.state.stats.scoresHistory || [];
    if (!hist.length) return 0;
    const recent = hist.slice(-15);
    return Math.round(recent.reduce((a, b) => a + b.score, 0) / recent.length);
  }

  // ==================== GÓI 2: 5-SKILL ELSA RADAR METRICS ====================
  recordSkillScore(domain, score) {
    const valid = ['pronunciation', 'intonation', 'fluency', 'listening', 'execVocab', 'grammar'];
    if (!valid.includes(domain)) return;
    const clamped = Math.max(20, Math.min(100, Math.round(Number(score) || 0)));
    if (!this.state.skills) {
      this.state.skills = { pronunciation: [], intonation: [], fluency: [], listening: [], execVocab: [], grammar: [] };
    }
    const arr = this.state.skills[domain] || [];
    arr.push(clamped);
    if (arr.length > 25) arr.splice(0, arr.length - 25);
    this.state.skills[domain] = arr;
    this.save();
  }

  getSkillRadarMetrics() {
    const sk = this.state.skills || {};
    const avgOf = (arr, fallback) => {
      if (!Array.isArray(arr) || !arr.length) return fallback;
      const recent = arr.slice(-10);
      return Math.round(recent.reduce((a, b) => a + b, 0) / recent.length);
    };

    const baseAvg = this.getAverageScore();
    const allVocab = this.getAllVocab();
    const masteredCount = allVocab.filter((w) => w.status === 'mastered' || w.status === 'learning').length;
    const vocabProgressScore = Math.min(98, 48 + Math.round((masteredCount / Math.max(1, allVocab.length)) * 50));

    const pronunciation = avgOf(sk.pronunciation, baseAvg || 64);
    const intonation = avgOf(sk.intonation, baseAvg ? Math.max(52, baseAvg - 4) : 60);
    const fluency = avgOf(sk.fluency, baseAvg ? Math.max(54, baseAvg - 2) : 58);
    const listening = avgOf(sk.listening, 56);
    const execVocab = avgOf(sk.execVocab, vocabProgressScore);

    const overall = Math.round((pronunciation + intonation + fluency + listening + execVocab) / 5);
    return {
      overall,
      axes: [
        { key: 'pronunciation', label: 'Phát âm Mỹ', short: 'Phát âm', score: pronunciation },
        { key: 'intonation', label: 'Ngữ điệu & Trọng âm', short: 'Ngữ điệu', score: intonation },
        { key: 'fluency', label: 'Độ trôi chảy', short: 'Trôi chảy', score: fluency },
        { key: 'listening', label: 'Phản xạ Nghe', short: 'Nghe ẩn chữ', score: listening },
        { key: 'execVocab', label: 'Vốn từ Giám đốc', short: 'Từ vựng EV', score: execVocab },
      ],
    };
  }

  // ==================== GÓI 3: SAVED 3-MIN MEETING PREPS ====================
  saveMeetingPrep(prep) {
    if (!prep || !prep.id) return;
    const list = Array.isArray(this.state.meetingPreps) ? [...this.state.meetingPreps] : [];
    const filtered = list.filter((p) => p.id !== prep.id);
    filtered.unshift({ ...prep, savedAt: new Date().toISOString() });
    this.state.meetingPreps = filtered.slice(0, 10);
    this.save();
  }

  getMeetingPreps() {
    return Array.isArray(this.state.meetingPreps) ? this.state.meetingPreps : [];
  }

  deleteMeetingPrep(id) {
    this.state.meetingPreps = (this.state.meetingPreps || []).filter((p) => p.id !== id);
    this.save();
  }

  // ==================== ELSA SUITE: WEEKLY DROPLETS, MISSIONS, AI TOOLS ====================
  getWeeklyActivityDays() {
    this._rolloverDayIfNeeded();
    const today = todayISO();
    const activeSet = new Set(this.state.stats.activeDates || []);
    if ((this.state.stats.todaySpokenTurns || 0) > 0 || (this.state.stats.todayXp || 0) > 0) {
      activeSet.add(today);
    }
    const dayLabels = ['CN', 'Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7'];
    const result = [];
    for (let offset = -6; offset <= 0; offset++) {
      const iso = addDaysISO(today, offset);
      const [y, m, d] = iso.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      result.push({
        iso,
        label: dayLabels[dt.getDay()],
        isToday: offset === 0,
        active: activeSet.has(iso),
      });
    }
    return result;
  }

  completeDailyMission(missionId, rewardGems = 5, rewardXp = 30) {
    this._rolloverDayIfNeeded();
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const done = this.state.elsa.completedMissions || [];
    if (done.includes(missionId)) return false;
    done.push(missionId);
    this.state.elsa.completedMissions = done;
    this.state.stats.gems = (this.state.stats.gems || 10) + rewardGems;
    this.recordActivity({ xp: rewardXp, minutes: 1, label: `Mission ${missionId}` });
    this.save();
    return true;
  }

  markChapterLessonDone(lessonId) {
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = this.state.elsa.completedChapterLessons || [];
    if (!list.includes(lessonId)) {
      list.push(lessonId);
      this.state.elsa.completedChapterLessons = list;
      this.state.stats.gems = (this.state.stats.gems || 10) + 3;
      this.save();
    }
  }

  markGrammarDone(grammarId, score = 85) {
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = this.state.elsa.completedGrammar || [];
    if (!list.includes(grammarId)) {
      list.push(grammarId);
      this.state.elsa.completedGrammar = list;
    }
    this.recordSkillScore('grammar', score);
    this.completeDailyMission('grammar', 5, 30);
    this.save();
  }

  recordSpeechAnalysis(analysis) {
    if (!analysis) return;
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = Array.isArray(this.state.elsa.speechAnalyses) ? [...this.state.elsa.speechAnalyses] : [];
    list.unshift(analysis);
    this.state.elsa.speechAnalyses = list.slice(0, 12);
    if (analysis.scores) {
      this.recordSkillScore('pronunciation', analysis.scores.pronunciation);
      this.recordSkillScore('fluency', analysis.scores.fluency);
      this.recordSkillScore('intonation', analysis.scores.intonation);
      this.recordSkillScore('grammar', analysis.scores.grammar);
      this.recordSkillScore('execVocab', analysis.scores.vocabulary);
    }
    this.state.stats.gems = (this.state.stats.gems || 10) + 6;
    this.recordActivity({
      xp: 45,
      minutes: Math.max(1, Math.round((analysis.durationSec || 20) / 30)),
      spokenTurns: 2,
      score: analysis.overall,
      label: 'Speech Analyzer',
    });
    this.save();
  }

  saveMeetingRecord(report) {
    if (!report) return;
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = Array.isArray(this.state.elsa.savedMeetings) ? [...this.state.elsa.savedMeetings] : [];
    list.unshift(report);
    this.state.elsa.savedMeetings = list.slice(0, 10);
    this.state.stats.gems = (this.state.stats.gems || 10) + 8;
    this.recordActivity({
      xp: 55,
      minutes: Math.max(2, Math.round((report.durationSec || 60) / 60)),
      spokenTurns: Math.max(1, report.segmentCount || 1),
      score: report.overall,
      label: 'Meeting Recorder',
    });
    this.save();
  }

  toggleBookmarkSet(setId) {
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = Array.isArray(this.state.elsa.bookmarkedSets) ? [...this.state.elsa.bookmarkedSets] : [];
    const idx = list.indexOf(setId);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(setId);
    this.state.elsa.bookmarkedSets = list;
    this.save();
    return idx < 0;
  }

  addCustomRoleplay(roleplayObj) {
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = Array.isArray(this.state.elsa.customRoleplays) ? [...this.state.elsa.customRoleplays] : [];
    list.unshift(roleplayObj);
    this.state.elsa.customRoleplays = list.slice(0, 12);
    this.save();
  }
}

export const storage = new StorageManager();

