import React, { useRef } from 'react';
import { Check, Clock, MapPin, Plus } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CAFE_IMAGES, CAFE_INFO, MENU_ITEMS } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { Language, MenuItem } from '../types/cafe';
import { playMenuClick } from '../utils/soundEffects';

interface DailyMenuAndStorySectionProps {
  lang: Language;
  onAddToCart: (item: MenuItem) => void;
  onBookTable: () => void;
}

export const DailyMenuAndStorySection: React.FC<DailyMenuAndStorySectionProps> = ({
  lang,
  onAddToCart,
  onBookTable,
}) => {
  const copy = UI_COPY[lang].dailySection;
  const dailySpecials = MENU_ITEMS.filter((item) => item.isDailySpecial).slice(0, 4);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ['start end', 'end start'],
  });
  const floatingCupY = useTransform(scrollYProgress, [0, 1], [18, -24]);
  const floatingCupRotate = useTransform(scrollYProgress, [0, 1], [-10, 12]);

  return (
    <section id="daily-menu-section" className="bg-[#EAD4B2] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Outdoor Ambience Photography with Scroll-Animated Floating Coffee Cup */}
          <div ref={photoRef} className="lg:col-span-6 relative">
            <div className="relative h-72 sm:h-96 lg:h-full rounded-2xl overflow-hidden shadow-md">
              <img
                src={CAFE_IMAGES.outdoorAmbience}
                alt="The Pavilion Cafe outdoor courtyard seating in Gujranwala Cantt"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FBF3E6] space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#F3E2C5]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'ur' ? CAFE_INFO.timingUr : CAFE_INFO.timingEn}</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                  <MapPin className="w-4 h-4 text-[#F3E2C5] shrink-0" />
                  <span>{lang === 'ur' ? CAFE_INFO.addressUr : CAFE_INFO.addressEn}</span>
                </div>
              </div>
            </div>

            {/* Scroll-linked floating espresso cup medallion */}
            <motion.div
              style={{ y: floatingCupY, rotate: floatingCupRotate }}
              aria-hidden="true"
              className="hidden sm:block absolute -top-6 -right-4 w-28 h-28 rounded-full overflow-hidden border-4 border-[#F4E4C8] shadow-xl bg-[#E6CEAA]"
            >
              <motion.img
                src={CAFE_IMAGES.heroCoffee}
                alt=""
                referrerPolicy="no-referrer"
                animate={{ scale: [1.02, 1.07, 1.02] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Right: Editorial Points + Today's Daily Menu Spotlight */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#6B4A31]">{copy.kicker}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3A1B0D] text-balance">
                {copy.title}
              </h2>
              <p className="text-sm text-[#593A23] leading-relaxed">{copy.subtitle}</p>

              <div className="space-y-3 pt-2">
                {[
                  { title: copy.point1Title, sub: copy.point1Sub },
                  { title: copy.point2Title, sub: copy.point2Sub },
                  { title: copy.point3Title, sub: copy.point3Sub },
                ].map((pt) => (
                  <div key={pt.title} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#6B3318] text-[#FBF3E6] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#2A1810]">{pt.title}</h3>
                      <p className="text-xs text-[#5C3D25] mt-0.5">{pt.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Daily Menu Card */}
            <div className="rounded-2xl bg-[#DFC49B] border border-[#C29B65]/50 p-5 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-bold text-[#3A1B0D]">{copy.dailyTab}</h3>
                <button
                  type="button"
                  onClick={() => {
                    playMenuClick();
                    onBookTable();
                  }}
                  className="text-xs font-semibold text-[#7A3E1D] hover:underline whitespace-nowrap shrink-0"
                >
                  {copy.reserveCta}
                </button>
              </div>

              <div className="divide-y divide-[#B58958]/30">
                {dailySpecials.map((dish) => (
                  <div
                    key={dish.id}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#2A1810] truncate">
                        {lang === 'ur' ? dish.name.ur : dish.name.en}
                      </p>
                      <p className="text-[11px] text-[#6B4A31] truncate">
                        {dish.mealWindow === 'lunch-dinner'
                          ? lang === 'ur'
                            ? 'لنچ اور ڈنر اسپیشل'
                            : 'Lunch & Dinner'
                          : lang === 'ur'
                          ? 'ایوننگ اسپیشل'
                          : 'Evening Special'}
                        {' · '}
                        {dish.prepMinutes} min
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-sm font-bold text-[#3A1B0D] tabular-nums">
                        PKR {dish.pricePkr.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(dish)}
                        aria-label={`Add ${dish.name.en} to bag`}
                        className="w-8 h-8 rounded-lg bg-[#592B15] hover:bg-[#3A1B0D] text-[#FBF3E6] flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
