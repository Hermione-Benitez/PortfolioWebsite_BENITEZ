import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { NavSectionKey, WallObjectId } from '../types/portfolio';

interface NavigationBarProps {
  activeNav: NavSectionKey;
  isDarkMode: boolean;
  onToggleTheme: () => void;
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
  onToggleTheme,
  onSelectHome,
  onSelectObjectById,
}) => {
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

        {/* Nav Links + Theme Toggle */}
        <div className="flex items-center gap-3 sm:gap-7">
          <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0">
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.key;
              return (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => {
                      if (link.key === 'home') {
                        onSelectHome();
                      } else if (link.targetId) {
                        onSelectObjectById(link.targetId);
                      }
                    }}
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

          {/* Mobile compact nav pills */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectObjectById('book-graphic-design')}
              className="rounded-full border border-violet-300/30 bg-violet-500/20 px-2.5 py-1 text-xs font-medium text-[#fdf6ee]"
            >
              Works
            </button>
            <button
              type="button"
              onClick={() => onSelectObjectById('envelope')}
              className="rounded-full border border-violet-300/30 bg-violet-500/20 px-2.5 py-1 text-xs font-medium text-[#fdf6ee]"
            >
              Contact
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? 'Switch to golden-hour light mode' : 'Switch to cozy evening dark mode'}
            title={isDarkMode ? 'Golden Hour Mode' : 'Evening Studio Mode'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-violet-200/30 bg-white/10 text-[#fdf6ee] cursor-pointer transition-all duration-250 hover:bg-violet-500/35 hover:border-violet-300/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            {isDarkMode ? <Sun className="h-3.5 w-3.5 text-amber-200" /> : <Moon className="h-3.5 w-3.5 text-violet-100" />}
          </button>
        </div>
      </nav>
    </header>
  );
};
