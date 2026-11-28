import { escapeHtml } from './utils.js';
import { getState, setTheme, subscribe, computeStreak, getTodayProgress } from './store.js';
import { computeOverallAnalytics } from './data/curriculumIndex.js';
import { renderDashboard } from './components/dashboard.js';
import { renderLearnView } from './components/learnView.js';
import { renderPracticeLab } from './components/practiceLab.js';
import { renderSqlLab } from './components/sqlLab.js';
import { renderFrontendLab } from './components/frontendLab.js';
import { renderBackendView } from './components/backendView.js';
import { renderAssessmentView } from './components/assessmentView.js';
import { renderInterviewView } from './components/interviewView.js';
import { renderProgressView } from './components/progressView.js';
import { getPythonStatus, onPythonStatus, resetPythonWorker, warmupPython } from './engines/pythonRunner.js';
import { getSqlStatus, onSqlStatus, resetSqlWorker } from './engines/sqlRunner.js';

if (window.location.protocol === 'file:') {
  document.getElementById('file-protocol-warning')?.classList.remove('hidden');
}

const appMain = document.getElementById('app-main');
const breadcrumbEl = document.getElementById('topbar-breadcrumb');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const modalOverlay = document.getElementById('modal-overlay');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalFooter = document.getElementById('modal-footer');
const toastContainer = document.getElementById('toast-container');

let currentRoute = 'dashboard';
let routeParams = {};

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function closeModal() {
  modalOverlay.classList.add('hidden');
}

function showConfirm({ title, message, confirmText = 'Confirm', danger = false, onConfirm }) {
  modalTitle.textContent = title;
  modalBody.innerHTML = `<p style="margin: 0;">${escapeHtml(message)}</p>`;
  modalFooter.innerHTML = `
    <button class="btn btn-sm" id="modal-cancel-btn">Cancel</button>
    <button class="btn btn-sm ${danger ? 'btn-danger' : 'btn-primary'}" id="modal-ok-btn">${escapeHtml(confirmText)}</button>
  `;
  modalOverlay.classList.remove('hidden');
  document.getElementById('modal-cancel-btn').onclick = closeModal;
  document.getElementById('modal-ok-btn').onclick = () => {
    closeModal();
    if (onConfirm) onConfirm();
  };
}

function showRuntimeModal() {
  const py = getPythonStatus();
  const sql = getSqlStatus();
  modalTitle.textContent = 'Execution Runtimes & Dependencies';
  modalBody.innerHTML = `
    <div class="list-stack">
      <div class="callout">
        <div class="callout-title">Python 3 (Pyodide v0.27.4 WebAssembly)</div>
        <div class="text-xs text-secondary">Status: <strong>${escapeHtml(py.message)}</strong></div>
        <div class="text-xs text-muted mt-1">CDN: https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js • Runs inside an isolated Web Worker with 5s timeout.</div>
        <div class="flex-row mt-2">
          <button class="btn btn-sm" id="rt-warmup-py">Preload Python</button>
          <button class="btn btn-sm" id="rt-reset-py">Reset Python Worker</button>
        </div>
      </div>
      <div class="callout">
        <div class="callout-title">SQLite (sql.js v1.12.0 WebAssembly)</div>
        <div class="text-xs text-secondary">Status: <strong>${escapeHtml(sql.message)}</strong></div>
        <div class="text-xs text-muted mt-1">CDN: https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.12.0/sql-wasm.js • Runs in an isolated Web Worker with fresh sample tables.</div>
        <div class="flex-row mt-2">
          <button class="btn btn-sm" id="rt-reset-sql">Reset SQLite Worker</button>
        </div>
      </div>
      <div class="callout">
        <div class="callout-title">JavaScript &amp; HTML/CSS Sandboxes</div>
        <div class="text-xs text-secondary">Status: <strong>Ready (100% offline capable)</strong></div>
        <div class="text-xs text-muted mt-1">JS code runs in a Web Worker without DOM/localStorage/fetch access (3s timeout). HTML/CSS mini-projects render inside <code>iframe[sandbox="allow-scripts"]</code>.</div>
      </div>
    </div>
  `;
  modalFooter.innerHTML = `<button class="btn btn-primary btn-sm" id="modal-done-btn">Close</button>`;
  modalOverlay.classList.remove('hidden');
  document.getElementById('modal-done-btn').onclick = closeModal;
  document.getElementById('rt-warmup-py').onclick = async () => {
    try {
      await warmupPython();
      showRuntimeModal();
    } catch (err) {
      showToast(err.message);
    }
  };
  document.getElementById('rt-reset-py').onclick = () => {
    resetPythonWorker();
    showRuntimeModal();
  };
  document.getElementById('rt-reset-sql').onclick = () => {
    resetSqlWorker();
    showRuntimeModal();
  };
}

document.getElementById('modal-close-btn').onclick = closeModal;
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

function closeMobileSidebar() {
  sidebar.classList.remove('open');
  backdrop.classList.remove('open');
}

document.getElementById('open-sidebar-btn').onclick = () => {
  sidebar.classList.add('open');
  backdrop.classList.add('open');
};
document.getElementById('close-sidebar-btn').onclick = closeMobileSidebar;
backdrop.onclick = closeMobileSidebar;
document.getElementById('runtime-info-btn').onclick = showRuntimeModal;

function applyThemeUI(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('theme-icon-sun').classList.toggle('hidden', theme !== 'dark');
  document.getElementById('theme-icon-moon').classList.toggle('hidden', theme === 'dark');
}

document.getElementById('theme-toggle-btn').onclick = () => {
  const next = getState().theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  applyThemeUI(next);
};

function updateGlobalIndicators() {
  const state = getState();
  const analytics = computeOverallAnalytics(state);
  const streak = computeStreak();
  const today = getTodayProgress();

  document.getElementById('badge-python-pct').textContent = `${analytics.pythonPct}%`;
  document.getElementById('sidebar-streak-text').textContent = `${streak} day streak`;
  document.getElementById('topbar-goal-text').textContent = `Today: ${today.completed}/${today.goal}`;
}

subscribe(updateGlobalIndicators);

function updateRuntimeDot() {
  const py = getPythonStatus();
  const sql = getSqlStatus();
  const dot = document.getElementById('sidebar-runtime-dot');
  dot.className = 'status-dot';
  if (py.status === 'error' || sql.status === 'error') dot.classList.add('error');
  else if (py.status === 'loading' || sql.status === 'loading') dot.classList.add('loading');
}
onPythonStatus(updateRuntimeDot);
onSqlStatus(updateRuntimeDot);

const ROUTE_TITLES = {
  dashboard: 'Dashboard',
  progress: 'Progress & Revision',
  learn: 'Python Learning Path',
  sql: 'SQL Workbench',
  frontend: 'Frontend & React',
  backend: 'Backend & Full Stack',
  practice: 'Coding Practice Lab',
  assessments: 'Aptitude & Written Tests',
  interview: 'Interview Preparation'
};

function navigate(route, params = {}) {
  currentRoute = route;
  routeParams = params;
  closeMobileSidebar();

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.route === route);
  });

  breadcrumbEl.textContent = ROUTE_TITLES[route] || 'Developer Practice Lab';
  renderCurrentRoute();
  appMain.focus({ preventScroll: true });
}

function openExercise(exerciseId) {
  navigate('practice', { exerciseId });
}

function openModule(moduleId) {
  navigate('learn', { selectedModuleId: moduleId, selectedTab: 'lesson' });
}

function renderCurrentRoute() {
  if (currentRoute === 'dashboard') {
    renderDashboard(appMain, { navigate, openExercise, openModule });
  } else if (currentRoute === 'learn') {
    renderLearnView(appMain, {
      selectedModuleId: routeParams.selectedModuleId || getState().currentFocus?.moduleId || 'py-m3',
      selectedTab: routeParams.selectedTab || 'lesson',
      openExercise,
      onRouteChange: navigate
    });
  } else if (currentRoute === 'practice') {
    renderPracticeLab(appMain, {
      exerciseId: routeParams.exerciseId || getState().currentFocus?.exerciseId || 'py-m3-ex1',
      showConfirm,
      onSelectExercise: openExercise
    });
  } else if (currentRoute === 'sql') {
    renderSqlLab(appMain, {
      selectedTab: routeParams.selectedTab || 'workbench',
      selectedExerciseId: routeParams.selectedExerciseId || 'sql-ex1',
      showConfirm
    });
  } else if (currentRoute === 'frontend') {
    renderFrontendLab(appMain, {
      selectedTab: routeParams.selectedTab || 'fe-html',
      openExercise
    });
  } else if (currentRoute === 'backend') {
    renderBackendView(appMain, {
      selectedTab: routeParams.selectedTab || 'be-arch-rest',
      openExercise
    });
  } else if (currentRoute === 'assessments') {
    renderAssessmentView(appMain);
  } else if (currentRoute === 'interview') {
    renderInterviewView(appMain);
  } else if (currentRoute === 'progress') {
    renderProgressView(appMain, { openExercise, openModule, showConfirm, showToast });
  }
}

document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.onclick = () => navigate(btn.dataset.route);
});

document.getElementById('topbar-goal-chip').onclick = () => navigate('dashboard');

applyThemeUI(getState().theme);
updateGlobalIndicators();
navigate('dashboard');
