import { escapeHtml, renderCodeBlock } from '../utils.js';
import { getState, recordMcqAttempt, recordModuleAssessment, toggleBookmark, isBookmarked, setCurrentFocus } from '../store.js';
import { PYTHON_MODULES, getModuleCompletion, getExerciseById } from '../data/curriculumIndex.js';

export function renderLearnView(container, { selectedModuleId = 'py-m3', selectedTab = 'lesson', openExercise, onRouteChange }) {
  const state = getState();
  const mod = PYTHON_MODULES.find((m) => m.id === selectedModuleId) || PYTHON_MODULES[2];
  const comp = getModuleCompletion(mod.id, state);
  const assessmentEx = getExerciseById(mod.assessment?.codingExerciseId);

  let statusBadge = `<span class="badge badge-neutral">Not Started</span>`;
  if (comp.status === 'mastered') statusBadge = `<span class="badge badge-success">Mastered</span>`;
  else if (comp.status === 'in_progress') statusBadge = `<span class="badge badge-accent">In Progress</span>`;
  else if (comp.status === 'practised') statusBadge = `<span class="badge badge-warning">Previously Practised (Revision Recommended)</span>`;
  else if (mod.id === 'py-m3') statusBadge = `<span class="badge badge-accent">Recommended Next Lesson</span>`;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Python Learning Path</h1>
        <p class="page-subtitle">Step-by-step modules from Python fundamentals to interview problem solving</p>
      </div>
      <div class="flex-row">
        <select id="learn-module-select" class="select select-inline" aria-label="Select Python module">
          ${PYTHON_MODULES.map((m) => {
            const c = getModuleCompletion(m.id, state);
            const tag = c.status === 'mastered' ? ' ✓' : c.status === 'practised' ? ' (Practised)' : '';
            return `<option value="${m.id}" ${m.id === mod.id ? 'selected' : ''}>${escapeHtml(m.title)}${tag}</option>`;
          }).join('')}
        </select>
      </div>
    </div>

    <!-- Module Header Card -->
    <div class="card mb-2" style="margin-bottom: 16px;">
      <div class="flex-between">
        <div>
          <div class="flex-row">
            ${statusBadge}
            <span class="text-xs text-muted">${comp.passed}/${comp.total} Coding Exercises Solved</span>
          </div>
          <h2 style="margin: 8px 0 4px; font-size: 20px;">${escapeHtml(mod.title)}</h2>
          <p class="text-sm text-secondary" style="margin: 0 0 10px;">${escapeHtml(mod.subtitle)}</p>
          <div class="flex-row" style="gap: 6px;">
            ${mod.topics.map((t) => `<span class="badge badge-neutral">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Module Sub-tabs -->
    <div class="tab-bar" role="tablist">
      <button class="tab-btn ${selectedTab === 'lesson' ? 'active' : ''}" data-tab="lesson">1. Lesson &amp; Syntax</button>
      <button class="tab-btn ${selectedTab === 'examples' ? 'active' : ''}" data-tab="examples">2. Worked Examples (${mod.workedExamples.length})</button>
      <button class="tab-btn ${selectedTab === 'exercises' ? 'active' : ''}" data-tab="exercises">3. Exercises (${mod.exercises.length})</button>
      <button class="tab-btn ${selectedTab === 'mcqs' ? 'active' : ''}" data-tab="mcqs">4. MCQs (${mod.mcqs.length})</button>
      <button class="tab-btn ${selectedTab === 'assessment' ? 'active' : ''}" data-tab="assessment">5. Module Assessment</button>
    </div>

    <div id="learn-tab-content"></div>
  `;

  container.querySelector('#learn-module-select').onchange = (e) => {
    setCurrentFocus({ moduleId: e.target.value });
    renderLearnView(container, { selectedModuleId: e.target.value, selectedTab: 'lesson', openExercise, onRouteChange });
  };

  container.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.onclick = () => {
      renderLearnView(container, { selectedModuleId: mod.id, selectedTab: btn.dataset.tab, openExercise, onRouteChange });
    };
  });

  const tabBody = container.querySelector('#learn-tab-content');

  if (selectedTab === 'lesson') {
    tabBody.innerHTML = `
      <div class="list-stack">
        ${mod.explanation
          .map(
            (sec) => `
          <div class="card">
            <h3 class="section-title">${escapeHtml(sec.heading)}</h3>
            <p class="text-sm" style="white-space: pre-line; margin: 0 0 8px;">${escapeHtml(sec.body)}</p>
            ${sec.code ? renderCodeBlock(sec.code, sec.codeLang || 'python') : ''}
          </div>
        `
          )
          .join('')}

        <div class="card">
          <h3 class="section-title">Syntax Quick Reference</h3>
          <div class="list-stack">
            ${mod.syntaxExamples
              .map(
                (sx) => `
              <div>
                <div style="font-weight: 600; font-size: 13.5px;">${escapeHtml(sx.title)}</div>
                ${renderCodeBlock(sx.code, 'python')}
                <div class="text-xs text-muted">${escapeHtml(sx.note)}</div>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="flex-between mt-3">
            <span class="text-xs text-muted">Note: Reading a lesson does not mark a topic as mastered—practise the examples &amp; exercises next.</span>
            <button class="btn btn-primary btn-sm" id="lesson-next-examples">Next: Worked Examples →</button>
          </div>
        </div>
      </div>
    `;
    tabBody.querySelector('#lesson-next-examples').onclick = () =>
      renderLearnView(container, { selectedModuleId: mod.id, selectedTab: 'examples', openExercise, onRouteChange });
  } else if (selectedTab === 'examples') {
    tabBody.innerHTML = `
      <div class="list-stack">
        ${mod.workedExamples
          .map(
            (ex) => `
          <div class="card">
            <h3 class="section-title">${escapeHtml(ex.title)}</h3>
            <p class="text-sm text-secondary" style="margin: 0 0 8px;"><strong>Problem:</strong> ${escapeHtml(ex.problem)}</p>
            ${renderCodeBlock(ex.code, 'python')}
            <div class="callout callout-accent mt-2">
              <div class="callout-title">Step-by-Step Trace</div>
              <div>${escapeHtml(ex.trace)}</div>
            </div>
            <div class="terminal-output mt-2" style="min-height: auto;">Output: ${escapeHtml(ex.output)}</div>
          </div>
        `
          )
          .join('')}
        <div class="flex-between">
          <button class="btn" id="ex-back-lesson">← Back to Lesson</button>
          <button class="btn btn-primary" id="ex-next-practice">Practice Coding Exercises →</button>
        </div>
      </div>
    `;
    tabBody.querySelector('#ex-back-lesson').onclick = () =>
      renderLearnView(container, { selectedModuleId: mod.id, selectedTab: 'lesson', openExercise, onRouteChange });
    tabBody.querySelector('#ex-next-practice').onclick = () =>
      renderLearnView(container, { selectedModuleId: mod.id, selectedTab: 'exercises', openExercise, onRouteChange });
  } else if (selectedTab === 'exercises') {
    tabBody.innerHTML = `
      <div class="list-stack">
        ${mod.exercises
          .map((ex) => {
            const prog = state.exerciseProgress[ex.id];
            const bookmarked = isBookmarked(ex.id);
            return `
            <div class="card">
              <div class="flex-between">
                <div class="flex-row">
                  <span class="badge ${
                    ex.difficulty === 'Beginner' ? 'badge-success' : ex.difficulty === 'Intermediate' ? 'badge-accent' : 'badge-warning'
                  }">${escapeHtml(ex.difficulty)}</span>
                  ${
                    prog?.passed
                      ? `<span class="badge badge-success">Solved (${prog.bestScore}%)</span>`
                      : prog?.attempts
                      ? `<span class="badge badge-warning">Attempted (${prog.bestScore}%)</span>`
                      : `<span class="badge badge-neutral">Not Attempted</span>`
                  }
                </div>
                <div class="flex-row">
                  <button class="btn btn-sm bookmark-ex-btn" data-id="${ex.id}">${bookmarked ? 'Bookmarked ★' : 'Bookmark ☆'}</button>
                  <button class="btn btn-primary btn-sm open-ex-btn" data-id="${ex.id}">Open in Coding Lab →</button>
                </div>
              </div>
              <h3 style="margin: 10px 0 4px; font-size: 16px;">${escapeHtml(ex.title)}</h3>
              <p class="text-sm text-secondary" style="margin: 0 0 8px;">${escapeHtml(ex.problemStatement)}</p>
              <div class="text-xs text-muted">
                <strong>Example:</strong> Input <code>${escapeHtml(ex.example.input)}</code> → Output <code>${escapeHtml(ex.example.output)}</code> • ${ex.testCases.length} automated test cases
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    `;
    tabBody.querySelectorAll('.open-ex-btn').forEach((btn) => {
      btn.onclick = () => openExercise(btn.dataset.id);
    });
    tabBody.querySelectorAll('.bookmark-ex-btn').forEach((btn) => {
      btn.onclick = () => {
        toggleBookmark(btn.dataset.id);
        renderLearnView(container, { selectedModuleId: mod.id, selectedTab: 'exercises', openExercise, onRouteChange });
      };
    });
  } else if (selectedTab === 'mcqs') {
    tabBody.innerHTML = `
      <div id="mcq-list">
        ${mod.mcqs
          .map((q, qIdx) => {
            const prev = state.mcqProgress[q.id];
            return `
            <div class="mcq-card" data-qid="${q.id}">
              <div class="flex-between">
                <strong>Question ${qIdx + 1}</strong>
                ${prev ? `<span class="badge ${prev.answeredCorrectly ? 'badge-success' : 'badge-warning'}">${prev.answeredCorrectly ? 'Correct' : 'Needs Review'}</span>` : ''}
              </div>
              <p style="white-space: pre-line; margin: 8px 0 0;">${escapeHtml(q.question)}</p>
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
          `;
          })
          .join('')}
      </div>
    `;

    tabBody.querySelectorAll('.mcq-option').forEach((btn) => {
      btn.onclick = () => {
        const qIdx = Number(btn.dataset.qidx);
        const oIdx = Number(btn.dataset.oidx);
        const q = mod.mcqs[qIdx];
        const card = btn.closest('.mcq-card');
        const options = card.querySelectorAll('.mcq-option');
        options.forEach((o, i) => {
          o.classList.remove('selected', 'correct', 'wrong');
          if (i === q.correctIndex) o.classList.add('correct');
          else if (i === oIdx) o.classList.add('wrong');
        });
        const isRight = oIdx === q.correctIndex;
        recordMcqAttempt({
          mcqId: q.id,
          title: `${mod.title} MCQ`,
          track: 'python',
          moduleId: mod.id,
          correct: isRight
        });
        const fb = card.querySelector('.mcq-feedback');
        fb.classList.remove('hidden');
        fb.innerHTML = `
          <div class="callout ${isRight ? 'callout-success' : 'callout-danger'}">
            <div class="callout-title">${isRight ? 'Correct!' : 'Not quite — let’s understand why:'}</div>
            <div>${escapeHtml(q.explanation)}</div>
          </div>
        `;
      };
    });
  } else if (selectedTab === 'assessment') {
    const prevAssessment = state.assessmentScores[mod.id];
    const exPassed = assessmentEx ? Boolean(state.exerciseProgress[assessmentEx.id]?.passed) : true;
    const allExPassed = mod.exercises.every((ex) => state.exerciseProgress[ex.id]?.passed);

    tabBody.innerHTML = `
      <div class="card">
        <h3 class="section-title">${escapeHtml(mod.assessment.title)}</h3>
        <p class="text-sm text-secondary">
          To earn <strong>Mastered</strong> status for ${escapeHtml(mod.title)}, you must pass ALL ${mod.exercises.length} module coding exercises AND score at least <strong>70%</strong> on this module assessment.
        </p>

        <div class="callout ${allExPassed ? 'callout-success' : 'callout-warning'} mb-2">
          <div class="callout-title">Coding Requirement Check: ${comp.passed}/${comp.total} Exercises Passed</div>
          <div>
            ${
              allExPassed
                ? 'All coding exercises for this module are solved!'
                : `Complete the remaining coding exercises (including <strong>${escapeHtml(assessmentEx?.title || '')}</strong>) before Mastery unlocks.`
            }
            ${
              !exPassed && assessmentEx
                ? `<div class="mt-2"><button class="btn btn-sm btn-primary" id="assess-open-coding">Solve "${escapeHtml(assessmentEx.title)}" →</button></div>`
                : ''
            }
          </div>
        </div>

        ${
          prevAssessment
            ? `<div class="callout callout-accent mb-2">
                <strong>Previous Assessment Score:</strong> ${prevAssessment.score}/${prevAssessment.total} (${prevAssessment.pct}%) — ${prevAssessment.passed ? 'Passed' : 'Try again to reach 70%'}
              </div>`
            : ''
        }

        <form id="module-assessment-form">
          ${mod.mcqs
            .map(
              (q, qIdx) => `
            <div class="mcq-card">
              <div><strong>${qIdx + 1}.</strong> <span style="white-space: pre-line;">${escapeHtml(q.question)}</span></div>
              <div class="mcq-options">
                ${q.options
                  .map(
                    (opt, oIdx) => `
                  <label class="mcq-option">
                    <input type="radio" name="assess-q-${qIdx}" value="${oIdx}" required />
                    <span>${escapeHtml(opt)}</span>
                  </label>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
            )
            .join('')}
          <button type="submit" class="btn btn-primary">Submit Module Assessment</button>
        </form>
        <div id="module-assessment-result" class="mt-3"></div>
      </div>
    `;

    const openCodingBtn = tabBody.querySelector('#assess-open-coding');
    if (openCodingBtn && assessmentEx) {
      openCodingBtn.onclick = () => openExercise(assessmentEx.id);
    }

    tabBody.querySelector('#module-assessment-form').onsubmit = (e) => {
      e.preventDefault();
      let correct = 0;
      const details = mod.mcqs.map((q, qIdx) => {
        const chosen = tabBody.querySelector(`input[name="assess-q-${qIdx}"]:checked`);
        const val = chosen ? Number(chosen.value) : -1;
        const ok = val === q.correctIndex;
        if (ok) correct += 1;
        return { q, ok };
      });
      const res = recordModuleAssessment({
        moduleId: mod.id,
        score: correct,
        total: mod.mcqs.length,
        requiredExercisesPassed: allExPassed
      });

      const resBox = tabBody.querySelector('#module-assessment-result');
      resBox.innerHTML = `
        <div class="callout ${res.passed ? 'callout-success' : 'callout-warning'}">
          <div class="callout-title">Assessment Result: ${res.score}/${res.total} (${res.pct}%)</div>
          <div>
            ${
              res.passed && allExPassed
                ? 'Congratulations! Both the assessment and all module coding exercises are complete — this module is now marked <strong>Mastered</strong>.'
                : res.passed
                ? 'You passed the quiz (>= 70%)! Solve all coding exercises in this module to unlock full Mastery.'
                : 'You scored below 70%. Review the explanations below and re-attempt.'
            }
          </div>
        </div>
        <div class="list-stack mt-2">
          ${details
            .map(
              (d, i) => `
            <div class="callout ${d.ok ? 'callout-success' : 'callout-danger'}">
              <strong>Q${i + 1} (${d.ok ? 'Correct' : 'Incorrect'}):</strong> ${escapeHtml(d.q.explanation)}
            </div>
          `
            )
            .join('')}
        </div>
      `;
    };
  }
}
