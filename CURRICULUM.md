# CodeQuest curriculum: noob → pro in 3–9 months

**Pace:** 20–30 minutes a day. The 9-month plan is the comfortable pace. If you do 45–60 minutes a day, you can compress it to about 4 months.
**The rule:** in lessons, you write the code. In your own projects, build the core yourself, then direct AI to extend it and check what it gives you.

## The 9-month plan

| Month | Focus | Realms | You can… | Build (core by hand, then extend with AI) |
| --- | --- | --- | --- | --- |
| 1 | Think like the computer, direct AI | Variable Village, Engine Room, Terminal Temple, Command Deck | write small JS functions from a blank file; explain the call stack and references | CLI quiz game in Node |
| 2 | Types & the event loop | Engine Room, Type Fortress | read and fix TS compile errors; predict async output | convert it to strict TypeScript |
| 3 | React and UI/UX | Component Kingdom, Pixel Observatory, Bug Bounty Bay | build a React + TS app from `npm create vite`; debug with DevTools | habit tracker (React + TS) |
| 4 | Python, SQL, Alembic | Serpent Swamp, Data Dungeon, Migration Mines | write JOINs and GROUP BYs from memory; explain and run Alembic upgrade/downgrade | FastAPI + SQLAlchemy API with 3 migrations |
| 5 | DSA I | Algorithm Arena | state the Big-O of your own code; solve easy problems in 20 min | 1 easy problem/day |
| 6 | Software design, servers & security | Algorithm Arena, Blueprint Room, Server Citadel, Security Stronghold | explain the request lifecycle; build an authenticated API | connect the React app to your API, with login |
| 7 | Shipping | Container Docks, Architect's Tower | Dockerize the app; run CI on every push | capstone part 1: docker compose + GitHub Actions |
| 8 | System design & AWS | Architect's Tower, Cloud Archipelago | whiteboard a URL shortener or news feed; deploy to AWS | capstone part 2: deploy to AWS |
| 9 | AI engineering | The AI Lab | build RAG, an agent loop and an MCP server; measure them with evals and add guardrails | capstone part 3: an AI study buddy with RAG over your notes |

## What's built (138 lessons, 163 runnable challenges, 83 animated visuals)

- **Power On** (How Computers & Code Work (no code yet)): What a Computer Actually Does · From Your Words to the CPU · Where JavaScript Lives (and Why It's Weird) · BOSS: Think Like the Computer
- **Variable Village** (JavaScript Fundamentals): Hello, Computer · Values: Text, Numbers, True/False · Variables: Labeled Boxes · Arrays: A List in One Box · Functions 1: Name It Once, Use It Anytime · Functions 2: Inputs (Parameters) · Functions 3: Outputs (return) · Template Literals: Easier Text · Control Flow Canyon · Array Armory: map, filter, reduce · Object Outpost & References · Remix: The Loot Report · BOSS: The Closure Hydra · Guild Tracker 1: A Quest List
- **Thinking Dojo** (Problem Solving & Programming Styles): How to Solve Any Coding Problem · Break It Down · Programming Styles: Three Ways to Cook · Functional Programming · Object-Oriented Programming · BOSS: Spot the Paradigm · Guild Tracker 2: Pure Functions
- **The Engine Room** (How Code Runs (CS Fundamentals)): What Is a Program, Really? · The Call Stack · Stack vs Heap: Where Data Lives · The Event Loop · BOSS: Bits, Bytes & 0.1 + 0.2
- **Terminal Temple** (Git & the Command Line): What a Commit Really Is
- **Command Deck** (Building With AI: Direct It, Check It, Own It): Your New Job: Director · Write a Spec, Not a Wish · Context: What the AI Can See · The Loop: Explore, Plan, Build, Check · Read AI Code Like a Detective · AI Traps: Fake Packages, Secrets, Sneaky Text · BOSS: Ship a Feature You Didn't Type
- **Shell Caverns** (The Command Line): The Shell: Folders, Paths, cd and ls · BOSS: Running Programs: npm, pip, PATH and env vars
- **Type Fortress** (TypeScript): Why Types? (Meet the Compiler) · Interfaces & Optional Fields · Unions & Narrowing · Generics · BOSS: The Result Type · Guild Tracker 3: Types and Difficulty
- **Signal Tower** (Async, HTTP & APIs): Promises: an IOU for a Value Later · async/await: Async Code That Reads Top to Bottom · HTTP: How the Browser Talks to Servers · fetch: Calling a Real(ish) API · When Things Go Wrong: Errors, Retries, Timeouts · Remix: Async Data Pipeline · BOSS: The Quest Board API Client · Guild Tracker 4: Load and Save over HTTP
- **Component Kingdom** (React + TypeScript): Components Are Just Functions · State & Re-rendering · Props & Lifting State Up · Effects & the Render Cycle · Loading Data: Loading, Error, Data · React 19: Forms With Less Code · BOSS: The Todo Dragon · Guild Tracker 5: The Quest Board
- **Pixel Observatory** (UI & UX Design): Where Do Eyes Go First? · Space Is a Design Tool · Colour People Can Read · Every Screen Has Four Faces · Forms People Can Finish · Think in Journeys, Not Screens · BOSS: Rescue the AI-Made Screen
- **Bug Bounty Bay** (Debugging & Testing): Bug Hunt: Read the Error, Fix the Code · Write Your Own Tests · Test-Driven Development: Red, Green, Refactor
- **Serpent Swamp** (Python): Python for JavaScript Devs · Lists, Dicts & Comprehensions · Classes & Dunder Methods · BOSS: The Log Parser
- **Data Dungeon** (SQL & Databases): What Is a Database? + SELECT · Changing Data: INSERT, UPDATE, DELETE · Aggregates & GROUP BY · JOINs: Connecting Tables · Indexes: Why Queries Are Fast (or Slow) · Transactions: All or Nothing · BOSS: The Leaderboard · Guild Tracker 6: A Real Table
- **Migration Mines** (Alembic & Database Migrations): Python Talks to the Database (sqlite3) · Guild Tracker 7: A Python Data Layer · Why Migrations Exist · Anatomy of an Alembic Revision · Write a Migration by Hand · BOSS: Build Your Own Alembic · Guild Tracker 8: Your First Migration
- **Algorithm Arena** (Data Structures & Algorithms): Big-O: Why Speed Matters · Hash Maps: The Swiss Army Knife · Stacks & Queues · Linked Lists: A Treasure Hunt of Pointers · Sorting: Bubble Sort to Merge Sort · Binary Search · Trees & Recursion · Graphs: Maps of Connections · Remix: Hash Map + Sorting + Big-O · BOSS: Escape the Maze (BFS)
- **Blueprint Room** (Software Design & Choosing Data Structures): Start With the Data · Which Data Structure? Ask What You Do Most · Split It So It Can Change · Make Mistakes Impossible · Trade-offs and the One-Page Design · BOSS: Design a Booking System
- **Server Citadel** (Servers, HTTP & APIs): What Happens When You Type a URL · Build a Router · Middleware: The Onion · BOSS: Auth & the Rate Limiter · Guild Tracker 9: The HTTP API
- **Security Stronghold** (Web Security): SQL Injection & XSS
- **Container Docks** (Docker, CI/CD & Deployment): Containers & Pipelines
- **Architect's Tower** (System Design): Scaling 101 · Caching · Databases at Scale · Queues & Async Work · Napkin Math: How Big Is It Really? · Design a News Feed · BOSS: Design a URL Shortener
- **Cloud Archipelago** (AWS & the Cloud): The Map: Core AWS Services · IAM: Who Can Do What · Serverless with Lambda · BOSS: Architect a Real App · Guild Tracker 10: Deploy as a Lambda
- **The AI Lab** (AI Engineering: LLMs, Embeddings, RAG, Agents): How LLMs Actually Work · Structured Outputs: Answers Your Code Can Use · Streaming: Words as They Arrive · Embeddings & Similarity · RAG From Scratch · Evals: Is It Good, or Does It Just Feel Good? · Tool Use & Agents · Build an MCP Server · Guardrails: Safe Even When Fooled · BOSS: Build a Mini Search Engine · Guild Tracker 11: Search My Quests · Guild Tracker 12: A Million Users

## Extras I added that you didn't list (and why)

| Addition | Why it matters for you |
| --- | --- |
| **Git & the terminal** | Every job uses it daily. Knowing what a commit *is* makes merges and rebases stop being scary. |
| **Debugging as a skill** | It's the biggest junior → mid jump, and exactly the muscle that relying on AI never builds. |
| **Testing** (Vitest, pytest, Playwright) | Confidence to change code; required on every serious team. |
| **Web security** | SQL injection, XSS, broken access control. Interviewers ask about it, and attackers exploit it. |
| **Docker & CI/CD** | "Works on my machine" → works everywhere. Ties Alembic, tests and AWS together. |
| **Linux / bash basics** | Servers run Linux; you'll SSH into things and read logs. |
| **Networking fundamentals** | DNS, TCP, HTTP, TLS. Half of "the site is down" bugs live here. |
| **Spaced repetition** | Without review, you forget about 70% within a week. Built into the app. |
| **"Explain it back" journal** | If you can't explain it simply, you don't understand it yet (Feynman). |
| **Monthly no-AI projects** | Lessons teach; projects make it stick. This is where you prove it to yourself. |
| **AI as a tutor, not a crutch** | Ask Claude "why", "what's a hint", or "review my code". Don't ask it "write it". |

## Still to build

These show as "coming soon" on each realm's page:

- **Power On:** What the internet actually is · Files, folders and the terminal · Reading an error message without panicking · How to search and read docs like a pro
- **Variable Village:** Destructuring, spread & rest · Promises & async/await · Error handling with try/catch · ES modules: import/export · The DOM & events · fetch() and talking to APIs · Classes & prototypes (how `this` really works)
- **Thinking Dojo:** Recursion: functions that call themselves · Reading other people's code · Naming things well · Rubber duck debugging · Composition vs inheritance
- **The Engine Room:** How the internet works: packets, IP, TCP · Processes vs threads (and why Node is single-threaded) · Character encoding: ASCII, Unicode, UTF-8 · How Git stores data (blobs, trees, commits) · Operating systems 101: files, memory, scheduling · Compilers deep dive: build a tiny tokenizer
- **Terminal Temple:** Branching workflows & pull requests · Resolving merge conflicts calmly · Interactive rebase & clean history · Bash essentials: pipes, grep, find, xargs · SSH keys & config
- **Command Deck:** Running several AI helpers at once · Turning a repeated task into a reusable skill · Working in a big codebase you did not write
- **Type Fortress:** Utility types: Partial, Pick, Omit, Record · Typing async code & API responses · Runtime validation with zod · tsconfig.json explained (strict mode!) · Type guards & assertion functions · keyof, typeof & mapped types
- **Component Kingdom:** Custom hooks: extract & reuse logic · React Query: caching server data · Context: avoiding prop drilling · useReducer for complex state · Performance: memo, useMemo, useCallback (and when NOT to) · Routing with React Router · Testing components with React Testing Library · Next.js & server components
- **Pixel Observatory:** Typography: choosing and pairing fonts · Motion that explains instead of decorating · Building a small design system · Dark mode done properly
- **Bug Bounty Bay:** Using the browser DevTools debugger · Debugging Python with pdb & breakpoints · Unit tests with Vitest & pytest · Mocking: when and when not to · Integration & end-to-end tests (Playwright) · Test-driven development kata
- **Serpent Swamp:** Virtual environments, pip & uv · Type hints & mypy · Exceptions & context managers (with) · Decorators (how @app.get works) · Generators & iterators · Build an API with FastAPI · Testing with pytest · SQLAlchemy ORM basics
- **Data Dungeon:** Transactions & ACID · Subqueries & CTEs (WITH) · Window functions: RANK, ROW_NUMBER, running totals · Normalization & schema design · PostgreSQL specifics: JSONB, arrays, EXPLAIN ANALYZE · ORMs: SQLAlchemy & Prisma — what SQL do they generate?
- **Migration Mines:** Autogenerate: what it catches and what it misses · Data migrations (backfilling rows safely) · Branches & merge heads in a team · Zero-downtime migrations: expand → migrate → contract · Running migrations in CI/CD & on deploy · Prisma Migrate & Drizzle: the same ideas in TypeScript
- **Algorithm Arena:** Heaps & priority queues · Dynamic programming · Two pointers & sliding window · Tries (how autocomplete works) · Interview patterns cheat sheet
- **Blueprint Room:** Design patterns worth knowing (and skipping) · Refactoring old code safely · Designing an API others will use
- **Server Citadel:** Build a real API: Express + TypeScript · Build a real API: FastAPI + Python · CORS explained (finally) · Caching headers & ETags · WebSockets & real-time · REST vs GraphQL vs tRPC · OAuth & "Sign in with Google" · Linux & the terminal for backend devs
- **Security Stronghold:** Passwords: hashing with bcrypt/argon2 · CSRF & SameSite cookies · CORS is not security · Secrets management · Dependency vulnerabilities & npm audit · Threat modeling your app
- **Container Docks:** Write a Dockerfile for a FastAPI app · docker compose: API + Postgres + Redis · GitHub Actions: lint, test, build · Environment variables & 12-factor apps · Blue/green & canary deploys · Kubernetes: what it is and when you need it
- **Architect's Tower:** Consistent hashing · CDNs & edge computing · Design a chat app (WebSockets at scale) · Microservices vs monolith (and the modular monolith) · Observability: logs, metrics, traces
- **Cloud Archipelago:** VPC networking: subnets, route tables, NAT · S3 deep dive: presigned URLs, lifecycle rules · DynamoDB single-table design · Infrastructure as Code with CDK (TypeScript) · Terraform basics · CloudWatch: logs, metrics & alarms · Cost control (don't get a $10k bill) · AWS Cloud Practitioner → Solutions Architect Associate prep
- **The AI Lab:** Build a real RAG app with pgvector · Fine-tuning vs RAG vs prompting · Agents that work together · Keeping AI costs down: caching and smaller models

## Ideas for future game features

- Weekly **boss raids** that mix topics ("fix this slow, insecure endpoint")
- **Code review mode**: find the bugs in someone else's PR
- **Speed runs**: re-solve old challenges against your own best time
- An optional **AI tutor** that only gives Socratic hints, never answers
