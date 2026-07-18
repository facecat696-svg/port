import React, { useState } from "react";
import { ChevronDown, ChevronUp, Calendar, Briefcase, Award, Zap } from "lucide-react";
import { experienceTimeline } from "../data";

export default function Timeline() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // First item expanded by default

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="relative border-l-2 border-border-custom pl-6 sm:pl-8 ml-4 sm:ml-6 space-y-8 py-4">
      {experienceTimeline.map((exp, index) => {
        const isExpanded = expandedIndex === index;
        return (
          <div key={index} className="relative group select-none">
            {/* Timeline Circle Bullet */}
            <div
              className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full border-2 bg-[#0B0F14] flex items-center justify-center transition-all duration-300 ${
                isExpanded ? "border-accent-custom scale-110 shadow-lg" : "border-border-custom group-hover:border-accent-custom/60"
              }`}
            >
              <Briefcase className={`w-3 h-3 ${isExpanded ? "text-accent-custom" : "text-muted-custom"}`} />
            </div>

            {/* Exp Accordion Card */}
            <div className="bg-secondary-custom/40 border border-border-custom/80 hover:border-border-custom rounded-lg transition-all duration-300 overflow-hidden">
              {/* Header Toggle Clickable Area */}
              <div
                onClick={() => toggleExpand(index)}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-sans font-bold text-base sm:text-lg text-text-custom">
                      {exp.role}
                    </h3>
                    <span className="text-xs font-mono px-2 py-0.5 bg-accent-custom/10 text-accent-custom border border-accent-custom/20 rounded">
                      {exp.impactMetric}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center text-xs text-muted-custom gap-3 font-mono">
                    <span className="text-text-custom font-medium">{exp.company}</span>
                    <span className="text-border-custom">|</span>
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-muted-custom/60" />
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <span className="text-[10px] font-mono text-muted-custom tracking-wider uppercase hidden sm:inline">
                    {isExpanded ? "Collapse node" : "Expand node"}
                  </span>
                  <div className="p-1.5 rounded border border-border-custom/60 bg-[#0B0F14]">
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-accent-custom" /> : <ChevronDown className="w-4 h-4 text-muted-custom" />}
                  </div>
                </div>
              </div>

              {/* Expansion Panel Content */}
              <div
                className={`transition-all duration-500 ease-in-out ${
                  isExpanded ? "max-h-[800px] border-t border-border-custom/40 p-5 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                }`}
              >
                <div className="space-y-4">
                  {/* Scope summary */}
                  <p className="text-sm text-muted-custom leading-relaxed font-sans">
                    {exp.description}
                  </p>

                  {/* Bullet Achievements */}
                  <div className="space-y-2.5">
                    <p className="text-[10px] font-mono uppercase text-accent-custom/80 tracking-wider flex items-center">
                      <Award className="w-3.5 h-3.5 mr-1" /> Core Accomplishments & Production Metrics:
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-muted-custom">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start space-x-2 text-justify">
                          <span className="text-accent-custom mt-1 font-mono font-bold shrink-0">•</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core Tech Stack used */}
                  <div className="pt-2">
                    <p className="text-[10px] font-mono uppercase text-success-custom/80 tracking-wider flex items-center mb-2">
                      <Zap className="w-3.5 h-3.5 mr-1" /> Technology Vector:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 bg-border-custom text-muted-custom border border-border-custom/50 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
