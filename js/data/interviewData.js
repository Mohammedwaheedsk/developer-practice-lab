export const TECHNICAL_INTERVIEW_QA = [
  // Python
  {
    id: 'int-py-1',
    category: 'Python',
    question: 'What is the difference between a list and a tuple in Python, and when would you choose each?',
    answer: 'A list (`[]`) is mutable—you can append, remove, or update items—while a tuple (`()`) is immutable once created. Choose a list for collections that grow or change (like shopping cart items), and a tuple for fixed records (like coordinates `(lat, lng)` or function multiple return values) because tuples are slightly faster and safe from accidental modification.',
    followUp: 'Can a tuple contain a mutable list inside it? (Yes, the tuple reference is fixed, though the inner list can still change.)'
  },
  {
    id: 'int-py-2',
    category: 'Python',
    question: 'Explain the difference between `is` and `==` in Python.',
    answer: '`==` checks **value equality** (do these two objects hold the same data?), whereas `is` checks **object identity** (do these two variables point to the exact same object in memory?). Always use `==` for numbers/strings/lists, and reserve `is` for `None` checks (`if result is None:`).',
    followUp: 'Why might `a = [1, 2]; b = [1, 2]; a is b` evaluate to False?'
  },
  // OOP
  {
    id: 'int-oop-1',
    category: 'OOP',
    question: 'Explain the four pillars of Object-Oriented Programming with a real-world example.',
    answer: '1) **Encapsulation**: Bundling data and validation inside a class (e.g., `BankAccount` hiding `__balance` behind `deposit()`/`withdraw()`). 2) **Inheritance**: `SavingsAccount` inheriting common fields from `BankAccount`. 3) **Polymorphism**: Different subclasses implementing `.calculate_interest()` differently behind the same method name. 4) **Abstraction**: Hiding complex internals and exposing simple methods like `.transfer()`.',
    followUp: 'What is the purpose of `super()` in inheritance?'
  },
  // SQL & Database
  {
    id: 'int-sql-1',
    category: 'SQL',
    question: 'What is the difference between INNER JOIN and LEFT JOIN?',
    answer: '`INNER JOIN` returns only rows that have matching keys in both tables. `LEFT JOIN` returns ALL rows from the left table, plus matching rows from the right table—and fills right columns with `NULL` if no match exists.',
    followUp: 'How would you use LEFT JOIN to find customers who have never placed an order?'
  },
  {
    id: 'int-db-1',
    category: 'Database',
    question: 'What are Primary Key, Foreign Key, and Database Normalization (1NF, 2NF, 3NF)?',
    answer: 'A **Primary Key** uniquely identifies each row (unique + not null). A **Foreign Key** links a column to another table’s Primary Key to enforce referential integrity. **Normalization** organizes tables to reduce duplicate data: 1NF (atomic values, no comma-separated lists in one cell), 2NF (full dependency on composite key), 3NF (no non-key column depending on another non-key column).',
    followUp: 'When might you intentionally denormalize a table? (For read-heavy analytics performance.)'
  },
  // JavaScript
  {
    id: 'int-js-1',
    category: 'JavaScript',
    question: 'What is the difference between `==` and `===`, and `let` vs `const`?',
    answer: '`===` is strict equality (compares value AND type without coercion), whereas `==` converts types first (`"5" == 5` is true). `const` prevents reassigning the variable binding (though object/array contents can still be mutated), whereas `let` allows reassignment. Both are block-scoped, unlike `var`.',
    followUp: 'How does `async/await` improve over raw `.then()` Promise chains?'
  },
  // React
  {
    id: 'int-react-1',
    category: 'React',
    question: 'Explain `useState` and `useEffect` in React.',
    answer: '`useState` gives a functional component local reactive state; calling its setter schedules a re-render. `useEffect` runs side effects (like fetching API data or setting up timers) after render—its dependency array controls whether it runs once on mount (`[]`) or whenever specific values change (`[id]`).',
    followUp: 'Why must you never mutate a state array directly with `.push()` in React?'
  },
  // Backend & API
  {
    id: 'int-api-1',
    category: 'API',
    question: 'What makes an API RESTful, and what is the difference between PUT and PATCH?',
    answer: 'A REST API treats data as resources identified by URLs (`/api/orders/12`), uses standard HTTP verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), returns meaningful HTTP status codes (`200`, `201`, `400`, `401`, `404`), and stays stateless across requests. `PUT` replaces the entire resource; `PATCH` updates only the sent fields.',
    followUp: 'What is the difference between HTTP 401 and 403?'
  },
  {
    id: 'int-be-1',
    category: 'Backend',
    question: 'How do you securely store user passwords and authenticate API requests?',
    answer: 'Never store plain-text passwords—hash them with a slow salted algorithm like **bcrypt** or **Argon2** before saving to the database. On login, compare the submitted password against the stored hash, then issue an HTTP-only session cookie or a signed **JWT** (kept out of untrusted URLs, with expiration `exp`, and secrets stored in `.env`).',
    followUp: 'Why is SHA-256 alone not recommended for password hashing?'
  }
];

export function generateProjectDefenceQuestions(profile) {
  const title = profile.title?.trim() || 'Your Academic / Personal Project';
  const stack = profile.stack?.trim() || 'your chosen tech stack';
  const db = profile.database?.trim() || 'your database';
  const auth = profile.auth?.trim() || 'your authentication flow';
  const apis = profile.apis?.trim() || 'your API endpoints';
  const hosting = profile.hosting?.trim() || 'your deployment environment';
  const challenge = profile.challenge?.trim() || 'a tricky bug or performance bottleneck';
  const purpose = profile.purpose?.trim() || 'the core user problem';
  const improvements = profile.improvements?.trim() || 'future scalability features';

  return [
    {
      area: '1. Project Purpose',
      question: `In 60 seconds, what problem does "${title}" solve (${purpose}), and who is the target user?`,
      framework: 'Problem → Solution → Target User → Key Outcome (keep it under 60 seconds, focus on user value first, not file names).'
    },
    {
      area: '2. Architecture',
      question: `Walk me through the end-to-end request flow in "${title}" from the moment a user clicks a button in the UI to the database and back.`,
      framework: 'Browser UI event → HTTP Request (method + JSON/payload) → Backend Route & Validation → Database Query → JSON Response + Status Code → UI state update.'
    },
    {
      area: '3. Technology Stack',
      question: `You built "${title}" with ${stack}. Why did you choose these technologies over alternatives?`,
      framework: 'Mention concrete trade-offs: development speed, ecosystem/libraries, team/BCA familiarity, relational vs document fit—never say "because a tutorial used it".'
    },
    {
      area: '4. Database Design',
      question: `Explain the tables or collections in ${db} for "${title}". What are your primary keys, foreign keys, and relationships (1:N or M:N)?`,
      framework: 'Name 2–3 core entities, state how they link (e.g. `user_id` FK), mention normalization/indexing, and explain how you prevented SQL injection.'
    },
    {
      area: '5. Authentication & Authorization',
      question: `How does "${title}" handle ${auth}? What stops User A from editing or deleting User B’s records?`,
      framework: 'Explain login verification (bcrypt hashing), token/session storage, middleware checking identity (401), AND ownership/role check (403).'
    },
    {
      area: '6. API Integrations',
      question: `Describe ${apis} in "${title}". How do you handle loading states, failed requests, and invalid input?`,
      framework: 'State endpoint structure, HTTP status codes (200/201/400/404/500), client `try/catch` + error UI, and server-side schema validation.'
    },
    {
      area: '7. Hosting & Deployment',
      question: `How is "${title}" hosted/deployed (${hosting}), and how are environment variables like database URLs or secrets managed?`,
      framework: 'Explain build/start commands, `.env` kept out of Git via `.gitignore`, CORS configuration between frontend and backend URLs, and HTTPS.'
    },
    {
      area: '8. Security',
      question: `If a security reviewer audited "${title}" tomorrow, what protections already exist and what would you harden next?`,
      framework: 'Cover parameterized queries (SQLi), escaping/React JSX (XSS), password hashing, secret management, input validation, and rate limiting.'
    },
    {
      area: '9. Technical Challenges',
      question: `Tell me about the hardest bug or blocker you faced in "${title}" (such as ${challenge}). How did you debug and fix it?`,
      framework: 'Use Situation → Root Cause Investigation (logs, Network tab, reproducing) → Fix Applied → What you learned.'
    },
    {
      area: '10. Future Improvements',
      question: `If you had 2 more weeks to improve "${title}" (beyond ${improvements}), what would you build or refactor first?`,
      framework: 'Prioritize practical engineering improvements: automated unit/API tests, pagination, caching, accessibility audit, or CI/CD pipeline.'
    }
  ];
}

export const HR_INTERVIEW_TOPICS = [
  {
    id: 'hr-1',
    question: 'Tell me about yourself.',
    structure: 'Present (BCA background & core skills) → Practice/Projects (1–2 real projects built with Python/SQL/Web) → Future (why you want an entry-level Full Stack role here). Keep it 60–90 seconds.',
    sample: '“I am a final-year BCA student with a strong foundation in Python, SQL, and web development (HTML, CSS, JavaScript). Over the past few months I built full-stack practice projects involving REST APIs and relational databases, and strengthened my problem-solving through daily coding exercises. I am looking for an entry-level Full Stack Developer role where I can contribute clean code and learn production engineering practices.”',
    criteria: ['Clear structure (no life story from school)', 'Mentions concrete stack & project', 'Confident, concise under 90 seconds']
  },
  {
    id: 'hr-2',
    question: 'Why should we hire you?',
    structure: 'Connect 2–3 strengths directly to the job description + proof from your projects/learning consistency.',
    sample: '“First, I have practical hands-on fundamentals across the full stack—Python backend logic, SQL queries, and JavaScript UIs—not just textbook theory. Second, I debug systematically and test edge cases. Third, I learn fast and stay consistent, which helps me ramp up quickly on a new codebase.”',
    criteria: ['Evidence-backed rather than generic buzzwords', 'Shows adaptability and ownership']
  },
  {
    id: 'hr-3',
    question: 'What are your strengths and weaknesses?',
    structure: 'Strength: pick a real engineering habit with a quick example. Weakness: pick a genuine non-fatal growth area AND the concrete steps you are taking to improve it.',
    sample: '“My strength is breaking problems into small testable steps before coding. A weakness I noticed earlier was spending too long polishing UI details before finishing core edge-case tests; I now follow a strict checklist—requirements and edge cases first, styling second.”',
    criteria: ['Avoid fake weaknesses ("I work too hard")', 'Always pair weakness with active improvement']
  },
  {
    id: 'hr-4',
    question: 'Why do you want to join our company?',
    structure: 'Product/Tech Stack observation + Learning opportunity + Cultural alignment.',
    sample: '“I researched your engineering stack and products, and I like how your team builds user-facing web tools backed by reliable APIs. As a BCA graduate starting my career, joining a team with code reviews and real production traffic is the exact environment where I want to grow.”',
    criteria: ['Shows you researched the company', 'Focuses on contribution and mutual fit']
  },
  {
    id: 'hr-5',
    question: 'Tell me about a time you worked in a team.',
    structure: 'STAR Method: Situation → Task → Action (how you communicated/divided work/used Git) → Result.',
    sample: '“During our college mini-project, three of us built a student portal. I handled the database schema and API routes while teammates built the UI. When merge conflicts slowed us down, I suggested feature branches and daily 10-minute syncs, which helped us integrate smoothly two days before submission.”',
    criteria: ['Shows collaboration without blaming teammates', 'Highlights communication & conflict resolution']
  },
  {
    id: 'hr-6',
    question: 'How do you handle challenges, pressure, or getting stuck on a bug?',
    structure: 'Stay calm → Isolate/reproduce → Check docs/logs/rubber-duck → Ask targeted question with what you already tried.',
    sample: '“When stuck, I first reproduce the exact failing case with a minimal input, inspect console/server logs, and check assumptions line by line. If I am still blocked after 30–40 minutes, I document what I tried and ask a mentor or teammate with specific details.”',
    criteria: ['Demonstrates methodical debugging', 'Balanced independence + knowing when to ask']
  },
  {
    id: 'hr-7',
    question: 'Where do you see yourself in 2–3 years (Career Goals)?',
    structure: 'Short-term (master codebase & ship reliable features) → Medium-term (become a dependable Full Stack engineer mentoring newcomers).',
    sample: '“In the first year, I want to become fully reliable at shipping tested frontend and backend tickets and learning from senior code reviews. Over 2–3 years, I aim to grow into a strong Full Stack Developer capable of designing database schemas and APIs end-to-end.”',
    criteria: ['Realistic, growth-oriented, aligned with staying and contributing']
  },
  {
    id: 'hr-8',
    question: 'What are your salary expectations?',
    structure: 'For freshers: express flexibility, focus on role fit, and state market-aligned entry-level standard if pressed.',
    sample: '“As an entry-level developer, my primary focus is finding the right team where I can contribute and grow rapidly. I am open to your standard fresher compensation structure aligned with the role and market range.”',
    criteria: ['Polite and professional', 'Avoid quoting unrealistic numbers or sounding unprepared']
  }
];
