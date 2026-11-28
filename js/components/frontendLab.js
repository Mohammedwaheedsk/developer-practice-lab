import { escapeHtml, renderCodeBlock } from '../utils.js';
import { getState, recordMcqAttempt } from '../store.js';
import { FRONTEND_MODULES, JS_EXERCISES, FRONTEND_MINI_PROJECTS } from '../data/frontendCurriculum.js';
import { mountCodeEditor } from './codeEditor.js';

export function renderFrontendLab(container, { selectedTab = 'fe-html', selectedProjectId = 'fe-proj-1', openExercise } = {}) {
  const state = getState();

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Frontend Development &amp; React</h1>
        <p class="page-subtitle">HTML5, CSS3, Modern JavaScript, React Hooks &amp; Live Sandboxed Mini-Projects</p>
      </div>
    </div>

    <div class="tab-bar">
      ${FRONTEND_MODULES.map(
        (m) => `<button class="tab-btn ${selectedTab === m.id ? 'active' : ''}" data-fetab="${m.id}">${escapeHtml(m.title.split('&')[0].trim())}</button>`
      ).join('')}
      <button class="tab-btn ${selectedTab === 'projects' ? 'active' : ''}" data-fetab="projects">Live Mini-Projects</button>
      <button class="tab-btn ${selectedTab === 'js-challenges' ? 'active' : ''}" data-fetab="js-challenges">JS Coding Exercises (${JS_EXERCISES.length})</button>
    </div>

    <div id="fe-tab-body"></div>
  `;

  container.querySelectorAll('[data-fetab]').forEach((btn) => {
    btn.onclick = () =>
      renderFrontendLab(container, { selectedTab: btn.dataset.fetab, selectedProjectId, openExercise });
  });

  const body = container.querySelector('#fe-tab-body');

  if (selectedTab === 'js-challenges') {
    body.innerHTML = `
      <div class="list-stack">
        ${JS_EXERCISES.map((ex) => {
          const prog = state.exerciseProgress[ex.id];
          return `
            <div class="card">
              <div class="flex-between">
                <div class="flex-row">
                  <span class="badge ${ex.difficulty === 'Beginner' ? 'badge-success' : ex.difficulty === 'Intermediate' ? 'badge-accent' : 'badge-warning'}">${escapeHtml(ex.difficulty)}</span>
                  ${prog?.passed ? `<span class="badge badge-success">Solved</span>` : ''}
                </div>
                <button class="btn btn-primary btn-sm open-js-ex" data-id="${ex.id}">Open in Coding Lab →</button>
              </div>
              <h3 style="margin: 10px 0 4px; font-size: 16px;">${escapeHtml(ex.title)}</h3>
              <p class="text-sm text-secondary" style="margin: 0;">${escapeHtml(ex.problemStatement)}</p>
            </div>
          `;
        }).join('')}
      </div>
    `;
    body.querySelectorAll('.open-js-ex').forEach((btn) => {
      btn.onclick = () => openExercise(btn.dataset.id);
    });
    return;
  }

  if (selectedTab === 'projects') {
    const proj = FRONTEND_MINI_PROJECTS.find((p) => p.id === selectedProjectId) || FRONTEND_MINI_PROJECTS[0];
    let codeTab = 'html';
    let htmlCode = proj.html;
    let cssCode = proj.css;
    let jsCode = proj.js;

    body.innerHTML = `
      <div class="card mb-2" style="margin-bottom: 16px;">
        <div class="flex-between">
          <div>
            <h3 class="section-title" style="margin: 0;">${escapeHtml(proj.title)}</h3>
            <p class="text-sm text-secondary" style="margin: 4px 0 0;">${escapeHtml(proj.description)}</p>
          </div>
          <select id="fe-proj-select" class="select select-inline" aria-label="Select mini-project">
            ${FRONTEND_MINI_PROJECTS.map((p) => `<option value="${p.id}" ${p.id === proj.id ? 'selected' : ''}>${escapeHtml(p.title)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="ide-split">
        <div class="editor-shell">
          <div class="editor-toolbar">
            <div class="editor-toolbar-group">
              <button class="btn btn-sm active" data-pcode="html">HTML</button>
              <button class="btn btn-sm" data-pcode="css">CSS</button>
              <button class="btn btn-sm" data-pcode="js">JS</button>
            </div>
            <div class="editor-toolbar-group">
              <button class="btn btn-sm" id="proj-reset-btn">Reset</button>
              <button class="btn btn-primary btn-sm" id="proj-run-btn">Run Preview</button>
            </div>
          </div>
          <div id="proj-editor-mount"></div>
        </div>

        <div class="card">
          <div class="flex-between mb-2">
            <strong>Sandboxed Live Preview</strong>
            <span class="badge badge-neutral">iframe sandbox="allow-scripts"</span>
          </div>
          <iframe id="proj-preview-frame" class="preview-frame" sandbox="allow-scripts" title="Frontend mini-project preview"></iframe>
        </div>
      </div>
    `;

    const editor = mountCodeEditor(body.querySelector('#proj-editor-mount'), {
      initialCode: htmlCode,
      language: 'html',
      onChange: (val) => {
        if (codeTab === 'html') htmlCode = val;
        else if (codeTab === 'css') cssCode = val;
        else jsCode = val;
      },
      onRunShortcut: () => updatePreview()
    });

    function updatePreview() {
      const frame = body.querySelector('#proj-preview-frame');
      frame.srcdoc = `<!DOCTYPE html><html><head><style>${cssCode}</style></head><body>${htmlCode}<script>${jsCode}<\/script></body></html>`;
    }

    body.querySelectorAll('[data-pcode]').forEach((btn) => {
      btn.onclick = () => {
        codeTab = btn.dataset.pcode;
        body.querySelectorAll('[data-pcode]').forEach((b) => b.classList.toggle('btn-primary', b === btn));
        if (codeTab === 'html') {
          editor.setLanguage('html');
          editor.setValue(htmlCode);
        } else if (codeTab === 'css') {
          editor.setLanguage('css');
          editor.setValue(cssCode);
        } else {
          editor.setLanguage('javascript');
          editor.setValue(jsCode);
        }
      };
    });

    body.querySelector('#fe-proj-select').onchange = (e) =>
      renderFrontendLab(container, { selectedTab: 'projects', selectedProjectId: e.target.value, openExercise });

    body.querySelector('#proj-run-btn').onclick = updatePreview;
    body.querySelector('#proj-reset-btn').onclick = () => {
      htmlCode = proj.html;
      cssCode = proj.css;
      jsCode = proj.js;
      editor.setValue(codeTab === 'html' ? htmlCode : codeTab === 'css' ? cssCode : jsCode);
      updatePreview();
    };

    updatePreview();
    return;
  }

  // Curriculum Lesson + MCQ view
  const mod = FRONTEND_MODULES.find((m) => m.id === selectedTab) || FRONTEND_MODULES[0];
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
          ${sec.code ? renderCodeBlock(sec.code, mod.id === 'fe-html' ? 'html' : 'javascript') : ''}
        </div>
      `
        )
        .join('')}

      <div class="card">
        <h3 class="section-title">Concept Check MCQs</h3>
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
      recordMcqAttempt({ mcqId: q.id, title: `${mod.title} MCQ`, track: 'frontend', moduleId: mod.id, correct: ok });
      const fb = card.querySelector('.mcq-feedback');
      fb.classList.remove('hidden');
      fb.innerHTML = `<div class="callout ${ok ? 'callout-success' : 'callout-danger'}"><strong>${ok ? 'Correct!' : 'Incorrect:'}</strong> ${escapeHtml(q.explanation)}</div>`;
    };
  });
}
