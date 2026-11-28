import { escapeHtml, formatShortDate } from '../utils.js';
import { getState, setDailyGoal, computeStreak, getTodayProgress } from '../store.js';
import { PYTHON_MODULES, computeOverallAnalytics } from '../data/curriculumIndex.js';

export function renderDashboard(container, { navigate, openExercise, openModule }) {
  const state = getState();
  const analytics = computeOverallAnalytics(state);
  const streak = computeStreak();
  const today = getTodayProgress();
  const goalPct = Math.min(100, Math.round((today.completed / Math.max(1, today.goal)) * 100));
  const nextEx = analytics.recommendedExercise;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Developer Practice Lab</h1>
        <p class="page-subtitle">BCA Full Stack Preparation Path: Python → SQL → Frontend &amp; React → Backend → Interviews</p>
      </div>
      <div class="flex-row">
        <button class="btn" id="dash-open-python-btn">Browse Python Modules</button>
        <button class="btn btn-primary" id="dash-start-recommended-btn">Continue Recommended Practice</button>
      </div>
    </div>

    <!-- Recommended Next Step Banner -->
    <div class="card callout-accent mb-2" style="margin-bottom: 18px;">
      <div class="flex-between">
        <div>
          <div class="flex-row">
            <span class="badge badge-accent">Recommended Next Step</span>
            <span class="badge badge-neutral">${escapeHtml(nextEx.difficulty)}</span>
            <span class="text-xs text-muted">${escapeHtml(nextEx.language.toUpperCase())}</span>
          </div>
          <h2 style="margin: 8px 0 4px; font-size: 18px;">
            ${state.exerciseProgress['py-m3-ex1']?.passed ? escapeHtml(nextEx.title) : 'Module 3: Python for loops and range()'}
          </h2>
          <p class="text-sm text-secondary" style="margin: 0;">
            ${
              state.exerciseProgress['py-m3-ex1']?.passed
                ? escapeHtml(nextEx.problemStatement.slice(0, 140)) + '...'
                : 'You have already practised Variables, Input/Output, Type Conversion, and if/elif/else conditionals. Your next lesson builds loop fluency with for loops and range().'
            }
          </p>
        </div>
        <div class="flex-row">
          ${
            !state.exerciseProgress['py-m3-ex1']?.passed
              ? `<button class="btn" id="dash-open-m3-lesson">Read Lesson</button>`
              : ''
          }
          <button class="btn btn-primary" id="dash-launch-next-ex">Start Exercise →</button>
        </div>
      </div>
    </div>

    <!-- Primary Metrics Grid -->
    <div class="grid-4" style="margin-bottom: 18px;">
      <div class="card stat-card">
        <span class="stat-label">Overall Progress</span>
        <span class="stat-value">${analytics.overallPct}%</span>
        <div class="progress-track"><div class="progress-fill" style="width: ${analytics.overallPct}%"></div></div>
        <span class="stat-meta">${analytics.completedCount} of ${analytics.totalExercises} coding exercises solved</span>
      </div>

      <div class="card stat-card">
        <span class="stat-label">Total Attempts</span>
        <span class="stat-value">${analytics.totalAttempts}</span>
        <span class="stat-meta">Average score: <strong>${analytics.totalAttempts > 0 ? analytics.avgScore + '%' : 'No attempts yet'}</strong></span>
      </div>

      <div class="card stat-card">
        <span class="stat-label">Learning Streak</span>
        <span class="stat-value">${streak} day${streak === 1 ? '' : 's'}</span>
        <span class="stat-meta">Active days build interview readiness</span>
      </div>

      <div class="card stat-card">
        <div class="flex-between">
          <span class="stat-label">Daily Practice Goal</span>
          <button class="btn btn-ghost btn-sm" id="dash-edit-goal-btn" style="padding: 2px 6px;">Edit</button>
        </div>
        <span class="stat-value">${today.completed} / ${today.goal}</span>
        <div class="progress-track"><div class="progress-fill success" style="width: ${goalPct}%"></div></div>
        <span class="stat-meta">${today.attempts} attempt${today.attempts === 1 ? '' : 's'} logged today</span>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom: 18px;">
      <!-- Recently Practised Topics -->
      <div class="card">
        <div class="card-header">
          <h3 class="section-title" style="margin: 0;">Recently Practised Topics</h3>
          <span class="text-xs text-muted">From saved activity</span>
        </div>
        ${
          analytics.recentTopics.length > 0
            ? `<div class="list-stack">
                ${analytics.recentTopics
                  .map(
                    (item) => `
                  <div class="list-row">
                    <div>
                      <div style="font-weight: 600; font-size: 13.5px;">${escapeHtml(item.title)}</div>
                      <div class="text-xs text-muted">${escapeHtml(item.track.toUpperCase())} • ${formatShortDate(item.timestamp)}</div>
                    </div>
                    <span class="badge ${item.passed ? 'badge-success' : 'badge-warning'}">${item.score}%</span>
                  </div>
                `
                  )
                  .join('')}
              </div>`
            : `
              <p class="text-sm text-secondary" style="margin-top: 0;">
                No new coding submissions recorded yet today. Your baseline includes these <strong>previously practised</strong> topics (marked for revision, not yet mastered):
              </p>
              <div class="flex-row" style="gap: 6px;">
                ${state.previouslyPractised
                  .map((p) => `<span class="badge badge-neutral">${escapeHtml(p.label)}</span>`)
                  .join('')}
              </div>
            `
        }
      </div>

      <!-- Weak Topics Needing Revision -->
      <div class="card">
        <div class="card-header">
          <h3 class="section-title" style="margin: 0;">Topics Needing Revision</h3>
          <button class="btn btn-ghost btn-sm" id="dash-view-revision-btn">View All</button>
        </div>
        ${
          analytics.weakTopics.length > 0
            ? `<div class="list-stack">
                ${analytics.weakTopics
                  .slice(0, 4)
                  .map(
                    (wt) => `
                  <div class="list-row clickable weak-topic-row" data-route="${escapeHtml(wt.route)}" data-module="${escapeHtml(wt.moduleId || '')}">
                    <div>
                      <div style="font-weight: 600; font-size: 13.5px;">${escapeHtml(wt.title)}</div>
                      <div class="text-xs text-muted">${escapeHtml(wt.reason)}</div>
                    </div>
                    <span class="badge badge-warning">Revise</span>
                  </div>
                `
                  )
                  .join('')}
              </div>`
            : `<p class="text-sm text-secondary">No weak topics detected yet—keep solving exercises and module assessments!</p>`
        }
      </div>
    </div>

    <!-- Python Curriculum Quick Snapshot -->
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="section-title" style="margin: 0;">Python Learning Path (10 Modules)</h3>
          <p class="text-xs text-muted" style="margin: 2px 0 0;">Mastery requires completing module exercises and passing the module assessment (≥ 70%).</p>
        </div>
        <button class="btn btn-sm" id="dash-go-learn">Open Curriculum →</button>
      </div>
      <div class="grid-2">
        ${PYTHON_MODULES.map((m) => {
          const passed = m.exercises.filter((ex) => state.exerciseProgress[ex.id]?.passed).length;
          const total = m.exercises.length;
          const assessmentPassed = Boolean(state.assessmentScores[m.id]?.passed);
          let badgeClass = 'badge-neutral';
          let statusLabel = 'Not Started';
          if (passed === total && assessmentPassed) {
            badgeClass = 'badge-success';
            statusLabel = 'Mastered';
          } else if (passed > 0 || state.assessmentScores[m.id]) {
            badgeClass = 'badge-accent';
            statusLabel = 'In Progress';
          } else if (state.moduleStatus[m.id] === 'practised') {
            badgeClass = 'badge-warning';
            statusLabel = 'Previously Practised';
          } else if (m.id === 'py-m3') {
            badgeClass = 'badge-accent';
            statusLabel = 'Up Next';
          }
          return `
            <div class="list-row clickable mod-quick-row" data-module="${m.id}">
              <div style="min-width: 0;">
                <div style="font-weight: 600; font-size: 13.5px;">${escapeHtml(m.title)}</div>
                <div class="text-xs text-muted">${passed}/${total} exercises • Assessment: ${assessmentPassed ? 'Passed' : 'Pending'}</div>
              </div>
              <span class="badge ${badgeClass}">${statusLabel}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  container.querySelector('#dash-open-python-btn').onclick = () => navigate('learn');
  container.querySelector('#dash-go-learn').onclick = () => navigate('learn');
  container.querySelector('#dash-view-revision-btn').onclick = () => navigate('progress');

  const launchNext = () => openExercise(nextEx.id);
  container.querySelector('#dash-start-recommended-btn').onclick = launchNext;
  container.querySelector('#dash-launch-next-ex').onclick = launchNext;

  const m3Btn = container.querySelector('#dash-open-m3-lesson');
  if (m3Btn) {
    m3Btn.onclick = () => openModule('py-m3');
  }

  container.querySelectorAll('.mod-quick-row').forEach((el) => {
    el.onclick = () => openModule(el.dataset.module);
  });

  container.querySelectorAll('.weak-topic-row').forEach((el) => {
    el.onclick = () => {
      if (el.dataset.module) openModule(el.dataset.module);
      else navigate(el.dataset.route);
    };
  });

  container.querySelector('#dash-edit-goal-btn').onclick = () => {
    const val = window.prompt('Set your daily practice goal (exercises per day, 1–20):', String(today.goal));
    if (val !== null) {
      setDailyGoal(val);
      renderDashboard(container, { navigate, openExercise, openModule });
    }
  };
}
