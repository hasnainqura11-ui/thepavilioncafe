import React, { useEffect, useState } from 'react';
import { WifiOff, X } from 'lucide-react';
import { BestSellersCarousel } from './components/BestSellersCarousel';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { CategoryStrip } from './components/CategoryStrip';
import { ChatSupportWidget } from './components/ChatSupportWidget';
import { DailyMenuAndStorySection } from './components/DailyMenuAndStorySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuPage } from './components/MenuPage';
import { OlivePromoBanner } from './components/OlivePromoBanner';
import { OrderTrackingSection } from './components/OrderTrackingSection';
import { PrintableQrModal } from './components/PrintableQrModal';
import { ProfileDashboard } from './components/ProfileDashboard';
import { ReviewsSection } from './components/ReviewsSection';
import { TableBookingSection } from './components/TableBookingSection';
import { TopBar } from './components/TopBar';
import { INITIAL_REVIEWS } from './data/cafeData';
import { UI_COPY } from './data/translations';
import { useOnlineStatus, usePushAlerts, usePWAInstall } from './hooks/useAppHooks';
import {
  isSoundEnabled,
  playAddToBagSound,
  playMenuClick,
  playSuccessBell,
  setSoundEnabled,
} from './utils/soundEffects';
import {
  CafeOrder,
  CartItem,
  CustomerReview,
  Language,
  MenuCategoryId,
  MenuItem,
  OrderStage,
  PageView,
  PaymentMethod,
  TableBooking,
  UserProfile,
} from './types/cafe';
import {
  clearAllEncryptedVault,
  loadEncryptedItem,
  saveEncryptedItem,
} from './utils/cryptoVault';

const STORAGE_KEYS = {
  profile: 'pavilion_encrypted_profile_v1',
  orders: 'pavilion_encrypted_orders_v1',
  bookings: 'pavilion_encrypted_bookings_v1',
  reviews: 'pavilion_reviews_v1',
  lang: 'pavilion_lang_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  favoriteDrink: 'Belgian Dark Chocolate Shake',
  spicePreference: 'medium',
  seatingPreference: 'outdoor',
  notificationsEnabled: false,
  favoriteItemIds: ['pav-signature-burger', 'belgian-choco-shake'],
};

const STAGE_SEQUENCE: OrderStage[] = [
  'placed',
  'preparing',
  'quality_check',
  'out_for_delivery',
  'delivered',
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'ur' ? 'ur' : 'en';
  });
  const [activeView, setActiveView] = useState<PageView>('home');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dailyOnly, setDailyOnly] = useState(false);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [activeTable, setActiveTable] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [orders, setOrders] = useState<CafeOrder[]>([]);
  const [bookings, setBookings] = useState<TableBooking[]>([]);
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);

  // Support scanning printed QR code URLs like /?view=menu&daily=1&table=Table+01
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    const dailyParam = params.get('daily');
    const tableParam = params.get('table');
    if (viewParam === 'menu') {
      setActiveView('menu');
    } else if (viewParam === 'booking') {
      setActiveView('booking');
    }
    if (dailyParam === '1') {
      setDailyOnly(true);
    }
    if (tableParam) {
      setActiveTable(tableParam);
    }
  }, []);

  const isOnline = useOnlineStatus();
  const { canInstall, installApp } = usePWAInstall();
  const { permission, toasts, dismissToast, notify, requestPushPermission } = usePushAlerts();

  // Apply RTL/LTR and document language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang]);

  // Hydrate encrypted local data on mount
  useEffect(() => {
    (async () => {
      const [loadedProfile, loadedOrders, loadedBookings] = await Promise.all([
        loadEncryptedItem<UserProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE),
        loadEncryptedItem<CafeOrder[]>(STORAGE_KEYS.orders, []),
        loadEncryptedItem<TableBooking[]>(STORAGE_KEYS.bookings, []),
      ]);
      setProfile(loadedProfile);
      setOrders(loadedOrders);
      setBookings(loadedBookings);

      const savedReviews = localStorage.getItem(STORAGE_KEYS.reviews);
      if (savedReviews) {
        try {
          setReviews(JSON.parse(savedReviews));
        } catch {
          // ignore
        }
      }
    })();
  }, []);

  // Sync queued offline bookings/orders when connection returns
  useEffect(() => {
    if (!isOnline) return;
    const hasPendingBookings = bookings.some((b) => b.status === 'pending_sync');
    const hasPendingOrders = orders.some((o) => o.syncedOffline === false);

    if (hasPendingBookings) {
      const syncedBookings = bookings.map((b) => ({
        ...b,
        status: 'confirmed' as const,
      }));
      setBookings(syncedBookings);
      saveEncryptedItem(STORAGE_KEYS.bookings, syncedBookings);
    }

    if (hasPendingOrders) {
      const syncedOrders = orders.map((o) => ({ ...o, syncedOffline: true }));
      setOrders(syncedOrders);
      saveEncryptedItem(STORAGE_KEYS.orders, syncedOrders);
    }

    if (hasPendingBookings || hasPendingOrders) {
      notify(
        'The Pavilion Cafe',
        UI_COPY[lang].utility.onlineSynced,
        'success'
      );
    }
  }, [isOnline, bookings, orders, lang, notify]);

  const navigateTo = (view: PageView, sectionId?: string) => {
    setActiveView(view);
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (item: MenuItem) => {
    playAddToBagSound();
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    notify(
      lang === 'ur' ? item.name.ur : item.name.en,
      lang === 'ur' ? 'آرڈر بیگ میں شامل ہو گیا۔' : 'Added to your order bag.',
      'success'
    );
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) {
      playMenuClick();
    }
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.item.id === id ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== id));
  };

  const handleToggleFavorite = async (id: string) => {
    const exists = profile.favoriteItemIds.includes(id);
    const nextFavorites = exists
      ? profile.favoriteItemIds.filter((f) => f !== id)
      : [...profile.favoriteItemIds, id];
    const nextProfile = { ...profile, favoriteItemIds: nextFavorites };
    setProfile(nextProfile);
    await saveEncryptedItem(STORAGE_KEYS.profile, nextProfile);
  };

  const handleSaveProfile = async (next: UserProfile) => {
    setProfile(next);
    await saveEncryptedItem(STORAGE_KEYS.profile, next);
  };

  const handlePlaceOrder = (payload: {
    deliveryType: CafeOrder['deliveryType'];
    paymentMethod: PaymentMethod;
    paymentLast4?: string;
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
  }): CafeOrder => {
    const subtotal = cart.reduce((sum, ci) => sum + ci.item.pricePkr * ci.quantity, 0);
    const deliveryFee = payload.deliveryType === 'delivery' ? 150 : 0;

    const newOrder: CafeOrder = {
      id: `PAV-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      items: cart.map((ci) => ({
        id: ci.item.id,
        nameEn: ci.item.name.en,
        nameUr: ci.item.name.ur,
        quantity: ci.quantity,
        pricePkr: ci.item.pricePkr,
      })),
      totalPkr: subtotal + deliveryFee,
      deliveryType: payload.deliveryType,
      paymentMethod: payload.paymentMethod,
      paymentLast4: payload.paymentLast4,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      deliveryAddress: payload.deliveryAddress,
      stage: 'placed',
      estimatedMinutes: 25,
      syncedOffline: isOnline,
    };

    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    saveEncryptedItem(STORAGE_KEYS.orders, nextOrders);

    // Save contact details into encrypted profile if blank
    const updatedProfile: UserProfile = {
      ...profile,
      fullName: profile.fullName || payload.customerName,
      phone: profile.phone || payload.customerPhone,
      address:
        payload.deliveryType === 'delivery'
          ? payload.deliveryAddress
          : profile.address,
    };
    setProfile(updatedProfile);
    saveEncryptedItem(STORAGE_KEYS.profile, updatedProfile);

    setCart([]);
    setCartOpen(false);
    setActiveView('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    playSuccessBell();

    notify(
      `Order ${newOrder.id} Confirmed`,
      lang === 'ur'
        ? 'آپ کا آرڈر کچن میں موصول ہو گیا ہے۔'
        : 'Your order is confirmed and live tracking is active.',
      'success'
    );

    return newOrder;
  };

  const handleAdvanceOrderStage = (orderId: string) => {
    playMenuClick();
    const nextOrders = orders.map((ord) => {
      if (ord.id !== orderId) return ord;
      const idx = STAGE_SEQUENCE.indexOf(ord.stage);
      const nextStage = STAGE_SEQUENCE[Math.min(STAGE_SEQUENCE.length - 1, idx + 1)];
      const nextEta = Math.max(0, ord.estimatedMinutes - 7);
      notify(
        `Order ${ord.id}`,
        UI_COPY[lang].trackingPage.stages[nextStage],
        'info'
      );
      return { ...ord, stage: nextStage, estimatedMinutes: nextEta };
    });
    setOrders(nextOrders);
    saveEncryptedItem(STORAGE_KEYS.orders, nextOrders);
  };

  const handleCreateBooking = (
    payload: Omit<TableBooking, 'id' | 'createdAt' | 'status'>
  ): TableBooking => {
    playSuccessBell();
    const created: TableBooking = {
      ...payload,
      id: `TBL-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: isOnline ? 'confirmed' : 'pending_sync',
    };
    const nextBookings = [created, ...bookings];
    setBookings(nextBookings);
    saveEncryptedItem(STORAGE_KEYS.bookings, nextBookings);

    notify(
      `Table ${created.id}`,
      `${created.date} · ${created.timeSlot} (${created.guests} guests)`,
      'success'
    );
    return created;
  };

  const handleAddReview = (payload: Omit<CustomerReview, 'id' | 'date'>) => {
    const created: CustomerReview = {
      ...payload,
      id: `rev-${Date.now()}`,
      date: lang === 'ur' ? 'ابھی' : 'Just now',
    };
    const nextReviews = [created, ...reviews];
    setReviews(nextReviews);
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(nextReviews));
    notify('Review Published', 'Thank you for rating The Pavilion Cafe!', 'success');
  };

  const handleClearVault = () => {
    clearAllEncryptedVault([
      STORAGE_KEYS.profile,
      STORAGE_KEYS.orders,
      STORAGE_KEYS.bookings,
    ]);
    setProfile(DEFAULT_PROFILE);
    setOrders([]);
    setBookings([]);
    notify('Vault Cleared', 'All encrypted local data has been erased.', 'warning');
  };

  const totalBagCount = cart.reduce((sum, ci) => sum + ci.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#EAD4B2] text-[#2A1810]">
      <TopBar
        lang={lang}
        activeView={activeView}
        onNavigate={navigateTo}
        cartCount={totalBagCount}
      />

      {!isOnline && (
        <div className="bg-[#4B220F] text-[#F3E2C5] px-4 py-2 text-xs font-medium flex items-center justify-center gap-2">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>{UI_COPY[lang].utility.offlineBanner}</span>
        </div>
      )}

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroSection
              lang={lang}
              onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ur' : 'en'))}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSearchSubmit={() => {
                setDailyOnly(false);
                navigateTo('menu');
              }}
              onOpenCart={() => setCartOpen(true)}
              cartCount={totalBagCount}
              onNavigate={navigateTo}
              onOpenDailyMenu={() => {
                setDailyOnly(true);
                setSelectedCategory('all');
                navigateTo('menu');
              }}
              onOpenQrStudio={() => setQrOpen(true)}
              soundOn={soundOn}
              onToggleSound={handleToggleSound}
              canInstall={canInstall}
              onInstallApp={installApp}
            />

            <CategoryStrip
              lang={lang}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setDailyOnly(false);
                navigateTo('menu');
              }}
            />

            <BestSellersCarousel
              lang={lang}
              onAddToCart={handleAddToCart}
              onViewFullMenu={() => {
                setDailyOnly(false);
                navigateTo('menu');
              }}
              favoriteIds={profile.favoriteItemIds}
              onToggleFavorite={handleToggleFavorite}
            />

            <DailyMenuAndStorySection
              lang={lang}
              onAddToCart={handleAddToCart}
              onBookTable={() => navigateTo('booking')}
            />

            <OlivePromoBanner
              lang={lang}
              onBookTable={() => navigateTo('booking')}
            />

            <ReviewsSection
              lang={lang}
              reviews={reviews}
              onAddReview={handleAddReview}
            />
          </>
        )}

        {activeView === 'menu' && (
          <MenuPage
            lang={lang}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            dailyOnly={dailyOnly}
            onToggleDailyOnly={setDailyOnly}
            onAddToCart={handleAddToCart}
            favoriteIds={profile.favoriteItemIds}
            onToggleFavorite={handleToggleFavorite}
            onOpenQrStudio={() => setQrOpen(true)}
            activeTable={activeTable}
          />
        )}

        {activeView === 'booking' && (
          <TableBookingSection
            lang={lang}
            defaultName={profile.fullName}
            defaultPhone={profile.phone}
            bookings={bookings}
            isOnline={isOnline}
            onCreateBooking={handleCreateBooking}
          />
        )}

        {activeView === 'tracking' && (
          <OrderTrackingSection
            lang={lang}
            orders={orders}
            onAdvanceOrderStage={handleAdvanceOrderStage}
            onBrowseMenu={() => navigateTo('menu')}
            pushPermission={permission}
            onRequestPush={requestPushPermission}
          />
        )}

        {activeView === 'profile' && (
          <ProfileDashboard
            lang={lang}
            profile={profile}
            onSaveProfile={handleSaveProfile}
            orders={orders}
            bookings={bookings}
            onAddToCart={handleAddToCart}
            onClearVault={handleClearVault}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigate={(view) => navigateTo(view)}
        onOpenQrStudio={() => setQrOpen(true)}
      />

      <CartCheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        lang={lang}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        profile={profile}
        onPlaceOrder={handlePlaceOrder}
      />

      <PrintableQrModal
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
        lang={lang}
      />

      <ChatSupportWidget lang={lang} />

      {/* Toast Notification Stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-4 left-4 z-50 space-y-2 max-w-xs">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="rounded-xl bg-[#3A1B0D] text-[#FBF3E6] px-4 py-3 shadow-lg flex items-start justify-between gap-3 text-xs border border-[#A86234]/40"
            >
              <div>
                <p className="font-bold text-[#F3E2C5]">{toast.title}</p>
                <p className="mt-0.5 text-[#E9D1AB]">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-[#DFC296] hover:text-white shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
