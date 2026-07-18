import React from "react";
import {
  X,
  ExternalLink,
  GitBranch,
  ArrowUpRight,
  Cpu,
  Layers,
  HelpCircle,
  GraduationCap,
  RefreshCw,
} from "lucide-react";
import { Project } from "../data";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  // Render a clean local representation of the architecture diagram
  const renderArchitectureBox = (steps: string[]) => {
    return (
      <div className="bg-secondary-custom border border-border-custom p-4 rounded-lg font-mono text-xs text-muted-custom space-y-2 select-none overflow-x-auto">
        <p className="text-accent-custom font-semibold uppercase tracking-wider text-[10px] mb-2 flex items-center">
          <Layers className="w-3.5 h-3.5 mr-1" />
          Core Pipeline Flow Diagram
        </p>
        <div className="flex flex-col space-y-2 min-w-[300px]">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center">
              <span className="bg-border-custom px-2 py-1.5 rounded border border-border-custom/50 text-text-custom font-medium shrink-0">
                {step.split(" -> ")[0]}
              </span>
              {step.split(" -> ")[1] && (
                <>
                  <div className="flex-1 h-0.5 border-t-2 border-dashed border-border-custom mx-2 relative flex items-center justify-center">
                    <span className="text-[9px] text-accent-custom/60 absolute -top-3">
                      dispatch
                    </span>
                  </div>
                  <span className="bg-[#11161C] border border-[#3B82F6]/30 px-2.5 py-1.5 rounded text-accent-custom font-bold text-[11px] shrink-0">
                    {step.split(" -> ")[1]}
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Map each project to a beautiful custom gradient banner to maintain award-winning premium vibes
  const bannerGradients: Record<string, string> = {
    oxyde: "from-[#3B82F6]/20 via-[#1D232B] to-[#0B0F14]",
    bitpot: "from-teal-500/10 via-[#1D232B] to-[#0B0F14]",
    playcolosseum: "from-orange-500/10 via-[#1D232B] to-[#0B0F14]",
    paadi: "from-pink-500/10 via-[#1D232B] to-[#0B0F14]",
    chattatutor: "from-purple-500/10 via-[#1D232B] to-[#0B0F14]",
    afridol: "from-emerald-500/10 via-[#1D232B] to-[#0B0F14]",
    skedia: "from-blue-600/10 via-[#1D232B] to-[#0B0F14]",
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        id="case-study-modal"
        className="bg-[#0B0F14] border border-border-custom rounded-lg shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden transition-all duration-300"
      >
        {/* Header Block */}
        <div
          className={`bg-gradient-to-r ${bannerGradients[project.id] || "from-gray-800/20"} px-6 py-6 border-b border-border-custom flex flex-col justify-between relative`}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-[#0B0F14]/60 hover:bg-border-custom border border-border-custom text-muted-custom hover:text-text-custom transition cursor-pointer z-10"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-2 max-w-[85%]">
            <span className="text-[10px] font-mono tracking-widest text-accent-custom uppercase px-2 py-0.5 rounded bg-accent-custom/10 border border-accent-custom/20">
              {project.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-bold text-text-custom leading-tight">
              {project.title}
            </h2>
            <p className="text-sm text-muted-custom font-sans leading-relaxed">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono bg-border-custom/50 text-muted-custom border border-border-custom/80 px-2 py-0.5 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar bg-[#0B0F14]">
          {/* Action links */}
          <div className="flex space-x-4 font-mono text-xs">
            <a
              href={project.links.demo}
              className="flex items-center space-x-1.5 text-success-custom hover:text-green-400 font-medium transition group"
            >
              <span>Live Deployment Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition duration-200" />
            </a>
            <span className="text-muted-custom">|</span>
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1.5 text-accent-custom hover:text-accent-hover font-medium transition group"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:scale-110 transition duration-200" />
              </a>
            ) : (
              <span className="flex items-center space-x-1.5 text-muted-custom">
                <GitBranch className="w-3.5 h-3.5" />
                <span>Private Repository</span>
              </span>
            )}
          </div>

          {/* Problem & Solution Double Column */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-border-custom/30 pb-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-text-custom flex items-center font-sans">
                <HelpCircle className="w-4 h-4 text-red-400 mr-2 shrink-0" />
                The System Problem
              </h3>
              <p className="text-xs sm:text-sm text-muted-custom font-sans leading-relaxed text-justify">
                {project.problem}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-text-custom flex items-center font-sans">
                <Cpu className="w-4 h-4 text-success-custom mr-2 shrink-0" />
                Engineering Solution
              </h3>
              <p className="text-xs sm:text-sm text-muted-custom font-sans leading-relaxed text-justify">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Architecture Mapping */}
          {project.architecture && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-text-custom font-sans">
                System Topology & Pipeline
              </h3>
              {renderArchitectureBox(project.architecture)}
            </div>
          )}

          {/* Challenges & Lessons Learned Double Column */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2 bg-secondary-custom/30 border border-border-custom/60 p-4 rounded-lg">
              <h4 className="text-xs font-semibold text-text-custom uppercase tracking-wider text-[10px] text-orange-400 flex items-center">
                <Cpu className="w-3.5 h-3.5 mr-1.5" />
                Critical Challenge Overcome
              </h4>
              <p className="text-xs text-muted-custom font-sans leading-relaxed text-justify">
                {project.challenges}
              </p>
            </div>

            <div className="space-y-2 bg-secondary-custom/30 border border-border-custom/60 p-4 rounded-lg">
              <h4 className="text-xs font-semibold text-text-custom uppercase tracking-wider text-[10px] text-teal-400 flex items-center">
                <GraduationCap className="w-3.5 h-3.5 mr-1.5" />
                Key Lesson Extracted
              </h4>
              <p className="text-xs text-muted-custom font-sans leading-relaxed text-justify">
                {project.lessonsLearned}
              </p>
            </div>
          </div>

          {/* Future Scaling Optimizations */}
          <div className="space-y-2 bg-secondary-custom/50 border border-border-custom p-4 rounded-lg">
            <h4 className="text-xs font-semibold text-text-custom uppercase tracking-wider text-[10px] text-accent-custom flex items-center">
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              Future Roadmap & Scaling Strategy
            </h4>
            <p className="text-xs text-muted-custom font-sans leading-relaxed text-justify">
              {project.futureImprovements}
            </p>
          </div>
        </div>

        {/* Footer controls */}
        <div className="bg-[#11161C] border-t border-border-custom px-6 py-4 flex items-center justify-between text-xs font-mono text-muted-custom">
          <span>Active case study node: {project.id}_system_map</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-[#0B0F14] border border-border-custom hover:bg-border-custom hover:text-text-custom transition font-medium cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}
