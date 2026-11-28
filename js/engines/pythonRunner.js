let worker = null;
let requestCounter = 0;
let runtimeStatus = 'idle'; // 'idle' | 'loading' | 'ready' | 'error'
let runtimeMessage = 'Python (Pyodide WASM) loads on first run';
const pending = new Map();
const statusListeners = new Set();

function notifyStatus(status, message) {
  runtimeStatus = status;
  runtimeMessage = message;
  statusListeners.forEach((cb) => cb({ status, message }));
}

export function getPythonStatus() {
  return { status: runtimeStatus, message: runtimeMessage };
}

export function onPythonStatus(cb) {
  statusListeners.add(cb);
  cb({ status: runtimeStatus, message: runtimeMessage });
  return () => statusListeners.delete(cb);
}

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('./pyodideWorker.js', import.meta.url));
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
        notifyStatus('error', `Failed to load Pyodide: ${data.error}`);
      }
      job.reject(new Error(data.error || 'Python execution failed'));
    }
  };
  worker.onerror = (err) => {
    notifyStatus('error', 'Python Worker encountered an error.');
    for (const [, job] of pending) {
      clearTimeout(job.timer);
      job.reject(new Error(err.message || 'Python Worker error'));
    }
    pending.clear();
    resetPythonWorker();
  };
  return worker;
}

export function resetPythonWorker() {
  if (worker) {
    worker.terminate();
    worker = null;
  }
  runtimeStatus = 'idle';
  notifyStatus('idle', 'Python worker reset. Ready to reload.');
}

function callWorker(payload, timeoutMs = 5000) {
  const w = getWorker();
  const id = ++requestCounter;
  // Allow extra time on first cold boot while Pyodide WASM downloads from CDN
  const effectiveTimeout = runtimeStatus === 'ready' ? timeoutMs : 45000;

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      resetPythonWorker();
      reject(new Error(`Execution timed out (${Math.round(effectiveTimeout / 1000)}s limit). Check for infinite loops or network issues.`));
    }, effectiveTimeout);

    pending.set(id, { resolve, reject, timer });
    w.postMessage({ id, ...payload });
  });
}

export async function warmupPython() {
  if (runtimeStatus === 'ready') return;
  return callWorker({ action: 'warmup' }, 45000);
}

export async function runPythonCode(code, stdinLines = []) {
  const res = await callWorker({ action: 'run', code, stdinLines }, 5000);
  return res.result;
}

export async function testPythonCode(code, testCases, fnName = '') {
  const res = await callWorker({ action: 'test', code, testCases, fnName }, 7000);
  return res.results;
}
