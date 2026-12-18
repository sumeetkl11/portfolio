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
    id: "faultflow",
    title: "FaultFlow",
    category: "DISTRIBUTED SYSTEMS · BROKER",
    tagline: "Resilient Multi-Tenant Webhook Orchestration & Telemetry Gateway.",
    description: "High-throughput webhook delivery engine featuring sub-25ms API ingress and atomic Redis SETNX idempotency. Coordinates 20-worker BullMQ clusters with HMAC-SHA256 signatures, exponential jitter backoff, DLQ rate throttling, and live SSE telemetry.",
    techStack: ["Node.js", "Express", "BullMQ", "Redis", "PostgreSQL", "SSE", "Zod"],
    metrics: [
      { label: "Ingress Latency", value: "<25ms" },
      { label: "DLQ Remediation", value: "50 req/s" }
    ],
    repoUrl: "https://github.com/sumeetkl11/FaultFlow_WebHook",
  },
  {
    id: "chefcraft",
    title: "ChefCraft",
    category: "GEMINI API · MULTIMODAL",
    tagline: "Multimodal recipe synthesis engine generating real-time culinary paths.",
    description: "AI-driven meal-planning platform leveraging Google Gemini API structured prompt matrices to synthesize tailored dietary regimens in sub-2 seconds. Features 25+ Express REST endpoints with PostgreSQL query caching, slashing retrieval latency by 25%.",
    techStack: ["Gemini API", "Next.js", "Express.js", "PostgreSQL", "MongoDB", "Tailwind CSS"],
    metrics: [
      { label: "Generation Latency", value: "<2s" },
      { label: "Retrieval Speedup", value: "+25%" }
    ],
    liveUrl: "https://chef-craft.vercel.app/",
    repoUrl: "https://github.com/sumeetkl11/ChefCraft",
  },
  {
    id: "linkforge",
    title: "Linkforge",
    category: "COLLABORATION · AI PIPELINE",
    tagline: "Modular team collaboration ecosystem with real-time sync and AI sprint planning.",
    description: "4-module workspace unifying team chat, Kanban boards, project wikis, and member directories. Scaled across 500+ concurrent connections via Socket.io and Redis pub/sub, integrating the Gemini API for intelligent sprint planning and task prioritization.",
    techStack: ["React 19", "TypeScript", "Node.js", "PostgreSQL", "Socket.io", "Redis", "Gemini API"],
    metrics: [
      { label: "Concurrent Scale", value: "500+ users" },
      { label: "Integrated Modules", value: "4 suites" }
    ],
    liveUrl: "https://linkforge-mauve.vercel.app/",
    repoUrl: "https://github.com/sumeetkl11/Linkforge",
  },
  {
    id: "sock-io",
    title: "Sock.io",
    category: "WEBRTC · REAL-TIME",
    tagline: "Peer-to-peer binary streaming engine and real-time messaging hub.",
    description: "Full-stack communication suite combining low-latency WebSocket messaging with WebRTC peer-to-peer audio calls and STUN NAT traversal. Backed by MongoDB Atlas, a Redis adapter for multi-instance socket mapping, and IndexedDB for offline-first message queues.",
    techStack: ["React 19", "Node.js", "Socket.io", "WebRTC", "MongoDB", "Redis", "PWA"],
    metrics: [
      { label: "WebSocket Sync", value: "<24ms P99" },
      { label: "Concurrent Scale", value: "500+ users" }
    ],
    liveUrl: "https://sock-io.onrender.com/",
    repoUrl: "https://github.com/sumeetkl11/Sock.io",
  }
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