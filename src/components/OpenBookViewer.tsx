import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Eye, X } from 'lucide-react';
import { GalleryWorkItem, WallObjectConfig, WallObjectId } from '../types/portfolio';

interface OpenBookViewerProps {
  selectedObject: WallObjectConfig;
}

const BOOK_COVER_THEME: Record<string, { cover: string; border: string; accent: string }> = {
  'book-graphic-design': {
    cover: 'from-[#4c1d95] to-[#2e1065]',
    border: 'border-[#7c3aed]/60',
    accent: 'text-[#6d28d9]',
  },
  'book-pubmat': {
    cover: 'from-[#9d6fe8] to-[#6b35a8]',
    border: 'border-[#c4b5fd]/60',
    accent: 'text-[#7c3aed]',
  },
  'book-illustrations': {
    cover: 'from-[#b56576] to-[#7a3b4e]',
    border: 'border-[#f4acb7]/60',
    accent: 'text-[#9d4460]',
  },
  'book-other': {
    cover: 'from-[#b8653d] to-[#7d3b1e]',
    border: 'border-[#e8a87c]/60',
    accent: 'text-[#9c4e28]',
  },
};

export const OpenBookViewer: React.FC<OpenBookViewerProps> = ({
  selectedObject,
}) => {
  const works = selectedObject.galleryWorks ?? [];
  const totalPages = works.length;
  const [pageIndex, setPageIndex] = useState(0);
  const [outgoingWork, setOutgoingWork] = useState<GalleryWorkItem | null>(null);
  const [direction, setDirection] = useState(1);
  const [flipCount, setFlipCount] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [previewWork, setPreviewWork] = useState<GalleryWorkItem | null>(null);

  const theme =
    BOOK_COVER_THEME[selectedObject.id as WallObjectId] ?? BOOK_COVER_THEME['book-graphic-design'];

  const flipTo = (nextIdx: number, dir?: number) => {
    if (isFlipping || totalPages <= 1) return;
    const wrapped = (nextIdx + totalPages) % totalPages;
    if (wrapped === pageIndex) return;
    setOutgoingWork(works[pageIndex] ?? null);
    setDirection(dir ?? (nextIdx > pageIndex ? 1 : -1));
    setFlipCount((c) => c + 1);
    setIsFlipping(true);
    setPageIndex(wrapped);
    window.setTimeout(() => setIsFlipping(false), 680);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (previewWork) {
        if (e.key === 'Escape') setPreviewWork(null);
        return;
      }
      if (e.key === 'ArrowRight') flipTo(pageIndex + 1, 1);
      if (e.key === 'ArrowLeft') flipTo(pageIndex - 1, -1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const currentWork = works[pageIndex];
  if (!currentWork) return null;

  return (
    <div className="relative z-40 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-2 sm:px-6">
      {/* Book Opening Animation Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72, rotateX: 14, y: 24 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
        exit={{ opacity: 0, scale: 0.78, rotateX: 10, y: 20 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        style={{ perspective: 1800 }}
        className="relative w-full"
      >
        {/* Hardcover Book Binding */}
        <div
          className={`relative rounded-2xl border-2 ${theme.border} bg-gradient-to-br ${theme.cover} p-2.5 sm:p-4 shadow-[0_28px_65px_rgba(12,6,18,0.72),inset_0_2px_4px_rgba(255,255,255,0.22)]`}
        >
          {/* Stacked Page Block Edges */}
          <div className="relative rounded-xl bg-[#d6c2a5] p-1 sm:p-1.5 shadow-inner">
            {/* Two-Page Open Book Spread (no overflow-hidden so 3D page flip is never clipped) */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -45) flipTo(pageIndex + 1, 1);
                else if (info.offset.x > 45) flipTo(pageIndex - 1, -1);
              }}
              style={{ perspective: 1600, transformStyle: 'preserve-3d' }}
              className="relative grid grid-cols-1 md:grid-cols-2 rounded-lg border border-[#bda482] bg-[#faf0dd] text-[#2d1e17] shadow-md cursor-grab active:cursor-grabbing"
            >
              {/* Center Book Spine Crease & Shadow (Desktop) */}
              <div
                className="pointer-events-none hidden md:block absolute inset-y-0 left-1/2 z-20 w-10 -translate-x-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(92,58,33,0) 0%, rgba(92,58,33,0.16) 44%, rgba(54,30,14,0.32) 50%, rgba(92,58,33,0.16) 56%, rgba(92,58,33,0) 100%)',
                }}
                aria-hidden="true"
              />

              {/* Double-Sided Physical 3D Page-Flip Sheet */}
              <AnimatePresence>
                {isFlipping && (
                  <motion.div
                    key={`flip-sheet-${flipCount}`}
                    initial={{ rotateY: direction > 0 ? 0 : -180 }}
                    animate={{ rotateY: direction > 0 ? -180 : 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.65, ease: [0.42, 0.0, 0.22, 1] }}
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      transformPerspective: 1400,
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-full md:left-1/2 md:w-1/2 z-40"
                    aria-hidden="true"
                  >
                    {/* Front of turning page (outgoing right page lifting off) */}
                    <div
                      style={{ backfaceVisibility: 'hidden' }}
                      className="absolute inset-0 flex flex-col justify-between rounded-r-lg border border-[#bda482] bg-gradient-to-r from-[#e5cea9] via-[#fcf3e1] to-[#f2dfc0] p-6 shadow-[-14px_6px_28px_rgba(38,18,8,0.34)]"
                    >
                      <div className="flex items-center justify-between border-b border-[#8b5a34]/15 pb-3 text-[10px] font-bold uppercase tracking-wider text-[#7e6352]">
                        <span>{(outgoingWork ?? currentWork).category}</span>
                        <span className="font-serif-display italic normal-case">Turning page...</span>
                      </div>
                      <div className="my-auto space-y-3">
                        <p className="font-serif-display text-2xl font-bold italic text-[#2d1e17]/80">
                          {(outgoingWork ?? currentWork).title}
                        </p>
                        <div className="h-px w-16 bg-[#8b5a34]/25" />
                        <p className="line-clamp-4 text-sm text-[#5c4334]/75">
                          {(outgoingWork ?? currentWork).description}
                        </p>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#8b5a34]/15 to-transparent" />
                    </div>
                    {/* Back of turning page (incoming left plate landing) */}
                    <div
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                      className="absolute inset-0 flex flex-col items-center justify-center rounded-l-lg border border-[#bda482] bg-gradient-to-l from-[#e5cea9] via-[#fcf3e1] to-[#f2dfc0] p-6 shadow-[14px_6px_28px_rgba(38,18,8,0.34)]"
                    >
                      <div className="w-full max-w-[260px] overflow-hidden rounded-lg border-2 border-[#cbb292] bg-[#1e1326] p-2 shadow-md">
                        <img
                          src={(direction > 0 ? currentWork : outgoingWork ?? currentWork).image}
                          alt=""
                          className="h-48 w-full object-contain opacity-90"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* LEFT PAGE: Artwork & Interactive Left-Page Click Area */}
              <div
                onClick={() => flipTo(pageIndex - 1, -1)}
                title="Click left page to turn back"
                className="group/left relative flex flex-col justify-between rounded-t-lg md:rounded-tr-none md:rounded-l-lg border-b md:border-b-0 md:border-r border-[#cbb292]/70 bg-gradient-to-br from-[#fdf6e8] via-[#faf0dc] to-[#efe0c4] p-5 sm:p-7 min-h-[270px] sm:min-h-[380px] cursor-pointer"
              >
                {/* Book Chapter Header */}
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8b6b54]">
                  <span>{selectedObject.name}</span>
                  <span className="font-serif-display italic normal-case tracking-normal text-xs">
                    Hermione Benitez
                  </span>
                </div>

                {/* Artwork Frame on Left Page */}
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`art-${currentWork.id}`}
                    custom={direction}
                    initial={{ opacity: 0, scale: 0.96, x: direction > 0 ? 18 : -18 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.96, x: direction > 0 ? -18 : 18 }}
                    transition={{ duration: 0.34, ease: 'easeOut' }}
                    className="my-4 flex flex-1 items-center justify-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewWork(currentWork);
                    }}
                  >
                    <div className="group/img relative w-full max-w-[300px] overflow-hidden rounded-lg border-2 border-[#cbb292] bg-[#1e1326] p-2 shadow-[0_8px_20px_rgba(45,24,12,0.22)]">
                      <img
                        src={currentWork.image}
                        alt={currentWork.title}
                        className="h-44 sm:h-60 w-full object-contain transition-transform duration-300 group-hover/img:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover/img:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600/95 px-3 py-1 text-xs font-semibold text-white shadow">
                          <Eye className="h-3.5 w-3.5" />
                          Enlarge
                        </span>
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Bottom-Left Page Curl Hint */}
                <div className="flex items-center justify-between text-[11px] text-[#8b6b54]">
                  <span className="inline-flex items-center gap-1 opacity-75 group-hover/left:opacity-100 transition-opacity">
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Previous Page
                  </span>
                  <span className="font-serif-display italic">Plate {pageIndex + 1}</span>
                </div>
              </div>

              {/* RIGHT PAGE: Work Details & Interactive Curled Corner Flip */}
              <div
                onClick={() => flipTo(pageIndex + 1, 1)}
                title="Click right page or corner to turn page"
                className="group/right relative flex flex-col justify-between rounded-b-lg md:rounded-bl-none md:rounded-r-lg bg-gradient-to-bl from-[#fdf7ea] via-[#faf0dd] to-[#efe0c4] p-5 sm:p-7 min-h-[270px] sm:min-h-[380px] cursor-pointer"
              >
                {/* Page Top Metadata */}
                <div className="flex items-center justify-between gap-2 border-b border-[#8b5a34]/15 pb-3">
                  <span className={`rounded-full bg-violet-600/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${theme.accent}`}>
                    {currentWork.category} &bull; {currentWork.tools}
                  </span>
                  <span className="font-serif-display text-xs font-semibold italic text-[#7e6352]">
                    Page {pageIndex + 1} of {totalPages}
                  </span>
                </div>

                {/* Single Work Details */}
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`text-${currentWork.id}`}
                    custom={direction}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.34, ease: 'easeOut' }}
                    className="my-auto py-4 space-y-3"
                  >
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-bold italic leading-tight text-[#2d1e17]">
                      {currentWork.title}
                    </h2>
                    <p className={`text-xs sm:text-sm font-semibold ${theme.accent}`}>
                      {currentWork.clientOrOrg}
                    </p>
                    <div className="h-px w-16 bg-[#8b5a34]/25" />
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#5c4334]">
                      {currentWork.description}
                    </p>

                    <div className="pt-3">
                      <a
                        href="https://www.facebook.com/profile.php?id=100083759557247"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6d28d9] hover:underline"
                      >
                        More on Yuni Graphics <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Page Dots + Next Page Hint */}
                <div
                  className="flex items-center justify-between border-t border-[#8b5a34]/15 pt-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-1.5">
                    {works.map((w, idx) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => flipTo(idx)}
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
                    onClick={() => flipTo(pageIndex + 1, 1)}
                    className="inline-flex items-center gap-1 border-0 bg-transparent p-0 text-xs font-semibold text-[#6d28d9] hover:text-[#4c1d95] cursor-pointer"
                  >
                    Next Page <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Realistic Peeling Bottom-Right Page Corner */}
                <div
                  className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 transition-all duration-300 group-hover/right:h-11 group-hover/right:w-11"
                  style={{
                    background:
                      'linear-gradient(315deg, #cbb292 48%, rgba(255,255,255,0.85) 50%, #efe0c4 56%, transparent 60%)',
                    boxShadow: '-2px -2px 6px rgba(92, 58, 33, 0.18)',
                  }}
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <p className="mt-3 text-center text-xs text-[#f5ebe0]/75">
        Click a page, peel the corner, drag sideways, or use arrow keys to flip pages
      </p>

      {/* Fullscreen Artwork Lightbox */}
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
};
