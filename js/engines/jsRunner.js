let worker = null;
let requestCounter = 0;
const pending = new Map();

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('./jsWorker.js', import.meta.url));
  worker.onmessage = (event) => {
    const data = event.data;
    const job = pending.get(data.id);
    if (!job) return;
    clearTimeout(job.timer);
    pending.delete(data.id);
    if (data.ok) {
      job.resolve(data);
    } else {
      job.reject(new Error(data.error || 'JavaScript execution failed'));
    }
  };
  worker.onerror = (err) => {
    for (const [, job] of pending) {
      clearTimeout(job.timer);
      job.reject(new Error(err.message || 'JavaScript sandbox error'));
    }
    pending.clear();
    resetJsWorker();
  };
  return worker;
}

export function resetJsWorker() {
  if (worker) {
    worker.terminate();
    worker = null;
  }
}

function callWorker(payload, timeoutMs = 3000) {
  const w = getWorker();
  const id = ++requestCounter;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      resetJsWorker();
      reject(new Error('Execution timed out (3s limit). Check for infinite loops.'));
    }, timeoutMs);
    pending.set(id, { resolve, reject, timer });
    w.postMessage({ id, ...payload });
  });
}

export async function runJavaScriptCode(code) {
  const res = await callWorker({ action: 'run', code }, 3000);
  return res.result;
}

export async function testJavaScriptCode(code, testCases, fnName = '') {
  const res = await callWorker({ action: 'test', code, testCases, fnName }, 4000);
  return res.results;
}
