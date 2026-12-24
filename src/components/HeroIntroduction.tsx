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
      className={`pointer-events-none absolute left-[5%] sm:left-[60%] bottom-[5%] sm:bottom-[16.5%] z-30 max-w-sm sm:max-w-md select-none ${
        isHidden ? 'invisible' : 'visible'
      }`}
    >
      {/* Subtle decorative curved arc integrated into the room */}
      <svg
        viewBox="0 0 280 54"
        className="mb-[-18px] ml-[-12px] w-48 sm:w-64 opacity-70"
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
        <p className="font-serif-display text-sm sm:text-base lg:text-lg font-medium tracking-wide text-[#fdf6ee] drop-shadow-[0_2px_10px_rgba(32,14,10,0.65)]">
          Hi! She’s
        </p>

        <h1 className="font-serif-display mt-0.5 flex items-center gap-2.5 text-2xl sm:text-4xl lg:text-[2.65rem] font-bold italic leading-tight tracking-tight text-[#dfbfff] drop-shadow-[0_4px_18px_rgba(48,18,74,0.65)]">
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

        <p className="mt-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5ebe0]/95 drop-shadow-[0_2px_8px_rgba(28,12,8,0.7)]">
          IT Student &bull; Creative Soul &bull; Dreamer
        </p>
      </div>
    </motion.div>
  );
};
