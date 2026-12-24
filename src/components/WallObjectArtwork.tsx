import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WallObjectId } from '../types/portfolio';

const COMPUTER_PROJECTS = [
  {
    id: 'mindhaven',
    title: 'MindHaven',
    role: 'Creator • Mobile App',
    tag: 'AI Chat & Coping',
    accent: 'from-violet-500/35 to-fuchsia-500/20',
    badge: 'LIVE',
    image: '/images/projects/mindhaven.webp',
  },
  {
    id: 'agapai',
    title: 'AGAPAI',
    role: 'Collaborator • First Aid',
    tag: 'Offline On-Device AI',
    accent: 'from-amber-400/30 to-violet-500/25',
    badge: 'LIVE',
    image: '/images/projects/agapai.webp',
  },
  {
    id: 'gym-reservation',
    title: 'PUPQC Gym System',
    role: 'PM & Full Stack',
    tag: 'System Architecture',
    accent: 'from-indigo-400/35 to-purple-500/25',
    badge: 'WEB',
    glyph: '🏟️',
  },
  {
    id: 'pet-health',
    title: 'Pet Health Records',
    role: 'Back-End & Database',
    tag: 'Vaccination Tracker',
    accent: 'from-pink-400/30 to-violet-500/25',
    badge: 'DB',
    glyph: '🐾',
  },
];

const SLIDE_DURATION_MS = 3400;

const ComputerScreenShowcase: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % COMPUTER_PROJECTS.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  const current = COMPUTER_PROJECTS[index];

  return (
    <foreignObject x="58" y="38" width="176" height="110">
      <div className="relative flex h-full w-full flex-col justify-between p-2 text-left text-[#f5ebff] select-none overflow-hidden">
        {/* Subtle animated CRT scanline sweep */}
        <motion.div
          animate={{ y: ['-100%', '220%'] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-violet-300/12 to-transparent"
        />

        {/* Mini terminal header */}
        <div className="relative z-10 flex items-center justify-between text-[7px] font-mono text-violet-200/90">
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse" />
            <span className="tracking-wider">&gt;_ PROJECTS</span>
          </span>
          <span className="rounded bg-violet-400/20 px-1 py-0.2 text-[6.5px] font-semibold text-violet-100">
            0{index + 1}/0{COMPUTER_PROJECTS.length}
          </span>
        </div>

        {/* Smooth simultaneous horizontal sliding carousel */}
        <div className="relative z-10 my-auto h-[62px] w-full overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={current.id}
              initial={{ x: '105%', opacity: 0.4 }}
              animate={{ x: '0%', opacity: 1 }}
              exit={{ x: '-105%', opacity: 0.4 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-0 flex items-center gap-2 rounded-lg border border-violet-300/25 bg-gradient-to-br ${current.accent} p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]`}
            >
              {current.image ? (
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-violet-200/45 shadow-md"
                >
                  <img
                    src={current.image}
                    alt={current.title}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              ) : (
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-violet-200/40 bg-violet-600/35 text-lg shadow-inner"
                >
                  {current.glyph}
                </motion.div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-[10px] font-bold leading-tight text-white drop-shadow-sm">
                    {current.title}
                  </span>
                  <span className="shrink-0 rounded bg-emerald-400/25 px-1 text-[5.5px] font-bold tracking-wider text-emerald-200">
                    {current.badge}
                  </span>
                </div>
                <div className="mt-0.5 truncate text-[7.5px] text-violet-100/90">
                  {current.role}
                </div>
                <span className="mt-1 inline-block rounded-full border border-violet-200/25 bg-black/30 px-1.5 py-0.5 text-[6.5px] font-semibold text-violet-100">
                  {current.tag}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom animated progress bars */}
        <div className="relative z-10 flex items-center justify-center gap-1.5">
          {COMPUTER_PROJECTS.map((proj, i) => (
            <div
              key={proj.id}
              className={`relative h-1 overflow-hidden rounded-full bg-violet-300/25 transition-all duration-300 ${
                i === index ? 'w-6' : 'w-1.5'
              }`}
            >
              {i === index && (
                <motion.div
                  key={`bar-${index}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-violet-300 to-fuchsia-300"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </foreignObject>
  );
};

interface WallObjectArtworkProps {
  id: WallObjectId;
  className?: string;
  isExpanded?: boolean;
}

/**
 * Renders each interactive gallery wall object as a polished, Roblox/Bloxburg-inspired
 * stylized 3D rounded asset with soft ambient occlusion, specular highlights,
 * and extruded dimensional depth.
 */
export const WallObjectArtwork: React.FC<WallObjectArtworkProps> = ({
  id,
  className = '',
  isExpanded = false,
}) => {
  const depthShadow = 'drop-shadow-[6px_12px_16px_rgba(32,14,10,0.42)]';

  switch (id) {
    case 'vinyl':
      return (
        <svg viewBox="0 0 248 248" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="v3dDisc" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#3a2c31" />
              <stop offset="55%" stopColor="#1e1519" />
              <stop offset="100%" stopColor="#100a0d" />
            </radialGradient>
            <linearGradient id="v3dSheen" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="rgba(255,226,188,0.34)" />
              <stop offset="30%" stopColor="rgba(255,226,188,0)" />
              <stop offset="58%" stopColor="rgba(255,214,170,0.22)" />
              <stop offset="100%" stopColor="rgba(255,226,188,0)" />
            </linearGradient>
            <radialGradient id="v3dLabel" cx="36%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#f5b376" />
              <stop offset="65%" stopColor="#d47b3d" />
              <stop offset="100%" stopColor="#9c4e1c" />
            </radialGradient>
          </defs>
          {/* 3D Extruded Back Rim */}
          <circle cx="127" cy="127" r="102" fill="#0d080a" opacity="0.55" />
          <g className={isExpanded ? 'origin-center animate-[spin_24s_linear_infinite]' : ''}>
            <circle cx="122" cy="122" r="102" fill="url(#v3dDisc)" />
            <circle cx="122" cy="122" r="90" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
            <circle cx="122" cy="122" r="76" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.4" />
            <circle cx="122" cy="122" r="62" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1.4" />
            <circle cx="122" cy="122" r="48" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.4" />
            <circle cx="122" cy="122" r="102" fill="url(#v3dSheen)" />
            {/* Beveled 3D Center Label */}
            <circle cx="123" cy="124" r="34" fill="rgba(16,8,10,0.45)" />
            <circle cx="122" cy="122" r="34" fill="url(#v3dLabel)" stroke="#fae3ca" strokeWidth="1.6" />
            <circle cx="122" cy="122" r="23" fill="none" stroke="rgba(255,244,230,0.45)" strokeWidth="1.1" />
            <path d="M122 111 L124.5 119.5 L133 122 L124.5 124.5 L122 133 L119.5 124.5 L111 122 L119.5 119.5 Z" fill="#fff8ef" />
            <circle cx="122" cy="122" r="5" fill="#1e1519" stroke="#fae3ca" strokeWidth="1.2" />
          </g>
        </svg>
      );

    case 'headphones':
      return (
        <svg viewBox="0 0 210 230" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="hp3dBand" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6b3d24" />
              <stop offset="45%" stopColor="#a66842" />
              <stop offset="100%" stopColor="#4f2a17" />
            </linearGradient>
            <radialGradient id="hp3dCup" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#b8764f" />
              <stop offset="60%" stopColor="#754125" />
              <stop offset="100%" stopColor="#3d1f10" />
            </radialGradient>
          </defs>
          {/* 3D Wall Peg */}
          <ellipse cx="105" cy="28" rx="10" ry="10" fill="#462512" />
          <circle cx="103" cy="25" r="9" fill="#8f5836" />
          <circle cx="100" cy="22" r="3" fill="#e2b48d" opacity="0.65" />

          {/* Rounded 3D Headband */}
          <path d="M 44 132 C 42 54, 166 54, 164 132" fill="none" stroke="#3c1e10" strokeWidth="20" strokeLinecap="round" opacity="0.35" />
          <path d="M 42 128 C 40 52, 164 52, 162 128" fill="none" stroke="url(#hp3dBand)" strokeWidth="18" strokeLinecap="round" />
          <path d="M 48 122 C 46 60, 158 60, 156 122" fill="none" stroke="rgba(255,224,194,0.45)" strokeWidth="3.5" strokeLinecap="round" />

          {/* Metallic Brass Sliders */}
          <rect x="35" y="116" width="13" height="28" rx="6" fill="#dfb178" />
          <rect x="156" y="116" width="13" height="28" rx="6" fill="#dfb178" />

          {/* Plush 3D Left Ear Cushion */}
          <rect x="22" y="130" width="36" height="62" rx="18" fill="url(#hp3dCup)" />
          <rect x="50" y="136" width="15" height="50" rx="7.5" fill="#2e1c16" />
          <ellipse cx="34" cy="148" rx="5" ry="10" fill="rgba(255,228,198,0.28)" />

          {/* Plush 3D Right Ear Cushion */}
          <rect x="146" y="130" width="36" height="62" rx="18" fill="url(#hp3dCup)" />
          <rect x="139" y="136" width="15" height="50" rx="7.5" fill="#2e1c16" />
          <ellipse cx="158" cy="148" rx="5" ry="10" fill="rgba(255,228,198,0.28)" />
        </svg>
      );

    case 'polaroid-commits':
      return (
        <svg viewBox="0 0 88 112" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <rect x="4" y="14" width="80" height="94" rx="5" fill="rgba(34,18,10,0.28)" />
          <rect x="38" y="0" width="12" height="20" rx="3" fill="#c48e5d" />
          <rect x="2" y="10" width="80" height="94" rx="5" fill="#fbf4e8" />
          <image href="/images/commits.webp" x="8" y="16" width="68" height="66" preserveAspectRatio="xMidYMid slice" />
          <text x="42" y="95" textAnchor="middle" fill="#4b3428" fontSize="8" fontFamily="serif" fontStyle="italic">
            CommITs VP
          </text>
        </svg>
      );

    case 'polaroid-musa':
      return (
        <svg viewBox="0 0 88 112" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <rect x="4" y="14" width="80" height="94" rx="5" fill="rgba(34,18,10,0.28)" />
          <rect x="38" y="0" width="12" height="20" rx="3" fill="#c48e5d" />
          <rect x="2" y="10" width="80" height="94" rx="5" fill="#fbf4e8" />
          <image href="/images/musa.jpeg" x="8" y="16" width="68" height="66" preserveAspectRatio="xMidYMid slice" />
          <text x="42" y="95" textAnchor="middle" fill="#4b3428" fontSize="8" fontFamily="serif" fontStyle="italic">
            MUSA Creatives
          </text>
        </svg>
      );

    case 'polaroid-bsit':
      return (
        <svg viewBox="0 0 88 112" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <rect x="4" y="14" width="80" height="94" rx="5" fill="rgba(34,18,10,0.28)" />
          <rect x="38" y="0" width="12" height="20" rx="3" fill="#c48e5d" />
          <rect x="2" y="10" width="80" height="94" rx="5" fill="#fbf4e8" />
          <image href="/images/class.jpeg" x="8" y="16" width="68" height="66" preserveAspectRatio="xMidYMid slice" />
          <text x="42" y="95" textAnchor="middle" fill="#4b3428" fontSize="8" fontFamily="serif" fontStyle="italic">
            BSIT 3-2 VP
          </text>
        </svg>
      );

    case 'polaroid-other':
      return (
        <svg viewBox="0 0 88 112" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <rect x="4" y="14" width="80" height="94" rx="5" fill="rgba(34,18,10,0.28)" />
          <rect x="38" y="0" width="12" height="20" rx="3" fill="#c48e5d" />
          <rect x="2" y="10" width="80" height="94" rx="5" fill="#fbf4e8" />
          <image href="/images/sinagtala.webp" x="8" y="16" width="68" height="66" preserveAspectRatio="xMidYMid slice" />
          <text x="42" y="95" textAnchor="middle" fill="#4b3428" fontSize="8" fontFamily="serif" fontStyle="italic">
            More Roles
          </text>
        </svg>
      );

    case 'camera':
      return (
        <svg viewBox="0 0 264 162" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="cam3dBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#efe4d6" />
              <stop offset="100%" stopColor="#c7b5a1" />
            </linearGradient>
            <radialGradient id="cam3dLens" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#6c49a3" />
              <stop offset="65%" stopColor="#2c1c47" />
              <stop offset="100%" stopColor="#140c21" />
            </radialGradient>
            <linearGradient id="mug3dClay" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e27a5d" />
              <stop offset="65%" stopColor="#b84a32" />
              <stop offset="100%" stopColor="#7a2a19" />
            </linearGradient>
          </defs>
          {/* 3D Extruded Wooden Shelf */}
          <polygon points="14,116 254,116 248,124 8,124" fill="#a87046" />
          <rect x="8" y="124" width="240" height="14" rx="4" fill="#734524" />
          <path d="M 32 138 L 32 154 L 52 138 Z" fill="#462611" />
          <path d="M 226 138 L 226 154 L 206 138 Z" fill="#462611" />

          {/* Rounded 3D Vintage Camera */}
          <rect x="44" y="34" width="96" height="20" rx="6" fill="#dfd3c4" />
          <rect x="116" y="27" width="16" height="9" rx="4" fill="#c7925e" />
          <rect x="28" y="46" width="128" height="78" rx="14" fill="url(#cam3dBody)" />
          <rect x="30" y="64" width="124" height="44" rx="4" fill="#322420" />
          {/* 3D Lens Barrel */}
          <circle cx="94" cy="88" r="31" fill="rgba(22,12,8,0.4)" />
          <circle cx="92" cy="86" r="31" fill="#ded4c8" />
          <circle cx="92" cy="86" r="24" fill="#21181c" />
          <circle cx="92" cy="86" r="18" fill="url(#cam3dLens)" />
          <ellipse cx="85" cy="79" rx="5" ry="3.5" transform="rotate(-25 85 79)" fill="#ffffff" opacity="0.55" />

          {/* Smooth Rounded 3D Terracotta Mug */}
          <path d="M 218 86 C 232 86, 232 110, 218 110" fill="none" stroke="url(#mug3dClay)" strokeWidth="7" strokeLinecap="round" />
          <rect x="184" y="76" width="38" height="48" rx="10" fill="url(#mug3dClay)" />
          <ellipse cx="203" cy="78" rx="19" ry="5" fill="#4c2c1c" />
          {/* Soft 3D Steam Puffs */}
          <circle cx="198" cy="60" r="4.5" fill="#fffaf2" opacity="0.48" />
          <circle cx="205" cy="50" r="5.5" fill="#fffaf2" opacity="0.38" />
          <circle cx="200" cy="40" r="4" fill="#fffaf2" opacity="0.28" />
        </svg>
      );

    case 'book-graphic-design':
      return (
        <svg viewBox="0 0 84 128" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="book3dPurple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6d35c4" />
              <stop offset="100%" stopColor="#3c157a" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="74" height="118" rx="6" fill="rgba(26,12,8,0.28)" />
          <rect x="2" y="2" width="74" height="118" rx="6" fill="url(#book3dPurple)" />
          <rect x="2" y="2" width="10" height="118" rx="4" fill="rgba(255,255,255,0.14)" />
          <text x="41" y="34" textAnchor="middle" fill="#f5ebff" fontSize="9.5" fontFamily="sans-serif" fontWeight="700" letterSpacing="0.8">
            GRAPHIC
          </text>
          <text x="41" y="46" textAnchor="middle" fill="#f5ebff" fontSize="9.5" fontFamily="sans-serif" fontWeight="700" letterSpacing="0.8">
            DESIGN
          </text>
          <path d="M41 66 L43.5 73.5 L51 76 L43.5 78.5 L41 86 L38.5 78.5 L31 76 L38.5 73.5 Z" fill="#e9d5ff" />
        </svg>
      );

    case 'book-pubmat':
      return (
        <svg viewBox="0 0 84 124" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <rect x="6" y="6" width="74" height="114" rx="6" fill="rgba(26,12,8,0.24)" />
          <rect x="2" y="2" width="74" height="114" rx="6" fill="#f5eaf9" />
          <rect x="2" y="2" width="9" height="114" rx="4" fill="rgba(168,85,247,0.2)" />
          <text x="40" y="28" textAnchor="middle" fill="#3b1b63" fontSize="10.5" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.8">
            PUBMAT
          </text>
          <circle cx="40" cy="72" r="22" fill="#b47ae8" opacity="0.45" />
          <circle cx="49" cy="82" r="16" fill="#8b5cf6" opacity="0.55" />
        </svg>
      );

    case 'book-illustrations':
      return (
        <svg viewBox="0 0 82 122" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <rect x="6" y="6" width="72" height="112" rx="6" fill="rgba(26,12,8,0.24)" />
          <rect x="2" y="2" width="72" height="112" rx="6" fill="#fbf2e6" />
          <rect x="2" y="2" width="8" height="112" rx="4" fill="rgba(217,119,212,0.16)" />
          <text x="39" y="25" textAnchor="middle" fill="#3e2723" fontSize="7.4" fontFamily="sans-serif" fontWeight="700" letterSpacing="0.4">
            ILLUSTRATIONS
          </text>
          <circle cx="39" cy="70" r="17" fill="#d977d4" opacity="0.38" />
          <circle cx="30" cy="76" r="11" fill="#f472b6" opacity="0.48" />
          <circle cx="48" cy="78" r="10" fill="#a855f7" opacity="0.48" />
        </svg>
      );

    case 'book-other':
      return (
        <svg viewBox="0 0 82 124" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="book3dSage" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d8926a" />
              <stop offset="100%" stopColor="#a85b37" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="72" height="114" rx="6" fill="rgba(26,12,8,0.26)" />
          <rect x="2" y="2" width="72" height="114" rx="6" fill="url(#book3dSage)" />
          <rect x="2" y="2" width="9" height="114" rx="4" fill="rgba(255,240,225,0.18)" />
          <text x="39" y="34" textAnchor="middle" fill="#fff8f0" fontSize="9.5" fontFamily="sans-serif" fontWeight="700" letterSpacing="0.7">
            OTHER
          </text>
          <text x="39" y="46" textAnchor="middle" fill="#fff8f0" fontSize="9.5" fontFamily="sans-serif" fontWeight="700" letterSpacing="0.7">
            WORKS
          </text>
          <rect x="24" y="64" width="30" height="22" rx="4" fill="rgba(255,248,240,0.24)" />
          <circle cx="39" cy="75" r="5" fill="#fff8f0" opacity="0.85" />
        </svg>
      );

    case 'computer':
      return (
        <svg viewBox="0 0 326 254" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="crt3dShell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5eadb" />
              <stop offset="60%" stopColor="#dfd0ba" />
              <stop offset="100%" stopColor="#b5a187" />
            </linearGradient>
            <linearGradient id="crt3dScreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26133d" />
              <stop offset="100%" stopColor="#52229e" />
            </linearGradient>
          </defs>
          {/* 3D Pedestal Stand */}
          <rect x="116" y="176" width="68" height="18" rx="6" fill="#bfa98c" />
          {/* Chunky Rounded 3D CRT Monitor */}
          <rect x="42" y="20" width="224" height="164" rx="20" fill="#a89378" />
          <rect x="34" y="14" width="224" height="164" rx="20" fill="url(#crt3dShell)" />
          {/* Recessed Bezel */}
          <rect x="50" y="30" width="192" height="126" rx="14" fill="#b8a48b" />
          <rect x="56" y="36" width="180" height="114" rx="10" fill="url(#crt3dScreen)" />
          {/* Dynamic Animated Software Projects Showcase */}
          <ComputerScreenShowcase />
          {/* Glossy Screen Highlight */}
          <path d="M 64 46 L 130 46 L 64 112 Z" fill="rgba(255,255,255,0.06)" pointerEvents="none" />
          {/* Sticky Note with curled 3D shadow */}
          <g transform="translate(268, 52) rotate(-4)">
            <rect x="2" y="4" width="52" height="52" rx="4" fill="rgba(34,18,10,0.22)" />
            <rect x="0" y="0" width="52" height="52" rx="4" fill="#f7dd86" />
            <text x="26" y="19" textAnchor="middle" fill="#47331b" fontSize="8" fontFamily="serif" fontStyle="italic">
              code
            </text>
            <text x="26" y="30" textAnchor="middle" fill="#47331b" fontSize="8" fontFamily="serif" fontStyle="italic">
              create
            </text>
            <text x="26" y="41" textAnchor="middle" fill="#47331b" fontSize="8" fontFamily="serif" fontStyle="italic">
              innovate
            </text>
          </g>
          {/* 3D Tilted Keyboard & Rounded Mouse */}
          <polygon points="34,202 224,202 238,224 20,224" fill="#eadbc6" />
          <rect x="20" y="222" width="218" height="5" rx="2.5" fill="#b8a48b" />
          <line x1="36" y1="209" x2="220" y2="209" stroke="#9e8970" strokeWidth="2.5" strokeDasharray="8 4" strokeLinecap="round" />
          <line x1="30" y1="216" x2="226" y2="216" stroke="#9e8970" strokeWidth="2.5" strokeDasharray="10 4" strokeLinecap="round" />
          <ellipse cx="268" cy="215" rx="17" ry="11" fill="#eadbc6" />
          <ellipse cx="265" cy="211" rx="6" ry="3" fill="#ffffff" opacity="0.45" />
        </svg>
      );

    case 'certificates':
      return (
        <svg viewBox="0 0 326 160" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          {/* 3D Certificate Frame */}
          <rect x="10" y="14" width="164" height="122" rx="6" fill="#462511" />
          <rect x="6" y="10" width="164" height="122" rx="6" fill="#7d4f2d" />
          <rect x="15" y="19" width="146" height="104" rx="3" fill="#fbf3e4" />
          <rect x="21" y="25" width="134" height="92" rx="2" fill="none" stroke="#d4a359" strokeWidth="1.6" />
          <text x="88" y="48" textAnchor="middle" fill="#3d2718" fontSize="11" fontFamily="serif" fontWeight="700">
            CERTIFICATE
          </text>
          <text x="88" y="59" textAnchor="middle" fill="#5c4334" fontSize="7" fontFamily="serif">
            OF RECOGNITION
          </text>
          <line x1="42" y1="72" x2="134" y2="72" stroke="#cbb89d" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="52" y1="82" x2="124" y2="82" stroke="#cbb89d" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="104" cy="100" r="11" fill="#e0a841" />
          <path d="M 122 92 L 122 117 L 128 112 L 134 117 L 134 92 Z" fill="#7c3aed" />

          {/* 3D Framed Gold Medal */}
          <rect x="208" y="14" width="106" height="126" rx="6" fill="#462511" />
          <rect x="204" y="10" width="106" height="126" rx="6" fill="#7d4f2d" />
          <rect x="213" y="19" width="88" height="108" rx="3" fill="#f7ede0" />
          <path d="M 234 19 L 252 68 L 262 68 L 280 19" fill="none" stroke="#7c3aed" strokeWidth="11" strokeLinecap="round" />
          <circle cx="258" cy="86" r="20" fill="rgba(34,18,10,0.28)" />
          <circle cx="257" cy="84" r="20" fill="#e6b042" />
          <path d="M257 73 L260.5 81 L269 81 L262 86 L264.5 94 L257 89 L249.5 94 L252 86 L245 81 L253.5 81 Z" fill="#fef3c7" />
        </svg>
      );

    case 'artwork':
      return (
        <svg viewBox="0 0 186 216" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          {/* 3D Extruded Wooden Portrait Frame */}
          <rect x="12" y="12" width="164" height="194" rx="8" fill="#462511" />
          <rect x="8" y="8" width="164" height="194" rx="8" fill="#7d4f2d" />
          {/* Cream Mat */}
          <rect x="18" y="18" width="144" height="174" rx="4" fill="#fbf2e6" />
          {/* Hermione Portrait */}
          <image
            href="/images/hermisolo.webp"
            x="26"
            y="26"
            width="128"
            height="142"
            preserveAspectRatio="xMidYMid slice"
          />
          {/* Subtle Glass Specular Sheen */}
          <path d="M 26 26 L 106 26 L 26 116 Z" fill="rgba(255,255,255,0.12)" />
          <text x="90" y="183" textAnchor="middle" fill="#4a3325" fontSize="9.5" fontFamily="serif" fontStyle="italic" fontWeight="600">
            About Hermione
          </text>
        </svg>
      );

    case 'envelope':
      return (
        <svg viewBox="0 0 226 160" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          {/* Soft 3D Rounded Cream Envelope */}
          <rect x="20" y="24" width="188" height="114" rx="10" fill="rgba(34,18,10,0.22)" />
          <rect x="16" y="20" width="188" height="114" rx="10" fill="#f7ebd8" />
          <path d="M 18 130 L 110 76 L 202 130" fill="none" stroke="#cfb494" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 18 24 L 110 92 L 202 24" fill="#efe0ca" />
          {/* Raised 3D Crimson Wax Seal */}
          <circle cx="111" cy="91" r="18" fill="rgba(54,14,12,0.35)" />
          <circle cx="110" cy="88" r="18" fill="#ba3d38" />
          <circle cx="110" cy="88" r="12" fill="none" stroke="#f7d6d0" strokeWidth="1.2" opacity="0.7" />
          <circle cx="104" cy="81" r="4" fill="rgba(255,235,230,0.35)" />
          <text x="110" y="92" textAnchor="middle" fill="#fff5f5" fontSize="10" fontFamily="serif" fontWeight="700">
            H
          </text>
        </svg>
      );

    case 'plants':
      return (
        <svg viewBox="0 0 186 234" className={`w-full h-auto ${depthShadow} ${className}`} aria-hidden="true">
          {/* Plump 3D Sage Leaves */}
          <path d="M 90 132 Q 66 86 44 62" fill="none" stroke="#486340" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="42" cy="58" rx="19" ry="11" transform="rotate(-30 42 58)" fill="#6f8c64" />
          <ellipse cx="64" cy="86" rx="17" ry="10" transform="rotate(-18 64 86)" fill="#84a178" />
          <path d="M 90 132 Q 92 78 96 36" fill="none" stroke="#486340" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="96" cy="34" rx="14" ry="21" fill="#6f8c64" />
          <ellipse cx="82" cy="64" rx="15" ry="9" transform="rotate(-25 82 64)" fill="#96b289" />
          <path d="M 90 132 Q 116 88 138 64" fill="none" stroke="#486340" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="140" cy="60" rx="19" ry="11" transform="rotate(28 140 60)" fill="#6f8c64" />
          <ellipse cx="116" cy="88" rx="17" ry="10" transform="rotate(18 116 88)" fill="#84a178" />

          {/* Smooth Rounded 3D Terracotta Pot */}
          <path d="M 48 132 L 132 132 L 120 202 L 60 202 Z" fill="#c26e44" />
          <rect x="42" y="120" width="96" height="18" rx="8" fill="#d88257" />
          <rect x="52" y="123" width="38" height="4" rx="2" fill="rgba(255,230,210,0.35)" />

          {/* 3D Wooden Wall Ledge */}
          <polygon points="34,196 168,196 162,202 28,202" fill="#a87046" />
          <rect x="28" y="202" width="134" height="11" rx="3" fill="#734524" />
          <path d="M 52 213 L 52 226 L 72 213 Z" fill="#462611" />
        </svg>
      );
  }
};
