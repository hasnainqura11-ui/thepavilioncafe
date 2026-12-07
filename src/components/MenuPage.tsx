import React from 'react';
import { Heart, MessageCircle, Plus, QrCode, Search, Sparkles, Utensils } from 'lucide-react';
import { ALL_CATEGORIES, CAFE_INFO, MENU_ITEMS } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { Language, MenuCategoryId, MenuItem } from '../types/cafe';
import { playMenuClick, playSoftChime } from '../utils/soundEffects';

interface MenuPageProps {
  lang: Language;
  selectedCategory: MenuCategoryId;
  onSelectCategory: (cat: MenuCategoryId) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  dailyOnly: boolean;
  onToggleDailyOnly: (val: boolean) => void;
  onAddToCart: (item: MenuItem) => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onOpenQrStudio: () => void;
  activeTable?: string | null;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  lang,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  dailyOnly,
  onToggleDailyOnly,
  onAddToCart,
  favoriteIds,
  onToggleFavorite,
  onOpenQrStudio,
  activeTable,
}) => {
  const copy = UI_COPY[lang].menuPage;
  const q = searchQuery.trim().toLowerCase();

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (dailyOnly && !item.isDailySpecial) return false;
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (!q) return true;
    return (
      item.name.en.toLowerCase().includes(q) ||
      item.name.ur.toLowerCase().includes(q) ||
      item.description.en.toLowerCase().includes(q) ||
      item.description.ur.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const buildWhatsappItemUrl = (item: MenuItem) => {
    const tableNote = activeTable ? ` (${activeTable})` : '';
    const msg = `Assalam-o-Alaikum The Pavilion Cafe! I would like to order${tableNote}: 1x ${item.name.en} (PKR ${item.pricePkr}).`;
    return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section className="bg-[#EAD4B2] py-10 sm:py-14 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {activeTable && (
          <div className="rounded-xl bg-[#592B15] text-[#FBF3E6] px-4 py-2.5 text-xs font-semibold flex items-center justify-between">
            <span>
              {lang === 'ur'
                ? `آپ کا فعال ٹیبل: ${activeTable} · مینیو سے منتخب کر کے آرڈر کریں`
                : `Active QR Session: ${activeTable} · Tap any item to order directly to your table`}
            </span>
          </div>
        )}

        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3A1B0D]">
              {copy.title}
            </h1>
            <p className="text-sm text-[#593A23] mt-1.5 max-w-2xl">{copy.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-[#F4E4C8] border border-[#C29B65]/60 rounded-xl px-3.5 py-2 min-w-[220px] flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-[#7A3E1D] shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={UI_COPY[lang].utility.searchPlaceholder}
                className="w-full bg-transparent text-sm text-[#2A1810] placeholder:text-[#7A593E] focus:outline-none"
              />
            </div>

            <div className="flex items-center p-1 rounded-xl bg-[#DFC49B] border border-[#C29B65]/50">
              <button
                type="button"
                onClick={() => {
                  playMenuClick();
                  onToggleDailyOnly(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  !dailyOnly
                    ? 'bg-[#592B15] text-[#FBF3E6]'
                    : 'text-[#3A1B0D] hover:bg-[#EAD4B2]'
                }`}
              >
                {copy.allItemsLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  playMenuClick();
                  onToggleDailyOnly(true);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  dailyOnly
                    ? 'bg-[#592B15] text-[#FBF3E6]'
                    : 'text-[#3A1B0D] hover:bg-[#EAD4B2]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{copy.dailyOnlyLabel}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                playSoftChime();
                onOpenQrStudio();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#8E481F] hover:bg-[#6E3514] text-[#FBF3E6] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <QrCode className="w-4 h-4" />
              <span>{lang === 'ur' ? 'پرنٹ مینیو QR' : 'Print Menu QR'}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {ALL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  playMenuClick();
                  onSelectCategory(cat.id);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#8E481F] text-[#FBF3E6] shadow-sm'
                    : 'bg-[#F4E4C8] text-[#4A2210] border border-[#C9A472]/50 hover:bg-[#E4C9A1]'
                }`}
              >
                {lang === 'ur' ? cat.ur : cat.en}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/50 p-10 text-center space-y-3">
            <p className="text-sm font-medium text-[#593A23]">{copy.noResults}</p>
            <button
              type="button"
              onClick={() => {
                playMenuClick();
                onSearchChange('');
                onSelectCategory('all');
                onToggleDailyOnly(false);
              }}
              className="px-4 py-2 rounded-lg bg-[#592B15] text-[#FBF3E6] text-xs font-semibold"
            >
              {copy.allItemsLabel}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isFav = favoriteIds.includes(item.id);
              const catObj = ALL_CATEGORIES.find((c) => c.id === item.category);
              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/50 p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    {item.image ? (
                      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden mb-4 bg-[#DFC49B]">
                        <img
                          src={item.image}
                          alt={lang === 'ur' ? item.name.ur : item.name.en}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            playMenuClick();
                            onToggleFavorite(item.id);
                          }}
                          aria-label="Toggle favorite dish"
                          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#2A1810]/65 text-white flex items-center justify-center hover:bg-[#8E481F]"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isFav ? 'fill-[#F3B05A] text-[#F3B05A]' : 'text-white'
                            }`}
                          />
                        </button>
                      </div>
                    ) : (
                      <div className="relative rounded-xl bg-gradient-to-br from-[#6B3318] to-[#4A2210] text-[#FBF3E6] p-4 mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#FBF3E6]/12 flex items-center justify-center">
                            <Utensils className="w-5 h-5 text-[#F3E2C5]" />
                          </div>
                          <div>
                            <p className="text-xs text-[#DFC296]">
                              {catObj ? (lang === 'ur' ? catObj.ur : catObj.en) : ''}
                            </p>
                            <p className="text-xs font-medium text-[#FBF3E6]">
                              {item.prepMinutes} min ·{' '}
                              {item.isDailySpecial
                                ? lang === 'ur'
                                  ? 'آج کا اسپیشل'
                                  : 'Daily Special'
                                : lang === 'ur'
                                ? 'تازہ تیار'
                                : 'Freshly Made'}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playMenuClick();
                            onToggleFavorite(item.id);
                          }}
                          aria-label="Toggle favorite dish"
                          className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isFav ? 'fill-[#F3B05A] text-[#F3B05A]' : 'text-white'
                            }`}
                          />
                        </button>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-xs text-[#7A593E] mb-1">
                      <span>{catObj ? (lang === 'ur' ? catObj.ur : catObj.en) : ''}</span>
                      {item.isDailySpecial && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#8E481F]">
                            {lang === 'ur' ? 'آج کا خاص مینیو' : "Today's Special"}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-[#2A1810]">
                      {lang === 'ur' ? item.name.ur : item.name.en}
                    </h3>
                    <p className="text-xs text-[#593A23] leading-relaxed mt-1">
                      {lang === 'ur' ? item.description.ur : item.description.en}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#C9A472]/40 flex items-center justify-between gap-2">
                    <span className="text-base font-bold text-[#3A1B0D] tabular-nums">
                      PKR {item.pricePkr.toLocaleString()}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={buildWhatsappItemUrl(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={copy.orderWhatsapp}
                        aria-label={`${copy.orderWhatsapp} - ${item.name.en}`}
                        className="w-9 h-9 rounded-lg border border-[#8E481F]/40 text-[#592B15] hover:bg-[#E4C9A1] flex items-center justify-center transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#592B15] hover:bg-[#3A1B0D] text-[#FBF3E6] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{UI_COPY[lang].bestSellers.addToOrder}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
