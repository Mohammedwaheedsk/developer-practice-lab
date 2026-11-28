/* Dedicated Web Worker for isolated Pyodide (Python WASM) execution.
 * Runs outside the main thread with no access to DOM, window, or localStorage.
 */

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js';
let pyodide = null;
let initPromise = null;

async function ensurePyodide() {
  if (pyodide) return pyodide;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    self.postMessage({ type: 'status', status: 'loading', message: 'Loading Python (Pyodide WebAssembly)...' });
    importScripts(PYODIDE_CDN);
    pyodide = await self.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.4/full/'
    });
    self.postMessage({ type: 'status', status: 'ready', message: 'Python 3 (Pyodide) ready' });
    return pyodide;
  })();

  try {
    return await initPromise;
  } catch (err) {
    initPromise = null;
    throw err;
  }
}

self.onmessage = async (event) => {
  const { id, action, code, stdinLines, testCases, fnName } = event.data;

  if (action === 'warmup') {
    try {
      await ensurePyodide();
      self.postMessage({ id, ok: true });
    } catch (err) {
      self.postMessage({ id, ok: false, error: err?.message || String(err) });
    }
    return;
  }

  try {
    const py = await ensurePyodide();

    if (action === 'run') {
      py.globals.set('__user_code__', code);
      py.globals.set('__stdin_lines__', py.toPy(stdinLines || []));

      const resultJson = await py.runPythonAsync(`
import sys, io, json, builtins

_out = io.StringIO()
_err = io.StringIO()
_old_out, _old_err = sys.stdout, sys.stderr
_old_input = builtins.input
_inputs = list(__stdin_lines__)
_input_idx = [0]

def _mock_input(prompt=""):
    if prompt:
        _out.write(str(prompt))
    if _input_idx[0] < len(_inputs):
        val = str(_inputs[_input_idx[0]])
        _input_idx[0] += 1
        return val
    raise EOFError("No more input values provided. Check your input() calls.")

sys.stdout = _out
sys.stderr = _err
builtins.input = _mock_input

_ns = {"__name__": "__main__"}
_error = None
try:
    exec(compile(__user_code__, "<practice_lab>", "exec"), _ns)
except Exception as e:
    import traceback
    _error = traceback.format_exc(limit=4)
finally:
    sys.stdout = _old_out
    sys.stderr = _old_err
    builtins.input = _old_input

json.dumps({
    "stdout": _out.getvalue(),
    "stderr": _err.getvalue(),
    "error": _error
})
`);
      const parsed = JSON.parse(resultJson);
      self.postMessage({ id, ok: true, result: parsed });
      return;
    }

    if (action === 'test') {
      py.globals.set('__user_code__', code);
      py.globals.set('__fn_name__', fnName || '');
      py.globals.set('__test_cases_json__', JSON.stringify(testCases || []));

      const resultJson = await py.runPythonAsync(`
import sys, io, json, builtins, traceback

_cases = json.loads(__test_cases_json__)
_results = []

def _normalize(val):
    if isinstance(val, tuple):
        return [_normalize(x) for x in val]
    if isinstance(val, list):
        return [_normalize(x) for x in val]
    if isinstance(val, dict):
        return {str(k): _normalize(v) for k, v in val.items()}
    return val

for idx, tc in enumerate(_cases):
    _out = io.StringIO()
    _old_out = sys.stdout
    _old_input = builtins.input
    _inputs = list(tc.get("stdin", []))
    _input_idx = [0]

    def _mock_input(prompt=""):
        if _input_idx[0] < len(_inputs):
            val = str(_inputs[_input_idx[0]])
            _input_idx[0] += 1
            return val
        raise EOFError("input() asked for more values than provided in test case.")

    sys.stdout = _out
    builtins.input = _mock_input
    _ns = {"__name__": "__main__"}
    _passed = False
    _actual = None
    _err_msg = None

    try:
        exec(compile(__user_code__, "<practice_lab>", "exec"), _ns)
        if tc.get("mode") == "stdio":
            _actual = _out.getvalue().strip().replace("\\r\\n", "\\n")
            _expected = str(tc.get("expected", "")).strip().replace("\\r\\n", "\\n")
            _passed = (_actual == _expected)
        else:
            target_name = tc.get("fnName") or __fn_name__
            if target_name not in _ns or not callable(_ns[target_name]):
                raise NameError(f"Function '{target_name}' was not defined in your code.")
            args = tc.get("args", [])
            ret = _ns[target_name](*args)
            _actual = _normalize(ret)
            _expected = _normalize(tc.get("expected"))
            if isinstance(_expected, float) and isinstance(_actual, (int, float)):
                _passed = abs(float(_actual) - float(_expected)) < 1e-6
            else:
                _passed = (_actual == _expected)
    except Exception:
        _err_msg = traceback.format_exc(limit=3)
    finally:
        sys.stdout = _old_out
        builtins.input = _old_input

    _results.append({
        "label": tc.get("label", f"Test {idx + 1}"),
        "hidden": bool(tc.get("hidden", False)),
        "inputDisplay": tc.get("inputDisplay", ""),
        "expected": tc.get("expected"),
        "actual": _actual,
        "stdout": _out.getvalue(),
        "passed": _passed,
        "error": _err_msg
    })

json.dumps(_results)
`);
      const results = JSON.parse(resultJson);
      self.postMessage({ id, ok: true, results });
    }
  } catch (err) {
    self.postMessage({ id, ok: false, error: err?.message || String(err) });
  }
};
