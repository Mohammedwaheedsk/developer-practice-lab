export const BACKEND_MODULES = [
  {
    id: 'be-arch-rest',
    title: '1. Client-Server Architecture, Node/Express & REST APIs',
    topics: [
      'Client-server architecture', 'Frontend and backend communication',
      'Node.js fundamentals', 'Express.js fundamentals', 'REST APIs',
      'HTTP methods', 'HTTP status codes', 'JSON', 'CRUD operations'
    ],
    explanation: [
      {
        heading: 'How Frontend & Backend Talk',
        body: 'In a web app, the **Client** (browser/React) handles UI and user events, while the **Server** (Node.js/Express or Python/FastAPI) validates data, enforces security, and talks to the database. They communicate over **HTTP/HTTPS** using **JSON** payloads.\n• **Node.js** lets JavaScript run outside the browser using Chrome’s V8 engine and a non-blocking event loop.\n• **Express.js** is a lightweight web framework for Node.js that defines routes (`app.get`, `app.post`) and middleware.',
        code: `// Express route example:
app.get('/api/students/:id', async (req, res) => {
  const student = await db.findById(req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  return res.status(200).json(student);
});`
      },
      {
        heading: 'REST Methods & HTTP Status Codes',
        body: 'REST maps **CRUD** to HTTP methods on resource URLs (e.g., `/api/tasks`):\n• **Create**: `POST /api/tasks` → `201 Created`\n• **Read**: `GET /api/tasks` or `GET /api/tasks/5` → `200 OK`\n• **Update (Full / Partial)**: `PUT` (replace whole resource) / `PATCH` (partial update) → `200 OK`\n• **Delete**: `DELETE /api/tasks/5` → `200 OK` or `204 No Content`\nClient/Server error codes: `400 Bad Request` (validation failed), `401 Unauthorized` (not logged in), `403 Forbidden` (logged in, lacks permission), `404 Not Found`, `409 Conflict` (duplicate email), `500 Internal Server Error`.',
        code: `GET    /api/books      -> 200 OK
POST   /api/books      -> 201 Created
PATCH  /api/books/12   -> 200 OK
DELETE /api/books/12   -> 204 No Content`
      }
    ],
    mcqs: [
      {
        id: 'be-q1',
        question: 'A user is logged in as a normal student, and tries to access `DELETE /api/admin/users/5`. Which HTTP status code should the server return?',
        options: ['400 Bad Request', '401 Unauthorized', '403 Forbidden', '404 Not Found'],
        correctIndex: 2,
        explanation: '`401` means unauthenticated (identity unknown). `403 Forbidden` means authenticated, but lacking permission/role for that action.'
      },
      {
        id: 'be-q2',
        question: 'Which HTTP method is specifically meant for partially updating an existing resource?',
        options: ['GET', 'POST', 'PATCH', 'DELETE'],
        correctIndex: 2,
        explanation: '`PUT` replaces the full representation, while `PATCH` applies partial modifications to specific fields.'
      }
    ]
  },
  {
    id: 'be-auth-sec',
    title: '2. Authentication, Password Hashing, JWT, DB Integration & Security',
    topics: [
      'Authentication vs Authorization', 'Password hashing concepts',
      'Sessions and tokens', 'JWT fundamentals', 'Database integration',
      'Environment variables', 'API testing', 'Basic security'
    ],
    explanation: [
      {
        heading: 'AuthN vs AuthZ, Password Hashing & JWT',
        body: '• **Authentication (AuthN)** verifies *who you are* (login). **Authorization (AuthZ)** checks *what you are allowed to do* (e.g., admin vs student).\n• **Password Hashing**: NEVER store plain-text passwords and NEVER use reversible encryption or fast hashes like MD5/SHA-256 alone. Use a slow salted hash like **bcrypt** or **Argon2**. Salt adds random characters per user so identical passwords produce different hashes.\n• **Sessions vs JWT**: Sessions store a session ID in an HTTP-only cookie and lookup user state on the server. **JWT (JSON Web Token)** has three Base64Url parts (`Header.Payload.Signature`) signed by a server secret—never put passwords or secrets inside the JWT payload because anyone can decode Base64!',
        code: `// JWT structure:
// xxxxx.yyyyy.zzzzz  (Header . Payload . Signature)
// Payload contains non-sensitive claims like { "userId": 42, "role": "student", "exp": 1735000000 }`
      },
      {
        heading: 'Database Security, Env Variables & API Testing',
        body: '• **SQL Injection Prevention**: Always use parameterized queries (`db.query("SELECT * FROM users WHERE email = $1", [email])`), NEVER string concatenation (`"... WHERE email = \'" + email + "\'"`).\n• **Environment Variables**: Store DB URLs, JWT secrets, and API keys in `.env` (listed in `.gitignore`) and read via `process.env.JWT_SECRET` or `os.environ`.\n• **Basic Security**: Enable HTTPS, validate all incoming request bodies, configure CORS carefully, hash passwords, and test endpoints with Postman/Thunder Client/automated tests.',
        code: `// SAFE parameterized query:
db.execute("SELECT id, role FROM users WHERE email = ?", [userInputEmail]);`
      }
    ],
    mcqs: [
      {
        id: 'be-q3',
        question: 'Why should you NEVER store sensitive secrets (like a user’s password) inside a JWT payload?',
        options: [
          'JWT payloads are limited to 10 characters',
          'The JWT payload is only Base64Url-encoded, NOT encrypted—anyone with the token can read it',
          'JWTs are deleted on refresh',
          'Browsers reject JSON payloads'
        ],
        correctIndex: 1,
        explanation: 'A standard JWT is signed for tamper-resistance, not encrypted. Anyone can decode the middle payload section.'
      },
      {
        id: 'be-q4',
        question: 'What is the primary defense against SQL Injection?',
        options: [
          'Hiding the database table names in CSS',
          'Using parameterized queries / prepared statements',
          'Using GET instead of POST',
          'Minifying JavaScript'
        ],
        correctIndex: 1,
        explanation: 'Parameterized queries separate SQL syntax from user data so user input can never execute as SQL commands.'
      }
    ]
  },
  {
    id: 'be-git-devops',
    title: '3. Git & GitHub, Deployment, Cloud & DevOps Basics',
    topics: ['Git and GitHub', 'Deployment fundamentals', 'Cloud and DevOps basics'],
    explanation: [
      {
        heading: 'Git & GitHub Daily Workflow',
        body: 'Git tracks code history locally; GitHub hosts remote repositories for collaboration.\n• `git status` & `git diff`: inspect changes.\n• `git checkout -b feature/login`: work safely on a branch.\n• `git add . && git commit -m "Add login validation"`: save a snapshot.\n• `git pull origin main` & `git push -u origin feature/login`: sync and open a Pull Request (PR) for code review.',
        code: `git checkout -b fix/sql-query
git add app.py
git commit -m "Fix parameterized query in user lookup"
git push -u origin fix/sql-query`
      },
      {
        heading: 'Deployment, Cloud & DevOps Basics',
        body: '• **Deployment**: Moving code from `localhost` to a public server/cloud (e.g., Render, Railway, Vercel, AWS EC2/S3). Frontend static files often live on a CDN; backend APIs run behind a reverse proxy (like Nginx) handling HTTPS.\n• **DevOps Basics**: **CI/CD** (Continuous Integration / Continuous Deployment) automatically runs tests on every push (e.g., GitHub Actions) and deploys passing builds. **Docker** packages your app + dependencies into a reproducible container so "it works on my machine" becomes "it works everywhere".',
        code: `# Typical CI pipeline steps on git push:
# 1. Install dependencies -> 2. Run unit/API tests -> 3. Build -> 4. Deploy`
      }
    ],
    mcqs: [
      {
        id: 'be-q5',
        question: 'Which file ensures `.env` secrets and `node_modules/` are NOT uploaded to GitHub?',
        options: ['.gitconfig', '.gitignore', 'package.json', 'Dockerfile'],
        correctIndex: 1,
        explanation: '`.gitignore` lists file patterns that Git must never track or commit.'
      },
      {
        id: 'be-q6',
        question: 'What problem does CI (Continuous Integration) primarily solve?',
        options: [
          'It replaces databases',
          'It automatically builds and tests code changes on every commit/PR to catch regressions early',
          'It generates CSS styles',
          'It registers domain names'
        ],
        correctIndex: 1,
        explanation: 'CI automates testing and linting whenever developers push changes, preventing broken code from reaching main.'
      }
    ]
  }
];

export const BACKEND_EXERCISES = [
  {
    id: 'be-ex1',
    moduleId: 'be-arch-rest',
    track: 'backend',
    language: 'javascript',
    title: 'API Route Handler: Create Task Validation (POST)',
    difficulty: 'Beginner',
    fnName: 'handleCreateTask',
    problemStatement: 'Simulate an Express `POST /api/tasks` controller! Write `handleCreateTask(reqBody)` returning `{ status, body }`:\n• If `reqBody` is missing or `reqBody.title` (trimmed) is empty, return `{ status: 400, body: { error: "Title is required" } }`.\n• Otherwise return `{ status: 201, body: { title: trimmedTitle, done: Boolean(reqBody.done) } }`.',
    inputRequirements: 'Object `reqBody` (e.g. `{ title: " Study SQL ", done: false }`).',
    expectedOutput: 'Response object `{ status, body }`.',
    example: { input: '{ title: "  Revise Loops  " }', output: '{ status: 201, body: { title: "Revise Loops", done: false } }', explanation: 'Valid title returns 201 Created with trimmed title.' },
    constraints: ['Return 400 Bad Request for empty/whitespace-only titles.'],
    hints: [
      'Safely extract `const title = (reqBody && typeof reqBody.title === "string") ? reqBody.title.trim() : "";`.',
      'If `!title`, return `{ status: 400, body: { error: "Title is required" } }`.',
      'Otherwise return `{ status: 201, body: { title, done: Boolean(reqBody.done) } }`.'
    ],
    testCases: [
      { label: 'Valid POST payload', mode: 'function', args: [{ title: '  Revise Loops  ' }], inputDisplay: '{title: "  Revise Loops  "}', expected: { status: 201, body: { title: 'Revise Loops', done: false } } },
      { label: 'Whitespace-only title -> 400', mode: 'function', args: [{ title: '   ' }], inputDisplay: '{title: "   "}', expected: { status: 400, body: { error: 'Title is required' } } },
      { label: 'Missing body -> 400', mode: 'function', args: [null], inputDisplay: 'null', expected: { status: 400, body: { error: 'Title is required' } } }
    ],
    starterCode: `function handleCreateTask(reqBody) {\n  // Validate reqBody and return { status, body }\n}\n`,
    solutionCode: `function handleCreateTask(reqBody) {\n  const title = reqBody && typeof reqBody.title === "string" ? reqBody.title.trim() : "";\n  if (!title) {\n    return { status: 400, body: { error: "Title is required" } };\n  }\n  return {\n    status: 201,\n    body: { title, done: Boolean(reqBody.done) }\n  };\n}\n`,
    solutionExplanation: 'Server-side input validation must never trust client checks; returning `400` with a clear JSON error and `201` on creation follows REST conventions.',
    relatedConcepts: ['POST endpoint', 'HTTP 201 vs 400', 'Input validation']
  },
  {
    id: 'be-ex2',
    moduleId: 'be-auth-sec',
    track: 'backend',
    language: 'javascript',
    title: 'Authorization Middleware (401 vs 403)',
    difficulty: 'Intermediate',
    fnName: 'authorizeRequest',
    problemStatement: 'Simulate Express AuthZ middleware! Write `authorizeRequest(user, requiredRole)` returning:\n• `{ allowed: false, status: 401, message: "Authentication required" }` if `user` is `null`/`undefined` or has no `id`.\n• `{ allowed: false, status: 403, message: "Insufficient permissions" }` if `user.role !== requiredRole`.\n• `{ allowed: true, status: 200, message: "Access granted" }` if authorized.',
    inputRequirements: 'Object `user` (or `null`) and string `requiredRole`.',
    expectedOutput: 'Authorization decision object.',
    example: { input: '({ id: 7, role: "student" }, "admin")', output: '{ allowed: false, status: 403, message: "Insufficient permissions" }', explanation: 'Logged in, but wrong role.' },
    constraints: ['Distinguish 401 vs 403 accurately.'],
    hints: [
      'Check `if (!user || !user.id)` first -> 401.',
      'Check `if (user.role !== requiredRole)` next -> 403.',
      'Otherwise return 200 allowed.'
    ],
    testCases: [
      { label: 'Unauthenticated (null)', mode: 'function', args: [null, 'admin'], inputDisplay: 'null, "admin"', expected: { allowed: false, status: 401, message: 'Authentication required' } },
      { label: 'Wrong role -> 403', mode: 'function', args: [{ id: 7, role: 'student' }, 'admin'], inputDisplay: 'student -> admin route', expected: { allowed: false, status: 403, message: 'Insufficient permissions' } },
      { label: 'Authorized -> 200', mode: 'function', args: [{ id: 1, role: 'admin' }, 'admin'], inputDisplay: 'admin -> admin route', expected: { allowed: true, status: 200, message: 'Access granted' } }
    ],
    starterCode: `function authorizeRequest(user, requiredRole) {\n  // Check authentication (401) then authorization (403)\n}\n`,
    solutionCode: `function authorizeRequest(user, requiredRole) {\n  if (!user || !user.id) {\n    return { allowed: false, status: 401, message: "Authentication required" };\n  }\n  if (user.role !== requiredRole) {\n    return { allowed: false, status: 403, message: "Insufficient permissions" };\n  }\n  return { allowed: true, status: 200, message: "Access granted" };\n}\n`,
    solutionExplanation: 'Checking authentication before role authorization cleanly separates `401 Unauthorized` from `403 Forbidden`.',
    relatedConcepts: ['Middleware', '401 vs 403', 'RBAC']
  },
  {
    id: 'be-ex3',
    moduleId: 'be-arch-rest',
    track: 'backend',
    language: 'javascript',
    title: 'In-Memory CRUD API Router Simulation',
    difficulty: 'Advanced',
    fnName: 'runApiRequest',
    problemStatement: 'Implement a mini REST router `runApiRequest(db, method, id, body)` operating on a copy of array `db` (items `{ id, name }`).\n• `GET` with `id == null`: return `{ status: 200, data: db }`.\n• `GET` with `id`: return `{ status: 200, data: item }` or `{ status: 404, error: "Not found" }`.\n• `DELETE` with `id`: if found, return `{ status: 200, data: remainingItems }`; if not found, return `{ status: 404, error: "Not found" }`.',
    inputRequirements: 'Array `db`, string `method` (`"GET"` or `"DELETE"`), optional `id`, optional `body`.',
    expectedOutput: 'Status + data or error object.',
    example: { input: '([{id:1, name:"A"}], "GET", 1)', output: '{ status: 200, data: {id:1, name:"A"} }', explanation: 'Finds item 1.' },
    constraints: ['Do not mutate input db array.'],
    hints: [
      'Handle `GET` with `id == null` first.',
      'Use `.find(x => x.id === id)` for single item lookup.',
      'For `DELETE`, verify the item exists first; if not, return 404; else return `.filter(x => x.id !== id)`.'
    ],
    testCases: [
      { label: 'GET all', mode: 'function', args: [[{ id: 1, name: 'A' }], 'GET', null, null], inputDisplay: 'GET /items', expected: { status: 200, data: [{ id: 1, name: 'A' }] } },
      { label: 'GET missing id -> 404', mode: 'function', args: [[{ id: 1, name: 'A' }], 'GET', 99, null], inputDisplay: 'GET /items/99', expected: { status: 404, error: 'Not found' } },
      { label: 'DELETE existing -> 200', mode: 'function', args: [[{ id: 1, name: 'A' }, { id: 2, name: 'B' }], 'DELETE', 1, null], inputDisplay: 'DELETE /items/1', expected: { status: 200, data: [{ id: 2, name: 'B' }] } },
      { label: 'DELETE missing -> 404', mode: 'function', args: [[{ id: 1, name: 'A' }], 'DELETE', 5, null], inputDisplay: 'DELETE /items/5', expected: { status: 404, error: 'Not found' } }
    ],
    starterCode: `function runApiRequest(db, method, id, body) {\n  // Implement GET and DELETE handlers\n}\n`,
    solutionCode: `function runApiRequest(db, method, id, body) {\n  if (method === "GET") {\n    if (id == null) return { status: 200, data: [...db] };\n    const found = db.find((item) => item.id === id);\n    return found ? { status: 200, data: found } : { status: 404, error: "Not found" };\n  }\n  if (method === "DELETE") {\n    const exists = db.some((item) => item.id === id);\n    if (!exists) return { status: 404, error: "Not found" };\n    return { status: 200, data: db.filter((item) => item.id !== id) };\n  }\n  return { status: 405, error: "Method not allowed" };\n}\n`,
    solutionExplanation: 'Checking existence before deleting lets the API return an honest `404` rather than silently succeeding when an ID does not exist.',
    relatedConcepts: ['REST CRUD', 'HTTP 404', 'Immutability']
  }
];
