import {
  Project,
  Experience,
  Education,
  Profile,
  SkillCategory,
  CoreCompetency,
} from "../types";
export type {
  Project,
  Experience,
  Education,
  Profile,
  SkillCategory,
  CoreCompetency,
};

export const profile: Profile = {
  name: "Sumeet Kanhiya",
  tagline: "Full Stack Engineer | TypeScript, Java (Spring Boot) & Python",
  location: "Saddar, Karachi, Pakistan",
  phone: "+92 323 3173188",
  bio: "3rd-year Computer Science undergraduate at Dawood University of Engineering & Technology (DUET), Karachi, specializing in Full Stack web engineering and distributed backend systems. Hands-on expertise building production-grade applications with Java 21 (Spring Boot 4.2), TypeScript (React 19, Next.js, Node.js, Express), and Python, backed by PostgreSQL (Neon, pgvector), MongoDB, Redis, and Apache Kafka. Experienced in low-latency real-time architectures (Socket.io, SSE), background job pipelines (BullMQ, Virtual Threads), deterministic schema drift detection, and grounded Gemini LLM workflows. Proven ability to own end-to-end delivery from relational modeling, auth (JWT, OAuth 2.0, RBAC), and SSRF-hardened APIs to automated testing, OpenTelemetry observability, and cloud deployments on Vercel and Render.",
  email: "sumeetkanhiya11@gmail.com",
  github: "https://github.com/sumeetkl11",
  linkedin: "https://www.linkedin.com/in/sumeet-kanhiya/",
};

export const projects: Project[] = [
  {
    id: "silentcore",
    title: "SilentCore",
    category: "JAVA 21 · SPRING BOOT 4.2 · KAFKA",
    tagline: "API Uptime, Keep-Alive & Deterministic Schema Drift Monitor.",
    description:
      "Built a value-free JSON AST schema drift engine and 10-minute Keep-Alive scheduler using Java 21 Virtual Threads and PostgreSQL FOR UPDATE SKIP LOCKED, catching breaking field removals and type flips behind HTTP 200 responses without storing PII. Decoupled incident alerts across 3 Aiven Kafka topics with a 15-minute Upstash Redis cooldown, Resilience4j circuit breakers, DNS-resolving SSRF guard, AES-256-GCM encrypted headers/BYOK, and grounded Gemini + pgvector (768d) RAG.",
    techStack: [
      "Java 21",
      "Spring Boot 4.2",
      "React 19",
      "TypeScript 7",
      "Neon PostgreSQL",
      "Upstash Redis",
      "Aiven Kafka",
      "OpenTelemetry",
    ],
    metrics: [
      { label: "Keep-Alive", value: "10 min" },
      { label: "Kafka Topics", value: "3 decoupled" },
    ],
    highlights: [
      "Built a value-free JSON AST schema drift engine and 10-minute Keep-Alive scheduler using Java 21 Virtual Threads and PostgreSQL FOR UPDATE SKIP LOCKED, catching breaking field removals and type flips behind HTTP 200 responses without storing PII.",
      "Decoupled incident alerts across 3 Aiven Kafka topics with a 15-minute Upstash Redis cooldown, Resilience4j circuit breakers, DNS-resolving SSRF guard, AES-256-GCM encrypted headers/BYOK, and grounded Gemini + pgvector (768d) RAG.",
    ],
    liveUrl: "https://silentcore-ops.vercel.app",
    repoUrl: "https://github.com/sumeetkl11/SilentCore",
    defaultBranch: "main",
    iframeAllowed: true,
  },
  {
    id: "linkforge",
    title: "Linkforge",
    category: "REACT 19 · EXPRESS 5 · NEON",
    tagline: "4-module team collaboration workspace with real-time pub/sub sync.",
    description:
      "Built a 4-module team collaboration workspace (chat, Kanban board, wiki, directory) using Socket.io and @socket.io/redis-adapter for real-time multi-instance pub/sub synchronization. Implemented PostgreSQL (Neon) schemas, Redis caching, Google/GitHub OAuth 2.0, JWT verification, Nodemailer invites, and Gemini API task drafting.",
    techStack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Express 5",
      "PostgreSQL (Neon)",
      "Socket.io",
      "Redis",
      "Passport OAuth",
      "Gemini API",
    ],
    metrics: [
      { label: "Integrated Modules", value: "4 suites" },
      { label: "Multi-Instance Sync", value: "Redis Adapter" },
    ],
    highlights: [
      "Built a 4-module team collaboration workspace (chat, Kanban board, wiki, directory) using Socket.io and @socket.io/redis-adapter for real-time multi-instance pub/sub synchronization.",
      "Implemented PostgreSQL (Neon) schemas, Redis caching, Google/GitHub OAuth 2.0, JWT verification, Nodemailer invites, and Gemini API task drafting.",
    ],
    liveUrl: "https://linkforge-mauve.vercel.app",
    repoUrl: "https://github.com/sumeetkl11/Linkforge",
    defaultBranch: "Linkforge-v2",
    iframeAllowed: true,
  },
  {
    id: "chefcraft",
    title: "ChefCraft",
    category: "PERN · GROQ & GEMINI API",
    tagline: "AI recipe & meal planner with dietary filtering and grocery compilation.",
    description:
      "Built a full-stack meal planner with dietary filtering, PostgreSQL relational schemas, Redis-backed rate limiting, and automated weekly grocery list compilation. Powered by React 19, Express 5, Socket.io real-time updates, express-validator, Helmet security middleware, Groq API, and Gemini API.",
    techStack: [
      "React 19",
      "Express 5",
      "PostgreSQL",
      "Redis",
      "Socket.io",
      "Groq API",
      "Gemini API",
      "Helmet",
    ],
    metrics: [
      { label: "AI Engines", value: "Groq + Gemini" },
      { label: "Protection", value: "Helmet + Rate Limit" },
    ],
    highlights: [
      "Built a full-stack meal planner with dietary filtering, PostgreSQL relational schemas, Redis-backed rate limiting, and automated weekly grocery list compilation using Groq API and Gemini API.",
    ],
    liveUrl: "https://chef-craft.vercel.app",
    repoUrl: "https://github.com/sumeetkl11/ChefCraft",
    defaultBranch: "PRD-v2",
    iframeAllowed: true,
  },
  {
    id: "agent-debate",
    title: "Agent Debate",
    category: "PYTHON 3.12 · GITHUB ACTIONS",
    tagline: "Zero-dependency Multi-LLM Council Runner with Git audit trails.",
    description:
      "Wrote a zero-dependency Python 3.12 CLI that orchestrates multi-model critique rounds across LLMs via OpenRouter APIs, aggregates weighted 1–5 rubric scores, and commits full transcripts to Git with automated unittest verification and GitHub Actions CI.",
    techStack: [
      "Python 3.12 (stdlib)",
      "OpenRouter/LLM APIs",
      "Git Audit Trails",
      "unittest",
      "GitHub Actions",
    ],
    metrics: [
      { label: "Dependencies", value: "Zero (stdlib)" },
      { label: "Rubric Scale", value: "1–5 weighted" },
    ],
    highlights: [
      "Wrote a zero-dependency Python CLI that orchestrates multi-model critique rounds across LLMs, aggregates weighted 1-5 rubric scores, and commits transcripts to Git with unit test verification.",
    ],
    repoUrl: "https://github.com/sumeetkl11/agent-debate",
    defaultBranch: "main",
    iframeAllowed: false,
  },
  {
    id: "faultflow",
    title: "FaultFlow",
    category: "NEXT.JS · BULLMQ · REDIS",
    tagline: "Multi-Tenant Webhook Gateway with DLQ replay and SSE live telemetry.",
    description:
      "Built a webhook ingress and delivery worker using BullMQ, atomic Redis SETNX idempotency, HMAC-SHA256 payload signing, and exponential backoff with jitter. Added Dead-Letter Queue (DLQ) replay controls, Server-Sent Events (SSE) live telemetry, and automated E2E and security test suites.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Zustand",
      "Zod",
    ],
    metrics: [
      { label: "Ingress Latency", value: "<25ms" },
      { label: "DLQ Replay", value: "50 req/s" },
    ],
    highlights: [
      "Built a webhook ingress and delivery worker using BullMQ, atomic Redis SETNX idempotency, HMAC-SHA256 payload signing, and exponential backoff with jitter.",
      "Added Dead-Letter Queue (DLQ) replay controls, Server-Sent Events (SSE) live telemetry, and automated E2E and security test suites.",
    ],
    repoUrl: "https://github.com/sumeetkl11/FaultFlow_WebHook",
    defaultBranch: "poc-build",
    iframeAllowed: false,
  },
  {
    id: "sock-io",
    title: "Sock.io",
    category: "WEBRTC · REAL-TIME",
    tagline: "Peer-to-peer WebRTC voice engine and real-time messaging hub.",
    description:
      "Full-stack communication suite combining low-latency Socket.io messaging with WebRTC peer-to-peer audio calls and STUN NAT traversal. Backed by MongoDB Atlas, a Redis adapter for multi-instance socket mapping, and IndexedDB for offline-first message queues.",
    techStack: [
      "React 19",
      "Node.js",
      "Socket.io",
      "WebRTC",
      "MongoDB",
      "Redis",
      "IndexedDB",
      "PWA",
    ],
    metrics: [
      { label: "WebSocket Sync", value: "<24ms P99" },
      { label: "Offline Queue", value: "IndexedDB" },
    ],
    highlights: [
      "Real-time direct and group messaging over Socket.io with WebRTC peer-to-peer voice calls and STUN NAT traversal.",
      "Offline-first IndexedDB message queue paired with service worker asset caching and JWT authentication.",
    ],
    liveUrl: "https://sock-io.onrender.com",
    repoUrl: "https://github.com/sumeetkl11/Sock.io",
    defaultBranch: "prd-ready",
    iframeAllowed: false,
  },
];

export const experiences: Experience[] = [
  {
    id: "freelance",
    role: "Freelance Web Developer",
    company: "Private Clients (Under NDA)",
    period: "Dec 2024 — Present",
    description:
      "Built full-stack web applications for private clients under non-disclosure agreements (client names and repositories confidential), handling PostgreSQL schemas, REST APIs, and responsive UI. Implemented JWT and Google/GitHub OAuth 2.0 authentication, input validation, and production deployments on Vercel and Render.",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    highlights: [
      "Built full-stack web applications for private clients under non-disclosure agreements (client names and repositories confidential), handling PostgreSQL schemas, REST APIs, and responsive UI.",
      "Implemented JWT and Google/GitHub OAuth 2.0 authentication, input validation, and production deployments on Vercel and Render.",
    ],
  },
];

export const education: Education[] = [
  {
    id: "duet-bs",
    degree: "B.S. in Computer Science (3rd Year)",
    institution: "Dawood University of Engineering & Technology (DUET), Karachi",
    period: "Nov 2024 — Dec 2028 (Expected)",
    description:
      "Undergraduate computer science curriculum focused on relational database management systems, distributed systems, algorithms, operating systems, and software engineering.",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Software Engineering",
      "Computer Networks",
      "Object-Oriented Programming (OOP)",
      "Operating Systems",
      "Agile Methodologies",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Java 21", "TypeScript", "JavaScript (ES6+)", "Python", "SQL", "C++"],
  },
  {
    category: "Frontend",
    items: [
      "React 19",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
      "Framer Motion",
      "React Three Fiber",
    ],
  },
  {
    category: "Backend & Real-Time",
    items: [
      "Spring Boot 4.2",
      "Node.js",
      "Express",
      "Flask",
      "Apache Kafka",
      "REST APIs",
      "Socket.io",
      "SSE",
      "BullMQ",
      "Resilience4j",
      "JWT",
      "OAuth 2.0",
      "Zod",
    ],
  },
  {
    category: "Databases & Caching",
    items: [
      "PostgreSQL (Neon, pgvector)",
      "MongoDB (Mongoose)",
      "Redis (Pub/Sub, Rate Limiting)",
      "IndexedDB",
    ],
  },
  {
    category: "Testing, CI & Tools",
    items: [
      "JUnit 5",
      "Python unittest",
      "E2E Tests (tsx)",
      "OpenTelemetry",
      "Git",
      "GitHub Actions CI",
      "Helmet",
      "Resend",
      "Vercel",
      "Render",
      "Gemini API",
    ],
  },
];

export const coreCompetencies: CoreCompetency[] = [
  {
    title: "Distributed Backend & Messaging",
    description:
      "Java 21 Virtual Threads, Spring Boot 4.2, Apache Kafka event pipelines, Resilience4j circuit breakers, and BullMQ worker clusters.",
  },
  {
    title: "Full-Stack Web & State Architecture",
    description:
      "React 19, Next.js, TypeScript, Zustand, and TanStack Query backed by normalized PostgreSQL (Neon) and Redis caching.",
  },
  {
    title: "Real-Time Protocols & AI Workflows",
    description:
      "Low-latency Socket.io pub/sub (@socket.io/redis-adapter), Server-Sent Events (SSE), WebRTC, and grounded Gemini + pgvector (768d) RAG.",
  },
  {
    title: "Security, Testing & Observability",
    description:
      "JWT, Google/GitHub OAuth 2.0, RBAC, SSRF guards, HMAC-SHA256 signing, JUnit 5 / unittest / E2E suites, and OpenTelemetry.",
  },
];

export const techMarqueeItems = [
  "Java 21",
  "Spring Boot 4.2",
  "TypeScript",
  "Next.js",
  "React 19",
  "Python",
  "PostgreSQL · pgvector",
  "Apache Kafka",
  "Redis",
  "BullMQ",
  "Socket.io",
  "Node.js",
  "OpenTelemetry",
  "GitHub Actions",
  "Tailwind CSS",
  "DUET · Karachi",
];

export const katanaSkills = [
  { id: "typescript", name: "TypeScript", color: "#3178C6" },
  { id: "java", name: "Java 21", color: "#F89820" },
  { id: "springboot", name: "Spring Boot", color: "#6DB33F" },
  { id: "nextjs", name: "Next.js", color: "#E2E8F0" },
  { id: "react", name: "React 19", color: "#61DAFB" },
  { id: "python", name: "Python", color: "#3776AB" },
  { id: "postgresql", name: "PostgreSQL", color: "#336791" },
  { id: "kafka", name: "Apache Kafka", color: "#E5E7EB" },
  { id: "redis", name: "Redis", color: "#EF4444" },
  { id: "nodejs", name: "Node.js", color: "#6BBF59" },
  { id: "bullmq", name: "BullMQ", color: "#F59E0B" },
  { id: "socketio", name: "Socket.io", color: "#06B6D4" },
];
