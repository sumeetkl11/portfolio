// Recruiter- and beginner-friendly project overviews derived from Sumeet Kanhiya's repositories and CV
export const projectReadmes: Record<string, string> = {
  silentcore: `## 1. What It Does

**SilentCore** is an API uptime and reliability monitor built by **Sumeet Kanhiya** that catches hidden failures before users notice them. Most monitoring tools mark a service healthy as long as it replies with \`200 OK\`, even when the data inside has missing fields or broken types. SilentCore watches both availability and response structure, while pinging free-tier servers every 10 minutes so deployments stay awake.

## 2. How It Works

1. **Learns Safe API Shapes:** Over 5 healthy checks, SilentCore maps out the structure of an API's JSON response without storing any private user values.
2. **Continuous Keep-Alive & Drift Checks:** Java 21 Virtual Threads run scheduled 10-minute health checks and compare incoming responses against the locked baseline.
3. **Smart Alerting & Circuit Breakers:** When a field disappears or changes type, Apache Kafka routes decoupled incident alerts across 3 topics with a 15-minute Redis cooldown and Resilience4j protection.
4. **AI Root-Cause Context:** Optional Google Gemini and \`pgvector\` search summarize what changed by referencing past incidents, while the core monitor works deterministically on its own.

## 3. Skills & Tech Stack Breakdown

| Area / Purpose | Skill / Tool Used | Why It Was Used |
| --- | --- | --- |
| Core Backend & Scheduling | Java 21 (Virtual Threads), Spring Boot 4.2 | Runs lightweight concurrent health probes and 10-minute Keep-Alive jobs |
| Event Pipeline & Resilience | Apache Kafka, Resilience4j | Decouples alert streams across 3 topics and prevents cascading failures |
| Database & Vector Memory | Neon PostgreSQL, pgvector | Stores monitor baselines, incident history, and similarity search for past outages |
| Caching & Alert Cooldowns | Upstash Redis | Enforces 15-minute alert cooldowns and auth rate limiting |
| Frontend Dashboard | React 19, TypeScript 7, TanStack Query, Zustand | Displays real-time monitor status, schema diffs, and public status pages |
| Security & Observability | SSRF Guard, AES-256-GCM, OpenTelemetry | Blocks internal network probing, encrypts user API keys, and exports live traces |`,

  linkforge: `## 1. What It Does

**Linkforge** is an all-in-one team collaboration workspace built by **Sumeet Kanhiya** that brings team chat, Kanban task boards, shared wikis, and a member directory into a single fast interface. Instead of switching between separate tools like Slack, Jira, and Notion, teams can plan sprints, draft tasks with AI, and collaborate in real time from one place.

## 2. How It Works

1. **Instant Team Sign-In:** Members log in via email/password or Google and GitHub OAuth 2.0, with role-based workspace access and Nodemailer email invites.
2. **Real-Time Multi-Server Sync:** Chat messages, presence indicators, and task board updates broadcast immediately across connected users through Socket.io and Redis Pub/Sub.
3. **AI-Assisted Sprint Drafting:** Team members can use Gemini API inside the Kanban board to break down goals into structured tasks.
4. **Unified Knowledge & Directory:** Teams maintain shared documentation in a structured wiki tree alongside a directory showing each teammate's skills and activity.

## 3. Skills & Tech Stack Breakdown

| Area / Purpose | Skill / Tool Used | Why It Was Used |
| --- | --- | --- |
| Frontend Workspace | React 19, TypeScript, Vite, Tailwind CSS | Delivers a fast, dense workspace across chat, Kanban, wiki, and directory views |
| Backend API Server | Node.js, Express 5 | Handles workspace APIs, permissions, and team invitation flows |
| Real-Time Synchronization | Socket.io, @socket.io/redis-adapter, Redis | Broadcasts live chat and board changes across multiple server instances |
| Primary Database | PostgreSQL (Neon) | Stores users, channels, Kanban tasks, wiki pages, and activity feeds |
| Authentication & Invites | Passport OAuth 2.0 (Google/GitHub), JWT, Nodemailer | Secures user sessions and delivers workspace invitation emails |
| AI Task Drafting | Gemini API | Generates structured sprint tasks from plain project prompts |`,

  chefcraft: `## 1. What It Does

**ChefCraft** is an AI recipe and weekly meal-planning platform built by **Sumeet Kanhiya**. Instead of spending hours deciding what to cook or manually writing shopping lists, users pick their dietary goals and available pantry items, generate custom recipes in seconds, schedule them across the week, and get an automatically compiled grocery list.

## 2. How It Works

1. **Dietary & Pantry Setup:** Users enter ingredients they already have along with dietary preferences and serving counts.
2. **Dual AI Recipe Generation:** The backend pairs **Groq API** for ultra-fast recipe synthesis with **Gemini API** for structured dietary meal planning, backed by strict input validation.
3. **Live Weekly Meal Calendar:** Users schedule breakfast, lunch, and dinner across the week with real-time Socket.io synchronization across open tabs.
4. **Automated Grocery List:** Missing ingredients from planned recipes are aggregated into a single weekly shopping checklist.

## 3. Skills & Tech Stack Breakdown

| Area / Purpose | Skill / Tool Used | Why It Was Used |
| --- | --- | --- |
| Frontend Interface | React 19, Tailwind CSS | Renders interactive recipe cards, dietary filters, and weekly meal calendars |
| Backend REST API | Node.js, Express 5 | Powers recipe generation, meal scheduling, and pantry management endpoints |
| AI Recipe & Meal Engines | Groq API & Gemini API | Combines high-speed recipe generation with structured meal-plan creation |
| Relational Storage & Caching | PostgreSQL, Redis | Persists user recipes/meal plans and enforces Redis-backed API rate limiting |
| Real-Time Calendar Sync | Socket.io | Syncs weekly meal-plan updates immediately across connected sessions |
| Security & Validation | Helmet, express-validator | Hardens HTTP headers and validates incoming user requests |`,

  "agent-debate": `## 1. What It Does

**Agent Debate** is a zero-dependency Multi-LLM Council Runner built by **Sumeet Kanhiya** in Python 3.12. Instead of trusting a single AI answer blindly, it runs a structured multi-round debate where multiple language models critique each other's logic, catch edge cases, score solutions on a 1–5 rubric, and save the full decision trail to Git.

## 2. How It Works

1. **Initial Proposal:** A primary model drafts the first technical or research solution for a given problem.
2. **Adversarial Review Rounds:** External LLMs (via OpenRouter/LLM APIs) independently audit the draft for bugs, security risks, or flawed assumptions.
3. **Rebuttal & Weighted Scoring:** The council runs rebuttal rounds and calculates weighted 1–5 rubric scores to reach a consensus deliverable.
4. **Git Audit Trail & CI:** Every deliberation transcript is committed to Git for full transparency and verified with automated \`unittest\` checks on GitHub Actions.

## 3. Skills & Tech Stack Breakdown

| Area / Purpose | Skill / Tool Used | Why It Was Used |
| --- | --- | --- |
| Core Orchestrator | Python 3.12 (Standard Library) | Runs with zero third-party runtime dependencies for maximum portability |
| Multi-Model Integration | OpenRouter / LLM APIs | Queries multiple independent AI models for adversarial cross-critique |
| Scoring & Consensus | Weighted 1–5 Rubric Engine | Scores competing arguments quantitatively instead of relying on guesswork |
| Traceability | Git Audit Trails | Commits transcripts and final deliverables with verifiable commit history |
| Quality & Automation | Python unittest, GitHub Actions CI | Validates scoring and debate flows automatically on every push |`,

  faultflow: `## 1. What It Does

**FaultFlow** is a multi-tenant webhook delivery gateway built by **Sumeet Kanhiya** that stops critical event notifications (like payment or order updates) from getting lost when external servers go down. It accepts incoming events in under 25 milliseconds, prevents duplicate deliveries, retries failed targets safely, and shows live delivery telemetry.

## 2. How It Works

1. **Fast Deduplicated Ingress:** Incoming webhooks pass Zod schema checks and an atomic Redis \`SETNX\` idempotency lock in under 25ms so duplicate requests never trigger twice.
2. **Queued Delivery Workers:** A 20-worker BullMQ cluster signs payloads with HMAC-SHA256 headers and delivers them with 5-second timeouts.
3. **Automatic Retries & Dead-Letter Queue (DLQ):** Failed deliveries back off exponentially with random jitter; exhausted jobs move to a DLQ with rate-throttled (50 req/s) replay controls.
4. **Live Telemetry Stream:** Operators watch delivery rates, failure spikes, and DLQ alerts in real time through Server-Sent Events (SSE).

## 3. Skills & Tech Stack Breakdown

| Area / Purpose | Skill / Tool Used | Why It Was Used |
| --- | --- | --- |
| Operations Dashboard | Next.js 14, TypeScript, Zustand, Tailwind CSS | Provides live telemetry charts, trace inspection, and DLQ replay controls |
| Ingress & Validation | Node.js, TypeScript, Zod | Validates incoming webhook payloads and enforces sub-25ms API ingress |
| Queue & Idempotency | BullMQ, Redis (SETNX) | Runs 20 concurrent delivery workers and prevents duplicate event processing |
| Persistent Event Storage | PostgreSQL | Stores historical delivery logs, error traces, and large event payloads |
| Security & Live Updates | HMAC-SHA256, Server-Sent Events (SSE) | Cryptographically signs outgoing webhooks and streams live metrics to the UI |`,

  "sock-io": `## 1. What It Does

**Sock.io** is a real-time messaging and peer-to-peer voice communication web app built by **Sumeet Kanhiya**. Users can send instant 1-on-1 or group messages, make browser-to-browser voice calls, and keep composing messages even when offline—with automatic sync as soon as internet connectivity returns.

## 2. How It Works

1. **Instant Messaging & Presence:** Socket.io delivers direct and group messages with typing indicators, read receipts, and online status backed by a Redis adapter.
2. **Peer-to-Peer Voice Calls:** WebRTC establishes direct audio calls between users using STUN NAT traversal, with call controls and call history tracking.
3. **Offline-First Message Queue:** Messages written offline are saved locally in IndexedDB and synced automatically when the user reconnects.
4. **Secure Accounts & PWA Install:** Users register with JWT authentication, email OTP verification, and can install the app on desktop or mobile as a Progressive Web App.

## 3. Skills & Tech Stack Breakdown

| Area / Purpose | Skill / Tool Used | Why It Was Used |
| --- | --- | --- |
| Frontend & Offline Storage | React 19, IndexedDB, PWA (Service Worker) | Delivers responsive chat UI and queues offline messages locally |
| Real-Time Chat & Scaling | Node.js, Socket.io, Redis | Handles sub-24ms P99 messaging and syncs presence across server instances |
| Voice Calling | WebRTC (STUN) | Enables direct peer-to-peer browser voice calls with low latency |
| Database | MongoDB (Mongoose) | Stores user profiles, contacts, group metadata, and chat history |
| Security | JWT, Zod, Helmet | Protects user sessions, validates payloads, and secures API headers |`,
};
