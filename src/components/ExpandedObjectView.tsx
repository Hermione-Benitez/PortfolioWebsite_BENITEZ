import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { X } from 'lucide-react';
import { WallObjectConfig } from '../types/portfolio';
import { WallObjectArtwork } from './WallObjectArtwork';
import { ObjectInformationPanel } from './ObjectInformationPanel';
import { OpenBookViewer } from './OpenBookViewer';
import { ComputerMonitorViewer } from './ComputerMonitorViewer';
import { CertificatesViewer } from './CertificatesViewer';

interface ExpandedObjectViewProps {
  selectedObject: WallObjectConfig;
  onClose: () => void;
}

export const ExpandedObjectView: React.FC<ExpandedObjectViewProps> = ({
  selectedObject,
  onClose,
}) => {
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 22 });

  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 28);
    rawRotateX.set(-py * 28);
  };

  const handleTiltLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  useEffect(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }, [selectedObject.id, rawRotateX, rawRotateY]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center pt-16 sm:pt-20 pb-6 px-4 sm:px-8 lg:px-12"
      role="dialog"
      aria-modal="true"
      aria-label={selectedObject.title}
    >
      {/* Warm darkened backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#1a0f1d]/65 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Upper-right circular close button */}
      <motion.button
        type="button"
        onClick={onClose}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.85 }}
        transition={{ duration: 0.25 }}
        aria-label="Close expanded view"
        className="fixed right-4 top-20 sm:right-8 sm:top-22 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-violet-300/45 bg-[#26162d]/80 text-[#fdf6ee] shadow-lg backdrop-blur-md transition-colors hover:bg-violet-600/70 hover:border-violet-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
      >
        <X className="h-5 w-5" />
      </motion.button>

      {/* Open Book Spread for book-* objects, Monitor Zoom for computer, Certificate Paper for certificates, or Two-Column Presentation */}
      {selectedObject.id.startsWith('book-') ? (
        <OpenBookViewer selectedObject={selectedObject} />
      ) : selectedObject.id === 'computer' ? (
        <ComputerMonitorViewer selectedObject={selectedObject} />
      ) : selectedObject.id === 'certificates' ? (
        <CertificatesViewer selectedObject={selectedObject} />
      ) : (
        <div className="relative z-40 mx-auto flex w-full max-w-6xl flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
          {/* Left Column: Selected Object Centerpiece (~45-50%) */}
          <div className="relative flex w-full lg:w-[47%] items-center justify-center py-2">
            {/* Soft Lavender Ambient Aura & Orbital Ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <div
                className="h-56 w-56 sm:h-80 sm:w-80 rounded-full blur-3xl opacity-65"
                style={{
                  background: 'radial-gradient(circle, rgba(167,139,250,0.48) 0%, rgba(124,58,237,0.14) 65%, transparent 100%)',
                }}
              />
              <div className="absolute h-64 w-64 sm:h-96 sm:w-96 rounded-full border border-violet-300/25 rotate-[-14deg] scale-y-[0.42]" />
            </motion.div>

            {/* Shared-Element Transition Object */}
            <motion.div
              layoutId={`wall-object-${selectedObject.id}`}
              transition={{
                layout: { type: 'spring', stiffness: 250, damping: 28 },
              }}
              onMouseMove={handleTiltMove}
              onMouseLeave={handleTiltLeave}
              style={{ perspective: 900 }}
              className="relative w-44 sm:w-64 lg:w-80 max-w-full drop-shadow-[0_0_28px_rgba(196,181,253,0.48)]"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.05 }}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
              >
                {selectedObject.id === 'envelope' ? (
                  <a
                    href="/images/resumepdf.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open full Resume PDF"
                    className="group relative block overflow-hidden rounded-2xl border-2 border-violet-300/45 bg-white/95 p-1.5 shadow-[0_20px_50px_rgba(12,6,24,0.65)] transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <img
                      src="/images/resume.webp"
                      alt="Hermione Benitez Resume"
                      className="max-h-[64vh] w-full rounded-xl object-contain"
                    />
                  </a>
                ) : (
                  <WallObjectArtwork id={selectedObject.id} isExpanded />
                )}
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Information Panel (~40-45%) */}
          <div className="w-full lg:w-[45%]">
            <ObjectInformationPanel item={selectedObject} />
          </div>
        </div>
      )}
    </div>
  );
};
