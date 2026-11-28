import { escapeHtml } from '../utils.js';
import { getState, saveProjectProfile, saveInterviewNote } from '../store.js';
import {
  TECHNICAL_INTERVIEW_QA,
  generateProjectDefenceQuestions,
  HR_INTERVIEW_TOPICS
} from '../data/interviewData.js';

export function renderInterviewView(container, { selectedTab = 'technical', categoryFilter = 'All' } = {}) {
  const state = getState();

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Interview Preparation</h1>
        <p class="page-subtitle">Technical rounds, personalised project defence, and HR interview coaching</p>
      </div>
    </div>

    <div class="tab-bar">
      <button class="tab-btn ${selectedTab === 'technical' ? 'active' : ''}" data-inttab="technical">Technical Interview</button>
      <button class="tab-btn ${selectedTab === 'project' ? 'active' : ''}" data-inttab="project">Project Defence Generator</button>
      <button class="tab-btn ${selectedTab === 'hr' ? 'active' : ''}" data-inttab="hr">HR Interview</button>
    </div>

    <div id="interview-tab-body"></div>
  `;

  container.querySelectorAll('[data-inttab]').forEach((btn) => {
    btn.onclick = () => renderInterviewView(container, { selectedTab: btn.dataset.inttab, categoryFilter });
  });

  const body = container.querySelector('#interview-tab-body');

  if (selectedTab === 'technical') {
    const categories = ['All', 'Python', 'SQL', 'JavaScript', 'React', 'Backend', 'OOP', 'API', 'Database'];
    const items =
      categoryFilter === 'All'
        ? TECHNICAL_INTERVIEW_QA
        : TECHNICAL_INTERVIEW_QA.filter((q) => q.category === categoryFilter);

    body.innerHTML = `
      <div class="flex-row mb-2" style="gap: 6px; margin-bottom: 14px;">
        ${categories
          .map(
            (cat) => `
          <button class="btn btn-sm ${cat === categoryFilter ? 'btn-primary' : ''} cat-filter-btn" data-cat="${cat}">${cat}</button>
        `
          )
          .join('')}
      </div>

      <div class="list-stack">
        ${items
          .map((q) => {
            const note = state.interviewNotes[q.id] || {};
            return `
            <div class="card">
              <div class="flex-between">
                <span class="badge badge-accent">${escapeHtml(q.category)}</span>
                <div class="flex-row">
                  <button class="btn btn-sm conf-btn ${note.confidence === 'confident' ? 'btn-success' : ''}" data-id="${q.id}" data-conf="confident">Confident</button>
                  <button class="btn btn-sm conf-btn ${note.confidence === 'needs_work' ? 'btn-danger' : ''}" data-id="${q.id}" data-conf="needs_work">Needs Practice</button>
                  <button class="btn btn-sm toggle-ans-btn">Show Model Answer</button>
                </div>
              </div>
              <h3 style="margin: 10px 0 6px; font-size: 16px;">${escapeHtml(q.question)}</h3>
              <div class="ans-box hidden mt-2">
                <div class="callout callout-accent">
                  <div class="callout-title">Strong Entry-Level Answer</div>
                  <div>${escapeHtml(q.answer)}</div>
                  <div class="text-xs text-secondary mt-2"><strong>Likely Follow-up:</strong> ${escapeHtml(q.followUp)}</div>
                </div>
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    `;

    body.querySelectorAll('.cat-filter-btn').forEach((b) => {
      b.onclick = () => renderInterviewView(container, { selectedTab: 'technical', categoryFilter: b.dataset.cat });
    });

    body.querySelectorAll('.toggle-ans-btn').forEach((b) => {
      b.onclick = () => {
        const box = b.closest('.card').querySelector('.ans-box');
        const hidden = box.classList.toggle('hidden');
        b.textContent = hidden ? 'Show Model Answer' : 'Hide Model Answer';
      };
    });

    body.querySelectorAll('.conf-btn').forEach((b) => {
      b.onclick = () => {
        saveInterviewNote(b.dataset.id, { confidence: b.dataset.conf });
        renderInterviewView(container, { selectedTab: 'technical', categoryFilter });
      };
    });
    return;
  }

  if (selectedTab === 'project') {
    const p = state.projectProfile;
    const questions = generateProjectDefenceQuestions(p);

    body.innerHTML = `
      <div class="grid-2" style="align-items: start;">
        <div class="card">
          <h3 class="section-title">Your Project Details</h3>
          <p class="text-xs text-muted" style="margin: 0 0 12px;">Enter details about your academic or personal project. Questions on the right update automatically.</p>
          <form id="project-profile-form">
            <div class="form-field">
              <label class="form-label" for="pp-title">Project Name</label>
              <input id="pp-title" class="input" value="${escapeHtml(p.title)}" placeholder="e.g., Campus Placement Tracker" />
            </div>
            <div class="form-field">
              <label class="form-label" for="pp-purpose">Purpose / Problem Solved</label>
              <input id="pp-purpose" class="input" value="${escapeHtml(p.purpose)}" placeholder="e.g., helps BCA students track applications and mock scores" />
            </div>
            <div class="form-field">
              <label class="form-label" for="pp-stack">Technology Stack</label>
              <input id="pp-stack" class="input" value="${escapeHtml(p.stack)}" placeholder="e.g., React, Node.js/Express, PostgreSQL" />
            </div>
            <div class="form-field">
              <label class="form-label" for="pp-db">Database &amp; Schema</label>
              <input id="pp-db" class="input" value="${escapeHtml(p.database)}" placeholder="e.g., SQLite with users, jobs, applications tables" />
            </div>
            <div class="form-field">
              <label class="form-label" for="pp-auth">Authentication Method</label>
              <input id="pp-auth" class="input" value="${escapeHtml(p.auth)}" placeholder="e.g., JWT + bcrypt password hashing" />
            </div>
            <div class="form-field">
              <label class="form-label" for="pp-apis">API Integrations</label>
              <input id="pp-apis" class="input" value="${escapeHtml(p.apis)}" placeholder="e.g., REST CRUD endpoints + email notification API" />
            </div>
            <div class="form-field">
              <label class="form-label" for="pp-hosting">Hosting &amp; Deployment</label>
              <input id="pp-hosting" class="input" value="${escapeHtml(p.hosting)}" placeholder="e.g., Vercel frontend + Render backend" />
            </div>
            <div class="form-field">
              <label class="form-label" for="pp-challenge">Key Technical Challenge</label>
              <input id="pp-challenge" class="input" value="${escapeHtml(p.challenge)}" placeholder="e.g., handling CORS and token expiry refresh" />
            </div>
            <div class="form-field">
              <label class="form-label" for="pp-imp">Planned Future Improvements</label>
              <input id="pp-imp" class="input" value="${escapeHtml(p.improvements)}" placeholder="e.g., automated integration tests & role dashboard" />
            </div>
            <button type="submit" class="btn btn-primary">Save &amp; Generate Defence Questions</button>
          </form>
        </div>

        <div class="list-stack">
          <div class="card card-compact callout-accent">
            <strong>Generated Project Defence Mock Questions (10 Areas)</strong>
            <div class="text-xs text-secondary mt-1">Practise answering each question out loud using the structure below.</div>
          </div>
          ${questions
            .map(
              (item) => `
            <div class="card card-compact">
              <span class="badge badge-neutral">${escapeHtml(item.area)}</span>
              <div style="font-weight: 600; font-size: 14px; margin: 6px 0;">${escapeHtml(item.question)}</div>
              <div class="text-xs text-secondary"><strong>How to answer:</strong> ${escapeHtml(item.framework)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    body.querySelector('#project-profile-form').onsubmit = (e) => {
      e.preventDefault();
      saveProjectProfile({
        title: body.querySelector('#pp-title').value,
        purpose: body.querySelector('#pp-purpose').value,
        stack: body.querySelector('#pp-stack').value,
        database: body.querySelector('#pp-db').value,
        auth: body.querySelector('#pp-auth').value,
        apis: body.querySelector('#pp-apis').value,
        hosting: body.querySelector('#pp-hosting').value,
        challenge: body.querySelector('#pp-challenge').value,
        improvements: body.querySelector('#pp-imp').value
      });
      renderInterviewView(container, { selectedTab: 'project' });
    };
    return;
  }

  // HR Interview tab
  body.innerHTML = `
    <div class="list-stack">
      ${HR_INTERVIEW_TOPICS.map((item) => {
        const savedNote = state.interviewNotes[item.id]?.notes || '';
        return `
          <div class="card">
            <h3 class="section-title" style="margin-bottom: 6px;">${escapeHtml(item.question)}</h3>
            <div class="callout callout-accent mb-2">
              <div><strong>Answer Structure:</strong> ${escapeHtml(item.structure)}</div>
            </div>
            <p class="text-sm text-secondary" style="margin: 8px 0;"><strong>Sample BCA Fresher Response:</strong> ${escapeHtml(item.sample)}</p>
            <div class="text-xs text-muted mb-2">
              <strong>Evaluation Criteria:</strong> ${item.criteria.map((c) => escapeHtml(c)).join(' • ')}
            </div>
            <div class="form-field" style="margin-bottom: 0;">
              <label class="form-label" for="hr-note-${item.id}">Your Personal Answer Draft (auto-saved)</label>
              <textarea id="hr-note-${item.id}" class="textarea hr-note-input" data-id="${item.id}" rows="2" placeholder="Write your own bullet points here...">${escapeHtml(savedNote)}</textarea>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  body.querySelectorAll('.hr-note-input').forEach((ta) => {
    ta.addEventListener('input', () => {
      saveInterviewNote(ta.dataset.id, { notes: ta.value });
    });
  });
}
