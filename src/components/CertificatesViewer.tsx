import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { WallObjectConfig } from '../types/portfolio';

interface CertificatesViewerProps {
  selectedObject: WallObjectConfig;
}

export const CertificatesViewer: React.FC<CertificatesViewerProps> = ({
  selectedObject,
}) => {
  const certificates = selectedObject.experiences ?? [];
  const total = certificates.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (nextIdx: number, dir?: number) => {
    if (total <= 1) return;
    const wrapped = (nextIdx + total) % total;
    if (wrapped === activeIndex) return;
    setDirection(dir ?? (nextIdx > activeIndex ? 1 : -1));
    setActiveIndex(wrapped);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goTo(activeIndex + 1, 1);
      if (e.key === 'ArrowLeft') goTo(activeIndex - 1, -1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const current = certificates[activeIndex];
  if (!current) return null;

  return (
    <motion.div
      layoutId="wall-object-certificates"
      initial={{ opacity: 0.6, scale: 0.55 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.55 }}
      transition={{ type: 'spring', stiffness: 210, damping: 24 }}
      className="relative z-40 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-2 sm:px-6"
    >
      {/* Walnut Wood Certificate Frame */}
      <div className="relative w-full rounded-2xl border-4 border-[#8b5a34] bg-gradient-to-br from-[#6b4122] via-[#4f2d15] to-[#341c0c] p-3 sm:p-5 shadow-[0_30px_75px_rgba(12,6,18,0.78),inset_0_2px_6px_rgba(255,235,205,0.24)]">
        {/* Inner Gold Mat */}
        <div className="rounded-xl border-2 border-[#d4af37]/70 bg-[#e8d7b9] p-1.5 sm:p-2.5 shadow-inner">
          {/* Authentic Parchment Certificate Paper */}
          <div className="relative overflow-hidden rounded-lg border-2 border-[#b89242]/60 bg-gradient-to-br from-[#fefaf0] via-[#faf0d9] to-[#f1e0bd] px-5 py-6 sm:px-12 sm:py-9 text-[#2d1e17] shadow-inner">
            {/* Subtle Paper Grain Overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(139, 90, 52, 0.14) 0.7px, transparent 0.7px)',
                backgroundSize: '14px 14px',
              }}
              aria-hidden="true"
            />

            {/* Ornate Inner Double Border */}
            <div
              className="pointer-events-none absolute inset-3 sm:inset-4 rounded border border-[#b89242]/45"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-4 sm:inset-5 rounded border border-dashed border-[#8b5a34]/25"
              aria-hidden="true"
            />

            {/* Left & Right Navigation Arrows */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1, -1)}
                  aria-label="Previous certificate"
                  className="absolute left-2 sm:left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#8b5a34]/35 bg-[#fdf8ed]/90 text-[#4f2d15] shadow-md transition-all hover:bg-[#8b5a34] hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1, 1)}
                  aria-label="Next certificate"
                  className="absolute right-2 sm:right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#8b5a34]/35 bg-[#fdf8ed]/90 text-[#4f2d15] shadow-md transition-all hover:bg-[#8b5a34] hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            {/* Certificate Content with Smooth Paper Slide */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center px-6 sm:px-8"
              >
                {/* Top Crest & Category */}
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-px w-8 bg-[#b89242]/60" />
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#b89242]/70 bg-gradient-to-br from-[#fde68a] to-[#d4af37] text-[#4f2d15] shadow-sm">
                    <Award className="h-4 w-4" />
                  </span>
                  <span className="h-px w-8 bg-[#b89242]/60" />
                </div>

                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#8b5a34]">
                  Certificate of {current.badge ?? 'Recognition'}
                </p>

                <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#6d5240]">
                  This certificate is proudly presented to
                </p>

                {/* Recipient Name */}
                <h2 className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-bold italic text-[#2d1e17]">
                  Hermione Benitez
                </h2>
                <div className="mt-1.5 h-px w-48 bg-gradient-to-r from-transparent via-[#b89242]/70 to-transparent" />

                {/* Award / Role Title */}
                <p className="mt-3.5 text-[11px] uppercase tracking-[0.16em] text-[#6d5240]">
                  In recognition of her achievement as
                </p>
                <h3 className="mt-1 font-serif-display text-xl sm:text-2xl font-bold text-[#4c1d95]">
                  {current.role}
                </h3>

                {/* Organization / Event */}
                <p className="mt-2 text-xs sm:text-sm font-semibold text-[#5c4334]">
                  {current.organization}
                </p>

                {current.description && (
                  <p className="mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-[#6b5040]">
                    {current.description}
                  </p>
                )}

                {/* Bottom Seal & Date Row */}
                <div className="mt-6 flex w-full items-end justify-between gap-4 border-t border-[#b89242]/30 pt-4 text-left">
                  <div>
                    <p className="font-serif-display text-sm italic font-semibold text-[#2d1e17]">
                      {current.period}
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-[#7e6352]">
                      Date / Term
                    </p>
                  </div>

                  {/* Embossed Gold Foil Seal */}
                  <div className="relative flex flex-col items-center" aria-hidden="true">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-[#926c1d] bg-gradient-to-br from-[#fde68a] via-[#eab308] to-[#b45309] shadow-md">
                      <Award className="h-5 w-5 text-[#451a03]" />
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-serif-display text-sm italic font-semibold text-[#2d1e17]">
                      {activeIndex + 1} of {total}
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-[#7e6352]">
                      Verified Archive
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Certificate Selector Pills Below Frame */}
      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5">
        {certificates.map((cert, idx) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => goTo(idx)}
            className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-all cursor-pointer ${
              idx === activeIndex
                ? 'border-amber-200/80 bg-amber-300/25 text-amber-100 shadow-[0_0_12px_rgba(251,191,36,0.35)]'
                : 'border-violet-200/25 bg-[#23142d]/70 text-violet-200/80 hover:border-violet-200/50 hover:text-white'
            }`}
          >
            {cert.badge ?? cert.period}
          </button>
        ))}
      </div>
    </motion.div>
  );
};
