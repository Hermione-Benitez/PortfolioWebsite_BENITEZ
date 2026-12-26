import React, { useState } from 'react';
import { Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { NavSectionKey, WallObjectId } from '../types/portfolio';

interface NavigationBarProps {
  activeNav: NavSectionKey;
  isDarkMode: boolean;
  isAudioPlaying: boolean;
  onToggleTheme: () => void;
  onToggleAudio: () => void;
  onSelectHome: () => void;
  onSelectObjectById: (id: WallObjectId) => void;
}

const NAV_LINKS: { key: NavSectionKey; label: string; targetId?: WallObjectId }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About', targetId: 'artwork' },
  { key: 'skills', label: 'Skills', targetId: 'computer' },
  { key: 'projects', label: 'Projects', targetId: 'book-graphic-design' },
  { key: 'contact', label: 'Contact', targetId: 'envelope' },
];

export const NavigationBar: React.FC<NavigationBarProps> = ({
  activeNav,
  isDarkMode,
  isAudioPlaying,
  onToggleTheme,
  onToggleAudio,
  onSelectHome,
  onSelectObjectById,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (link: { key: NavSectionKey; targetId?: WallObjectId }) => {
    if (link.key === 'home') {
      onSelectHome();
    } else if (link.targetId) {
      onSelectObjectById(link.targetId);
    }
    setIsMobileMenuOpen(false);
  };
  return (
    <header className="pointer-events-none fixed inset-x-0 top-2.5 sm:top-3 z-50 px-3 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary portfolio navigation"
        className="pointer-events-auto mx-auto flex max-w-[1380px] items-center justify-between rounded-full border px-4 py-1.5 sm:px-6 sm:py-2 backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor: 'rgba(46, 28, 36, 0.44)',
          borderColor: 'rgba(216, 191, 255, 0.34)',
          boxShadow: '0 8px 26px rgba(22, 11, 16, 0.24), inset 0 1px 0 rgba(255, 245, 235, 0.14)',
        }}
      >
        {/* Brand / Name */}
        <button
          type="button"
          onClick={onSelectHome}
          className="group flex items-center gap-2.5 border-0 bg-transparent p-0 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 rounded-full"
        >
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-violet-300/45 bg-violet-400/20 text-violet-200 transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" />
            </svg>
          </span>
          <span className="font-serif-display text-sm sm:text-[15px] font-medium tracking-[0.28em] text-[#fdf6ee]">
            HERMIONE
          </span>
        </button>

          {/* Nav Links + Controls */}
        <div className="flex items-center gap-2 sm:gap-5">
          <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0">
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.key;
              return (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link)}
                    className={`font-serif-display relative border-0 bg-transparent px-1 py-0.5 text-[15px] font-medium tracking-wide cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 rounded ${
                      isActive ? 'text-white' : 'text-[#f5eae0]/85 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-300 transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onToggleAudio}
              aria-label={isAudioPlaying ? 'Mute countryside ambient audio' : 'Play countryside afternoon ambient audio'}
              title={isAudioPlaying ? 'Countryside Audio: On' : 'Play Countryside Afternoon Audio'}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full border cursor-pointer transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${
                isAudioPlaying
                  ? 'border-amber-200/60 bg-amber-400/25 text-amber-100 shadow-[0_0_10px_rgba(251,191,36,0.35)]'
                  : 'border-violet-200/30 bg-white/10 text-[#fdf6ee] hover:bg-violet-500/35 hover:border-violet-300/60'
              }`}
            >
              {isAudioPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5 opacity-80" />}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkMode ? 'Switch to golden-hour light mode' : 'Switch to cozy evening dark mode'}
              title={isDarkMode ? 'Golden Hour Mode' : 'Evening Studio Mode'}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-violet-200/30 bg-white/10 text-[#fdf6ee] cursor-pointer transition-all duration-250 hover:bg-violet-500/35 hover:border-violet-300/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              {isDarkMode ? <Sun className="h-3.5 w-3.5 text-amber-200" /> : <Moon className="h-3.5 w-3.5 text-violet-100" />}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close views menu' : 'Open views menu'}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden inline-flex h-7 w-7 items-center justify-center rounded-full border border-violet-200/35 bg-violet-500/25 text-[#fdf6ee] cursor-pointer transition-all duration-200 hover:bg-violet-500/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              {isMobileMenuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Menu for Each View */}
      {isMobileMenuOpen && (
        <div
          className="pointer-events-auto md:hidden mx-auto mt-2 max-w-[1380px] rounded-2xl border p-2.5 backdrop-blur-xl shadow-2xl"
          style={{
            backgroundColor: 'rgba(34, 20, 30, 0.92)',
            borderColor: 'rgba(216, 191, 255, 0.32)',
          }}
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.key;
              return (
                <button
                  key={link.key}
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className={`rounded-xl px-3 py-2 text-left text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-violet-500/35 text-white border border-violet-300/45'
                      : 'bg-white/5 text-[#f5eae0]/90 hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick({ key: 'home', targetId: 'certificates' })}
              className="rounded-xl bg-white/5 px-3 py-2 text-left text-xs font-semibold tracking-wide text-[#f5eae0]/90 hover:bg-white/10 cursor-pointer"
            >
              Certificates
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
