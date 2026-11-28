/* Dedicated Web Worker for safely isolated JavaScript execution.
 * Network APIs and worker loading are shadowed so learner code cannot access external resources,
 * parent DOM, or localStorage.
 */

try {
  Object.defineProperty(self, 'fetch', { value: undefined, writable: false });
  Object.defineProperty(self, 'XMLHttpRequest', { value: undefined, writable: false });
  Object.defineProperty(self, 'WebSocket', { value: undefined, writable: false });
  Object.defineProperty(self, 'importScripts', { value: undefined, writable: false });
  if ('indexedDB' in self) {
    Object.defineProperty(self, 'indexedDB', { value: undefined, writable: false });
  }
} catch {
  // Ignore non-configurable environment properties
}

function formatLogArg(val) {
  if (typeof val === 'string') return val;
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a === 'number' && typeof b === 'number') {
    return Math.abs(a - b) < 1e-6;
  }
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));
}

self.onmessage = async (event) => {
  const { id, action, code, testCases, fnName } = event.data;

  if (action === 'run') {
    const logs = [];
    const customConsole = {
      log: (...args) => logs.push(args.map(formatLogArg).join(' ')),
      warn: (...args) => logs.push('[warn] ' + args.map(formatLogArg).join(' ')),
      error: (...args) => logs.push('[error] ' + args.map(formatLogArg).join(' '))
    };

    try {
      const fn = new Function('console', `"use strict";\nreturn (async () => {\n${code}\n})();`);
      await fn(customConsole);
      self.postMessage({ id, ok: true, result: { stdout: logs.join('\n'), error: null } });
    } catch (err) {
      self.postMessage({
        id,
        ok: true,
        result: { stdout: logs.join('\n'), error: err?.stack || err?.message || String(err) }
      });
    }
    return;
  }

  if (action === 'test') {
    const results = [];
    for (let idx = 0; idx < (testCases || []).length; idx++) {
      const tc = testCases[idx];
      const logs = [];
      const customConsole = {
        log: (...args) => logs.push(args.map(formatLogArg).join(' ')),
        warn: (...args) => logs.push(args.map(formatLogArg).join(' ')),
        error: (...args) => logs.push(args.map(formatLogArg).join(' '))
      };
      let passed = false;
      let actual = null;
      let error = null;

      try {
        if (tc.mode === 'stdio') {
          const fn = new Function('console', `"use strict";\nreturn (async () => {\n${code}\n})();`);
          await fn(customConsole);
          actual = logs.join('\n').trim();
          const expected = String(tc.expected ?? '').trim();
          passed = actual === expected;
        } else {
          const targetName = tc.fnName || fnName;
          const wrapper = new Function(
            'console',
            '__args__',
            `"use strict";\nreturn (async () => {\n${code}\nif (typeof ${targetName} !== 'function') { throw new ReferenceError("Function '${targetName}' is not defined."); }\nreturn await ${targetName}(...__args__);\n})();`
          );
          actual = await wrapper(customConsole, tc.args || []);
          passed = deepEqual(actual, tc.expected);
        }
      } catch (err) {
        error = err?.message || String(err);
      }

      results.push({
        label: tc.label || `Test ${idx + 1}`,
        hidden: Boolean(tc.hidden),
        inputDisplay: tc.inputDisplay || '',
        expected: tc.expected,
        actual,
        stdout: logs.join('\n'),
        passed,
        error
      });
    }
    self.postMessage({ id, ok: true, results });
  }
};
