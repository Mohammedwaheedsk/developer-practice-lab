import { PYTHON_MODULES_1_TO_5 } from './pythonModules1to5.js';
import { PYTHON_MODULES_6_TO_10 } from './pythonModules6to10.js';
import { SQL_LESSONS, SQL_EXERCISES, SQL_MCQS } from './sqlCurriculum.js';
import { FRONTEND_MODULES, JS_EXERCISES, FRONTEND_MINI_PROJECTS } from './frontendCurriculum.js';
import { BACKEND_MODULES, BACKEND_EXERCISES } from './backendCurriculum.js';

export const PYTHON_MODULES = [...PYTHON_MODULES_1_TO_5, ...PYTHON_MODULES_6_TO_10];

export function getAllCodingExercises() {
  const py = PYTHON_MODULES.flatMap((m) => m.exercises);
  return [...py, ...SQL_EXERCISES, ...JS_EXERCISES, ...BACKEND_EXERCISES];
}

export function getExerciseById(id) {
  return getAllCodingExercises().find((ex) => ex.id === id) || null;
}

export function getPythonModuleById(id) {
  return PYTHON_MODULES.find((m) => m.id === id) || PYTHON_MODULES[0];
}

export function getModuleCompletion(moduleId, state) {
  const mod = PYTHON_MODULES.find((m) => m.id === moduleId);
  if (!mod) return { passed: 0, total: 0, pct: 0, status: 'not_started' };
  const total = mod.exercises.length;
  const passed = mod.exercises.filter((ex) => state.exerciseProgress[ex.id]?.passed).length;
  const assessmentPassed = Boolean(state.assessmentScores[moduleId]?.passed);

  let status = state.moduleStatus[moduleId] || 'not_started';
  if (passed === total && assessmentPassed) {
    status = 'mastered';
  } else if (passed > 0 || state.assessmentScores[moduleId]) {
    status = 'in_progress';
  }

  return {
    passed,
    total,
    assessmentPassed,
    pct: total > 0 ? Math.round((passed / total) * 100) : 0,
    status
  };
}

export function computeOverallAnalytics(state) {
  const allExercises = getAllCodingExercises();
  const completedCount = allExercises.filter((ex) => state.exerciseProgress[ex.id]?.passed).length;
  const totalExercises = allExercises.length;
  const overallPct = totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;

  const attempts = state.attempts || [];
  const totalAttempts = attempts.length;
  const avgScore =
    totalAttempts > 0
      ? Math.round(attempts.reduce((acc, a) => acc + (Number(a.score) || 0), 0) / totalAttempts)
      : 0;

  // Python track pct
  const pyExercises = PYTHON_MODULES.flatMap((m) => m.exercises);
  const pyPassed = pyExercises.filter((ex) => state.exerciseProgress[ex.id]?.passed).length;
  const pythonPct = pyExercises.length > 0 ? Math.round((pyPassed / pyExercises.length) * 100) : 0;

  // Weak topics: modules or tracks with failed attempts (< 70%) or 'practised' without mastery
  const topicScores = {};
  attempts.forEach((att) => {
    const key = att.moduleId || att.track || 'general';
    if (!topicScores[key]) topicScores[key] = { sum: 0, count: 0, fails: 0 };
    topicScores[key].sum += Number(att.score) || 0;
    topicScores[key].count += 1;
    if (!att.passed) topicScores[key].fails += 1;
  });

  const weakTopics = [];
  for (const mod of PYTHON_MODULES) {
    const comp = getModuleCompletion(mod.id, state);
    const stat = topicScores[mod.id];
    const avg = stat ? Math.round(stat.sum / stat.count) : null;
    if (avg !== null && avg < 75) {
      weakTopics.push({ id: mod.id, title: mod.title, reason: `Avg score ${avg}% (${stat.fails} missed attempt${stat.fails === 1 ? '' : 's'})`, route: 'learn', moduleId: mod.id });
    } else if (comp.status === 'practised') {
      weakTopics.push({ id: mod.id, title: mod.title, reason: 'Previously practised — complete exercises & assessment for mastery', route: 'learn', moduleId: mod.id });
    }
  }

  if (topicScores.sql && Math.round(topicScores.sql.sum / topicScores.sql.count) < 75) {
    weakTopics.push({ id: 'sql', title: 'SQL Queries & Joins', reason: 'Low recent accuracy in SQL Workbench', route: 'sql' });
  }

  // Recently practised topics from actual attempts or initial state
  const recentTopics = [];
  const seenRecent = new Set();
  for (const att of attempts) {
    const label = att.title || att.moduleId;
    if (!seenRecent.has(label)) {
      seenRecent.add(label);
      recentTopics.push({
        title: label,
        track: att.track,
        passed: att.passed,
        score: att.score,
        timestamp: att.timestamp,
        itemId: att.itemId
      });
    }
    if (recentTopics.length >= 5) break;
  }

  // Recommended next exercise: start at py-m3-ex1 (for loops and range()) if not yet passed, else first uncompleted Python exercise, then SQL/JS/Backend
  let recommendedExercise = getExerciseById('py-m3-ex1');
  if (state.exerciseProgress['py-m3-ex1']?.passed) {
    const ordered = [
      ...PYTHON_MODULES.slice(2).flatMap((m) => m.exercises),
      ...PYTHON_MODULES.slice(0, 2).flatMap((m) => m.exercises),
      ...SQL_EXERCISES,
      ...JS_EXERCISES,
      ...BACKEND_EXERCISES
    ];
    recommendedExercise = ordered.find((ex) => !state.exerciseProgress[ex.id]?.passed) || ordered[0];
  }

  return {
    completedCount,
    totalExercises,
    overallPct,
    totalAttempts,
    avgScore,
    pythonPct,
    weakTopics,
    recentTopics,
    recommendedExercise
  };
}

export {
  SQL_LESSONS,
  SQL_EXERCISES,
  SQL_MCQS,
  FRONTEND_MODULES,
  JS_EXERCISES,
  FRONTEND_MINI_PROJECTS,
  BACKEND_MODULES,
  BACKEND_EXERCISES
};
