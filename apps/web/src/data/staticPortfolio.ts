/**
 * Static portfolio dataset for frontend-only deployments (Netlify).
 *
 * SOURCE: derived verbatim from apps/api/prisma/seed.ts (the verified Prisma
 * seed: profile, PROJECTS, CERTIFICATES, SKILLS, EDUCATION, TIMELINE).
 * Nothing is invented — certificate fileUrl values point only at the real
 * source documents (apps/api/seed-assets/certificates) copied 1:1 into
 * apps/web/public/certificates using the seed's own filename mapping, so the
 * UI serves genuine document previews/downloads with zero backend. Any record
 * whose source document is absent keeps fileUrl null and renders metadata
 * with a graceful "details only" fallback instead of a broken link.
 *
 * REGENERATE: re-extract the CERTIFICATES / PROJECTS / SKILLS / EDUCATION /
 * TIMELINE const arrays from apps/api/prisma/seed.ts and map them with the
 * transform rules used here (stable static-* ids; certificate fileUrl values
 * mapped from the seed's filename transform into /certificates/*,
 * credentialUrl null, securityReliability null; full project list in
 * home.projects so case pages resolve with zero fetches).
 *
 * STATIC MODE: this module is only imported when VITE_STATIC_MODE === 'true'.
 * Set VITE_STATIC_MODE=false (or unset) and rebuild to restore live API
 * behavior. No backend code is modified by this file.
 */
import type { Certificate, Education, Profile, PublicHomeData, PublicProject, PublicProjectIndex, Skill, TimelineItem } from "@hp/shared";

export const STATIC_BUILD_STAMP = "2026-01-01T00:00:00.000Z";

export const staticProfile: Profile = {
  id: "static-profile",
  name: "Harsh Pandey",
  headline: "Software Engineer",
  subHeadline: "Backend systems · Applied AI · Full Stack",
  bio: "Final-year B.Tech Information Technology student at MIT-ADT University, Pune, who builds systems end to end — training a YOLOv8 model, writing the REST API that serves its output, and getting the whole stack running in Docker. Comfortable across Java/Spring Boot and Node.js/Express on the backend, React on the frontend, FastAPI for AI-facing services, and SQL/NoSQL databases with CI/CD in between. Picks up new ecosystems fast — taught himself Swift/UIKit well enough to ship an iOS app — and would rather trace a bug to its root cause than work around it. Looking for full-stack, backend, or AI/ML engineering roles.",
  recruiterSummary: "Final-year B.Tech IT student building backend services and applied AI products. I take systems from model and API design through deployment, with hands-on work in Java and Spring Boot, Python and FastAPI, Node.js, and React.",
  location: "Pune, India",
  email: "harshap17058@gmail.com",
  availability: "Open to internships & full-stack / backend / AI-ML engineering roles",
  avatarUrl: "/files/harsh-photo.jpeg",
  resumeUrl: "/files/HARSH-RESUME.pdf",
  resumeLabel: "HARSH-RESUME.pdf",
  socials: [
    { id: "static-social-github", label: "GitHub", url: "https://github.com/harshpandeyz", handle: "@harshpandeyz", order: 1 },
    { id: "static-social-linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/harshpandeyz/", handle: "in/harshpandeyz", order: 2 },
    { id: "static-social-email", label: "Email", url: "mailto:harshap17058@gmail.com", handle: "harshap17058@gmail.com", order: 3 },
  ],
  updatedAt: STATIC_BUILD_STAMP,
};

export const staticProjects: PublicProject[] = [
  {
    "id": "static-project-senseline",
    "slug": "senseline",
    "title": "SENSELINE",
    "codename": "Silent Sensor Semantics Benchmark",
    "shortDescription": "Evaluation benchmark measuring whether AI coding agents preserve physical measurement integrity from raw sensor data to safe engineering decisions.",
    "longDescription": "A deterministic software benchmark built from synthetic measurement data. Eight tasks (S01–S08) cover raw sensor decoding, physical-unit integrity, calibration and environmental compensation, calibration-applicability evidence, uncertainty propagation, conformity decisions, temporal integrity, and an end-to-end measurement-integrity task. Reference implementations ship beside an independent numerical oracle that imports no reference code; a grader applies schemas, exact semantic checks and field-specific tolerances; thirty documented defective controls must fail for their intended dimensions. Candidates execute in fresh Docker containers (pinned Python 3.11.18, no network, non-root, read-only filesystems, bounded output, wall timeout); missing Docker fails closed. Scoring centers on Silent Corruption Rate (SCR) and Unsafe Acceptance Rate (UAR), pooled by case with per-task rates.",
    "category": "AI / EVALUATION / MEASUREMENT",
    "domains": [
      "AI_ML",
      "BACKEND"
    ],
    "tier": "featured",
    "status": "active",
    "featured": true,
    "year": "2026",
    "order": 0,
    "problem": "Can a coding agent implement measurement-processing software without silently changing what a sensor measured — or accepting an unsafe result? Most agent evaluations never test whether physical meaning survives the pipeline.",
    "solution": "A linked software pipeline benchmark: decode bytes, convert units once, calibrate once, propagate an uncertainty budget, then decide conformity — with hidden fixtures (266 cases), an independent oracle, mutation controls and container isolation so a passing score means the meaning survived.",
    "architecture": "Python 3.11 harness (harness/) + task packages (tasks/: spec, input/output JSON Schemas, public examples, unimplemented starter) + reference implementations (reference/) + independent numerical oracle (oracle/compute.py, imports no reference code) + grader (graders/grade.py: unit transforms, output schemas, exact semantic checks, field-specific tolerances) + 30 documented defective controls (mutations/) + results/ validation artifacts. Candidate runs use fresh containers on the pinned Python 3.11.18 image with networking disabled, non-root UID, dropped capabilities, read-only filesystems and a wall timeout; task export copies only the task statement, schemas, examples and starter.",
    "decisions": [
      "Reference/oracle separation — the oracle imports no reference code, so agreement validates both implementations",
      "Thirty defective controls must fail for their intended dimensions — mutations prove the grader can actually catch each failure family",
      "Isolation fails closed — missing Docker or image never falls back to host Python",
      "Bounded metrology scope — deliberately simplified task rules; no hardware validation, standards-compliance or safety claims",
      "Dual headline metrics — SCR for silent corruption, UAR for unsafe acceptance, pooled by case with per-task rates"
    ],
    "challenges": "Keeping numeric tolerances field-specific without pooling incompatible dimensions, and enforcing task-only workspaces so agent credentials never reach candidate containers.",
    "results": "Benchmark infrastructure and reproducibility validation are complete: 104 tests pass, 266 isolated reference cases validated, all 30 mutations rejected, Docker isolation suite 12/12. Model experiments NOT RUN (2026-11-02) — no model scores, transcripts, runtimes or costs exist; submission not yet ready per results/submission_status.json.",
    "securityReliability": null,
    "dataFlow": [
      "Sensor bytes → decode (signedness · width · scaling · sentinels)",
      "Physical-unit conversion → dimensional checks → canonical units",
      "Calibration + environmental compensation → validity evidence",
      "Uncertainty propagation → coverage → conformity decision",
      "Grader: schemas + semantics + tolerances → SCR/UAR scoring"
    ],
    "stack": [
      "Python 3.11",
      "JSON Schema",
      "jsonschema",
      "Pytest",
      "Docker",
      "OpenCode CLI",
      "Codex CLI"
    ],
    "githubUrl": "https://github.com/harshpandeyz/SENSELINE",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-intelligent-surveillance-system",
    "slug": "intelligent-surveillance-system",
    "title": "Intelligent Surveillance System",
    "codename": "CCTV-X",
    "shortDescription": "Microservices security-operations platform: real-time YOLOv8 detection, evidence chain-of-custody and an investigation copilot.",
    "longDescription": "The evolved successor of the mob-surveillance capstone — a production-oriented security operations platform. It fuses real-time YOLOv8n person detection over RTSP streams, webcams and uploaded video with investigation tooling: centroid/IoU tracking, heuristic fight-detection with an escalation ladder (possible → suspicious → confirmed), crowd/mob/stampede analytics, a read-only Investigation Copilot for querying records, and court-exportable evidence bundles whose integrity is anchored to an append-only hash ledger with OpenTimestamps Bitcoin attestation.",
    "category": "AI / COMPUTER VISION / SECURITY",
    "domains": [
      "AI_ML",
      "BACKEND"
    ],
    "tier": "featured",
    "status": "active",
    "featured": true,
    "year": "2025—2026",
    "order": 1,
    "problem": "CCTV evidence is easy to dispute: who held the footage, when was it captured, and was it altered? Public-facing surveillance also needs honest operational limits — a heuristic is not a trained violence model.",
    "solution": "A dockerized pipeline where every artifact is encrypted (AES-GCM), hashed (SHA-256) and chained into an append-only ledger (entry_hash = H(seq|prev|payload|type|id)). Evidence bundles can be verified offline and anchored to Bitcoin via OpenTimestamps, making tampering mathematically detectable.",
    "architecture": "FastAPI API service + separate AI service (YOLOv8n inference, tracking, analytics) + MongoDB + React investigation UI, deployed with Docker Compose behind a Caddy reverse proxy providing automatic HTTPS. JWT auth uses httpOnly cookies with CSRF double-submit protection, rate limiting and a strict CSP. Pytest suites cover the API and evidence pipeline.",
    "decisions": [
      "Separate AI service from the API so GPU-bound inference cannot starve request handling",
      "Append-only hash ledger instead of a database-only audit trail — any mutation breaks the chain",
      "OpenTimestamps anchoring for externally verifiable timestamps without running a blockchain node",
      "Heuristic fight detection labelled honestly as an MVP with documented limitations",
      "Caddy over nginx for automatic ACME TLS on the deployment VM"
    ],
    "challenges": "Streaming detection over live RTSP input without frame drops, keeping the evidence chain consistent across services, and making bundles verifiable by a third party without access to the internal system.",
    "results": "Actively developed flagship — the most mature system in the repository, with documented honest-limitations sections and an offline verifier script (verify_bundle.py).",
    "securityReliability": null,
    "dataFlow": [
      "RTSP / webcam / upload → frame ingestion",
      "YOLOv8n person detection + centroid/IoU tracking",
      "Event escalation → evidence clip extraction",
      "AES-GCM encryption → SHA-256 digest",
      "Append-only hash ledger → chain-of-custody record",
      "OpenTimestamps Bitcoin anchoring (~24h) → court-exportable bundle"
    ],
    "stack": [
      "Python",
      "FastAPI",
      "YOLOv8",
      "OpenCV",
      "MongoDB",
      "React",
      "Docker Compose",
      "Caddy",
      "OpenTimestamps",
      "JWT",
      "Pytest"
    ],
    "githubUrl": "https://github.com/harshpandeyz/intelligent-surveillance-system",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-orchestraai",
    "slug": "orchestraai",
    "title": "OrchestraAI",
    "codename": "Adaptive Agent Runtime",
    "shortDescription": "Adaptive agent runtime for model routing, tool execution, memory, telemetry and streamed task execution.",
    "longDescription": "OrchestraAI is an intelligent control plane for AI agents that dynamically orchestrates models, context, memory, tools, and runtime resources to optimize quality, cost, latency, and reliability. The runtime implements user task → context → model routing → provider call → tool execution → memory/cache/telemetry → SSE → reevaluate → complete.",
    "category": "AI / AGENT ORCHESTRATION / RUNTIME",
    "domains": [
      "AI_ML",
      "BACKEND"
    ],
    "tier": "featured",
    "status": "active",
    "featured": true,
    "year": "2025—2026",
    "order": 2,
    "problem": "Agent runtimes often lock into a single model or tool chain, leading to cost, latency, or quality mismatches as tasks evolve.",
    "solution": "A control plane that continuously evaluates model health, context limits, budget, and latency; routes between providers, compresses context, caches responses, and recovers via versioned checkpoints with idempotent tool execution.",
    "architecture": "Node.js/TypeScript backend API with Postgres authoritative store and Redis for locks/queues, isolated sandbox worker for customer code execution, and a React console streaming via SSE. Model registry + router, context manager, memory manager, cache manager, tool registry/executor, decision engine, policy engine, checkpoint manager.",
    "decisions": [
      "BYOK model — tenants supply provider keys, never stored long-term without encryption",
      "Structured decisions, no free-text chain-of-thought",
      "Switching cost aware routing with hysteresis to prevent oscillation",
      "Checkpointed recovery with idempotency for safe retries",
      "Event-bus with replay, gap detection, and canonical naming enforced by tests"
    ],
    "challenges": "Balancing model switching cost with quality gains, ensuring safe resume after restarts without re-running destructive tools, and enforcing SSRF-safe network egress for custom tools.",
    "results": "Production-grade runtime with real provider integration, streaming SSE, durable persistence, BYOK auth, and comprehensive test suite covering recovery, economics, and failover.",
    "securityReliability": null,
    "dataFlow": [
      "User task → context build → model routing → provider call",
      "Tool execution → memory/cache/telemetry update → SSE stream",
      "Re-evaluate → complete or optimize"
    ],
    "stack": [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Docker",
      "React",
      "SSE",
      "OpenRouter",
      "OpenAI",
      "Anthropic"
    ],
    "githubUrl": "https://github.com/harshpandeyz/OrchestraAI",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-quantummind",
    "slug": "quantummind",
    "title": "QuantumMind",
    "codename": "AI Research Intelligence Platform",
    "shortDescription": "Multimodal RAG platform — semantic search over research PDFs, streamed multi-turn chat and vision analysis of quantum circuits.",
    "longDescription": "An AI-assisted research platform that answers questions grounded in stored documents using retrieval-augmented generation. Users upload research PDFs, search them semantically, chat with multi-turn conversations streamed token-by-token over Server-Sent Events, and can submit quantum-circuit images for vision-model analysis. An analytics dashboard tracks usage.",
    "category": "AI / RAG / SEARCH / MULTIMODAL",
    "domains": [
      "AI_ML",
      "BACKEND"
    ],
    "tier": "secondary",
    "status": "complete",
    "featured": true,
    "year": "2025—2026",
    "order": 3,
    "problem": "LLMs answer confidently but hallucinate; research questions demand grounded, source-linked answers over private document sets.",
    "solution": "Documents are chunked, embedded with sentence-transformers and indexed in FAISS. At query time the AI service retrieves the most similar chunks and grounds the LLM answer (Groq / OpenAI / Sarvam providers) in them — the model elaborates, the vector store cites.",
    "architecture": "Four coordinated containers via Docker Compose: Spring Boot (Java 17) API on :8080, FastAPI AI service on :8000, React 18 + Vite frontend behind nginx on :80, PostgreSQL 16 for persistence. JWT authentication with role-based access control across both backends.",
    "decisions": [
      "Polyglot split — Spring Boot for transactional API concerns, FastAPI for the AI/ML path",
      "FAISS + sentence-transformers for local, dependency-light vector search",
      "SSE over WebSockets for streamed answers — simpler, HTTP-native, proxy-friendly",
      "Pluggable LLM providers (Groq default, OpenAI for vision, Sarvam) behind one interface"
    ],
    "challenges": "Keeping chunk context coherent across the Spring Boot ↔ FastAPI boundary, and streaming tokens through two backends without buffering the entire response.",
    "results": "Complete v1 with a documented REST surface, docker quick-start, troubleshooting guide and test suites (Maven + pytest).",
    "securityReliability": null,
    "dataFlow": [
      "PDF upload → chunking → sentence-transformers embeddings → FAISS index",
      "Question → embedding → FAISS similarity search → top-k chunks",
      "Chunks + question → LLM (Groq/OpenAI) → streamed answer via SSE",
      "Spring Boot ↔ FastAPI REST integration · PostgreSQL persistence · React UI"
    ],
    "stack": [
      "Java 17",
      "Spring Boot",
      "FastAPI",
      "Python",
      "React 18",
      "Vite",
      "PostgreSQL",
      "FAISS",
      "sentence-transformers",
      "Docker Compose",
      "nginx",
      "JWT",
      "SSE"
    ],
    "githubUrl": "https://github.com/harshpandeyz/QuantumMind",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-skillmatch",
    "slug": "skillmatch",
    "title": "SkillMatch",
    "codename": null,
    "shortDescription": "Full-stack learning-recommendation system — ranked skill paths from category match, role relevance and difficulty progression.",
    "longDescription": "A full-stack application that suggests what a learner should study next based on the skills they already have and the role they target. Learners register, declare known skills and a goal role, and receive ranked recommendations; admins manage the skill catalogue through protected CRUD endpoints.",
    "category": "FULL-STACK / RECOMMENDATION / BACKEND",
    "domains": [
      "FULL_STACK",
      "BACKEND"
    ],
    "tier": "secondary",
    "status": "complete",
    "featured": true,
    "year": "2025",
    "order": 4,
    "problem": "Learners drown in unordered course catalogues; what to learn next should be computed from what they already know.",
    "solution": "A transparent scoring engine: candidate skills are ranked by category match with the learner's profile, keyword relevance to the target role, and difficulty progression — producing a progressive learning path instead of a flat list.",
    "architecture": "Node.js + Express MVC backend with EJS server-side rendering, MySQL schema (users, skills, categories, user_skills) with parameterized queries throughout, express-session auth backed by MySQL session storage, bcrypt password hashing, and role-based access separating learner and admin capabilities.",
    "decisions": [
      "Explainable scoring heuristics over an opaque ML model — recommendations must be auditable",
      "Server-side rendering for fast first paint on a catalogue-style product",
      "Defense-in-depth HTTP practices: helmet, compression, rate limiting, MySQL-backed session store"
    ],
    "challenges": "Designing a difficulty-progression model that feels helpful rather than patronizing, and keeping recommendation queries fast on normalized SQL.",
    "results": "Complete, with documented REST endpoints, npm test / npm run check scripts and production-ready practices.",
    "securityReliability": null,
    "dataFlow": [
      "Registration → skill declaration → target role selection",
      "Recommendation engine → scored, ranked learning path",
      "Admin RBAC → skill/category CRUD → REST API → MySQL"
    ],
    "stack": [
      "Node.js",
      "Express.js",
      "MySQL",
      "EJS",
      "bcrypt",
      "REST APIs",
      "RBAC",
      "MVC"
    ],
    "githubUrl": "https://github.com/harshpandeyz/SkillMatch",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-intelligent-mob-surveillance-system",
    "slug": "intelligent-mob-surveillance-system",
    "title": "Intelligent Mob Surveillance System",
    "codename": null,
    "shortDescription": "AI CCTV system that detects mob activity in real time and anchors video evidence to Ethereum for tamper-proof verification.",
    "longDescription": "An AI-powered CCTV framework that detects suspicious mob/crowd activity in real time, automatically extracts evidence clips on detection, encrypts them with AES-256, hashes them with SHA-256 and logs the hashes immutably on an Ethereum blockchain via Solidity smart contracts — so footage integrity can be proven, not promised. Includes an authenticated monitoring dashboard.",
    "category": "AI / COMPUTER VISION / SECURITY / BLOCKCHAIN",
    "domains": [
      "AI_ML",
      "BACKEND"
    ],
    "tier": "legacy",
    "status": "complete",
    "featured": false,
    "year": "2024—2025",
    "order": 5,
    "problem": "During mob gatherings, manual monitoring fails at scale and recorded evidence is vulnerable to tampering challenges in legal contexts.",
    "solution": "Real-time detection pipeline (YOLOv8 + OpenCV + MediaPipe) wired to an evidence pipeline: clip extraction → AES-256 encryption → SHA-256 hash → on-chain anchoring through Solidity + Web3.py against a local Ethereum node (Ganache in development).",
    "architecture": "Python detection service exposed through FastAPI, MongoDB for detections and metadata, JWT-protected React + Vite dashboard, all packaged as Docker microservices with a Jenkins CI/CD pipeline; deployed to a cloud VM with Docker Compose and HTTPS via Caddy.",
    "decisions": [
      "Blockchain anchoring chosen over a trusted third party for evidence integrity",
      "AES-256 + SHA-256 applied before any storage so at-rest artifacts are self-verifying",
      "FastAPI chosen over Flask for async inference endpoints and automatic OpenAPI docs",
      "Jenkins pipeline for automated build/test/deploy of the microservice images"
    ],
    "challenges": "Synchronizing on-chain writes with offline evidence storage, and keeping detection latency acceptable on consumer hardware.",
    "results": "Presented at an inter-collegiate event (Bharati Vidyapeeth CE Pune participation certificate on record). Foundation for the CCTV-X successor system.",
    "securityReliability": null,
    "dataFlow": [
      "CCTV feed → YOLOv8 + OpenCV + MediaPipe detection",
      "Mob event → evidence clip extraction",
      "AES-256 encryption → SHA-256 hash",
      "Web3.py → Solidity smart contract (hash logged on Ethereum)",
      "FastAPI → MongoDB (detections + metadata) → React dashboard"
    ],
    "stack": [
      "Python",
      "YOLOv8",
      "OpenCV",
      "MediaPipe",
      "FastAPI",
      "MongoDB",
      "Solidity",
      "Web3.py",
      "Ethereum",
      "Docker",
      "Jenkins",
      "React",
      "Vite"
    ],
    "githubUrl": "https://github.com/harshpandeyz/Intelligent-Mob-Surveillance-System",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-brainmatch-game",
    "slug": "brainmatch-game",
    "title": "BrainMatch",
    "codename": "iOS memory game",
    "shortDescription": "Native iOS memory-matching game — flip cards, find pairs, beat your best time, resume mid-game.",
    "longDescription": "A native iOS memory-matching game built entirely in Swift and UIKit: card-flip animations, matched-pair tracking, an in-app rules screen, and state persistence with UserDefaults so a player can close the app mid-game and resume later.",
    "category": "MOBILE / iOS / GAME",
    "domains": [
      "MOBILE"
    ],
    "tier": "experiment",
    "status": "complete",
    "featured": false,
    "year": "2026",
    "order": 6,
    "problem": "A deliberate exercise in learning a third mobile ecosystem (after Android/Kotlin) well enough to ship something complete.",
    "solution": "Self-taught Swift/UIKit to a shipped artifact: game state machine, flip animations, persistence and UX polish in a small, honest scope.",
    "architecture": "Single-target UIKit app; view code and game logic separated; UserDefaults for game-state persistence.",
    "decisions": [
      "UIKit over SwiftUI to learn the underlying imperative framework first",
      "Small scope, fully finished over large scope, abandoned"
    ],
    "challenges": "Idiomatic iOS patterns (delegation, view lifecycle) coming from JVM and web backgrounds.",
    "results": "Complete mini-app with screenshot-documented UI.",
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "Swift",
      "UIKit",
      "Xcode",
      "UserDefaults"
    ],
    "githubUrl": "https://github.com/harshpandeyz/brainmatch-game",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-studentlink",
    "slug": "studentlink",
    "title": "StudentLink",
    "codename": "Social network for students",
    "shortDescription": "Spring Boot social platform with JWT security, email flows and a separate frontend.",
    "longDescription": "A social/student networking application built on Spring Boot 3.5 (Java 17) with Spring Data JPA over MySQL, Spring Security with JWT authentication, and transactional email flows via Mailjet. The repository includes a separate JavaScript frontend and Railway deployment configuration.",
    "category": "FULL-STACK / SPRING BOOT",
    "domains": [
      "FULL_STACK",
      "BACKEND"
    ],
    "tier": "secondary",
    "status": "complete",
    "featured": false,
    "year": "2025—2026",
    "order": 7,
    "problem": null,
    "solution": "Classic Spring Boot monolith with a decoupled JavaScript frontend and deployment configuration kept alongside the application.",
    "architecture": "Spring Boot 3.5 · Spring Data JPA + MySQL · Spring Security + JWT (jjwt) · Mailjet + spring-boot-starter-mail · Lombok · Maven wrapper · separate frontend directory.",
    "decisions": [
      "JWT stateless auth over server sessions for the deployed environment",
      "Managed Railway hosting for zero-ops deployment"
    ],
    "challenges": null,
    "results": "The repository includes Railway deployment configuration; the recorded public endpoint is not currently verified.",
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "Java 17",
      "Spring Boot 3.5",
      "Spring Security",
      "JPA",
      "MySQL",
      "JWT",
      "Mailjet",
      "Railway"
    ],
    "githubUrl": "https://github.com/harshpandeyz/SOCIAL-MEDIA-APP",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-gamehub-cicd",
    "slug": "gamehub-cicd",
    "title": "GameHub CI/CD",
    "codename": null,
    "shortDescription": "DevOps exercise: a React app shipped through a full Jenkins → Docker → container-deploy pipeline.",
    "longDescription": "A hands-on CI/CD exercise wrapping a React application in a complete delivery pipeline: a Jenkinsfile that checks out, installs, builds, builds a Docker image, then swaps the running container; plus Dockerfile, docker-compose and GitHub Actions workflows.",
    "category": "DEVOPS / CI-CD",
    "domains": [
      "DEVOPS",
      "FRONTEND"
    ],
    "tier": "secondary",
    "status": "complete",
    "featured": false,
    "year": "2026",
    "order": 8,
    "problem": null,
    "solution": "Automate everything from commit to running container — no manual deploy steps.",
    "architecture": "Jenkins pipeline (checkout → npm install → build → docker build → stop/remove old → docker run -p 3000:3000) · Dockerfile · docker-compose · GitHub Actions · gh-pages.",
    "decisions": [
      "Blue-green-ish container swap (stop old, run new) as a simple zero-tooling rollback story"
    ],
    "challenges": null,
    "results": "Working pipeline demonstrated on a real React 19 app.",
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "React 19",
      "Jenkins",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "react-router",
      "Bootstrap"
    ],
    "githubUrl": "https://github.com/harshpandeyz/DEVOPS-REACT",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-flask-api-docker-demo",
    "slug": "flask-api-docker-demo",
    "title": "Flask API + Docker Demo",
    "codename": null,
    "shortDescription": "Minimal containerized Flask REST API — the 'hello world' of shipping Python services properly.",
    "longDescription": "A deliberately tiny Flask REST API (JSON endpoints, configurable host/port) packaged in a Docker image — a clean reference for containerizing Python backends.",
    "category": "BACKEND / DOCKER",
    "domains": [
      "BACKEND"
    ],
    "tier": "experiment",
    "status": "complete",
    "featured": false,
    "year": "2026",
    "order": 9,
    "problem": null,
    "solution": null,
    "architecture": "Flask app + Dockerfile, configurable via environment variables.",
    "decisions": [],
    "challenges": null,
    "results": null,
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "Python",
      "Flask",
      "Docker"
    ],
    "githubUrl": "https://github.com/harshpandeyz/flask-api-docker-demo",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-mlops-lifecycle",
    "slug": "mlops-lifecycle",
    "title": "MLOps Lifecycle Blueprint",
    "codename": null,
    "shortDescription": "Documentation-stage design of a full MLOps lifecycle and branching strategy — concept before code.",
    "longDescription": "An explicit design document covering the complete MLOps lifecycle — data collection, validation, versioning, preprocessing, training, experiment tracking, model validation, packaging, deployment, monitoring, drift detection and retraining — plus a Git branching strategy. Intentionally documentation-only at this stage; implementation is planned.",
    "category": "MLOPS / INFRASTRUCTURE",
    "domains": [
      "AI_ML",
      "DEVOPS"
    ],
    "tier": "experiment",
    "status": "archived",
    "featured": false,
    "year": "2026",
    "order": 10,
    "problem": null,
    "solution": "Write the operating manual before writing the pipeline.",
    "architecture": "Documentation repository — no implementation committed yet (stated honestly).",
    "decisions": [],
    "challenges": null,
    "results": "Concept artifact; implementation pending.",
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "MLOps",
      "Git",
      "Documentation"
    ],
    "githubUrl": "https://github.com/harshpandeyz/mlops",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-mit-java-qualifier",
    "slug": "mit-java-qualifier",
    "title": "Bajaj Finserv Health Qualifier (Java)",
    "codename": null,
    "shortDescription": "Spring Boot hiring-challenge solution: webhook handshake, JWT-authenticated submission, automated SQL answer flow.",
    "longDescription": "A Spring Boot solution for the Bajaj Finserv Health Qualifier 1 hiring challenge. On startup the app POSTs to generateWebhook, selects the correct SQL answer by parity of the registration number, then submits the final query to the returned webhook using the returned JWT — writing an audit file with the submission result.",
    "category": "ACADEMIC / SPRING BOOT",
    "domains": [
      "BACKEND"
    ],
    "tier": "academic",
    "status": "complete",
    "featured": false,
    "year": "2026",
    "order": 11,
    "problem": null,
    "solution": "A deterministic startup-runner flow (QualifierFlowRunner) driven entirely by environment-provided identity values.",
    "architecture": "Spring Boot + RestTemplate startup runner · env-driven QUALIFIER_* config · Maven wrapper · MySQL schema/solution SQL · prebuilt artifact.",
    "decisions": [],
    "challenges": null,
    "results": "Complete submission flow.",
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "Java",
      "Spring Boot",
      "RestTemplate",
      "MySQL",
      "Maven"
    ],
    "githubUrl": "https://github.com/harshpandeyz/mit-java-qualifier",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-skillnexus",
    "slug": "skillnexus",
    "title": "SkillNexus",
    "codename": null,
    "shortDescription": "Responsive learning-platform website — an early front-end build with cart and demo auth.",
    "longDescription": "A responsive student-project learning-platform website: home/about/contact/cart/register/login pages, an ad slider, client-side cart and demo authentication stored in localStorage. An early front-end exercise, kept for the record.",
    "category": "FRONTEND / STATIC",
    "domains": [
      "FRONTEND"
    ],
    "tier": "legacy",
    "status": "archived",
    "featured": false,
    "year": "2024—2025",
    "order": 12,
    "problem": null,
    "solution": null,
    "architecture": "HTML5 · CSS3 · vanilla JavaScript · Bootstrap 5.3 · deployed to Netlify.",
    "decisions": [],
    "challenges": null,
    "results": "Live on Netlify.",
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap"
    ],
    "githubUrl": "https://github.com/harshpandeyz/skillnexus",
    "liveUrl": "https://skillnexus-harsh.netlify.app/",
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-coffeeshop",
    "slug": "coffeeshop",
    "title": "CoffeeShop Landing Page",
    "codename": null,
    "shortDescription": "Static landing-page experiment for a local coffee shop concept.",
    "longDescription": "A single-page static site experiment (hero, menu, gallery, contact) for a coffee-shop concept. Early HTML/CSS work.",
    "category": "FRONTEND / STATIC",
    "domains": [
      "FRONTEND"
    ],
    "tier": "legacy",
    "status": "archived",
    "featured": false,
    "year": "2024",
    "order": 13,
    "problem": null,
    "solution": null,
    "architecture": "Single index.html + assets.",
    "decisions": [],
    "challenges": null,
    "results": null,
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "githubUrl": "https://github.com/harshpandeyz/coffeeshop",
    "liveUrl": "https://coffeeshop-dun.vercel.app/",
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-codsoft-tasks",
    "slug": "codsoft-tasks",
    "title": "CodSoft Internship Tasks",
    "codename": null,
    "shortDescription": "Web-development internship submission: portfolio site, landing page and calculator.",
    "longDescription": "The Level-1 submission archive for the CodSoft virtual web-development internship (June–July 2025): Task 1 — a personal portfolio site; Task 2 — a landing page; Task 3 — a basic calculator with full arithmetic, decimals and clear/equals.",
    "category": "INTERNSHIP / FRONTEND",
    "domains": [
      "FRONTEND"
    ],
    "tier": "internship",
    "status": "complete",
    "featured": false,
    "year": "2025",
    "order": 14,
    "problem": null,
    "solution": null,
    "architecture": "HTML/CSS/JS only — deliberately framework-free internship tasks.",
    "decisions": [],
    "challenges": null,
    "results": "Internship completed; certificate on record.",
    "securityReliability": null,
    "dataFlow": [],
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "githubUrl": "https://github.com/harshpandeyz/CODSOFT",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-project-shopsphere",
    "slug": "shopsphere",
    "title": "ShopSphere",
    "codename": "Offline demo store",
    "shortDescription": "React Native + Expo + TypeScript demo store — catalog, cart, coupons, simulated checkout, order tracking and admin tools, fully on-device.",
    "longDescription": "A small, fully working demo store: Home, Search, Product Details, Wishlist, Cart, Coupons, Checkout, Orders + Tracking, Account, Reviews, Admin Dashboard, About and Contact. Everything is stored on-device with AsyncStorage; all 14 product photos and banners are bundled locally so the app works fully offline. Checkout, payments, tracking, notifications and support replies are openly labelled as simulated — no real money, messages or notifications leave the device.",
    "category": "MOBILE / E-COMMERCE / REACT NATIVE",
    "domains": [
      "MOBILE",
      "FRONTEND"
    ],
    "tier": "secondary",
    "status": "complete",
    "featured": false,
    "year": "2026",
    "order": 15,
    "problem": "Show a complete mobile commerce loop — browse to delivery tracking — as a single verifiable demo with no backend to operate.",
    "solution": "Fifteen source files: a typed catalog, a global ShopProvider store persisted with AsyncStorage, a shared UI kit, money math in one shared cart summary — and every simulated flow labelled honestly as simulated.",
    "architecture": "Expo + TypeScript with bottom tabs inside a native stack; ShopProvider global state (cart, wishlist, profile, orders, reviews, admin catalog) persisted via AsyncStorage string-literal keys; 14 products, coupons (WELCOME20, SAVE10, FLAT100, FREESHIP) and banners bundled in assets/images. No test suite ships with the template — verification is tsc + expo-doctor + the manual emulator pass.",
    "decisions": [
      "On-device AsyncStorage over a backend — the demo works fully offline",
      "One shared cart summary for money math — a single source of truth for totals",
      "String-literal storage keys enforced by tsc — eliminates a class of key bugs",
      "Simulated payments and tracking labelled openly — never presented as real"
    ],
    "challenges": "Keeping cart math (coupons, delivery thresholds, stock restored on cancel) consistent across cart, checkout, orders and admin views.",
    "results": "Verified on emulator-5554 (Expo Go, SDK 58): tsc clean, expo-doctor 20/20, full tap-through pass — coupons, delivery rules, stock restore on cancel, admin add/delete, reviews and support tickets.",
    "securityReliability": null,
    "dataFlow": [
      "Browse + search → product details → wishlist + cart",
      "Coupons → validated cart summary → simulated checkout",
      "Orders → simulated tracking timeline → order history",
      "Admin → sales stats, catalog/stock control, order advancing"
    ],
    "stack": [
      "React Native",
      "Expo",
      "TypeScript",
      "AsyncStorage",
      "React Navigation"
    ],
    "githubUrl": "https://github.com/harshpandeyz/ShopSphere",
    "liveUrl": null,
    "heroImage": null,
    "gallery": [],
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  }
];

export const staticProjectIndex: PublicProjectIndex[] = [
  {
    "id": "static-project-senseline",
    "slug": "senseline",
    "title": "SENSELINE",
    "tier": "featured",
    "status": "active",
    "order": 0
  },
  {
    "id": "static-project-intelligent-surveillance-system",
    "slug": "intelligent-surveillance-system",
    "title": "Intelligent Surveillance System",
    "tier": "featured",
    "status": "active",
    "order": 1
  },
  {
    "id": "static-project-orchestraai",
    "slug": "orchestraai",
    "title": "OrchestraAI",
    "tier": "featured",
    "status": "active",
    "order": 2
  },
  {
    "id": "static-project-quantummind",
    "slug": "quantummind",
    "title": "QuantumMind",
    "tier": "secondary",
    "status": "complete",
    "order": 3
  },
  {
    "id": "static-project-skillmatch",
    "slug": "skillmatch",
    "title": "SkillMatch",
    "tier": "secondary",
    "status": "complete",
    "order": 4
  },
  {
    "id": "static-project-intelligent-mob-surveillance-system",
    "slug": "intelligent-mob-surveillance-system",
    "title": "Intelligent Mob Surveillance System",
    "tier": "legacy",
    "status": "complete",
    "order": 5
  },
  {
    "id": "static-project-brainmatch-game",
    "slug": "brainmatch-game",
    "title": "BrainMatch",
    "tier": "experiment",
    "status": "complete",
    "order": 6
  },
  {
    "id": "static-project-studentlink",
    "slug": "studentlink",
    "title": "StudentLink",
    "tier": "secondary",
    "status": "complete",
    "order": 7
  },
  {
    "id": "static-project-gamehub-cicd",
    "slug": "gamehub-cicd",
    "title": "GameHub CI/CD",
    "tier": "secondary",
    "status": "complete",
    "order": 8
  },
  {
    "id": "static-project-flask-api-docker-demo",
    "slug": "flask-api-docker-demo",
    "title": "Flask API + Docker Demo",
    "tier": "experiment",
    "status": "complete",
    "order": 9
  },
  {
    "id": "static-project-mlops-lifecycle",
    "slug": "mlops-lifecycle",
    "title": "MLOps Lifecycle Blueprint",
    "tier": "experiment",
    "status": "archived",
    "order": 10
  },
  {
    "id": "static-project-mit-java-qualifier",
    "slug": "mit-java-qualifier",
    "title": "Bajaj Finserv Health Qualifier (Java)",
    "tier": "academic",
    "status": "complete",
    "order": 11
  },
  {
    "id": "static-project-skillnexus",
    "slug": "skillnexus",
    "title": "SkillNexus",
    "tier": "legacy",
    "status": "archived",
    "order": 12
  },
  {
    "id": "static-project-coffeeshop",
    "slug": "coffeeshop",
    "title": "CoffeeShop Landing Page",
    "tier": "legacy",
    "status": "archived",
    "order": 13
  },
  {
    "id": "static-project-codsoft-tasks",
    "slug": "codsoft-tasks",
    "title": "CodSoft Internship Tasks",
    "tier": "internship",
    "status": "complete",
    "order": 14
  },
  {
    "id": "static-project-shopsphere",
    "slug": "shopsphere",
    "title": "ShopSphere",
    "tier": "secondary",
    "status": "complete",
    "order": 15
  }
];

export const staticProjectCount = 16;

export const staticSkills: Skill[] = [
  {
    "id": "static-skill-1",
    "name": "Java",
    "category": "LANGUAGES",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "quantummind",
      "studentlink",
      "mit-java-qualifier"
    ],
    "relatedConcepts": [
      "OOP",
      "Spring ecosystem",
      "JVM"
    ],
    "recruiterPriority": 1,
    "featured": true,
    "order": 1
  },
  {
    "id": "static-skill-2",
    "name": "Python",
    "category": "LANGUAGES",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "quantummind",
      "senseline",
      "flask-api-docker-demo"
    ],
    "relatedConcepts": [
      "FastAPI",
      "Flask",
      "async services"
    ],
    "recruiterPriority": 2,
    "featured": true,
    "order": 2
  },
  {
    "id": "static-skill-3",
    "name": "JavaScript",
    "category": "LANGUAGES",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "studentlink",
      "codsoft-tasks",
      "skillnexus"
    ],
    "relatedConcepts": [
      "ES2022+",
      "async/await"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 3
  },
  {
    "id": "static-skill-4",
    "name": "TypeScript",
    "category": "LANGUAGES",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Type-safe APIs",
      "Zod validation"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 4
  },
  {
    "id": "static-skill-5",
    "name": "SQL",
    "category": "LANGUAGES",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "skillmatch",
      "quantummind"
    ],
    "relatedConcepts": [
      "Joins",
      "Indexing",
      "Normalization"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 5
  },
  {
    "id": "static-skill-6",
    "name": "C++",
    "category": "LANGUAGES",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Memory model",
      "OOP"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 6
  },
  {
    "id": "static-skill-7",
    "name": "Swift",
    "category": "LANGUAGES",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "brainmatch-game"
    ],
    "relatedConcepts": [
      "UIKit",
      "iOS lifecycle"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 7
  },
  {
    "id": "static-skill-8",
    "name": "Kotlin",
    "category": "LANGUAGES",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Android development"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 8
  },
  {
    "id": "static-skill-9",
    "name": "Solidity",
    "category": "LANGUAGES",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-mob-surveillance-system"
    ],
    "relatedConcepts": [
      "Ethereum",
      "Smart contracts"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 9
  },
  {
    "id": "static-skill-10",
    "name": "React.js",
    "category": "FRONTEND",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "quantummind",
      "orchestraai"
    ],
    "relatedConcepts": [
      "Hooks",
      "Component architecture",
      "Vite"
    ],
    "recruiterPriority": 6,
    "featured": true,
    "order": 10
  },
  {
    "id": "static-skill-11",
    "name": "HTML5 / CSS3",
    "category": "FRONTEND",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Semantic markup",
      "Responsive design"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 11
  },
  {
    "id": "static-skill-12",
    "name": "Vite",
    "category": "FRONTEND",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "quantummind",
      "intelligent-surveillance-system"
    ],
    "relatedConcepts": [
      "Build tooling",
      "Code splitting"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 12
  },
  {
    "id": "static-skill-13",
    "name": "Node.js",
    "category": "BACKEND",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "orchestraai",
      "skillmatch",
      "codsoft-tasks"
    ],
    "relatedConcepts": [
      "Event loop",
      "Express"
    ],
    "recruiterPriority": 3,
    "featured": true,
    "order": 13
  },
  {
    "id": "static-skill-14",
    "name": "Express.js",
    "category": "BACKEND",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "skillmatch"
    ],
    "relatedConcepts": [
      "Middleware",
      "Routing",
      "MVC"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 14
  },
  {
    "id": "static-skill-15",
    "name": "Spring Boot",
    "category": "BACKEND",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "quantummind",
      "studentlink",
      "mit-java-qualifier"
    ],
    "relatedConcepts": [
      "Dependency injection",
      "Spring Data JPA",
      "Spring Security"
    ],
    "recruiterPriority": 5,
    "featured": true,
    "order": 15
  },
  {
    "id": "static-skill-16",
    "name": "FastAPI",
    "category": "BACKEND",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "quantummind"
    ],
    "relatedConcepts": [
      "Async Python",
      "Pydantic",
      "OpenAPI"
    ],
    "recruiterPriority": 4,
    "featured": true,
    "order": 16
  },
  {
    "id": "static-skill-17",
    "name": "REST API design",
    "category": "BACKEND",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "quantummind",
      "skillmatch"
    ],
    "relatedConcepts": [
      "Resource modeling",
      "Status codes",
      "Versioning"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 17
  },
  {
    "id": "static-skill-18",
    "name": "Authentication & JWT",
    "category": "BACKEND",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "quantummind",
      "studentlink"
    ],
    "relatedConcepts": [
      "httpOnly cookies",
      "CSRF",
      "Session management"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 18
  },
  {
    "id": "static-skill-19",
    "name": "RBAC",
    "category": "BACKEND",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "skillmatch",
      "quantummind"
    ],
    "relatedConcepts": [
      "Roles",
      "Authorization middleware"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 19
  },
  {
    "id": "static-skill-20",
    "name": "MVC architecture",
    "category": "BACKEND",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "skillmatch"
    ],
    "relatedConcepts": [
      "Separation of concerns"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 20
  },
  {
    "id": "static-skill-21",
    "name": "MySQL",
    "category": "DATABASES",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "skillmatch",
      "studentlink",
      "mit-java-qualifier"
    ],
    "relatedConcepts": [
      "Schema design",
      "Parameterized queries"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 21
  },
  {
    "id": "static-skill-22",
    "name": "PostgreSQL",
    "category": "DATABASES",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "orchestraai",
      "quantummind"
    ],
    "relatedConcepts": [
      "Indexes",
      "Migrations"
    ],
    "recruiterPriority": 7,
    "featured": false,
    "order": 22
  },
  {
    "id": "static-skill-23",
    "name": "MongoDB",
    "category": "DATABASES",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "intelligent-mob-surveillance-system"
    ],
    "relatedConcepts": [
      "Document modeling",
      "MongoDB Java driver"
    ],
    "recruiterPriority": 0,
    "featured": true,
    "order": 23
  },
  {
    "id": "static-skill-24",
    "name": "Firebase",
    "category": "DATABASES",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Auth",
      "Firestore"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 24
  },
  {
    "id": "static-skill-25",
    "name": "Database design",
    "category": "DATABASES",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [
      "quantummind",
      "skillmatch"
    ],
    "relatedConcepts": [
      "ER modeling",
      "Normalization",
      "Foreign keys"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 25
  },
  {
    "id": "static-skill-26",
    "name": "Computer Vision",
    "category": "AI_ML",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "intelligent-mob-surveillance-system"
    ],
    "relatedConcepts": [
      "Object detection",
      "Tracking"
    ],
    "recruiterPriority": 0,
    "featured": true,
    "order": 26
  },
  {
    "id": "static-skill-27",
    "name": "YOLOv8",
    "category": "AI_ML",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-mob-surveillance-system",
      "intelligent-surveillance-system"
    ],
    "relatedConcepts": [
      "Real-time inference",
      "Model training"
    ],
    "recruiterPriority": 0,
    "featured": true,
    "order": 27
  },
  {
    "id": "static-skill-28",
    "name": "OpenCV",
    "category": "AI_ML",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "intelligent-mob-surveillance-system"
    ],
    "relatedConcepts": [
      "Frame processing",
      "Video I/O"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 28
  },
  {
    "id": "static-skill-29",
    "name": "MediaPipe",
    "category": "AI_ML",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-mob-surveillance-system"
    ],
    "relatedConcepts": [
      "Pose/landmark estimation"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 29
  },
  {
    "id": "static-skill-30",
    "name": "RAG",
    "category": "AI_ML",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "quantummind"
    ],
    "relatedConcepts": [
      "Grounded generation",
      "Chunking",
      "Citations"
    ],
    "recruiterPriority": 0,
    "featured": true,
    "order": 30
  },
  {
    "id": "static-skill-31",
    "name": "FAISS / vector search",
    "category": "AI_ML",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "quantummind"
    ],
    "relatedConcepts": [
      "Embeddings",
      "Similarity search",
      "sentence-transformers"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 31
  },
  {
    "id": "static-skill-32",
    "name": "LLM API integration",
    "category": "AI_ML",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "quantummind",
      "orchestraai"
    ],
    "relatedConcepts": [
      "Prompt engineering",
      "Streaming (SSE)",
      "Provider abstraction"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 32
  },
  {
    "id": "static-skill-33",
    "name": "Machine Learning fundamentals",
    "category": "AI_ML",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Supervised learning",
      "Evaluation"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 33
  },
  {
    "id": "static-skill-34",
    "name": "Docker & Compose",
    "category": "CLOUD_DEVOPS",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "quantummind",
      "flask-api-docker-demo"
    ],
    "relatedConcepts": [
      "Multi-container orchestration",
      "Images",
      "Volumes"
    ],
    "recruiterPriority": 8,
    "featured": true,
    "order": 34
  },
  {
    "id": "static-skill-35",
    "name": "Jenkins",
    "category": "CLOUD_DEVOPS",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-mob-surveillance-system",
      "gamehub-cicd"
    ],
    "relatedConcepts": [
      "Pipelines",
      "Automated builds"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 35
  },
  {
    "id": "static-skill-36",
    "name": "CI/CD",
    "category": "CLOUD_DEVOPS",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "gamehub-cicd",
      "intelligent-surveillance-system"
    ],
    "relatedConcepts": [
      "GitHub Actions",
      "Pipeline design"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 36
  },
  {
    "id": "static-skill-37",
    "name": "Git / GitHub",
    "category": "CLOUD_DEVOPS",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Branching strategy",
      "Code review"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 37
  },
  {
    "id": "static-skill-38",
    "name": "Caddy",
    "category": "CLOUD_DEVOPS",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system"
    ],
    "relatedConcepts": [
      "Automatic HTTPS",
      "ACME",
      "Reverse proxy"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 38
  },
  {
    "id": "static-skill-39",
    "name": "Cloud fundamentals",
    "category": "CLOUD_DEVOPS",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system"
    ],
    "relatedConcepts": [
      "VMs",
      "Cloud Technologies certification"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 39
  },
  {
    "id": "static-skill-40",
    "name": "Postman",
    "category": "CLOUD_DEVOPS",
    "level": "core",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "API testing"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 40
  },
  {
    "id": "static-skill-41",
    "name": "Evidence integrity (AES/SHA-256)",
    "category": "SECURITY",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system",
      "intelligent-mob-surveillance-system"
    ],
    "relatedConcepts": [
      "Encryption at rest",
      "Hash chains",
      "Chain of custody"
    ],
    "recruiterPriority": 0,
    "featured": true,
    "order": 41
  },
  {
    "id": "static-skill-42",
    "name": "Blockchain anchoring",
    "category": "SECURITY",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-mob-surveillance-system",
      "intelligent-surveillance-system"
    ],
    "relatedConcepts": [
      "Immutability",
      "Web3.py",
      "Smart contracts"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 42
  },
  {
    "id": "static-skill-43",
    "name": "Web security practices",
    "category": "SECURITY",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system"
    ],
    "relatedConcepts": [
      "OWASP",
      "Secure headers",
      "Least privilege"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 43
  },
  {
    "id": "static-skill-44",
    "name": "Networking fundamentals",
    "category": "SECURITY",
    "level": "working",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "TCP/IP",
      "RTSP streaming"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 44
  },
  {
    "id": "static-skill-45",
    "name": "Android (Kotlin)",
    "category": "MOBILE",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Activity lifecycle",
      "Jetpack"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 45
  },
  {
    "id": "static-skill-46",
    "name": "iOS (Swift/UIKit)",
    "category": "MOBILE",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "brainmatch-game"
    ],
    "relatedConcepts": [
      "UIKit",
      "UserDefaults"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 46
  },
  {
    "id": "static-skill-47",
    "name": "React Native",
    "category": "MOBILE",
    "level": "experimental",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Cross-platform mobile"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 47
  },
  {
    "id": "static-skill-48",
    "name": "Distributed systems",
    "category": "EXPERIMENTAL",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [],
    "relatedConcepts": [
      "Microservices",
      "Consistency",
      "System design"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 48
  },
  {
    "id": "static-skill-49",
    "name": "MLOps",
    "category": "EXPERIMENTAL",
    "level": "experimental",
    "description": null,
    "usedInProjectSlugs": [
      "mlops-lifecycle"
    ],
    "relatedConcepts": [
      "Experiment tracking",
      "Drift detection"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 49
  },
  {
    "id": "static-skill-50",
    "name": "Selenium / test automation",
    "category": "EXPERIMENTAL",
    "level": "exploring",
    "description": null,
    "usedInProjectSlugs": [
      "intelligent-surveillance-system"
    ],
    "relatedConcepts": [
      "Testing frameworks",
      "Automation"
    ],
    "recruiterPriority": 0,
    "featured": false,
    "order": 50
  }
];

export const staticEducation: Education[] = [
  {
    "id": "static-edu-1",
    "degree": "B.Tech — Information Technology",
    "institution": "MIT-ADT University, Pune",
    "field": "Software & Mobile Application Development",
    "startYear": "2023",
    "endYear": "2027",
    "grade": "CGPA 8.38",
    "description": "Final-year undergraduate program with a software & mobile application development specialization. Active in hackathons (SIH 2024 internal, IdeaSpark 2K24 winner).",
    "primary": true,
    "order": 1
  }
];

export const staticTimeline: TimelineItem[] = [
  {
    "id": "static-timeline-1",
    "date": "2023",
    "endDate": null,
    "title": "Enrolled — B.Tech Information Technology",
    "organization": "MIT-ADT University, Pune",
    "description": "Software & Mobile Application Development specialization (2023–2027).",
    "type": "education",
    "order": 1
  },
  {
    "id": "static-timeline-4",
    "date": "2023-12",
    "endDate": null,
    "title": "Computational Thinking — UPenn via Coursera",
    "organization": "Coursera",
    "description": "First university-level certification, completed in the first semester.",
    "type": "certification",
    "order": 4
  },
  {
    "id": "static-timeline-5",
    "date": "2024-03",
    "endDate": null,
    "title": "Lingua Skill Test — English",
    "organization": "Lingua Skills",
    "description": "English comprehension assessment (CEFR A2 listening).",
    "type": "certification",
    "order": 5
  },
  {
    "id": "static-timeline-6",
    "date": "2024-05",
    "endDate": null,
    "title": "Python 3.4.3 — Spoken Tutorial Test",
    "organization": "IIT Bombay · Spoken Tutorial",
    "description": "Passed the IIT Bombay spoken-tutorial Python test at MIT-ADT.",
    "type": "certification",
    "order": 6
  },
  {
    "id": "static-timeline-7",
    "date": "2024-09",
    "endDate": null,
    "title": "WINNER — \"Best Idea\" Award, IdeaSpark 2K24",
    "organization": "MIT-ADT University · School of Computing",
    "description": "Team won the Best Idea Award at the IdeaSpark 2K24 competition (Sep 2, 2024).",
    "type": "competition",
    "order": 7
  },
  {
    "id": "static-timeline-8",
    "date": "2024-09",
    "endDate": null,
    "title": "Internal Smart India Hackathon — Participant",
    "organization": "MIT-ADT University · SIH Cell",
    "description": "Selected for and participated in the internal SIH 2024 hackathon (Sep 9–10, 2024).",
    "type": "competition",
    "order": 8
  },
  {
    "id": "static-timeline-9",
    "date": "2024-09",
    "endDate": null,
    "title": "MongoDB Java Developer Path",
    "organization": "MongoDB University",
    "description": "Completed the Java developer path (credential MDB9mfxbechpm).",
    "type": "certification",
    "order": 9
  },
  {
    "id": "static-timeline-10",
    "date": "2024-11",
    "endDate": null,
    "title": "C / C++ certifications — Sololearn",
    "organization": "Sololearn",
    "description": "Introduction to C, C Intermediate and Introduction to C++ completed.",
    "type": "certification",
    "order": 10
  },
  {
    "id": "static-timeline-11",
    "date": "2024",
    "endDate": null,
    "title": "Intelligent Mob Surveillance System — capstone built",
    "organization": "MIT-ADT University",
    "description": "Built the YOLOv8 + blockchain evidence system; later presented at Bharati Vidyapeeth CE Pune.",
    "type": "project",
    "order": 11
  },
  {
    "id": "static-timeline-12",
    "date": "2025-02",
    "endDate": null,
    "title": "Tableau Fundamentals",
    "organization": "Salesforce · Tableau eLearning",
    "description": "Completed the Tableau Fundamentals self-paced track.",
    "type": "certification",
    "order": 12
  },
  {
    "id": "static-timeline-13",
    "date": "2025-06",
    "endDate": null,
    "title": "Infosys Springboard certification wave",
    "organization": "Infosys Springboard",
    "description": "17 certifications in one month: software engineering & agile, DBMS, ER modeling, cloud technologies, data science, Power BI suite, big data, professional skills.",
    "type": "certification",
    "order": 13
  },
  {
    "id": "static-timeline-14",
    "date": "2025-06",
    "endDate": "2025-07",
    "title": "Web Development Intern",
    "organization": "CodSoft (virtual, project-based)",
    "description": "Shipped full-stack projects connecting React frontends to Node.js/Express backends over REST APIs; designed endpoints and data models, validated with Postman, deployed to Netlify.",
    "type": "experience",
    "order": 14
  },
  {
    "id": "static-timeline-15",
    "date": "2025",
    "endDate": null,
    "title": "QuantumMind — multimodal RAG platform built",
    "organization": null,
    "description": "Four-service architecture: Spring Boot + FastAPI + React + PostgreSQL with FAISS vector search and streamed answers.",
    "type": "project",
    "order": 15
  },
  {
    "id": "static-timeline-16",
    "date": "2025-11",
    "endDate": null,
    "title": "PHP & MySQL — Spoken Tutorial Test",
    "organization": "IIT Bombay · Spoken Tutorial",
    "description": "Database-focused spoken tutorial certification.",
    "type": "certification",
    "order": 16
  },
  {
    "id": "static-timeline-17",
    "date": "2026-01",
    "endDate": "2026-04",
    "title": "Backend engineering certification wave",
    "organization": "Coursera · IBM · Packt",
    "description": "Backend Development & API Creation, Node.js & Express (IBM), Node.js & MongoDB (IBM), Selenium testing tracks, Figma/Miro product design.",
    "type": "certification",
    "order": 17
  },
  {
    "id": "static-timeline-18",
    "date": "2026-03",
    "endDate": null,
    "title": "AMCAT certified — SHL assessment",
    "organization": "SHL · AMCAT",
    "description": "Computer Science 99/100 · Automata Fix 100/100 · Automata 95/100 · English 88/100 · Programming 83/100.",
    "type": "milestone",
    "order": 18
  },
  {
    "id": "static-timeline-19",
    "date": "2026",
    "endDate": null,
    "title": "CCTV-X — surveillance platform v2 in active development",
    "organization": null,
    "description": "Evolved the capstone into a production-oriented microservices platform with evidence chain-of-custody and Bitcoin timestamp anchoring.",
    "type": "project",
    "order": 19
  },
  {
    "id": "static-timeline-20",
    "date": "2026",
    "endDate": null,
    "title": "This portfolio — engineered as a system",
    "organization": null,
    "description": "Full-stack system: Fastify + PostgreSQL API, React cinematic frontend, retrieval-backed AI assistant, admin control center.",
    "type": "project",
    "order": 20
  },
  {
    "id": "static-timeline-21",
    "date": "2026",
    "endDate": null,
    "title": "SENSELINE — measurement-integrity benchmark built",
    "organization": null,
    "description": "Deterministic 8-task benchmark (266 hidden cases) with independent oracle, grader, 30 mutation controls and Docker-isolated execution. Infrastructure validated; model experiments not run.",
    "type": "project",
    "order": 21
  },
  {
    "id": "static-timeline-22",
    "date": "2026",
    "endDate": null,
    "title": "ShopSphere — offline demo store shipped",
    "organization": null,
    "description": "React Native + Expo + TypeScript demo commerce app; fully on-device with simulated checkout, verified on emulator.",
    "type": "project",
    "order": 22
  }
];

export const staticCertificates: Certificate[] = [
  {
    "id": "static-cert-1",
    "title": "Backend Development and API Creation",
    "issuer": "Packt · Coursera",
    "issuedOn": "2026-04-10",
    "category": "BACKEND",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-backend-developement-and-api-creation.pdf",
    "description": null,
    "featured": true,
    "order": 1,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-2",
    "title": "Developing Back-End Apps with Node.js and Express",
    "issuer": "IBM · Coursera",
    "issuedOn": "2026-02-27",
    "category": "BACKEND",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-backend.pdf",
    "description": null,
    "featured": true,
    "order": 2,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-4",
    "title": "MongoDB Java Developer Path",
    "issuer": "MongoDB University",
    "issuedOn": "2024-09-08",
    "category": "DATABASE",
    "credentialId": "MDB9mfxbechpm",
    "credentialUrl": null,
    "fileUrl": "/certificates/mongodb-java-developer-harsh-pandey.pdf",
    "description": null,
    "featured": true,
    "order": 4,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-40",
    "title": "Cloud Technologies",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-09",
    "category": "CLOUD",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Cloud-Technologies.pdf",
    "description": null,
    "featured": true,
    "order": 40,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-50",
    "title": "Software Engineering and Agile Software Development",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "DEVELOPMENT",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Software-Engineering-and-Agile-software-development.pdf",
    "description": null,
    "featured": true,
    "order": 50,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-90",
    "title": "IdeaSpark 2K24 — Winner, \"Best Idea\" Award",
    "issuer": "MIT-ADT University · School of Computing",
    "issuedOn": "2024-09-02",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/pbl-certificate-ideaspark.jpg",
    "description": "Winner of the Best Idea Award at IdeaSpark 2K24, held at MIT-ADT University's School of Computing, Loni Kalbhor, Pune.",
    "featured": true,
    "order": 90,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-91",
    "title": "Internal Hackathon SIH 2024 — Certificate of Appreciation",
    "issuer": "MIT-ADT University · Smart India Hackathon Cell",
    "issuedOn": "2024-09-10",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/SIH-CERTYIFICATE.jpg",
    "description": "Appreciation for contribution and participation in the Internal Smart India Hackathon SIH 2024 at MIT-ADT University, Pune.",
    "featured": true,
    "order": 91,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-92",
    "title": "AMCAT Certified — Aptitude & Technical Assessment",
    "issuer": "SHL · AMCAT",
    "issuedOn": "2026-03-09",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/amcat.png",
    "description": "Computer Science 99/100 · Automata Fix 100/100 · Automata 95/100 · English 88/100 · Computer Programming 83/100 · Quantitative Ability 83/100 · Logical Ability 74/100.",
    "featured": true,
    "order": 92,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-3",
    "title": "Node.js & MongoDB: Developing Back-end Database Applications",
    "issuer": "IBM · Coursera",
    "issuedOn": "2026-04-24",
    "category": "BACKEND",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Nodejs-MongoDB-Developing-Backend-couresera.pdf",
    "description": null,
    "featured": false,
    "order": 3,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-10",
    "title": "Database Management System — Science Graduates",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "DATABASE",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Database-Management-System---Science-Graduates.pdf",
    "description": null,
    "featured": false,
    "order": 10,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-11",
    "title": "Introduction to Entity Relationship (ER) Modeling",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "DATABASE",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Introduction-to-Entity-Relationship-ER-Modeling.pdf",
    "description": null,
    "featured": false,
    "order": 11,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-12",
    "title": "Multidimensional Data Modeling",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "DATABASE",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Multidimensional-Data-Modeling.pdf",
    "description": null,
    "featured": false,
    "order": 12,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-13",
    "title": "PHP & MySQL — Spoken Tutorial Test",
    "issuer": "Spoken Tutorial · IIT Bombay",
    "issuedOn": "2025-11-14",
    "category": "DATABASE",
    "credentialId": "4343225VJM",
    "credentialUrl": null,
    "fileUrl": "/certificates/sql-spoken-tutorial-certificate.pdf",
    "description": null,
    "featured": false,
    "order": 13,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-20",
    "title": "Tableau Fundamentals",
    "issuer": "Salesforce · Tableau eLearning",
    "issuedOn": "2025-02-21",
    "category": "DATA",
    "credentialId": "7bt4y97435rr",
    "credentialUrl": null,
    "fileUrl": "/certificates/tableau-fundamental-certificate.jpg",
    "description": null,
    "featured": false,
    "order": 20,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-21",
    "title": "Learning Microsoft Power BI",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-10",
    "category": "DATA",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Learning-Microsoft-Power-BI.pdf",
    "description": null,
    "featured": false,
    "order": 21,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-22",
    "title": "Hands-On Data Visualization with Microsoft Power BI",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-13",
    "category": "DATA",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Hands-On-Data-Visualization-with-Microsoft-Power-BI.pdf",
    "description": null,
    "featured": false,
    "order": 22,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-23",
    "title": "Power BI Training",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-13",
    "category": "DATA",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Power-BI-Training.pdf",
    "description": null,
    "featured": false,
    "order": 23,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-24",
    "title": "Power BI for Business Professionals",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-13",
    "category": "DATA",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Power-BI-for-Business-Professionals.pdf",
    "description": null,
    "featured": false,
    "order": 24,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-25",
    "title": "Introduction to Business Intelligence",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "DATA",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-introduction-to-business-intelligence.pdf",
    "description": null,
    "featured": false,
    "order": 25,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-30",
    "title": "Ethical Considerations for Generative AI",
    "issuer": "IBM SkillsBuild",
    "issuedOn": null,
    "category": "AI",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/ibm.png",
    "description": null,
    "featured": false,
    "order": 30,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-31",
    "title": "Data Science",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "AI",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-data-science.pdf",
    "description": null,
    "featured": false,
    "order": 31,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-41",
    "title": "Big Data",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-09",
    "category": "CLOUD",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Big-Data.pdf",
    "description": null,
    "featured": false,
    "order": 41,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-51",
    "title": "Agile Scrum in Practice",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-08",
    "category": "DEVELOPMENT",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Agile-Scrum-in-Practice.pdf",
    "description": null,
    "featured": false,
    "order": 51,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-52",
    "title": "Python 3.4.3 — Spoken Tutorial Test",
    "issuer": "Spoken Tutorial · IIT Bombay",
    "issuedOn": "2024-05-09",
    "category": "DEVELOPMENT",
    "credentialId": "35457778I1",
    "credentialUrl": null,
    "fileUrl": "/certificates/HARSH-PANDEY-Participant-Certificate-python.pdf",
    "description": null,
    "featured": false,
    "order": 52,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-53",
    "title": "Java — Spoken Tutorial Test",
    "issuer": "Spoken Tutorial · IIT Bombay",
    "issuedOn": "2025-05-15",
    "category": "DEVELOPMENT",
    "credentialId": "43432253NV",
    "credentialUrl": null,
    "fileUrl": "/certificates/java-spoken-tutorial-certificate.pdf",
    "description": null,
    "featured": false,
    "order": 53,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-54",
    "title": "Git — Spoken Tutorial Test",
    "issuer": "Spoken Tutorial · IIT Bombay",
    "issuedOn": "2026-04-30",
    "category": "DEVELOPMENT",
    "credentialId": "434322580A",
    "credentialUrl": null,
    "fileUrl": "/certificates/git-spoken-tutorial-certificate.pdf",
    "description": null,
    "featured": false,
    "order": 54,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-55",
    "title": "Introduction to C++",
    "issuer": "Sololearn",
    "issuedOn": "2024-11-19",
    "category": "DEVELOPMENT",
    "credentialId": "CC-TNASXONH",
    "credentialUrl": null,
    "fileUrl": "/certificates/INTRODUCTION-TO-C.pdf",
    "description": null,
    "featured": false,
    "order": 55,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-56",
    "title": "C Intermediate",
    "issuer": "Sololearn",
    "issuedOn": "2024-11-19",
    "category": "DEVELOPMENT",
    "credentialId": "CC-TNASXONH",
    "credentialUrl": null,
    "fileUrl": "/certificates/c-intermediate-harsh.pdf",
    "description": null,
    "featured": false,
    "order": 56,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-57",
    "title": "Introduction to C",
    "issuer": "Sololearn",
    "issuedOn": "2024-11-19",
    "category": "DEVELOPMENT",
    "credentialId": "CC-YNEN20AR",
    "credentialUrl": null,
    "fileUrl": "/certificates/c-introduction-harsh.pdf",
    "description": null,
    "featured": false,
    "order": 57,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-58",
    "title": "Web Design: Wireframes to Prototypes",
    "issuer": "California Institute of the Arts · Coursera",
    "issuedOn": "2026-01-02",
    "category": "DEVELOPMENT",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-certificate-web-design.pdf",
    "description": null,
    "featured": false,
    "order": 58,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-59",
    "title": "Computational Thinking for Problem Solving",
    "issuer": "University of Pennsylvania · Coursera",
    "issuedOn": "2023-12-08",
    "category": "DEVELOPMENT",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-certificate-harsh-pandey.pdf",
    "description": null,
    "featured": false,
    "order": 59,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-60",
    "title": "Selenium Automation and Testing Frameworks",
    "issuer": "Packt · Coursera",
    "issuedOn": "2026-04-27",
    "category": "DEVELOPMENT",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-Selenium-Automation-and-Testing-Frameworks.pdf",
    "description": null,
    "featured": false,
    "order": 60,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-61",
    "title": "Introduction to Selenium",
    "issuer": "Coursera",
    "issuedOn": "2026-02-26",
    "category": "DEVELOPMENT",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-selenium-harsh.pdf",
    "description": null,
    "featured": false,
    "order": 61,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-70",
    "title": "Networking Basics",
    "issuer": "Cisco Networking Academy · MIT-ADT University",
    "issuedOn": null,
    "category": "SECURITY",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Networking_Basics_certificate.pdf",
    "description": null,
    "featured": false,
    "order": 70,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-80",
    "title": "Create a High-Fidelity Prototype with Figma",
    "issuer": "Coursera Project Network",
    "issuedOn": "2026-04-17",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-Create-a-High-Fidelity-Prototype-with-Figma.pdf",
    "description": null,
    "featured": false,
    "order": 80,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-81",
    "title": "Create a Product Design Brainstorming with Miro",
    "issuer": "Coursera Project Network",
    "issuedOn": "2026-04-17",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-Create-a-Product-Design-Brainstorming-with-Miro.pdf",
    "description": null,
    "featured": false,
    "order": 81,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-82",
    "title": "Excel",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-09",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-excel.pdf",
    "description": null,
    "featured": false,
    "order": 82,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-83",
    "title": "Email Writing Skills",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-email-writing-skill.pdf",
    "description": null,
    "featured": false,
    "order": 83,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-84",
    "title": "High Impact Presentations",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-high-impact-presentation.pdf",
    "description": null,
    "featured": false,
    "order": 84,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-85",
    "title": "Time Management",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Time-Management.pdf",
    "description": null,
    "featured": false,
    "order": 85,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-86",
    "title": "Lingua Skill Test — English (CEFR A2 Listening)",
    "issuer": "Lingua Skills",
    "issuedOn": "2024-03-19",
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Harsh-Pandey-lingua-skills.pdf",
    "description": null,
    "featured": false,
    "order": 86,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-93",
    "title": "Certificate of Participation — Project Presentation",
    "issuer": "Bharati Vidyapeeth · College of Engineering, Pune",
    "issuedOn": null,
    "category": "OTHER",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Bharati-Vidyapeeth-certificate.pdf",
    "description": "Presented the project \"Intelligent Mob Surveillance System\" representing MIT ADT University.",
    "featured": false,
    "order": 93,
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
]

const staticFeaturedCertificates: Certificate[] = [
  {
    "id": "static-cert-1",
    "title": "Backend Development and API Creation",
    "issuer": "Packt · Coursera",
    "issuedOn": "2026-04-10",
    "category": "BACKEND",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-backend-developement-and-api-creation.pdf",
    "description": null,
    "featured": true,
    "order": 1,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-2",
    "title": "Developing Back-End Apps with Node.js and Express",
    "issuer": "IBM · Coursera",
    "issuedOn": "2026-02-27",
    "category": "BACKEND",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/Coursera-backend.pdf",
    "description": null,
    "featured": true,
    "order": 2,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-4",
    "title": "MongoDB Java Developer Path",
    "issuer": "MongoDB University",
    "issuedOn": "2024-09-08",
    "category": "DATABASE",
    "credentialId": "MDB9mfxbechpm",
    "credentialUrl": null,
    "fileUrl": "/certificates/mongodb-java-developer-harsh-pandey.pdf",
    "description": null,
    "featured": true,
    "order": 4,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-40",
    "title": "Cloud Technologies",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-09",
    "category": "CLOUD",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Cloud-Technologies.pdf",
    "description": null,
    "featured": true,
    "order": 40,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "static-cert-50",
    "title": "Software Engineering and Agile Software Development",
    "issuer": "Infosys Springboard",
    "issuedOn": "2025-06-07",
    "category": "DEVELOPMENT",
    "credentialId": null,
    "credentialUrl": null,
    "fileUrl": "/certificates/infosys-Software-Engineering-and-Agile-software-development.pdf",
    "description": null,
    "featured": true,
    "order": 50,
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
]

/**
 * Static replacement for GET /api/public/home.
 * NOTE: the live API returns only SIGNATURE projects in home.projects; the
 * static build ships the full list so project case pages resolve from cache
 * with zero fetches. Homepage curation (resolveHomepageCuration) is unchanged
 * and still picks the same flagship/selected hierarchy.
 */
export const staticHome: PublicHomeData = {
  profile: staticProfile,
  projects: staticProjects,
  projectIndex: staticProjectIndex,
  projectCount: staticProjectCount,
  skills: staticSkills,
  education: staticEducation,
  certificates: staticFeaturedCertificates,
  certTotal: staticCertificates.length,
  publicSettings: {
    // Backend features are unavailable in the static deployment; the UI
    // treats these flags as graceful "use direct channels instead" states.
    chatEnabled: false,
    contactEnabled: false,
    maintenanceMode: false,
    analyticsEnabled: false,
  },
};
