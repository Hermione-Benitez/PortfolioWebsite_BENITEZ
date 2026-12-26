import React from 'react';
import { motion } from 'framer-motion';
import { WallObjectConfig } from '../types/portfolio';
import { ProjectGallery } from './ProjectGallery';
import { ContactPanel } from './ContactPanel';

interface ObjectInformationPanelProps {
  item: WallObjectConfig;
}

export const ObjectInformationPanel: React.FC<ObjectInformationPanelProps> = ({ item }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 36 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
      className="studio-scroll max-h-[68vh] lg:max-h-[76vh] overflow-y-auto pr-2 text-left"
    >
      {/* Category Pill */}
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.14, duration: 0.35 }}
        className="inline-block rounded-full border border-violet-300/35 bg-violet-400/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-200"
      >
        {item.category}
      </motion.span>

      {/* Large Italic Serif Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.38 }}
        className="font-serif-display mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-bold italic leading-tight text-[#e9d5ff] drop-shadow-[0_2px_14px_rgba(124,58,237,0.4)]"
      >
        {item.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22, duration: 0.35 }}
        className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#e6d5c3]/75"
      >
        {item.subtitle}
      </motion.p>

      {/* Main Description */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.26, duration: 0.38 }}
        className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#f7efe6]/92"
      >
        {item.description}
      </motion.p>

      {/* Sparkle Divider */}
      <div className="my-5 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-300/45 to-violet-300/45" />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-violet-300">
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" />
        </svg>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-violet-300/45 to-violet-300/45" />
      </div>

      {/* Staggered Dynamic Content Sections */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32, duration: 0.4 }}
        className="space-y-5"
      >
        {/* Highlights */}
        {item.highlights && item.highlights.length > 0 && (
          <div className="space-y-2.5">
            {item.highlights.map((hl) => (
              <div
                key={hl.label}
                className="rounded-xl border border-violet-200/15 bg-black/25 px-3.5 py-2.5"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                  {hl.label}
                </span>
                <p className="mt-0.5 text-sm text-[#f7efe6]/90">{hl.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* About Me Facts */}
        {item.aboutFacts && item.aboutFacts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {item.aboutFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-violet-200/15 bg-black/25 p-3"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-violet-300">
                  {fact.label}
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[#f7efe6]/90">{fact.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Behind-the-Scenes Media Reel (Camera) */}
        {item.mediaReel && (
          <div className="rounded-xl border border-violet-200/20 bg-black/30 p-3 space-y-2.5">
            <div className="overflow-hidden rounded-lg bg-black">
              <video
                controls
                muted
                playsInline
                preload="metadata"
                poster={item.mediaReel.posterSrc}
                className="w-full max-h-56 object-contain"
              >
                <source src={item.mediaReel.videoSrc} type="video/mp4" />
              </video>
            </div>
            <h4 className="font-serif-display text-base font-bold text-[#fdf6ee]">
              {item.mediaReel.title}
            </h4>
            <p className="text-xs leading-relaxed text-[#e6d5c3]/85">{item.mediaReel.caption}</p>
            <div className="flex flex-wrap gap-1.5">
              {item.mediaReel.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-violet-300/30 bg-violet-500/20 px-2.5 py-0.5 text-[11px] text-violet-100"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Organizational Experiences / Achievements */}
        {item.experiences && item.experiences.length > 0 && (
          <div className="space-y-2.5">
            {item.experiences.map((exp) => (
              <div
                key={exp.id}
                className="flex gap-3 rounded-xl border border-violet-200/18 bg-black/25 p-3"
              >
                {exp.image && (
                  <img
                    src={exp.image}
                    alt={exp.role}
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-lg object-cover border border-violet-200/20"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="rounded-full border border-violet-300/30 bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-200">
                      {exp.badge}
                    </span>
                    <span className="text-[11px] text-[#e6d5c3]/70">{exp.period}</span>
                  </div>
                  <h4 className="font-serif-display mt-1 text-sm font-bold text-[#fdf6ee]">
                    {exp.role}
                  </h4>
                  <p className="text-xs font-medium text-violet-200/85">{exp.organization}</p>
                  {exp.description && (
                    <p className="mt-1 text-xs leading-relaxed text-[#e6d5c3]/80">
                      {exp.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Gallery (Bookshelf & Computer) */}
        <ProjectGallery galleryWorks={item.galleryWorks} techProjects={item.techProjects} />

        {/* Contact Panel (Envelope) */}
        {item.contactInfo && <ContactPanel contactInfo={item.contactInfo} />}

        {/* Tag Pills */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-violet-200/30 bg-white/5 px-3 py-1 text-xs font-medium text-[#f3e8dd]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
