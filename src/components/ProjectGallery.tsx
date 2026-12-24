import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Eye, X } from 'lucide-react';
import { GalleryWorkItem, TechProjectItem } from '../types/portfolio';

interface ProjectGalleryProps {
  galleryWorks?: GalleryWorkItem[];
  techProjects?: TechProjectItem[];
}

const pageVariants = {
  enter: (direction: number) => ({
    rotateY: direction > 0 ? 52 : -62,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    rotateY: direction > 0 ? -78 : 56,
    opacity: 0,
    scale: 0.95,
  }),
};

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  galleryWorks,
  techProjects,
}) => {
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [previewWork, setPreviewWork] = useState<GalleryWorkItem | null>(null);

  const totalPages = galleryWorks?.length ?? 0;

  useEffect(() => {
    setPageIndex(0);
    setDirection(1);
  }, [galleryWorks]);

  const goToPage = (nextIdx: number) => {
    if (!galleryWorks || nextIdx < 0 || nextIdx >= galleryWorks.length || nextIdx === pageIndex) {
      return;
    }
    setDirection(nextIdx > pageIndex ? 1 : -1);
    setPageIndex(nextIdx);
  };

  useEffect(() => {
    if (!galleryWorks || galleryWorks.length <= 1 || previewWork) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setDirection(1);
        setPageIndex((prev) => (prev + 1) % galleryWorks.length);
      } else if (e.key === 'ArrowLeft') {
        setDirection(-1);
        setPageIndex((prev) => (prev - 1 + galleryWorks.length) % galleryWorks.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [galleryWorks, previewWork]);

  if (galleryWorks && galleryWorks.length > 0) {
    const currentWork = galleryWorks[pageIndex] ?? galleryWorks[0];

    return (
      <div className="space-y-3.5">
        {/* 3D Perspective Book Wrapper */}
        <motion.div
          initial={{ opacity: 0, rotateY: -22 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1200, transformOrigin: 'left center' }}
          className="relative"
        >
          {/* Physical Book Backing & Stacked Paper Edges */}
          <div className="relative rounded-r-2xl rounded-l-md border border-[#b89a74]/60 bg-[#dfd0b8] p-1 pr-2 pb-2 shadow-[0_14px_30px_rgba(18,10,14,0.45)]">
            {/* Animated Flipping Page (One Page = One Work) */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentWork.id}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                className="relative rounded-r-xl rounded-l-sm border border-[#cbb292] bg-gradient-to-br from-[#fdf6e9] via-[#faf0dd] to-[#f1e1c6] p-4 text-[#2d1e17] shadow-[inset_16px_0_24px_rgba(109,67,35,0.12)]"
              >
                {/* Page Header: Category + Page Number */}
                <div className="flex items-center justify-between gap-2 border-b border-[#8b5a34]/15 pb-2">
                  <span className="rounded-full bg-[#6d28d9]/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5b21b6]">
                    {currentWork.category} &bull; {currentWork.tools}
                  </span>
                  <span className="font-serif-display text-xs font-semibold italic text-[#7e6352]">
                    Page {pageIndex + 1} of {totalPages}
                  </span>
                </div>

                {/* Single Work Artwork */}
                <button
                  type="button"
                  onClick={() => setPreviewWork(currentWork)}
                  className="group relative mt-3 block w-full overflow-hidden rounded-lg border border-[#8b5a34]/20 bg-[#231729] aspect-[4/3] cursor-pointer p-0 shadow-inner"
                >
                  <img
                    src={currentWork.image}
                    alt={currentWork.title}
                    className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600/95 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg">
                      <Eye className="h-3.5 w-3.5" />
                      Enlarge Artwork
                    </span>
                  </span>
                </button>

                {/* Single Work Details */}
                <div className="mt-3 space-y-1">
                  <h4 className="font-serif-display text-xl font-bold leading-snug text-[#2d1e17]">
                    {currentWork.title}
                  </h4>
                  <p className="text-xs font-semibold text-[#6d28d9]">{currentWork.clientOrOrg}</p>
                  <p className="pt-1 text-xs sm:text-sm leading-relaxed text-[#5c4334]">
                    {currentWork.description}
                  </p>
                </div>

                {/* Page Turn Controls */}
                <div className="mt-4 flex items-center justify-between border-t border-[#8b5a34]/15 pt-3">
                  <button
                    type="button"
                    onClick={() => goToPage((pageIndex - 1 + totalPages) % totalPages)}
                    disabled={totalPages <= 1}
                    className="inline-flex items-center gap-1 rounded-full border border-[#8b5a34]/25 bg-white/60 px-3 py-1 text-xs font-semibold text-[#4b2c15] transition-colors hover:bg-[#8b5a34]/15 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>

                  <div className="flex items-center gap-1.5">
                    {galleryWorks.map((w, idx) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => goToPage(idx)}
                        aria-label={`Go to page ${idx + 1}: ${w.title}`}
                        className={`h-2 rounded-full transition-all duration-250 cursor-pointer border-0 p-0 ${
                          idx === pageIndex
                            ? 'w-5 bg-[#6d28d9]'
                            : 'w-2 bg-[#8b5a34]/30 hover:bg-[#8b5a34]/55'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToPage((pageIndex + 1) % totalPages)}
                    disabled={totalPages <= 1}
                    className="inline-flex items-center gap-1 rounded-full border border-[#8b5a34]/25 bg-white/60 px-3 py-1 text-xs font-semibold text-[#4b2c15] transition-colors hover:bg-[#8b5a34]/15 disabled:opacity-40 cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-200/15 bg-white/5 px-3.5 py-2.5 text-xs text-[#e6d5c3]/80">
          <span>Explore more pre-made covers on Yuni Graphics.</span>
          <a
            href="https://www.facebook.com/profile.php?id=100083759557247"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-violet-200 hover:text-white"
          >
            Visit Yuni Graphics <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Fullscreen Artwork Preview */}
        {previewWork && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setPreviewWork(null)}
            role="dialog"
            aria-modal="true"
            aria-label={previewWork.title}
          >
            <div
              className="relative max-w-2xl w-full rounded-2xl border border-violet-300/30 bg-[#1e1326] p-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewWork(null)}
                aria-label="Close artwork preview"
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-violet-200/30 bg-black/40 text-white hover:bg-violet-600/60 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="max-h-[65vh] overflow-hidden rounded-xl bg-black/40 flex items-center justify-center">
                <img
                  src={previewWork.image}
                  alt={previewWork.title}
                  className="max-h-[65vh] w-auto object-contain"
                />
              </div>
              <div className="mt-3 px-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                  {previewWork.category} &bull; {previewWork.tools}
                </span>
                <h3 className="font-serif-display text-xl font-bold text-white">
                  {previewWork.title}
                </h3>
                <p className="text-xs text-violet-200/80">{previewWork.clientOrOrg}</p>
                <p className="mt-1 text-sm text-[#e6d5c3]/90">{previewWork.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (techProjects && techProjects.length > 0) {
    return (
      <div className="space-y-3">
        {techProjects.map((proj) => (
          <div
            key={proj.id}
            className="rounded-xl border border-violet-200/20 bg-black/25 p-3.5 transition-colors hover:border-violet-300/45"
          >
            {proj.image && (
              <div className="mb-3 overflow-hidden rounded-lg border border-violet-200/15 bg-black/40 aspect-[16/9]">
                <img
                  src={proj.image}
                  alt={`${proj.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-violet-300/35 bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200">
                {proj.role}
              </span>
              <span className="text-[11px] text-[#e6d5c3]/70">{proj.kicker}</span>
            </div>
            <h4 className="font-serif-display mt-2 text-lg font-bold text-[#fdf6ee]">
              {proj.title}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#e6d5c3]/85">{proj.description}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {proj.highlights.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-violet-200/20 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#f3e8dd]/90"
                >
                  {chip}
                </span>
              ))}
            </div>
            {proj.url && (
              <a
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-violet-300/45 bg-violet-600/40 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-600/70"
              >
                Visit Live Site <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>
    );
  }

  return null;
};
