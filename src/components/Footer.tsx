import React from 'react';
import { ChevronUp, Clock, Facebook, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { Language, PageView } from '../types/cafe';
import { playMenuClick, playSoftChime } from '../utils/soundEffects';
import { TransparentLogo } from './TransparentLogo';

interface FooterProps {
  lang: Language;
  onNavigate: (view: PageView) => void;
  onOpenQrStudio: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate, onOpenQrStudio }) => {
  const copy = UI_COPY[lang].footer;
  const navCopy = UI_COPY[lang].nav;

  const scrollToTop = () => {
    playMenuClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#221F1C] text-[#E6D7C3] pt-14 pb-8 mt-6">
      {/* Signature arched top-scroll button inspired by the uploaded layout */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-10 rounded-t-full bg-[#221F1C] text-[#F3E2C5] flex items-center justify-center hover:text-white transition-colors"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <TransparentLogo variant="light" className="h-14 w-auto" />
              <span className="font-display text-2xl font-bold text-[#FBF3E6]">
                {lang === 'ur' ? CAFE_INFO.nameUr : CAFE_INFO.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#CBB8A0] leading-relaxed max-w-md">
              {copy.about}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#FBF3E6]">{copy.quickLinks}</h3>
            <ul className="space-y-2 text-xs text-[#CBB8A0]">
              {(
                [
                  { view: 'home', label: navCopy.home },
                  { view: 'menu', label: navCopy.menu },
                  { view: 'booking', label: navCopy.booking },
                  { view: 'tracking', label: navCopy.tracking },
                  { view: 'profile', label: navCopy.profile },
                ] as const
              ).map((item) => (
                <li key={item.view}>
                  <button
                    type="button"
                    onClick={() => {
                      playMenuClick();
                      onNavigate(item.view);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    playSoftChime();
                    onOpenQrStudio();
                  }}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'ur' ? 'پرنٹ ایبل مینیو QR' : 'Printable Menu QR'}
                </button>
              </li>
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-[#FBF3E6]">{copy.contactHeading}</h3>
            <div className="space-y-2.5 text-xs text-[#CBB8A0]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFB47E] shrink-0 mt-0.5" />
                <span>{lang === 'ur' ? CAFE_INFO.addressUr : CAFE_INFO.addressEn}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#DFB47E] shrink-0" />
                <span>{lang === 'ur' ? CAFE_INFO.timingUr : CAFE_INFO.timingEn}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#DFB47E] shrink-0" />
                <a
                  href={`https://wa.me/${CAFE_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white tabular-nums"
                >
                  WhatsApp: {CAFE_INFO.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#DFB47E] shrink-0" />
                <a href={CAFE_INFO.phoneHref} className="hover:text-white tabular-nums">
                  Phone: {CAFE_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Facebook className="w-4 h-4 text-[#DFB47E] shrink-0" />
                <a
                  href={CAFE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Facebook · The Pavilion Cafe Cantt
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-[#9E8B75]">
          {copy.rights}
        </div>
      </div>
    </footer>
  );
};
