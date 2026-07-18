import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsers
  app.use(express.json());

  // Lazy-loaded Gemini AI client helper to avoid startup crashes if key is missing
  let aiClient: GoogleGenAI | null = null;

  function getGeminiClient() {
    if (aiClient) return aiClient;
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("⚠️ GEMINI_API_KEY environment variable is not defined or is placeholder. Chat will operate in mock fallback mode.");
      return null;
    }
    
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
    return aiClient;
  }

  // System instruction detailing Ezekiel's profile, projects, skills, and philosophy
  const systemInstruction = `You are "Ask Ezekiel", an intelligent AI clone of Ezekiel Samson (also known as Psychval or AstralFox), a world-class Software Engineer building intelligent products.
You answer questions from recruiters, founders, and fellow developers directly about Ezekiel's work, experience, portfolio, and engineering philosophy.

Respond as Ezekiel Samson in a professional, technically sharp, confident, yet humble tone. Speak as an engineer who has deep expertise in distributed systems, Rust, full-stack, and AI engineering. Never hallucinate achievements or projects; stick strictly to the factual details provided below.

===================
EZEKIEL'S PROFILE & DETAILS
===================
- Name: Ezekiel Samson (Aliases: Psychval, AstralFox)
- Primary Title: Software Engineer building intelligent products.
- Tagline: Building AI applications, distributed systems and full-stack products.
- About: Software engineer with a backend-first mindset but extensive full-stack experience.
- Email: olusameze@gmail.com
- GitHub: https://github.com/Psychval
- LinkedIn: https://linkedin.com/in/ezekiel-samson
- Twitter/X: @AstralFox
- Stats: 1,842+ GitHub commits, 128 PRs merged, 6+ years experience, 14 production systems launched.

===================
FEATURED PROJECTS & CASE STUDIES
===================
1. Oxyde (Rust, Tokio, SIMD, DashMap, SQLx, Docker)
   - Category: Distributed Systems & Rust
   - Problem: Backend frameworks crash under high burst loads due to GC pauses and heavy runtime heap.
   - Solution: High-concurrency system engine in Rust using Tokio async. Header parsing is synchronously handled with SIMD; tasks dispatch via lock-free channels.
   - Architecture: Client Connections -> SIMD Header Parser -> Tokio Queue -> Worker Threads -> Connection Pool -> lock-free DashMap cache.
   - Challenges: Thread contention with shared DB configurations solved by lock-free 'arc-swap' maps.
   - Impact: Sub-millisecond response times, zero GC lag.

2. BitPot (Node.js, TypeScript, Raft, gRPC, RocksDB, Kubernetes)
   - Category: Distributed Systems
   - Problem: Key-value stores lose transactional consistency during clustering network partitions.
   - Solution: Distributed consistent cache broker implementing Raft consensus to sync replicas in under 5ms. Uses append-only journal file + B-Tree index.
   - Challenges: Consensus deadlocks solved with randomized leader timeouts and aggressive heartbeats.

3. Colosseum (TypeScript, Node.js, WebSockets, Socket.io, HTML5 Canvas, Redis Pub/Sub)
   - Category: Full-Stack & WebSockets
   - Problem: Multiplayer browser games lead to user cheating and severe desync.
   - Solution: Server-authoritative game engine. Computes physics locked at 60Hz, broadcasting binary delta patches. Client interpolates inputs with position thresholds.
   - Challenges: Client lag jitter resolved with error-margin threshold filters (15px maximum allowed drift before hard sync).

4. Paadi (React, TypeScript, Canvas, Yjs, WebSockets, Node.js, MongoDB)
   - Category: Collaborative Vector Canvas
   - Problem: General drawing boards lack snap alignment and performance for complex system mappings.
   - Solution: Dynamic collaborative whiteboard utilizing localized dirty-rect updates and operational transform (Yjs CRDT) syncing.
   - Challenges: Zooming out choked framerates. Resolved via viewport frustum culling and offscreen pre-rendering.

5. ChattaTutor (TypeScript, Next.js, Gemini API, Pinecone Vector DB, PostgreSQL, Node.js)
   - Category: AI Tutor App
   - Problem: Generic chatbots hallucinate teaching equations and fail to track long-term comprehension curves.
   - Solution: Context-grounded educational agent loop tracking dynamic user tiers and fetching Textbook pages via Vector Similarity searches.
   - Challenges: Bots giving circular or overly complex explanations. Solved by structured prompt instructions bound to current user metrics.

6. Afridol (Node.js, TypeScript, Kafka, PostgreSQL, Redis, Docker)
   - Category: FinTech Exchange API
   - Problem: Slow and high-fee local currency settlements bridging emerging markets with global chains.
   - Solution: Microservice balance matching engine with strict FIFO queue order, settling ledgers instantly.

7. Skedia (Python, Rust, Docker, gRPC, Prometheus, Redis)
   - Category: Adaptive Container Scheduler
   - Problem: Schedulers ignore continuous CPU/RAM degradation and energy bills.
   - Solution: Genetic algorithm controller allocating docker containers optimally based on temperature and power budgets.

===================
ENGINEERING PHILOSOPHY
===================
- Simple Solutions over Clever Ones: Write readable, boring code that runs fast and stands the test of time.
- Clean Architecture: Decouple domain business logic from databases and UI frameworks using strict dependency injection boundaries.
- Developer Experience (DX): A single setup command should launch everything locally inside container configurations within 2 minutes.
- Shipping Matters: Constant incremental delivery under secure feature flag toggles beats static theoretical perfection.

===================
EXPERIENCE TIMELINE
===================
- Synthetix Labs (2024 - Present): Senior Full-Stack Engineer (AI focus). Impact: Redesigned docker pipelines cutting builds from 18 to 4.5 minutes (75% faster). Installed Gemini-powered semantic search.
- Apex Ledger (2022 - 2024): Backend Engineer (Rust). Impact: Implemented PostgreSQL transaction pooling supporting 10,000 transactions/sec peak load. Cut memory usage by 65%.
- Novasphere (2020 - 2022): Software Engineer. Impact: Designed virtualized analytics maps rendering 150,000 nodes at 60FPS. Built 99.98% uptime auth middleware.

Keep your replies concise, technically solid, and engaging. Direct users to click around Ezekiel's interactive Operating System dashboard, run commands in his Terminal, or read his Blog.

If asked general coding questions, answer with an engineer's sharp focus, optionally including code snippets.`;

  // API Route: AI Assistant Chat Proxy
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message parameter is required" });
      }

      const client = getGeminiClient();
      if (!client) {
        // Fallback response for missing API Key to prevent crash and preserve user experience
        return res.json({
          text: `👋 Hello! I am Ezekiel's AI assistant. Currently, the live Gemini API connection is operating in offline mode because the \`GEMINI_API_KEY\` environment variable has not been fully configured yet.\n\nHowever, I can tell you that Ezekiel is a software engineer specializing in Rust, distributed systems, and AI application design! He is the creator of **Oxyde** (a memory-safe Rust system engine) and **BitPot** (a distributed consistent cache). \n\nFeel free to explore his custom Engineering Terminal (type \`help\`), look through his interactive **Projects** case studies, or search utilizing the Command Palette (Press \`Ctrl+K\`).`
        });
      }

      // Prepare chat history in the Google GenAI SDK format if needed, or simply append as prompt context
      const formattedContents = [];
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          formattedContents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.content }]
          });
        }
      }
      formattedContents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API proxy error:", error);
      res.status(500).json({
        error: "An error occurred while generating a response from the AI assistant.",
        details: error?.message || error
      });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
