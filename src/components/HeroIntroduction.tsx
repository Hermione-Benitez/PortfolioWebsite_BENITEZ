import React from 'react';
import { motion } from 'framer-motion';

interface HeroIntroductionProps {
  isHidden: boolean;
}

export const HeroIntroduction: React.FC<HeroIntroductionProps> = ({ isHidden }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: isHidden ? 0 : 1, y: isHidden ? 10 : 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`pointer-events-none absolute inset-x-3 top-[9.5%] sm:inset-x-auto sm:left-[62%] sm:top-[30%] z-30 sm:max-w-[26.5%] select-none ${
        isHidden ? 'invisible' : 'visible'
      }`}
    >
      {/* Subtle decorative curved arc integrated into the room */}
      <svg
        viewBox="0 0 280 54"
        className="hidden sm:block mb-[-18px] ml-[-12px] w-40 lg:w-56 xl:w-64 opacity-70"
        aria-hidden="true"
      >
        <path
          d="M 6 50 Q 92 -4 252 14"
          fill="none"
          stroke="url(#heroArc)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="heroArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(233,213,255,0)" />
            <stop offset="40%" stopColor="rgba(233,213,255,0.85)" />
            <stop offset="100%" stopColor="rgba(233,213,255,0)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Elegant serif typography integrated directly into the 3D room */}
      <div className="relative">
        <p className="font-serif-display text-xs sm:text-sm lg:text-base xl:text-lg font-medium tracking-wide text-[#fdf6ee] drop-shadow-[0_2px_10px_rgba(32,14,10,0.65)]">
          Hi! She’s
        </p>

        <h1 className="font-serif-display mt-0.5 flex items-center gap-2 text-xl sm:text-2xl md:text-[1.75rem] lg:text-[2.2rem] xl:text-[2.55rem] font-bold italic leading-tight tracking-tight text-[#dfbfff] drop-shadow-[0_4px_18px_rgba(48,18,74,0.65)]">
          <span>Hermione Benitez.</span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-violet-200 shrink-0 drop-shadow-[0_0_8px_rgba(221,214,254,0.85)]"
            aria-hidden="true"
          >
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" />
          </svg>
        </h1>

        <p className="mt-1 text-[9px] sm:text-[9.5px] lg:text-[10.5px] xl:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5ebe0]/95 drop-shadow-[0_2px_8px_rgba(28,12,8,0.7)]">
          IT Student &bull; Creative Soul &bull; Dreamer
        </p>

        {/* Cozy Haven Welcome & Interactive Room Guide */}
        <div className="mt-1.5 sm:mt-2.5 max-w-sm rounded-xl sm:rounded-2xl border border-violet-200/25 bg-[#261428]/50 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 backdrop-blur-sm shadow-[0_10px_28px_rgba(20,8,18,0.28)]">
          <p className="font-serif-display text-[11px] sm:text-[13px] lg:text-[14px] xl:text-[15px] italic text-[#f9ecff] leading-snug">
            Welcome to her cozy haven — a sunlit corner of her creative &amp; tech world.
          </p>
          <p className="mt-0.5 sm:mt-1 text-[9.5px] sm:text-[10px] lg:text-[11px] xl:text-xs leading-snug sm:leading-relaxed text-[#f3e6dc]/90">
            Click any <span className="font-semibold text-violet-200">frame, book, polaroid,</span> or the{' '}
            <span className="font-semibold text-violet-200">computer</span> to get to know her better.
            Hover or tap the <span className="font-semibold text-amber-200">phone &amp; envelope</span> on the desk,
            and toggle the <span className="font-semibold text-amber-200">sound</span> above for afternoon countryside vibes.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
