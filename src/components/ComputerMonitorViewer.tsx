import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FolderKanban,
  Layers,
  Lightbulb,
  Palette,
  Terminal,
} from 'lucide-react';
import { WallObjectConfig } from '../types/portfolio';

interface ComputerMonitorViewerProps {
  selectedObject: WallObjectConfig;
}

const SKILL_DETAILS: Record<
  string,
  { icon: React.ReactNode; summary: string; tools: string; level: number }
> = {
  'UI/UX Design': {
    icon: <Palette className="h-4 w-4 text-violet-300" />,
    summary: 'Crafting human-centered interfaces, wireframes, design systems, and interactive prototypes.',
    tools: 'Figma • Adobe XD • Design Systems • Prototyping',
    level: 95,
  },
  'Frontend Development': {
    icon: <Code2 className="h-4 w-4 text-cyan-300" />,
    summary: 'Building responsive, animated, and accessible web experiences with modern component architectures.',
    tools: 'React • TypeScript • Tailwind CSS • Framer Motion',
    level: 92,
  },
  'Full Stack Development': {
    icon: <Layers className="h-4 w-4 text-fuchsia-300" />,
    summary: 'Connecting clean frontend interfaces with reliable server-side APIs and business logic.',
    tools: 'ASP.NET Core • Node.js • REST APIs • C# / JS',
    level: 88,
  },
  'Database Management': {
    icon: <Database className="h-4 w-4 text-amber-300" />,
    summary: 'Designing normalized schemas, queries, and data integrity for academic and production systems.',
    tools: 'SQL Server • MySQL • Entity Modeling • CRUD',
    level: 86,
  },
  'System Architecture': {
    icon: <Cpu className="h-4 w-4 text-emerald-300" />,
    summary: 'Structuring scalable modules, data flows, and offline-first technical foundations.',
    tools: 'System Design • Data Flow • Modular Architecture',
    level: 85,
  },
  'Project Management': {
    icon: <FolderKanban className="h-4 w-4 text-pink-300" />,
    summary: 'Leading team sprints, coordinating deliverables, and aligning technical scope with user goals.',
    tools: 'Agile • Sprint Planning • Team Leadership',
    level: 90,
  },
  'Quality Assurance': {
    icon: <CheckCircle2 className="h-4 w-4 text-lime-300" />,
    summary: 'Verifying edge cases, usability, cross-device responsiveness, and regression stability.',
    tools: 'Manual & UI Testing • Bug Triage • UX Audits',
    level: 89,
  },
  'Critical Thinking': {
    icon: <Lightbulb className="h-4 w-4 text-yellow-300" />,
    summary: 'Breaking down complex real-world problems into practical, user-focused software solutions.',
    tools: 'Problem Solving • Research • Product Strategy',
    level: 93,
  },
};

export const ComputerMonitorViewer: React.FC<ComputerMonitorViewerProps> = ({
  selectedObject,
}) => {
  const skills = selectedObject.tags ?? [];
  const projects = selectedObject.techProjects ?? [];
  const [activeTab, setActiveTab] = useState<'skills' | 'projects'>('skills');
  const [selectedSkill, setSelectedSkill] = useState<string>(skills[0] ?? 'UI/UX Design');

  const activeSkillInfo = SKILL_DETAILS[selectedSkill] ?? {
    icon: <Terminal className="h-4 w-4 text-violet-300" />,
    summary: selectedObject.description,
    tools: 'PUPQC BSIT (2023 – Present)',
    level: 88,
  };

  return (
    <motion.div
      layoutId="wall-object-computer"
      initial={{ opacity: 0.6, scale: 0.45 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.45 }}
      transition={{ type: 'spring', stiffness: 210, damping: 24 }}
      className="relative z-40 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-2 sm:px-6"
    >
      {/* Zoomed-in 3D CRT Monitor Bezel */}
      <div
        className="relative w-full rounded-[28px] border-4 border-[#e8dac6] bg-gradient-to-b from-[#dfd0bc] via-[#cbb9a3] to-[#b29e86] p-3.5 sm:p-6 shadow-[0_32px_80px_rgba(12,6,22,0.8),inset_0_2px_6px_rgba(255,255,255,0.55)]"
      >
        {/* Subtle Sticky Note on Monitor Bezel */}
        <div
          className="pointer-events-none hidden lg:flex flex-col justify-center absolute -right-8 top-14 w-20 rotate-6 rounded-sm bg-[#fde68a] p-2.5 text-[10px] font-serif-display italic leading-snug text-[#5c4334] shadow-lg"
          aria-hidden="true"
        >
          <span>code</span>
          <span>create</span>
          <span>innovate</span>
        </div>

        {/* Inner Recessed CRT Screen Frame */}
        <div className="relative overflow-hidden rounded-2xl border-4 border-[#2b1d3d] bg-gradient-to-br from-[#160d26] via-[#221338] to-[#120a1f] text-[#f7efe6] shadow-[inset_0_0_32px_rgba(0,0,0,0.75)]">
          {/* Subtle CRT Scanlines */}
          <div
            className="pointer-events-none absolute inset-0 z-20 opacity-15"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, transparent 1px, transparent 4px)',
            }}
            aria-hidden="true"
          />

          {/* Monitor Top OS Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-violet-300/20 bg-[#120920]/85 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-violet-200">
                <Terminal className="h-3.5 w-3.5 text-violet-300" />
                HERMIONE_OS &bull; {selectedObject.subtitle}
              </span>
            </div>

            {/* Switchable Tabs Inside Monitor */}
            <div className="flex items-center gap-1.5 rounded-full border border-violet-300/25 bg-black/30 p-0.5">
              <button
                type="button"
                onClick={() => setActiveTab('skills')}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'skills'
                    ? 'bg-violet-500 text-white shadow'
                    : 'text-violet-200/75 hover:text-white'
                }`}
              >
                Skills ({skills.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('projects')}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'projects'
                    ? 'bg-violet-500 text-white shadow'
                    : 'text-violet-200/75 hover:text-white'
                }`}
              >
                Projects ({projects.length})
              </button>
            </div>
          </div>

          {/* Monitor Viewport Content */}
          <div className="studio-scroll relative z-10 max-h-[60vh] overflow-y-auto p-4 sm:p-6">
            {activeTab === 'skills' ? (
              <div className="space-y-4">
                {/* Active Skill Spotlight Banner */}
                <div className="rounded-xl border border-violet-300/30 bg-violet-950/55 p-4 shadow-inner">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/25 ring-1 ring-violet-300/40">
                        {activeSkillInfo.icon}
                      </span>
                      <div>
                        <h3 className="font-serif-display text-lg sm:text-xl font-bold text-white">
                          {selectedSkill}
                        </h3>
                        <p className="text-[11px] font-mono text-violet-300">
                          {activeSkillInfo.tools}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-200">
                      {activeSkillInfo.level}% Proficiency
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-violet-100/90">
                    {activeSkillInfo.summary}
                  </p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      key={selectedSkill}
                      initial={{ width: 0 }}
                      animate={{ width: `${activeSkillInfo.level}%` }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300"
                    />
                  </div>
                </div>

                {/* Each Skill Grid Inside Monitor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {skills.map((skill) => {
                    const info = SKILL_DETAILS[skill];
                    const isActive = skill === selectedSkill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setSelectedSkill(skill)}
                        onMouseEnter={() => setSelectedSkill(skill)}
                        className={`group flex flex-col justify-between rounded-xl border p-3 text-left transition-all cursor-pointer ${
                          isActive
                            ? 'border-violet-300/75 bg-violet-600/30 shadow-[0_0_18px_rgba(167,139,250,0.3)]'
                            : 'border-violet-300/20 bg-white/5 hover:border-violet-300/45 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-black/30">
                            {info?.icon ?? <Terminal className="h-3.5 w-3.5 text-violet-300" />}
                          </span>
                          <span className="font-mono text-[10px] text-violet-200/75">
                            {info?.level ?? 85}%
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs sm:text-sm font-semibold text-white">
                          {skill}
                        </p>
                        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"
                            style={{ width: `${info?.level ?? 85}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-col justify-between rounded-xl border border-violet-300/25 bg-white/5 p-3.5"
                  >
                    <div>
                      {project.image && (
                        <div className="mb-2.5 overflow-hidden rounded-lg border border-violet-300/20 bg-black/35">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-28 w-full object-cover object-top"
                          />
                        </div>
                      )}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif-display text-base font-bold text-white">
                            {project.title}
                          </h4>
                          <p className="text-[11px] font-medium text-violet-300">
                            {project.role}
                          </p>
                        </div>
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-violet-300/35 bg-violet-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-violet-100 hover:bg-violet-500/45"
                          >
                            Live <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-violet-100/80">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {project.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full bg-violet-400/15 px-2 py-0.5 text-[10px] text-violet-200"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Monitor Chin + Power LED */}
        <div className="mt-2.5 flex items-center justify-between px-3">
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#6d5843]">
            HERMIONE-CRT &bull; STUDIO 2026
          </span>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            <span className="h-1.5 w-8 rounded-full bg-[#9a8670]" />
          </div>
        </div>
      </div>

      {/* Monitor Stand Neck & Base */}
      <div className="h-5 w-28 bg-gradient-to-b from-[#9e8a74] to-[#7a6855] shadow-inner" aria-hidden="true" />
      <div className="h-3 w-52 rounded-full bg-gradient-to-b from-[#cbb9a3] to-[#8c7863] shadow-[0_10px_20px_rgba(0,0,0,0.45)]" aria-hidden="true" />
    </motion.div>
  );
};
