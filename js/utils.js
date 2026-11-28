export function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const PYTHON_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally',
  'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal',
  'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield',
  'print', 'input', 'len', 'range', 'int', 'float', 'str', 'bool', 'list',
  'dict', 'set', 'tuple', 'sum', 'min', 'max', 'sorted', 'enumerate', 'zip', 'abs'
]);

const JS_KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
  'do', 'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally',
  'throw', 'new', 'class', 'extends', 'import', 'export', 'default', 'async',
  'await', 'true', 'false', 'null', 'undefined', 'typeof', 'instanceof',
  'console', 'Math', 'Array', 'Object', 'JSON', 'Promise', 'fetch'
]);

const SQL_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'ORDER', 'BY', 'GROUP', 'HAVING', 'LIMIT',
  'OFFSET', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE',
  'TABLE', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'JOIN', 'INNER', 'LEFT',
  'RIGHT', 'ON', 'AS', 'DISTINCT', 'AND', 'OR', 'NOT', 'IN', 'BETWEEN',
  'LIKE', 'IS', 'NULL', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ASC', 'DESC',
  'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'UNION', 'EXISTS'
]);

export function highlightCode(code, lang = 'python') {
  const src = String(code ?? '');
  if (lang === 'html') {
    return escapeHtml(src).replace(
      /(&lt;\/?)([a-zA-Z0-9-]+)([^&]*?)(&gt;)/g,
      (_, open, tag, attrs, close) =>
        `<span class="tok-op">${open}</span><span class="tok-kw">${tag}</span>${attrs}<span class="tok-op">${close}</span>`
    );
  }

  const tokenRegex =
    lang === 'sql'
      ? /(--[^\n]*|'(?:''|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g
      : lang === 'javascript'
      ? /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][A-Za-z0-9_$]*\b)/g
      : /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let out = '';
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(src)) !== null) {
    if (match.index > lastIndex) {
      out += escapeHtml(src.slice(lastIndex, match.index));
    }
    const tok = match[0];
    if (
      (lang === 'python' && tok.startsWith('#')) ||
      (lang === 'javascript' && (tok.startsWith('//') || tok.startsWith('/*'))) ||
      (lang === 'sql' && tok.startsWith('--'))
    ) {
      out += `<span class="tok-cmt">${escapeHtml(tok)}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
    } else if (lang === 'sql' && SQL_KEYWORDS.has(tok.toUpperCase())) {
      out += `<span class="tok-kw">${escapeHtml(tok)}</span>`;
    } else if (lang === 'python' && PYTHON_KEYWORDS.has(tok)) {
      out += `<span class="tok-kw">${escapeHtml(tok)}</span>`;
    } else if (lang === 'javascript' && JS_KEYWORDS.has(tok)) {
      out += `<span class="tok-kw">${escapeHtml(tok)}</span>`;
    } else {
      out += escapeHtml(tok);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < src.length) {
    out += escapeHtml(src.slice(lastIndex));
  }
  return out;
}

export function renderCodeBlock(code, lang = 'python') {
  return `<pre class="code-block"><code>${highlightCode(code, lang)}</code></pre>`;
}

export function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatShortDate(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return iso;
  }
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Translates raw Python/JS/SQL error messages into friendly, step-by-step BCA instructor guidance.
 */
export function explainErrorForLearner(rawError, lang = 'python') {
  const msg = String(rawError || '');
  if (!msg) return null;

  if (lang === 'python') {
    if (msg.includes('IndentationError')) {
      return {
        title: 'Indentation Mistake',
        why: 'Python uses spaces at the start of a line to group code inside `if`, `for`, `while`, or `def` blocks.',
        example: 'if x > 0:\n    print("Positive")  # 4 spaces inside the block',
        hint: 'Check the highlighted line and make sure every line inside a loop or `if` block has 4 consistent spaces.'
      };
    }
    if (msg.includes('SyntaxError')) {
      return {
        title: 'Syntax Error (Grammar Rule)',
        why: 'Python could not read this line because of a missing colon `:`, unclosed bracket `()`, unclosed quote, or using `=` instead of `==`.',
        example: 'for i in range(5):  # Note the colon ":" at the end\n    print(i)',
        hint: 'Look at the line number shown and also check the line right above it for missing `:` or `)`.'
      };
    }
    if (msg.includes('NameError')) {
      return {
        title: 'Undefined Name',
        why: 'You used a variable or function name that has not been created yet, or has a small spelling/capitalization typo.',
        example: 'total = 0\ntotal = total + 5  # Make sure "total" is defined before using it',
        hint: 'Python is case-sensitive (`Count` and `count` are different). Check your variable spelling.'
      };
    }
    if (msg.includes('TypeError')) {
      return {
        title: 'Type Mismatch',
        why: 'You tried to combine incompatible data types (like adding a string `"5"` to an integer `3`, or calling a non-function).',
        example: 'age = int("20")\nprint(age + 1)  # Convert string to int before adding',
        hint: 'Use `int()`, `float()`, or `str()` to convert values before combining them, or check function arguments.'
      };
    }
    if (msg.includes('IndexError')) {
      return {
        title: 'Index Out of Range',
        why: 'You tried to access a list or string position that does not exist. Remember indexing starts at `0` and ends at `len(items) - 1`.',
        example: 'nums = [10, 20, 30]\nprint(nums[2])  # Valid indices are 0, 1, 2 (not 3)',
        hint: 'Check empty lists (`len == 0`) and loop bounds (`range(len(nums))`).'
      };
    }
    if (msg.includes('ZeroDivisionError')) {
      return {
        title: 'Division by Zero',
        why: 'You divided by `0`, which is undefined in mathematics and Python.',
        example: 'if count > 0:\n    avg = total / count',
        hint: 'Guard against `0` with an `if` check before dividing (for example on empty inputs).'
      };
    }
    if (msg.includes('Timed out') || msg.includes('Execution timed out')) {
      return {
        title: 'Time Limit Exceeded (Possible Infinite Loop)',
        why: 'Your program ran longer than 5 seconds and was safely stopped.',
        example: 'i = 1\nwhile i <= 5:\n    print(i)\n    i += 1  # Always update the loop variable!',
        hint: 'If you used a `while` loop, make sure the condition eventually becomes `False`.'
      };
    }
  }

  if (lang === 'sql') {
    if (msg.includes('no such column')) {
      return {
        title: 'Column Name Not Found',
        why: 'SQLite could not find one of the column names you typed in the selected table(s).',
        example: 'SELECT first_name, salary FROM employees;',
        hint: 'Check the exact column spelling in the Schema Browser on the left, or remember to put string values in single quotes `\'Engineering\'`.'
      };
    }
    if (msg.includes('no such table')) {
      return {
        title: 'Table Name Not Found',
        why: 'The table name in your `FROM` or `JOIN` clause does not match the sample database.',
        example: 'SELECT * FROM employees;',
        hint: 'Check the exact plural/singular table name in the Schema Browser.'
      };
    }
    if (msg.includes('syntax error')) {
      return {
        title: 'SQL Syntax Error',
        why: 'A SQL clause may be out of order (`SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT`) or missing a comma.',
        example: 'SELECT department_id, COUNT(*) FROM employees GROUP BY department_id;',
        hint: 'Verify commas between column names and check clause ordering.'
      };
    }
  }

  if (lang === 'javascript') {
    if (msg.includes('ReferenceError')) {
      return {
        title: 'ReferenceError (Variable Not Declared)',
        why: 'You referenced a variable or function that was not declared with `let`, `const`, or `function`.',
        example: 'const items = [1, 2, 3];\nconsole.log(items.length);',
        hint: 'Check spelling and declare variables before reading them.'
      };
    }
    if (msg.includes('Timed out')) {
      return {
        title: 'Execution Timed Out',
        why: 'Your JavaScript code took more than 3 seconds (likely an infinite loop).',
        example: 'for (let i = 0; i < arr.length; i++) { ... }',
        hint: 'Verify your loop exit condition and increment step.'
      };
    }
  }

  return {
    title: 'Runtime Error',
    why: 'Your code ran into an error while executing.',
    example: null,
    hint: 'Read the last line of the error message carefully—it points directly to what failed.'
  };
}
