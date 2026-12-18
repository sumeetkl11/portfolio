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
    id: "chefcraft-backend",
    role: "Backend Developer",
    company: "ChefCraft (Production Project)",
    period: "Mar 2025 — Jun 2025",
    description: "Engineered 25+ RESTful API endpoints using Node.js & Express.js. Integrated Google Gemini API with structured prompt design and multi-tier model fallbacks, achieving deterministic JSON output schemas with sub-2s generation latency.",
    tags: ["Node.js", "Express", "Gemini API", "PostgreSQL", "MongoDB"],
    highlights: [
      "Engineered 25+ RESTful API endpoints using Node.js & Express.js, cutting manual meal-plan configuration time by 80% and reducing data retrieval latency by 25% via optimized indexing.",
      "Integrated Google Gemini API with structured prompt design and multi-tier model fallbacks (gemini-2.5-flash / gemini-2.0-flash), achieving deterministic JSON output schemas with sub-2s latency.",
      "Optimized PostgreSQL & MongoDB database queries and generation algorithms, decreasing API response times by over 200ms while managing Git-based continuous deployments.",
    ],
  },
  {
    id: "freelance",
    role: "Freelance Web Developer",
    company: "Independent Clients",
    period: "Dec 2024 — Present",
    description: "Delivered 2+ end-to-end full-stack web applications for clients across SaaS, e-commerce, and content platforms using Agile/Scrum sprint cycles. Architected performance-optimized, responsive frontends with React and Tailwind CSS.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Full-Stack", "Agile"],
    highlights: [
      "Delivered 2+ end-to-end full-stack web applications for clients across SaaS, e-commerce, and content platforms using Agile/Scrum sprint cycles.",
      "Architected performance-optimized, responsive frontends with React, Next.js, TypeScript, and Tailwind CSS, improving page load speeds by 30% and boosting Core Web Vitals.",
    ],
  }
];

export const education: Education[] = [
  {
    id: "duet-bs",
    degree: "B.S. in Computer Science",
    institution: "Dawood University of Engineering & Technology (DUET), Karachi",
    period: "Nov 2024 — Dec 2028 (Expected)",
    description: "Rigorous foundation in relational database management systems (RDBMS), multithreading, concurrency control, and deterministic algorithm optimization.",
    coursework: [
      "Database Management Systems",
      "Software Engineering",
      "Computer Networks",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Agile Methodologies",
    ],
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Backend & Real-Time",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Socket.io",
      "WebSockets",
      "WebRTC",
      "BullMQ",
      "SSE",
      "JWT",
      "OAuth 2.0",
      "Zod",
      "Nodemailer",
    ],
  },
  {
    category: "Frontend & State",
    items: [
      "React 19",
      "Next.js 16",
      "Redux Toolkit",
      "Context API",
      "Vite",
      "Tailwind CSS v4",
      "Three.js",
      "GSAP",
      "Framer Motion",
    ],
  },
  {
    category: "Databases & Caching",
    items: [
      "PostgreSQL (Neon)",
      "MongoDB Atlas",
      "MySQL",
      "Redis (Pub/Sub & Adapters)",
      "Prisma ORM",
    ],
  },
  {
    category: "Tools, DevOps & AI",
    items: [
      "Docker",
      "Git & GitHub",
      "CI/CD",
      "Vercel",
      "Render",
      "Postman",
      "Gemini API",
      "Groq",
      "Agile/Scrum",
    ],
  },
];

export const coreCompetencies: CoreCompetency[] = [
  {
    title: "Real-Time & Distributed Systems",
    description:
      "Event-driven architecture with Socket.io, WebRTC peer-to-peer media, BullMQ 20-worker queues, and Redis multi-node pub/sub scaling.",
  },
  {
    title: "Database Design & Optimization",
    description:
      "Normalized PostgreSQL / MySQL relational schemas with indexing, atomic Redis SETNX idempotency, and MongoDB aggregation pipelines.",
  },
  {
    title: "AI Integration & Prompt Engineering",
    description:
      "Structured prompt design for Google Gemini API & Groq with deterministic JSON output schemas and multi-tier fallback queues.",
  },
  {
    title: "Full-Stack Security & DevOps",
    description:
      "HMAC-SHA256 webhook verification, OAuth 2.0 / JWT session validation, Docker containerization, and Agile sprint workflows.",
  },
];

export const techMarqueeItems = [
  "PERN Stack", "Next.js 16", "React 19", "TypeScript", "Node.js", 
  "PostgreSQL", "Express.js", "REST APIs", "Full-Stack", "Gemini API", 
  "Groq", "Git & GitHub", "Docker", "WebSockets", "Redis", 
  "Tailwind CSS", "Framer Motion", "DUET · Karachi"
];

export const katanaSkills = [
  { id: "typescript", name: "TypeScript", color: "#3178C6" },
  { id: "nextjs",     name: "Next.js",    color: "#E2E8F0" },
  { id: "postgresql", name: "PostgreSQL", color: "#336791" },
  { id: "react",      name: "React",      color: "#61DAFB" },
  { id: "nodejs",     name: "Node.js",    color: "#6BBF59" },
  { id: "redis",      name: "Redis",      color: "#EF4444" },
  { id: "gemini",     name: "Gemini API", color: "#8B5CF6" },
  { id: "websockets", name: "WebSockets", color: "#06B6D4" },
  { id: "express",    name: "Express.js", color: "#EAB308" },
  { id: "git",        name: "Git & GitHub", color: "#F05032" },
];