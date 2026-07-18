import React, { useState, useEffect } from "react";
import { useForm, ValidationError } from '@formspree/react';
import {
  Terminal as TermIcon,
  Search,
  FileText,
  GitBranch,
  ExternalLink,
  ArrowUpRight,
  Cpu,
  Layers,
  HelpCircle,
  GraduationCap,
  RefreshCw,
  Mail,
  MessageSquare,
  Code,
  User,
  Briefcase,
  Sparkles,
  Download,
  Eye,
  Github,
  Linkedin,
  Twitter,
  Send,
  Clock,
  Network,
  Compass,
  Zap,
  AlertCircle,
  X,
  Menu,
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  Activity,
} from "lucide-react";

import GithubActivity from "./components/GithubActivity";

import {
  portfolioData,
  focusAreas,
  philosophyList,
  blogPosts,
  projects,
  Project,
  BlogPost,
} from "./data";
import TerminalWindow from "./components/TerminalWindow";
import CommandPalette from "./components/CommandPalette";
import AiAssistant from "./components/AiAssistant";
import ProjectModal from "./components/ProjectModal";
import Timeline from "./components/Timeline";
import InteractiveStack from "./components/InteractiveStack";
import FloatingMetadata from "./components/FloatingMetadata";

interface FileItem {
  id: string;
  name: string;
  icon: string;
  colorClass: string;
}

const filesList: FileItem[] = [
  { id: "hero", name: "home.tsx", icon: "tsx", colorClass: "text-blue-400" },
  {
    id: "projects",
    name: "projects.rs",
    icon: "rs",
    colorClass: "text-orange-400",
  },
  {
    id: "focus",
    name: "expertise.json",
    icon: "json",
    colorClass: "text-amber-400",
  },
  {
    id: "philosophy",
    name: "philosophy.ts",
    icon: "ts",
    colorClass: "text-teal-400",
  },
  {
    id: "experience",
    name: "experience.md",
    icon: "md",
    colorClass: "text-red-400",
  },
  {
    id: "stack",
    name: "tech_stack.yaml",
    icon: "yaml",
    colorClass: "text-purple-400",
  },
  {
    id: "opensource",
    name: "open_source.git",
    icon: "git",
    colorClass: "text-pink-400",
  },
  { id: "blog", name: "blog.mdx", icon: "mdx", colorClass: "text-emerald-400" },
  {
    id: "contact",
    name: "contact.json",
    icon: "json",
    colorClass: "text-blue-400",
  },
];

const getFileIcon = (type: string) => {
  switch (type) {
    case "tsx":
      return (
        <span className="text-blue-400 font-mono font-bold text-xs">⚛</span>
      );
    case "rs":
      return (
        <span className="text-orange-400 font-mono font-bold text-xs">🦀</span>
      );
    case "json":
      return (
        <span className="text-amber-400 font-mono font-semibold text-xs">
          &#123;&#125;
        </span>
      );
    case "ts":
      return (
        <span className="text-teal-400 font-mono font-bold text-xs">ts</span>
      );
    case "md":
      return (
        <span className="text-red-400 font-mono font-bold text-xs">#</span>
      );
    case "yaml":
      return (
        <span className="text-purple-400 font-mono font-bold text-xs">Y</span>
      );
    case "git":
      return (
        <span className="text-pink-400 font-mono font-bold text-xs">git</span>
      );
    case "mdx":
      return (
        <span className="text-emerald-400 font-mono font-bold text-xs">M↓</span>
      );
    default:
      return (
        <span className="text-blue-400 font-mono font-bold text-xs">○</span>
      );
  }
};

export default function App() {
  const [state, handleSubmit] = useForm("mgogkajg");

  // Global System Overlay States
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);

  // Easter Egg States
  const [konamiUnlocked, setKonamiUnlocked] = useState(false);
  const [konamiSequence, setKonamiSequence] = useState<string[]>([]);
  const [showUnlockBanner, setShowUnlockBanner] = useState(false);

  // Live System Time (Simulating Ezekiel's active dev timezone / UTC)
  const [systemTime, setSystemTime] = useState("");

  // Hero section subtle typewriter text simulation
  const [heroIndex, setHeroIndex] = useState(0);
  const heroLines = [
    "Building high-throughput, memory-safe distributed runtimes.",
    "Designing smart, context-grounded agentic workflows.",
    "Structuring modular, highly maintainable full-stack backends.",
    "Shipping exceptional product workspaces with beautiful interactions.",
  ];

  // System Time Updater (Ticks every second)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString("en-US", { timeStyle: "medium" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Hero line cycler (Changes text lines every 4 seconds)
  useEffect(() => {
    const textInterval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroLines.length);
    }, 4500);
    return () => clearInterval(textInterval);
  }, []);

  // Keyboard Shortcuts Listener (CTRL+` for Terminal, CTRL+K for Command Palette)
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      // CTRL + ` (Backtick) toggles Terminal
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
      // CTRL + K toggles Command Palette
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, []);

  // Konami Code Easter Egg Listener
  // Up, Up, Down, Down, Left, Right, Left, Right, b, a
  const konamiPattern = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];

  useEffect(() => {
    const handleKonami = (e: KeyboardEvent) => {
      const nextSequence = [...konamiSequence, e.key];
      // Keep only last N inputs
      if (nextSequence.length > konamiPattern.length) {
        nextSequence.shift();
      }
      setKonamiSequence(nextSequence);

      // Check match
      const matched = nextSequence.every((val, i) => val === konamiPattern[i]);
      if (matched && nextSequence.length === konamiPattern.length) {
        setKonamiUnlocked(true);
        setShowUnlockBanner(true);
        setTerminalOpen(true); // Auto expand terminal to highlight success!

        // Auto-dismiss unlock banner after 6 seconds
        setTimeout(() => {
          setShowUnlockBanner(false);
        }, 6000);
      }
    };

    window.addEventListener("keydown", handleKonami);
    return () => window.removeEventListener("keydown", handleKonami);
  }, [konamiSequence]);

  const [activeSection, setActiveSection] = useState("hero");
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [telemetry, setTelemetry] = useState({
    cpu: 14,
    memory: 642,
    latency: 12,
    temp: 42.5,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry({
        cpu: Math.floor(Math.random() * 15) + 12,
        memory: 640 + Math.floor(Math.random() * 8),
        latency: 10 + Math.floor(Math.random() * 5),
        temp: parseFloat((42.0 + Math.random() * 1.5).toFixed(1)),
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // IntersectionObserver to synchronize section scrolling with file explorer active states
  useEffect(() => {
    const observerOptions = {
      root: null, // relative to document viewport
      rootMargin: "-30% 0px -50% 0px", // Trigger when the section occupies center viewport
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions,
    );

    filesList.forEach((file) => {
      const el = document.getElementById(file.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
      // Close mobile explorer on click
      setExplorerOpen(false);
    }
  };

  // Removed mock handleFormSubmit in favor of Formspree handleSubmit

  return (
    <div
      className={`h-screen flex flex-col bg-[#0B0F14] text-text-custom selection:bg-accent-custom/30 overflow-hidden relative ${konamiUnlocked ? "bg-dot-matrix" : ""}`}
    >
      {/* Konami Unlock Banner */}
      {showUnlockBanner && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-lg bg-[#11161C] border border-[#00D084]/40 p-4 rounded-lg shadow-2xl flex items-start space-x-3 glow-success animate-bounce">
          <div className="p-2 rounded bg-[#00D084]/10 text-success-custom shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-sans font-bold text-sm text-[#00D084]">
              🏆 Achievement Unlocked: Developer Mode
            </h4>
            <p className="text-xs text-muted-custom mt-1 leading-relaxed">
              Konami Code detected. Secret terminal parameters activated. The
              Workspace core clock speeds have been optimized.
            </p>
          </div>
          <button
            onClick={() => setShowUnlockBanner(false)}
            className="text-muted-custom hover:text-text-custom text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* STICKY HEADER IDE NAVIGATION BAR */}
      <header className="h-12 bg-[#0B0F14] border-b border-border-custom flex items-center justify-between px-4 select-none shrink-0 z-40">
        <div className="flex items-center space-x-3.5">
          {/* OS Style Window Control Dots */}
          <div className="flex gap-1.5 hidden md:flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/40"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40"></div>
          </div>

          {/* Explorer Mobile Toggle */}
          <button
            onClick={() => setExplorerOpen(!explorerOpen)}
            className="lg:hidden p-1.5 rounded bg-[#11161C] border border-border-custom text-muted-custom hover:text-text-custom hover:bg-border-custom transition cursor-pointer"
            title="Toggle File Explorer"
          >
            <Menu className="w-4 h-4" />
          </button>

          {/* Breadcrumb Path Segments */}
          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="text-muted-custom/75">workspace</span>
            <span className="text-muted-custom/40">/</span>
            <div className="flex items-center space-x-1 font-semibold text-text-custom">
              <span className="text-accent-custom font-bold">ES</span>
              <span>Samson</span>
            </div>
            <span className="text-muted-custom/40">/</span>
            <div className="hidden sm:flex items-center space-x-1.5 text-muted-custom/90">
              <GitBranch className="w-3.5 h-3.5 text-success-custom" />
              <span>git:main*</span>
            </div>
          </div>
        </div>

        {/* Middle: Integrated Mock IDE Search Command Input */}
        <div className="hidden md:flex items-center max-w-sm w-full mx-4">
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="w-full h-7 bg-[#11161C] border border-border-custom rounded hover:border-muted-custom/40 transition flex items-center justify-between px-3 text-[11px] font-mono text-muted-custom select-none cursor-pointer"
          >
            <span className="flex items-center space-x-1.5 truncate">
              <Search className="w-3 h-3 text-accent-custom" />
              <span>search_workspace (ezekiel-samson)</span>
            </span>
            <kbd className="bg-border-custom text-[8px] px-1 py-0.2 rounded font-sans uppercase">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right side controls: command bar action deck */}
        <div className="flex items-center space-x-2">
          {/* Command Palette Trigger for Mobile */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="md:hidden p-1.5 rounded bg-[#11161C] border border-border-custom text-muted-custom hover:text-text-custom transition cursor-pointer"
            title="Workspace command palette"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Console trigger */}
          <button
            onClick={() => setTerminalOpen(true)}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded bg-[#11161C] border border-border-custom text-muted-custom hover:text-text-custom hover:border-muted-custom/40 transition flex items-center space-x-1.5 cursor-pointer text-xs font-mono"
            title="Launch Terminal Emulator (Ctrl+`)"
          >
            <TermIcon className="w-3.5 h-3.5 text-success-custom" />
            <span className="hidden sm:inline text-[10px]">Console</span>
          </button>

          {/* AI Assistant Chat button */}
          <button
            onClick={() => setAiChatOpen(true)}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded bg-accent-custom hover:bg-accent-hover text-white transition flex items-center space-x-1 cursor-pointer text-xs font-mono"
            title="Ask AI Assistant"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-[10px]">Ask AI</span>
          </button>

          {/* Profile gradient badge */}
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 via-emerald-400 to-indigo-600 p-0.5 relative hidden sm:block">
            <div className="w-full h-full rounded-full bg-[#0B0F14] flex items-center justify-center text-[10px] font-bold font-mono">
              ES
            </div>
            <span className="absolute bottom-0 right-0 w-2 h-2 bg-success-custom border border-[#0B0F14] rounded-full animate-ping" />
          </div>
        </div>
      </header>

      {/* CORE WORKSPACE SPLIT PANE GRID */}
      <div className="flex-1 min-h-0 flex overflow-hidden relative">
        {/* LEFT SIDEBAR: FILE EXPLORER */}
        <aside
          className={`w-60 bg-[#0B0F14] border-r border-[#1D232B] flex flex-col shrink-0 select-none z-30 transition-transform lg:translate-x-0 lg:static absolute top-0 bottom-0 left-0 ${explorerOpen ? "translate-x-0" : "-translate-x-full lg:flex"}`}
        >
          <div className="p-3 border-b border-border-custom flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-muted-custom">
            <span className="flex items-center space-x-1.5">
              <ChevronDown className="w-3 h-3 text-muted-custom" />
              <span>Workspace Explorer</span>
            </span>
            <span className="text-[9px] text-accent-custom font-normal lowercase">
              v3.1.2
            </span>
          </div>

          {/* Directory File Trees list */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-text-custom font-semibold px-2 py-1 select-none">
                <FolderOpen className="w-4 h-4 text-accent-custom" />
                <span className="font-mono">portfolio-workspace</span>
              </div>
              <div className="pl-4 space-y-0.5">
                {filesList.map((file) => {
                  const isActive = activeSection === file.id;
                  return (
                    <button
                      key={file.id}
                      onClick={() => scrollToSection(file.id)}
                      className={`w-full flex items-center justify-between px-2 py-1 rounded text-left font-mono text-[11px] transition cursor-pointer ${isActive
                          ? "bg-accent-custom/10 text-accent-custom border-l-2 border-accent-custom font-medium"
                          : "text-muted-custom hover:text-text-custom hover:bg-[#11161C]/50"
                        }`}
                    >
                      <span className="flex items-center space-x-2 truncate">
                        <span className="shrink-0">
                          {getFileIcon(file.icon)}
                        </span>
                        <span className="truncate">{file.name}</span>
                      </span>
                      {isActive && (
                        <span className="text-[9px] text-accent-custom/50">
                          active
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick telemetry metrics on Left sidebar bottom */}
            <div className="pt-4 border-t border-border-custom/30 space-y-3 px-2">
              <div className="text-[9px] font-mono text-muted-custom uppercase tracking-wider flex items-center space-x-1.5">
                <Activity className="w-3 h-3 text-success-custom" />
                <span>Ezekiel Core Tasks</span>
              </div>
              <div className="space-y-2 select-none text-[10px]">
                <div>
                  <div className="flex justify-between text-muted-custom mb-1">
                    <span>AI Agent Grounding</span>
                    <span className="text-accent-custom font-semibold">
                      87%
                    </span>
                  </div>
                  <div className="h-1 bg-[#11161C] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-custom rounded-full"
                      style={{ width: "87%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-muted-custom mb-1">
                    <span>Oxyde Engine (Rust)</span>
                    <span className="text-success-custom font-semibold">
                      94%
                    </span>
                  </div>
                  <div className="h-1 bg-[#11161C] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-success-custom rounded-full"
                      style={{ width: "94%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-muted-custom mb-1">
                    <span>Database Indexing</span>
                    <span className="text-purple-400 font-semibold">72%</span>
                  </div>
                  <div className="h-1 bg-[#11161C] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-400 rounded-full"
                      style={{ width: "72%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN WORKSPACE WRAPPER CANVAS */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#0B0F14] overflow-hidden relative">
          {/* ACTIVE TAB FILE BAR */}
          <div className="h-9 bg-[#11161C] border-b border-[#1D232B] flex items-center overflow-x-auto shrink-0 select-none custom-scrollbar">
            {filesList.map((file) => {
              const isActive = activeSection === file.id;
              return (
                <button
                  key={file.id}
                  onClick={() => scrollToSection(file.id)}
                  className={`h-full flex items-center space-x-2 px-4 border-r border-[#1D232B] font-mono text-[11px] transition shrink-0 cursor-pointer ${isActive
                      ? "bg-[#0B0F14] text-text-custom border-t-2 border-accent-custom font-semibold"
                      : "text-muted-custom hover:text-text-custom hover:bg-[#0B0F14]/40"
                    }`}
                >
                  <span>{getFileIcon(file.icon)}</span>
                  <span>{file.name}</span>
                  <span className="text-[9px] text-muted-custom/40 hover:text-red-400 transition ml-1.5">
                    ✕
                  </span>
                </button>
              );
            })}
          </div>

          {/* SCROLLABLE EDITOR ENVIRONMENT CANVAS */}
          <main
            id="editor-container"
            className="flex-1 overflow-y-auto relative custom-scrollbar scroll-smooth"
          >
            {/* Visual Code Gutter Line Numbers */}
            <div className="absolute left-0 top-0 h-full w-12 bg-transparent border-r border-border-custom/20 font-mono text-[9px] text-muted-custom/35 py-10 select-none hidden md:flex flex-col items-center space-y-4">
              {Array.from({ length: 120 }).map((_, i) => (
                <div key={i}>{(i + 1).toString().padStart(3, "0")}</div>
              ))}
            </div>

            {/* Engineering Pattern Overlay (3% Opacity) */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0 overflow-hidden select-none">
              <pre className="text-[10px] leading-tight font-mono p-4">
                {`{ "status": 200, "endpoint": "/v1/inference", "payload": { "model": "ezekiel-01", "weights": "distributed", "shards": 1024 } }
GET /api/infrastructure/scaling?cluster_id=production-01
fn main() { let engine = Engine::new().build(); engine.deploy(); }
SELECT * FROM distributed_ledger WHERE nodes > 128 ORDER BY latency ASC;
ws.send(JSON.stringify({ type: 'HEARTBEAT', timestamp: Date.now() }));
const architecture = ['API Gateway', 'Microservices', 'Redis Cache', 'Postgres', 'K8s'];
docker-compose up -d --build --scale worker=12`}
              </pre>
            </div>

            {/* Main scroll content block shifted by code gutter width */}
            <div className="pl-4 pr-4 sm:pr-8 md:pl-16 md:pr-12 py-10 space-y-20 sm:space-y-28 max-w-7xl relative z-10">
              {/* HERO INTRO BLOCK */}
              <section
                id="hero"
                className="min-h-[80vh] flex flex-col justify-center relative bg-schematic py-8"
              >
                {/* Floating System Metadata */}
                <FloatingMetadata systemTime={systemTime} />

                <div className="space-y-6 max-w-4xl relative">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#11161C] border border-border-custom rounded-full select-none">
                    <span className="w-2 h-2 rounded-full bg-success-custom animate-ping" />
                    <span className="text-[10px] font-mono text-muted-custom tracking-wide uppercase">
                      Currently building next-gen AI workspaces
                    </span>
                  </div>

                  <div className="space-y-3">
                    <span className="text-sm font-mono text-accent-custom font-medium block">
                      Hi, I'm Ezekiel Samson.
                    </span>
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-bold text-text-custom tracking-tight leading-[1.1] text-justify sm:text-left">
                      Software Engineer building{" "}
                      <span className="text-accent-custom">
                        intelligent products
                      </span>
                      .
                    </h1>
                  </div>

                  {/* Sub-typed rotating descriptions */}
                  <div className="h-14 sm:h-10 flex items-center font-mono text-sm sm:text-base text-muted-custom select-none">
                    <span className="text-success-custom mr-2 font-bold select-none">
                      &gt;
                    </span>
                    <span className="transition duration-500 ease-in-out">
                      {heroLines[heroIndex]}
                    </span>
                    <span className="w-1.5 h-4 bg-accent-custom ml-1 animate-cursor-blink" />
                  </div>

                  {/* CTAs Button Deck */}
                  <div className="flex flex-wrap gap-3.5 pt-4">
                    <a
                      href="#projects"
                      className="px-5 py-3 rounded bg-accent-custom hover:bg-accent-hover text-white font-mono text-xs font-semibold transition shadow-lg flex items-center space-x-1.5"
                    >
                      <span>View System Projects</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      onClick={() => setTerminalOpen(true)}
                      className="px-5 py-3 rounded bg-[#11161C] border border-border-custom hover:border-muted-custom/40 text-muted-custom hover:text-text-custom font-mono text-xs font-semibold transition flex items-center space-x-1.5 cursor-pointer"
                    >
                      <TermIcon className="w-4 h-4 text-success-custom animate-pulse" />
                      <span>Execute Local CLI</span>
                    </button>

                    <a
                      href="#contact"
                      className="px-5 py-3 rounded bg-secondary-custom border border-border-custom/50 hover:bg-[#11161C] text-muted-custom hover:text-text-custom font-mono text-xs font-semibold transition flex items-center space-x-1.5"
                    >
                      <Mail className="w-4 h-4 text-blue-400" />
                      <span>Let's Talk</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* FEATURED PROJECTS (THE CENTERPIECE) */}
              <section id="projects" className="space-y-8 scroll-mt-24">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase">
                    Case Studies
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans font-bold text-text-custom">
                    Featured Core Projects
                  </h2>
                  <p className="text-sm text-muted-custom font-sans leading-relaxed text-justify">
                    Each project is built with real, production-ready
                    engineering specifications. Hover on a system block to see
                    the details, or click to open the case study document.
                  </p>
                </div>

                {/* Projects Bento Deck (Grid) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProject(p)}
                      className="group bg-secondary-custom/30 hover:bg-[#11161C]/50 border border-border-custom hover:border-accent-custom/40 p-5 rounded-lg flex flex-col justify-between h-[280px] cursor-pointer transition duration-300 hover:shadow-2xl hover:-translate-y-1 select-none"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono text-accent-custom uppercase tracking-wider bg-accent-custom/10 px-2 py-0.5 rounded border border-accent-custom/20">
                            {p.category}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-muted-custom group-hover:text-accent-custom transition duration-200" />
                        </div>
                        <div className="space-y-1.5">
                          <h3 className="text-lg font-sans font-bold text-text-custom group-hover:text-accent-custom transition duration-200">
                            {p.title}
                          </h3>
                          <p className="text-xs text-muted-custom font-sans leading-relaxed line-clamp-3 text-justify">
                            {p.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-border-custom/30">
                        {/* Revealable tech stack tags */}
                        <div className="flex flex-wrap gap-1">
                          {p.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="text-[9px] font-mono text-muted-custom/80 bg-[#0B0F14]/50 border border-border-custom/50 px-1.5 py-0.5 rounded"
                            >
                              {tech}
                            </span>
                          ))}
                          {p.techStack.length > 4 && (
                            <span className="text-[9px] font-mono text-muted-custom/60 px-1 py-0.5 rounded">
                              +{p.techStack.length - 4}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between font-mono text-[10px] text-muted-custom">
                          <span>read_case_study.md</span>
                          <span className="text-accent-custom opacity-0 group-hover:opacity-100 transition duration-300">
                            expand_window
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* CURRENT FOCUS */}
              <section id="focus" className="space-y-8 scroll-mt-24">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase">
                    Operational State
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans font-bold text-text-custom">
                    Active Development Focus
                  </h2>
                  <p className="text-sm text-muted-custom font-sans leading-relaxed text-justify">
                    Rather than a static lists of skill terms, these are the
                    active technical tracks Ezekiel is developing, deploying,
                    and optimizing today.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {focusAreas.map((focus) => {
                    const getFocusIcon = (title: string) => {
                      if (title.includes("AI"))
                        return <Cpu className="w-5 h-5 text-purple-400" />;
                      if (title.includes("Dist"))
                        return <Network className="w-5 h-5 text-blue-400" />;
                      if (title.includes("Rust"))
                        return <Zap className="w-5 h-5 text-amber-500" />;
                      return <Compass className="w-5 h-5 text-emerald-400" />;
                    };

                    return (
                      <div
                        key={focus.title}
                        className="bg-secondary-custom/25 border border-border-custom/80 p-5 rounded-lg space-y-4 hover:border-border-custom transition duration-200 select-none"
                      >
                        <div className="flex items-center justify-between">
                          <div className="p-2 rounded bg-border-custom/40">
                            {getFocusIcon(focus.title)}
                          </div>
                          <span className="w-1.5 h-1.5 bg-success-custom rounded-full" />
                        </div>
                        <div className="space-y-1.5">
                          <h3 className="font-sans font-bold text-sm sm:text-base text-text-custom">
                            {focus.title}
                          </h3>
                          <p className="text-xs text-muted-custom font-sans leading-relaxed text-justify line-clamp-3">
                            {focus.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-border-custom/20 space-y-1.5">
                          <span className="text-[9px] font-mono text-muted-custom/40 uppercase tracking-wider block">
                            Key Subfields
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {focus.details.map((det) => (
                              <span
                                key={det}
                                className="text-[9px] font-mono text-muted-custom bg-[#0B0F14]/40 border border-border-custom/50 px-1.5 py-0.5 rounded"
                              >
                                {det}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* ENGINEERING PHILOSOPHY (WITH INTERACTIVE CODE EXAMPLES) */}
              <section id="philosophy" className="space-y-8 scroll-mt-24">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase">
                    Architecture & Mindset
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans font-bold text-text-custom">
                    Engineering Philosophy
                  </h2>
                  <p className="text-sm text-muted-custom font-sans leading-relaxed text-justify">
                    How an engineer thinks determines the lifespan of the
                    software. Ezekiel focuses on decoupled structures, human
                    readability, and robust deployment pipelines.
                  </p>
                </div>

                <div className="space-y-8">
                  {philosophyList.map((ph, i) => (
                    <div
                      key={ph.title}
                      className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center border-l-2 border-border-custom pl-6 sm:pl-8 ml-2"
                    >
                      <div className="space-y-3">
                        <span className="text-[10px] font-mono text-accent-custom">
                          0{i + 1}_PRIN_STATEMENT.sh
                        </span>
                        <h3 className="font-sans font-bold text-lg sm:text-xl text-text-custom">
                          {ph.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-custom leading-relaxed text-justify">
                          {ph.description}
                        </p>
                        <p className="text-xs text-accent-custom italic font-mono">
                          "{ph.tagline}"
                        </p>
                      </div>

                      {/* Micro code playground display block */}
                      <div className="bg-[#0B0F14] border border-border-custom rounded-lg shadow-xl overflow-hidden flex flex-col h-[200px]">
                        <div className="bg-[#11161C] px-3.5 py-2.5 border-b border-border-custom flex items-center justify-between font-mono text-[10px] text-muted-custom select-none">
                          <span>code_example_{i + 1}.ts</span>
                          <span className="text-[#00D084]">Read-only</span>
                        </div>
                        <pre className="flex-1 p-4 overflow-auto font-mono text-[10px] text-muted-custom leading-relaxed custom-scrollbar text-left select-text">
                          <code>{ph.snippet}</code>
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* EXPERIENCE TIMELINE */}
              <section id="experience" className="space-y-8 scroll-mt-24">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase">
                    Employment Record
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans font-bold text-text-custom">
                    Work Experience
                  </h2>
                  <p className="text-sm text-muted-custom font-sans leading-relaxed text-justify">
                    Chronological milestones tracking architectural
                    contributions and production metrics. Click any node to
                    expand details and achievements.
                  </p>
                </div>

                <Timeline />
              </section>

              {/* TECH STACK CLASSIFIER */}
              <section id="stack" className="space-y-8 scroll-mt-24">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase">
                    Inventory
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans font-bold text-text-custom">
                    Systems Tech Stack
                  </h2>
                  <p className="text-sm text-muted-custom font-sans leading-relaxed text-justify">
                    Decoupled into structural layers. Click the tabs to filter
                    Ezekiel Samson's relative proficiency across systems.
                  </p>
                </div>

                <InteractiveStack />
              </section>

              {/* OPEN SOURCE HIGHLIGHTS (CREATIVE GITHUB CONTRIBS MATRIX) */}
              <section id="opensource" className="space-y-8 scroll-mt-24">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase">
                    Contributions
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans font-bold text-text-custom">
                    Open Source & Metrics
                  </h2>
                  <p className="text-sm text-muted-custom font-sans leading-relaxed text-justify">
                    Highlighting core Rust libraries and custom contributions.
                    Ezekiel is the primary architect of <b>Oxyde</b> and
                    contributes heavily to async Web utilities.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                  {/* Left side: Oxyde contributor spotlight */}
                  <div className="lg:col-span-2 bg-secondary-custom/20 border border-border-custom p-6 rounded-lg space-y-4 hover:border-border-custom/100 transition duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded bg-accent-custom/15 flex items-center justify-center font-bold font-mono text-accent-custom text-sm border border-accent-custom/25">
                          Ox
                        </div>
                        <div>
                          <h3 className="font-sans font-bold text-lg text-text-custom">
                            Oxyde Rust SDK
                          </h3>
                          <p className="text-[10px] font-mono text-muted-custom">
                            Core contributor
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-success-custom/10 border border-success-custom/25 text-success-custom font-mono text-[9px] rounded uppercase tracking-wider">
                        Active Contribution
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-muted-custom font-sans leading-relaxed text-justify">
                      Oxyde is a Rust SDK for LLM-powered autonomous NPCs, used
                      by 1,700+ developers across Unity, Unreal, WebAssembly,
                      and native Rust targets. I contribute to the async
                      inference pipeline, the prompt templating system, and the
                      Unity/Unreal FFI bindings that expose agent emotion state
                      to game engines.
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-[#0B0F14]/60 border border-border-custom text-muted-custom rounded">
                        Rust · FFI · Async
                      </span>
                      <a
                        href={portfolioData.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-1 text-accent-custom hover:text-accent-hover font-mono text-xs font-semibold group"
                      >
                        <span>View my GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition duration-200" />
                      </a>
                    </div>
                  </div>

                  {/* Right side: Real GitHub activity graph */}
                  <GithubActivity username="olurocks" />

                  {/* Right side: Mock Git activity graph */}
                  <div className="bg-[#11161C]/30 border border-border-custom p-5 rounded-lg space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-text-custom font-semibold flex items-center">
                        <Github className="w-4 h-4 mr-1.5 text-muted-custom" />
                        GitHub Index Metrics
                      </span>
                      <span className="text-success-custom text-[11px] font-bold">
                        1,842 Commits
                      </span>
                    </div>

                    {/* Grid of contribution boxes */}
                    <div className="space-y-1 select-none">
                      <div className="grid grid-cols-12 gap-1">
                        {Array.from({ length: 48 }).map((_, i) => {
                          // Generate nice-looking mock git green shading
                          const levels = [
                            "bg-[#1D232B]/40",
                            "bg-[#0E4429]",
                            "bg-[#006D32]",
                            "bg-[#26A641]",
                            "bg-[#39D353]",
                          ];
                          const shadeIndex = Math.floor(
                            Math.random() * levels.length,
                          );
                          return (
                            <div
                              key={i}
                              className={`aspect-square rounded-sm ${levels[shadeIndex]} transition duration-300 hover:scale-125 hover:shadow-glow`}
                              title={`Commits: ${shadeIndex * 3} on standard week node`}
                            />
                          );
                        })}
                      </div>
                      <div className="flex items-center justify-between text-[8px] font-mono text-muted-custom pt-1">
                        <span>Past 12 Months activity map</span>
                        <div className="flex items-center space-x-1">
                          <span>Less</span>
                          <span className="w-2 h-2 rounded-sm bg-[#1D232B]/40" />
                          <span className="w-2 h-2 rounded-sm bg-[#0E4429]" />
                          <span className="w-2 h-2 rounded-sm bg-[#26A641]" />
                          <span className="w-2 h-2 rounded-sm bg-[#39D353]" />
                          <span>More</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border-custom/20 pt-4 space-y-2 text-xs">
                      <div className="flex justify-between font-mono text-[10px] text-muted-custom">
                        <span>PR_SUCCESS_RATE</span>
                        <span className="text-text-custom">100%</span>
                      </div>
                      <div className="flex justify-between font-mono text-[10px] text-muted-custom">
                        <span>OPEN_SOURCE_PR_COUNT</span>
                        <span className="text-text-custom">128 Merged</span>
                      </div>
                      <div className="flex justify-between font-mono text-[10px] text-muted-custom">
                        <span>REPOS_MAINTAINED</span>
                        <span className="text-text-custom">9 Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* TECHNICAL BLOG SECTION */}
              <section id="blog" className="space-y-8 scroll-mt-24">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase">
                    Knowledge Base
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans font-bold text-text-custom">
                    Technical Engineering Blog
                  </h2>
                  <p className="text-sm text-muted-custom font-sans leading-relaxed text-justify">
                    In-depth systems, Rust, database optimization, and AI
                    grounding writeups. Click to read any post inline.
                  </p>
                </div>

                {/* Blog posts grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {blogPosts.map((post) => (
                    <div
                      key={post.slug}
                      onClick={() => setSelectedPost(post)}
                      className="group bg-secondary-custom/30 border border-border-custom/80 hover:border-accent-custom/40 p-5 rounded-lg flex flex-col justify-between h-[230px] cursor-pointer transition duration-300 hover:-translate-y-1 select-none"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[10px] font-mono text-muted-custom">
                          <span>{post.date}</span>
                          <span className="text-accent-custom font-semibold">
                            {post.category}
                          </span>
                        </div>
                        <h3 className="font-sans font-bold text-base text-text-custom group-hover:text-accent-custom transition duration-200">
                          {post.title}
                        </h3>
                        <p className="text-xs text-muted-custom font-sans leading-relaxed line-clamp-3 text-justify">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-border-custom/25 pt-3 font-mono text-[10px] text-muted-custom mt-4">
                        <span>{post.readTime}</span>
                        <span className="text-accent-custom group-hover:underline flex items-center">
                          read_post.sh{" "}
                          <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* CONTACT SECTION / EMAIL FORM */}
              <section id="contact" className="space-y-8 scroll-mt-24 pb-12">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase">
                    Communications
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans font-bold text-text-custom">
                    Contact Ezekiel Samson
                  </h2>
                  <p className="text-sm text-muted-custom font-sans leading-relaxed text-justify">
                    Initiate connection for consultancy, systems building, or
                    agent pipelines. Fill out the direct transmission portal
                    below.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  {/* Left side: Grid of direct socials */}
                  <div className="space-y-6">
                    <h3 className="font-sans font-bold text-lg text-text-custom">
                      Direct Network Gateways:
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email Direct */}
                      <a
                        href={`mailto:${portfolioData.socials.email}`}
                        className="p-4 bg-secondary-custom/30 border border-border-custom rounded-lg flex items-center space-x-3 hover:border-accent-custom/40 transition group"
                      >
                        <div className="p-2.5 bg-accent-custom/10 text-accent-custom rounded">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div className="truncate">
                          <p className="text-xs text-muted-custom font-mono">
                            EMAIL_ADDRESS
                          </p>
                          <p className="text-xs font-semibold text-text-custom group-hover:text-accent-custom transition truncate">
                            {portfolioData.socials.email}
                          </p>
                        </div>
                      </a>

                      {/* LinkedIn Direct */}
                      <a
                        href={portfolioData.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="p-4 bg-secondary-custom/30 border border-border-custom rounded-lg flex items-center space-x-3 hover:border-accent-custom/40 transition group"
                      >
                        <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded">
                          <Linkedin className="w-5 h-5" />
                        </div>
                        <div className="truncate">
                          <p className="text-xs text-muted-custom font-mono">
                            LINKEDIN_PROFILE
                          </p>
                          <p className="text-xs font-semibold text-text-custom group-hover:text-accent-custom transition truncate">
                            {portfolioData.socials.linkedin.split("/in/")[1]}
                          </p>
                        </div>
                      </a>

                      {/* GitHub Direct */}
                      <a
                        href={portfolioData.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-4 bg-secondary-custom/30 border border-border-custom rounded-lg flex items-center space-x-3 hover:border-accent-custom/40 transition group"
                      >
                        <div className="p-2.5 bg-zinc-400/10 text-zinc-300 rounded">
                          <Github className="w-5 h-5" />
                        </div>
                        <div className="truncate">
                          <p className="text-xs text-muted-custom font-mono">
                            GITHUB_PROFILE
                          </p>
                          <p className="text-xs font-semibold text-text-custom group-hover:text-accent-custom transition truncate">
                            {
                              portfolioData.socials.github.split(
                                "github.com/",
                              )[1]
                            }
                          </p>
                        </div>
                      </a>

                      {/* Twitter Direct */}
                      <a
                        href={portfolioData.socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="p-4 bg-secondary-custom/30 border border-border-custom rounded-lg flex items-center space-x-3 hover:border-accent-custom/40 transition group"
                      >
                        <div className="p-2.5 bg-sky-500/10 text-sky-400 rounded">
                          <Twitter className="w-5 h-5" />
                        </div>
                        <div className="truncate">
                          <p className="text-xs text-muted-custom font-mono">
                            TWITTER_PROFILE
                          </p>
                          <p className="text-xs font-semibold text-text-custom group-hover:text-accent-custom transition truncate">
                            @{portfolioData.socials.twitter.split(".com/")[1]}
                          </p>
                        </div>
                      </a>
                    </div>

                    {/* Resume preview/download spotlight card */}
                    <div className="bg-[#11161C]/40 border border-border-custom p-5 rounded-lg flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <p className="font-sans font-bold text-sm text-text-custom">
                          Ezekiel's Full CV / Resume
                        </p>
                        <p className="text-xs text-muted-custom font-mono">
                          Ezekiel_CV.pdf
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCvPreviewOpen(true)}
                          className="px-4 py-2 bg-[#0B0F14] hover:bg-accent-custom hover:text-white border border-border-custom/50 text-muted-custom rounded font-mono text-xs font-semibold transition flex items-center space-x-2"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Preview</span>
                        </button>
                        <a
                          href="/Ezekiel_CV.pdf"
                          download="Ezekiel_CV.pdf"
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 bg-border-custom hover:bg-accent-custom hover:text-white border border-border-custom/50 text-muted-custom rounded font-mono text-xs font-semibold transition flex items-center space-x-2"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right side: Email client form */}
                  {state.succeeded ? (
                    <div className="bg-secondary-custom/20 border border-border-custom p-6 rounded-lg space-y-4 flex flex-col items-center justify-center text-center h-full">
                      <div className="w-12 h-12 bg-success-custom/20 text-success-custom rounded-full flex items-center justify-center mb-2">
                        <Send className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-mono font-bold text-success-custom">Transmission established!</h3>
                      <p className="text-sm text-muted-custom font-mono">
                        Thanks For Reaching Out! I will reach out to you directly!
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="bg-secondary-custom/20 border border-border-custom p-6 rounded-lg space-y-4"
                    >
                      <span className="text-[9px] font-mono text-accent-custom uppercase tracking-wider block">
                        secure_contact_gateway.sh
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-muted-custom uppercase">
                            Sender Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            placeholder="e.g. Linus Torvalds"
                            className="w-full bg-[#0B0F14] border border-border-custom rounded px-3 py-2 text-xs text-text-custom outline-none focus:border-accent-custom transition"
                          />
                          <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-[10px]" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-muted-custom uppercase">
                            Sender Email
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            placeholder="e.g. linus@linuxfoundation.org"
                            className="w-full bg-[#0B0F14] border border-border-custom rounded px-3 py-2 text-xs text-text-custom outline-none focus:border-accent-custom transition"
                          />
                          <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-[10px]" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-muted-custom uppercase">
                          Transmission Topic
                        </label>
                        <input
                          type="text"
                          name="subject"
                          required
                          placeholder="e.g. Distributed System Architecture review request"
                          className="w-full bg-[#0B0F14] border border-border-custom rounded px-3 py-2 text-xs text-text-custom outline-none focus:border-accent-custom transition"
                        />
                        <ValidationError prefix="Subject" field="subject" errors={state.errors} className="text-red-500 text-[10px]" />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-muted-custom uppercase">
                          Payload Message
                        </label>
                        <textarea
                          rows={4}
                          name="message"
                          required
                          placeholder="Type your transmission parameters here..."
                          className="w-full bg-[#0B0F14] border border-border-custom rounded px-3 py-2 text-xs text-text-custom outline-none focus:border-accent-custom transition resize-none custom-scrollbar"
                        />
                        <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-[10px]" />
                      </div>

                      <button
                        type="submit"
                        disabled={state.submitting}
                        className="w-full py-3 bg-accent-custom hover:bg-accent-hover text-white rounded font-mono text-xs font-semibold transition cursor-pointer flex items-center justify-center space-x-1.5 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                        <span>{state.submitting ? "Establishing..." : "Establish Connection Tunnel"}</span>
                      </button>
                    </form>
                  )}
                </div>
              </section>
            </div>
          </main>
        </div>

        {/* RIGHT SIDEBAR: SYSTEM DETAILED METRICS / INSPECTOR */}
        <aside className="w-64 bg-[#11161C]/25 border-l border-[#1D232B] hidden xl:flex flex-col shrink-0 overflow-y-auto custom-scrollbar select-none text-xs">
          <div className="p-3 border-b border-border-custom text-[10px] font-mono font-bold uppercase tracking-wider text-muted-custom flex items-center justify-between">
            <span>Inspector & Status</span>
            <span className="w-2 h-2 bg-success-custom rounded-full animate-pulse" />
          </div>

          <div className="p-4 space-y-5 flex-1">
            {/* Live CPU / MEM Tickers */}
            <div className="space-y-3">
              <div className="text-[9px] font-mono text-muted-custom uppercase">
                Resource Telemetry
              </div>
              <div className="space-y-2 font-mono text-[11px] text-text-custom">
                <div className="flex justify-between items-center bg-[#11161C]/40 p-2 rounded border border-border-custom/30">
                  <span className="text-muted-custom">CPU usage:</span>
                  <span className="text-success-custom font-semibold">
                    {telemetry.cpu}%
                  </span>
                </div>
                <div className="flex justify-between items-center bg-[#11161C]/40 p-2 rounded border border-border-custom/30">
                  <span className="text-muted-custom">Heap alloc:</span>
                  <span className="text-accent-custom font-semibold">
                    {telemetry.memory} MB
                  </span>
                </div>
                <div className="flex justify-between items-center bg-[#11161C]/40 p-2 rounded border border-border-custom/30">
                  <span className="text-muted-custom">Thread latency:</span>
                  <span className="text-[#3B82F6] font-semibold">
                    {telemetry.latency}ms
                  </span>
                </div>
                <div className="flex justify-between items-center bg-[#11161C]/40 p-2 rounded border border-border-custom/30">
                  <span className="text-muted-custom">Temp:</span>
                  <span className="text-orange-400 font-semibold">
                    {telemetry.temp}°C
                  </span>
                </div>
              </div>
            </div>

            {/* Quick architectural design principles */}
            <div className="space-y-2">
              <div className="text-[9px] font-mono text-muted-custom uppercase">
                Architecture Rules
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-start space-x-2 text-muted-custom">
                  <span className="text-accent-custom font-bold">1.</span>
                  <span>
                    Decouple complex state to ensure runtime efficiency.
                  </span>
                </div>
                <div className="flex items-start space-x-2 text-muted-custom">
                  <span className="text-accent-custom font-bold">2.</span>
                  <span>Optimize critical hot paths in core systems.</span>
                </div>
                <div className="flex items-start space-x-2 text-muted-custom">
                  <span className="text-accent-custom font-bold">3.</span>
                  <span>Type-safety over rapid unvalidated mocks.</span>
                </div>
              </div>
            </div>

            {/* Micro Quick Navigation Badge Grid */}
            <div className="space-y-2">
              <div className="text-[9px] font-mono text-muted-custom uppercase">
                System Modules
              </div>
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="p-1 rounded bg-[#11161C] border border-border-custom/50 hover:border-accent-custom/50 text-left truncate text-muted-custom hover:text-text-custom cursor-pointer"
                >
                  home.tsx
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="p-1 rounded bg-[#11161C] border border-border-custom/50 hover:border-accent-custom/50 text-left truncate text-muted-custom hover:text-text-custom cursor-pointer"
                >
                  projects.rs
                </button>
                <button
                  onClick={() => scrollToSection("focus")}
                  className="p-1 rounded bg-[#11161C] border border-border-custom/50 hover:border-accent-custom/50 text-left truncate text-muted-custom hover:text-text-custom cursor-pointer"
                >
                  expertise.json
                </button>
                <button
                  onClick={() => scrollToSection("experience")}
                  className="p-1 rounded bg-[#11161C] border border-border-custom/50 hover:border-accent-custom/50 text-left truncate text-muted-custom hover:text-text-custom cursor-pointer"
                >
                  experience.md
                </button>
                <button
                  onClick={() => scrollToSection("blog")}
                  className="p-1 rounded bg-[#11161C] border border-border-custom/50 hover:border-accent-custom/50 text-left truncate text-muted-custom hover:text-text-custom cursor-pointer"
                >
                  blog.mdx
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="p-1 rounded bg-[#11161C] border border-border-custom/50 hover:border-accent-custom/50 text-left truncate text-muted-custom hover:text-text-custom cursor-pointer"
                >
                  contact.json
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* BOTTOM STATUS BAR */}
      <footer className="h-6 bg-accent-custom flex items-center justify-between px-3 text-[10px] font-mono text-white shrink-0 select-none z-40 relative">
        <div className="flex items-center space-x-3.5 truncate">
          <span className="flex items-center space-x-1 font-semibold">
            <span className="animate-pulse">●</span>
            <span>PROD: ONLINE</span>
          </span>
          <span className="hidden md:inline text-white/60">|</span>
          <span className="hidden md:flex items-center space-x-1.5">
            <GitBranch className="w-3.5 h-3.5" />
            <span>main*</span>
          </span>
          <span className="hidden lg:inline text-white/60">|</span>
          <span className="hidden lg:inline">
            sys_latency: {telemetry.latency}ms
          </span>
        </div>

        <div className="flex items-center space-x-3.5">
          <span>UTF-8</span>
          <span className="hidden sm:inline text-white/60">|</span>
          <span className="hidden sm:inline">TypeScript TSX</span>
          <span className="text-white/60">|</span>
          <span>© {new Date().getFullYear()} olurocks</span> // was
          "psychval"{" "}
        </div>
      </footer>

      {/* SYSTEMS TERMINAL WINDOW EMULATOR OVERLAY */}
      <TerminalWindow
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* COMMAND PALETTE CONTROLLER SEARCH BAR MODAL */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenAiChat={() => setAiChatOpen(true)}
      />

      {/* WORKSPACE AI ASSISTANT SIDECAR SIDEPANEL */}
      <AiAssistant
        isOpen={aiChatOpen}
        onToggle={() => setAiChatOpen(!aiChatOpen)}
      />

      {/* SYSTEM FEATURED CASE STUDY MODAL WINDOW OVERLAY */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* CV PREVIEW MODAL OVERLAY */}
      {cvPreviewOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0B0F14] border border-border-custom rounded-lg shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border-custom bg-[#11161C]">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-accent-custom">
                  CV Preview
                </p>
                <p className="text-sm text-muted-custom">Ezekiel_CV.pdf</p>
              </div>
              <button
                type="button"
                onClick={() => setCvPreviewOpen(false)}
                className="p-1.5 rounded hover:bg-[#1D232B] text-muted-custom hover:text-text-custom transition"
                aria-label="Close CV preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 bg-[#0B0F14]">
              <iframe
                src="/Ezekiel_CV.pdf"
                title="Ezekiel CV preview"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* INLINE ARTICLE READER MODAL OVERLAY */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0B0F14] border border-border-custom rounded-lg shadow-2xl w-full max-w-3xl h-[80vh] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="bg-[#11161C] border-b border-border-custom px-6 py-4 flex items-center justify-between select-none">
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-accent-custom uppercase tracking-wider">
                  {selectedPost.category} • {selectedPost.readTime}
                </span>
                <h3 className="font-sans font-bold text-text-custom text-sm sm:text-base leading-tight">
                  {selectedPost.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="p-1.5 rounded-full hover:bg-border-custom text-muted-custom hover:text-text-custom transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Read Body */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-muted-custom leading-relaxed custom-scrollbar bg-[#0B0F14] select-text">
              <div className="prose prose-invert max-w-none text-justify">
                {/* We render markdown styled content cleanly using line breaks */}
                {selectedPost.content.split("\n\n").map((para, i) => {
                  if (para.startsWith("## ")) {
                    return (
                      <h4
                        key={i}
                        className="text-sm sm:text-base font-bold text-text-custom font-sans mt-4 mb-2"
                      >
                        {para.replace("## ", "")}
                      </h4>
                    );
                  }
                  if (para.startsWith("### ")) {
                    return (
                      <h5
                        key={i}
                        className="text-xs sm:text-sm font-semibold text-text-custom font-sans mt-3 mb-1"
                      >
                        {para.replace("### ", "")}
                      </h5>
                    );
                  }
                  if (para.startsWith("```")) {
                    return (
                      <pre
                        key={i}
                        className="bg-[#11161C] border border-border-custom p-4 rounded font-mono text-[10px] text-muted-custom overflow-x-auto my-3 text-left"
                      >
                        <code>
                          {para.replace(/```(typescript|rust)?/g, "")}
                        </code>
                      </pre>
                    );
                  }
                  if (para.startsWith("- ") || para.startsWith("* ")) {
                    return (
                      <ul
                        key={i}
                        className="list-disc list-inside space-y-1 pl-2 my-2 text-xs sm:text-sm"
                      >
                        {para.split("\n").map((line, idx) => (
                          <li key={idx}>{line.substring(2)}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={i} className="my-2">
                      {para}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-[#11161C] border-t border-border-custom px-6 py-3 flex items-center justify-between text-[11px] font-mono text-muted-custom select-none">
              <span>Read complete. Post nodes sync successful.</span>
              <button
                onClick={() => setSelectedPost(null)}
                className="px-4 py-1 rounded bg-[#0B0F14] border border-border-custom hover:bg-border-custom text-text-custom transition font-semibold cursor-pointer"
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
