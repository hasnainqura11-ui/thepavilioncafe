import React from 'react';
import {
  Coffee,
  Download,
  Globe,
  QrCode,
  Search,
  ShoppingBag,
  Sparkles,
  Trees,
  UtensilsCrossed,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { Language, PageView } from '../types/cafe';
import { playMenuClick, playSoftChime } from '../utils/soundEffects';
import { AnimatedCoffeeShowcase } from './AnimatedCoffeeShowcase';
import { TransparentLogo } from './TransparentLogo';

interface HeroSectionProps {
  lang: Language;
  onToggleLang: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onOpenCart: () => void;
  cartCount: number;
  onNavigate: (view: PageView) => void;
  onOpenDailyMenu: () => void;
  onOpenQrStudio: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  canInstall: boolean;
  onInstallApp: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onToggleLang,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenCart,
  cartCount,
  onNavigate,
  onOpenDailyMenu,
  onOpenQrStudio,
  soundOn,
  onToggleSound,
  canInstall,
  onInstallApp,
}) => {
  const copy = UI_COPY[lang];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAD4B2] via-[#E6CEAA] to-[#E2C79E] pt-5 pb-12 sm:pb-16">
      {/* Decorative roasted coffee bean accents on far top corners */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 left-0 w-44 h-64 opacity-25 text-[#4A2210]"
        viewBox="0 0 180 260"
        fill="currentColor"
      >
        <ellipse cx="26" cy="42" rx="18" ry="11" transform="rotate(-24 26 42)" />
        <ellipse cx="64" cy="24" rx="14" ry="9" transform="rotate(18 64 24)" />
        <ellipse cx="18" cy="96" rx="16" ry="10" transform="rotate(32 18 96)" />
        <ellipse cx="52" cy="138" rx="19" ry="11" transform="rotate(-15 52 138)" />
        <ellipse cx="22" cy="192" rx="15" ry="9" transform="rotate(42 22 192)" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 right-0 w-44 h-64 opacity-25 text-[#4A2210]"
        viewBox="0 0 180 260"
        fill="currentColor"
      >
        <ellipse cx="148" cy="42" rx="18" ry="11" transform="rotate(24 148 42)" />
        <ellipse cx="110" cy="24" rx="14" ry="9" transform="rotate(-18 110 24)" />
        <ellipse cx="156" cy="96" rx="16" ry="10" transform="rotate(-32 156 96)" />
        <ellipse cx="122" cy="138" rx="19" ry="11" transform="rotate(15 122 138)" />
        <ellipse cx="152" cy="192" rx="15" ry="9" transform="rotate(-42 152 192)" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Workspace Utility Bar (Search + Daily Menu + Menu QR + Sound + Language + Bag) */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 bg-[#F4E4C8]/85 backdrop-blur-sm border border-[#C9A472]/45 rounded-xl px-3.5 py-2.5 shadow-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              playMenuClick();
              onSearchSubmit();
            }}
            className="flex-1 min-w-[200px] flex items-center gap-2"
          >
            <Search className="w-4 h-4 text-[#7A3E1D] shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={copy.utility.searchPlaceholder}
              className="w-full bg-transparent text-sm text-[#2A1810] placeholder:text-[#7A593E] focus:outline-none"
              aria-label={copy.utility.searchPlaceholder}
            />
          </form>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => {
                playMenuClick();
                onOpenDailyMenu();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E6CEAA] hover:bg-[#DCC097] text-[#3A1B0D] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8E481F]" />
              <span>{copy.utility.dailyMenuBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSoftChime();
                onOpenQrStudio();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E6CEAA] hover:bg-[#DCC097] text-[#3A1B0D] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <QrCode className="w-3.5 h-3.5 text-[#8E481F]" />
              <span>{lang === 'ur' ? 'مینیو QR' : 'Menu QR'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              title={soundOn ? 'Mute cafe sounds' : 'Enable cafe sounds'}
              aria-label={soundOn ? 'Mute cafe sounds' : 'Enable cafe sounds'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#B58958]/60 hover:bg-[#E6CEAA] text-[#3A1B0D] transition-colors shrink-0"
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 text-[#8E481F]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#7A593E]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playMenuClick();
                onToggleLang();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#B58958]/60 hover:bg-[#E6CEAA] text-[#3A1B0D] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              aria-label="Toggle English or Urdu language"
            >
              <Globe className="w-3.5 h-3.5 text-[#8E481F]" />
              <span>{lang === 'en' ? 'اردو' : 'English'}</span>
            </button>

            {canInstall && (
              <button
                type="button"
                onClick={() => {
                  playMenuClick();
                  onInstallApp();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#8E481F]/40 text-[#592B15] text-xs font-semibold hover:bg-[#E6CEAA] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{copy.utility.installApp}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                playSoftChime();
                onOpenCart();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#592B15] hover:bg-[#3F1D0D] text-[#FBF3E6] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{copy.utility.cartBtn}</span>
              <span className="tabular-nums font-bold text-[#F3E2C5]">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Expressive Brand Title matching the inspiration layout */}
        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center justify-center mb-1">
            <TransparentLogo variant="dark" className="h-16 sm:h-20 w-auto" />
          </div>
          <h2 className="font-display font-bold tracking-tight text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[0.98] bg-gradient-to-b from-[#9E4F22] via-[#C27842] to-[#E6CEAA] bg-clip-text text-transparent select-none">
            {copy.hero.displayWordmark}
          </h2>
        </div>

        {/* 3-Column Hero Composition: Feature List | Living Animated Coffee Cup | Editorial Headline + CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Feature Triad with white circular medallions */}
          <div className="lg:col-span-3 space-y-5 order-2 lg:order-1">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#FBF3E6] shadow-sm flex items-center justify-center shrink-0 border border-[#D4B387]/60">
                <Coffee className="w-5 h-5 text-[#7A3E1D]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#2A1810]">
                  {copy.hero.feature1Title}
                </p>
                <p className="text-xs text-[#6B4A31]">{copy.hero.feature1Sub}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#FBF3E6] shadow-sm flex items-center justify-center shrink-0 border border-[#D4B387]/60">
                <UtensilsCrossed className="w-5 h-5 text-[#7A3E1D]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#2A1810]">
                  {copy.hero.feature2Title}
                </p>
                <p className="text-xs text-[#6B4A31]">{copy.hero.feature2Sub}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#FBF3E6] shadow-sm flex items-center justify-center shrink-0 border border-[#D4B387]/60">
                <Trees className="w-5 h-5 text-[#7A3E1D]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#2A1810]">
                  {copy.hero.feature3Title}
                </p>
                <p className="text-xs text-[#6B4A31]">{copy.hero.feature3Sub}</p>
              </div>
            </div>
          </div>

          {/* Focal Hero Animated Espresso Cup */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <AnimatedCoffeeShowcase
              size="hero"
              alt="The Pavilion Cafe freshly brewed espresso and roasted coffee beans"
            />
          </div>

          {/* Editorial Headline & Primary CTA */}
          <div className="lg:col-span-4 space-y-4 order-3 text-center lg:text-start">
            <p className="text-xs font-medium text-[#6B4A31] tabular-nums">
              {copy.hero.ratingLine}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3A1B0D] leading-tight text-balance">
              {copy.hero.headline}
            </h1>
            <p className="text-sm sm:text-base text-[#593A23] leading-relaxed">
              {copy.hero.subcopy}
            </p>
            <p className="text-xs text-[#6B4A31]">
              {lang === 'ur' ? CAFE_INFO.addressUr : CAFE_INFO.addressEn}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => {
                  playMenuClick();
                  onNavigate('menu');
                }}
                className="px-6 py-2.5 rounded-lg bg-[#6B3318] hover:bg-[#4B220F] text-[#FBF3E6] text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                {copy.hero.primaryCta}
              </button>
              <button
                type="button"
                onClick={() => {
                  playMenuClick();
                  onNavigate('booking');
                }}
                className="px-6 py-2.5 rounded-lg border border-[#7A3E1D]/45 bg-[#F4E4C8]/75 hover:bg-[#F4E4C8] text-[#3A1B0D] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {copy.hero.secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
