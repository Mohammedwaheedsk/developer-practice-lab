export const SQL_LESSONS = [
  {
    id: 'sql-basics',
    title: '1. Databases, Tables, SELECT, WHERE, ORDER BY, LIMIT & DISTINCT',
    topics: ['Databases and tables', 'SELECT', 'WHERE', 'ORDER BY', 'LIMIT', 'DISTINCT'],
    explanation: [
      {
        heading: 'Tables, Rows, Columns & Query Order',
        body: 'A relational database stores structured data in **tables** (like `employees` or `students`). Each column has a name and data type (`INTEGER`, `TEXT`), and each row is one record. SQL reads clauses in logical order even though you write `SELECT` first:\n`FROM` (pick table) → `WHERE` (filter rows) → `SELECT` (pick columns) → `DISTINCT` (remove duplicate rows) → `ORDER BY` (sort `ASC`/`DESC`) → `LIMIT` (take top N rows).',
        code: `SELECT DISTINCT dept_id
FROM employees
WHERE salary >= 60000
ORDER BY dept_id ASC
LIMIT 3;`
      }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Filter & Sort High Earners',
        code: `SELECT first_name, salary FROM employees WHERE salary >= 70000 ORDER BY salary DESC;`,
        note: 'Filters rows first, then sorts highest salary first.'
      },
      {
        title: 'Worked Example 2: Unique Cities',
        code: `SELECT DISTINCT city FROM students ORDER BY city ASC;`,
        note: 'DISTINCT eliminates repeated city names.'
      },
      {
        title: 'Worked Example 3: Top 2 Most Expensive Products',
        code: `SELECT name, price FROM products ORDER BY price DESC LIMIT 2;`,
        note: 'LIMIT 2 returns only the first 2 rows after sorting.'
      }
    ]
  },
  {
    id: 'sql-dml',
    title: '2. Modifying Data: INSERT, UPDATE & DELETE',
    topics: ['INSERT', 'UPDATE', 'DELETE'],
    explanation: [
      {
        heading: 'Safe DML Rules (Always Check WHERE!)',
        body: '• `INSERT INTO table (col1, col2) VALUES (v1, v2);` adds a new row.\n• `UPDATE table SET col1 = val WHERE condition;` modifies matching rows.\n• `DELETE FROM table WHERE condition;` removes matching rows.\n**Critical Warning**: Running `UPDATE` or `DELETE` without a `WHERE` clause affects **every row** in the table! Always test your `WHERE` condition with `SELECT` first in real projects.',
        code: `INSERT INTO departments (dept_id, dept_name, location)
VALUES (5, 'Security', 'Mumbai');

UPDATE employees SET salary = salary + 5000 WHERE emp_id = 105;
DELETE FROM orders WHERE status = 'Cancelled';`
      }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Insert New Student',
        code: `INSERT INTO students (student_id, name, semester, city) VALUES (6, 'Riya Sen', 4, 'Kolkata');`,
        note: 'Column list matches value order.'
      },
      {
        title: 'Worked Example 2: Update Stock',
        code: `UPDATE products SET stock = stock + 10 WHERE product_id = 3;`,
        note: 'Only product_id 3 is updated.'
      },
      {
        title: 'Worked Example 3: Delete Cancelled Orders',
        code: `DELETE FROM orders WHERE status = 'Cancelled';`,
        note: 'Removes only cancelled orders.'
      }
    ]
  },
  {
    id: 'sql-agg',
    title: '3. Aggregate Functions, GROUP BY & HAVING',
    topics: ['Aggregate functions', 'GROUP BY', 'HAVING'],
    explanation: [
      {
        heading: 'WHERE vs HAVING (Top Interview Question!)',
        body: 'Aggregate functions summarize multiple rows into one value: `COUNT(*)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, `MAX(col)`. When paired with `GROUP BY col`, SQL creates one summary row per distinct group.\n• **`WHERE` filters individual rows BEFORE grouping.**\n• **`HAVING` filters summary groups AFTER `GROUP BY`.**',
        code: `SELECT dept_id, COUNT(*) AS emp_count, AVG(salary) AS avg_sal
FROM employees
WHERE dept_id IS NOT NULL
GROUP BY dept_id
HAVING COUNT(*) >= 2;`
      }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Count Employees per Department',
        code: `SELECT dept_id, COUNT(*) AS headcount FROM employees GROUP BY dept_id;`,
        note: 'Groups rows by dept_id and counts each bucket.'
      },
      {
        title: 'Worked Example 2: Departments with Avg Salary > 65000',
        code: `SELECT dept_id, ROUND(AVG(salary), 2) AS avg_sal FROM employees GROUP BY dept_id HAVING AVG(salary) > 65000;`,
        note: 'AVG() cannot appear in WHERE, so HAVING filters the groups.'
      },
      {
        title: 'Worked Example 3: Total Order Revenue by Status',
        code: `SELECT status, SUM(total_amount) AS revenue FROM orders GROUP BY status;`,
        note: 'Summarizes order totals per status.'
      }
    ]
  },
  {
    id: 'sql-joins-keys',
    title: '4. Keys, Relationships, INNER/LEFT/RIGHT JOIN & Subqueries',
    topics: ['Primary keys', 'Foreign keys', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN concepts', 'Subqueries', 'Database relationships', 'Normalization fundamentals'],
    explanation: [
      {
        heading: 'Keys, Joins & Normalization (1NF, 2NF, 3NF)',
        body: '• **Primary Key (PK)**: Uniquely identifies every row in a table (never NULL, never duplicate).\n• **Foreign Key (FK)**: A column referencing a PK in another table to link data (e.g., `employees.dept_id` → `departments.dept_id`).\n• **INNER JOIN**: Keeps only rows with matches in BOTH tables.\n• **LEFT JOIN**: Keeps ALL rows from the left table + matching rows from the right (or `NULL` if no match—great for finding "employees with no department" or "departments with 0 employees").\n• **RIGHT JOIN**: Mirror of `LEFT JOIN` (keeps all rows from the right table). Supported in SQLite 3.39+ (including our browser SQLite!), though many developers prefer rewriting it as a `LEFT JOIN` by swapping table order for clarity.\n• **Normalization**: 1NF (atomic single values per cell, no repeating lists), 2NF (1NF + no partial dependency on composite PK), 3NF (2NF + no transitive dependency between non-key columns).',
        code: `SELECT e.first_name, d.dept_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id;`
      }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: INNER JOIN Employees & Departments',
        code: `SELECT e.first_name, d.dept_name FROM employees e INNER JOIN departments d ON e.dept_id = d.dept_id;`,
        note: 'Notice Sneha (dept_id IS NULL) is excluded by INNER JOIN.'
      },
      {
        title: 'Worked Example 2: LEFT JOIN to Find Empty Departments',
        code: `SELECT d.dept_name FROM departments d LEFT JOIN employees e ON d.dept_id = e.dept_id WHERE e.emp_id IS NULL;`,
        note: 'Human Resources has 0 employees, so e.emp_id is NULL!'
      },
      {
        title: 'Worked Example 3: Subquery for Above-Average Salary',
        code: `SELECT first_name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);`,
        note: 'Inner subquery computes the single average scalar, outer query compares each row against it.'
      }
    ]
  }
];

export const SQL_EXERCISES = [
  {
    id: 'sql-ex1',
    moduleId: 'sql',
    track: 'sql',
    language: 'sql',
    title: 'Filter & Sort Engineering Employees',
    difficulty: 'Beginner',
    problemStatement: 'Write a SQL query to select `first_name` and `salary` from `employees` where `salary >= 65000`, ordered by `salary` descending.',
    inputRequirements: 'Uses `employees` table.',
    expectedOutput: 'Columns `first_name, salary` sorted highest salary first.',
    example: { input: 'employees table', output: 'Aarav (85000), Meera (78000), ...', explanation: 'Only salaries >= 65000 in descending order.' },
    constraints: ['Use exact column names first_name, salary.', 'Order matters: DESC.'],
    hints: [
      'Start with `SELECT first_name, salary FROM employees`.',
      'Add `WHERE salary >= 65000`.',
      'Finish with `ORDER BY salary DESC;`.'
    ],
    starterCode: `-- Select first_name and salary where salary >= 65000, sorted highest first\nSELECT `,
    referenceSql: `SELECT first_name, salary FROM employees WHERE salary >= 65000 ORDER BY salary DESC;`,
    orderMatters: true,
    solutionExplanation: '`WHERE` filters rows before `ORDER BY` sorts the remaining rows in descending (`DESC`) order.',
    relatedConcepts: ['SELECT', 'WHERE', 'ORDER BY']
  },
  {
    id: 'sql-ex2',
    moduleId: 'sql',
    track: 'sql',
    language: 'sql',
    title: 'Distinct Customer Cities',
    difficulty: 'Beginner',
    problemStatement: 'Return all unique (`DISTINCT`) `city` values from the `students` table, sorted alphabetically (`ASC`).',
    inputRequirements: 'Uses `students` table.',
    expectedOutput: 'Single column `city` with unique cities A–Z.',
    example: { input: 'students table', output: 'Hyderabad, Jaipur, Kochi, Lucknow, Pune', explanation: 'Sorted alphabetically.' },
    constraints: ['Order A–Z.'],
    hints: [
      'Use `SELECT DISTINCT city FROM students`.',
      'Sort with `ORDER BY city ASC;`.'
    ],
    starterCode: `SELECT `,
    referenceSql: `SELECT DISTINCT city FROM students ORDER BY city ASC;`,
    orderMatters: true,
    solutionExplanation: '`DISTINCT` removes duplicate values before sorting.',
    relatedConcepts: ['DISTINCT', 'ORDER BY']
  },
  {
    id: 'sql-ex3',
    moduleId: 'sql',
    track: 'sql',
    language: 'sql',
    title: 'Department Headcount with HAVING',
    difficulty: 'Intermediate',
    problemStatement: 'Find each `dept_id` (excluding NULL `dept_id`) and its employee count aliased as `emp_count`, showing ONLY departments that have at least `2` employees. Order by `dept_id` ascending.',
    inputRequirements: 'Uses `employees` table.',
    expectedOutput: 'Columns `dept_id, emp_count` for departments with `>= 2` employees.',
    example: { input: 'employees', output: 'dept_id 1 -> 3, dept_id 2 -> 2, dept_id 3 -> 2', explanation: 'NULL dept_id excluded.' },
    constraints: ['Use aliases exact name `emp_count`.'],
    hints: [
      'Filter out NULLs with `WHERE dept_id IS NOT NULL`.',
      'Group with `GROUP BY dept_id`.',
      'Filter groups using `HAVING COUNT(*) >= 2`.'
    ],
    starterCode: `-- Count employees per non-null dept_id having >= 2 employees\n`,
    referenceSql: `SELECT dept_id, COUNT(*) AS emp_count FROM employees WHERE dept_id IS NOT NULL GROUP BY dept_id HAVING COUNT(*) >= 2 ORDER BY dept_id ASC;`,
    orderMatters: true,
    solutionExplanation: '`WHERE` removes the `NULL` department row first; `GROUP BY` aggregates each department; `HAVING` filters groups with count >= 2.',
    relatedConcepts: ['GROUP BY', 'HAVING', 'COUNT(*)']
  },
  {
    id: 'sql-ex4',
    moduleId: 'sql',
    track: 'sql',
    language: 'sql',
    title: 'LEFT JOIN: Departments Without Employees',
    difficulty: 'Intermediate',
    problemStatement: 'Write a SQL query using `LEFT JOIN` to find the `dept_name` of all departments that currently have **no** employees assigned to them.',
    inputRequirements: 'Uses `departments` and `employees`.',
    expectedOutput: 'Column `dept_name` (`Human Resources`).',
    example: { input: 'departments LEFT JOIN employees', output: 'Human Resources', explanation: 'Department 4 has no matching employee row.' },
    constraints: ['Use LEFT JOIN and IS NULL check.'],
    hints: [
      'Start from `departments d LEFT JOIN employees e ON d.dept_id = e.dept_id`.',
      'Rows with no employees will have `e.emp_id IS NULL`.',
      'Select `d.dept_name`.'
    ],
    starterCode: `SELECT d.dept_name\nFROM departments d\n`,
    referenceSql: `SELECT d.dept_name FROM departments d LEFT JOIN employees e ON d.dept_id = e.dept_id WHERE e.emp_id IS NULL;`,
    orderMatters: false,
    solutionExplanation: '`LEFT JOIN` preserves unmatched rows from `departments`, filling employee columns with `NULL`, which `WHERE e.emp_id IS NULL` detects.',
    relatedConcepts: ['LEFT JOIN', 'Foreign keys', 'NULL checks']
  },
  {
    id: 'sql-ex5',
    moduleId: 'sql',
    track: 'sql',
    language: 'sql',
    title: 'DML Practice: Update Product Prices',
    difficulty: 'Intermediate',
    problemStatement: 'Write an `UPDATE` statement to increase the `price` of all products in the `Accessories` category by `200`. (The grader will automatically inspect the `products` table afterwards.)',
    inputRequirements: 'Uses `products` table.',
    expectedOutput: 'Accessories products updated (`USB-C Hub`: 2000, `Laptop Stand`: 1400).',
    example: { input: 'USB-C Hub price 1800', output: '2000', explanation: '1800 + 200 = 2000.' },
    constraints: ['Only update category = \'Accessories\'.'],
    hints: [
      'Syntax: `UPDATE products SET price = price + 200 WHERE category = \'Accessories\';`'
    ],
    starterCode: `UPDATE products\nSET \nWHERE `,
    referenceSql: `UPDATE products SET price = price + 200 WHERE category = 'Accessories';`,
    verifySql: `SELECT product_id, name, price FROM products ORDER BY product_id ASC;`,
    orderMatters: true,
    solutionExplanation: 'Always pair `UPDATE` with a targeted `WHERE` clause so Hardware items stay untouched.',
    relatedConcepts: ['UPDATE', 'WHERE']
  },
  {
    id: 'sql-ex6',
    moduleId: 'sql',
    track: 'sql',
    language: 'sql',
    title: 'Interview Classic: Second Highest Salary',
    difficulty: 'Advanced',
    problemStatement: 'Write a SQL query to return the **second-highest distinct salary** from `employees` aliased as `second_highest_salary`.',
    inputRequirements: 'Uses `employees` table.',
    expectedOutput: 'Single column `second_highest_salary` with value `78000`.',
    example: { input: 'Salaries: 85000, 78000, 72000...', output: '78000', explanation: '85000 is highest; 78000 is second highest.' },
    constraints: ['Must handle duplicate top salaries if any exist (use DISTINCT or subquery < MAX).'],
    hints: [
      'Approach 1 (Subquery): `SELECT MAX(salary) AS second_highest_salary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);`',
      'Approach 2 (LIMIT/OFFSET): `SELECT DISTINCT salary AS second_highest_salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;`'
    ],
    starterCode: `-- Return column named second_highest_salary\nSELECT `,
    referenceSql: `SELECT MAX(salary) AS second_highest_salary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);`,
    orderMatters: false,
    solutionExplanation: 'The subquery `MAX(salary) WHERE salary < (SELECT MAX(salary) ...)` works across almost every SQL engine (SQLite, PostgreSQL, MySQL) and naturally handles duplicate top salaries.',
    relatedConcepts: ['Subqueries', 'MAX()', 'Interview classic']
  }
];

export const SQL_MCQS = [
  {
    id: 'sql-q1',
    question: 'What is the key difference between `WHERE` and `HAVING` in SQL?',
    options: [
      '`WHERE` works only on numbers; `HAVING` works on text',
      '`WHERE` filters rows before `GROUP BY`; `HAVING` filters groups after `GROUP BY`',
      '`HAVING` runs before `FROM`',
      'They are identical aliases'
    ],
    correctIndex: 1,
    explanation: '`WHERE` cannot reference aggregate functions like `COUNT(*)` or `AVG(salary)` because grouping hasn’t happened yet; `HAVING` filters after aggregation.'
  },
  {
    id: 'sql-q2',
    question: 'Which normal form (NF) requires removing transitive dependencies (non-key column depending on another non-key column)?',
    options: ['1NF', '2NF', '3NF', '0NF'],
    correctIndex: 2,
    explanation: '3NF (Third Normal Form) ensures every non-key attribute depends directly on the primary key and nothing else ("the key, the whole key, and nothing but the key").'
  },
  {
    id: 'sql-q3',
    question: 'What does `INNER JOIN` return when a row in the left table has `NULL` in the join key?',
    options: [
      'It matches with NULL in the right table',
      'It includes the left row with NULLs on the right',
      'It excludes the row because NULL never equals anything in SQL',
      'It raises a syntax error'
    ],
    correctIndex: 2,
    explanation: 'In SQL, `NULL = NULL` evaluates to UNKNOWN (not True), so `INNER JOIN` drops rows with NULL join keys—use `LEFT JOIN` if you want to keep them.'
  },
  {
    id: 'sql-q4',
    question: 'Which SQL constraint guarantees a column uniquely identifies every row and cannot be NULL?',
    options: ['FOREIGN KEY', 'INDEX', 'PRIMARY KEY', 'DEFAULT'],
    correctIndex: 2,
    explanation: 'A `PRIMARY KEY` enforces both `UNIQUE` and `NOT NULL` on the row identifier.'
  }
];
