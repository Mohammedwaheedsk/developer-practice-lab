import { escapeHtml, renderCodeBlock, explainErrorForLearner } from '../utils.js';
import {
  getState,
  recordExerciseAttempt,
  toggleBookmark,
  isBookmarked,
  updateModuleMasteryIfEligible
} from '../store.js';
import { getAllCodingExercises, PYTHON_MODULES } from '../data/curriculumIndex.js';
import { mountCodeEditor } from './codeEditor.js';
import { runPythonCode, testPythonCode, onPythonStatus, resetPythonWorker } from '../engines/pythonRunner.js';
import { runSqlQuery, gradeSqlQuery, onSqlStatus, resetSqlWorker } from '../engines/sqlRunner.js';
import { runJavaScriptCode, testJavaScriptCode } from '../engines/jsRunner.js';

export function renderPracticeLab(container, { exerciseId = 'py-m3-ex1', showConfirm, onSelectExercise }) {
  const allExercises = getAllCodingExercises();
  let currentIndex = allExercises.findIndex((e) => e.id === exerciseId);
  if (currentIndex < 0) currentIndex = 0;

  const ex = allExercises[currentIndex];
  const state = getState();
  const saved = state.exerciseProgress[ex.id];
  let hintsRevealed = 0;
  let solutionRevealed = false;
  let currentLanguage = ex.language;

  const prevEx = currentIndex > 0 ? allExercises[currentIndex - 1] : null;
  const nextEx = currentIndex < allExercises.length - 1 ? allExercises[currentIndex + 1] : null;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <div class="flex-row">
          <span class="badge badge-accent">${escapeHtml(ex.language.toUpperCase())}</span>
          <span class="badge ${
            ex.difficulty === 'Beginner' ? 'badge-success' : ex.difficulty === 'Intermediate' ? 'badge-accent' : 'badge-warning'
          }">${escapeHtml(ex.difficulty)}</span>
          ${saved?.passed ? `<span class="badge badge-success">Solved (${saved.bestScore}%)</span>` : ''}
        </div>
        <h1 class="page-title" style="margin-top: 6px;">${escapeHtml(ex.title)}</h1>
      </div>

      <div class="flex-row">
        <select id="lab-exercise-select" class="select select-inline" style="max-width: 260px;" aria-label="Select exercise">
          ${allExercises
            .map((item) => {
              const done = state.exerciseProgress[item.id]?.passed ? ' ✓' : '';
              return `<option value="${item.id}" ${item.id === ex.id ? 'selected' : ''}>[${item.language.toUpperCase()}] ${escapeHtml(item.title)}${done}</option>`;
            })
            .join('')}
        </select>
        <button class="btn btn-sm" id="lab-bookmark-btn">${isBookmarked(ex.id) ? 'Bookmarked ★' : 'Bookmark ☆'}</button>
        <button class="btn btn-sm" id="lab-prev-btn" ${!prevEx ? 'disabled' : ''}>← Prev</button>
        <button class="btn btn-sm" id="lab-next-btn" ${!nextEx ? 'disabled' : ''}>Next →</button>
      </div>
    </div>

    <div class="ide-split">
      <!-- Left: Problem Statement, Example, Constraints, Hints, Solution -->
      <div class="panel-stack">
        <div class="card">
          <h3 class="section-title">Problem Statement</h3>
          <p class="text-sm" style="white-space: pre-line; margin: 0 0 12px;">${escapeHtml(ex.problemStatement)}</p>

          <div class="callout mb-2">
            <div><strong>Input:</strong> ${escapeHtml(ex.inputRequirements)}</div>
            <div class="mt-1"><strong>Expected Output:</strong> ${escapeHtml(ex.expectedOutput)}</div>
          </div>

          <div style="font-weight: 600; font-size: 13px; margin-top: 10px;">Example</div>
          <div class="terminal-output mt-1" style="min-height: auto;">Input:  ${escapeHtml(ex.example.input)}
Output: ${escapeHtml(ex.example.output)}
Why:    ${escapeHtml(ex.example.explanation)}</div>

          <div style="font-weight: 600; font-size: 13px; margin-top: 12px;">Constraints</div>
          <ul class="text-sm text-secondary" style="margin: 4px 0 10px; padding-left: 18px;">
            ${ex.constraints.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>

          <div class="flex-row" style="gap: 6px;">
            ${ex.relatedConcepts.map((rc) => `<span class="badge badge-neutral">${escapeHtml(rc)}</span>`).join('')}
          </div>
        </div>

        <!-- Progressive Hints & Solution -->
        <div class="card">
          <div class="flex-between">
            <h3 class="section-title" style="margin: 0;">Guided Help</h3>
            <div class="flex-row">
              <button class="btn btn-sm" id="lab-hint-btn">Hint (0/${ex.hints.length})</button>
              <button class="btn btn-sm" id="lab-solution-btn">Show Solution</button>
            </div>
          </div>
          <div id="lab-hints-box" class="list-stack mt-2"></div>
          <div id="lab-solution-box" class="hidden mt-2"></div>
        </div>
      </div>

      <!-- Right: Editor + Toolbar + Output/Errors/Tests/Feedback -->
      <div class="panel-stack">
        <div class="editor-shell">
          <div class="editor-toolbar">
            <div class="editor-toolbar-group">
              <label for="lab-lang-select" class="text-xs text-muted">Language:</label>
              <select id="lab-lang-select" class="select select-inline">
                <option value="python" ${currentLanguage === 'python' ? 'selected' : ''}>Python 3 (Pyodide)</option>
                <option value="sql" ${currentLanguage === 'sql' ? 'selected' : ''}>SQL (SQLite)</option>
                <option value="javascript" ${currentLanguage === 'javascript' ? 'selected' : ''}>JavaScript (Sandbox)</option>
              </select>
              <span id="lab-engine-pill" class="badge badge-neutral">Ready</span>
            </div>
            <div class="editor-toolbar-group">
              <button class="btn btn-sm" id="lab-reset-btn">Reset</button>
              <button class="btn btn-sm" id="lab-run-btn" title="Shortcut: Ctrl/Cmd + Enter">Run</button>
              <button class="btn btn-primary btn-sm" id="lab-submit-btn">Submit &amp; Grade</button>
            </div>
          </div>
          <div id="lab-editor-mount"></div>
        </div>

        ${
          ex.language === 'python'
            ? `<div class="card card-compact">
                <div class="flex-between">
                  <label for="lab-stdin-input" class="text-xs" style="font-weight: 600;">Custom Run Input (one line per <code>input()</code> call, optional)</label>
                </div>
                <textarea id="lab-stdin-input" class="textarea mt-1 font-mono" rows="2" placeholder="e.g. 37"></textarea>
              </div>`
            : ''
        }

        <!-- Instructor Feedback Banner -->
        <div id="lab-instructor-feedback" class="hidden"></div>

        <!-- Output, Error & Test Case Tabs -->
        <div class="card">
          <div class="tab-bar" style="margin-bottom: 10px;">
            <button class="tab-btn active" data-outtab="tests">Test Cases</button>
            <button class="tab-btn" data-outtab="output">Console / Output</button>
            <button class="tab-btn" data-outtab="error">Errors &amp; Diagnostics</button>
          </div>
          <div id="lab-panel-tests" class="testcase-list"></div>
          <div id="lab-panel-output" class="hidden"></div>
          <div id="lab-panel-error" class="hidden"></div>
        </div>
      </div>
    </div>
  `;

  const editorMount = container.querySelector('#lab-editor-mount');
  const initialCode = saved?.lastCode || ex.starterCode;
  const editor = mountCodeEditor(editorMount, {
    initialCode,
    language: currentLanguage,
    onRunShortcut: () => handleRun()
  });

  const enginePill = container.querySelector('#lab-engine-pill');
  const unsubPy = onPythonStatus((s) => {
    if (currentLanguage !== 'python') return;
    enginePill.textContent = s.status === 'loading' ? 'Loading Pyodide...' : s.status === 'error' ? 'Pyodide Error' : s.status === 'ready' ? 'Pyodide Ready' : 'Pyodide On-Demand';
    enginePill.className = `badge ${s.status === 'ready' ? 'badge-success' : s.status === 'error' ? 'badge-danger' : 'badge-neutral'}`;
  });
  const unsubSql = onSqlStatus((s) => {
    if (currentLanguage !== 'sql') return;
    enginePill.textContent = s.status === 'loading' ? 'Loading SQLite...' : s.status === 'error' ? 'SQLite Error' : s.status === 'ready' ? 'SQLite Ready' : 'SQLite On-Demand';
    enginePill.className = `badge ${s.status === 'ready' ? 'badge-success' : s.status === 'error' ? 'badge-danger' : 'badge-neutral'}`;
  });

  // Clean up status listeners if DOM changes
  const observer = new MutationObserver(() => {
    if (!document.body.contains(container)) {
      unsubPy();
      unsubSql();
      observer.disconnect();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Output sub-tabs
  const panelTests = container.querySelector('#lab-panel-tests');
  const panelOutput = container.querySelector('#lab-panel-output');
  const panelError = container.querySelector('#lab-panel-error');

  function switchOutTab(tab) {
    container.querySelectorAll('[data-outtab]').forEach((b) => b.classList.toggle('active', b.dataset.outtab === tab));
    panelTests.classList.toggle('hidden', tab !== 'tests');
    panelOutput.classList.toggle('hidden', tab !== 'output');
    panelError.classList.toggle('hidden', tab !== 'error');
  }

  container.querySelectorAll('[data-outtab]').forEach((b) => {
    b.onclick = () => switchOutTab(b.dataset.outtab);
  });

  function renderInitialTests() {
    if (ex.language === 'sql') {
      panelTests.innerHTML = `<div class="text-sm text-secondary">Click <strong>Submit &amp; Grade</strong> to execute your SQL query in SQLite and compare your output table against the expected result.</div>`;
      return;
    }
    panelTests.innerHTML = ex.testCases
      .map(
        (tc, i) => `
      <div class="testcase-item">
        <div class="testcase-header">
          <span>${tc.hidden ? `Hidden Edge Case #${i + 1}` : escapeHtml(tc.label)}</span>
          <span class="badge badge-neutral">Pending</span>
        </div>
        ${
          tc.hidden
            ? `<div class="text-xs text-muted mt-1">Hidden edge case runs on Submit.</div>`
            : `<div class="testcase-io"><span>Input: ${escapeHtml(tc.inputDisplay)}</span><span>Expected: ${escapeHtml(JSON.stringify(tc.expected))}</span></div>`
        }
      </div>
    `
      )
      .join('');
  }
  renderInitialTests();

  panelOutput.innerHTML = `<div class="terminal-output text-muted">Run your code to see output here...</div>`;
  panelError.innerHTML = `<div class="text-sm text-muted">No errors.</div>`;

  // Navigation & selectors
  container.querySelector('#lab-exercise-select').onchange = (e) => onSelectExercise(e.target.value);
  container.querySelector('#lab-prev-btn').onclick = () => prevEx && onSelectExercise(prevEx.id);
  container.querySelector('#lab-next-btn').onclick = () => nextEx && onSelectExercise(nextEx.id);
  container.querySelector('#lab-bookmark-btn').onclick = (e) => {
    const nowSaved = toggleBookmark(ex.id);
    e.target.textContent = nowSaved ? 'Bookmarked ★' : 'Bookmark ☆';
  };

  container.querySelector('#lab-lang-select').onchange = (e) => {
    currentLanguage = e.target.value;
    editor.setLanguage(currentLanguage);
    if (currentLanguage !== ex.language) {
      enginePill.textContent = currentLanguage === 'javascript' ? 'Sandbox Ready' : 'Scratch Mode';
      enginePill.className = 'badge badge-warning';
    }
  };

  container.querySelector('#lab-reset-btn').onclick = () => {
    editor.setValue(ex.starterCode);
    renderInitialTests();
    container.querySelector('#lab-instructor-feedback').classList.add('hidden');
  };

  // Progressive Hints
  container.querySelector('#lab-hint-btn').onclick = (e) => {
    if (hintsRevealed < ex.hints.length) {
      hintsRevealed += 1;
      e.target.textContent = `Hint (${hintsRevealed}/${ex.hints.length})`;
      const box = container.querySelector('#lab-hints-box');
      box.innerHTML = ex.hints
        .slice(0, hintsRevealed)
        .map(
          (h, i) => `
        <div class="callout callout-accent">
          <div class="callout-title">Hint ${i + 1}</div>
          <div>${escapeHtml(h)}</div>
        </div>
      `
        )
        .join('');
    }
  };

  // Show Solution
  function revealSolution() {
    solutionRevealed = true;
    const solBox = container.querySelector('#lab-solution-box');
    solBox.classList.remove('hidden');
    solBox.innerHTML = `
      <div class="callout">
        <div class="callout-title">Reference Solution</div>
        ${renderCodeBlock(ex.solutionCode || ex.referenceSql, ex.language)}
        <p class="text-sm text-secondary" style="margin: 6px 0 0;">${escapeHtml(ex.solutionExplanation)}</p>
      </div>
    `;
  }

  container.querySelector('#lab-solution-btn').onclick = () => {
    if (solutionRevealed) return;
    if (saved?.passed || hintsRevealed >= 1) {
      revealSolution();
    } else {
      showConfirm({
        title: 'Reveal Reference Solution?',
        message: 'Try requesting at least one hint first—struggling briefly builds strong interview recall. Still want to view the solution?',
        confirmText: 'Reveal Solution',
        onConfirm: revealSolution
      });
    }
  };

  function showErrorDiagnostics(errMsg, lang) {
    const guide = explainErrorForLearner(errMsg, lang);
    panelError.innerHTML = `
      <div class="callout callout-danger mb-2">
        <div class="callout-title">${escapeHtml(guide.title)}</div>
        <p style="margin: 4px 0;">${escapeHtml(guide.why)}</p>
        ${guide.example ? renderCodeBlock(guide.example, lang) : ''}
        <p style="margin: 4px 0 0;"><strong>Hint:</strong> ${escapeHtml(guide.hint)}</p>
      </div>
      <div class="terminal-output" style="color: var(--danger);">${escapeHtml(errMsg)}</div>
      ${
        errMsg.includes('Failed to load') || errMsg.includes('Network')
          ? `<button class="btn btn-sm mt-2" id="retry-worker-btn">Retry Loading Runtime</button>`
          : ''
      }
    `;
    const retryBtn = panelError.querySelector('#retry-worker-btn');
    if (retryBtn) {
      retryBtn.onclick = () => {
        if (lang === 'python') resetPythonWorker();
        if (lang === 'sql') resetSqlWorker();
      };
    }
    switchOutTab('error');
  }

  function setBusy(busy) {
    container.querySelector('#lab-run-btn').disabled = busy;
    container.querySelector('#lab-submit-btn').disabled = busy;
    container.querySelector('#lab-submit-btn').innerHTML = busy
      ? `<span class="spinner"></span> Running...`
      : 'Submit &amp; Grade';
  }

  async function handleRun() {
    const code = editor.getValue();
    setBusy(true);
    panelError.innerHTML = `<div class="text-sm text-muted">No errors.</div>`;

    try {
      if (currentLanguage === 'python') {
        const stdinEl = container.querySelector('#lab-stdin-input');
        const stdinLines = stdinEl ? stdinEl.value.split('\n').filter((l) => l.length > 0) : [];
        const res = await runPythonCode(code, stdinLines);
        panelOutput.innerHTML = `<div class="terminal-output">${escapeHtml(res.stdout || '(Program finished with no printed output)')}</div>`;
        if (res.error) {
          showErrorDiagnostics(res.error, 'python');
        } else {
          switchOutTab('output');
        }
      } else if (currentLanguage === 'sql') {
        const res = await runSqlQuery(code, { setupSql: ex.setupSql || '', verifySql: ex.verifySql || '' });
        if (!res.results || res.results.length === 0) {
          panelOutput.innerHTML = `<div class="terminal-output">Query executed successfully. Rows modified: ${res.rowsModified}</div>`;
        } else {
          const last = res.results[res.results.length - 1];
          panelOutput.innerHTML = renderSqlTable(last);
        }
        switchOutTab('output');
      } else {
        const res = await runJavaScriptCode(code);
        panelOutput.innerHTML = `<div class="terminal-output">${escapeHtml(res.stdout || '(Finished with no console.log output)')}</div>`;
        if (res.error) {
          showErrorDiagnostics(res.error, 'javascript');
        } else {
          switchOutTab('output');
        }
      }
    } catch (err) {
      showErrorDiagnostics(err.message, currentLanguage);
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit() {
    const code = editor.getValue();
    const fbEl = container.querySelector('#lab-instructor-feedback');

    if (currentLanguage !== ex.language) {
      fbEl.classList.remove('hidden');
      fbEl.innerHTML = `<div class="callout callout-warning">You switched the editor language to <strong>${currentLanguage}</strong>, but this graded exercise expects <strong>${ex.language}</strong>. Switch back to submit &amp; grade.</div>`;
      return;
    }

    setBusy(true);
    panelError.innerHTML = `<div class="text-sm text-muted">No errors.</div>`;

    try {
      if (ex.language === 'sql') {
        const res = await gradeSqlQuery({
          query: code,
          referenceSql: ex.referenceSql,
          setupSql: ex.setupSql || '',
          verifySql: ex.verifySql || '',
          orderMatters: Boolean(ex.orderMatters)
        });
        const score = res.passed ? 100 : 0;
        recordExerciseAttempt({
          exerciseId: ex.id,
          title: ex.title,
          track: ex.track,
          moduleId: ex.moduleId,
          passed: res.passed,
          score,
          code
        });

        panelTests.innerHTML = `
          <div class="testcase-item ${res.passed ? 'pass' : 'fail'}">
            <div class="testcase-header">
              <span>SQLite Output Comparison</span>
              <span class="badge ${res.passed ? 'badge-success' : 'badge-danger'}">${res.passed ? 'PASS' : 'MISMATCH'}</span>
            </div>
            <div class="mt-2"><strong>Your Output (${res.actual.values.length} rows):</strong>${renderSqlTable(res.actual)}</div>
            ${!res.passed ? `<div class="mt-2"><strong>Expected Output (${res.expected.values.length} rows):</strong>${renderSqlTable(res.expected)}</div>` : ''}
          </div>
        `;
        switchOutTab('tests');

        fbEl.classList.remove('hidden');
        fbEl.innerHTML = res.passed
          ? `<div class="callout callout-success">
              <div class="callout-title">Well done! Query matches expected results.</div>
              <div>${escapeHtml(ex.solutionExplanation)}</div>
            </div>`
          : `<div class="callout callout-warning">
              <div class="callout-title">Not quite right yet — let’s inspect the difference:</div>
              <div>Compare your columns and row order against Expected Output below. Hint: ${escapeHtml(ex.hints[0])}</div>
            </div>`;
      } else {
        const results =
          ex.language === 'python'
            ? await testPythonCode(code, ex.testCases, ex.fnName || '')
            : await testJavaScriptCode(code, ex.testCases, ex.fnName || '');

        const passedCount = results.filter((r) => r.passed).length;
        const total = results.length;
        const score = Math.round((passedCount / total) * 100);
        const allPassed = passedCount === total;

        recordExerciseAttempt({
          exerciseId: ex.id,
          title: ex.title,
          track: ex.track,
          moduleId: ex.moduleId,
          passed: allPassed,
          score,
          code
        });

        // Update Python module mastery if all exercises & assessment passed
        if (ex.moduleId && ex.moduleId.startsWith('py-')) {
          const mod = PYTHON_MODULES.find((m) => m.id === ex.moduleId);
          if (mod) {
            const freshState = getState();
            const allModPassed = mod.exercises.every((mEx) => freshState.exerciseProgress[mEx.id]?.passed);
            updateModuleMasteryIfEligible(mod.id, allModPassed);
          }
        }

        const firstFail = results.find((r) => !r.passed);
        const firstError = results.find((r) => r.error);

        panelTests.innerHTML = results
          .map(
            (r, idx) => `
          <div class="testcase-item ${r.passed ? 'pass' : 'fail'}">
            <div class="testcase-header">
              <span>${r.hidden ? `Edge Case #${idx + 1}` : escapeHtml(r.label)}</span>
              <span class="badge ${r.passed ? 'badge-success' : 'badge-danger'}">${r.passed ? 'PASS' : 'FAIL'}</span>
            </div>
            ${
              !r.hidden || !r.passed
                ? `<div class="testcase-io">
                    <span>Input: ${escapeHtml(r.inputDisplay)}</span>
                    <span>Expected: ${escapeHtml(JSON.stringify(r.expected))}</span>
                    <span>Actual: ${r.error ? escapeHtml(r.error.split('\n').slice(-2).join(' ')) : escapeHtml(JSON.stringify(r.actual))}</span>
                  </div>`
                : ''
            }
          </div>
        `
          )
          .join('');
        switchOutTab('tests');

        if (firstError) {
          showErrorDiagnostics(firstError.error, ex.language);
          switchOutTab('tests');
        }

        fbEl.classList.remove('hidden');
        if (allPassed) {
          fbEl.innerHTML = `
            <div class="callout callout-success">
              <div class="callout-title">All ${total}/${total} test cases passed! (100%)</div>
              <p style="margin: 4px 0;"><strong>Why this works:</strong> ${escapeHtml(ex.solutionExplanation)}</p>
              <p style="margin: 4px 0 0;"><strong>Key edge cases verified:</strong> ${results.map((r) => escapeHtml(r.label)).join(', ')}.</p>
              ${nextEx ? `<div class="mt-2"><button class="btn btn-primary btn-sm" id="fb-next-ex">Continue to Next Exercise (${escapeHtml(nextEx.difficulty)}) →</button></div>` : ''}
            </div>
          `;
          const fbNext = fbEl.querySelector('#fb-next-ex');
          if (fbNext) fbNext.onclick = () => onSelectExercise(nextEx.id);
        } else {
          const mistakeSummary = firstFail.error
            ? explainErrorForLearner(firstFail.error, ex.language).why
            : `On "${firstFail.label}" (input: ${firstFail.inputDisplay}), expected ${JSON.stringify(firstFail.expected)} but got ${JSON.stringify(firstFail.actual)}.`;
          const hintToShow = ex.hints[Math.min(hintsRevealed, ex.hints.length - 1)];
          fbEl.innerHTML = `
            <div class="callout callout-warning">
              <div class="callout-title">Passed ${passedCount}/${total} tests (${score}%) — Let’s fix the mistake:</div>
              <p style="margin: 4px 0;">${escapeHtml(mistakeSummary)}</p>
              <p style="margin: 4px 0 0;"><strong>Instructor Hint:</strong> ${escapeHtml(hintToShow)}</p>
            </div>
          `;
        }
      }
    } catch (err) {
      showErrorDiagnostics(err.message, ex.language);
    } finally {
      setBusy(false);
    }
  }

  container.querySelector('#lab-run-btn').onclick = handleRun;
  container.querySelector('#lab-submit-btn').onclick = handleSubmit;
}

export function renderSqlTable(resultSet) {
  if (!resultSet || !resultSet.columns || resultSet.columns.length === 0) {
    return `<div class="text-sm text-muted">Empty result set.</div>`;
  }
  return `
    <div class="table-wrap mt-1">
      <table class="data-table">
        <thead>
          <tr>${resultSet.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${
            resultSet.values.length === 0
              ? `<tr><td colspan="${resultSet.columns.length}" class="text-muted">0 rows returned</td></tr>`
              : resultSet.values
                  .map(
                    (row) =>
                      `<tr>${row.map((cell) => `<td>${cell === null ? '<span class="text-muted">NULL</span>' : escapeHtml(cell)}</td>`).join('')}</tr>`
                  )
                  .join('')
          }
        </tbody>
      </table>
    </div>
  `;
}
