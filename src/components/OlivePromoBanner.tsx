import React from 'react';
import { MessageCircle, CalendarCheck } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { Language } from '../types/cafe';

interface OlivePromoBannerProps {
  lang: Language;
  onBookTable: () => void;
}

export const OlivePromoBanner: React.FC<OlivePromoBannerProps> = ({
  lang,
  onBookTable,
}) => {
  const copy = UI_COPY[lang].promoBanner;
  const whatsappUrl = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Assalam-o-Alaikum The Pavilion Cafe! I would like to place an order / inquire about today’s menu.'
  )}`;

  return (
    <section className="bg-[#EAD4B2] py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#6D7D3B] via-[#7A8A45] to-[#677637] text-[#FBF3E6] p-6 sm:p-10 shadow-md overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8">
            <div className="md:col-span-7 space-y-4">
              <p className="text-xs font-medium text-[#E5ECCB]">{copy.kicker}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
                {copy.title}
              </h2>
              <p className="text-sm sm:text-base text-[#F0F4DF] leading-relaxed max-w-xl">
                {copy.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FBF3E6] text-[#354018] hover:bg-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{copy.whatsappOrderCta}</span>
                </a>
                <button
                  type="button"
                  onClick={onBookTable}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#FBF3E6]/50 text-[#FBF3E6] hover:bg-white/10 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>{copy.bookTableCta}</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center">
              <div className="w-64 sm:w-72 aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-[#E5ECCB]/40">
                <img
                  src={CAFE_IMAGES.pavilionBurger}
                  alt="Pavilion Cafe Gourmet Double Smash Burger & Loaded Fries"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
