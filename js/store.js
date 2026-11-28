import { todayISO } from './utils.js';

const STORAGE_KEY = 'dev_practice_lab_v1';

export function createInitialState() {
  return {
    version: 1,
    theme: 'light',
    dailyGoal: 3,
    learnerProfile: {
      education: 'BCA Student',
      level: 'Beginner to Intermediate',
      preferredLanguage: 'Python',
      startingPath: ['Python', 'Fundamentals', 'Conditional Statements', 'Loops']
    },
    // Section 15: Previously practised concepts (explicitly NOT marked as mastered)
    previouslyPractised: [
      { id: 'prev-vars', moduleId: 'py-m1', label: 'Variables' },
      { id: 'prev-io', moduleId: 'py-m1', label: 'Input and output' },
      { id: 'prev-conv', moduleId: 'py-m1', label: 'Type conversion' },
      { id: 'prev-cmp', moduleId: 'py-m1', label: 'Comparison operators' },
      { id: 'prev-if', moduleId: 'py-m2', label: 'if / elif / else' },
      { id: 'prev-logic', moduleId: 'py-m2', label: 'and / or / not' },
      { id: 'prev-max3', moduleId: 'py-m2', label: 'Finding the largest of three numbers' },
      { id: 'prev-range', moduleId: 'py-m2', label: 'Checking whether a number is within a range' },
      { id: 'prev-grade', moduleId: 'py-m2', label: 'Basic grading-system logic' }
    ],
    // Status: 'not_started' | 'practised' | 'in_progress' | 'mastered'
    moduleStatus: {
      'py-m1': 'practised',
      'py-m2': 'practised',
      'py-m3': 'in_progress'
    },
    currentFocus: {
      track: 'python',
      moduleId: 'py-m3',
      lessonTitle: 'Python for loops and range()',
      exerciseId: 'py-m3-ex1'
    },
    completedLessons: {}, // lessonId -> timestamp
    exerciseProgress: {}, // exerciseId -> { passed, bestScore, attempts, lastCode, lastAttemptAt, topic, track }
    mcqProgress: {}, // mcqId -> { answeredCorrectly, attempts, lastSelected, topic }
    assessmentScores: {}, // moduleId -> { score, total, pct, passed, date }
    aptitudeHistory: [], // [{ id, title, score, total, pct, durationSec, weakCategories, date }]
    attempts: [], // [{ id, itemId, title, track, moduleId, type, passed, score, timestamp }]
    bookmarks: [], // [itemId]
    dailyActivity: {}, // 'YYYY-MM-DD' -> { completedCount, attemptCount }
    projectProfile: {
      title: '',
      purpose: '',
      stack: 'Python / JavaScript / SQLite',
      database: '',
      auth: 'JWT or Session Cookies',
      apis: '',
      hosting: '',
      challenge: '',
      improvements: ''
    },
    interviewNotes: {} // questionId -> { confidence: 'needs_work'|'confident', notes: '' }
  };
}

let state = loadState();
const listeners = new Set();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      moduleStatus: { ...base.moduleStatus, ...(parsed.moduleStatus || {}) },
      projectProfile: { ...base.projectProfile, ...(parsed.projectProfile || {}) }
    };
  } catch {
    return createInitialState();
  }
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
  listeners.forEach((fn) => fn(state));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getState() {
  return state;
}

export function setTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  saveState();
}

export function setDailyGoal(goal) {
  const n = Math.max(1, Math.min(20, Number(goal) || 3));
  state.dailyGoal = n;
  saveState();
}

export function setCurrentFocus(focus) {
  state.currentFocus = { ...state.currentFocus, ...focus };
  saveState();
}

export function toggleBookmark(itemId) {
  const idx = state.bookmarks.indexOf(itemId);
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
  } else {
    state.bookmarks.push(itemId);
  }
  saveState();
  return idx < 0;
}

export function isBookmarked(itemId) {
  return state.bookmarks.includes(itemId);
}

function recordDailyActivity(isCompletedSuccess) {
  const day = todayISO();
  if (!state.dailyActivity[day]) {
    state.dailyActivity[day] = { completedCount: 0, attemptCount: 0 };
  }
  state.dailyActivity[day].attemptCount += 1;
  if (isCompletedSuccess) {
    state.dailyActivity[day].completedCount += 1;
  }
}

export function recordExerciseAttempt({
  exerciseId,
  title,
  track,
  moduleId,
  passed,
  score,
  code
}) {
  const now = new Date().toISOString();
  const prev = state.exerciseProgress[exerciseId] || {
    passed: false,
    bestScore: 0,
    attempts: 0
  };
  const wasAlreadyPassed = prev.passed;

  state.exerciseProgress[exerciseId] = {
    passed: prev.passed || passed,
    bestScore: Math.max(prev.bestScore, score),
    attempts: prev.attempts + 1,
    lastCode: code,
    lastAttemptAt: now,
    title,
    track,
    moduleId
  };

  state.attempts.unshift({
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    itemId: exerciseId,
    title,
    track,
    moduleId,
    type: 'coding',
    passed,
    score,
    timestamp: now
  });
  if (state.attempts.length > 200) state.attempts.length = 200;

  if (moduleId && state.moduleStatus[moduleId] !== 'mastered') {
    state.moduleStatus[moduleId] = 'in_progress';
  }

  recordDailyActivity(passed && !wasAlreadyPassed);
  saveState();
}

export function recordMcqAttempt({ mcqId, title, track, moduleId, correct }) {
  const now = new Date().toISOString();
  const prev = state.mcqProgress[mcqId] || { answeredCorrectly: false, attempts: 0 };
  state.mcqProgress[mcqId] = {
    answeredCorrectly: prev.answeredCorrectly || correct,
    attempts: prev.attempts + 1,
    lastAttemptAt: now,
    moduleId,
    track
  };
  state.attempts.unshift({
    id: `mcq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    itemId: mcqId,
    title,
    track,
    moduleId,
    type: 'mcq',
    passed: correct,
    score: correct ? 100 : 0,
    timestamp: now
  });
  if (state.attempts.length > 200) state.attempts.length = 200;
  recordDailyActivity(correct && !prev.answeredCorrectly);
  saveState();
}

export function recordModuleAssessment({ moduleId, score, total, requiredExercisesPassed }) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = pct >= 70;
  state.assessmentScores[moduleId] = {
    score,
    total,
    pct,
    passed,
    date: new Date().toISOString()
  };

  // Mastery requires passing assessment AND completing module exercises
  if (passed && requiredExercisesPassed) {
    state.moduleStatus[moduleId] = 'mastered';
  } else if (state.moduleStatus[moduleId] !== 'mastered') {
    state.moduleStatus[moduleId] = 'in_progress';
  }
  recordDailyActivity(passed);
  saveState();
  return state.assessmentScores[moduleId];
}

export function updateModuleMasteryIfEligible(moduleId, allExercisesPassed) {
  const assessment = state.assessmentScores[moduleId];
  if (assessment?.passed && allExercisesPassed) {
    state.moduleStatus[moduleId] = 'mastered';
    saveState();
  }
}

export function recordAptitudeTest(result) {
  state.aptitudeHistory.unshift({
    ...result,
    date: new Date().toISOString()
  });
  if (state.aptitudeHistory.length > 50) state.aptitudeHistory.length = 50;
  recordDailyActivity(result.pct >= 60);
  saveState();
}

export function saveProjectProfile(profile) {
  state.projectProfile = { ...state.projectProfile, ...profile };
  saveState();
}

export function saveInterviewNote(questionId, data) {
  state.interviewNotes[questionId] = {
    ...(state.interviewNotes[questionId] || {}),
    ...data
  };
  saveState();
}

export function computeStreak() {
  const days = state.dailyActivity || {};
  let streak = 0;
  const cursor = new Date();

  // Check today; if 0 activity today, allow streak from yesterday if yesterday was active
  const format = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const todayKey = format(cursor);
  if (!days[todayKey] || days[todayKey].attemptCount === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const key = format(cursor);
    if (days[key] && days[key].attemptCount > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getTodayProgress() {
  const entry = state.dailyActivity[todayISO()];
  return {
    completed: entry ? entry.completedCount : 0,
    attempts: entry ? entry.attemptCount : 0,
    goal: state.dailyGoal
  };
}

export function resetAllProgress() {
  const currentTheme = state.theme;
  state = createInitialState();
  state.theme = currentTheme;
  saveState();
}

export function exportProgressJSON() {
  return JSON.stringify(state, null, 2);
}

export function importProgressJSON(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object' || !parsed.version) {
    throw new Error('Invalid Developer Practice Lab backup file.');
  }
  state = { ...createInitialState(), ...parsed };
  saveState();
}
