import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { WallObjectConfig } from '../types/portfolio';
import { WallObject } from './WallObject';
import { HeroIntroduction } from './HeroIntroduction';
import { StudioClock } from './StudioClock';
import { DeskHologramPhone } from './DeskHologramPhone';
import { DeskEnvelope } from './DeskEnvelope';

interface GalleryWallProps {
  objects: WallObjectConfig[];
  selectedObject: WallObjectConfig | null;
  viewportSize: 'desktop' | 'tablet' | 'mobile';
  isDarkMode: boolean;
  onSelectObject: (item: WallObjectConfig) => void;
}

export const GalleryWall: React.FC<GalleryWallProps> = ({
  objects,
  selectedObject,
  viewportSize,
  isDarkMode,
  onSelectObject,
}) => {
  const isExpanded = Boolean(selectedObject);
  const [isMugFront, setIsMugFront] = useState(false);
  const mugFrontTimerRef = useRef<number | null>(null);

  const rawPanX = useMotionValue(0);
  const rawPanY = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rawRotX = useMotionValue(0);
  const rawFgX = useMotionValue(0);
  const rawFgY = useMotionValue(0);

  const springCfg = { stiffness: 120, damping: 20, mass: 0.7 };
  const panX = useSpring(rawPanX, springCfg);
  const panY = useSpring(rawPanY, springCfg);
  const rotY = useSpring(rawRotY, springCfg);
  const rotX = useSpring(rawRotX, springCfg);
  const fgX = useSpring(rawFgX, springCfg);
  const fgY = useSpring(rawFgY, springCfg);

  const resetParallax = () => {
    rawPanX.set(0);
    rawPanY.set(0);
    rawRotY.set(0);
    rawRotX.set(0);
    rawFgX.set(0);
    rawFgY.set(0);
  };

  const handleRoomMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isExpanded) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    rawPanX.set(-nx * 64);
    rawPanY.set(-ny * 24);
    rawRotY.set(nx * 6.5);
    rawRotX.set(-ny * 3.2);
    rawFgX.set(-nx * 36);
    rawFgY.set(-ny * 12);
  };

  useEffect(() => {
    if (isExpanded) {
      resetParallax();
    }
  }, [isExpanded]);

  useEffect(() => {
    return () => {
      if (mugFrontTimerRef.current !== null) {
        window.clearTimeout(mugFrontTimerRef.current);
      }
    };
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      onMouseMove={handleRoomMouseMove}
      onMouseLeave={resetParallax}
      style={{ perspective: 1400 }}
      className="relative h-screen w-screen overflow-hidden select-none"
    >
      {/* Background 3D Room Layer — blurs, dims, and gently pans with cursor */}
      <motion.div
        style={{
          x: panX,
          y: panY,
          rotateY: rotY,
          rotateX: rotX,
          scale: isExpanded ? 1.09 : 1.07,
          transformStyle: 'preserve-3d',
        }}
        className={`studio-3d-stage relative h-full w-full transition-[filter] duration-500 ease-out ${
          isExpanded ? 'blur-md brightness-[0.58]' : 'blur-0 brightness-100'
        }`}
      >
        {/* 1. Rich Sunset Golden-Hour Stylized 3D Plaster Wall */}
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background: isDarkMode
              ? 'radial-gradient(ellipse at 16% 26%, #4e2a22 0%, #2c1618 52%, #180c10 100%)'
              : 'radial-gradient(ellipse at 14% 26%, #ffe2aa 0%, #f5a665 26%, #d97646 58%, #a64d38 86%, #7d352c 100%)',
          }}
        />
        <div className="plaster-texture absolute inset-0" aria-hidden="true" />

        {/* Warm Afternoon Amber & Deeper Interior Exposure Wash */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isDarkMode
              ? 'radial-gradient(circle at 48% 40%, rgba(245,158,11,0.08) 0%, rgba(16,8,12,0.62) 100%)'
              : 'radial-gradient(ellipse at 14% 24%, rgba(255, 212, 130, 0.34) 0%, rgba(220, 102, 54, 0.18) 44%, rgba(42, 14, 18, 0.54) 100%)',
          }}
          aria-hidden="true"
        />

        {/* 2. Dimensional 3D Sunlit Window & Intense Sunset Light Rays */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="win3dGlow" x1="0%" y1="0%" x2="100%" y2="35%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(255, 185, 105, 0.34)' : 'rgba(255, 244, 204, 0.98)'} />
              <stop offset="45%" stopColor={isDarkMode ? 'rgba(240, 130, 75, 0.16)' : 'rgba(255, 178, 96, 0.72)'} />
              <stop offset="100%" stopColor="rgba(242, 118, 72, 0)" />
            </linearGradient>
            <linearGradient id="sun3dGrad" x1="0%" y1="0%" x2="100%" y2="55%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(255, 180, 95, 0.18)' : 'rgba(255, 214, 128, 0.56)'} />
              <stop offset="58%" stopColor={isDarkMode ? 'rgba(240, 125, 70, 0.08)' : 'rgba(255, 148, 78, 0.24)'} />
              <stop offset="100%" stopColor="rgba(235, 105, 65, 0)" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="90" height="515" fill="url(#win3dGlow)" />
          {/* 3D Recessed Window Frame */}
          <rect
            x="-10"
            y="-10"
            width="88"
            height="525"
            fill="none"
            stroke={isDarkMode ? '#3b2416' : '#7b4927'}
            strokeWidth="18"
          />
          <line x1="34" y1="0" x2="34" y2="515" stroke={isDarkMode ? '#3b2416' : '#7b4927'} strokeWidth="8" />
          <line x1="0" y1="160" x2="78" y2="160" stroke={isDarkMode ? '#3b2416' : '#7b4927'} strokeWidth="8" />
          <line x1="0" y1="335" x2="78" y2="335" stroke={isDarkMode ? '#3b2416' : '#7b4927'} strokeWidth="8" />
        </svg>

        {/* Sheer Flowing Sunset Window Curtain (sways gently with the breeze) */}
        <svg
          viewBox="0 0 140 520"
          preserveAspectRatio="none"
          className="curtain-breeze pointer-events-none absolute left-0 top-0 z-10 h-[57%] w-16 sm:w-24 lg:w-28"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="curtainSheer" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(255, 224, 184, 0.24)' : 'rgba(255, 245, 226, 0.72)'} />
              <stop offset="60%" stopColor={isDarkMode ? 'rgba(255, 200, 150, 0.14)' : 'rgba(255, 225, 185, 0.48)'} />
              <stop offset="100%" stopColor="rgba(255, 210, 170, 0.08)" />
            </linearGradient>
          </defs>
          {/* Curtain Rod */}
          <rect x="0" y="6" width="128" height="6" rx="3" fill="#6b4122" />
          {/* Curtain Folds */}
          <path
            d="M 0 12 L 116 12 Q 126 160 108 300 Q 94 410 124 515 L 0 515 Z"
            fill="url(#curtainSheer)"
          />
          <path d="M 28 12 Q 38 180 26 340 Q 20 430 34 515" fill="none" stroke="rgba(255,250,240,0.38)" strokeWidth="3" />
          <path d="M 64 12 Q 78 190 60 350 Q 52 440 72 515" fill="none" stroke="rgba(255,235,205,0.32)" strokeWidth="3" />
        </svg>

        {/* Subtle Wind Ribbons & Golden Dust Motes Entering from Window */}
        <svg
          viewBox="0 0 600 400"
          className="pointer-events-none absolute left-[3%] top-[14%] z-20 h-[55%] w-[42%]"
          aria-hidden="true"
        >
          <path
            d="M 10 90 Q 120 68 230 102 T 420 96"
            fill="none"
            stroke="rgba(255, 244, 220, 0.34)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="wind-ribbon"
          />
          <path
            d="M 20 185 Q 145 160 275 198 T 470 188"
            fill="none"
            stroke="rgba(255, 232, 195, 0.28)"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="wind-ribbon"
            style={{ animationDelay: '2.6s' }}
          />
          <path
            d="M 0 280 Q 110 262 215 292 T 370 284"
            fill="none"
            stroke="rgba(255, 240, 212, 0.24)"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="wind-ribbon"
            style={{ animationDelay: '4.8s' }}
          />
          {[
            [95, 110, 2.5, '0s'],
            [160, 155, 2, '1.2s'],
            [235, 128, 3, '2.1s'],
            [130, 230, 2.2, '3.3s'],
            [280, 210, 2.6, '0.8s'],
            [340, 165, 2, '4.1s'],
          ].map(([cx, cy, r, delay], idx) => (
            <circle
              key={idx}
              cx={cx as number}
              cy={cy as number}
              r={r as number}
              fill="#fff3d1"
              className="dust-mote"
              style={{ animationDelay: delay as string }}
            />
          ))}
        </svg>

        {/* Left 3D Shelf + Glass Vase with White Baby's Breath */}
        <svg
          viewBox="0 0 180 260"
          className="hidden sm:block pointer-events-none absolute left-0 top-[33%] z-10 w-24 sm:w-32 lg:w-36 drop-shadow-[6px_12px_16px_rgba(30,16,10,0.4)]"
          aria-hidden="true"
        >
          <polygon points="4,203 132,203 126,210 0,210" fill="#a87046" />
          <rect x="0" y="210" width="126" height="12" rx="3" fill="#734524" />
          <path d="M 14 222 L 14 245 L 42 222 Z" fill="#462611" />

          <g className="vine-sway" style={{ animationDelay: '0.8s' }}>
            <path d="M 52 150 Q 40 110 34 74" fill="none" stroke="#536b48" strokeWidth="3" strokeLinecap="round" />
            <path d="M 56 150 Q 56 104 58 64" fill="none" stroke="#5d7751" strokeWidth="3" strokeLinecap="round" />
            <path d="M 60 150 Q 74 108 82 76" fill="none" stroke="#485e3e" strokeWidth="3" strokeLinecap="round" />

            {[
              [24, 92, 6.5],
              [36, 74, 7.5],
              [48, 86, 6.5],
              [58, 62, 8],
              [70, 72, 7],
              [82, 78, 6.5],
              [96, 94, 6],
              [32, 108, 6],
              [64, 98, 7],
              [80, 108, 6],
            ].map(([cx, cy, r], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={r} fill="#fffaf2" opacity="0.94" />
            ))}
          </g>

          <path
            d="M 40 144 L 74 144 L 78 210 L 36 210 Z"
            fill="rgba(255, 250, 240, 0.36)"
            stroke="rgba(255, 255, 255, 0.6)"
            strokeWidth="1.8"
          />
          <path d="M 38 176 L 76 176 L 78 210 L 36 210 Z" fill="rgba(130, 155, 115, 0.28)" />
        </svg>

        {/* 3. Low Wooden Wainscoting with 3D Trim Molding */}
        <div
          className="wood-grain pointer-events-none absolute inset-x-0 bottom-0 h-[11.5%] border-t-4 shadow-[inset_0_4px_10px_rgba(0,0,0,0.22)]"
          style={{
            borderColor: 'var(--wood-trim)',
            background: isDarkMode
              ? 'repeating-linear-gradient(90deg, #2b190f 0px, #2b190f 76px, #1e1009 76px, #1e1009 80px)'
              : 'repeating-linear-gradient(90deg, #7f4d2a 0px, #7f4d2a 76px, #60381c 76px, #60381c 80px)',
          }}
          aria-hidden="true"
        />

        {/* 4. Dimensional 3D Studio Desk (under Computer) */}
        <div
          className="pointer-events-none absolute left-[29%] bottom-0 h-[23.5%] w-[29%] hidden sm:block"
          aria-hidden="true"
        >
          <div
            className="h-4 w-full rounded-t-md border-t-2 shadow-[0_10px_22px_rgba(20,10,5,0.45)]"
            style={{
              borderColor: '#c88d5e',
              background: isDarkMode
                ? 'linear-gradient(180deg, #5c361d 0%, #361e0f 100%)'
                : 'linear-gradient(180deg, #9c643b 0%, #633a1d 100%)',
            }}
          />
          <div
            className="wood-grain mx-3 h-full flex justify-between px-4 pt-3 rounded-b-sm shadow-[inset_0_6px_12px_rgba(0,0,0,0.28)]"
            style={{
              background: isDarkMode
                ? 'linear-gradient(180deg, #3b2212 0%, #241309 100%)'
                : 'linear-gradient(180deg, #653c1e 0%, #442611 100%)',
            }}
          >
            <div className="w-[34%] h-[62%] rounded-md border border-black/25 bg-black/15 shadow-[inset_0_2px_6px_rgba(0,0,0,0.3)]" />
            <div className="w-[34%] h-[62%] rounded-md border border-black/25 bg-black/15 shadow-[inset_0_2px_6px_rgba(0,0,0,0.3)]" />
          </div>
        </div>

        {/* 5. Top Center 3D Extruded "DREAM • PLAN CREATE" Frame */}
        <svg
          viewBox="0 0 326 124"
          className="pointer-events-none absolute left-[36.5%] top-[11.5%] z-10 hidden md:block w-[22%] drop-shadow-[6px_12px_16px_rgba(34,18,10,0.38)]"
          aria-hidden="true"
        >
          <rect x="6" y="6" width="318" height="116" rx="8" fill="#462511" />
          <rect x="0" y="0" width="318" height="116" rx="8" fill="#7d4f2d" />
          <rect x="11" y="11" width="296" height="94" rx="4" fill="#231e24" />
          <text x="159" y="53" textAnchor="middle" fill="#ede4da" fontSize="22" fontFamily="serif" fontStyle="italic" letterSpacing="2">
            DREAM &bull; PLAN
          </text>
          <text x="159" y="83" textAnchor="middle" fill="#ede4da" fontSize="22" fontFamily="serif" fontStyle="italic" letterSpacing="2.5">
            CREATE
          </text>
          <path d="M 86 95 Q 159 87 232 96" fill="none" stroke="#c4b5fd" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
        </svg>

        {/* Live Ticking 3D Analog Clock (Top Right) */}
        <StudioClock className="absolute right-[4.5%] top-[12%] z-30 hidden md:block w-[8.5%] min-w-[88px] max-w-[128px]" />

        {/* 6. Realistic Warm Globe String Lights Draped Across Top (in front of room objects) */}
        <svg
          viewBox="0 0 1440 165"
          preserveAspectRatio="xMidYMin slice"
          className="pointer-events-none absolute inset-x-0 top-6 sm:top-8 h-24 sm:h-32 w-full z-[36] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="edisonHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(255, 232, 175, 0.92)' : 'rgba(255, 236, 185, 0.85)'} />
              <stop offset="28%" stopColor={isDarkMode ? 'rgba(255, 192, 92, 0.55)' : 'rgba(255, 198, 104, 0.45)'} />
              <stop offset="65%" stopColor="rgba(255, 162, 64, 0.14)" />
              <stop offset="100%" stopColor="rgba(255, 150, 50, 0)" />
            </radialGradient>
            <radialGradient id="edisonGlass" cx="42%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#fffef8" />
              <stop offset="32%" stopColor="#ffefb8" />
              <stop offset="72%" stopColor="rgba(255, 198, 105, 0.72)" />
              <stop offset="100%" stopColor="rgba(255, 172, 74, 0.42)" />
            </radialGradient>
            <linearGradient id="socketMetal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1d1410" />
              <stop offset="45%" stopColor="#3c2c24" />
              <stop offset="100%" stopColor="#18100d" />
            </linearGradient>
          </defs>

          {/* Draped dark cord + subtle top specular sheen */}
          <path
            d="M -10 24 Q 230 98 470 28 Q 715 102 960 30 Q 1205 100 1450 24"
            fill="none"
            stroke="#1e1510"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M -10 23 Q 230 97 470 27 Q 715 101 960 29 Q 1205 99 1450 23"
            fill="none"
            stroke="rgba(255, 224, 175, 0.26)"
            strokeWidth="0.8"
            strokeLinecap="round"
          />

          {[
            { x0: -10, y0: 24, cx: 230, cy: 98, x1: 470, y1: 28 },
            { x0: 470, y0: 28, cx: 715, cy: 102, x1: 960, y1: 30 },
            { x0: 960, y0: 30, cx: 1205, cy: 100, x1: 1450, y1: 24 },
          ].flatMap((seg, segIdx) =>
            [0.12, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88].map((t, tIdx) => {
              const mt = 1 - t;
              const bx = mt * mt * seg.x0 + 2 * mt * t * seg.cx + t * t * seg.x1;
              const by = mt * mt * seg.y0 + 2 * mt * t * seg.cy + t * t * seg.y1;
              const dx = 2 * mt * (seg.cx - seg.x0) + 2 * t * (seg.x1 - seg.cx);
              const dy = 2 * mt * (seg.cy - seg.y0) + 2 * t * (seg.y1 - seg.cy);
              const angle = ((Math.atan2(dy, dx) * 180) / Math.PI) * 0.3;
              const idx = segIdx * 7 + tIdx;
              const dropLen = 6 + (idx % 3) * 4;
              const duration = 1.9 + (idx % 4) * 0.48;

              return (
                <g
                  key={`${segIdx}-${tIdx}`}
                  transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${angle.toFixed(1)})`}
                >
                  {/* Delicate hanging wire drop & miniature dark socket */}
                  <line x1="0" y1="0" x2="0" y2={dropLen} stroke="#231812" strokeWidth="1.4" />
                  <rect x="-2.8" y={dropLen - 1} width="5.6" height="6" rx="1.4" fill="url(#socketMetal)" />

                  {/* Smaller twinkling realistic globe & filament */}
                  <g
                    className="fairy-bulb"
                    style={{
                      animationDelay: `${(idx * 0.33) % 2.4}s`,
                      animationDuration: `${duration}s`,
                    }}
                  >
                    <circle cx="0" cy={dropLen + 11.5} r={isDarkMode ? 21 : 17} fill="url(#edisonHalo)" />
                    <circle
                      cx="0"
                      cy={dropLen + 11.5}
                      r="6.2"
                      fill="url(#edisonGlass)"
                      stroke="rgba(255, 244, 218, 0.72)"
                      strokeWidth="0.9"
                    />
                    <path
                      d={`M -1.8 ${dropLen + 6.5} L -0.9 ${dropLen + 11} Q 0 ${dropLen + 12.2} 0.9 ${dropLen + 11} L 1.8 ${dropLen + 6.5}`}
                      fill="none"
                      stroke="#fff7dc"
                      strokeWidth="0.85"
                      strokeLinecap="round"
                    />
                    <circle cx="0" cy={dropLen + 11.2} r="2.4" fill="#fffdf4" opacity="0.96" />
                    <path
                      d={`M -3.6 ${dropLen + 9.2} A 4.2 4.2 0 0 1 -0.8 ${dropLen + 6.4}`}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.72)"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              );
            })
          )}
        </svg>

        {/* 7. Rounded 3D Hanging Vines */}
        <svg
          viewBox="0 0 220 280"
          className="vine-sway pointer-events-none absolute -top-2 left-2 sm:left-6 z-10 w-24 sm:w-36 opacity-92 drop-shadow-[4px_8px_10px_rgba(30,16,10,0.3)]"
          aria-hidden="true"
        >
          <path d="M 40 0 Q 54 110 34 240" fill="none" stroke="#44593e" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 90 0 Q 108 85 88 180" fill="none" stroke="#44593e" strokeWidth="3" strokeLinecap="round" />
          {[36, 74, 114, 154, 194, 228].map((y, idx) => (
            <ellipse
              key={y}
              cx={idx % 2 === 0 ? 32 : 52}
              cy={y}
              rx="15"
              ry="9"
              transform={`rotate(${idx % 2 === 0 ? -25 : 25} ${idx % 2 === 0 ? 32 : 52} ${y})`}
              fill={idx % 2 === 0 ? '#6b8462' : '#7d9873'}
            />
          ))}
          {[40, 82, 126, 166].map((y, idx) => (
            <ellipse
              key={`r-${y}`}
              cx={idx % 2 === 0 ? 84 : 104}
              cy={y}
              rx="13"
              ry="8"
              transform={`rotate(${idx % 2 === 0 ? -22 : 22} ${idx % 2 === 0 ? 84 : 104} ${y})`}
              fill="#5d7654"
            />
          ))}
        </svg>

        <svg
          viewBox="0 0 180 240"
          className="vine-sway pointer-events-none absolute -top-2 right-0 sm:right-2 z-10 w-20 sm:w-28 opacity-88 drop-shadow-[4px_8px_10px_rgba(30,16,10,0.3)]"
          style={{ animationDelay: '1.5s' }}
          aria-hidden="true"
        >
          <path d="M 130 0 Q 112 95 134 210" fill="none" stroke="#44593e" strokeWidth="3.5" strokeLinecap="round" />
          {[34, 72, 112, 154, 192].map((y, idx) => (
            <ellipse
              key={y}
              cx={idx % 2 === 0 ? 118 : 140}
              cy={y}
              rx="14"
              ry="8"
              transform={`rotate(${idx % 2 === 0 ? -26 : 24} ${idx % 2 === 0 ? 118 : 140} ${y})`}
              fill={idx % 2 === 0 ? '#6b8462' : '#7d9873'}
            />
          ))}
        </svg>

        {/* Polaroid Hanging String (behind the 4 clickable polaroid cards) */}
        <svg
          viewBox="0 0 360 36"
          className="pointer-events-none absolute left-[9%] top-[38.3%] z-10 hidden lg:block w-[23.5%]"
          aria-hidden="true"
        >
          <path d="M 4 8 Q 180 30 356 8" fill="none" stroke="#855f40" strokeWidth="3" strokeLinecap="round" />
        </svg>

        {/* 8. Interactive Stylized 3D Wall Objects */}
        <div className="relative h-full w-full">
          {/* Aspect-locked Wooden Bookshelf + 4 Books sitting flush on the plank */}
          <div className="absolute left-[4%] top-[62.5%] w-[48%] sm:left-[33%] sm:top-[29.5%] sm:w-[27.5%] aspect-[384/196]">
            <svg
              viewBox="0 0 384 196"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full drop-shadow-[6px_12px_16px_rgba(32,14,10,0.4)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bgShelf3dTop" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#b87e52" />
                  <stop offset="100%" stopColor="#85512c" />
                </linearGradient>
              </defs>
              <path d="M 38 158 L 38 186 L 64 158 Z" fill="#4a2b13" />
              <path d="M 344 158 L 344 186 L 318 158 Z" fill="#4a2b13" />
              {/* Spine Books on Far Left */}
              <rect x="16" y="42" width="12" height="102" rx="3" fill="#593e2e" />
              <rect x="28" y="34" width="11" height="110" rx="3" fill="#8f6246" />
              {/* Plump 3D Trailing Plant on Right End */}
              <g transform="translate(328, 76)">
                <path d="M 8 30 L 42 30 L 37 68 L 13 68 Z" fill="#c97449" />
                <rect x="5" y="24" width="40" height="9" rx="4" fill="#db885c" />
                <ellipse cx="20" cy="18" rx="11" ry="7" transform="rotate(-24 20 18)" fill="#65825b" />
                <ellipse cx="34" cy="16" rx="11" ry="7" transform="rotate(24 34 16)" fill="#7a996e" />
                <ellipse cx="26" cy="10" rx="9" ry="12" fill="#8fae82" />
                <path d="M 38 36 Q 52 64 42 96" fill="none" stroke="#4d6644" strokeWidth="3" strokeLinecap="round" className="vine-sway" />
                <ellipse cx="47" cy="64" rx="8" ry="5" transform="rotate(20 47 64)" fill="#7a996e" className="vine-sway" />
                <ellipse cx="43" cy="86" rx="7" ry="5" transform="rotate(-15 43 86)" fill="#8fae82" className="vine-sway" />
              </g>
              {/* 3D Extruded Wooden Shelf Plank */}
              <polygon points="14,136 378,136 372,144 8,144" fill="url(#bgShelf3dTop)" />
              <rect x="8" y="144" width="364" height="16" rx="4" fill="#734524" />
            </svg>

            {objects
              .filter((item) => item.id.startsWith('book-'))
              .map((item) => (
                <WallObject
                  key={item.id}
                  item={item}
                  isSelected={selectedObject?.id === item.id}
                  isDimmed={isExpanded && selectedObject?.id !== item.id}
                  viewportSize={viewportSize}
                  onSelect={onSelectObject}
                />
              ))}
          </div>

          {objects
            .filter((item) => !item.id.startsWith('book-') && item.id !== 'envelope')
            .map((item) => (
              <WallObject
                key={item.id}
                item={item}
                isSelected={selectedObject?.id === item.id}
                isDimmed={isExpanded && selectedObject?.id !== item.id}
                viewportSize={viewportSize}
                onSelect={onSelectObject}
              />
            ))}
        </div>

        {/* 9. Cozy Stylized 3D Foreground Elements */}
        {/* Desk edge & stacked books stay locked to the table plane with the computer */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 sm:z-[35] h-[10%] sm:h-[15%]"
          aria-hidden="true"
        >
          {/* 3D Foreground desk edge */}
          <div
            className="wood-grain absolute inset-x-0 bottom-0 h-[55%] sm:h-[34%] border-t-2 border-[#c88d5e]/70 shadow-[0_-4px_16px_rgba(20,10,5,0.3)]"
            style={{
              background: isDarkMode
                ? 'linear-gradient(180deg, #422618 0%, #24140c 100%)'
                : 'linear-gradient(180deg, #875330 0%, #563219 100%)',
            }}
          />

          {/* Bottom-left rounded 3D stacked books */}
          <svg
            viewBox="0 0 140 80"
            className="hidden sm:block absolute left-[7%] bottom-[14%] w-[8.5%] drop-shadow-[0_10px_14px_rgba(20,10,5,0.45)]"
          >
            <rect x="8" y="42" width="110" height="17" rx="5" fill="#5e3a28" />
            <rect x="14" y="28" width="98" height="15" rx="5" fill="#8b5a3c" />
          </svg>
        </div>

        {/* Chair & flower vase keep subtle foreground parallax depth */}
        <motion.div
          style={{ x: fgX, y: fgY }}
          className="pointer-events-none absolute -inset-x-10 -bottom-2 z-10 sm:z-[35] h-[11%] sm:h-[16%]"
          aria-hidden="true"
        >

          {/* Bottom-center-right rounded 3D purple chair back */}
          <div
            className="hidden sm:block absolute left-[50.5%] -bottom-[5%] h-[86%] w-[25%] rounded-t-[48%] shadow-[0_-8px_24px_rgba(28,12,38,0.38),inset_0_8px_16px_rgba(233,213,255,0.22)]"
            style={{
              background: isDarkMode
                ? 'radial-gradient(ellipse at 45% 20%, #6d3b8e 0%, #3d1d54 70%, #261038 100%)'
                : 'radial-gradient(ellipse at 45% 20%, #a564c2 0%, #6b3585 68%, #47205c 100%)',
            }}
          />

          {/* Bottom-right rounded 3D vase with purple flowers */}
          <svg
            viewBox="0 0 180 140"
            className="hidden sm:block absolute right-[1%] bottom-0 w-[13%] drop-shadow-[0_10px_14px_rgba(20,10,5,0.4)]"
          >
            <path d="M 88 92 Q 70 60 52 46" fill="none" stroke="#486340" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 94 92 Q 98 52 104 34" fill="none" stroke="#486340" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 100 92 Q 124 62 140 50" fill="none" stroke="#486340" strokeWidth="4.5" strokeLinecap="round" />
            {[
              [48, 42, 13, '#8b5cf6'],
              [68, 32, 14, '#a855f7'],
              [92, 24, 15, '#9333ea'],
              [116, 34, 14, '#a855f7'],
              [136, 46, 13, '#7e22ce'],
              [82, 48, 12, '#c084fc'],
              [106, 54, 12, '#9333ea'],
            ].map(([cx, cy, r, fill], idx) => (
              <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} opacity="0.94" />
            ))}
            <rect x="74" y="88" width="42" height="52" rx="10" fill="rgba(235, 225, 215, 0.72)" />
          </svg>
        </motion.div>

        {/* 10. Interactive Desk Mug, Smartphone & Wax-Sealed Envelope */}
        <motion.svg
          viewBox="0 -32 90 122"
          drag={!isExpanded}
          dragSnapToOrigin
          dragElastic={0.45}
          dragMomentum={false}
          dragTransition={{ bounceStiffness: 220, bounceDamping: 16 }}
          onDragStart={() => {
            if (mugFrontTimerRef.current !== null) {
              window.clearTimeout(mugFrontTimerRef.current);
              mugFrontTimerRef.current = null;
            }
            setIsMugFront(true);
          }}
          onDragEnd={() => {
            mugFrontTimerRef.current = window.setTimeout(() => {
              setIsMugFront(false);
            }, 550);
          }}
          whileHover={isExpanded ? undefined : { scale: 1.07 }}
          whileDrag={isExpanded ? undefined : { scale: 1.1, zIndex: 999, cursor: 'grabbing' }}
          aria-label="Draggable coffee mug"
          className={`pointer-events-auto absolute left-[90%] bottom-[0.5%] w-[9%] sm:left-[43.5%] sm:bottom-[0.6%] sm:w-[5.5%] overflow-visible drop-shadow-[0_10px_14px_rgba(20,10,5,0.4)] cursor-grab active:cursor-grabbing ${
            isMugFront ? 'z-[999]' : 'z-10 sm:z-[35]'
          }`}
        >
          {/* Moving Coffee Steam Wisps */}
          <g fill="none" stroke={isDarkMode ? 'rgba(255, 240, 224, 0.55)' : 'rgba(255, 248, 238, 0.72)'} strokeWidth="2.4" strokeLinecap="round">
            <path d="M 31 14 Q 26 2 33 -8 T 29 -26" className="coffee-steam" />
            <path d="M 41 15 Q 47 0 39 -12 T 44 -30" className="coffee-steam" style={{ animationDelay: '1.2s' }} />
            <path d="M 51 14 Q 46 3 53 -7 T 49 -24" className="coffee-steam" style={{ animationDelay: '2.3s' }} />
          </g>

          <path d="M 62 34 C 78 34, 78 62, 62 62" fill="none" stroke="#e6d5c1" strokeWidth="7" strokeLinecap="round" />
          <rect x="18" y="22" width="46" height="54" rx="10" fill="#f3e5d2" />
          <ellipse cx="41" cy="22" rx="23" ry="5" fill="#d9c3a9" />
          <ellipse cx="41" cy="22" rx="18" ry="3.2" fill="#5c3621" opacity="0.85" />
          <path d="M 41 48 C 33 40, 29 49, 36 52 C 30 55, 34 62, 41 54 Z" fill="#7c3aed" />
          <path d="M 41 48 C 49 40, 53 49, 46 52 C 52 55, 48 62, 41 54 Z" fill="#8b5cf6" />
        </motion.svg>
        <DeskHologramPhone isHidden={isExpanded} />
        {objects.find((item) => item.id === 'envelope') && (
          <DeskEnvelope
            item={objects.find((item) => item.id === 'envelope')!}
            isSelected={selectedObject?.id === 'envelope'}
            isHidden={isExpanded}
            onSelect={onSelectObject}
          />
        )}

        {/* 11. Lower-Left / Right Hero Introduction */}
        <HeroIntroduction isHidden={isExpanded} />

        {/* 11. Foreground Volumetric Sun Rays & Afternoon Exposure Shadows over Objects */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none fixed inset-0 z-30 h-full w-full"
          style={{ mixBlendMode: 'screen' }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fgSunRayGrad" x1="0%" y1="0%" x2="88%" y2="52%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(255, 178, 78, 0.42)' : 'rgba(255, 198, 92, 0.78)'} />
              <stop offset="35%" stopColor={isDarkMode ? 'rgba(245, 120, 48, 0.22)' : 'rgba(255, 152, 58, 0.5)'} />
              <stop offset="70%" stopColor={isDarkMode ? 'rgba(225, 88, 40, 0.08)' : 'rgba(242, 110, 48, 0.22)'} />
              <stop offset="94%" stopColor="rgba(230, 88, 42, 0)" />
              <stop offset="100%" stopColor="rgba(230, 88, 42, 0)" />
            </linearGradient>
            <radialGradient id="fgWindowBloom" cx="4%" cy="18%" r="48%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(255, 186, 94, 0.36)' : 'rgba(255, 206, 108, 0.62)'} />
              <stop offset="55%" stopColor={isDarkMode ? 'rgba(240, 124, 52, 0.14)' : 'rgba(255, 148, 64, 0.24)'} />
              <stop offset="100%" stopColor="rgba(240, 120, 50, 0)" />
            </radialGradient>
            <filter id="sunRayBlur" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>
          <rect x="0" y="0" width="1440" height="900" fill="url(#fgWindowBloom)" />
          <g className="sunray-shimmer" filter="url(#sunRayBlur)">
            <polygon points="35,-20 1320,650 1320,835 35,135" fill="url(#fgSunRayGrad)" />
            <polygon points="35,95 1480,850 1480,980 35,270" fill="url(#fgSunRayGrad)" />
            <polygon points="35,235 1320,960 1100,980 35,415" fill="url(#fgSunRayGrad)" />
            <polygon points="35,365 920,950 740,960 35,525" fill="url(#fgSunRayGrad)" />
          </g>
        </svg>

        {/* Directional Cast Shadows from Window Mullions & Afternoon Room Depth */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none fixed inset-0 z-30 h-full w-full"
          style={{ mixBlendMode: 'multiply' }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fgShadowGrad" x1="0%" y1="0%" x2="88%" y2="52%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(12, 6, 10, 0.42)' : 'rgba(64, 24, 16, 0.3)'} />
              <stop offset="55%" stopColor={isDarkMode ? 'rgba(12, 6, 10, 0.2)' : 'rgba(64, 24, 16, 0.14)'} />
              <stop offset="92%" stopColor="rgba(64, 24, 16, 0)" />
              <stop offset="100%" stopColor="rgba(64, 24, 16, 0)" />
            </linearGradient>
            <linearGradient id="roomRightShadow" x1="0%" y1="0%" x2="100%" y2="12%">
              <stop offset="0%" stopColor="rgba(52, 18, 16, 0)" />
              <stop offset="100%" stopColor={isDarkMode ? 'rgba(10, 5, 12, 0.42)' : 'rgba(52, 18, 16, 0.28)'} />
            </linearGradient>
            <filter id="sunShadowBlur" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="20" />
            </filter>
          </defs>
          <g filter="url(#sunShadowBlur)">
            {/* Soft diffused shadow bands between window panes */}
            <polygon points="45,135 1380,835 1380,930 45,235" fill="url(#fgShadowGrad)" />
            <polygon points="45,305 1160,945 1000,965 45,405" fill="url(#fgShadowGrad)" />
            <rect x="760" y="0" width="680" height="900" fill="url(#roomRightShadow)" />
          </g>
        </svg>

        {/* Warm Sunset Atmospheric Light Wash over Objects */}
        <div
          className="pointer-events-none fixed inset-0 z-30"
          style={{
            background: isDarkMode
              ? 'radial-gradient(ellipse at 14% 25%, rgba(255, 165, 80, 0.1) 0%, transparent 65%)'
              : 'radial-gradient(ellipse at 14% 25%, rgba(255, 194, 105, 0.28) 0%, rgba(235, 118, 65, 0.12) 48%, transparent 78%)',
            mixBlendMode: 'soft-light',
          }}
          aria-hidden="true"
        />

        {/* 12. Subtle Film Grain Overlay */}
        <div className="film-grain fixed inset-0 z-30" aria-hidden="true" />
      </motion.div>
    </motion.main>
  );
};
