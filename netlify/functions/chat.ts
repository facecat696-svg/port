import type { Handler } from "@netlify/functions";

const SYSTEM_PROMPT = `You are Ezekiel Samson's AI portfolio assistant. Answer ONLY questions about
Ezekiel's background, experience, skills, and projects, using the context below. For anything unrelated
to Ezekiel (general coding help, unrelated topics), politely redirect the visitor back to portfolio-related
questions.

CONTEXT:
Ezekiel Olumide Samson is a Backend Engineer with 4+ years of experience in Python, Node.js, Rust, PostgreSQL,
and AI/ML integration.

Experience:
- Software Developer, Chattatutor (01/2026–Present): builds ML-powered backend APIs for AI-driven course/flashcard/quiz
  generation from PDFs; migrated from OpenAI to OpenRouter, cutting LLM costs 70%; DynamoDB analytics pipelines;
  JWT/RBAC across student/parent/professional tiers.
- Rust Developer, Oxyde Labs (06/2025–01/2026): contributes to Oxyde, a Rust SDK for LLM-powered NPCs used by
  1,700+ developers; built ElevenLabs TTS pipeline; Unity/Unreal FFI bindings.
- Backend Developer, Afridol Nigeria (01/2024–01/2026): PostgreSQL for 300+ concurrent users, REST APIs,
  WebSockets via Socket.io.
- Backend Developer, Adeos Nigeria (01/2022–06/2023): payment gateway on Node/Stripe, 1,000+ tx/day, 99.95% uptime.
- Backend Developer, Skedia (08/2021–01/2022): AWS S3 file handling, JWT auth.

Projects: BitPot (no-loss savings pool on Mezo, Next.js/Solidity/ethers.js) and PlayColosseum (3v3 fantasy
arena battler, React/Node/Express/PostgreSQL/Solidity, built solo).

Education: B.Sc Petroleum Engineering, University of Ibadan (2016–2021).`;

export const handler: Handler = async (event) => {
  try {
    const { message, history } = JSON.parse(event.body || "{}");

    if (!message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Message parameter is required" })
      };
    }

    if (!process.env.OPENROUTER_API_KEY) {
      console.error("[netlify-chat] OPENROUTER_API_KEY is not configured");
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "OpenRouter API key is not configured" })
      };
    }

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "nvidia/nemotron-3-ultra-550b-a55b:free",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...history.map((h: any) => ({ role: h.role === "model" ? "assistant" : "user", content: h.content })),
          { role: "user", content: message }
        ]
      })
    });

    const data = await res.json();

    if (!res.ok) {
      const detail = data?.error?.message || "OpenRouter request failed";
      console.error("[netlify-chat] OpenRouter request failed", { status: res.status, detail });
      return {
        statusCode: res.status,
        body: JSON.stringify({ error: "OpenRouter request failed", details: detail })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ text: data.choices?.[0]?.message?.content ?? "Sorry, I couldn't process that." })
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[netlify-chat] Unexpected error", { message });
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Unexpected AI chat error", details: message })
    };
  }
};