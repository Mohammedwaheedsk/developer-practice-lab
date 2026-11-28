let worker = null;
let requestCounter = 0;
let runtimeStatus = 'idle';
let runtimeMessage = 'SQLite (sql.js WASM) loads on first run';
const pending = new Map();
const statusListeners = new Set();

function notifyStatus(status, message) {
  runtimeStatus = status;
  runtimeMessage = message;
  statusListeners.forEach((cb) => cb({ status, message }));
}

export function getSqlStatus() {
  return { status: runtimeStatus, message: runtimeMessage };
}

export function onSqlStatus(cb) {
  statusListeners.add(cb);
  cb({ status: runtimeStatus, message: runtimeMessage });
  return () => statusListeners.delete(cb);
}

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('./sqlWorker.js', import.meta.url));
  worker.onmessage = (event) => {
    const data = event.data;
    if (data.type === 'status') {
      notifyStatus(data.status, data.message);
      return;
    }
    const job = pending.get(data.id);
    if (!job) return;
    clearTimeout(job.timer);
    pending.delete(data.id);
    if (data.ok) {
      job.resolve(data);
    } else {
      if (runtimeStatus === 'loading') {
        notifyStatus('error', `Failed to load sql.js: ${data.error}`);
      }
      job.reject(new Error(data.error || 'SQL execution failed'));
    }
  };
  worker.onerror = (err) => {
    notifyStatus('error', 'SQL Worker encountered an error.');
    for (const [, job] of pending) {
      clearTimeout(job.timer);
      job.reject(new Error(err.message || 'SQL Worker error'));
    }
    pending.clear();
    resetSqlWorker();
  };
  return worker;
}

export function resetSqlWorker() {
  if (worker) {
    worker.terminate();
    worker = null;
  }
  runtimeStatus = 'idle';
  notifyStatus('idle', 'SQLite worker reset.');
}

function callWorker(payload, timeoutMs = 4000) {
  const w = getWorker();
  const id = ++requestCounter;
  const effectiveTimeout = runtimeStatus === 'ready' ? timeoutMs : 25000;

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      resetSqlWorker();
      reject(new Error('SQL query timed out.'));
    }, effectiveTimeout);

    pending.set(id, { resolve, reject, timer });
    w.postMessage({ id, ...payload });
  });
}

export async function getDatabaseSchema() {
  const res = await callWorker({ action: 'schema' }, 5000);
  return res.schema;
}

export async function runSqlQuery(query, { setupSql = '', verifySql = '' } = {}) {
  return callWorker({ action: 'run', query, setupSql, verifySql }, 4000);
}

export async function gradeSqlQuery({ query, referenceSql, setupSql = '', verifySql = '', orderMatters = false }) {
  return callWorker({ action: 'grade', query, referenceSql, setupSql, verifySql, orderMatters }, 4000);
}
