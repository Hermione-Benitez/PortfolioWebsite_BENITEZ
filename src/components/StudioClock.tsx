import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface StudioClockProps {
  className?: string;
}

/**
 * Stylized 3D rounded wooden wall clock with soft ambient occlusion and real-time hands.
 */
export const StudioClock: React.FC<StudioClockProps> = ({ className = '' }) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [isHovered, setIsHovered] = useState(false);
  const [isFront, setIsFront] = useState(false);
  const frontTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => {
      window.clearInterval(timer);
      if (frontTimerRef.current !== null) {
        window.clearTimeout(frontTimerRef.current);
      }
    };
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12;

  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = hours * 30 + minutes * 0.5;

  const timeLabel = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group pointer-events-auto select-none cursor-grab active:cursor-grabbing ${className} ${isFront ? '!z-[999]' : isHovered ? 'z-40' : ''}`}
      role="img"
      aria-label={`Stylized 3D wall clock showing local time ${timeLabel}`}
    >
      <svg
        viewBox="0 0 168 168"
        className="w-full h-auto drop-shadow-[6px_14px_18px_rgba(32,14,10,0.42)] transition-transform duration-200 group-hover:scale-105"
      >
        <defs>
          <radialGradient id="clock3dFace" cx="40%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#fffcf5" />
            <stop offset="72%" stopColor="#f5e6d0" />
            <stop offset="100%" stopColor="#dcc2a2" />
          </radialGradient>
          <linearGradient id="clock3dWood" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#a86d42" />
            <stop offset="48%" stopColor="#764726" />
            <stop offset="100%" stopColor="#462511" />
          </linearGradient>
          <linearGradient id="clock3dBrass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3d299" />
            <stop offset="50%" stopColor="#c79654" />
            <stop offset="100%" stopColor="#8c6028" />
          </linearGradient>
        </defs>

        {/* 3D Extruded Back Depth */}
        <circle cx="86" cy="88" r="74" fill="#3a1e0d" opacity="0.65" />
        {/* Outer Rounded Wooden Frame */}
        <circle cx="82" cy="82" r="74" fill="url(#clock3dWood)" />
        {/* Top-left specular highlight arc */}
        <path d="M 28 48 A 68 68 0 0 1 118 22" fill="none" stroke="rgba(255,236,210,0.42)" strokeWidth="4" strokeLinecap="round" />

        {/* Recessed Brass Bezel */}
        <circle cx="82" cy="82" r="64" fill="url(#clock3dBrass)" />
        {/* Cream Dial with Inner AO Shadow */}
        <circle cx="82" cy="82" r="59" fill="url(#clock3dFace)" />
        <circle cx="82" cy="82" r="58" fill="none" stroke="rgba(54, 28, 12, 0.22)" strokeWidth="4" />

        {/* 12 Rounded Tick Marks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          const isQuarter = i % 3 === 0;
          return (
            <line
              key={i}
              x1="82"
              y1={isQuarter ? 29 : 31}
              x2="82"
              y2={isQuarter ? 38 : 36}
              stroke="#4b2e1e"
              strokeWidth={isQuarter ? 3.2 : 1.8}
              strokeLinecap="round"
              transform={`rotate(${angle} 82 82)`}
            />
          );
        })}

        {/* Hour Hand */}
        <line
          x1="82"
          y1="88"
          x2="82"
          y2="49"
          stroke="#2d1a10"
          strokeWidth="4.8"
          strokeLinecap="round"
          transform={`rotate(${hourAngle} 82 82)`}
        />

        {/* Minute Hand */}
        <line
          x1="82"
          y1="90"
          x2="82"
          y2="37"
          stroke="#4a2c1c"
          strokeWidth="3.2"
          strokeLinecap="round"
          transform={`rotate(${minuteAngle} 82 82)`}
        />

        {/* Ticking Second Hand */}
        <g
          transform={`rotate(${secondAngle} 82 82)`}
          style={{ transition: seconds === 0 ? 'none' : 'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
        >
          <line x1="82" y1="96" x2="82" y2="33" stroke="#8b5cf6" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="82" cy="96" r="2.5" fill="#8b5cf6" />
        </g>

        {/* Raised 3D Center Cap */}
        <circle cx="82" cy="82" r="5" fill="#3a2114" />
        <circle cx="81" cy="81" r="2.2" fill="#e9d5ff" />
      </svg>

      {/* Digitalized Live Time Readout on Hover */}
      <div
        className={`pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-200/55 bg-[#23152a]/95 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-amber-100 shadow-[0_6px_18px_rgba(16,8,24,0.5)] backdrop-blur-md transition-all duration-200 ${
          isHovered ? '-bottom-7 opacity-100' : '-bottom-6 opacity-0'
        }`}
        aria-hidden="true"
      >
        {timeLabel}
      </div>
    </motion.div>
  );
};
