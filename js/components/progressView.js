import { escapeHtml, formatShortDate } from '../utils.js';
import {
  getState,
  toggleBookmark,
  resetAllProgress,
  exportProgressJSON,
  importProgressJSON
} from '../store.js';
import {
  PYTHON_MODULES,
  SQL_EXERCISES,
  JS_EXERCISES,
  BACKEND_EXERCISES,
  getAllCodingExercises,
  getModuleCompletion,
  computeOverallAnalytics
} from '../data/curriculumIndex.js';

export function renderProgressView(container, { openExercise, openModule, showConfirm, showToast }) {
  const state = getState();
  const analytics = computeOverallAnalytics(state);
  const allExercises = getAllCodingExercises();
  const bookmarkedExercises = allExercises.filter((ex) => state.bookmarks.includes(ex.id));

  // Revision Queue: failed/incomplete attempts + previously practised modules not yet mastered
  const failedItems = Object.entries(state.exerciseProgress)
    .filter(([, p]) => !p.passed)
    .map(([id, p]) => ({ id, title: p.title || id, score: p.bestScore, attempts: p.attempts }));

  const sqlPassed = SQL_EXERCISES.filter((e) => state.exerciseProgress[e.id]?.passed).length;
  const jsPassed = JS_EXERCISES.filter((e) => state.exerciseProgress[e.id]?.passed).length;
  const bePassed = BACKEND_EXERCISES.filter((e) => state.exerciseProgress[e.id]?.passed).length;

  const trackSummaries = [
    ...PYTHON_MODULES.map((m) => {
      const c = getModuleCompletion(m.id, state);
      return {
        id: m.id,
        title: m.title,
        solved: c.passed,
        total: c.total,
        pct: c.pct,
        status: c.status,
        action: () => openModule(m.id)
      };
    }),
    {
      id: 'sql',
      title: 'SQL & Relational Databases',
      solved: sqlPassed,
      total: SQL_EXERCISES.length,
      pct: Math.round((sqlPassed / SQL_EXERCISES.length) * 100),
      status: sqlPassed === SQL_EXERCISES.length ? 'mastered' : sqlPassed > 0 ? 'in_progress' : 'not_started',
      action: null
    },
    {
      id: 'frontend',
      title: 'Frontend & JavaScript Challenges',
      solved: jsPassed,
      total: JS_EXERCISES.length,
      pct: Math.round((jsPassed / JS_EXERCISES.length) * 100),
      status: jsPassed === JS_EXERCISES.length ? 'mastered' : jsPassed > 0 ? 'in_progress' : 'not_started',
      action: null
    },
    {
      id: 'backend',
      title: 'Backend & REST API Challenges',
      solved: bePassed,
      total: BACKEND_EXERCISES.length,
      pct: Math.round((bePassed / BACKEND_EXERCISES.length) * 100),
      status: bePassed === BACKEND_EXERCISES.length ? 'mastered' : bePassed > 0 ? 'in_progress' : 'not_started',
      action: null
    }
  ];

  const correctAttempts = state.attempts.filter((a) => a.passed).length;
  const accuracyPct = state.attempts.length > 0 ? Math.round((correctAttempts / state.attempts.length) * 100) : 0;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Progress, Revision Queue &amp; Analytics</h1>
        <p class="page-subtitle">Real performance tracking across exercises, assessments, and bookmarks</p>
      </div>
      <div class="flex-row">
        <button class="btn btn-sm" id="prog-export-btn">Export Backup (JSON)</button>
        <label class="btn btn-sm" style="cursor: pointer;">
          Import Backup
          <input type="file" id="prog-import-input" accept="application/json" class="hidden" />
        </label>
        <button class="btn btn-danger btn-sm" id="prog-reset-btn">Reset Progress</button>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom: 18px;">
      <div class="card stat-card">
        <span class="stat-label">Completion</span>
        <span class="stat-value">${analytics.overallPct}%</span>
        <span class="stat-meta">${analytics.completedCount} / ${analytics.totalExercises} coding tasks</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Overall Accuracy</span>
        <span class="stat-value">${state.attempts.length > 0 ? accuracyPct + '%' : '—'}</span>
        <span class="stat-meta">${correctAttempts} passed of ${state.attempts.length} attempts</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Bookmarks</span>
        <span class="stat-value">${bookmarkedExercises.length}</span>
        <span class="stat-meta">Saved for quick review</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Mock Assessments</span>
        <span class="stat-value">${state.aptitudeHistory.length}</span>
        <span class="stat-meta">Timed written tests logged</span>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom: 18px;">
      <!-- Topic-wise Progress -->
      <div class="card">
        <h3 class="section-title">Topic-Wise Mastery</h3>
        <div class="list-stack">
          ${trackSummaries
            .map(
              (t) => `
            <div>
              <div class="flex-between text-sm">
                <span style="font-weight: 600;">${escapeHtml(t.title)}</span>
                <span class="text-xs text-muted">${t.solved}/${t.total} • ${t.status === 'mastered' ? 'Mastered' : t.status === 'practised' ? 'Previously Practised' : t.status === 'in_progress' ? 'In Progress' : 'Not Started'}</span>
              </div>
              <div class="progress-track mt-1">
                <div class="progress-fill ${t.status === 'mastered' ? 'success' : ''}" style="width: ${t.pct}%"></div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <!-- Revision Queue & Bookmarks -->
      <div class="panel-stack">
        <div class="card">
          <h3 class="section-title">Revision Queue</h3>
          ${
            failedItems.length === 0 && analytics.weakTopics.length === 0
              ? `<p class="text-sm text-muted">No failed exercises in your revision queue.</p>`
              : `<div class="list-stack">
                  ${failedItems
                    .map(
                      (f) => `
                    <div class="list-row clickable rev-ex-btn" data-id="${f.id}">
                      <div>
                        <div style="font-weight: 600; font-size: 13.5px;">${escapeHtml(f.title)}</div>
                        <div class="text-xs text-muted">Best score: ${f.score}% (${f.attempts} attempt${f.attempts === 1 ? '' : 's'})</div>
                      </div>
                      <span class="badge badge-warning">Retry →</span>
                    </div>
                  `
                    )
                    .join('')}
                  ${analytics.weakTopics
                    .map(
                      (w) => `
                    <div class="list-row clickable rev-mod-btn" data-module="${escapeHtml(w.moduleId || '')}">
                      <div>
                        <div style="font-weight: 600; font-size: 13.5px;">${escapeHtml(w.title)}</div>
                        <div class="text-xs text-muted">${escapeHtml(w.reason)}</div>
                      </div>
                      <span class="badge badge-neutral">Revise</span>
                    </div>
                  `
                    )
                    .join('')}
                </div>`
          }
        </div>

        <div class="card">
          <h3 class="section-title">Bookmarked Exercises</h3>
          ${
            bookmarkedExercises.length === 0
              ? `<p class="text-sm text-muted">Bookmark exercises in the Coding Lab to keep them here.</p>`
              : `<div class="list-stack">
                  ${bookmarkedExercises
                    .map(
                      (ex) => `
                    <div class="list-row">
                      <div class="clickable bm-open-btn" data-id="${ex.id}" style="flex: 1;">
                        <div style="font-weight: 600; font-size: 13.5px;">${escapeHtml(ex.title)}</div>
                        <div class="text-xs text-muted">${escapeHtml(ex.language.toUpperCase())} • ${escapeHtml(ex.difficulty)}</div>
                      </div>
                      <button class="btn btn-sm bm-remove-btn" data-id="${ex.id}">Remove</button>
                    </div>
                  `
                    )
                    .join('')}
                </div>`
          }
        </div>
      </div>
    </div>

    <!-- Attempt History -->
    <div class="card">
      <h3 class="section-title">Recent Attempt History</h3>
      ${
        state.attempts.length === 0
          ? `<p class="text-sm text-muted">No attempts recorded yet.</p>`
          : `<div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Activity</th><th>Track</th><th>Type</th><th>Result</th><th>Score</th><th>Date</th></tr>
                </thead>
                <tbody>
                  ${state.attempts
                    .slice(0, 30)
                    .map(
                      (a) => `
                    <tr>
                      <td>${escapeHtml(a.title)}</td>
                      <td>${escapeHtml(a.track.toUpperCase())}</td>
                      <td>${escapeHtml(a.type.toUpperCase())}</td>
                      <td><span class="badge ${a.passed ? 'badge-success' : 'badge-danger'}">${a.passed ? 'Pass' : 'Fail'}</span></td>
                      <td>${a.score}%</td>
                      <td>${formatShortDate(a.timestamp)}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
      }
    </div>
  `;

  container.querySelectorAll('.rev-ex-btn, .bm-open-btn').forEach((el) => {
    el.onclick = () => openExercise(el.dataset.id);
  });

  container.querySelectorAll('.rev-mod-btn').forEach((el) => {
    el.onclick = () => {
      if (el.dataset.module) openModule(el.dataset.module);
    };
  });

  container.querySelectorAll('.bm-remove-btn').forEach((btn) => {
    btn.onclick = () => {
      toggleBookmark(btn.dataset.id);
      renderProgressView(container, { openExercise, openModule, showConfirm, showToast });
    };
  });

  container.querySelector('#prog-export-btn').onclick = () => {
    const blob = new Blob([exportProgressJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `developer-practice-lab-backup.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Progress backup downloaded.');
  };

  container.querySelector('#prog-import-input').onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importProgressJSON(text);
      showToast('Progress restored from backup.');
      renderProgressView(container, { openExercise, openModule, showConfirm, showToast });
    } catch (err) {
      showToast(err.message || 'Could not import JSON file.');
    }
  };

  container.querySelector('#prog-reset-btn').onclick = () => {
    showConfirm({
      title: 'Reset All Learning Progress?',
      message: 'This clears all exercise scores, attempt history, bookmarks, streaks, and restores your initial BCA starting state (Python Loops). This cannot be undone.',
      confirmText: 'Reset Everything',
      danger: true,
      onConfirm: () => {
        resetAllProgress();
        showToast('Progress reset to initial state.');
        renderProgressView(container, { openExercise, openModule, showConfirm, showToast });
      }
    });
  };
}
