import { escapeHtml, renderCodeBlock } from '../utils.js';
import { getState, recordMcqAttempt } from '../store.js';
import { BACKEND_MODULES, BACKEND_EXERCISES } from '../data/backendCurriculum.js';

export function renderBackendView(container, { selectedTab = 'be-arch-rest', openExercise } = {}) {
  const state = getState();

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Backend &amp; Full Stack Engineering</h1>
        <p class="page-subtitle">REST APIs, Node/Express, Auth/JWT, Security, Git &amp; Cloud Deployment</p>
      </div>
    </div>

    <div class="tab-bar">
      ${BACKEND_MODULES.map(
        (m) => `<button class="tab-btn ${selectedTab === m.id ? 'active' : ''}" data-betab="${m.id}">${escapeHtml(m.title)}</button>`
      ).join('')}
      <button class="tab-btn ${selectedTab === 'api-exercises' ? 'active' : ''}" data-betab="api-exercises">API Coding Exercises (${BACKEND_EXERCISES.length})</button>
    </div>

    <div id="be-tab-body"></div>
  `;

  container.querySelectorAll('[data-betab]').forEach((btn) => {
    btn.onclick = () => renderBackendView(container, { selectedTab: btn.dataset.betab, openExercise });
  });

  const body = container.querySelector('#be-tab-body');

  if (selectedTab === 'api-exercises') {
    body.innerHTML = `
      <div class="list-stack">
        ${BACKEND_EXERCISES.map((ex) => {
          const prog = state.exerciseProgress[ex.id];
          return `
            <div class="card">
              <div class="flex-between">
                <div class="flex-row">
                  <span class="badge ${ex.difficulty === 'Beginner' ? 'badge-success' : ex.difficulty === 'Intermediate' ? 'badge-accent' : 'badge-warning'}">${escapeHtml(ex.difficulty)}</span>
                  ${prog?.passed ? `<span class="badge badge-success">Solved</span>` : ''}
                </div>
                <button class="btn btn-primary btn-sm open-be-ex" data-id="${ex.id}">Open in Coding Lab →</button>
              </div>
              <h3 style="margin: 10px 0 4px; font-size: 16px;">${escapeHtml(ex.title)}</h3>
              <p class="text-sm text-secondary" style="white-space: pre-line; margin: 0;">${escapeHtml(ex.problemStatement)}</p>
            </div>
          `;
        }).join('')}
      </div>
    `;
    body.querySelectorAll('.open-be-ex').forEach((btn) => {
      btn.onclick = () => openExercise(btn.dataset.id);
    });
    return;
  }

  const mod = BACKEND_MODULES.find((m) => m.id === selectedTab) || BACKEND_MODULES[0];
  body.innerHTML = `
    <div class="list-stack">
      <div class="card">
        <h2 style="margin: 0 0 8px; font-size: 19px;">${escapeHtml(mod.title)}</h2>
        <div class="flex-row" style="gap: 6px;">
          ${mod.topics.map((t) => `<span class="badge badge-neutral">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>

      ${mod.explanation
        .map(
          (sec) => `
        <div class="card">
          <h3 class="section-title">${escapeHtml(sec.heading)}</h3>
          <p class="text-sm" style="white-space: pre-line; margin: 0 0 8px;">${escapeHtml(sec.body)}</p>
          ${sec.code ? renderCodeBlock(sec.code, 'javascript') : ''}
        </div>
      `
        )
        .join('')}

      <div class="card">
        <h3 class="section-title">Architecture &amp; API Check</h3>
        ${mod.mcqs
          .map(
            (q, qIdx) => `
          <div class="mcq-card">
            <strong>Q${qIdx + 1}:</strong> ${escapeHtml(q.question)}
            <div class="mcq-options">
              ${q.options
                .map(
                  (opt, oIdx) => `
                <button class="mcq-option" data-qidx="${qIdx}" data-oidx="${oIdx}">
                  <span class="font-mono text-xs">${String.fromCharCode(65 + oIdx)}.</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `
                )
                .join('')}
            </div>
            <div class="mcq-feedback hidden mt-2"></div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  body.querySelectorAll('.mcq-option').forEach((btn) => {
    btn.onclick = () => {
      const qIdx = Number(btn.dataset.qidx);
      const oIdx = Number(btn.dataset.oidx);
      const q = mod.mcqs[qIdx];
      const card = btn.closest('.mcq-card');
      card.querySelectorAll('.mcq-option').forEach((o, i) => {
        o.classList.remove('correct', 'wrong');
        if (i === q.correctIndex) o.classList.add('correct');
        else if (i === oIdx) o.classList.add('wrong');
      });
      const ok = oIdx === q.correctIndex;
      recordMcqAttempt({ mcqId: q.id, title: `${mod.title} MCQ`, track: 'backend', moduleId: mod.id, correct: ok });
      const fb = card.querySelector('.mcq-feedback');
      fb.classList.remove('hidden');
      fb.innerHTML = `<div class="callout ${ok ? 'callout-success' : 'callout-danger'}"><strong>${ok ? 'Correct!' : 'Incorrect:'}</strong> ${escapeHtml(q.explanation)}</div>`;
    };
  });
}
