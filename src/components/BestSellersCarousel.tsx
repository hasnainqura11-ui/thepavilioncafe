import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { Language, MenuItem } from '../types/cafe';
import { playMenuClick } from '../utils/soundEffects';

interface BestSellersCarouselProps {
  lang: Language;
  onAddToCart: (item: MenuItem) => void;
  onViewFullMenu: () => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
}

export const BestSellersCarousel: React.FC<BestSellersCarouselProps> = ({
  lang,
  onAddToCart,
  onViewFullMenu,
  favoriteIds,
  onToggleFavorite,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const copy = UI_COPY[lang].bestSellers;
  const bestSellers = MENU_ITEMS.filter((item) => item.isBestSeller);

  const scrollByCard = (direction: 'prev' | 'next') => {
    playMenuClick();
    if (!scrollRef.current) return;
    const delta = direction === 'next' ? 320 : -320;
    scrollRef.current.scrollBy({
      left: lang === 'ur' ? -delta : delta,
      behavior: 'smooth',
    });
  };

  return (
    <section className="bg-gradient-to-b from-[#E2C79E] to-[#EAD4B2] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#6B4A31] mb-1">
              {copy.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3A1B0D]">
              {copy.title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label="Previous best sellers"
              className="w-10 h-10 rounded-full border border-[#8E481F]/35 bg-[#F4E4C8] text-[#3A1B0D] hover:bg-[#8E481F] hover:text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label="Next best sellers"
              className="w-10 h-10 rounded-full border border-[#8E481F]/35 bg-[#F4E4C8] text-[#3A1B0D] hover:bg-[#8E481F] hover:text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                playMenuClick();
                onViewFullMenu();
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#592B15] border border-[#8E481F]/40 hover:bg-[#F4E4C8] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.viewFullMenu}
            </button>
          </div>
        </div>

        {/* 4-Card Luxury Carousel with Contrasting Espresso Spotlight */}
        <div
          ref={scrollRef}
          className="grid grid-flow-col auto-cols-[minmax(265px,1fr)] lg:grid-flow-row lg:grid-cols-4 gap-6 overflow-x-auto no-scrollbar pt-4 pb-4"
        >
          {bestSellers.map((item, idx) => {
            const isEspresso = item.accentTone === 'espresso';
            const isFav = favoriteIds.includes(item.id);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`relative rounded-2xl p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                  isEspresso
                    ? 'bg-gradient-to-b from-[#5B2913] to-[#3E1A0B] text-[#FBF3E6] shadow-[0_18px_36px_-14px_rgba(42,24,16,0.5)]'
                    : 'bg-[#DCC097] text-[#2A1810] border border-[#C6A270]/45'
                }`}
              >
                <div>
                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden mb-4 bg-[#C9A87B]/30">
                    {item.image ? (
                      <motion.img
                        src={item.image}
                        alt={lang === 'ur' ? item.name.ur : item.name.en}
                        referrerPolicy="no-referrer"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.35 }}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-medium opacity-70">
                        {item.name.en}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        playMenuClick();
                        onToggleFavorite(item.id);
                      }}
                      aria-label="Save to favorites"
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#2A1810]/65 text-white flex items-center justify-center hover:bg-[#8E481F] transition-colors"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-[#F3B05A] text-[#F3B05A]' : 'text-white'
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="text-lg font-semibold leading-snug mb-1.5">
                    {lang === 'ur' ? item.name.ur : item.name.en}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed line-clamp-2 ${
                      isEspresso ? 'text-[#E9D1AB]' : 'text-[#5C3D25]'
                    }`}
                  >
                    {lang === 'ur' ? item.description.ur : item.description.en}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-current/15 flex items-center justify-between gap-3">
                  <span className="text-base font-bold tabular-nums">
                    PKR {item.pricePkr.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isEspresso
                        ? 'bg-[#F3E2C5] text-[#3A1B0D] hover:bg-white'
                        : 'bg-[#592B15] text-[#FBF3E6] hover:bg-[#3A1B0D]'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{copy.addToOrder}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
