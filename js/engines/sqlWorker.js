/* Dedicated Web Worker for isolated SQLite (sql.js WASM) execution. */

const SQLJS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.12.0/sql-wasm.js';
const SQLJS_WASM_DIR = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.12.0/';

let SQL = null;
let initPromise = null;

const SEED_SQL = `
PRAGMA foreign_keys = ON;

CREATE TABLE departments (
  dept_id INTEGER PRIMARY KEY,
  dept_name TEXT NOT NULL,
  location TEXT NOT NULL
);

INSERT INTO departments VALUES
  (1, 'Engineering', 'Bengaluru'),
  (2, 'Product', 'Hyderabad'),
  (3, 'Analytics', 'Pune'),
  (4, 'Human Resources', 'Delhi');

CREATE TABLE employees (
  emp_id INTEGER PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  dept_id INTEGER REFERENCES departments(dept_id),
  salary INTEGER NOT NULL,
  hire_date TEXT NOT NULL,
  manager_id INTEGER
);

INSERT INTO employees VALUES
  (101, 'Aarav', 'Sharma', 'aarav@lab.dev', 1, 85000, '2022-03-15', NULL),
  (102, 'Diya', 'Nair', 'diya@lab.dev', 1, 72000, '2023-01-10', 101),
  (103, 'Rohan', 'Verma', 'rohan@lab.dev', 1, 64000, '2023-07-01', 101),
  (104, 'Meera', 'Iyer', 'meera@lab.dev', 2, 78000, '2022-09-12', NULL),
  (105, 'Kabir', 'Patel', 'kabir@lab.dev', 2, 58000, '2024-02-05', 104),
  (106, 'Ananya', 'Rao', 'ananya@lab.dev', 3, 69000, '2023-04-18', NULL),
  (107, 'Vikram', 'Singh', 'vikram@lab.dev', 3, 52000, '2024-06-20', 106),
  (108, 'Sneha', 'Das', 'sneha@lab.dev', NULL, 48000, '2024-08-01', 104);

CREATE TABLE students (
  student_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  semester INTEGER NOT NULL,
  city TEXT NOT NULL
);

INSERT INTO students VALUES
  (1, 'Arjun Mehta', 5, 'Jaipur'),
  (2, 'Priya Menon', 5, 'Kochi'),
  (3, 'Neha Gupta', 3, 'Lucknow'),
  (4, 'Siddharth Joshi', 6, 'Pune'),
  (5, 'Kavya Reddy', 3, 'Hyderabad');

CREATE TABLE courses (
  course_id INTEGER PRIMARY KEY,
  course_code TEXT NOT NULL,
  title TEXT NOT NULL,
  credits INTEGER NOT NULL
);

INSERT INTO courses VALUES
  (10, 'BCA301', 'Database Management Systems', 4),
  (11, 'BCA302', 'Python Programming', 4),
  (12, 'BCA401', 'Web Technologies', 3),
  (13, 'BCA501', 'Software Engineering', 3);

CREATE TABLE enrollments (
  enrollment_id INTEGER PRIMARY KEY,
  student_id INTEGER REFERENCES students(student_id),
  course_id INTEGER REFERENCES courses(course_id),
  marks INTEGER NOT NULL
);

INSERT INTO enrollments VALUES
  (1, 1, 10, 88),
  (2, 1, 11, 92),
  (3, 2, 10, 79),
  (4, 2, 12, 85),
  (5, 3, 11, 67),
  (6, 4, 10, 94),
  (7, 4, 11, 90),
  (8, 4, 12, 81);

CREATE TABLE customers (
  customer_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  tier TEXT NOT NULL
);

INSERT INTO customers VALUES
  (1, 'Kiran Stores', 'Mumbai', 'Gold'),
  (2, 'Apex Tech', 'Bengaluru', 'Platinum'),
  (3, 'Lotus Books', 'Chennai', 'Silver'),
  (4, 'Metro Mart', 'Delhi', 'Gold');

CREATE TABLE products (
  product_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL,
  stock INTEGER NOT NULL
);

INSERT INTO products VALUES
  (1, 'Mechanical Keyboard', 'Hardware', 3500, 15),
  (2, 'USB-C Hub', 'Accessories', 1800, 32),
  (3, '27-inch Monitor', 'Hardware', 18500, 8),
  (4, 'Laptop Stand', 'Accessories', 1200, 40);

CREATE TABLE orders (
  order_id INTEGER PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(customer_id),
  order_date TEXT NOT NULL,
  status TEXT NOT NULL,
  total_amount INTEGER NOT NULL
);

INSERT INTO orders VALUES
  (501, 1, '2025-01-12', 'Delivered', 5300),
  (502, 2, '2025-01-15', 'Delivered', 22000),
  (503, 2, '2025-02-02', 'Shipped', 3500),
  (504, 4, '2025-02-10', 'Pending', 3000),
  (505, 1, '2025-02-14', 'Cancelled', 1800);
`;

async function ensureSqlJs() {
  if (SQL) return SQL;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    self.postMessage({ type: 'status', status: 'loading', message: 'Loading SQLite (sql.js WebAssembly)...' });
    importScripts(SQLJS_CDN);
    SQL = await self.initSqlJs({
      locateFile: (file) => `${SQLJS_WASM_DIR}${file}`
    });
    self.postMessage({ type: 'status', status: 'ready', message: 'SQLite (sql.js) ready' });
    return SQL;
  })();

  try {
    return await initPromise;
  } catch (err) {
    initPromise = null;
    throw err;
  }
}

function createSeededDb(sqlModule, extraSql = '') {
  const db = new sqlModule.Database();
  db.run(SEED_SQL);
  if (extraSql) db.run(extraSql);
  return db;
}

function normalizeResultSets(resList) {
  return resList.map((r) => ({
    columns: r.columns,
    values: r.values
  }));
}

function resultsMatch(actual, expected, orderMatters = false) {
  if (!actual || !expected) return false;
  if (actual.columns.length !== expected.columns.length) return false;
  const colsA = actual.columns.map((c) => c.toLowerCase());
  const colsB = expected.columns.map((c) => c.toLowerCase());
  for (let i = 0; i < colsA.length; i++) {
    if (colsA[i] !== colsB[i]) return false;
  }
  if (actual.values.length !== expected.values.length) return false;

  const rowStr = (row) => JSON.stringify(row);
  if (orderMatters) {
    return actual.values.every((r, i) => rowStr(r) === rowStr(expected.values[i]));
  }
  const sortedA = actual.values.map(rowStr).sort();
  const sortedB = expected.values.map(rowStr).sort();
  return sortedA.every((r, i) => r === sortedB[i]);
}

self.onmessage = async (event) => {
  const { id, action, query, referenceSql, setupSql, verifySql, orderMatters } = event.data;

  try {
    const sqlModule = await ensureSqlJs();

    if (action === 'warmup' || action === 'schema') {
      const db = createSeededDb(sqlModule);
      const tablesRes = db.exec(`SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;`);
      const tableNames = tablesRes[0] ? tablesRes[0].values.map((r) => r[0]) : [];
      const schema = tableNames.map((name) => {
        const info = db.exec(`PRAGMA table_info(${name});`);
        const countRes = db.exec(`SELECT COUNT(*) FROM ${name};`);
        return {
          name,
          rowCount: countRes[0] ? countRes[0].values[0][0] : 0,
          columns: info[0]
            ? info[0].values.map((col) => ({
                name: col[1],
                type: col[2],
                pk: col[5] === 1
              }))
            : []
        };
      });
      db.close();
      self.postMessage({ id, ok: true, schema });
      return;
    }

    if (action === 'run') {
      const db = createSeededDb(sqlModule, setupSql || '');
      try {
        const res = db.exec(query);
        const rowsModified = db.getRowsModified();
        let finalSets = normalizeResultSets(res);
        if (verifySql) {
          finalSets = normalizeResultSets(db.exec(verifySql));
        }
        self.postMessage({
          id,
          ok: true,
          results: finalSets,
          rowsModified
        });
      } finally {
        db.close();
      }
      return;
    }

    if (action === 'grade') {
      const userDb = createSeededDb(sqlModule, setupSql || '');
      const refDb = createSeededDb(sqlModule, setupSql || '');
      try {
        let userRes = normalizeResultSets(userDb.exec(query));
        const rowsModified = userDb.getRowsModified();
        if (verifySql) {
          userRes = normalizeResultSets(userDb.exec(verifySql));
        }

        let refRes = normalizeResultSets(refDb.exec(referenceSql));
        if (verifySql) {
          refRes = normalizeResultSets(refDb.exec(verifySql));
        }

        const actual = userRes[userRes.length - 1] || { columns: [], values: [] };
        const expected = refRes[refRes.length - 1] || { columns: [], values: [] };
        const passed = resultsMatch(actual, expected, Boolean(orderMatters));

        self.postMessage({
          id,
          ok: true,
          passed,
          actual,
          expected,
          rowsModified
        });
      } finally {
        userDb.close();
        refDb.close();
      }
    }
  } catch (err) {
    self.postMessage({ id, ok: false, error: err?.message || String(err) });
  }
};
