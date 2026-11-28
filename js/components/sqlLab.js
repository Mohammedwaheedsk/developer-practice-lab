import { escapeHtml, renderCodeBlock, explainErrorForLearner } from '../utils.js';
import { getState, recordExerciseAttempt, recordMcqAttempt } from '../store.js';
import { SQL_LESSONS, SQL_EXERCISES, SQL_MCQS } from '../data/sqlCurriculum.js';
import { mountCodeEditor } from './codeEditor.js';
import { getDatabaseSchema, runSqlQuery, gradeSqlQuery, onSqlStatus, resetSqlWorker } from '../engines/sqlRunner.js';
import { renderSqlTable } from './practiceLab.js';

export function renderSqlLab(container, { selectedTab = 'workbench', selectedExerciseId = 'sql-ex1', showConfirm } = {}) {
  const state = getState();
  const activeEx = SQL_EXERCISES.find((e) => e.id === selectedExerciseId) || SQL_EXERCISES[0];

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">SQL Workbench &amp; Database Curriculum</h1>
        <p class="page-subtitle">In-browser SQLite (WebAssembly) with sample relational tables and automated query grading</p>
      </div>
      <span id="sql-status-badge" class="badge badge-neutral">SQLite Ready on Demand</span>
    </div>

    <div class="tab-bar">
      <button class="tab-btn ${selectedTab === 'workbench' ? 'active' : ''}" data-sqltab="workbench">SQL Workbench &amp; Challenges</button>
      <button class="tab-btn ${selectedTab === 'lessons' ? 'active' : ''}" data-sqltab="lessons">Lessons &amp; Normalization</button>
      <button class="tab-btn ${selectedTab === 'mcqs' ? 'active' : ''}" data-sqltab="mcqs">SQL MCQs (${SQL_MCQS.length})</button>
    </div>

    <div id="sql-tab-body"></div>
  `;

  const statusBadge = container.querySelector('#sql-status-badge');
  const unsub = onSqlStatus((s) => {
    statusBadge.textContent = s.message;
    statusBadge.className = `badge ${s.status === 'ready' ? 'badge-success' : s.status === 'error' ? 'badge-danger' : 'badge-neutral'}`;
  });
  const obs = new MutationObserver(() => {
    if (!document.body.contains(container)) {
      unsub();
      obs.disconnect();
    }
  });
  obs.observe(document.body, { childList: true, subtree: true });

  container.querySelectorAll('[data-sqltab]').forEach((btn) => {
    btn.onclick = () =>
      renderSqlLab(container, { selectedTab: btn.dataset.sqltab, selectedExerciseId: activeEx.id, showConfirm });
  });

  const body = container.querySelector('#sql-tab-body');

  if (selectedTab === 'lessons') {
    body.innerHTML = `
      <div class="list-stack">
        ${SQL_LESSONS.map(
          (lesson) => `
          <div class="card">
            <h3 class="section-title">${escapeHtml(lesson.title)}</h3>
            <div class="flex-row mb-2" style="gap: 6px;">
              ${lesson.topics.map((t) => `<span class="badge badge-neutral">${escapeHtml(t)}</span>`).join('')}
            </div>
            ${lesson.explanation
              .map(
                (sec) => `
              <div>
                <div style="font-weight: 600; margin-bottom: 4px;">${escapeHtml(sec.heading)}</div>
                <p class="text-sm" style="white-space: pre-line; margin: 0 0 8px;">${escapeHtml(sec.body)}</p>
                ${sec.code ? renderCodeBlock(sec.code, 'sql') : ''}
              </div>
            `
              )
              .join('')}
            <div style="font-weight: 600; font-size: 13.5px; margin-top: 10px;">Worked Examples</div>
            ${lesson.workedExamples
              .map(
                (wx) => `
              <div class="mt-2">
                <div class="text-sm" style="font-weight: 600;">${escapeHtml(wx.title)}</div>
                ${renderCodeBlock(wx.code, 'sql')}
                <div class="text-xs text-muted">${escapeHtml(wx.note)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        `
        ).join('')}
      </div>
    `;
    return;
  }

  if (selectedTab === 'mcqs') {
    body.innerHTML = `
      <div class="list-stack">
        ${SQL_MCQS.map(
          (q, qIdx) => `
          <div class="mcq-card">
            <strong>Question ${qIdx + 1}</strong>
            <p style="margin: 6px 0 0;">${escapeHtml(q.question)}</p>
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
        ).join('')}
      </div>
    `;
    body.querySelectorAll('.mcq-option').forEach((btn) => {
      btn.onclick = () => {
        const qIdx = Number(btn.dataset.qidx);
        const oIdx = Number(btn.dataset.oidx);
        const q = SQL_MCQS[qIdx];
        const card = btn.closest('.mcq-card');
        card.querySelectorAll('.mcq-option').forEach((o, i) => {
          o.classList.remove('correct', 'wrong');
          if (i === q.correctIndex) o.classList.add('correct');
          else if (i === oIdx) o.classList.add('wrong');
        });
        const ok = oIdx === q.correctIndex;
        recordMcqAttempt({ mcqId: q.id, title: 'SQL MCQ', track: 'sql', moduleId: 'sql', correct: ok });
        const fb = card.querySelector('.mcq-feedback');
        fb.classList.remove('hidden');
        fb.innerHTML = `<div class="callout ${ok ? 'callout-success' : 'callout-danger'}"><strong>${ok ? 'Correct!' : 'Incorrect:'}</strong> ${escapeHtml(q.explanation)}</div>`;
      };
    });
    return;
  }

  // Workbench tab
  const saved = state.exerciseProgress[activeEx.id];
  body.innerHTML = `
    <div class="sql-split">
      <!-- Schema Browser -->
      <div class="card card-compact">
        <div class="flex-between mb-2">
          <strong style="font-size: 13.5px;">Database Schema</strong>
          <button class="btn btn-sm" id="sql-load-schema-btn">Inspect</button>
        </div>
        <div id="sql-schema-list" class="list-stack text-xs">
          <div class="text-muted">Loading tables...</div>
        </div>
      </div>

      <!-- Challenge + Editor + Results -->
      <div class="panel-stack">
        <div class="card">
          <div class="flex-between">
            <div class="flex-row">
              <select id="sql-ex-select" class="select select-inline" aria-label="Select SQL challenge">
                ${SQL_EXERCISES.map((item) => {
                  const done = state.exerciseProgress[item.id]?.passed ? ' ✓' : '';
                  return `<option value="${item.id}" ${item.id === activeEx.id ? 'selected' : ''}>${escapeHtml(item.title)}${done}</option>`;
                }).join('')}
              </select>
              <span class="badge ${
                activeEx.difficulty === 'Beginner' ? 'badge-success' : activeEx.difficulty === 'Intermediate' ? 'badge-accent' : 'badge-warning'
              }">${escapeHtml(activeEx.difficulty)}</span>
              ${saved?.passed ? `<span class="badge badge-success">Solved</span>` : ''}
            </div>
            <div class="flex-row">
              <button class="btn btn-sm" id="sql-hint-btn">Hint</button>
              <button class="btn btn-sm" id="sql-sol-btn">Solution</button>
            </div>
          </div>
          <p class="text-sm mt-2" style="margin-bottom: 6px;">${escapeHtml(activeEx.problemStatement)}</p>
          <div id="sql-hint-box" class="hidden mt-2"></div>
          <div id="sql-sol-box" class="hidden mt-2"></div>
        </div>

        <div class="editor-shell">
          <div class="editor-toolbar">
            <span class="text-xs text-muted">SQLite Query Editor (Ctrl/Cmd + Enter to Run)</span>
            <div class="editor-toolbar-group">
              <button class="btn btn-sm" id="sql-reset-btn">Reset</button>
              <button class="btn btn-sm" id="sql-run-btn">Run Query</button>
              <button class="btn btn-primary btn-sm" id="sql-submit-btn">Submit &amp; Check Output</button>
            </div>
          </div>
          <div id="sql-editor-mount"></div>
        </div>

        <div id="sql-feedback-box" class="hidden"></div>

        <div class="card">
          <h3 class="section-title" style="margin-bottom: 8px;">Query Result</h3>
          <div id="sql-result-area" class="text-sm text-muted">Run a query or click a table name in the Schema Browser to preview rows.</div>
        </div>
      </div>
    </div>
  `;

  const editor = mountCodeEditor(body.querySelector('#sql-editor-mount'), {
    initialCode: saved?.lastCode || activeEx.starterCode,
    language: 'sql',
    onRunShortcut: () => runUserSql()
  });

  async function loadSchema() {
    const schemaBox = body.querySelector('#sql-schema-list');
    try {
      const tables = await getDatabaseSchema();
      schemaBox.innerHTML = tables
        .map(
          (t) => `
        <div class="callout" style="padding: 8px 10px;">
          <div class="flex-between">
            <button class="btn btn-ghost btn-sm preview-tbl-btn" data-tbl="${escapeHtml(t.name)}" style="padding: 0; font-weight: 700; color: var(--accent);">${escapeHtml(t.name)}</button>
            <span class="text-muted">${t.rowCount} rows</span>
          </div>
          <div class="mt-1 font-mono" style="font-size: 11px; color: var(--text-secondary);">
            ${t.columns.map((c) => `${escapeHtml(c.name)}${c.pk ? ' (PK)' : ''}`).join(', ')}
          </div>
        </div>
      `
        )
        .join('');
      schemaBox.querySelectorAll('.preview-tbl-btn').forEach((btn) => {
        btn.onclick = async () => {
          const tbl = btn.dataset.tbl;
          const res = await runSqlQuery(`SELECT * FROM ${tbl} LIMIT 10;`);
          body.querySelector('#sql-result-area').innerHTML = `<strong>Preview: ${escapeHtml(tbl)}</strong>${renderSqlTable(res.results[0])}`;
        };
      });
    } catch (err) {
      schemaBox.innerHTML = `
        <div class="callout callout-danger">
          <div>${escapeHtml(err.message)}</div>
          <button class="btn btn-sm mt-1" id="sql-retry-schema">Retry</button>
        </div>
      `;
      const rBtn = schemaBox.querySelector('#sql-retry-schema');
      if (rBtn) rBtn.onclick = () => { resetSqlWorker(); loadSchema(); };
    }
  }
  loadSchema();

  body.querySelector('#sql-load-schema-btn').onclick = loadSchema;
  body.querySelector('#sql-ex-select').onchange = (e) => {
    renderSqlLab(container, { selectedTab: 'workbench', selectedExerciseId: e.target.value, showConfirm });
  };
  body.querySelector('#sql-reset-btn').onclick = () => editor.setValue(activeEx.starterCode);

  let hintShown = 0;
  body.querySelector('#sql-hint-btn').onclick = () => {
    if (hintShown < activeEx.hints.length) hintShown += 1;
    const hBox = body.querySelector('#sql-hint-box');
    hBox.classList.remove('hidden');
    hBox.innerHTML = activeEx.hints
      .slice(0, hintShown)
      .map((h, i) => `<div class="callout callout-accent mt-1"><strong>Hint ${i + 1}:</strong> ${escapeHtml(h)}</div>`)
      .join('');
  };

  body.querySelector('#sql-sol-btn').onclick = () => {
    const show = () => {
      const sBox = body.querySelector('#sql-sol-box');
      sBox.classList.remove('hidden');
      sBox.innerHTML = `<div class="callout"><strong>Reference Query:</strong>${renderCodeBlock(activeEx.referenceSql, 'sql')}<div class="text-xs text-secondary">${escapeHtml(activeEx.solutionExplanation)}</div></div>`;
    };
    if (saved?.passed || hintShown > 0) show();
    else showConfirm({ title: 'Reveal SQL Solution?', message: 'Try a hint first or run a test query before viewing the solution.', confirmText: 'Show Solution', onConfirm: show });
  };

  async function runUserSql() {
    const q = editor.getValue();
    const outArea = body.querySelector('#sql-result-area');
    try {
      const res = await runSqlQuery(q, { setupSql: activeEx.setupSql || '', verifySql: activeEx.verifySql || '' });
      if (!res.results || res.results.length === 0) {
        outArea.innerHTML = `<div class="callout callout-success">Query executed. Rows modified: ${res.rowsModified}</div>`;
      } else {
        outArea.innerHTML = renderSqlTable(res.results[res.results.length - 1]);
      }
    } catch (err) {
      const guide = explainErrorForLearner(err.message, 'sql');
      outArea.innerHTML = `
        <div class="callout callout-danger">
          <div class="callout-title">${escapeHtml(guide.title)}</div>
          <div>${escapeHtml(guide.why)}</div>
          <div class="mt-1 font-mono text-xs">${escapeHtml(err.message)}</div>
          <div class="mt-1"><strong>Hint:</strong> ${escapeHtml(guide.hint)}</div>
        </div>
      `;
    }
  }

  async function gradeUserSql() {
    const q = editor.getValue();
    const outArea = body.querySelector('#sql-result-area');
    const fbBox = body.querySelector('#sql-feedback-box');
    try {
      const res = await gradeSqlQuery({
        query: q,
        referenceSql: activeEx.referenceSql,
        setupSql: activeEx.setupSql || '',
        verifySql: activeEx.verifySql || '',
        orderMatters: Boolean(activeEx.orderMatters)
      });
      recordExerciseAttempt({
        exerciseId: activeEx.id,
        title: activeEx.title,
        track: 'sql',
        moduleId: 'sql',
        passed: res.passed,
        score: res.passed ? 100 : 0,
        code: q
      });

      fbBox.classList.remove('hidden');
      fbBox.innerHTML = res.passed
        ? `<div class="callout callout-success"><div class="callout-title">Correct Query!</div><div>${escapeHtml(activeEx.solutionExplanation)}</div></div>`
        : `<div class="callout callout-warning"><div class="callout-title">Output Does Not Match Expected Result</div><div>Check column names, filtering, or sort order below. Hint: ${escapeHtml(activeEx.hints[0])}</div></div>`;

      outArea.innerHTML = `
        <div><strong>Your Output (${res.actual.values.length} rows):</strong>${renderSqlTable(res.actual)}</div>
        ${!res.passed ? `<div class="mt-3"><strong>Expected Output (${res.expected.values.length} rows):</strong>${renderSqlTable(res.expected)}</div>` : ''}
      `;
    } catch (err) {
      const guide = explainErrorForLearner(err.message, 'sql');
      outArea.innerHTML = `<div class="callout callout-danger"><strong>${escapeHtml(guide.title)}:</strong> ${escapeHtml(err.message)}<div class="mt-1">${escapeHtml(guide.hint)}</div></div>`;
    }
  }

  body.querySelector('#sql-run-btn').onclick = runUserSql;
  body.querySelector('#sql-submit-btn').onclick = gradeUserSql;
}
