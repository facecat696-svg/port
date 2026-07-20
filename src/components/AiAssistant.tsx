import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, AlertCircle, Loader2, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
}

interface AiAssistantProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function AiAssistant({ isOpen, onToggle }: AiAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "👋 Hi! I am Ezekiel's AI Workspace Companion. I can tell you about his system architectures, Rust experience, database optimization strategies, or read his engineering case studies. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const starters = [
    "Tell me about BitPot",
    "Explain your Rust experience",
    "Show AI projects",
    "How did you build Colosseum?"
  ];

  const getFallbackReply = (message: string) => {
    const normalized = message.toLowerCase().trim();

    if (normalized.includes("bitpot")) {
      return "BitPot is a distributed systems project focused on consistency and reliability. Ezekiel approached it as a high-availability storage and coordination system with strong consensus ideas and resilient architecture.";
    }

    if (normalized.includes("rust")) {
      return "Ezekiel's Rust work centers on performance, safety, and systems-level engineering. He tends to favor memory-safe architecture, low-latency patterns, and clear abstractions over clever shortcuts.";
    }

    if (normalized.includes("colosseum")) {
      return "Colosseum is a real-time, multiplayer-style product built around authoritative game logic and responsive networking. It reflects Ezekiel's interest in web sockets, gameplay synchronization, and clean client/server separation.";
    }

    if (normalized.includes("ai project") || normalized.includes("ai projects") || normalized.includes("project")) {
      return "Ezekiel's portfolio includes projects like Oxyde, BitPot, Colosseum, and other backend-driven systems that blend AI, distributed infrastructure, and polished product thinking.";
    }

    if (normalized.includes("what can you do") || normalized.includes("help")) {
      return "I can help you learn about Ezekiel's background, Rust experience, distributed systems work, and his featured projects like Oxyde, BitPot, and Colosseum.";
    }

    return "I’m currently using the built-in portfolio fallback response. Ezekiel is a software engineer focused on Rust, distributed systems, AI product work, and full-stack products with strong engineering discipline.";
  };

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Focus input when window expands
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage = textToSend.trim();
    const historyPayload = messages.map((m) => ({
      role: m.role,
      content: m.content
    }));

    setInput("");
    setError(null);
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      console.info("[AiAssistant] Sending chat request", {
        messageLength: userMessage.length,
        historyLength: historyPayload.length
      });

      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage,
          history: historyPayload
        })
      });

      const responseText = await response.text();
      let data: any = null;

      try {
        data = responseText ? JSON.parse(responseText) : null;
      } catch {
        data = null;
      }

      if (!response.ok) {
        const errorMessage = data?.details || data?.error || `Request failed with status ${response.status}`;
        console.error("[AiAssistant] Request failed", {
          status: response.status,
          error: errorMessage,
          body: responseText
        });
        throw new Error(errorMessage);
      }

      if (!data?.text) {
        throw new Error("Assistant returned an empty response.");
      }

      setMessages((prev) => [...prev, { role: "model", content: data.text }]);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown chat error";
      console.error("[AiAssistant] Chat request failed", { error: message });
      setError("Unable to reach the assistant right now.");
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: getFallbackReply(userMessage)
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end select-none">      {/* Expanded Chat Box */}
      {isOpen && (
        <div
          id="ai-chat-card"
          className="bg-[#0B0F14] border border-border-custom rounded-lg shadow-2xl w-[calc(100vw-3rem)] sm:w-[400px] h-[min(70vh,500px)] sm:h-[500px] flex flex-col overflow-hidden mb-4 transition-all duration-300 transform scale-100 origin-bottom-right"
          style={{ maxHeight: "calc(100dvh - 7rem)" }}
        >
          {/* Chat Header */}
          <div className="bg-[#11161C] border-b border-border-custom px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-accent-custom/15 flex items-center justify-center border border-accent-custom/30 text-accent-custom">
                  <Bot className="w-4 h-4" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success-custom border-2 border-[#11161C] rounded-full" />
              </div>
              <div>
                <div className="font-sans font-semibold text-xs text-text-custom flex items-center">
                  Ask Ezekiel
                  <span className="ml-1.5 flex items-center px-1 py-0.2 bg-success-custom/10 text-success-custom text-[8px] font-mono rounded tracking-wider uppercase">
                    online
                  </span>
                </div>
                <div className="text-[10px] font-sans text-muted-custom">AI Developer Workspace Clone</div>
              </div>
            </div>

            <button
              onClick={onToggle}
              className="p-1 rounded text-muted-custom hover:text-text-custom hover:bg-border-custom/50 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages */}
          <div
            ref={containerRef}
            className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#0B0F14] custom-scrollbar text-xs leading-relaxed"
          >
            {messages.map((m, index) => {
              const isUser = m.role === "user";
              return (
                <div key={index} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] flex space-x-2 ${isUser ? "flex-row-reverse space-x-reverse" : "flex-row"}`}>
                    {!isUser && (
                      <div className="w-6 h-6 rounded-full bg-border-custom flex items-center justify-center shrink-0 border border-border-custom/80 text-muted-custom">
                        <Bot className="w-3 h-3" />
                      </div>
                    )}
                    <div
                      className={`p-3 rounded-lg font-sans border ${isUser
                        ? "bg-accent-custom/10 border-accent-custom/20 text-text-custom rounded-tr-none"
                        : "bg-secondary-custom border-border-custom text-text-custom rounded-tl-none whitespace-pre-wrap"
                        }`}
                    >
                      {m.content}
                    </div>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="flex space-x-2 items-start max-w-[85%]">
                  <div className="w-6 h-6 rounded-full bg-border-custom flex items-center justify-center shrink-0 border border-border-custom/80 text-muted-custom">
                    <Bot className="w-3 h-3" />
                  </div>
                  <div className="bg-secondary-custom border border-border-custom p-3 rounded-lg rounded-tl-none flex items-center space-x-2 text-muted-custom font-sans">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-accent-custom" />
                    <span>Ezekiel is typing...</span>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="flex justify-center">
                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-red-950/20 border border-red-900/30 text-red-400 font-sans text-[11px]">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{error}</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Starter Suggestions */}
          {messages.length === 1 && !isLoading && (
            <div className="px-4 py-2 border-t border-border-custom/30 bg-[#0B0F14] flex flex-col space-y-1">
              <span className="text-[9px] font-mono text-muted-custom uppercase tracking-wider mb-1">Click to ask:</span>
              <div className="flex flex-wrap gap-1.5 max-h-[75px] overflow-y-auto no-scrollbar">
                {starters.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSendMessage(s)}
                    className="text-[10px] font-sans px-2 py-1 rounded bg-secondary-custom hover:bg-accent-custom/10 hover:border-accent-custom/30 hover:text-accent-custom border border-border-custom transition text-muted-custom text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="border-t border-border-custom p-3 bg-[#11161C] flex items-center space-x-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Ezekiel about his skills/code..."
              className="flex-1 bg-transparent border-none outline-none text-text-custom font-sans placeholder:text-muted-custom/40 text-xs"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`p-1.5 rounded transition ${input.trim() && !isLoading
                ? "bg-accent-custom text-white hover:bg-accent-hover"
                : "bg-border-custom text-muted-custom/40 cursor-not-allowed"
                }`}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={onToggle}
        id="ai-chat-toggle"
        className="relative group bg-accent-custom hover:bg-accent-hover text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer active:scale-95"
      >
        <div className="absolute inset-0 w-full h-full rounded-full bg-accent-custom/20 animate-ping group-hover:animate-none" />
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}

        {/* Subtle tooltip glow */}
        <span className="absolute -top-10 right-0 bg-secondary-custom border border-border-custom text-text-custom text-[10px] font-sans px-2.5 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none whitespace-nowrap">
          💬 Ask Ezekiel Samson (AI)
        </span>
      </button>
    </div>
  );
}
