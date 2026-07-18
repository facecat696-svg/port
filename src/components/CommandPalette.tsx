import React, { useState, useEffect, useRef } from "react";
import { Search, Terminal, FileText, ArrowRight, CornerDownLeft, MessageSquare, Code, User, Briefcase, Mail } from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onOpenAiChat: () => void;
}

interface CommandItem {
  name: string;
  description: string;
  shortcut?: string;
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette({ isOpen, onClose, onOpenTerminal, onOpenAiChat }: CommandPaletteProps) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = [
    {
      name: "View Featured Projects",
      description: "Explore the mini case studies of technical systems built by Ezekiel.",
      icon: <Code className="w-4 h-4 text-accent-custom" />,
      action: () => scrollToSection("projects")
    },
    {
      name: "Open Interactive Terminal",
      description: "Launch the workspace CLI console emulator.",
      shortcut: "CTRL + `",
      icon: <Terminal className="w-4 h-4 text-success-custom" />,
      action: () => {
        onClose();
        onOpenTerminal();
      }
    },
    {
      name: "Ask Ezekiel (AI Assistant)",
      description: "Ask Ezekiel's AI clone questions about his experiences and stack.",
      icon: <MessageSquare className="w-4 h-4 text-purple-400" />,
      action: () => {
        onClose();
        onOpenAiChat();
      }
    },
    {
      name: "Read Technical Blog",
      description: "Review inline systems engineering writeups and guidelines.",
      icon: <FileText className="w-4 h-4 text-yellow-400" />,
      action: () => scrollToSection("blog")
    },
    {
      name: "View Work Experience",
      description: "Inspect the employment timeline, achievements, and impact metrics.",
      icon: <Briefcase className="w-4 h-4 text-orange-400" />,
      action: () => scrollToSection("experience")
    },
    {
      name: "Explore Engineering Philosophy",
      description: "Ezekiel's core tenets on software modularity, DX, and execution.",
      icon: <User className="w-4 h-4 text-pink-400" />,
      action: () => scrollToSection("philosophy")
    },
    {
      name: "Open Source Achievements",
      description: "Spotlight on Oxyde and automated GitHub contributions metrics.",
      icon: <Code className="w-4 h-4 text-teal-400" />,
      action: () => scrollToSection("opensource")
    },
    {
      name: "Contact & Network Hub",
      description: "Direct links to email, LinkedIn, Twitter/X, and social channels.",
      icon: <Mail className="w-4 h-4 text-blue-400" />,
      action: () => scrollToSection("contact")
    }
  ];

  const scrollToSection = (id: string) => {
    onClose();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Filter commands based on search
  const filtered = commands.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
  );

  // Focus input when open
  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Key navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, selectedIndex]);

  // Click outside listener
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("mousedown", handleOutsideClick);
    }
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-start justify-center pt-[15vh] px-4">
      <div
        ref={modalRef}
        id="command-palette-card"
        className="bg-[#0B0F14] border border-border-custom w-full max-w-2xl rounded-lg shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-border-custom bg-[#11161C]">
          <Search className="w-5 h-5 text-muted-custom mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent border-none outline-none text-text-custom font-sans placeholder:text-muted-custom/40 text-base"
            placeholder="Type search parameters or navigate system shortcuts..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <button className="text-[10px] font-mono px-2 py-0.5 rounded border border-border-custom bg-background-custom text-muted-custom uppercase">
            ESC
          </button>
        </div>

        {/* List of Actions */}
        <div className="max-h-[300px] overflow-y-auto p-2 custom-scrollbar">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-muted-custom font-sans text-sm">
              No matching workspace action commands found for "{search}"
            </div>
          ) : (
            filtered.map((cmd, i) => {
              const active = i === selectedIndex;
              return (
                <div
                  key={cmd.name}
                  onClick={cmd.action}
                  className={`flex items-center justify-between p-3 rounded-md cursor-pointer transition ${
                    active ? "bg-[#11161C] border-l-2 border-accent-custom" : "hover:bg-[#11161C]/40 border-l-2 border-transparent"
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-2 rounded ${active ? "bg-accent-custom/10" : "bg-border-custom/40"}`}>
                      {cmd.icon}
                    </div>
                    <div>
                      <div className="font-sans font-medium text-sm text-text-custom">{cmd.name}</div>
                      <div className="font-sans text-xs text-muted-custom line-clamp-1 mt-0.5">{cmd.description}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    {cmd.shortcut && (
                      <span className="text-[10px] font-mono bg-border-custom text-muted-custom px-1.5 py-0.5 rounded">
                        {cmd.shortcut}
                      </span>
                    )}
                    {active && (
                      <span className="text-muted-custom text-xs flex items-center font-mono">
                        <span className="mr-1">Enter</span>
                        <CornerDownLeft className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer controls */}
        <div className="bg-[#11161C] px-4 py-2.5 border-t border-border-custom flex items-center justify-between text-[11px] font-mono text-muted-custom select-none">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <span className="bg-border-custom border border-border-custom/80 text-text-custom px-1 rounded mr-1">↑↓</span> Navigate
            </span>
            <span className="flex items-center">
              <span className="bg-border-custom border border-border-custom/80 text-text-custom px-1 rounded mr-1">Enter</span> Select
            </span>
          </div>
          <div>Ezekiel Samson Portfolio Platform v2</div>
        </div>
      </div>
    </div>
  );
}
