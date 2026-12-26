import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { WallObjectConfig } from '../types/portfolio';
import { WallObjectArtwork } from './WallObjectArtwork';

interface WallObjectProps {
  item: WallObjectConfig;
  isSelected: boolean;
  isDimmed: boolean;
  viewportSize: 'desktop' | 'tablet' | 'mobile';
  onSelect: (item: WallObjectConfig) => void;
}

export const WallObject: React.FC<WallObjectProps> = ({
  item,
  isSelected,
  isDimmed,
  viewportSize,
  onSelect,
}) => {
  const pos = item.position[viewportSize];
  const isGrabbable = item.id !== 'computer' && !isDimmed && !isSelected;
  const isDraggingRef = useRef(false);
  const frontTimerRef = useRef<number | null>(null);
  const [isFront, setIsFront] = useState(false);

  useEffect(() => {
    return () => {
      if (frontTimerRef.current !== null) {
        window.clearTimeout(frontTimerRef.current);
      }
    };
  }, []);

  return (
    <motion.button
      type="button"
      layoutId={`wall-object-${item.id}`}
      drag={isGrabbable}
      dragSnapToOrigin
      dragElastic={0.45}
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 220, bounceDamping: 16 }}
      onDragStart={() => {
        if (!isGrabbable) return;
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
      onClick={() => {
        if (isDraggingRef.current) return;
        onSelect(item);
      }}
      disabled={isDimmed}
      aria-label={item.ariaLabel}
      aria-expanded={isSelected}
      style={{
        left: pos.left,
        top: pos.bottom ? undefined : pos.top,
        bottom: pos.bottom,
        width: pos.width,
        rotate: pos.rotate ?? 0,
      }}
      className={`group absolute ${
        isFront
          ? 'z-[999]'
          : item.id === 'computer'
            ? 'z-[25] hover:z-[28] focus-visible:z-[28]'
            : 'z-20 hover:z-[28] focus-visible:z-[28]'
      } ${
        item.id === 'computer' ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
      } border-0 bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 rounded-xl transition-[filter] duration-300 ${
        isDimmed ? 'pointer-events-none' : ''
      } ${isSelected ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      whileHover={
        isDimmed
          ? undefined
          : {
              scale: 1.045,
              transition: { duration: 0.24, ease: 'easeOut' },
            }
      }
      whileDrag={
        isGrabbable
          ? {
              scale: 1.07,
              zIndex: 999,
              cursor: 'grabbing',
            }
          : undefined
      }
      whileTap={isDimmed ? undefined : { scale: 0.99 }}
      transition={{
        layout: { type: 'spring', stiffness: 250, damping: 28 },
      }}
    >
      {/* Lavender/purple color highlight glow on hover */}
      <div
        className="pointer-events-none absolute -inset-1.5 rounded-2xl opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-90 group-focus-visible:opacity-90"
        style={{
          background: 'radial-gradient(circle, rgba(167,139,250,0.52) 0%, rgba(124,58,237,0.18) 60%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      {/* Interactive Stylized 3D Object Asset (subtle zoom + color highlight on hover) */}
      <div className="relative transition-[filter] duration-300 group-hover:brightness-105 group-hover:drop-shadow-[0_0_16px_rgba(167,139,250,0.72)]">
        <WallObjectArtwork id={item.id} />
      </div>

      {/* Floating object label pill on hover (top for books, bottom for other objects) */}
      <span
        className={`pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-violet-300/40 bg-[#231729]/95 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-violet-100 opacity-0 shadow-lg backdrop-blur-md transition-all duration-250 group-hover:opacity-100 group-focus-visible:opacity-100 ${
          item.id.startsWith('book-')
            ? '-top-7 group-hover:-top-6'
            : '-bottom-7 group-hover:-bottom-6'
        }`}
      >
        {item.name}
      </span>
    </motion.button>
  );
};
