import React from 'react';
import { motion } from 'framer-motion';
import { WallObjectConfig } from '../types/portfolio';
import { WallObject } from './WallObject';
import { HeroIntroduction } from './HeroIntroduction';
import { StudioClock } from './StudioClock';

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

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative h-screen w-screen overflow-hidden select-none"
    >
      {/* Background 3D Room Layer — blurs and dims smoothly when an object is expanded */}
      <div
        className={`studio-3d-stage relative h-full w-full transition-all duration-500 ease-out ${
          isExpanded ? 'scale-[1.02] blur-md brightness-[0.58]' : 'scale-100 blur-0 brightness-100'
        }`}
      >
        {/* 1. Warm Golden-Hour Stylized 3D Plaster Wall */}
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background: isDarkMode
              ? 'radial-gradient(ellipse at 18% 26%, #412a24 0%, #271818 52%, #170f11 100%)'
              : 'radial-gradient(ellipse at 15% 28%, #f8d8b0 0%, #e4b589 38%, #ca8e67 72%, #aa6f4e 100%)',
          }}
        />
        <div className="plaster-texture absolute inset-0" aria-hidden="true" />

        {/* Soft Ambient Occlusion & Warm Vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isDarkMode
              ? 'radial-gradient(circle at 50% 40%, rgba(167,139,250,0.06) 0%, rgba(18,10,12,0.52) 100%)'
              : 'radial-gradient(ellipse at 52% 45%, rgba(255, 224, 184, 0.16) 0%, rgba(92, 42, 24, 0.34) 100%)',
          }}
          aria-hidden="true"
        />

        {/* 2. Dimensional 3D Sunlit Window & Golden-Hour Light Rays */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="win3dGlow" x1="0%" y1="0%" x2="100%" y2="30%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(255, 205, 130, 0.28)' : 'rgba(255, 248, 226, 0.96)'} />
              <stop offset="55%" stopColor={isDarkMode ? 'rgba(255, 180, 100, 0.1)' : 'rgba(255, 220, 160, 0.45)'} />
              <stop offset="100%" stopColor="rgba(255, 195, 125, 0)" />
            </linearGradient>
            <linearGradient id="sun3dGrad" x1="0%" y1="0%" x2="100%" y2="55%">
              <stop offset="0%" stopColor={isDarkMode ? 'rgba(255, 200, 125, 0.14)' : 'rgba(255, 238, 194, 0.4)'} />
              <stop offset="65%" stopColor={isDarkMode ? 'rgba(255, 185, 110, 0.05)' : 'rgba(255, 214, 152, 0.14)'} />
              <stop offset="100%" stopColor="rgba(255, 200, 135, 0)" />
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

          <polygon points="78,20 740,390 740,515 78,155" fill="url(#sun3dGrad)" />
          <polygon points="78,185 960,695 960,835 78,325" fill="url(#sun3dGrad)" />
          <polygon points="78,350 980,870 980,900 78,490" fill="url(#sun3dGrad)" />
        </svg>

        {/* Left 3D Shelf + Glass Vase with White Baby's Breath */}
        <svg
          viewBox="0 0 180 260"
          className="pointer-events-none absolute left-0 top-[33%] z-10 w-24 sm:w-32 lg:w-36 drop-shadow-[6px_12px_16px_rgba(30,16,10,0.4)]"
          aria-hidden="true"
        >
          <polygon points="4,203 132,203 126,210 0,210" fill="#a87046" />
          <rect x="0" y="210" width="126" height="12" rx="3" fill="#734524" />
          <path d="M 14 222 L 14 245 L 42 222 Z" fill="#462611" />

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
        <StudioClock className="absolute right-[4.5%] top-[12%] z-10 hidden md:block w-[8.5%] min-w-[88px] max-w-[128px]" />

        {/* 6. Fairy Lights Draped Across Top */}
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-7 sm:top-9 h-20 sm:h-28 w-full z-10"
          aria-hidden="true"
        >
          <path
            d="M 0 34 Q 220 88 460 38 T 940 48 T 1440 30"
            fill="none"
            stroke="rgba(75, 44, 21, 0.55)"
            strokeWidth="2.5"
          />
          {[130, 240, 350, 470, 590, 710, 830, 950, 1070, 1200, 1310].map((cx, idx) => {
            const cy = 48 + Math.sin(idx * 0.95) * 16;
            return (
              <g key={cx} className="fairy-bulb" style={{ animationDelay: `${idx * 0.32}s` }}>
                <circle cx={cx} cy={cy} r="15" fill="rgba(255, 215, 130, 0.34)" />
                <circle cx={cx} cy={cy} r="5.5" fill="#ffe9b3" />
              </g>
            );
          })}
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
        <div className="studio-3d-stage relative z-20 h-full w-full">
          {/* Aspect-locked Wooden Bookshelf + 4 Books sitting flush on the plank */}
          <div className="absolute left-[6%] top-[47%] z-20 w-[44%] md:left-[33%] md:top-[29.5%] md:w-[27.5%] aspect-[384/196]">
            <svg
              viewBox="0 0 384 196"
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[6px_12px_16px_rgba(32,14,10,0.4)]"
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
                <path d="M 38 36 Q 52 64 42 96" fill="none" stroke="#4d6644" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="47" cy="64" rx="8" ry="5" transform="rotate(20 47 64)" fill="#7a996e" />
                <ellipse cx="43" cy="86" rx="7" ry="5" transform="rotate(-15 43 86)" fill="#8fae82" />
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
            .filter((item) => !item.id.startsWith('book-'))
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
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[15%] hidden sm:block" aria-hidden="true">
          {/* 3D Foreground desk edge */}
          <div
            className="wood-grain absolute inset-x-0 bottom-0 h-[34%] border-t-2 border-[#c88d5e]/70 shadow-[0_-4px_16px_rgba(20,10,5,0.3)]"
            style={{
              background: isDarkMode
                ? 'linear-gradient(180deg, #422618 0%, #24140c 100%)'
                : 'linear-gradient(180deg, #875330 0%, #563219 100%)',
            }}
          />

          {/* Bottom-left rounded 3D stacked books */}
          <svg
            viewBox="0 0 260 80"
            className="absolute left-[7%] bottom-[14%] w-[16%] drop-shadow-[0_10px_14px_rgba(20,10,5,0.45)]"
          >
            <rect x="8" y="42" width="110" height="17" rx="5" fill="#5e3a28" />
            <rect x="14" y="28" width="98" height="15" rx="5" fill="#8b5a3c" />
            <rect x="136" y="46" width="110" height="16" rx="5" fill="#4f3338" />
            <rect x="144" y="34" width="92" height="13" rx="5" fill="#7c5048" />
          </svg>

          {/* Bottom-center rounded 3D cream mug with purple butterfly */}
          <svg
            viewBox="0 0 90 90"
            className="absolute left-[43.5%] bottom-[4%] w-[5.5%] drop-shadow-[0_10px_14px_rgba(20,10,5,0.4)]"
          >
            <path d="M 62 34 C 78 34, 78 62, 62 62" fill="none" stroke="#e6d5c1" strokeWidth="7" strokeLinecap="round" />
            <rect x="18" y="22" width="46" height="54" rx="10" fill="#f3e5d2" />
            <ellipse cx="41" cy="22" rx="23" ry="5" fill="#d9c3a9" />
            <path d="M 41 48 C 33 40, 29 49, 36 52 C 30 55, 34 62, 41 54 Z" fill="#7c3aed" />
            <path d="M 41 48 C 49 40, 53 49, 46 52 C 52 55, 48 62, 41 54 Z" fill="#8b5cf6" />
          </svg>

          {/* Bottom-center-right rounded 3D purple chair back */}
          <div
            className="absolute left-[52.5%] -bottom-[5%] h-[78%] w-[25%] rounded-t-[48%] shadow-[0_-8px_24px_rgba(28,12,38,0.38),inset_0_8px_16px_rgba(233,213,255,0.22)]"
            style={{
              background: isDarkMode
                ? 'radial-gradient(ellipse at 45% 20%, #6d3b8e 0%, #3d1d54 70%, #261038 100%)'
                : 'radial-gradient(ellipse at 45% 20%, #a564c2 0%, #6b3585 68%, #47205c 100%)',
            }}
          />

          {/* Bottom-right rounded 3D vase with purple flowers */}
          <svg
            viewBox="0 0 180 140"
            className="absolute right-[1%] bottom-0 w-[13%] drop-shadow-[0_10px_14px_rgba(20,10,5,0.4)]"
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
        </div>

        {/* 10. Lower-Left Hero Introduction */}
        <HeroIntroduction isHidden={isExpanded} />

        {/* 11. Subtle Film Grain Overlay */}
        <div className="film-grain fixed inset-0 z-30" aria-hidden="true" />
      </div>
    </motion.main>
  );
};
