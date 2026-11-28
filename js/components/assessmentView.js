import { escapeHtml, formatTime, formatShortDate } from '../utils.js';
import { getState, recordAptitudeTest } from '../store.js';
import { APTITUDE_CATEGORIES, APTITUDE_QUESTIONS, APTITUDE_TESTS } from '../data/aptitudeTests.js';

export function renderAssessmentView(container) {
  let activeTimer = null;

  function stopTimer() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  // Ensure timer cleans up on route change
  const obs = new MutationObserver(() => {
    if (!document.body.contains(container)) {
      stopTimer();
      obs.disconnect();
    }
  });
  obs.observe(document.body, { childList: true, subtree: true });

  function renderLobby() {
    stopTimer();
    const state = getState();
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Aptitude &amp; Technical Written Tests</h1>
          <p class="page-subtitle">Timed entry-level placement assessments with automatic scoring and category diagnostics</p>
        </div>
      </div>

      <div class="card mb-2" style="margin-bottom: 16px;">
        <div class="text-xs text-muted" style="font-weight: 600; margin-bottom: 8px;">COVERED ASSESSMENT DOMAINS</div>
        <div class="flex-row" style="gap: 6px;">
          ${APTITUDE_CATEGORIES.map((c) => `<span class="badge badge-neutral">${escapeHtml(c)}</span>`).join('')}
        </div>
      </div>

      <div class="grid-3" style="margin-bottom: 18px;">
        ${APTITUDE_TESTS.map(
          (t) => `
          <div class="card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
            <div>
              <div class="flex-between">
                <span class="badge badge-accent">${Math.round(t.durationSec / 60)} min</span>
                <span class="text-xs text-muted">${t.questionIds.length} questions</span>
              </div>
              <h3 style="margin: 10px 0 6px; font-size: 16px;">${escapeHtml(t.title)}</h3>
              <p class="text-sm text-secondary" style="margin: 0;">${escapeHtml(t.description)}</p>
            </div>
            <button class="btn btn-primary start-test-btn" data-testid="${t.id}">Start Timed Test →</button>
          </div>
        `
        ).join('')}
      </div>

      <div class="card">
        <h3 class="section-title">Past Assessment Scores</h3>
        ${
          state.aptitudeHistory.length === 0
            ? `<p class="text-sm text-muted">No timed tests completed yet. Start a test above to measure your placement readiness.</p>`
            : `<div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr><th>Test</th><th>Score</th><th>Percentage</th><th>Weak Areas</th><th>Date</th></tr>
                  </thead>
                  <tbody>
                    ${state.aptitudeHistory
                      .map(
                        (h) => `
                      <tr>
                        <td>${escapeHtml(h.title)}</td>
                        <td>${h.score} / ${h.total}</td>
                        <td><span class="badge ${h.pct >= 70 ? 'badge-success' : 'badge-warning'}">${h.pct}%</span></td>
                        <td>${h.weakCategories?.length ? escapeHtml(h.weakCategories.join(', ')) : 'None'}</td>
                        <td>${formatShortDate(h.date)}</td>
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

    container.querySelectorAll('.start-test-btn').forEach((btn) => {
      btn.onclick = () => {
        const test = APTITUDE_TESTS.find((t) => t.id === btn.dataset.testid);
        if (test) startTest(test);
      };
    });
  }

  function startTest(test) {
    stopTimer();
    const questions = test.questionIds.map((id) => APTITUDE_QUESTIONS.find((q) => q.id === id)).filter(Boolean);
    const answers = new Array(questions.length).fill(null);
    let currentIdx = 0;
    let remainingSec = test.durationSec;

    function finishTest() {
      stopTimer();
      let score = 0;
      const catStats = {};

      questions.forEach((q, i) => {
        if (!catStats[q.category]) catStats[q.category] = { total: 0, correct: 0 };
        catStats[q.category].total += 1;
        if (answers[i] === q.correctIndex) {
          score += 1;
          catStats[q.category].correct += 1;
        }
      });

      const pct = Math.round((score / questions.length) * 100);
      const weakCategories = Object.entries(catStats)
        .filter(([, s]) => s.correct / s.total < 0.7)
        .map(([cat]) => cat);

      recordAptitudeTest({
        id: test.id,
        title: test.title,
        score,
        total: questions.length,
        pct,
        durationSec: test.durationSec - remainingSec,
        weakCategories
      });

      container.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">Assessment Complete</h1>
            <p class="page-subtitle">${escapeHtml(test.title)}</p>
          </div>
          <button class="btn btn-primary" id="apt-back-lobby">← Back to Assessments</button>
        </div>

        <div class="grid-3 mb-2" style="margin-bottom: 16px;">
          <div class="card stat-card">
            <span class="stat-label">Final Score</span>
            <span class="stat-value">${score} / ${questions.length}</span>
            <span class="stat-meta">${pct >= 70 ? 'Ready for placement screening' : 'Keep revising weak areas'}</span>
          </div>
          <div class="card stat-card">
            <span class="stat-label">Accuracy</span>
            <span class="stat-value">${pct}%</span>
            <div class="progress-track"><div class="progress-fill ${pct >= 70 ? 'success' : ''}" style="width: ${pct}%"></div></div>
          </div>
          <div class="card stat-card">
            <span class="stat-label">Areas to Revise</span>
            <span class="stat-value" style="font-size: 16px;">${weakCategories.length ? escapeHtml(weakCategories.join(', ')) : 'All categories ≥ 70%'}</span>
          </div>
        </div>

        <div class="card">
          <h3 class="section-title">Detailed Answer Review</h3>
          <div class="list-stack">
            ${questions
              .map((q, i) => {
                const userAns = answers[i];
                const ok = userAns === q.correctIndex;
                return `
                <div class="callout ${ok ? 'callout-success' : 'callout-danger'}">
                  <div class="flex-between">
                    <strong>Q${i + 1} • ${escapeHtml(q.category)}</strong>
                    <span class="badge ${ok ? 'badge-success' : 'badge-danger'}">${ok ? 'Correct' : userAns === null ? 'Unanswered' : 'Incorrect'}</span>
                  </div>
                  <p style="white-space: pre-line; margin: 6px 0;">${escapeHtml(q.question)}</p>
                  <div class="text-xs">
                    <strong>Your Answer:</strong> ${userAns !== null ? escapeHtml(q.options[userAns]) : 'None'} •
                    <strong>Correct Answer:</strong> ${escapeHtml(q.options[q.correctIndex])}
                  </div>
                  <div class="text-sm mt-1">${escapeHtml(q.explanation)}</div>
                </div>
              `;
              })
              .join('')}
          </div>
        </div>
      `;
      container.querySelector('#apt-back-lobby').onclick = renderLobby;
    }

    function renderQuestion() {
      const q = questions[currentIdx];
      container.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">${escapeHtml(test.title)}</h1>
            <p class="page-subtitle">Question ${currentIdx + 1} of ${questions.length} • ${escapeHtml(q.category)}</p>
          </div>
          <div class="flex-row">
            <span class="badge badge-accent font-mono" id="apt-timer-badge" style="font-size: 14px; padding: 5px 12px;">${formatTime(remainingSec)}</span>
            <button class="btn btn-danger btn-sm" id="apt-quit-btn">Quit</button>
          </div>
        </div>

        <div class="card mb-2" style="margin-bottom: 14px;">
          <div class="flex-row" style="gap: 6px;">
            ${questions
              .map(
                (_, i) => `
              <button class="btn btn-sm q-nav-btn ${i === currentIdx ? 'btn-primary' : answers[i] !== null ? 'btn-success' : ''}" data-idx="${i}" style="min-width: 34px; padding: 4px 8px;">${i + 1}</button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <div class="badge badge-neutral mb-2">${escapeHtml(q.category)}</div>
          <p style="font-size: 16px; font-weight: 500; white-space: pre-line; margin: 4px 0 14px;">${escapeHtml(q.question)}</p>
          <div class="mcq-options">
            ${q.options
              .map(
                (opt, oIdx) => `
              <button class="mcq-option ${answers[currentIdx] === oIdx ? 'selected' : ''}" data-oidx="${oIdx}">
                <span class="font-mono text-xs">${String.fromCharCode(65 + oIdx)}.</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="flex-between mt-3">
            <button class="btn" id="apt-prev-btn" ${currentIdx === 0 ? 'disabled' : ''}>← Previous</button>
            <div class="flex-row">
              ${
                currentIdx < questions.length - 1
                  ? `<button class="btn btn-primary" id="apt-next-btn">Next →</button>`
                  : `<button class="btn btn-success" id="apt-submit-btn">Submit Assessment</button>`
              }
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('.q-nav-btn').forEach((b) => {
        b.onclick = () => {
          currentIdx = Number(b.dataset.idx);
          renderQuestion();
        };
      });
      container.querySelectorAll('.mcq-option').forEach((b) => {
        b.onclick = () => {
          answers[currentIdx] = Number(b.dataset.oidx);
          renderQuestion();
        };
      });
      container.querySelector('#apt-prev-btn').onclick = () => {
        if (currentIdx > 0) {
          currentIdx -= 1;
          renderQuestion();
        }
      };
      const nextBtn = container.querySelector('#apt-next-btn');
      if (nextBtn) {
        nextBtn.onclick = () => {
          currentIdx += 1;
          renderQuestion();
        };
      }
      const subBtn = container.querySelector('#apt-submit-btn');
      if (subBtn) subBtn.onclick = finishTest;
      container.querySelector('#apt-quit-btn').onclick = renderLobby;
    }

    renderQuestion();
    activeTimer = setInterval(() => {
      remainingSec -= 1;
      const badge = container.querySelector('#apt-timer-badge');
      if (badge) badge.textContent = formatTime(Math.max(0, remainingSec));
      if (remainingSec <= 0) {
        finishTest();
      }
    }, 1000);
  }

  renderLobby();
}
