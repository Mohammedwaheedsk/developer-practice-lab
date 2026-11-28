export const APTITUDE_CATEGORIES = [
  'Logical Reasoning',
  'Numerical Aptitude',
  'Pattern Recognition',
  'Programming Fundamentals',
  'Output Prediction',
  'Debugging',
  'Data Structures',
  'SQL',
  'HTML/CSS/JS',
  'REST APIs',
  'Case-Based Technical'
];

export const APTITUDE_QUESTIONS = [
  // Logical Reasoning
  {
    id: 'apt-log-1',
    category: 'Logical Reasoning',
    question: 'All Full Stack interns know Git. Some Full Stack interns know Docker. Which conclusion MUST be true?',
    options: [
      'Everyone who knows Git is a Full Stack intern',
      'At least one person who knows Docker also knows Git',
      'No Full Stack intern knows SQL',
      'All Git users know Docker'
    ],
    correctIndex: 1,
    explanation: 'The interns who know Docker are a subset of Full Stack interns, and ALL Full Stack interns know Git—therefore those interns know both Docker and Git.'
  },
  {
    id: 'apt-log-2',
    category: 'Logical Reasoning',
    question: 'In a team of 5 developers (A, B, C, D, E): A sits left of B, C is at the far right, D sits between A and B? Wait: if order left-to-right is E, A, D, B, C—who sits in the exact middle?',
    options: ['A', 'B', 'D', 'E'],
    correctIndex: 2,
    explanation: 'In the 5-person sequence (1:E, 2:A, 3:D, 4:B, 5:C), position 3 is D.'
  },
  // Numerical Aptitude
  {
    id: 'apt-num-1',
    category: 'Numerical Aptitude',
    question: 'An API takes 120 ms per request. After caching, latency drops by 35%. What is the new latency?',
    options: ['78 ms', '85 ms', '42 ms', '72 ms'],
    correctIndex: 0,
    explanation: '35% of 120 = 0.35 × 120 = 42 ms reduction. 120 - 42 = 78 ms.'
  },
  {
    id: 'apt-num-2',
    category: 'Numerical Aptitude',
    question: 'A student scores 70, 80, and 90 in three tests. What score is needed in the 4th test to achieve an average of 85?',
    options: ['95', '100', '90', '88'],
    correctIndex: 1,
    explanation: 'Average 85 over 4 tests requires total 85 × 4 = 340. Current sum = 70 + 80 + 90 = 240. Needed = 340 - 240 = 100.'
  },
  // Pattern Recognition
  {
    id: 'apt-pat-1',
    category: 'Pattern Recognition',
    question: 'Find the next number in the sequence: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '36'],
    correctIndex: 1,
    explanation: 'Differences are +4, +6, +8, +10, so next difference is +12 → 30 + 12 = 42 (also n × (n + 1) for n = 1..6).'
  },
  {
    id: 'apt-pat-2',
    category: 'Pattern Recognition',
    question: 'Find the missing term: 3, 9, 27, 81, ?',
    options: ['162', '243', '324', '216'],
    correctIndex: 1,
    explanation: 'Each term is multiplied by 3 (powers of 3): 81 × 3 = 243.'
  },
  // Programming Fundamentals
  {
    id: 'apt-prog-1',
    category: 'Programming Fundamentals',
    question: 'Which loop should you prefer when you do not know the exact number of iterations beforehand (e.g., reading until a sentinel value)?',
    options: ['for loop with fixed range', 'while loop', 'switch statement', 'import loop'],
    correctIndex: 1,
    explanation: '`while` loops repeat as long as a condition holds true, making them ideal when the iteration count isn’t known upfront.'
  },
  {
    id: 'apt-prog-2',
    category: 'Programming Fundamentals',
    question: 'What is the difference between `=` and `==` in Python and JavaScript?',
    options: [
      'No difference',
      '`=` assigns a value to a variable; `==` compares two values',
      '`=` compares values; `==` assigns values',
      '`==` only works on strings'
    ],
    correctIndex: 1,
    explanation: 'Single `=` is assignment; double `==` (or `===` in JS) tests equality.'
  },
  // Output Prediction
  {
    id: 'apt-out-1',
    category: 'Output Prediction',
    question: 'What does this Python snippet print?\n`nums = [1, 2, 3, 4]`\n`print(nums[-2:] + nums[:1])`',
    options: ['[3, 4, 1]', '[2, 3, 1]', '[3, 1]', '[4, 3, 1]'],
    correctIndex: 0,
    explanation: '`nums[-2:]` takes the last two elements `[3, 4]`, and `nums[:1]` takes `[1]`. List `+` concatenates them into `[3, 4, 1]`.'
  },
  {
    id: 'apt-out-2',
    category: 'Output Prediction',
    question: 'What is printed by this Python loop?\n`total = 0`\n`for i in range(1, 6, 2): total += i`\n`print(total)`',
    options: ['6', '9', '15', '8'],
    correctIndex: 1,
    explanation: '`range(1, 6, 2)` yields `1, 3, 5`. Their sum is `1 + 3 + 5 = 9`.'
  },
  // Debugging
  {
    id: 'apt-dbg-1',
    category: 'Debugging',
    question: 'Spot the bug in this Python function that should return the average of a list:\n`def avg(nums): return sum(nums) / len(nums)`',
    options: [
      'sum() does not work on integers',
      'Crashes with ZeroDivisionError when `nums` is empty `[]`',
      'len() returns a string',
      'Missing semicolon'
    ],
    correctIndex: 1,
    explanation: 'When `nums` is `[]`, `len(nums)` is `0` and dividing by `0` raises `ZeroDivisionError`. Always guard empty lists!'
  },
  {
    id: 'apt-dbg-2',
    category: 'Debugging',
    question: 'A loop `i = 10; while i > 0: print(i)` runs forever. What is missing?',
    options: ['A `break` on line 1', 'Updating `i` inside the loop (e.g. `i -= 1`)', 'Using `if` instead of `while`', 'Converting `i` to float'],
    correctIndex: 1,
    explanation: '`i` stays `10` forever, so `i > 0` never becomes `False`.'
  },
  // Data Structures
  {
    id: 'apt-ds-1',
    category: 'Data Structures',
    question: 'Which data structure follows LIFO (Last-In, First-Out) order and is ideal for matching parentheses or undo history?',
    options: ['Queue', 'Stack', 'Hash Table', 'Binary Tree'],
    correctIndex: 1,
    explanation: 'A Stack pushes onto the top and pops from the top (Last-In, First-Out).'
  },
  {
    id: 'apt-ds-2',
    category: 'Data Structures',
    question: 'What is the time complexity of Binary Search on a sorted array of 1,024 elements (worst case)?',
    options: ['About 1,024 steps — O(n)', 'About 10 steps — O(log n)', 'About 1,048,576 steps — O(n²)', '1 step — O(1)'],
    correctIndex: 1,
    explanation: 'Because 2¹⁰ = 1024, Binary Search cuts the search space in half at most ~10–11 times: O(log n).'
  },
  // SQL
  {
    id: 'apt-sql-1',
    category: 'SQL',
    question: 'Which SQL clause removes duplicate rows from the query result?',
    options: ['UNIQUE', 'DISTINCT', 'GROUP BY ALL', 'FILTER'],
    correctIndex: 1,
    explanation: '`SELECT DISTINCT col FROM table;` eliminates duplicate result rows.'
  },
  {
    id: 'apt-sql-2',
    category: 'SQL',
    question: 'Which JOIN returns all rows from the left table even when there is no matching row in the right table?',
    options: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN', 'SELF JOIN'],
    correctIndex: 2,
    explanation: '`LEFT JOIN` retains all left-table rows and puts `NULL` for unmatched right-table columns.'
  },
  // HTML/CSS/JS
  {
    id: 'apt-web-1',
    category: 'HTML/CSS/JS',
    question: 'In JavaScript, what does `[1, 2, 3].map(x => x * 2)` return?',
    options: ['[2, 4, 6]', '12', '[1, 2, 3]', 'undefined'],
    correctIndex: 0,
    explanation: '`.map()` returns a new array of the same length with the callback applied to each element.'
  },
  {
    id: 'apt-web-2',
    category: 'HTML/CSS/JS',
    question: 'Which CSS layout system is designed primarily for two-dimensional layouts (rows and columns together)?',
    options: ['Flexbox', 'CSS Grid', 'float', 'inline-block'],
    correctIndex: 1,
    explanation: 'CSS Grid handles both rows and columns simultaneously; Flexbox is optimized for one axis at a time.'
  },
  // REST APIs
  {
    id: 'apt-api-1',
    category: 'REST APIs',
    question: 'Which HTTP status code means a new resource was successfully created (e.g., after a `POST`)?',
    options: ['200 OK', '201 Created', '204 No Content', '400 Bad Request'],
    correctIndex: 1,
    explanation: '`201 Created` specifically signals that a new resource was created on the server.'
  },
  {
    id: 'apt-api-2',
    category: 'REST APIs',
    question: 'Which HTTP status code indicates the client sent invalid/missing input fields?',
    options: ['400 Bad Request', '401 Unauthorized', '404 Not Found', '500 Internal Server Error'],
    correctIndex: 0,
    explanation: '`400 Bad Request` tells the client their request syntax or validation payload is invalid.'
  },
  // Case-Based Technical
  {
    id: 'apt-case-1',
    category: 'Case-Based Technical',
    question: 'Case Study: Users report that refreshing your React SPA on `/dashboard` shows a 404 from the static server, even though clicking links inside the app works. Why?',
    options: [
      'React useState forgot the route',
      'The server is looking for a physical `/dashboard` file instead of falling back to `index.html` for client-side routing',
      'CSS Grid broke the router',
      'localStorage cleared on refresh'
    ],
    correctIndex: 1,
    explanation: 'Single-Page Apps handle routes in JS inside `index.html`. Production static hosts must rewrite unknown paths back to `index.html`.'
  },
  {
    id: 'apt-case-2',
    category: 'Case-Based Technical',
    question: 'Case Study: A login endpoint checks `SELECT * FROM users WHERE email=\'` + email + `\'` and someone logs in by typing `\' OR \'1\'=\'1`. What vulnerability occurred and how do you fix it?',
    options: [
      'XSS — fix by changing CSS',
      'SQL Injection — fix by using parameterized queries / prepared statements',
      'CORS error — fix by adding headers',
      'Infinite loop — fix with break'
    ],
    correctIndex: 1,
    explanation: 'Concatenating raw user input into SQL lets attackers alter query logic (SQL Injection). Parameterized queries treat input strictly as data.'
  }
];

export const APTITUDE_TESTS = [
  {
    id: 'test-full-screening',
    title: 'Full Entry-Level Placement Assessment (All 11 Areas)',
    description: 'Simulates a real fresher Full Stack written round covering Aptitude, Output Prediction, Debugging, DS, SQL, Web, REST & Case Studies.',
    durationSec: 20 * 60,
    questionIds: APTITUDE_QUESTIONS.map((q) => q.id)
  },
  {
    id: 'test-aptitude-sprint',
    title: 'Aptitude, Logic & Pattern Sprint',
    description: 'Focused 8-minute drill on Logical Reasoning, Numerical Aptitude, and Number Patterns.',
    durationSec: 8 * 60,
    questionIds: APTITUDE_QUESTIONS.filter((q) =>
      ['Logical Reasoning', 'Numerical Aptitude', 'Pattern Recognition'].includes(q.category)
    ).map((q) => q.id)
  },
  {
    id: 'test-tech-written',
    title: 'Technical Written Test (Python, SQL, Web & APIs)',
    description: 'Focused 12-minute round on Output Prediction, Debugging, Data Structures, SQL, Frontend, REST APIs, and Case Studies.',
    durationSec: 12 * 60,
    questionIds: APTITUDE_QUESTIONS.filter((q) =>
      !['Logical Reasoning', 'Numerical Aptitude', 'Pattern Recognition'].includes(q.category)
    ).map((q) => q.id)
  }
];
