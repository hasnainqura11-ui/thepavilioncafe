export type Language = 'en' | 'ur';

export type PageView = 'home' | 'menu' | 'booking' | 'tracking' | 'profile';

export type MenuCategoryId =
  | 'all'
  | 'burgers'
  | 'wraps'
  | 'wings'
  | 'sandwiches'
  | 'rice'
  | 'fries'
  | 'shakes'
  | 'coffee-tea'
  | 'desserts';

export interface BilingualText {
  en: string;
  ur: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  name: BilingualText;
  description: BilingualText;
  pricePkr: number;
  image?: string;
  accentTone?: 'light' | 'espresso';
  isBestSeller?: boolean;
  isDailySpecial?: boolean;
  mealWindow?: 'lunch-dinner' | 'evening';
  prepMinutes: number;
  spiceLevel?: 'mild' | 'medium' | 'spicy';
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export type OrderStage =
  | 'placed'
  | 'preparing'
  | 'quality_check'
  | 'out_for_delivery'
  | 'delivered';

export type PaymentMethod = 'cod' | 'jazzcash' | 'easypaisa' | 'card';

export interface CafeOrder {
  id: string;
  createdAt: string;
  items: {
    id: string;
    nameEn: string;
    nameUr: string;
    quantity: number;
    pricePkr: number;
  }[];
  totalPkr: number;
  deliveryType: 'delivery' | 'dine-in' | 'takeaway';
  paymentMethod: PaymentMethod;
  paymentLast4?: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  stage: OrderStage;
  estimatedMinutes: number;
  syncedOffline?: boolean;
}

export type SeatingArea = 'outdoor' | 'family-indoor' | 'sports-view';

export interface TableBooking {
  id: string;
  createdAt: string;
  guestName: string;
  guestPhone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingArea: SeatingArea;
  occasionNote: string;
  status: 'confirmed' | 'pending_sync';
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  category: string;
  comment: string;
  date: string;
  verifiedGuest?: boolean;
}

export interface UserProfile {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  favoriteDrink: string;
  spicePreference: 'mild' | 'medium' | 'spicy';
  seatingPreference: SeatingArea;
  notificationsEnabled: boolean;
  favoriteItemIds: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'concierge';
  text: string;
  timestamp: string;
}

export interface ToastAlert {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}
