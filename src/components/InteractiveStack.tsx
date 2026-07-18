import React, { useState } from "react";
import { Code, Server, Database, Cloud, Bot, Terminal as TermIcon, Layers } from "lucide-react";
import { techStack, TechItem } from "../data";

type CategoryFilter = "All" | "Languages" | "Backend" | "Databases" | "Frontend" | "Infrastructure" | "AI" | "Dev Tools";

export default function InteractiveStack() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const categories: CategoryFilter[] = [
    "All",
    "Languages",
    "Backend",
    "Databases",
    "Frontend",
    "Infrastructure",
    "AI",
    "Dev Tools"
  ];

  const getIcon = (cat: string) => {
    switch (cat) {
      case "Languages":
        return <Code className="w-4 h-4" />;
      case "Backend":
        return <Server className="w-4 h-4" />;
      case "Databases":
        return <Database className="w-4 h-4" />;
      case "Frontend":
        return <Layers className="w-4 h-4" />;
      case "Infrastructure":
        return <Cloud className="w-4 h-4" />;
      case "AI":
        return <Bot className="w-4 h-4" />;
      case "Dev Tools":
        return <TermIcon className="w-4 h-4" />;
      default:
        return <Code className="w-4 h-4" />;
    }
  };

  const filteredStack = activeCategory === "All"
    ? techStack
    : techStack.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Category Folders Filter */}
      <div className="flex flex-wrap gap-2 border-b border-border-custom pb-4">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md font-mono text-xs border transition cursor-pointer ${
                isActive
                  ? "bg-accent-custom/10 border-accent-custom text-accent-custom font-bold"
                  : "bg-secondary-custom/50 border-border-custom text-muted-custom hover:text-text-custom hover:border-muted-custom/30"
              }`}
            >
              {cat !== "All" && <span className="shrink-0">{getIcon(cat)}</span>}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Grid of skill items */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filteredStack.map((item) => (
          <div
            key={item.name}
            className="group relative bg-[#11161C]/50 border border-border-custom rounded-lg p-3 flex flex-col justify-between h-24 hover:border-accent-custom/40 transition duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            {/* Folder tab layout element */}
            <div className="flex items-center justify-between select-none">
              <span className="font-sans font-medium text-xs sm:text-sm text-text-custom group-hover:text-accent-custom transition duration-200">
                {item.name}
              </span>
              <span className="text-[9px] font-mono text-muted-custom px-1.5 py-0.2 bg-border-custom/50 rounded uppercase tracking-wider scale-90">
                {item.category.substring(0, 4)}
              </span>
            </div>

            {/* Micro rating tracker bars */}
            <div className="space-y-1.5 select-none">
              <div className="flex items-center justify-between font-mono text-[9px] text-muted-custom">
                <span>proficiency</span>
                <span className="text-accent-custom">Lvl {item.level}/5</span>
              </div>
              <div className="flex h-1 bg-[#0B0F14] rounded-full overflow-hidden">
                <div
                  className="bg-accent-custom rounded-full transition-all duration-1000"
                  style={{ width: `${(item.level / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
