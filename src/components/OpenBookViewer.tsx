import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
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
  const [previewWork, setPreviewWork] = useState<GalleryWorkItem | null>(null);

  const theme =
    BOOK_COVER_THEME[selectedObject.id as WallObjectId] ?? BOOK_COVER_THEME['book-graphic-design'];

  const flipTo = (nextIdx: number) => {
    if (totalPages <= 1) return;
    const clamped = Math.max(0, Math.min(totalPages - 1, nextIdx));
    setPageIndex(clamped);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (previewWork) {
        if (e.key === 'Escape') setPreviewWork(null);
        return;
      }
      if (e.key === 'ArrowRight') flipTo(pageIndex + 1);
      if (e.key === 'ArrowLeft') flipTo(pageIndex - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  if (!works.length) return null;

  const renderLeftPage = (work: GalleryWorkItem, idx: number) => (
    <>
      {/* Book Chapter Header */}
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8b6b54]">
        <span>{selectedObject.name}</span>
        <span className="font-serif-display italic normal-case tracking-normal text-xs">
          Hermione Benitez
        </span>
      </div>

      {/* Artwork Frame on Left Page */}
      <div
        className="my-4 flex flex-1 items-center justify-center"
        onClick={(e) => {
          e.stopPropagation();
          setPreviewWork(work);
        }}
      >
        <div className="group/img relative w-full max-w-[300px] overflow-hidden rounded-lg border-2 border-[#cbb292] bg-[#1e1326] p-2 shadow-[0_8px_20px_rgba(45,24,12,0.22)]">
          <img
            src={work.image}
            alt={work.title}
            className="h-44 sm:h-60 w-full object-contain transition-transform duration-300 group-hover/img:scale-105"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover/img:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600/95 px-3 py-1 text-xs font-semibold text-white shadow">
              <Eye className="h-3.5 w-3.5" />
              Enlarge
            </span>
          </span>
        </div>
      </div>

      {/* Bottom-Left Page Turn Trigger */}
      <div className="flex items-center justify-between text-[11px] text-[#8b6b54]">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            flipTo(idx - 1);
          }}
          disabled={idx === 0}
          className="inline-flex items-center gap-1 border-0 bg-transparent p-0 text-[11px] font-semibold text-[#8b6b54] hover:text-[#4c1d95] disabled:opacity-35 cursor-pointer disabled:cursor-default"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous Page
        </button>
        <span className="font-serif-display italic">Plate {idx + 1}</span>
      </div>
    </>
  );

  const renderRightPage = (work: GalleryWorkItem, idx: number) => (
    <>
      {/* Page Top Metadata */}
      <div className="flex items-center justify-between gap-2 border-b border-[#8b5a34]/15 pb-3">
        <span className={`rounded-full bg-violet-600/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${theme.accent}`}>
          {work.category} &bull; {work.tools}
        </span>
        <span className="font-serif-display text-xs font-semibold italic text-[#7e6352]">
          Page {idx + 1} of {totalPages}
        </span>
      </div>

      {/* Single Work Details */}
      <div className="my-auto py-4 space-y-3">
        <h2 className="font-serif-display text-2xl sm:text-3xl font-bold italic leading-tight text-[#2d1e17]">
          {work.title}
        </h2>
        <p className={`text-xs sm:text-sm font-semibold ${theme.accent}`}>
          {work.clientOrOrg}
        </p>
        <div className="h-px w-16 bg-[#8b5a34]/25" />
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#5c4334]">
          {work.description}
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
      </div>

      {/* Page Dots + Next Page Hint */}
      <div
        className="flex items-center justify-between border-t border-[#8b5a34]/15 pt-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-1.5">
          {works.map((w, dotIdx) => (
            <button
              key={w.id}
              type="button"
              onClick={() => flipTo(dotIdx)}
              aria-label={`Go to page ${dotIdx + 1}: ${w.title}`}
              className={`h-2 rounded-full transition-all duration-250 cursor-pointer border-0 p-0 ${
                dotIdx === pageIndex
                  ? 'w-5 bg-[#6d28d9]'
                  : 'w-2 bg-[#8b5a34]/30 hover:bg-[#8b5a34]/55'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => flipTo(idx + 1)}
          disabled={idx >= totalPages - 1}
          className="inline-flex items-center gap-1 border-0 bg-transparent p-0 text-xs font-semibold text-[#6d28d9] hover:text-[#4c1d95] disabled:opacity-35 cursor-pointer disabled:cursor-default"
        >
          Next Page <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Realistic Peeling Bottom-Right Page Corner */}
      {idx < totalPages - 1 && (
        <div
          className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 transition-all duration-300 group-hover/right:h-11 group-hover/right:w-11"
          style={{
            background:
              'linear-gradient(315deg, #cbb292 48%, rgba(255,255,255,0.85) 50%, #efe0c4 56%, transparent 60%)',
            boxShadow: '-2px -2px 6px rgba(92, 58, 33, 0.18)',
          }}
          aria-hidden="true"
        />
      )}
    </>
  );

  const mobileWork = works[pageIndex];

  return (
    <div className="relative z-40 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-2 sm:px-6">
      {/* Book Opening Animation Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.78, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.82, y: 20 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        className="relative w-full"
      >
        {/* Hardcover Book Binding */}
        <div
          className={`relative rounded-2xl border-2 ${theme.border} bg-gradient-to-br ${theme.cover} p-2.5 sm:p-4 shadow-[0_30px_70px_rgba(8,4,14,0.82),inset_0_2px_4px_rgba(255,255,255,0.22)]`}
        >
          {/* Stacked Page Block Edges */}
          <div className="relative rounded-xl bg-[#d6c2a5] p-1 sm:p-1.5 shadow-inner">
            {/* DESKTOP: Classic 3D Stacked Flipbook Spread (book-page page-left + turnable double-sided sheets) */}
            <div
              className="relative hidden md:block h-[470px] w-full rounded-lg border border-[#bda482] bg-[#faf0dd] text-[#2d1e17] shadow-md"
              style={{ perspective: '2200px' }}
            >
              {/* Center Book Spine Shadow */}
              <div
                className="pointer-events-none absolute inset-y-0 left-1/2 z-[100] w-10 -translate-x-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(92,58,33,0) 0%, rgba(92,58,33,0.16) 44%, rgba(54,30,14,0.32) 50%, rgba(92,58,33,0.16) 56%, rgba(92,58,33,0) 100%)',
                }}
                aria-hidden="true"
              />

              {/* Static Base Left Page (Plate 1) */}
              <div
                className="book-page page-left absolute inset-y-0 left-0 w-1/2 flex flex-col justify-between rounded-l-lg border-r border-[#cbb292]/70 bg-gradient-to-br from-[#fdf6e8] via-[#faf0dc] to-[#efe0c4] p-7"
                style={{ zIndex: 1 }}
              >
                {renderLeftPage(works[0], 0)}
              </div>

              {/* Static Base Right Page (Last Work) */}
              <div
                onClick={() => flipTo(totalPages - 1)}
                className="group/right book-page page-right absolute inset-y-0 left-1/2 w-1/2 flex flex-col justify-between rounded-r-lg bg-gradient-to-bl from-[#fdf7ea] via-[#faf0dd] to-[#efe0c4] p-7"
                style={{ zIndex: 1 }}
              >
                {renderRightPage(works[totalPages - 1], totalPages - 1)}
              </div>

              {/* Stacked Physical Double-Sided Turning Pages (each sheet i has works[i] on front, works[i+1] on back) */}
              {works.slice(0, -1).map((work, i) => {
                const isTurned = i < pageIndex;
                const sheetZ = isTurned ? 20 + i : 10 + (totalPages - i);

                return (
                  <div
                    key={work.id}
                    className={`book-page page-right absolute inset-y-0 left-1/2 w-1/2 ${isTurned ? 'turn' : ''}`}
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      transform: isTurned ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                      transition: 'transform 1s cubic-bezier(0.645, 0.045, 0.355, 1)',
                      zIndex: sheetZ,
                    }}
                  >
                    {/* Page Front (Right Page for work i) */}
                    <div
                      onClick={() => flipTo(i + 1)}
                      title="Click to turn to next page"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                      }}
                      className="group/right page-front absolute inset-0 flex flex-col justify-between rounded-r-lg border border-[#bda482] bg-gradient-to-bl from-[#fdf7ea] via-[#faf0dd] to-[#e9d4b5] p-7 shadow-[-8px_4px_20px_rgba(38,18,8,0.18)] cursor-pointer"
                    >
                      {renderRightPage(work, i)}
                    </div>

                    {/* Page Back (Left Page for work i + 1) */}
                    <div
                      onClick={() => flipTo(i)}
                      title="Click to turn back to previous page"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                      className="group/left page-back absolute inset-0 flex flex-col justify-between rounded-l-lg border border-[#bda482] bg-gradient-to-br from-[#fdf6e8] via-[#faf0dc] to-[#e9d4b5] p-7 shadow-[8px_4px_20px_rgba(38,18,8,0.18)] cursor-pointer"
                    >
                      {renderLeftPage(works[i + 1], i + 1)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* MOBILE: Stacked Single-Column Spread */}
            <div className="grid grid-cols-1 md:hidden rounded-lg border border-[#bda482] bg-[#faf0dd] text-[#2d1e17] shadow-md">
              <div className="group/left relative flex flex-col justify-between rounded-t-lg border-b border-[#cbb292]/70 bg-gradient-to-br from-[#fdf6e8] via-[#faf0dc] to-[#efe0c4] p-5 min-h-[260px]">
                {renderLeftPage(mobileWork, pageIndex)}
              </div>
              <div
                onClick={() => flipTo(pageIndex + 1)}
                className="group/right relative flex flex-col justify-between rounded-b-lg bg-gradient-to-bl from-[#fdf7ea] via-[#faf0dd] to-[#efe0c4] p-5 min-h-[280px] cursor-pointer"
              >
                {renderRightPage(mobileWork, pageIndex)}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <p className="mt-3 text-center text-xs text-[#f5ebe0]/75">
        Click a page, peel the corner, or use arrow keys to flip pages in 3D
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
