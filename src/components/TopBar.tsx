import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PageView } from '../types/cafe';
import { UI_COPY } from '../data/translations';
import { playMenuClick } from '../utils/soundEffects';
import { TransparentLogo } from './TransparentLogo';

interface TopBarProps {
  lang: Language;
  activeView: PageView;
  onNavigate: (view: PageView, sectionId?: string) => void;
  cartCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  activeView,
  onNavigate,
  cartCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  const navItems: { view: PageView; label: string; sectionId?: string }[] = [
    { view: 'home', label: copy.home },
    { view: 'menu', label: copy.menu },
    { view: 'booking', label: copy.booking },
    { view: 'tracking', label: copy.tracking },
    { view: 'home', label: lang === 'ur' ? 'ریویوز' : 'Reviews', sectionId: 'reviews-section' },
  ];

  const handleNavClick = (view: PageView, sectionId?: string) => {
    playMenuClick();
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#8E481F] text-[#FBF3E6] border-b border-[#A86234]/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean brand lockup */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E2C5] rounded-lg"
          aria-label="The Pavilion Cafe Home"
        >
          <TransparentLogo variant="light" className="h-11 w-auto" />
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#FBF3E6] whitespace-nowrap shrink-0">
            {lang === 'ur' ? 'دی پویلین' : 'The Pavilion'}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F5E4CA]">
          {navItems.map((item) => {
            const isActive = !item.sectionId && activeView === item.view;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view, item.sectionId)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  isActive
                    ? 'text-white border-[#F3E2C5]'
                    : 'border-transparent hover:text-white hover:border-[#F3E2C5]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('profile')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F3E2C5] text-[#3A1B0D] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>{copy.profile}</span>
            {cartCount > 0 && (
              <span className="tabular-nums text-[11px] font-bold text-[#8E481F]">
                ({cartCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#763916] text-[#FBF3E6] hover:bg-[#5E2C10] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#733716] border-t border-[#A86234]/40 px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.view, item.sectionId)}
              className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-[#FBF3E6] hover:bg-[#8E481F] transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('profile')}
            className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-semibold bg-[#F3E2C5] text-[#3A1B0D] mt-2"
          >
            {copy.profile}
          </button>
        </div>
      )}
    </header>
  );
};
