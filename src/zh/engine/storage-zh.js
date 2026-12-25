// HuaSpeak Daily — Lưu trữ tiến độ học Tiếng Trung Giản Thể tách biệt 100% khỏi trang Tiếng Anh

const STORAGE_KEY_ZH = 'huaspeak_daily_zh_v1';

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDaysISO(baseISO, days) {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function defaultState() {
  const today = todayISO();
  return {
    version: 2,
    profile: {
      name: 'Chị yêu',
      dailyMinutesGoal: 15,
      dailySpokenGoal: 20,
      preferredVoiceURI: '',
      voicePreset: 'warm-lin',
      speechRate: 0.91,
      speechPitch: 0.93,
      aiTtsProvider: 'browser',
      openaiApiKey: '',
      openaiVoice: 'sage',
      geminiApiKey: '',
      geminiTtsVoice: 'Sulafat',
      handsFreeMode: false,
      showPinyin: true,
    },
    reminder: {
      enabled: true,
      time: '20:30',
      days: [1, 2, 3, 4, 5, 6, 0],
      lastNotifiedDate: '',
    },
    stats: {
      xp: 0,
      gems: 10,
      streak: 1,
      longestStreak: 1,
      lastActiveDate: today,
      activeDates: [],
      todayMinutes: 0,
      todaySpokenTurns: 0,
      totalSpokenTurns: 0,
      todayDate: today,
      sessionsCompleted: 0,
      scoreSum: 0,
      scoreCount: 0,
    },
    skills: {
      pronunciation: [],
      fluency: [],
      intonation: [],
      grammar: [],
      vocab: [],
    },
    elsa: {
      missionDate: today,
      completedMissions: [],
      completedChapterLessons: [],
      completedGrammar: [],
      speechAnalyses: [],
      savedMeetings: [],
      bookmarkedSets: [],
      customRoleplays: [],
    },
    completedDays: [],
    completedScenarios: [],
    completedClasses: [],
    game: {
      unlockedStage: 1,
      stageStars: {},
      bestScores: {},
      combo: 0,
      bestCombo: 0,
    },
    vocabSRS: {},
    weakWords: {},
  };
}

class ChineseStorageManager {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
    this.syncDayRollover();
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) {
      try {
        fn(this.state);
      } catch {
        // ignore
      }
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ZH);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const def = defaultState();
      return {
        ...def,
        ...parsed,
        profile: { ...def.profile, ...(parsed.profile || {}) },
        reminder: { ...def.reminder, ...(parsed.reminder || {}) },
        stats: { ...def.stats, ...(parsed.stats || {}) },
        skills: { ...def.skills, ...(parsed.skills || {}) },
        elsa: { ...def.elsa, ...(parsed.elsa || {}) },
        game: { ...def.game, ...(parsed.game || {}) },
        completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
        completedScenarios: Array.isArray(parsed.completedScenarios) ? parsed.completedScenarios : [],
        completedClasses: Array.isArray(parsed.completedClasses) ? parsed.completedClasses : [],
        vocabSRS: parsed.vocabSRS || {},
        weakWords: parsed.weakWords || {},
      };
    } catch {
      return defaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY_ZH, JSON.stringify(this.state));
    } catch {
      // ignore quota errors
    }
    this.emit();
  }

  getState() {
    return this.state;
  }

  syncDayRollover() {
    const today = todayISO();
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    if (this.state.elsa.missionDate !== today) {
      this.state.elsa.missionDate = today;
      this.state.elsa.completedMissions = [];
    }
    if (this.state.stats.todayDate !== today) {
      const last = this.state.stats.lastActiveDate;
      const diffDays = last ? Math.round((new Date(today) - new Date(last)) / 86400000) : 1;
      if (diffDays === 1) {
        this.state.stats.streak += 1;
        this.state.stats.longestStreak = Math.max(this.state.stats.longestStreak, this.state.stats.streak);
      } else if (diffDays > 1) {
        this.state.stats.streak = 1;
      }
      this.state.stats.todayDate = today;
      this.state.stats.lastActiveDate = today;
      this.state.stats.todayMinutes = 0;
      this.state.stats.todaySpokenTurns = 0;
      this.save();
    }
  }

  updateProfile(partial) {
    this.state.profile = { ...this.state.profile, ...partial };
    this.save();
  }

  updateReminder(partial) {
    this.state.reminder = { ...this.state.reminder, ...partial };
    this.save();
  }

  addProgress({ xp = 0, minutes = 0, score = null, spokenTurns = 0 }) {
    this.syncDayRollover();
    const today = todayISO();
    if (!Array.isArray(this.state.stats.activeDates)) this.state.stats.activeDates = [];
    if (!this.state.stats.activeDates.includes(today)) {
      this.state.stats.activeDates.push(today);
      if (this.state.stats.activeDates.length > 60) {
        this.state.stats.activeDates = this.state.stats.activeDates.slice(-60);
      }
    }
    this.state.stats.xp += xp;
    this.state.stats.todayMinutes = Math.round((this.state.stats.todayMinutes + minutes) * 10) / 10;
    this.state.stats.todaySpokenTurns += spokenTurns;
    this.state.stats.totalSpokenTurns += spokenTurns;
    if (typeof score === 'number' && !Number.isNaN(score)) {
      this.state.stats.scoreSum += score;
      this.state.stats.scoreCount += 1;
    }
    this.save();
  }

  getAverageScore() {
    if (!this.state.stats.scoreCount) return 0;
    return Math.round(this.state.stats.scoreSum / this.state.stats.scoreCount);
  }

  markDayComplete(dayNum, score = 85) {
    if (!this.state.completedDays.includes(dayNum)) {
      this.state.completedDays.push(dayNum);
    }
    this.state.stats.sessionsCompleted += 1;
    this.addProgress({ xp: 60, minutes: 4, score });
  }

  markScenarioComplete(scenarioId) {
    if (!this.state.completedScenarios.includes(scenarioId)) {
      this.state.completedScenarios.push(scenarioId);
    }
    this.addProgress({ xp: 45, minutes: 3 });
  }

  markClassComplete(classId, avgScore = 88) {
    if (!this.state.completedClasses.includes(classId)) {
      this.state.completedClasses.push(classId);
    }
    this.state.stats.sessionsCompleted += 1;
    this.addProgress({ xp: 80, minutes: 6, score: avgScore });
  }

  recordGameAttempt(stageNum, score, passThreshold, totalStages = 12) {
    const g = this.state.game;
    const passed = score >= passThreshold;
    const prevBest = g.bestScores[stageNum] || 0;
    if (score > prevBest) g.bestScores[stageNum] = score;

    let stars = 0;
    if (passed) {
      stars = score >= 93 ? 3 : score >= 85 ? 2 : 1;
      g.stageStars[stageNum] = Math.max(g.stageStars[stageNum] || 0, stars);
      g.combo = (g.combo || 0) + 1;
      g.bestCombo = Math.max(g.bestCombo || 0, g.combo);
      if (stageNum >= g.unlockedStage && stageNum < totalStages) {
        g.unlockedStage = stageNum + 1;
      }
      this.addProgress({ xp: 35 + stars * 10, minutes: 1, score, spokenTurns: 1 });
    } else {
      g.combo = 0;
      this.addProgress({ xp: 5, minutes: 0.5, score, spokenTurns: 1 });
    }

    return { passed, stars, unlockedStage: g.unlockedStage, combo: g.combo };
  }

  recordWeakWords(chars = []) {
    if (!Array.isArray(chars) || !chars.length) return;
    for (const ch of chars) {
      if (!ch) continue;
      this.state.weakWords[ch] = (this.state.weakWords[ch] || 0) + 1;
    }
    this.save();
  }

  getTopWeakWords(limit = 6) {
    return Object.entries(this.state.weakWords || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([word, count]) => ({ word, count }));
  }

  reviewVocab(wordId, grade, speakScore = null) {
    const prev = this.state.vocabSRS[wordId] || { intervalDays: 0, reps: 0, ease: 2.5, mastered: false };
    let intervalDays = prev.intervalDays;
    let reps = prev.reps;
    let ease = prev.ease;

    if (grade === 'again') {
      reps = 0;
      intervalDays = 0;
      ease = Math.max(1.3, ease - 0.2);
    } else if (grade === 'good') {
      reps += 1;
      intervalDays = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(intervalDays * ease);
    } else if (grade === 'easy') {
      reps += 1;
      ease = Math.min(2.8, ease + 0.15);
      intervalDays = reps === 1 ? 3 : Math.round(Math.max(2, intervalDays) * ease * 1.25);
    }

    const nextDue = new Date();
    nextDue.setDate(nextDue.getDate() + intervalDays);

    this.state.vocabSRS[wordId] = {
      intervalDays,
      reps,
      ease,
      dueDate: nextDue.toISOString().slice(0, 10),
      lastScore: speakScore ?? prev.lastScore ?? null,
      mastered: reps >= 2 && intervalDays >= 3,
    };

    this.addProgress({ xp: grade === 'again' ? 4 : 12, minutes: 0.5, score: speakScore });
  }

  getDueVocabIds(allWords) {
    const today = todayISO();
    return allWords
      .filter((w) => {
        const rec = this.state.vocabSRS[w.id];
        if (!rec) return true;
        return !rec.dueDate || rec.dueDate <= today;
      })
      .map((w) => w.id);
  }

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importJSON(raw) {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.stats) {
      throw new Error('File sao lưu tiếng Trung không hợp lệ.');
    }
    const def = defaultState();
    this.state = { ...def, ...parsed };
    this.save();
  }

  // ==================== BỘ TÍNH NĂNG ELSA CHO TIẾNG TRUNG ====================
  getWeeklyActivityDays() {
    this.syncDayRollover();
    const today = todayISO();
    const activeSet = new Set(this.state.stats.activeDates || []);
    if ((this.state.stats.todaySpokenTurns || 0) > 0 || (this.state.stats.todayMinutes || 0) > 0) {
      activeSet.add(today);
    }
    const labels = ['CN', 'Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7'];
    const out = [];
    for (let offset = -6; offset <= 0; offset++) {
      const iso = addDaysISO(today, offset);
      const [y, m, d] = iso.split('-').map(Number);
      out.push({
        iso,
        label: labels[new Date(y, m - 1, d).getDay()],
        isToday: offset === 0,
        active: activeSet.has(iso),
      });
    }
    return out;
  }

  recordSkillScore(domain, score) {
    const valid = ['pronunciation', 'fluency', 'intonation', 'grammar', 'vocab'];
    if (!valid.includes(domain)) return;
    if (!this.state.skills) this.state.skills = { pronunciation: [], fluency: [], intonation: [], grammar: [], vocab: [] };
    const clamped = Math.max(20, Math.min(100, Math.round(Number(score) || 0)));
    const arr = this.state.skills[domain] || [];
    arr.push(clamped);
    if (arr.length > 25) arr.splice(0, arr.length - 25);
    this.state.skills[domain] = arr;
    this.save();
  }

  completeDailyMission(missionId, rewardGems = 5, rewardXp = 30) {
    this.syncDayRollover();
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const done = this.state.elsa.completedMissions || [];
    if (done.includes(missionId)) return false;
    done.push(missionId);
    this.state.elsa.completedMissions = done;
    this.state.stats.gems = (this.state.stats.gems ?? 10) + rewardGems;
    this.addProgress({ xp: rewardXp, minutes: 1 });
    return true;
  }

  markChapterLessonDone(lessonId) {
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = this.state.elsa.completedChapterLessons || [];
    if (!list.includes(lessonId)) {
      list.push(lessonId);
      this.state.elsa.completedChapterLessons = list;
      this.state.stats.gems = (this.state.stats.gems ?? 10) + 3;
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
      this.recordSkillScore('vocab', analysis.scores.vocab);
    }
    this.state.stats.gems = (this.state.stats.gems ?? 10) + 6;
    this.addProgress({
      xp: 45,
      minutes: Math.max(1, Math.round((analysis.durationSec || 20) / 30)),
      score: analysis.overall,
      spokenTurns: 2,
    });
  }

  saveMeetingRecord(report) {
    if (!report) return;
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = Array.isArray(this.state.elsa.savedMeetings) ? [...this.state.elsa.savedMeetings] : [];
    list.unshift(report);
    this.state.elsa.savedMeetings = list.slice(0, 10);
    this.state.stats.gems = (this.state.stats.gems ?? 10) + 8;
    this.addProgress({
      xp: 55,
      minutes: Math.max(2, Math.round((report.durationSec || 60) / 60)),
      score: report.overall,
      spokenTurns: Math.max(1, report.segmentCount || 1),
    });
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

  addCustomRoleplay(rp) {
    if (!this.state.elsa) this.state.elsa = defaultState().elsa;
    const list = Array.isArray(this.state.elsa.customRoleplays) ? [...this.state.elsa.customRoleplays] : [];
    list.unshift(rp);
    this.state.elsa.customRoleplays = list.slice(0, 12);
    this.save();
  }
}

export const zhStorage = new ChineseStorageManager();
