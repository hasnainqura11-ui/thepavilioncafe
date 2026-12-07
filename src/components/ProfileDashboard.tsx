import React, { useState } from 'react';
import { Lock, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { MENU_ITEMS } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { CafeOrder, Language, MenuItem, TableBooking, UserProfile } from '../types/cafe';
import { getRawEncryptedPreview } from '../utils/cryptoVault';

interface ProfileDashboardProps {
  lang: Language;
  profile: UserProfile;
  onSaveProfile: (next: UserProfile) => void;
  orders: CafeOrder[];
  bookings: TableBooking[];
  onAddToCart: (item: MenuItem) => void;
  onClearVault: () => void;
}

export const ProfileDashboard: React.FC<ProfileDashboardProps> = ({
  lang,
  profile,
  onSaveProfile,
  orders,
  bookings,
  onAddToCart,
  onClearVault,
}) => {
  const copy = UI_COPY[lang].profilePage;
  const [form, setForm] = useState<UserProfile>(profile);
  const [savedBanner, setSavedBanner] = useState(false);

  const favoriteItems = MENU_ITEMS.filter((item) =>
    profile.favoriteItemIds.includes(item.id)
  );
  const vaultCipherPreview = getRawEncryptedPreview('pavilion_encrypted_profile_v1');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <section className="bg-[#EAD4B2] py-12 sm:py-16 min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3A1B0D]">
              {copy.title}
            </h1>
            <p className="text-sm text-[#593A23] mt-1.5">{copy.subtitle}</p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#354018] bg-[#6D7D3B]/15 px-3.5 py-2 rounded-lg border border-[#6D7D3B]/35">
            <ShieldCheck className="w-4 h-4" />
            <span>{copy.encryptionBadge}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Encrypted Preferences Form */}
          <form
            onSubmit={handleSave}
            className="lg:col-span-6 rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/60 p-6 space-y-4"
          >
            {savedBanner && (
              <p className="text-xs font-semibold text-[#354018] bg-[#6D7D3B]/20 px-3 py-2 rounded-lg">
                {copy.savedNotice}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1">
                  {lang === 'ur' ? 'نام' : 'Full Name'}
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Usman Tariq"
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-sm text-[#2A1810]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1">
                  {lang === 'ur' ? 'فون نمبر' : 'Phone / WhatsApp'}
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+92 300 0000000"
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-sm text-[#2A1810] tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A2210] mb-1">
                {lang === 'ur' ? 'ڈیلیوری پتہ (گوجرانوالہ)' : 'Saved Gujranwala Delivery Address'}
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="House 14, Street 3, Phase II Cantt, Gujranwala"
                className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-sm text-[#2A1810]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1">
                  {lang === 'ur' ? 'پسندیدہ کافی / شیک' : 'Favorite Drink'}
                </label>
                <input
                  type="text"
                  value={form.favoriteDrink}
                  onChange={(e) => setForm({ ...form, favoriteDrink: e.target.value })}
                  placeholder="Belgian Dark Chocolate Shake"
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-sm text-[#2A1810]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1">
                  {lang === 'ur' ? 'مرچ مصالحہ ترجیح' : 'Spice Preference'}
                </label>
                <select
                  value={form.spicePreference}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      spicePreference: e.target.value as UserProfile['spicePreference'],
                    })
                  }
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-sm text-[#2A1810]"
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="spicy">Spicy</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#592B15] hover:bg-[#3A1B0D] text-[#FBF3E6] text-sm font-semibold transition-colors"
            >
              {copy.saveProfile}
            </button>
          </form>

          {/* Right Column: Favorites + Vault Inspector */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/60 p-6 space-y-3">
              <h2 className="text-base font-bold text-[#3A1B0D]">{copy.favoritesTitle}</h2>
              {favoriteItems.length === 0 ? (
                <p className="text-xs text-[#6B4A31]">
                  {lang === 'ur'
                    ? 'ابھی کوئی پسندیدہ ڈش محفوظ نہیں کی گئی۔'
                    : 'Tap the heart icon on any menu item to save favorites here.'}
                </p>
              ) : (
                <div className="divide-y divide-[#C9A472]/35">
                  {favoriteItems.map((item) => (
                    <div
                      key={item.id}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#2A1810]">
                          {lang === 'ur' ? item.name.ur : item.name.en}
                        </p>
                        <p className="text-xs text-[#6B4A31] tabular-nums">
                          PKR {item.pricePkr.toLocaleString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#592B15] text-[#FBF3E6] text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{lang === 'ur' ? 'بیگ' : 'Add'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* E2E Encryption Vault */}
            <div className="rounded-2xl bg-[#3E1A0B] text-[#FBF3E6] p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Lock className="w-4 h-4 text-[#DFC296]" />
                <span>{copy.vaultInspectorTitle}</span>
              </div>
              <p className="text-xs text-[#DFC296] leading-relaxed">
                {lang === 'ur'
                  ? 'آپ کا فون نمبر، پتہ، آرڈرز اور بکنگز آپ کے براؤزر میں Web Crypto AES-GCM 256-bit کلید کے ذریعے محفوظ ہیں۔'
                  : 'Your phone number, delivery address, orders, and table reservations are encrypted locally in your browser using Web Crypto AES-GCM-256.'}
              </p>
              <div className="rounded-lg bg-black/30 p-3 font-mono text-[11px] text-[#E9D1AB] break-all">
                {vaultCipherPreview || 'AES-GCM-256 · Ready for local profile encryption'}
              </div>
              <button
                type="button"
                onClick={onClearVault}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#7B1E14] hover:bg-[#962519] text-white text-xs font-semibold transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{copy.clearVault}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Order & Booking History Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/50 p-6 space-y-3">
            <h2 className="text-base font-bold text-[#3A1B0D]">{copy.orderHistoryTitle}</h2>
            {orders.length === 0 ? (
              <p className="text-xs text-[#6B4A31]">
                {lang === 'ur' ? 'ابھی کوئی سابقہ آرڈر نہیں ہے۔' : 'No completed orders yet.'}
              </p>
            ) : (
              <div className="space-y-2.5">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-xl bg-[#FBF3E6] border border-[#C9A472]/40 p-3 text-xs flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-[#2A1810] tabular-nums">{ord.id}</p>
                      <p className="text-[#6B4A31]">
                        {ord.items.length} items · {ord.stage.replace(/_/g, ' ')}
                      </p>
                    </div>
                    <span className="font-bold text-[#3A1B0D] tabular-nums">
                      PKR {ord.totalPkr.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/50 p-6 space-y-3">
            <h2 className="text-base font-bold text-[#3A1B0D]">{copy.bookingHistoryTitle}</h2>
            {bookings.length === 0 ? (
              <p className="text-xs text-[#6B4A31]">
                {lang === 'ur' ? 'ابھی کوئی بکنگ نہیں ہے۔' : 'No table bookings yet.'}
              </p>
            ) : (
              <div className="space-y-2.5">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl bg-[#FBF3E6] border border-[#C9A472]/40 p-3 text-xs flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-[#2A1810] tabular-nums">
                        {b.date} · {b.timeSlot}
                      </p>
                      <p className="text-[#6B4A31]">
                        {b.guests} guests · {b.seatingArea}
                      </p>
                    </div>
                    <span className="font-semibold text-[#592B15] tabular-nums">{b.id}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
