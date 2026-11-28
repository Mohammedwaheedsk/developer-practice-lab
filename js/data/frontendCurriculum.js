export const FRONTEND_MODULES = [
  {
    id: 'fe-html',
    title: 'HTML5 & Accessibility',
    topics: ['Document structure', 'Headings & paragraphs', 'Links & images', 'Lists & tables', 'Forms', 'Semantic HTML', 'Accessibility fundamentals'],
    explanation: [
      {
        heading: 'Document Structure & Semantic HTML',
        body: 'Every HTML5 document starts with `<!DOCTYPE html>`, `<html lang="en">`, `<head>` (metadata, title), and `<body>` (visible content). **Semantic tags** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) describe what content *means* instead of using generic `<div>` everywhere—helping both screen readers and SEO.',
        code: `<main>
  <article>
    <h1>Full Stack Roadmap</h1>
    <p>Learn step by step.</p>
  </article>
</main>`
      },
      {
        heading: 'Forms, Tables & Accessibility (a11y)',
        body: '• Use `<h1>` through `<h6>` in logical hierarchy (one main `<h1>` per page).\n• Always give `<img>` a meaningful `alt` attribute.\n• Always link `<label for="email">` to `<input id="email">` so clicking the label focuses the input and screen readers announce it.\n• Tables use `<thead>`, `<tbody>`, `<tr>`, `<th>` (headers), and `<td>` (cells).',
        code: `<form>
  <label for="user-email">Email Address</label>
  <input id="user-email" type="email" required placeholder="you@example.com" />
  <button type="submit">Register</button>
</form>`
      }
    ],
    mcqs: [
      {
        id: 'fe-html-q1',
        question: 'Why should `<label for="username">` match `<input id="username">`?',
        options: [
          'It changes the input color',
          'It improves accessibility for screen readers and lets users click the label to focus the input',
          'It automatically validates passwords',
          'It is required for CSS Flexbox'
        ],
        correctIndex: 1,
        explanation: 'Explicitly associating `<label for="...">` with `<input id="...">` is a core web accessibility requirement.'
      },
      {
        id: 'fe-html-q2',
        question: 'Which HTML element is best for the primary navigation links of a site?',
        options: ['<div class="top">', '<nav>', '<span>', '<section>'],
        correctIndex: 1,
        explanation: '`<nav>` is the semantic HTML5 landmark for major navigation blocks.'
      }
    ]
  },
  {
    id: 'fe-css',
    title: 'CSS3, Flexbox, Grid & Responsive Design',
    topics: ['Selectors', 'Box model', 'Margin & padding', 'Display & positioning', 'Flexbox', 'Grid', 'Responsive design & media queries', 'Pseudo-classes & animations'],
    explanation: [
      {
        heading: 'Box Model, Selectors & Positioning',
        body: 'Every element is a box with **Content → Padding → Border → Margin**. Set `box-sizing: border-box;` so `width` includes padding and border instead of growing unexpectedly.\n• Specificity order: Inline style > ID (`#id`) > Class/Pseudo-class (`.card`, `:hover`) > Tag (`div`).\n• `position: relative` creates an anchor for `position: absolute` children; `fixed` stays pinned to the viewport; `sticky` sticks during scroll.',
        code: `* { box-sizing: border-box; }
.card {
  padding: 16px;      /* inside border */
  margin: 12px;       /* outside border */
  border: 1px solid #d2d2d7;
}
.btn:hover { transform: translateY(-1px); }`
      },
      {
        heading: 'Flexbox, CSS Grid & Media Queries',
        body: '• **Flexbox (`display: flex`)**: 1-dimensional layout (row OR column). Great for navbars and centering (`justify-content: space-between; align-items: center;`).\n• **CSS Grid (`display: grid`)**: 2-dimensional layout (rows AND columns simultaneously), e.g., `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`.\n• **Media Queries**: Adapt layout at breakpoints like `@media (max-width: 768px) { ... }`.',
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
@media (max-width: 768px) {
  .grid { grid-template-columns: 1fr; }
}`
      }
    ],
    mcqs: [
      {
        id: 'fe-css-q1',
        question: 'What does `box-sizing: border-box` do?',
        options: [
          'Removes all margins',
          'Includes padding and border inside the declared width and height',
          'Centers the element horizontally',
          'Converts block elements to inline'
        ],
        correctIndex: 1,
        explanation: 'With `border-box`, a `300px` wide card stays `300px` total even after adding `20px` padding.'
      },
      {
        id: 'fe-css-q2',
        question: 'In Flexbox (`flex-direction: row`), which property centers children vertically?',
        options: ['justify-content: center', 'align-items: center', 'text-align: center', 'grid-gap: center'],
        correctIndex: 1,
        explanation: '`justify-content` aligns along the main axis (horizontal in `row`), while `align-items` aligns along the cross axis (vertical).'
      }
    ]
  },
  {
    id: 'fe-js',
    title: 'Modern JavaScript & Async Programming',
    topics: ['let/const & types', 'Operators, conditions & loops', 'Functions, arrays & objects', 'DOM manipulation & events', 'Array methods (map/filter/reduce)', 'Promises, async/await & Fetch API', 'JSON & error handling'],
    explanation: [
      {
        heading: 'Variables, Array Methods & Objects',
        body: 'Use `const` by default and `let` when reassigning (avoid `var` due to function-scoping bugs). Prefer `===` (strict equality) over `==` (which coerces types). Three must-know array methods for interviews:\n• `.map(fn)`: transforms every element into a new array of the same length.\n• `.filter(fn)`: keeps elements returning `true`.\n• `.reduce((acc, cur) => ..., init)`: combines elements into a single value.',
        code: `const prices = [100, 250, 400];
const discounted = prices.filter(p => p >= 200).map(p => p * 0.9);
// [225, 360]`
      },
      {
        heading: 'DOM, Events, JSON, Promises & async/await',
        body: 'The browser exposes HTML elements via the **DOM** (`document.querySelector()`, `addEventListener("click", ...)`). Use `JSON.stringify(obj)` and `JSON.parse(str)` to convert between JS objects and JSON text. For API calls with `fetch()`, use `async/await` wrapped in `try { ... } catch (err) { ... }` and always check `if (!res.ok) throw new Error(...)`.',
        code: `async function loadUsers() {
  try {
    const res = await fetch('/api/users');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    console.error(err.message);
  }
}`
      }
    ],
    mcqs: [
      {
        id: 'fe-js-q1',
        question: 'What does `"[1, 2, 3]"` vs `[1, 2, 3]` represent, and what turns an object into a JSON string?',
        options: ['JSON.parse()', 'JSON.stringify()', 'Object.keys()', 'Array.from()'],
        correctIndex: 1,
        explanation: '`JSON.stringify(obj)` serializes a JS value into a JSON string; `JSON.parse(text)` converts a JSON string back into a JS value.'
      },
      {
        id: 'fe-js-q2',
        question: 'What is the result of `5 === "5"` in JavaScript?',
        options: ['true', 'false', 'undefined', 'TypeError'],
        correctIndex: 1,
        explanation: '`===` checks both value AND type without coercion (`number` !== `string`), returning `false`.'
      }
    ]
  },
  {
    id: 'fe-react',
    title: 'React Fundamentals & Component Architecture',
    topics: ['Components & JSX', 'Props vs State', 'Events & Forms', 'Hooks (useState, useEffect)', 'Conditional rendering', 'Lists & keys', 'API integration & Lifecycle'],
    explanation: [
      {
        heading: 'Components, JSX, Props & State',
        body: 'React builds UIs out of reusable functions called **Components** that return **JSX** (HTML-like syntax compiled to `React.createElement`).\n• **Props**: Read-only inputs passed *into* a component from its parent (`<Badge label="New" />`).\n• **State (`useState`)**: Internal mutable memory owned by a component. Updating state with `setCount(c => c + 1)` triggers a re-render—never mutate state directly (use `[...items, newItem]`, not `items.push()`).',
        code: `function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>Clicks: {count}</button>;
}`
      },
      {
        heading: 'useEffect, Keys, Conditional Rendering & Lifecycle',
        body: '• **`useEffect(fn, deps)`** runs side effects (like `fetch()` API calls) after render. Dependency array `[]` runs once on mount; `[userId]` re-runs whenever `userId` changes; returning a cleanup function handles unmount.\n• **Lists & `key`**: Always supply a stable unique `key={item.id}` (avoid array index when items can reorder/delete) so React diffs the DOM efficiently.\n• **Browser note**: This practice lab runs zero-build Vanilla JS without a Babel/JSX bundler, so React concepts are reinforced through MCQs, state-logic JS challenges, and Vanilla DOM component equivalents.',
        code: `useEffect(() => {
  let cancelled = false;
  fetch('/api/items').then(r => r.json()).then(data => {
    if (!cancelled) setItems(data);
  });
  return () => { cancelled = true; };
}, []);`
      }
    ],
    mcqs: [
      {
        id: 'fe-react-q1',
        question: 'What is the difference between `props` and `state` in React?',
        options: [
          'Props are mutable inside the child; state is read-only',
          'Props are passed from parent and are read-only; state is managed inside the component and triggers re-renders on update',
          'State only works in class components',
          'Props cannot hold functions'
        ],
        correctIndex: 1,
        explanation: 'Data flows down via read-only props; local interactive changes live in state (`useState`).'
      },
      {
        id: 'fe-react-q2',
        question: 'When does `useEffect(() => { ... }, [])` with an empty dependency array run?',
        options: ['On every single keystroke', 'Once after initial mount (and cleanup on unmount)', 'Never', 'Only when props change'],
        correctIndex: 1,
        explanation: 'An empty `[]` dependency array tells React the effect depends on no changing values, so it runs once after mount.'
      },
      {
        id: 'fe-react-q3',
        question: 'Why does React require a unique `key` prop when rendering a list with `.map()`?',
        options: [
          'To style list items automatically',
          'To help React identify which items changed, were added, or were removed across re-renders',
          'To sort the array alphabetically',
          'To encrypt the DOM'
        ],
        correctIndex: 1,
        explanation: 'Stable keys let React’s reconciliation algorithm update only the items that actually changed.'
      }
    ]
  }
];

export const JS_EXERCISES = [
  {
    id: 'js-ex1',
    moduleId: 'fe-js',
    track: 'frontend',
    language: 'javascript',
    title: 'Filter & Format Active Students (Array Methods)',
    difficulty: 'Beginner',
    fnName: 'getPassingNames',
    problemStatement: 'Write `getPassingNames(students)` using `.filter()` and `.map()`. Given an array of `{ name, marks }` objects, return an array of `name` strings (uppercased) for students with `marks >= 40`.',
    inputRequirements: 'Array of objects `students`.',
    expectedOutput: 'Array of uppercase name strings.',
    example: { input: '[{name:"Aarav", marks:72}, {name:"Kiran", marks:30}]', output: '["AARAV"]', explanation: 'Only Aarav has marks >= 40.' },
    constraints: ['Return [] if input is empty or nobody passed.'],
    hints: [
      'Chain `students.filter(s => s.marks >= 40)`.',
      'Then `.map(s => s.name.toUpperCase())`.'
    ],
    testCases: [
      { label: 'Mixed pass/fail', mode: 'function', args: [[{ name: 'Aarav', marks: 72 }, { name: 'Kiran', marks: 30 }, { name: 'Diya', marks: 40 }]], inputDisplay: '3 students', expected: ['AARAV', 'DIYA'] },
      { label: 'Nobody passed', mode: 'function', args: [[{ name: 'X', marks: 39 }]], inputDisplay: '1 failing student', expected: [] },
      { label: 'Empty array', mode: 'function', args: [[]], inputDisplay: '[]', expected: [] }
    ],
    starterCode: `function getPassingNames(students) {\n  // Use .filter() and .map()\n}\n`,
    solutionCode: `function getPassingNames(students) {\n  return students\n    .filter((s) => s.marks >= 40)\n    .map((s) => s.name.toUpperCase());\n}\n`,
    solutionExplanation: '`.filter()` keeps passing objects without mutating the original array, and `.map()` extracts uppercased names.',
    relatedConcepts: ['Array.filter', 'Array.map', 'Immutability']
  },
  {
    id: 'js-ex2',
    moduleId: 'fe-js',
    track: 'frontend',
    language: 'javascript',
    title: 'Immutable React-Style Cart Total & State Update',
    difficulty: 'Intermediate',
    fnName: 'addToCartImmutable',
    problemStatement: 'Write `addToCartImmutable(cart, newItem)` simulating React state updates: if an item with the same `id` already exists in `cart`, return a **new** array where its `qty` is incremented by `1`; otherwise return a new array with `{ ...newItem, qty: 1 }` appended. Do NOT mutate the original `cart` array or its objects.',
    inputRequirements: 'Array `cart` of `{ id, name, qty }` and object `newItem` `{ id, name }`.',
    expectedOutput: 'New array reflecting the updated cart.',
    example: { input: '([{id:1, name:"Book", qty:1}], {id:1, name:"Book"})', output: '[{id:1, name:"Book", qty:2}]', explanation: 'Existing item quantity increases cleanly.' },
    constraints: ['Original cart array must remain unchanged.'],
    hints: [
      'Check `const exists = cart.some(item => item.id === newItem.id);`.',
      'If `exists`, return `cart.map(item => item.id === newItem.id ? { ...item, qty: item.qty + 1 } : item)`.',
      'Otherwise return `[...cart, { id: newItem.id, name: newItem.name, qty: 1 }]`.'
    ],
    testCases: [
      { label: 'Increment existing item', mode: 'function', args: [[{ id: 1, name: 'Book', qty: 1 }], { id: 1, name: 'Book' }], inputDisplay: 'existing id=1', expected: [{ id: 1, name: 'Book', qty: 2 }] },
      { label: 'Add new item', mode: 'function', args: [[{ id: 1, name: 'Book', qty: 1 }], { id: 2, name: 'Pen' }], inputDisplay: 'new id=2', expected: [{ id: 1, name: 'Book', qty: 1 }, { id: 2, name: 'Pen', qty: 1 }] },
      { label: 'Empty cart', mode: 'function', args: [[], { id: 5, name: 'Lamp' }], inputDisplay: 'empty cart', expected: [{ id: 5, name: 'Lamp', qty: 1 }] }
    ],
    starterCode: `function addToCartImmutable(cart, newItem) {\n  // Return a NEW array without mutating cart\n}\n`,
    solutionCode: `function addToCartImmutable(cart, newItem) {\n  const exists = cart.some((item) => item.id === newItem.id);\n  if (exists) {\n    return cart.map((item) =>\n      item.id === newItem.id ? { ...item, qty: item.qty + 1 } : item\n    );\n  }\n  return [...cart, { ...newItem, qty: 1 }];\n}\n`,
    solutionExplanation: 'Using spread syntax `{ ...item }` and `.map()` avoids mutating existing objects—critical for React `useState` change detection.',
    relatedConcepts: ['React immutable state', 'Spread operator', '.some() & .map()']
  },
  {
    id: 'js-ex3',
    moduleId: 'fe-js',
    track: 'frontend',
    language: 'javascript',
    title: 'Async Retry Helper with Promises',
    difficulty: 'Advanced',
    fnName: 'safeParseJson',
    problemStatement: 'Write an `async` function `safeParseJson(jsonString, fallback)` that parses `jsonString` with `JSON.parse`. If parsing fails, return `fallback` instead of throwing an error. Also if parsed value is `null`, return `fallback`.',
    inputRequirements: 'String `jsonString`, any value `fallback`.',
    expectedOutput: 'Parsed value or `fallback`.',
    example: { input: '\'{"ok":true}\', {}', output: '{ok: true}', explanation: 'Valid JSON parses cleanly.' },
    constraints: ['Must handle malformed JSON like "{bad" without crashing.'],
    hints: [
      'Use `try { const data = JSON.parse(jsonString); return data === null ? fallback : data; } catch (e) { return fallback; }`.',
      'Declare with `async function safeParseJson(...)`.'
    ],
    testCases: [
      { label: 'Valid JSON object', mode: 'function', args: ['{"role":"dev"}', {}], inputDisplay: '\'{"role":"dev"}\', {}', expected: { role: 'dev' } },
      { label: 'Invalid JSON string', mode: 'function', args: ['{bad json', { error: true }], inputDisplay: '\'{bad json\', {error:true}', expected: { error: true } },
      { label: 'JSON null falls back', mode: 'function', args: ['null', []], inputDisplay: '\'null\', []', expected: [] }
    ],
    starterCode: `async function safeParseJson(jsonString, fallback) {\n  // Try JSON.parse and catch errors\n}\n`,
    solutionCode: `async function safeParseJson(jsonString, fallback) {\n  try {\n    const data = JSON.parse(jsonString);\n    return data === null ? fallback : data;\n  } catch (err) {\n    return fallback;\n  }\n}\n`,
    solutionExplanation: 'Defensive JSON parsing prevents unhandled `SyntaxError` crashes when reading untrusted storage or API responses.',
    relatedConcepts: ['JSON.parse', 'try/catch', 'async/await']
  }
];

export const FRONTEND_MINI_PROJECTS = [
  {
    id: 'fe-proj-1',
    title: 'Mini-Project 1: Responsive Profile Card (HTML + Flexbox)',
    description: 'Practice Semantic HTML, Box Model, and Flexbox centering with live sandboxed preview.',
    html: `<main class="page">
  <article class="profile-card">
    <div class="avatar">BCA</div>
    <h1>Aarav Sharma</h1>
    <p class="role">Aspiring Full Stack Developer</p>
    <ul class="skills">
      <li>Python</li>
      <li>SQL</li>
      <li>JavaScript</li>
    </ul>
    <button id="connect-btn" class="btn">Connect</button>
    <p id="status" class="status"></p>
  </article>
</main>`,
    css: `* { box-sizing: border-box; font-family: system-ui, sans-serif; }
body { margin: 0; background: #f5f5f7; color: #1d1d1f; }
.page { min-height: 250px; display: flex; align-items: center; justify-content: center; padding: 16px; }
.profile-card {
  background: #fff; border: 1px solid #e5e5ea; border-radius: 14px;
  padding: 20px; width: 100%; max-width: 320px; text-align: center;
}
.avatar {
  width: 52px; height: 52px; margin: 0 auto 10px; border-radius: 50%;
  background: #0284c7; color: #fff; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}
h1 { margin: 0; font-size: 18px; }
.role { margin: 4px 0 12px; color: #515154; font-size: 13px; }
.skills {
  list-style: none; padding: 0; margin: 0 0 14px;
  display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;
}
.skills li { background: #f0f1f4; padding: 4px 10px; border-radius: 999px; font-size: 12px; }
.btn {
  background: #0284c7; color: #fff; border: none; padding: 8px 18px;
  border-radius: 8px; cursor: pointer; font-weight: 600;
}
.status { font-size: 12px; color: #16a34a; margin: 8px 0 0; min-height: 16px; }`,
    js: `const btn = document.getElementById('connect-btn');
const status = document.getElementById('status');
let connected = false;
btn.addEventListener('click', () => {
  connected = !connected;
  btn.textContent = connected ? 'Connected' : 'Connect';
  status.textContent = connected ? 'Connection request sent!' : '';
});`
  },
  {
    id: 'fe-proj-2',
    title: 'Mini-Project 2: Interactive Todo List (DOM + State Pattern)',
    description: 'Practice event handling, list rendering with state arrays, and accessible form labels.',
    html: `<section class="todo-app">
  <h2>Study Checklist</h2>
  <form id="todo-form" class="row">
    <label for="todo-input" class="sr-only">New task</label>
    <input id="todo-input" type="text" placeholder="Add topic (e.g. SQL Joins)..." required />
    <button type="submit">Add</button>
  </form>
  <ul id="todo-list"></ul>
</section>`,
    css: `* { box-sizing: border-box; font-family: system-ui, sans-serif; }
body { margin: 0; padding: 16px; background: #fff; color: #1d1d1f; }
.todo-app { max-width: 380px; margin: 0 auto; }
h2 { margin: 0 0 10px; font-size: 17px; }
.sr-only { position: absolute; left: -9999px; }
.row { display: flex; gap: 8px; margin-bottom: 12px; }
input { flex: 1; padding: 8px 10px; border: 1px solid #d2d2d7; border-radius: 6px; }
button { padding: 8px 14px; background: #0284c7; color: #fff; border: none; border-radius: 6px; cursor: pointer; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
li { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; background: #f5f5f7; border-radius: 6px; font-size: 14px; }
.del { background: #dc2626; padding: 4px 8px; font-size: 12px; }`,
    js: `let tasks = ['Python for loops', 'SQL LEFT JOIN'];
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

function render() {
  list.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = task;
    const btn = document.createElement('button');
    btn.textContent = 'Remove';
    btn.className = 'del';
    btn.onclick = () => { tasks = tasks.filter((_, i) => i !== idx); render(); };
    li.append(span, btn);
    list.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = input.value.trim();
  if (!val) return;
  tasks = [...tasks, val];
  input.value = '';
  render();
});

render();`
  }
];
