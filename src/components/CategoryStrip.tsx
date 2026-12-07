import React from 'react';
import {
  Coffee,
  CupSoda,
  Flame,
  Sandwich,
  Soup,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORY_STRIP_CARDS } from '../data/cafeData';
import { Language, MenuCategoryId } from '../types/cafe';
import { playMenuClick } from '../utils/soundEffects';

interface CategoryStripProps {
  lang: Language;
  onSelectCategory: (category: MenuCategoryId) => void;
}

const ICONS = [Sandwich, Flame, Soup, Coffee, CupSoda];

export const CategoryStrip: React.FC<CategoryStripProps> = ({
  lang,
  onSelectCategory,
}) => {
  return (
    <section className="bg-[#E2C79E] pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORY_STRIP_CARDS.map((card, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  playMenuClick();
                  onSelectCategory(card.id);
                }}
                className="group relative flex flex-col items-center justify-center text-center px-4 py-6 rounded-2xl bg-gradient-to-b from-[#733719] to-[#4B210E] text-[#FBF3E6] shadow-[0_10px_24px_-10px_rgba(58,27,13,0.45)] hover:-translate-y-1 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E481F]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FBF3E6]/12 flex items-center justify-center mb-3 group-hover:bg-[#FBF3E6]/20 transition-colors">
                  <Icon className="w-6 h-6 text-[#F5E0C0]" />
                </div>
                <span className="text-sm font-semibold tracking-tight text-[#FBF3E6]">
                  {lang === 'ur' ? card.titleUr : card.titleEn}
                </span>
                <span className="text-[11px] text-[#DFC296] mt-1">
                  {lang === 'ur' ? card.subtitleUr : card.subtitleEn}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
