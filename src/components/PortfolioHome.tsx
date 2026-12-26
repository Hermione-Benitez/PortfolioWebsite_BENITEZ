import React, { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig } from 'framer-motion';
import { WALL_OBJECTS } from '../data/wallObjects';
import { NavSectionKey, WallObjectConfig, WallObjectId } from '../types/portfolio';
import { NavigationBar } from './NavigationBar';
import { GalleryWall } from './GalleryWall';
import { ExpandedObjectView } from './ExpandedObjectView';
import { CursorTrail } from './CursorTrail';
import { countrysideAudio } from '../utils/countrysideAudio';

function getViewportSize(): 'desktop' | 'tablet' | 'mobile' {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth < 640) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
}

export const PortfolioHome: React.FC = () => {
  const [selectedObject, setSelectedObject] = useState<WallObjectConfig | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [viewportSize, setViewportSize] = useState<'desktop' | 'tablet' | 'mobile'>(getViewportSize);

  useEffect(() => {
    return () => {
      countrysideAudio.stop();
    };
  }, []);

  const handleToggleAudio = async () => {
    if (isAudioPlaying) {
      countrysideAudio.stop();
      setIsAudioPlaying(false);
    } else {
      await countrysideAudio.start();
      setIsAudioPlaying(true);
    }
  };

  useEffect(() => {
    const handleResize = () => setViewportSize(getViewportSize());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('studio-dark', isDarkMode);
  }, [isDarkMode]);

  const activeNav: NavSectionKey = selectedObject?.navKey ?? 'home';

  const handleSelectObjectById = (id: WallObjectId) => {
    const found = WALL_OBJECTS.find((obj) => obj.id === id);
    if (found) {
      setSelectedObject(found);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="relative h-screen w-screen overflow-hidden">
          <NavigationBar
            activeNav={activeNav}
            isDarkMode={isDarkMode}
            isAudioPlaying={isAudioPlaying}
            onToggleTheme={() => setIsDarkMode((prev) => !prev)}
            onToggleAudio={handleToggleAudio}
            onSelectHome={() => setSelectedObject(null)}
            onSelectObjectById={handleSelectObjectById}
          />

          <GalleryWall
            objects={WALL_OBJECTS}
            selectedObject={selectedObject}
            viewportSize={viewportSize}
            isDarkMode={isDarkMode}
            onSelectObject={setSelectedObject}
          />

          <AnimatePresence>
            {selectedObject && (
              <ExpandedObjectView
                key={selectedObject.id}
                selectedObject={selectedObject}
                onClose={() => setSelectedObject(null)}
              />
            )}
          </AnimatePresence>

          <CursorTrail />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
};
