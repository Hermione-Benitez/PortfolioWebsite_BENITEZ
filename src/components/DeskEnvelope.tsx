import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { WallObjectConfig } from '../types/portfolio';

interface DeskEnvelopeProps {
  item: WallObjectConfig;
  isSelected: boolean;
  isHidden?: boolean;
  onSelect: (item: WallObjectConfig) => void;
}

/**
 * Interactive 3D wax-sealed envelope resting flat on the desk beside the phone.
 * On hover: flips upright facing the user and opens its top flap to reveal the letter.
 * On click: opens the full Contact & Resume view.
 */
export const DeskEnvelope: React.FC<DeskEnvelopeProps> = ({
  item,
  isSelected,
  isHidden = false,
  onSelect,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFront, setIsFront] = useState(false);
  const isDraggingRef = useRef(false);
  const frontTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (frontTimerRef.current !== null) {
        window.clearTimeout(frontTimerRef.current);
      }
    };
  }, []);

  if (isHidden || isSelected) return null;

  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.45}
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 220, bounceDamping: 16 }}
      whileDrag={{ scale: 1.08, zIndex: 999, cursor: 'grabbing' }}
      onDragStart={() => {
        if (frontTimerRef.current !== null) {
          window.clearTimeout(frontTimerRef.current);
          frontTimerRef.current = null;
        }
        isDraggingRef.current = true;
        setIsFront(true);
      }}
      onDragEnd={() => {
        window.setTimeout(() => {
          isDraggingRef.current = false;
        }, 80);
        frontTimerRef.current = window.setTimeout(() => {
          setIsFront(false);
        }, 550);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`pointer-events-auto absolute left-[18%] bottom-[2%] w-[14%] sm:left-[25.5%] sm:bottom-[1.8%] sm:w-[8.2%] min-w-[44px] max-w-[128px] cursor-grab active:cursor-grabbing ${
        isFront ? 'z-[999]' : isHovered ? 'z-40' : 'z-[35]'
      }`}
      style={{ perspective: 900 }}
    >
      <button
        type="button"
        onClick={() => {
          if (isDraggingRef.current) return;
          onSelect(item);
        }}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label={item.ariaLabel}
        className="group relative block w-full cursor-grab active:cursor-grabbing border-0 bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg"
      >
        {/* Desk Contact Shadow */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.25 : 0.45,
            scale: isHovered ? 0.85 : 1,
          }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none mx-auto -mb-2 h-3 w-[84%] rounded-full bg-[#1a0c06]/60 blur-[3px]"
          aria-hidden="true"
        />

        {/* Envelope Body — tilts flat on desk initially, flips upright facing user on hover */}
        <motion.div
          animate={{
            rotateX: isHovered ? 0 : 54,
            rotateZ: isHovered ? 0 : -14,
            y: isHovered ? -22 : 0,
            scale: isHovered ? 1.15 : 1,
          }}
          transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          style={{ transformStyle: 'preserve-3d', transformOrigin: 'center bottom' }}
          className="relative aspect-[1.42/1] w-full"
        >
          {/* Inner Letter / Resume Card peeking out when hovered */}
          <motion.div
            animate={{
              y: isHovered ? -24 : 2,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.32, ease: 'easeOut', delay: isHovered ? 0.08 : 0 }}
            className="pointer-events-none absolute inset-x-[9%] top-[10%] z-10 h-[78%] rounded-t-md border border-[#d6be9c] bg-[#fffaf0] px-2 py-1.5 text-left shadow-md"
          >
            <div className="h-1 w-8 rounded-full bg-violet-500/70" />
            <div className="mt-1 h-1 w-14 rounded-full bg-[#8b5a34]/35" />
            <div className="mt-1 h-1 w-10 rounded-full bg-[#8b5a34]/25" />
          </motion.div>

          {/* Envelope Back Pocket */}
          <div
            className="relative z-20 h-full w-full overflow-hidden rounded-lg border border-[#d9c19e] bg-[#f4e4cc] shadow-[0_10px_22px_rgba(22,10,4,0.42)]"
          >
            {/* Bottom & Side Fold Triangles */}
            <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
              <polygon points="0,0 100,76 0,140" fill="#edd9bc" />
              <polygon points="200,0 100,76 200,140" fill="#e7d0af" />
              <polygon points="0,140 100,66 200,140" fill="#f7ebd8" stroke="#cfb494" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Top Triangular Flap — flips open on hover */}
          <motion.div
            animate={{
              rotateX: isHovered ? -165 : 0,
            }}
            transition={{ duration: 0.4, ease: [0.34, 1.2, 0.64, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[62%]"
          >
            <svg viewBox="0 0 200 86" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_2px_4px_rgba(40,20,10,0.2)]" aria-hidden="true">
              <polygon points="2,2 100,82 198,2" fill="#efe0ca" stroke="#d1b898" strokeWidth="1.5" />
              {/* Crimson Wax Seal */}
              <circle cx="100" cy="70" r="14" fill="#ba3d38" />
              <circle cx="100" cy="70" r="9.5" fill="none" stroke="#f7d6d0" strokeWidth="1" opacity="0.7" />
              <text x="100" y="74" textAnchor="middle" fill="#fff5f5" fontSize="9" fontFamily="serif" fontWeight="700">
                H
              </text>
            </svg>
          </motion.div>
        </motion.div>

        {/* Floating Object Title Pill on Hover (above open envelope) */}
        <span
          className={`pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-violet-300/40 bg-[#231729]/95 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-violet-100 shadow-lg backdrop-blur-md transition-all duration-250 ${
            isHovered ? '-top-12 opacity-100' : '-top-13 opacity-0'
          }`}
        >
          {isHovered ? 'Click to Open' : ''}
        </span>
      </button>
    </motion.div>
  );
};
