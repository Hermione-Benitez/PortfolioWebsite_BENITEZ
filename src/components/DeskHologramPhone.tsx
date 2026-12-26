import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Linkedin } from 'lucide-react';

const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/hermione-benitez-934335334/';
const LINKEDIN_ACTIVITY_URL = 'https://www.linkedin.com/in/hermione-benitez-934335334/recent-activity/all/';
const LATEST_POST_URN = 'urn:li:activity:7541481843930386432';
const LATEST_POST_URL = `https://www.linkedin.com/feed/update/${LATEST_POST_URN}/`;
const LATEST_POST_EMBED_URL = `https://www.linkedin.com/embed/feed/update/${LATEST_POST_URN}`;

interface DeskHologramPhoneProps {
  isHidden?: boolean;
}

/**
 * Interactive 3D-perspective smartphone resting on the left side of the desk.
 * Projects a cyan holographic beam and floating LinkedIn post feed on hover.
 */
export const DeskHologramPhone: React.FC<DeskHologramPhoneProps> = ({ isHidden = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFront, setIsFront] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const frontTimerRef = useRef<number | null>(null);

  const handleMouseEnter = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setIsHovered(false);
    }, 140);
  };

  if (isHidden) return null;

  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.45}
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 220, bounceDamping: 16 }}
      onDragStart={() => {
        if (frontTimerRef.current !== null) {
          window.clearTimeout(frontTimerRef.current);
          frontTimerRef.current = null;
        }
        setIsFront(true);
      }}
      onDragEnd={() => {
        frontTimerRef.current = window.setTimeout(() => {
          setIsFront(false);
        }, 550);
      }}
      whileDrag={{ scale: 1.08, zIndex: 999, cursor: 'grabbing' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className={`pointer-events-auto absolute left-[2%] bottom-[2%] w-[14%] sm:left-[15.5%] sm:bottom-[1.8%] sm:w-[8.8%] min-w-[44px] max-w-[136px] cursor-grab active:cursor-grabbing ${
        isFront ? 'z-[999]' : isHovered ? 'z-40' : 'z-[35]'
      }`}
    >
      {/* Floating Hologram Projection (only visible on hover) */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 18, scaleY: 0.75 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: 14, scaleY: 0.8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            style={{ transformOrigin: 'bottom center' }}
            className="absolute bottom-[68%] left-0 sm:left-1/2 sm:-translate-x-1/2 w-[280px] sm:w-[330px] flex flex-col items-center"
          >
            {/* Floating Holographic Screen */}
            <div
              className="relative w-full overflow-hidden rounded-xl border border-cyan-300/65 bg-[#041d2e]/85 p-2.5 text-cyan-50 backdrop-blur-md"
              style={{
                boxShadow:
                  '0 0 28px rgba(34, 211, 238, 0.45), inset 0 0 18px rgba(56, 189, 248, 0.22)',
              }}
            >
              {/* Subtle Hologram Scanlines */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, rgba(165,243,252,0.35) 0px, rgba(165,243,252,0.35) 1px, transparent 1px, transparent 4px)',
                }}
                aria-hidden="true"
              />

              {/* Hologram Header */}
              <div className="relative z-10 mb-2 flex items-center justify-between gap-2 border-b border-cyan-300/30 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-300/45">
                    <Linkedin className="h-3 w-3" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[11px] font-semibold tracking-wide text-cyan-100">
                      Hermione Benitez
                    </p>
                    <p className="text-[9.5px] text-cyan-300/85">Latest LinkedIn Posts</p>
                  </div>
                </div>
                <a
                  href={LINKEDIN_ACTIVITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-cyan-300/45 bg-cyan-400/15 px-2 py-0.5 text-[10px] font-medium text-cyan-100 transition-colors hover:bg-cyan-400/30"
                >
                  All Posts
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>

              {/* Embedded LinkedIn Post */}
              <div className="relative z-10 h-[215px] w-full overflow-hidden rounded-lg border border-cyan-300/35 bg-white/95">
                <iframe
                  src={LATEST_POST_EMBED_URL}
                  title="Latest LinkedIn post by Hermione Benitez"
                  className="h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              {/* Hologram Footer Links */}
              <div className="relative z-10 mt-2 flex items-center justify-between text-[10px] text-cyan-200/90">
                <a
                  href={LATEST_POST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Open post directly
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
                <a
                  href={LINKEDIN_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  @hermione-benitez
                </a>
              </div>
            </div>

            {/* Conical Cyan Hologram Light Beam fanning up from phone screen */}
            <svg
              viewBox="0 0 280 95"
              preserveAspectRatio="none"
              className="pointer-events-none -mt-1 h-16 w-[250px]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="holoBeamGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="rgba(165, 243, 252, 0.92)" />
                  <stop offset="35%" stopColor="rgba(34, 211, 238, 0.48)" />
                  <stop offset="100%" stopColor="rgba(14, 165, 233, 0.08)" />
                </linearGradient>
                <filter id="holoBeamBlur" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="3.5" />
                </filter>
              </defs>
              <polygon
                points="140,94 12,0 268,0"
                fill="url(#holoBeamGrad)"
                filter="url(#holoBeamBlur)"
              />
              {/* Crisp volumetric light rays inside the cone */}
              <g stroke="rgba(186, 230, 253, 0.55)" strokeWidth="1.2">
                <line x1="140" y1="92" x2="36" y2="2" />
                <line x1="140" y1="92" x2="88" y2="2" />
                <line x1="140" y1="92" x2="140" y2="2" />
                <line x1="140" y1="92" x2="192" y2="2" />
                <line x1="140" y1="92" x2="244" y2="2" />
              </g>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rectangular 3D-Perspective Smartphone Sitting Flat on the Desk */}
      <button
        type="button"
        onClick={() => setIsHovered((prev) => !prev)}
        aria-label="Hover or tap to project LinkedIn posts hologram from phone"
        className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
      >
        <svg
          viewBox="0 0 220 96"
          className="w-full drop-shadow-[0_8px_12px_rgba(16,8,4,0.55)] transition-transform duration-300 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="phoneRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3d6ad" />
              <stop offset="48%" stopColor="#b08454" />
              <stop offset="100%" stopColor="#5e3e22" />
            </linearGradient>
            <linearGradient id="phoneScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isHovered ? '#0c4a6e' : '#182238'} />
              <stop offset="100%" stopColor={isHovered ? '#082f49' : '#0b101d'} />
            </linearGradient>
            <linearGradient id="phoneSunGlint" x1="0%" y1="0%" x2="100%" y2="60%">
              <stop offset="0%" stopColor="rgba(255, 224, 154, 0.34)" />
              <stop offset="55%" stopColor="rgba(255, 180, 96, 0.1)" />
              <stop offset="100%" stopColor="rgba(255, 180, 96, 0)" />
            </linearGradient>
          </defs>

          {/* Desk Contact Shadow */}
          <ellipse cx="112" cy="60" rx="92" ry="24" fill="rgba(18, 8, 4, 0.45)" />

          {/* Extruded Metallic Rectangular Side / Bottom Rim */}
          <polygon
            points="14,50 132,14 206,40 204,49 84,87 12,59"
            fill="url(#phoneRimGrad)"
          />

          {/* Rectangular Top Glass Face */}
          <polygon
            points="16,46 132,11 204,36 84,74"
            fill="#141824"
            stroke="#e4c295"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Rectangular Inner Screen */}
          <polygon
            points="32,45 129,15 188,35 89,67"
            fill="url(#phoneScreenGrad)"
          />

          {/* Warm Afternoon Sun Glint across Phone Surface */}
          <polygon
            points="16,46 132,11 204,36 84,74"
            fill="url(#phoneSunGlint)"
          />

          {/* Subtle Rectangular App Tiles on Screen */}
          <g opacity={isHovered ? 0.95 : 0.72}>
            <polygon points="62,42 82,36 93,40 73,46" fill="#0ea5e9" />
            <polygon points="88,34 108,28 119,32 99,38" fill="#38bdf8" />
            <polygon points="114,26 132,21 143,25 125,30" fill="#60a5fa" />
            <polygon points="79,48 99,42 110,46 90,52" fill="#818cf8" />
            <polygon points="105,40 125,34 136,38 116,44" fill="#22d3ee" />
            <polygon points="131,32 149,27 160,31 142,36" fill="#a78bfa" />
          </g>

          {/* Hologram Emitter Glow on Screen Center when Hovered */}
          {isHovered && (
            <ellipse
              cx="110"
              cy="41"
              rx="22"
              ry="7"
              fill="rgba(103, 232, 249, 0.8)"
            />
          )}

          {/* Home Button */}
          <ellipse cx="47" cy="56" rx="4.5" ry="2.2" fill="#252c3d" stroke="#7c879e" strokeWidth="0.7" />
        </svg>
      </button>
    </motion.div>
  );
};
