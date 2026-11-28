# Developer Practice Lab

An interactive, client-side Full Stack Developer learning and interview preparation platform designed specifically for BCA students and entry-level candidates.

## Features

- **Real In-Browser Code Execution (No Backend Required)**
  - **Python**: [Pyodide](https://pyodide.org/) (CPython compiled to WebAssembly) running inside a sandboxed Web Worker with a 5-second execution timeout.
  - **SQL**: [sql.js](https://sql.js.org/) (SQLite compiled to WebAssembly) running inside a Web Worker with pre-seeded sample databases and automated result comparison.
  - **JavaScript & Frontend**: Sandboxed Web Worker execution for JS algorithms/API handlers (with 3-second timeout) and `iframe[sandbox="allow-scripts"]` for live HTML/CSS/DOM mini-projects.
- **Comprehensive Curricula**
  - **Python (10 Modules)**: Fundamentals, Conditionals, Loops, Strings, Data Structures, Functions, Problem Solving, OOP, Advanced Python, and Interview Practice — each with explanations, syntax, 3+ worked examples, Beginner/Intermediate/Advanced coding exercises, MCQs, and a Module Assessment.
  - **SQL**: From `SELECT` and `WHERE` to `GROUP BY`, `HAVING`, `JOIN`s, Subqueries, Normalization, and interview queries.
  - **Frontend**: HTML5, CSS3, Modern JavaScript, and React concepts with live interactive mini-projects.
  - **Backend & Full Stack**: Client-server architecture, Node/Express fundamentals, REST APIs, CRUD, Auth/JWT, security, Git, and deployment, with simulated Express route coding challenges.
- **Timed Aptitude & Technical Written Tests**: Logical reasoning, numerical aptitude, pattern recognition, output prediction, debugging, DS, SQL, Web, and REST APIs.
- **Interview Preparation**: Technical Q&A bank, dynamic **Project Defence** question generator from your own project details, and **HR Interview** frameworks.
- **Patient Instructor Feedback & Mastery Tracking**: Progressive hints, beginner-friendly error explanations, edge-case testing, real `localStorage` persistence, daily streak, weak-topic detection, and revision queue.

## External Dependencies (CDNs)

Because this application runs 100% client-side without a backend server, it loads two open-source WebAssembly libraries from public CDNs on demand:

1. **Pyodide v0.27.4** (`https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js`) — In-browser Python runtime.
2. **sql.js v1.12.0** (`https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.12.0/sql-wasm.js` & `sql-wasm.wasm`) — In-browser SQLite database.

> **Note:** An active internet connection is required the first time you run Python or SQL exercises so the browser can download and cache the WebAssembly runtimes. JavaScript, HTML/CSS, MCQs, Aptitude Tests, and Interview Prep work completely offline once loaded. If a CDN fails to load, the app displays a clear error state with a retry button.

## How to Run Locally

Because the app uses standard ES Modules (`<script type="module">`) and Web Workers, browsers require it to be served over HTTP rather than opened directly via `file://`.

### Option 1: Using Python (Recommended)
```bash
cd /path/to/interviewer
python3 -m http.server 8080
```
Then open [http://localhost:8080](http://localhost:8080) in your browser.

### Option 2: Using Node.js
```bash
cd /path/to/interviewer
npx serve .
```

### Option 3: VS Code Live Server
Open the project folder in VS Code and click **Go Live** (Live Server extension).
