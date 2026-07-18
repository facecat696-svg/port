import React, { useState, useRef, useEffect } from "react";
import { X, Minimize2, Maximize2, Terminal as TerminalIcon, ChevronRight } from "lucide-react";
import { portfolioData, projects, experienceTimeline, techStack } from "../data";

interface TerminalWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export default function TerminalWindow({ isOpen, onClose }: TerminalWindowProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: "system-init",
      output: (
        <div className="text-muted-custom space-y-1">
          <p className="text-success-custom font-semibold">⚡ Ezekiel Portfolio OS v2.6.4 Online</p>
          <p>Type <span className="text-accent-custom font-bold">help</span> to view all available commands.</p>
          <p>Press <span className="text-accent-custom font-bold">CTRL + `</span> to toggle this terminal anywhere.</p>
        </div>
      )
    }
  ]);
  const [isMaximized, setIsMaximized] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input when window is opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCommand = (cmdText: string) => {
    const trimmed = cmdText.trim().toLowerCase();
    let response: React.ReactNode = "";

    switch (trimmed) {
      case "help":
        response = (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 py-1 text-sm text-muted-custom">
            <div><span className="text-accent-custom font-medium">about</span> - Biography profile</div>
            <div><span className="text-accent-custom font-medium">projects</span> - View engineering case studies</div>
            <div><span className="text-accent-custom font-medium">experience</span> - Ezekiel's work timeline</div>
            <div><span className="text-accent-custom font-medium">skills</span> - Interactive tech stack overview</div>
            <div><span className="text-accent-custom font-medium">resume</span> - Display and download links</div>
            <div><span className="text-accent-custom font-medium">blog</span> - List technical engineering writeups</div>
            <div><span className="text-accent-custom font-medium">contact</span> - Retrieve contact handles</div>
            <div><span className="text-accent-custom font-medium">whoami</span> - Inspect active browser session</div>
            <div><span className="text-accent-custom font-medium">clear</span> - Flush console output logs</div>
            <div><span className="text-accent-custom font-medium">github</span> - Redirect to GitHub source profile</div>
          </div>
        );
        break;

      case "about":
        response = (
          <div className="space-y-2 text-sm text-text-custom">
            <p className="text-accent-custom font-semibold">About Ezekiel Samson:</p>
            <p>{portfolioData.about}</p>
            <p>Aliases: <span className="text-success-custom">{portfolioData.aliases.join(" / ")}</span></p>
            <p>Primary focus: AI applications, Distributed systems, Backend architectures, Rust, Node.js, and TypeScript.</p>
          </div>
        );
        break;

      case "projects":
        response = (
          <div className="space-y-3 text-sm text-text-custom">
            <p className="text-accent-custom font-semibold">Featured Core System Projects:</p>
            {projects.map((p) => (
              <div key={p.id} className="border-l border-border-custom pl-3 py-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-success-custom font-medium">{p.title}</span>
                  <span className="text-xs text-muted-custom font-mono">[{p.category}]</span>
                </div>
                <p className="text-xs text-muted-custom">{p.tagline}</p>
                <p className="text-xs text-muted-custom"><span className="text-accent-custom font-semibold">Stack:</span> {p.techStack.join(", ")}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "experience":
        response = (
          <div className="space-y-3 text-sm text-text-custom">
            <p className="text-accent-custom font-semibold">Professional Milestones:</p>
            {experienceTimeline.map((e, index) => (
              <div key={index} className="border-l border-border-custom pl-3 py-1">
                <div className="flex items-center justify-between">
                  <span className="text-success-custom font-medium">{e.role}</span>
                  <span className="text-xs text-muted-custom font-mono">{e.duration}</span>
                </div>
                <p className="text-xs text-muted-custom font-medium">{e.company} ({e.impactMetric})</p>
                <ul className="list-disc list-inside text-xs text-muted-custom space-y-0.5 mt-1">
                  {e.achievements.slice(0, 2).map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
        break;

      case "skills":
        const categories = Array.from(new Set(techStack.map((s) => s.category)));
        response = (
          <div className="space-y-2 text-sm text-text-custom">
            <p className="text-accent-custom font-semibold">Skills Classification Directory:</p>
            {categories.map((cat) => {
              const items = techStack.filter((s) => s.category === cat).map((s) => s.name);
              return (
                <div key={cat} className="text-xs">
                  <span className="text-success-custom font-semibold">{cat}:</span>{" "}
                  <span className="text-muted-custom">{items.join(", ")}</span>
                </div>
              );
            })}
          </div>
        );
        break;

      case "resume":
        response = (
          <div className="space-y-2 text-sm text-text-custom">
            <p className="text-accent-custom font-semibold">Ezekiel's CV / Resume:</p>
            <p>Ezekiel Samson - Senior Software Engineer.pdf</p>
            <div className="flex space-x-4 text-xs font-mono">
              <a href="#" className="text-success-custom hover:underline">📥 Download PDF (Mock)</a>
              <a href="#" className="text-accent-custom hover:underline">👁️ View Online</a>
            </div>
          </div>
        );
        break;

      case "contact":
        response = (
          <div className="space-y-1 text-sm text-text-custom">
            <p className="text-accent-custom font-semibold">Contact Directories:</p>
            <p>📧 Email: <a href={`mailto:${portfolioData.socials.email}`} className="text-success-custom hover:underline">{portfolioData.socials.email}</a></p>
            <p>🔗 LinkedIn: <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" className="text-success-custom hover:underline">linkedin.com/in/ezekiel-samson</a></p>
            <p>💻 GitHub: <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" className="text-success-custom hover:underline">github.com/Psychval</a></p>
            <p>🐦 Twitter: <a href={portfolioData.socials.twitter} target="_blank" rel="noreferrer" className="text-success-custom hover:underline">{portfolioData.socials.twitter}</a></p>
            <p>💬 Discord: <span className="text-muted-custom">{portfolioData.socials.discord}</span></p>
          </div>
        );
        break;

      case "whoami":
        response = (
          <div className="text-xs font-mono text-muted-custom space-y-1">
            <p>USER: anonymous@aistudio-client</p>
            <p>HOST: core-agent-sandbox.local</p>
            <p>AGENT: Gemini-3.5-Flash Model Client Connection</p>
            <p>TIME: {new Date().toISOString()}</p>
            <p>SHELL: /bin/zsh-emulated-react</p>
            <p>BROWSER: {navigator.userAgent.substring(0, 70)}...</p>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "github":
        response = (
          <div className="text-sm">
            <p className="text-success-custom">Opening GitHub profile in a new workspace tab...</p>
            <p className="text-xs text-muted-custom font-mono">{portfolioData.socials.github}</p>
          </div>
        );
        setTimeout(() => {
          window.open(portfolioData.socials.github, "_blank");
        }, 1000);
        break;

      case "blog":
        response = (
          <div className="space-y-2 text-sm text-text-custom">
            <p className="text-accent-custom font-semibold">Available Technical Writeups:</p>
            <div className="text-xs space-y-1 font-mono text-muted-custom">
              <p>📄 <span className="text-success-custom">designing-distributed-websockets</span> - Broker design pattern with Redis</p>
              <p>📄 <span className="text-success-custom">rust-memory-management-deconstructed</span> - Memory safety concepts</p>
              <p>📄 <span className="text-success-custom">reconciling-vector-indices-rag</span> - Dual grounded RAG pipeline</p>
            </div>
            <p className="text-xs text-muted-custom italic">Type the post name as a command to read it inline (e.g. "rust-memory-management-deconstructed")</p>
          </div>
        );
        break;

      case "designing-distributed-websockets":
        response = (
          <div className="space-y-2 text-xs text-muted-custom max-w-2xl font-mono">
            <p className="text-success-custom text-sm font-semibold">Designing a Distributed WebSocket Broker with Redis Pub/Sub</p>
            <p>Scaling live socket connections past a single server requires a decentralized message channel. Using Redis as an in-memory pub/sub broker replicates messages safely across instances with sub-millisecond latencies, solving the disconnected user nodes problem instantly.</p>
            <p className="text-accent-custom">Type "blog" to see other Technical Posts.</p>
          </div>
        );
        break;

      case "rust-memory-management-deconstructed":
        response = (
          <div className="space-y-2 text-xs text-muted-custom max-w-2xl font-mono">
            <p className="text-success-custom text-sm font-semibold">Rust Memory Management: Demystifying the Borrow Checker</p>
            <p>Rust enforces memory safety without a garbage collector through Ownership, Borrowing, and Life-time scopes checked completely during compilation. By preventing concurrent mutability aliasing, it isolates thread data race hazards entirely.</p>
            <p className="text-accent-custom">Type "blog" to see other Technical Posts.</p>
          </div>
        );
        break;

      case "reconciling-vector-indices-rag":
        response = (
          <div className="space-y-2 text-xs text-muted-custom max-w-2xl font-mono">
            <p className="text-success-custom text-sm font-semibold">Reconciling Vector Indices: Building a Highly Grounded RAG Pipeline</p>
            <p>Naive RAG suffers from semantic fragmentation and vector hallucinations. To combat this, we implement a parent-child splitter (recovering parent block context for highly dense child vector hits) and a cross-encoder ranking filter.</p>
            <p className="text-accent-custom">Type "blog" to see other Technical Posts.</p>
          </div>
        );
        break;

      case "konami":
      case "easteregg":
        response = (
          <div className="text-success-custom font-mono text-sm space-y-1">
            <p>🌟 [ACHIEVEMENT UNLOCKED: DEVELOPER MODE ENABLED]</p>
            <p>You have entered the secret command panel. System constraints have been overridden.</p>
            <p>Local state matrix optimized. Core system temperatures balanced.</p>
          </div>
        );
        break;

      default:
        response = (
          <p className="text-red-400 font-mono text-xs">
            command not found: "{trimmed}". Type <span className="text-accent-custom hover:underline font-bold cursor-pointer" onClick={() => handleCommand("help")}>help</span> for system options.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: cmdText, output: response }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div
        id="terminal-card"
        className={`bg-[#0B0F14] border border-border-custom rounded-lg shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isMaximized ? "w-full h-full" : "w-full max-w-3xl h-[450px]"
        }`}
      >
        {/* Terminal Header Bar */}
        <div className="bg-[#11161C] px-4 py-3 border-b border-border-custom flex items-center justify-between select-none">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-600 transition" onClick={onClose} title="Close" />
            <div className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer hover:bg-yellow-600 transition" onClick={() => setIsMaximized(false)} title="Restore" />
            <div className="w-3 h-3 rounded-full bg-green-500 cursor-pointer hover:bg-green-600 transition" onClick={() => setIsMaximized(true)} title="Maximize" />
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono text-muted-custom">
            <TerminalIcon className="w-3.5 h-3.5 text-accent-custom" />
            <span>psychval@astralfox:~/workspace</span>
            <span className="text-[#3B82F6]/70">(git:main)</span>
          </div>

          <div className="flex items-center space-x-1">
            <button className="text-muted-custom hover:text-text-custom p-1 rounded" onClick={() => setIsMaximized(!isMaximized)}>
              {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button className="text-muted-custom hover:text-text-custom p-1 rounded" onClick={onClose}>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Console Screen */}
        <div
          ref={containerRef}
          className="flex-1 p-4 overflow-y-auto font-mono text-sm space-y-4 bg-[#0B0F14] text-text-custom custom-scrollbar"
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((h, i) => (
            <div key={i} className="space-y-1">
              {h.command !== "system-init" && (
                <div className="flex items-center text-[#60A5FA]">
                  <ChevronRight className="w-3.5 h-3.5 mr-1" />
                  <span className="font-semibold text-[#8B949E] mr-2">psychval@astralfox:~$</span>
                  <span>{h.command}</span>
                </div>
              )}
              <div className="pl-5 leading-relaxed">{h.output}</div>
            </div>
          ))}
        </div>

        {/* Mobile Quick Pills Helper */}
        <div className="bg-[#11161C] border-t border-border-custom px-4 py-2 flex items-center space-x-2 overflow-x-auto no-scrollbar scroll-smooth">
          <span className="text-[10px] font-mono text-muted-custom whitespace-nowrap uppercase tracking-wider mr-1">Quick Actions:</span>
          {["help", "about", "projects", "experience", "skills", "resume", "blog", "contact"].map((pill) => (
            <button
              key={pill}
              onClick={() => handleCommand(pill)}
              className="px-2.5 py-1 text-xs font-mono rounded bg-border-custom hover:bg-accent-custom/20 hover:text-accent-custom transition text-muted-custom whitespace-nowrap"
            >
              {pill}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="bg-[#11161C] border-t border-border-custom px-4 py-3 flex items-center font-mono">
          <span className="text-success-custom font-bold mr-2 select-none">psychval@astralfox:~$</span>
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent border-none outline-none text-text-custom caret-accent-custom font-mono placeholder:text-muted-custom/40"
            placeholder="Type command here (e.g. help, about, skills)..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}
