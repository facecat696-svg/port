export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  featured: boolean;
  problem: string;
  solution: string;
  architecture: string[];
  techStack: string[];
  challenges: string;
  lessonsLearned: string;
  futureImprovements: string;
  links: {
    demo: string;
    github: string;
  };
}

export interface FocusArea {
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface Philosophy {
  title: string;
  tagline: string;
  description: string;
  snippet: string;
}

export interface TechItem {
  name: string;
  level: number; // 1-5
  category:
    | "Languages"
    | "Frontend"
    | "Backend"
    | "Databases"
    | "Infrastructure"
    | "AI"
    | "Dev Tools";
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
  technologies: string[];
  impactMetric: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
}

export const portfolioData = {
  name: "Ezekiel Olumide Samson",
  aliases: ["olurocks", "Astralf0x", "Psyxhval"],
  title: "Backend Engineer | AI/ML Integration",
  tagline: "Building scalable backend systems, APIs, and AI-powered products.",
  about:
    "I'm a backend engineer with 4+ years of experience designing and building scalable backend systems, APIs, and data-driven applications using Python, Node.js, Rust, and PostgreSQL. I specialize in integrating AI/ML capabilities into production platforms — LLM-powered applications, NLP pipelines, and intelligent content generation systems.",
  stats: {
    yearsExp: "4+",
    sdkDevelopers: "1,700+", // Oxyde SDK adoption
    uptime: "99.95%", // Adeos payment gateway
    systemsShipped: "5+", // number of production roles/systems
  },
  socials: {
    email: "olusameze@gmail.com",
    github: "https://github.com/olurocks",
    linkedin: "https://linkedin.com/in/olurocks",
    twitter: "https://twitter.com/_d_aslan",
    discord: "psyxhval",
  },
};

export const focusAreas: FocusArea[] = [
  {
    title: "Backend & API Engineering",
    description:
      "Designing RESTful APIs, authentication systems, and high-throughput server logic for production platforms.",
    icon: "Server",
    details: ["Node.js/Express", "FastAPI", "JWT & RBAC", "WebSockets"],
  },
  {
    title: "AI/LLM Integration",
    description:
      "Building NLP pipelines and LLM-powered features into production products, with a focus on cost-efficient inference.",
    icon: "Cpu",
    details: [
      "OpenRouter",
      "NLP Pipelines",
      "Prompt Engineering",
      "Content Generation",
    ],
  },
  {
    title: "Rust & Systems Programming",
    description:
      "Contributing to a production Rust SDK powering LLM-driven NPCs across game engines.",
    icon: "Zap",
    details: [
      "Rust SDK Design",
      "FFI (C#/C++)",
      "Async Pipelines",
      "Cross-platform Targets",
    ],
  },
  {
    title: "Databases & Infrastructure",
    description:
      "Tuning relational and NoSQL databases for concurrency, and deploying with Docker/Kubernetes on AWS.",
    icon: "Database",
    details: ["PostgreSQL", "DynamoDB", "Docker & Kubernetes", "AWS S3"],
  },
];

export const philosophyList: Philosophy[] = [
  {
    title: "Simple Solutions Over Clever Ones",
    tagline: "Simplicity is the ultimate sophistication in software design.",
    description:
      "Clever code is hard to read, harder to debug, and fragile to extend. I prioritize readable, boring code that operates flawlessly. I strive to eliminate accidental complexity, keeping system design maps as flat and modular as possible.",
    snippet: `// Clever but fragile (Avoid)
const process = (a) => a.reduce((x, y) => ({ ...x, [y.id]: y.val }), {});

// Boring, readable, fast (Prefer)
function indexById(items) {
  const index = new Map();
  for (const item of items) {
    index.set(item.id, item.value);
  }
  return index;
}`,
  },
  {
    title: "Clean Architecture & Modularity",
    tagline: "Separate business logic from external frameworks.",
    description:
      "Software should be built such that database systems, UI layers, and messaging transports can be swapped with zero impact on the core domain logic. I rely on strict boundary protocols and dependency injection structures.",
    snippet: `// Clean separation: Domain decoupled from Express or DB ORM
export class OrderService {
  constructor( orderRepository: IOrderRepository) {}

  async createOrder(orderData: OrderEntity): Promise<Order> {
    orderData.validate(); // Business domain constraint
    return this.orderRepository.save(orderData);
  }
}`,
  },
  {
    title: "Developer Experience (DX) Matters",
    tagline: "Great software is built by frictionless teams.",
    description:
      "A developer should be able to clone a repository, run a single setup command, and have a fully simulated local environment up in under two minutes. Strict type safety, clear pull request checklists, and automated lints are non-negotiable.",
    snippet: `# Dev setup: One command launches PostgreSQL, Redis, and app server
$ make dev-setup
✔ Checking pre-requisites... OK
✔ Pulling docker images... OK
✔ Executing migration scripts... OK
✔ Local Server online at http://localhost:3000`,
  },
  {
    title: "Shipping Matters",
    tagline: "An unlaunched product helps zero users.",
    description:
      "Continuous deployment is a core system pillar. I build robust feature-flag wrappers and canary testing pipelines to ensure that we can ship daily without compromising uptime. Iterative improvement beats static perfection.",
    snippet: `// Safe execution guarded by remote feature flags
if (featureFlags.isEnabled("new-payment-gateway")) {
  await stripeV2Service.process(paymentPayload);
} else {
  await stripeLegacyService.process(paymentPayload);
}`,
  },
];

// export const techStack: TechItem[] = [
//   // Languages
//   { name: "TypeScript", level: 5, category: "Languages" },
//   { name: "Rust", level: 4, category: "Languages" },
//   { name: "JavaScript", level: 5, category: "Languages" },
//   { name: "Python", level: 4, category: "Languages" },
//   { name: "SQL", level: 5, category: "Languages" },
//   { name: "HTML5/CSS3", level: 5, category: "Languages" },

//   // Frontend
//   { name: "React", level: 5, category: "Frontend" },
//   { name: "Next.js", level: 5, category: "Frontend" },
//   { name: "Tailwind CSS", level: 5, category: "Frontend" },
//   { name: "Framer Motion", level: 4, category: "Frontend" },
//   { name: "Redux Toolkit", level: 4, category: "Frontend" },
//   { name: "Vite", level: 5, category: "Frontend" },

//   // Backend
//   { name: "Node.js", level: 5, category: "Backend" },
//   { name: "Express.js", level: 5, category: "Backend" },
//   { name: "FastAPI", level: 4, category: "Backend" },
//   { name: "NestJS", level: 4, category: "Backend" },
//   { name: "WebSockets", level: 5, category: "Backend" },
//   { name: "gRPC", level: 3, category: "Backend" },

//   // Databases
//   { name: "PostgreSQL", level: 5, category: "Databases" },
//   { name: "Redis", level: 5, category: "Databases" },
//   { name: "MongoDB", level: 4, category: "Databases" },
//   { name: "Pinecone", level: 4, category: "Databases" },
//   { name: "Supabase", level: 5, category: "Databases" },

//   // Infrastructure
//   { name: "Docker", level: 4, category: "Infrastructure" },
//   { name: "Kubernetes", level: 3, category: "Infrastructure" },
//   { name: "AWS", level: 4, category: "Infrastructure" },
//   { name: "Google Cloud Platform", level: 4, category: "Infrastructure" },
//   { name: "GitHub Actions", level: 5, category: "Infrastructure" },
//   { name: "Terraform", level: 3, category: "Infrastructure" },

//   // AI
//   { name: "Gemini API", level: 5, category: "AI" },
//   { name: "LangChain", level: 4, category: "AI" },
//   { name: "OpenAI API", level: 5, category: "AI" },
//   { name: "Hugging Face", level: 3, category: "AI" },

//   // Dev Tools
//   { name: "Git & GitHub", level: 5, category: "Dev Tools" },
//   { name: "Vim / VS Code", level: 5, category: "Dev Tools" },
//   { name: "Linux Terminal", level: 5, category: "Dev Tools" },
//   { name: "Postman / Bruno", level: 5, category: "Dev Tools" }
// ];

export const techStack: TechItem[] = [
  // Languages
  { name: "Typescript", level: 5, category: "Languages" },
  { name: "JavaScript / Node.js", level: 5, category: "Languages" },
  { name: "Rust", level: 4, category: "Languages" },
  { name: "SQL", level: 5, category: "Languages" },
  { name: "Python", level: 3, category: "Languages" },

  // Backend
  { name: "Express.js", level: 5, category: "Backend" },
  { name: "FastAPI", level: 4, category: "Backend" },
  { name: "Sequelize", level: 4, category: "Backend" },
  { name: "WebSockets (Socket.io)", level: 4, category: "Backend" },
  { name: "REST API Design", level: 5, category: "Backend" },

  // Frontend
  { name: "React", level: 5, category: "Frontend" },
  { name: "Next.js", level: 5, category: "Frontend" },
  { name: "Tailwind CSS", level: 5, category: "Frontend" },
  { name: "Framer Motion", level: 4, category: "Frontend" },
  { name: "Redux Toolkit", level: 4, category: "Frontend" },
  { name: "Vite", level: 5, category: "Frontend" },

  // Databases
  { name: "PostgreSQL", level: 5, category: "Databases" },
  { name: "DynamoDB", level: 4, category: "Databases" },
  { name: "SQL Server", level: 3, category: "Databases" },

  // Infrastructure
  { name: "Docker", level: 4, category: "Infrastructure" },
  { name: "Kubernetes", level: 3, category: "Infrastructure" },
  { name: "AWS S3", level: 4, category: "Infrastructure" },
  { name: "GitLab CI/CD", level: 4, category: "Infrastructure" },

  // AI
  { name: "OpenRouter API", level: 4, category: "AI" },
  { name: "NLP Pipelines", level: 4, category: "AI" },
  { name: "Prompt Engineering", level: 4, category: "AI" },
  { name: "ElevenLabs API", level: 3, category: "AI" },

  // Dev Tools
  { name: "Git & GitHub/GitLab", level: 5, category: "Dev Tools" },
  { name: "Swagger / OpenAPI", level: 5, category: "Dev Tools" },
  { name: "Linux Terminal", level: 4, category: "Dev Tools" },
];

export const experienceTimeline: Experience[] = [
  {
    role: "Software Developer",
    company: "Chattatutor",
    duration: "01/2026 – Present",
    description:
      "Building ML-powered backend APIs for AI-driven course, flashcard, and quiz generation from PDF documents.",
    achievements: [
      "Designed and deployed ML-powered backend APIs for AI-driven course, flashcard, and quiz generation from PDF documents — applying NLP pipelines to extract, structure, and deliver educational content to 400+ learners.",
      "Replaced OpenAI with OpenRouter for PDF-processing ML inference, reducing LLM API costs by 70% while maintaining output quality.",
      "Built data pipelines for learner progress analytics; modeled DynamoDB schemas for lessons, flashcards, and quiz results, enabling data-driven personalization.",
      "Implemented JWT authentication with role-based access control (RBAC) across student, parent, and professional tiers; integrated Study Teams for collaborative, group-scoped content access.",
      "Delivered interactive React visualizations of AI-generated lessons to improve learner comprehension time.",
    ],
    technologies: [
      "Python",
      "Node.js",
      "DynamoDB",
      "OpenRouter",
      "JWT/RBAC",
      "React",
    ],
    impactMetric: "70% lower LLM costs",
  },
  {
    role: "Rust Developer",
    company: "Oxyde Labs",
    duration: "06/2025 – 01/2026",
    description:
      "Contributing to Oxyde, a Rust SDK for LLM-powered autonomous NPCs used across game engines.",
    achievements: [
      "Contributed to Oxyde: a Rust SDK for LLM-powered autonomous NPCs, used by 1,700+ developers across Unity, Unreal, WebAssembly, and native Rust targets.",
      "Implemented ElevenLabs TTS in Rust with an async generation pipeline, emotion-based voice modulation, and a 50MB audio cache for API efficiency.",
      "Developed a prompt templating system for the Oxyde Rust SDK, adding TOML/JSON/YAML config support and refactoring agent, inference, and audio modules to use the new API.",
      "Extended Unity (C#) and Unreal Engine (C++) FFI bindings to expose the agent emotion vector across the native boundary, enabling animation systems to drive NPC animations from real-time emotional state data.",
      "Maintained clean Git workflows across parallel feature branches in a multi-contributor codebase; followed 12-factor app principles.",
    ],
    technologies: ["Rust", "FFI (C#/C++)", "ElevenLabs API", "TOML/JSON/YAML"],
    impactMetric: "1,700+ SDK developers",
  },
  {
    role: "Backend Developer",
    company: "Afridol Nigeria",
    duration: "01/2024 – 01/2026",
    description:
      "Optimized high-traffic Node.js backend logic and PostgreSQL infrastructure. Ibadan, Nigeria.",
    achievements: [
      "Optimized high-traffic Node.js server-side logic, improving asynchronous operations under growing user demand.",
      "Designed and tuned a PostgreSQL database serving 300+ concurrent users, using indexing and connection pooling to maintain low query latency.",
      "Developed RESTful APIs for dynamic, user-driven content; applied caching, rate limiting, and load balancing to support 300+ concurrent requests.",
      "Implemented real-time communication via WebSockets (Socket.io) for live notifications and peer messaging; documented all endpoints via OpenAPI/Swagger.",
    ],
    technologies: ["Node.js", "PostgreSQL", "Socket.io", "Swagger/OpenAPI"],
    impactMetric: "300+ concurrent users",
  },
  {
    role: "Backend Developer",
    company: "Adeos Nigeria",
    duration: "01/2022 – 06/2023",
    description:
      "Engineered a secure, high-throughput payment gateway. Lagos, Nigeria.",
    achievements: [
      "Engineered a secure, high-throughput payment gateway using Node.js/Express and Stripe API, processing 1,000+ transactions/day at 99.95% uptime.",
      "Designed a real-time transaction logging database, cutting report processing time 25% through optimized indexing and materialized views.",
      "Implemented AES-256 encryption and RBAC to meet PCI-DSS and GDPR compliance requirements.",
    ],
    technologies: ["Node.js", "Express", "Stripe API", "PostgreSQL", "AES-256"],
    impactMetric: "99.95% uptime",
  },
  {
    role: "Backend Developer",
    company: "Skedia",
    duration: "08/2021 – 01/2022",
    description:
      "Built backend services for secure file handling and background processing. Netherlands (Remote).",
    achievements: [
      "Built a background worker to auto-generate PDF preview thumbnails, reducing frontend load times significantly.",
      "Engineered secure file upload/download via AWS S3 with Node.js/Express; implemented JWT auth with granular admin/viewer/editor role permissions.",
    ],
    technologies: ["Node.js", "Express", "AWS S3", "JWT"],
    impactMetric: "Secure S3 pipeline",
  },
];

export const projects: Project[] = [
  {
    id: "oxyde",
    title: "Oxyde",
    tagline:
      "Rust SDK for LLM-powered autonomous NPCs across Unity, Unreal, WebAssembly and native Rust",
    category: "Rust & AI Infrastructure",
    featured: true,
    problem:
      "Game developers building AI-driven NPCs require performant, cross-platform tooling that can expose LLM capabilities, emotional state, voice synthesis, and configurable agent behaviour without sacrificing runtime performance or engine interoperability.",
    solution:
      "Contributed to the Oxyde Rust SDK by implementing an async ElevenLabs text-to-speech pipeline with intelligent audio caching, developing a flexible prompt templating system supporting TOML, JSON and YAML, and extending Unity (C#) and Unreal Engine (C++) FFI bindings to expose NPC emotion vectors for real-time animation systems.",
    architecture: [
      "Game Engine (Unity / Unreal / Rust / WASM)",
      "FFI Bindings (C# / C++) -> Rust SDK Core",
      "Prompt Templates (TOML / JSON / YAML) -> LLM Inference Pipeline",
      "Emotion Vector -> Engine Animation Systems",
      "ElevenLabs Async TTS -> 50MB Audio Cache",
    ],
    techStack: [
      "Rust",
      "Tokio",
      "FFI",
      "Unity",
      "Unreal Engine",
      "ElevenLabs API",
      "TOML",
      "JSON",
      "YAML",
    ],
    challenges:
      "Maintaining a clean, extensible API while exposing Rust data structures across Unity and Unreal through FFI without introducing breaking changes or sacrificing performance. Another challenge was minimizing repeated TTS requests while keeping generated audio responsive.",
    lessonsLearned:
      "Building SDKs requires designing stable developer-facing APIs as much as writing performant code. Strong abstractions, async workflows, configuration-driven systems, and efficient caching significantly improve both developer experience and runtime performance.",
    futureImprovements:
      "Expand the SDK with additional LLM providers, streaming inference, smarter cache invalidation strategies, richer agent memory systems, and improved tooling for engine integrations.",
    links: {
      demo: "https://crates.io/crates/oxyde",
      github: "https://github.com/Oxyde-Labs/Oxyde",
    },
  },

  {
    id: "bitpot",
    title: "BitPot",
    tagline:
      "A no-loss prize savings pool built on Mezo, Bitcoin's economic layer",
    category: "Web3 / Hackathon",
    featured: true,
    problem:
      'Traditional savings offer no upside, and most crypto "high-yield" products ask users to give up custody or take on real principal risk.',
    solution:
      "BitPot lets users deposit Bitcoin-backed MUSD into a shared pool. The principal never leaves the vault — only the yield it earns (via Mezo's institutional vault, managed by August) is distributed to one winner per draw, selected through a provably-fair, deposit-weighted draw. Everyone else keeps 100% of their deposit. Built solo for a hackathon.",
    architecture: [
      "Next.js Frontend -> ethers.js Wallet Connector -> Mezo Testnet (EVM)",
      "User Deposit (MUSD) -> Solidity Pool Contract -> August-managed Yield Vault",
      "Provably-fair Draw Logic (Contract) -> Winner Selection weighted by deposit size & duration",
      "Contract Events -> Frontend Poller -> Pool / Winners / Leaderboard UI",
    ],
    techStack: [
      "Next.js",
      "ethers.js",
      "Solidity",
      "Mezo Testnet (EVM)",
      "Netlify",
    ],
    challenges:
      "The trickiest part was designing deposit-weighted, time-held draw logic that's fair and cheap to verify on-chain, without giving early depositors an unfair edge simply for never withdrawing.",
    lessonsLearned:
      'Working directly with an EVM-compatible Bitcoin L2 reinforced how defensively on-chain randomness and vault integrations need to be designed — small edge cases in draw weighting or yield timing can silently break the "no-loss" guarantee.',
    futureImprovements:
      "Move from testnet to mainnet, expand vault strategy options, and add multi-token support beyond MUSD.",
    links: {
      demo: "https://bitpot.netlify.app/",
      github: "https://github.com/olurocks/Bitpot",
    },
  },

  {
    id: "playcolosseum",
    title: "PlayColosseum",
    tagline:
      "A Web3 fantasy arena battler with on-chain match resolution and AI-powered battle narratives",
    category: "Web3 Game Development",
    featured: true,
    problem:
      "Competitive blockchain games require transparent match resolution and secure asset staking while maintaining a responsive gameplay experience that isn't limited by blockchain latency.",
    solution:
      "PlayColosseum is a team-developed 3v3 fantasy arena battler where kingdoms compete under the 'Rule of the Hill' mechanic. I led the smart contract development and backend integration, designing the contract interfaces, integrating the game server with on-chain match resolution, coordinating off-chain match state with blockchain events, and powering AI-generated battle narratives from finalized contract outcomes.",
    architecture: [
      "React Client -> Node/Express Game Backend -> PostgreSQL (Player & Match State)",
      "Backend -> Solana Smart Contracts (Anchor) -> On-chain Match Resolution & Staking",
      "Blockchain Events -> Backend Indexer -> AI Narrative Generator",
      "Battle Reports -> React Client",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Rust",
      "Ethers.js",
      "AI Narrative Generation",
    ],
    challenges:
      "Synchronizing low-latency off-chain gameplay with deterministic on-chain settlement while preventing race conditions between blockchain confirmations, backend state updates, and player-facing match results.",
    lessonsLearned:
      "Separating fast gameplay logic from trust-critical blockchain settlement provides a significantly better player experience while preserving transparency. Designing clear contract interfaces and event-driven backend workflows also greatly simplifies blockchain integration.",
    futureImprovements:
      "Expand champion classes and synergy mechanics, introduce spectator mode, support gasless transactions, and migrate backend event processing to a dedicated indexing service for improved scalability.",
    links: {
      demo: "https://playcolosseum.com/",
      github: "",
    },
  },

  {
    id: "chattatutor",
    title: "ChattaTutor",
    tagline:
      "Adaptive, AI-powered learning pipeline utilizing context-grounded agent loops",
    category: "AI & Full-Stack",
    featured: false,
    problem:
      "Standard educational chatbots deliver static, generic answers, completely hallucinating complex equations and failing to track user progress or learning difficulties over multi-day sessions.",
    solution:
      "ChattaTutor implements an autonomous tutoring agent loop. It segments subjects into graph nodes, monitors user comprehension scores, and queries a vector search store of textbooks to back responses with solid citations.",
    architecture: [
      "Client UI -> Input Message Query -> Express backend API",
      "Cognitive Router -> Contextual retriever -> Pinecone Vector Database",
      "LLM Agent Executor -> Gemini SDK -> System context mapping",
      "State Manager -> User comprehension graph tracker -> PostgreSQL DB",
    ],
    techStack: [
      "TypeScript",
      "Next.js",
      "Gemini API",
      "Pinecone",
      "PostgreSQL",
      "Node.js",
    ],
    challenges:
      "The tutor model would occasionally slip into circular conversational loops or give answers that were too advanced for novice users.",
    lessonsLearned:
      "Constructing structured system instructions grounded with dynamic 'learning tier' parameters forces the model to restrict vocabulary and concepts to the user's active tier.",
    futureImprovements:
      "Add real-time voice streaming support using the Gemini Live API to enable instant, natural spoken conversations and accent corrections.",
    links: {
      demo: "https://chattatutor.com/",
      github: "",
    },
  },

  {
    id: "afridol",
    title: "Afridol",
    tagline:
      "Creator monetization platform connecting African creators with their audiences through scalable backend infrastructure",
    category: "Creator Economy & Backend Systems",
    featured: false,
    problem:
      "African creators often struggle with fragmented payment infrastructure, slow content delivery, and poor real-time engagement, requiring a backend capable of handling high user concurrency, asynchronous processing, and reliable creator monetization.",
    solution:
      "Contributed to Afridol's backend by building scalable Node.js services powering creator monetization, subscriptions, and user engagement. Optimized PostgreSQL for high-concurrency workloads, implemented Redis caching for low-latency data access, RabbitMQ for asynchronous task processing, and Socket.io for real-time notifications while improving API reliability through rate limiting, connection pooling, and load balancing.",
    architecture: [
      "Client Applications -> REST API (Node.js/Express)",
      "Authentication & Rate Limiting Middleware",
      "Redis Cache -> Business Services",
      "RabbitMQ -> Background Workers & Event Processing",
      "PostgreSQL (Indexed + Connection Pooling)",
      "Socket.io -> Real-time Notifications & Messaging",
    ],
    techStack: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "Socket.io",
      "Swagger/OpenAPI",
      "Docker",
    ],
    challenges:
      "Maintaining low API latency while coordinating synchronous user requests with asynchronous background jobs, ensuring cache consistency, and keeping real-time notifications responsive under increasing concurrent traffic.",
    lessonsLearned:
      "Separating time-consuming workloads into message queues dramatically improves API responsiveness, while combining Redis caching, efficient indexing, and connection pooling enables backend services to scale predictably under heavy load.",
    futureImprovements:
      "Introduce event sourcing with domain events, distributed tracing using OpenTelemetry, Kubernetes-based autoscaling, and CQRS patterns to further improve scalability, observability, and system resilience.",
    links: {
      demo: "https://afridol.com",
      github: "",
    },
  },
  {
    id: "skedia",
    title: "Skedia",
    tagline: "Cloud-native document management and collaboration platform",
    category: "Backend Engineering",
    featured: false,
    problem:
      "Organizations managing large volumes of digital documents require secure storage, fast file delivery, background media processing, and fine-grained access control while maintaining a responsive user experience.",
    solution:
      "Developed backend services powering secure document management by implementing AWS S3-based file storage, background workers for automated PDF thumbnail generation, JWT authentication with granular role-based permissions, and scalable APIs that simplified secure document access and collaboration.",
    architecture: [
      "Client Applications -> Express REST API",
      "JWT Authentication & RBAC Middleware",
      "Background Worker Queue -> PDF Thumbnail Generator",
      "AWS S3 -> Secure File Storage",
      "PostgreSQL -> Application Metadata",
    ],
    techStack: ["Node.js", "Express", "PostgreSQL", "AWS S3", "JWT", "Docker"],
    challenges:
      "Generating PDF previews synchronously significantly increased request latency and negatively impacted the user experience during large file uploads.",
    lessonsLearned:
      "Moving compute-intensive tasks into background workers dramatically improves API responsiveness, while object storage and granular RBAC provide a scalable foundation for secure document management platforms.",
    futureImprovements:
      "Introduce event-driven processing with RabbitMQ, Redis-backed caching, object versioning, and malware scanning to further improve scalability, security, and processing throughput.",
    links: {
      demo: "https://skedia.io",
      github: "",
    },
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "designing-distributed-websockets",
    title: "Designing a Distributed WebSocket Broker with Redis Pub/Sub",
    excerpt:
      "Scaling live socket connections past a single server requires a decentralized message channel. Let's build a zero-drop WebSocket gateway.",
    date: "June 24, 2026",
    readTime: "7 min read",
    category: "Distributed Systems",
    content: `## The Bottleneck of Single-Node WebSockets

When building real-time applications (like chat engines, live canvases, or dashboard systems), developers naturally start by spawning a standard Socket.io or ws server in Node.js. It works beautifully on localhost. 

But what happens when your user count jumps and a single server's CPU core hits 100%? You spin up a load balancer and drop in three additional servers behind it.

Suddenly, you encounter a critical bug: **User A is connected to Server 1, but User B is connected to Server 3. When User A broadcasts a message, User B never receives it.**

WebSocket channels are inherently stateful. Once a connection establishes, it is locked to that specific server. To allow cross-server communications, we need a common, low-latency backplane.

---

## Enter Redis Pub/Sub

Redis is perfect for this. It operates in-memory and supports native publish-subscribe paradigms with sub-millisecond propagation delays.

By letting each Node.js instance subscribe to a shared Redis channel (e.g., \`workspace:events\`), any event received by Server 1 is published to Redis, which then replicates it to Server 2, 3, and 4.

\`\`\`
Client A ──► [Server 1] ──► (Publish Event) ──► [ Redis Channel ]
                                                        │
Client B ◄── [Server 3] ◄── (Receive Event) ◄───────────┘
\`\`\`

---

## Implementing the Node.js Broker

Below is the concrete design pattern using TypeScript and the \`ioredis\` library to wire up the gateway:

\`\`\`typescript
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import Redis from 'ioredis';

const server = createServer();
const wss = new WebSocketServer({ noServer: true });

// We need two distinct Redis clients:
// 1. One to publish messages
// 2. One to subscribe to channels (blocks the socket connection)
const pubClient = new Redis(process.env.REDIS_URL || 'redis://127.0.0.1:6379');
const subClient = pubClient.duplicate();

// Keep a local in-memory map of active socket clients on this node
const localClients = new Map<string, WebSocket>();

wss.on('connection', (ws, req) => {
  const userId = extractUserId(req.url);
  localClients.set(userId, ws);

  ws.on('message', async (data) => {
    const payload = JSON.parse(data.toString());
    
    // Instead of broadcasting locally, we send it to the Redis mesh
    await pubClient.publish('workspace:events', JSON.stringify({
      senderId: userId,
      type: payload.type,
      payload: payload.data
    }));
  });

  ws.on('close', () => {
    localClients.delete(userId);
  });
});

// Listen to the Redis backplane
subClient.subscribe('workspace:events');
subClient.on('message', (channel, message) => {
  if (channel === 'workspace:events') {
    const event = JSON.parse(message);
    
    // Broadcast the Redis-replicated message to any target local client
    // connected specifically to this physical node
    for (const [userId, ws] of localClients.entries()) {
      if (ws.readyState === WebSocket.OPEN && userId !== event.senderId) {
        ws.send(JSON.stringify({
          type: event.type,
          data: event.payload
        }));
      }
    }
  }
});
\`\`\`

---

## Addressing Network Partitions (Split-Brain)

If Redis drops offline for 500ms during a network hiccup, what happens? Your sockets remain connected, but cross-server communication silently halts.

To solve this, implement a fallback ring buffer in memory. Keep a sliding array of the last 1000 events with strict sequence IDs. When a client or node detects a gap in sequence indices during heartbeat checks, they execute a brief REST reconciliation request to grab missed payloads from your persistent PostgreSQL log.

Simplicity and resilience are built into the broker. Clean, modular, and built for scale.`,
  },
  {
    slug: "rust-memory-management-deconstructed",
    title: "Rust Memory Management: Demystifying the Borrow Checker",
    excerpt:
      "No Garbage Collector. No manual malloc. Let's look at how Rust achieves absolute memory safety at zero runtime cost.",
    date: "April 12, 2026",
    readTime: "9 min read",
    category: "Rust & Systems",
    content: `## The Traditional Compromise

For decades, developers had to choose between two ways of managing computer memory:

1. **Manual Allocation (C/C++)**: Lightning fast, zero abstraction cost, but incredibly dangerous. A single forgotten \`free()\` causes a memory leak; a double \`free()\` or dangling pointer leads to critical security vulnerabilities.
2. **Garbage Collection (Java, Go, Node.js)**: Highly secure and convenient. However, the runtime engine must periodically halt application execution (GC pauses) to scan heap memory, causing latency spikes and high RAM overhead.

Rust rejects this compromise. It operates with **zero garbage collection** and zero manual allocation bugs by shifting memory tracing completely to the compile phase.

---

## The Core Pillar: Ownership

Rust enforces three basic rules at compile time:
- Each value in Rust has an owner variable.
- There can only be one owner at a time.
- When the owner goes out of scope, the value is dropped (cleared from memory).

Let's look at what happens when we allocate a vector on the heap:

\`\`\`rust
fn create_and_use() {
    let s1 = vec![1, 2, 3]; // s1 owns the vector data on the heap
    let s2 = s1;            // Ownership MOVED to s2. s1 is now invalid!
    
    // println!("{:?}", s1); // Compile Error! Value borrowed after move.
    println!("{:?}", s2);   // Works perfectly
} // s2 goes out of scope. Heap vector is instantly cleared from memory here.
\`\`\`

By preventing s1 from being read after the transfer, Rust ensures that when s1 and s2 exit scope, the computer never executes a duplicate free of the heap vector.

---

## References & Borrowing

Moving ownership constantly would make writing code incredibly tedious. To solve this, Rust allows variables to **borrow** values via references (\`&\`).

However, to prevent data races (multiple threads writing/reading the same memory spot concurrently), the compile-time compiler enforces the **Aliasing XOR Mutability** rule:

> You can have any number of immutable references (\`&T\`), **OR** you can have exactly one mutable reference (\`&mut T\`), but you can never have both in the same scope.

Let's see this in action:

\`\`\`rust
fn main() {
    let mut data = vec![1, 2, 3];

    let r1 = &data; // Immutable borrow
    let r2 = &data; // Immutable borrow - OK!

    // let r3 = &mut data; // Compile Error! Cannot borrow as mutable while immutably borrowed.
    
    println!("{}, {}", r1[0], r2[0]);
    // r1 and r2 go out of scope here (last used)

    let r3 = &mut data; // OK now, no other active borrows exist in scope!
    r3.push(4);
}
\`\`\`

---

## Why this is a Superpower

By enforcing these constraints during compilation:
- **Zero GC Pauses**: Memory drops the exact microsecond it is no longer needed.
- **No Data Races**: Multi-threaded Rust applications are guaranteed to be free of race conditions at compile time.
- **Sub-millisecond Performance**: Rust builds into a bare-metal executable with speed matching C++.

Rust's borrow checker can feel like an adversary when you start, but it quickly becomes your most trusted code reviewer, ensuring your applications run fast and never crash in production.`,
  },
  {
    slug: "reconciling-vector-indices-rag",
    title:
      "Reconciling Vector Indices: Building a Highly Grounded RAG Pipeline",
    excerpt:
      "Retrieval-Augmented Generation is simple in theory but difficult in production. Let's design an agentic pipeline with precise context boundaries.",
    date: "May 18, 2026",
    readTime: "8 min read",
    category: "AI & Engineering",
    content: `## The Illusion of Naive RAG

The theory behind Retrieval-Augmented Generation (RAG) is deceptively simple:
1. Chop your documents into chunks of 500 characters.
2. Turn them into vector embeddings using an embedding model.
3. Save them in a vector database (like Pinecone or Chroma).
4. When a user asks a query, embed the query, run a cosine-similarity search, grab the top 3 chunks, and feed them to an LLM as context.

In production, this "naive" approach fails immediately:
- **Loss of Context**: A chunk containing "This works because of..." has no reference to what "This" is if the definition was in the previous paragraph.
- **Redundant Noise**: Retrieving adjacent paragraphs frequently blows past LLM token limits while providing repetitive, low-value text.
- **Hallucinations**: Cosine similarity is a semantic match, not a factual verification. The database may return text that sounds relevant but is completely unrelated to the user's specific query.

---

## Designing a Grounded RAG Pipeline

To address these flaws, we build an **agentic, double-grounded retrieval architecture**. Below is the flow layout:

\`\`\`
User Query ──► [ Query Refiner LLM ] ──► Sub-Queries
                      │
            [ Parent-Child Retriever ]
                      │
            [ Cross-Encoder Re-Ranker ] ──► Filters Noise
                      │
            [ Context Builder / Guard ] ──► Gemini Flash 3.5
                      │
               Factual Answer
\`\`\`

### 1. Parent-Child Chunk Splitter
Instead of storing uniform chunks, we split documents in two layers:
- **Child Chunks (100 tokens)**: Highly specific sentences, optimized for vector database searching.
- **Parent Chunks (1000 tokens)**: The broad context block.

When a query matches a Child Chunk, we pull the entire **Parent Chunk** into the LLM context. This maintains perfect semantic readability without cluttering the vector indexing map.

### 2. Cross-Encoder Re-ranking
Vector database cosine-similarity is fast but highly imprecise. We pass our top 20 retrieved chunks through a specialized, lightweight Cross-Encoder model. The Cross-Encoder computes an exact attention alignment score between the query and each chunk, trimming our context pool to the top 4 highly relevant blocks.

---

## Implementing the Node.js Retriever

Here is the server-side architecture to query Pinecone and feed a clean, grounded context to Gemini:

\`\`\`typescript
import { GoogleGenAI } from "@google/genai";
import { Pinecone } from "@pinecone-database/pinecone";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY! });

interface QueryRequest {
  userQuery: string;
  projectId: string;
}

export async function handleGroundedQuery(req: QueryRequest) {
  // Step 1: Generate vector embedding for the query
  const embeddingResponse = await ai.models.generateContent({
    model: "gemini-embedding-2-preview", // Mocked representation or standard API
    contents: req.userQuery,
  });
  
  // Step 2: Query vector index
  const index = pc.index("portfolio-context");
  const queryResponse = await index.query({
    vector: extractEmbedding(embeddingResponse),
    topK: 10,
    filter: { projectId: { $eq: req.projectId } },
    includeMetadata: true,
  });

  // Step 3: Re-rank retrieved items (Simulating lightweight Cross-Encoder sorting)
  const rankedItems = queryResponse.matches
    .map(match => ({
      text: match.metadata?.parentText as string,
      score: match.score || 0
    }))
    .filter(item => item.score > 0.72) // Strict relevance threshold
    .slice(0, 3); // Grab top 3 parents

  // Step 4: Construct context and call Gemini 3.5 Flash
  const context = rankedItems.map(item => item.text).join("\\n\\n---\\n\\n");
  
  const completion = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: \`You are an expert software engineer assistant. Answer the user query using the verified technical documentation context below. If the answer cannot be found in the context, state clearly that you do not have sufficient information.

CONTEXT:
\${context}

USER QUERY:
\${req.userQuery}\`,
    config: {
      temperature: 0.1, // Zero out creativity for maximum grounding factual correctness
    }
  });

  return {
    answer: completion.text,
    citations: rankedItems.map(item => item.text.substring(0, 100) + "...")
  };
}
\`\`s

---

## Zero-tolerance Grounding

By structuring RAG with high-precision re-ranking, parent-child retrieval maps, and a low-temperature model configuration, we eliminate hallucination loops. The AI remains an asset, answering queries with absolute factual grounding.`,
  },
];
