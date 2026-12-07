import { CustomerReview, MenuCategoryId, MenuItem } from '../types/cafe';

export const CAFE_INFO = {
  name: 'The Pavilion Cafe',
  nameUr: 'دی پویلین کیفے',
  addressEn: 'CBG Sports Complex, opposite Muhammadi Masjid, Phase II Cantt, Gujranwala (DOHS Phase 2)',
  addressUr: 'سی بی جی اسپورٹس کمپلیکس، بالمقابل محمدی مسجد، فیز II کینٹ، گوجرانوالہ (DOHS فیز 2)',
  whatsappNumber: '923398887876',
  whatsappDisplay: '+92 339 8887876',
  phoneHref: 'tel:+92553867876',
  phoneDisplay: '(055) 3867876',
  facebookUrl: 'https://www.facebook.com/ThePavilionCafe.Cantt/?locale=en_US',
  rating: 4.2,
  reviewCount: 213,
  timingEn: 'Daily 4:30 PM – 1:00 AM',
  timingUr: 'روزانہ شام 4:30 تا رات 1:00 بجے',
  logoPath: '/assets/aistudio/914280537_1781411463991017_7572622427410900638_n_dab5d4ff.jpg',
};

export const CAFE_IMAGES = {
  heroCoffee: '/src/assets/images/hero_pavilion_coffee_1796643298268.jpg',
  chocolateShake: '/src/assets/images/menu_chocolate_shake_1796643298986.jpg',
  pavilionBurger: '/src/assets/images/menu_pavilion_burger_1796643298794.jpg',
  specialBiryani: '/src/assets/images/menu_special_biryani_1796643299703.jpg',
  wingsWraps: '/src/assets/images/menu_wings_wraps_1796643298706.jpg',
  outdoorAmbience: '/src/assets/images/cafe_outdoor_ambience_1796643300912.jpg',
};

export const CATEGORY_STRIP_CARDS: {
  id: MenuCategoryId;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
}[] = [
  {
    id: 'burgers',
    titleEn: 'Burgers & Sandwiches',
    titleUr: 'برگرز اور سینڈوچز',
    subtitleEn: 'Chargrilled & Crispy',
    subtitleUr: 'چارگرلڈ اور کرسپی',
  },
  {
    id: 'wraps',
    titleEn: 'Wraps & Wings',
    titleUr: 'ریپس اور ونگز',
    subtitleEn: 'Smoky Glazes',
    subtitleUr: 'اسموکی فلیورز',
  },
  {
    id: 'rice',
    titleEn: 'Biryani & Pulao',
    titleUr: 'بریانی اور پلاؤ',
    subtitleEn: 'Signature Special Rice',
    subtitleUr: 'اسپیشل رائس بولز',
  },
  {
    id: 'shakes',
    titleEn: 'Shakes & Coffee',
    titleUr: 'شیکس اور کافی',
    subtitleEn: 'Belgian Chocolate & Espresso',
    subtitleUr: 'بیلجین چاکلیٹ اور ایسپریسو',
  },
  {
    id: 'fries',
    titleEn: 'Loaded Fries & Desserts',
    titleUr: 'لوڈڈ فرائز اور میٹھا',
    subtitleEn: 'Shareable Plates',
    subtitleUr: 'شیئر ایبل پلیٹرز',
  },
];

export const ALL_CATEGORIES: {
  id: MenuCategoryId;
  en: string;
  ur: string;
}[] = [
  { id: 'all', en: 'All Menu', ur: 'مکمل مینیو' },
  { id: 'burgers', en: 'Burgers', ur: 'برگرز' },
  { id: 'wraps', en: 'Wraps', ur: 'ریپس' },
  { id: 'wings', en: 'Wings', ur: 'ونگز' },
  { id: 'sandwiches', en: 'Sandwiches', ur: 'سینڈوچز' },
  { id: 'rice', en: 'Biryani & Pulao', ur: 'بریانی اور پلاؤ' },
  { id: 'fries', en: 'Loaded Fries', ur: 'لوڈڈ فرائز' },
  { id: 'shakes', en: 'Shakes & Choco', ur: 'شیکس اور چاکلیٹ' },
  { id: 'coffee-tea', en: 'Tea & Coffee', ur: 'چائے اور کافی' },
  { id: 'desserts', en: 'Desserts', ur: 'ڈیزرٹس' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Best sellers featured in carousel
  {
    id: 'pav-signature-burger',
    category: 'burgers',
    name: { en: 'Pavilion Double Smash Burger', ur: 'پویلین ڈبل سمیش برگر' },
    description: {
      en: 'Double prime beef & crispy fillet, aged cheddar, smoky pavilion glaze, brioche bun.',
      ur: 'ڈبل بیف اور کرسپی فلیٹ، ایجڈ چیڈر چیز، اسموکی پویلین ساس اور بریانش بن۔',
    },
    pricePkr: 1150,
    image: CAFE_IMAGES.pavilionBurger,
    accentTone: 'light',
    isBestSeller: true,
    isDailySpecial: true,
    mealWindow: 'lunch-dinner',
    prepMinutes: 18,
    spiceLevel: 'medium',
  },
  {
    id: 'belgian-choco-shake',
    category: 'shakes',
    name: { en: 'Belgian Dark Chocolate Shake', ur: 'بیلجین ڈارک چاکلیٹ شیک' },
    description: {
      en: 'Velvety Belgian cocoa gelato blended thick with dark chocolate fudge & cocoa curls.',
      ur: 'خالص بیلجین کوکو آئس کریم، ڈارک چاکلیٹ فج اور وہپڈ کریم کے ساتھ۔',
    },
    pricePkr: 690,
    image: CAFE_IMAGES.chocolateShake,
    accentTone: 'espresso',
    isBestSeller: true,
    isDailySpecial: true,
    mealWindow: 'evening',
    prepMinutes: 8,
  },
  {
    id: 'pav-special-biryani',
    category: 'rice',
    name: { en: 'Pavilion Saffron Chicken Biryani', ur: 'پویلین اسپیشل زعفرانی چکن بریانی' },
    description: {
      en: 'Long-grain aged basmati steamed with saffron, caramelized onions & mint raita.',
      ur: 'خوشبودار باسمتی چاول، زعفران، بھنی پیاز اور پودینے کے رائتے کے ساتھ۔',
    },
    pricePkr: 850,
    image: CAFE_IMAGES.specialBiryani,
    accentTone: 'light',
    isBestSeller: true,
    isDailySpecial: true,
    mealWindow: 'lunch-dinner',
    prepMinutes: 15,
    spiceLevel: 'medium',
  },
  {
    id: 'honey-bbq-wings',
    category: 'wings',
    name: { en: 'Honey BBQ Wings & Wrap Platter', ur: 'ہنی بی بی کیو ونگز اور ریپ پلیٹر' },
    description: {
      en: '8 glazed honey-hickory wings paired with smoky grilled tortilla wrap & garlic dip.',
      ur: 'آٹھ گلیزڈ ہنی بی بی کیو ونگز، گرلڈ ٹورٹیلا ریپ اور گارلک ڈپ کے ساتھ۔',
    },
    pricePkr: 1290,
    image: CAFE_IMAGES.wingsWraps,
    accentTone: 'light',
    isBestSeller: true,
    isDailySpecial: true,
    mealWindow: 'lunch-dinner',
    prepMinutes: 16,
    spiceLevel: 'medium',
  },
  // Additional Burgers
  {
    id: 'crunch-zinger-burger',
    category: 'burgers',
    name: { en: 'Cantt Crispy Zinger Burger', ur: 'کینٹ کرسپی زنگر برگر' },
    description: {
      en: 'Golden buttermilk thigh fillet, house chipotle mayo, crisp iceberg, toasted sesame bun.',
      ur: 'گولڈن کرسپی چکن فلیٹ، چپوٹلے میو، تازہ آئس برگ اور تل والا بن۔',
    },
    pricePkr: 790,
    image: CAFE_IMAGES.pavilionBurger,
    prepMinutes: 15,
    spiceLevel: 'medium',
  },
  {
    id: 'peri-grilled-burger',
    category: 'burgers',
    name: { en: 'Chargrilled Peri-Peri Chicken Burger', ur: 'چارگرلڈ پیری پیری چکن برگر' },
    description: {
      en: 'Flame-grilled herb chicken breast, jalapeno relish, melted mozzarella.',
      ur: 'فلیم گرلڈ چکن، جالاپینو ریلش اور پگھلی ہوئی موزریلا چیز۔',
    },
    pricePkr: 890,
    prepMinutes: 16,
    spiceLevel: 'spicy',
  },
  // Wraps
  {
    id: 'smoky-tortilla-wrap',
    category: 'wraps',
    name: { en: 'Smoky Chicken Tortilla Wrap', ur: 'اسموکی چکن ٹورٹیلا ریپ' },
    description: {
      en: 'Chargrilled chicken strips, roasted peppers, cheddar & smoky garlic sauce in warm tortilla.',
      ur: 'گرلڈ چکن اسٹرپس، شملہ مرچ، چیڈر چیز اور اسموکی گارلک ساس۔',
    },
    pricePkr: 720,
    image: CAFE_IMAGES.wingsWraps,
    isDailySpecial: true,
    mealWindow: 'lunch-dinner',
    prepMinutes: 12,
    spiceLevel: 'mild',
  },
  {
    id: 'zinger-shawarma-wrap',
    category: 'wraps',
    name: { en: 'Crispy Zinger Arabic Wrap', ur: 'کرسپی زنگر عریبک ریپ' },
    description: {
      en: 'Crunchy zinger strips, pickled cucumber, fries & toum garlic sauce.',
      ur: 'کرسپی زنگر، پکلز، فرائز اور عربی گارلک ساس۔',
    },
    pricePkr: 760,
    prepMinutes: 12,
    spiceLevel: 'medium',
  },
  // Wings
  {
    id: 'fiery-buffalo-wings',
    category: 'wings',
    name: { en: 'Fiery Buffalo Wings (8 pcs)', ur: 'فائری بفیلو ونگز (8 عدد)' },
    description: {
      en: 'Crispy wings tossed in tangy cayenne butter glaze with cool ranch dip.',
      ur: 'کرسپی ونگز تیکھے بفیلو بٹر گلیز اور کول رینچ ڈپ کے ساتھ۔',
    },
    pricePkr: 880,
    image: CAFE_IMAGES.wingsWraps,
    prepMinutes: 14,
    spiceLevel: 'spicy',
  },
  // Sandwiches
  {
    id: 'club-pavilion-sandwich',
    category: 'sandwiches',
    name: { en: 'Club Pavilion Triple-Decker', ur: 'کلب پویلین ٹرپل ڈیکر سینڈوچ' },
    description: {
      en: 'Three toasted layers with pulled roast chicken, fried egg, turkey slice & house fries.',
      ur: 'تین تہوں والا ٹوسٹڈ کلب سینڈوچ روسٹ چکن، فرائیڈ انڈے اور فرائز کے ساتھ۔',
    },
    pricePkr: 950,
    isDailySpecial: true,
    mealWindow: 'lunch-dinner',
    prepMinutes: 14,
    spiceLevel: 'mild',
  },
  {
    id: 'fajita-panini-melt',
    category: 'sandwiches',
    name: { en: 'Grilled Fajita Panini Melt', ur: 'گرلڈ فجیتا پینینی میلٹ' },
    description: {
      en: 'Pressed artisan panini with spiced fajita chicken, olives & double cheddar.',
      ur: 'کرسپی پینینی بریڈ فجیتا چکن، زیتون اور ڈبل چیڈر چیز کے ساتھ۔',
    },
    pricePkr: 840,
    prepMinutes: 13,
    spiceLevel: 'medium',
  },
  // Rice: Biryani, Pulao & Special Rice
  {
    id: 'mutton-yakhni-pulao',
    category: 'rice',
    name: { en: 'Cantt Mutton Yakhni Pulao', ur: 'کینٹ مٹن یخنی پلاؤ' },
    description: {
      en: 'Tender slow-braised mutton cooked in aromatic bone broth basmati with shami kabab.',
      ur: 'نرم مٹن یخنی میں پکا ہوا خوشبودار پلاؤ، شامی کباب اور چٹنی کے ساتھ۔',
    },
    pricePkr: 1350,
    image: CAFE_IMAGES.specialBiryani,
    isDailySpecial: true,
    mealWindow: 'lunch-dinner',
    prepMinutes: 20,
    spiceLevel: 'mild',
  },
  {
    id: 'pavilion-special-rice-bowl',
    category: 'rice',
    name: { en: 'Pavilion Special Garlic Fried Rice Bowl', ur: 'پویلین اسپیشل گارلک فرائیڈ رائس بول' },
    description: {
      en: 'Wok-tossed egg & herb rice crowned with glazed chicken manchurian & sesame.',
      ur: 'انڈے اور لہسن والے فرائیڈ رائس، چکن منچورین اور تل کے ساتھ۔',
    },
    pricePkr: 980,
    prepMinutes: 16,
    spiceLevel: 'medium',
  },
  // Loaded Fries
  {
    id: 'jalapeno-loaded-fries',
    category: 'fries',
    name: { en: 'Jalapeño Cheese Loaded Fries', ur: 'جالاپینو چیز لوڈڈ فرائز' },
    description: {
      en: 'Hand-cut crispy fries drenched in warm cheddar sauce, grilled chicken bits & jalapeños.',
      ur: 'کرسپی فرائز گرم چیڈر چیز ساس، گرلڈ چکن اور جالاپینوز کے ساتھ۔',
    },
    pricePkr: 690,
    image: CAFE_IMAGES.pavilionBurger,
    isDailySpecial: true,
    mealWindow: 'evening',
    prepMinutes: 10,
    spiceLevel: 'medium',
  },
  {
    id: 'pizza-fries-deluxe',
    category: 'fries',
    name: { en: 'Pavilion Pizza Fries Deluxe', ur: 'پویلین پیزا فرائز ڈیلکس' },
    description: {
      en: 'Oven-baked fries layered with marinara, pepperoni, black olives & stretched mozzarella.',
      ur: 'اوون بیکڈ فرائز مرینارا ساس، پیپرونی، زیتون اور موزریلا چیز کے ساتھ۔',
    },
    pricePkr: 780,
    prepMinutes: 12,
    spiceLevel: 'mild',
  },
  // Shakes & Chocolate Shakes
  {
    id: 'oreo-fudge-shake',
    category: 'shakes',
    name: { en: 'Oreo Crumble Chocolate Shake', ur: 'اوریو کرمبل چاکلیٹ شیک' },
    description: {
      en: 'Crushed Oreo cookies spun with dark chocolate syrup & chilled cream.',
      ur: 'اوریو بسکٹ، ڈارک چاکلیٹ سیرپ اور ٹھنڈی کریم کا گاڑھا شیک۔',
    },
    pricePkr: 620,
    image: CAFE_IMAGES.chocolateShake,
    prepMinutes: 7,
  },
  {
    id: 'lotus-biscoff-shake',
    category: 'shakes',
    name: { en: 'Caramelized Lotus Biscoff Shake', ur: 'کیراملائزڈ لوٹس بسکوف شیک' },
    description: {
      en: 'Authentic Biscoff cookie butter shake rimmed with warm caramel & biscuit crumble.',
      ur: 'خالص لوٹس بسکوف بٹر شیک کیرامل اور کرسپی بسکٹ کرمبل کے ساتھ۔',
    },
    pricePkr: 740,
    prepMinutes: 8,
  },
  // Tea & Coffee
  {
    id: 'pavilion-iced-caramel-latte',
    category: 'coffee-tea',
    name: { en: 'Signature Iced Caramel Latte', ur: 'سگنیچر آئسڈ کیرامل لاٹے' },
    description: {
      en: 'Double-shot 100% Arabica espresso poured over chilled milk & toasted caramel.',
      ur: 'ڈبل شاٹ عریبیکا ایسپریسو ٹھنڈے دودھ اور کیرامل کے ساتھ۔',
    },
    pricePkr: 590,
    image: CAFE_IMAGES.heroCoffee,
    isDailySpecial: true,
    mealWindow: 'evening',
    prepMinutes: 6,
  },
  {
    id: 'artisan-cappuccino',
    category: 'coffee-tea',
    name: { en: 'Roasted Arabica Cappuccino', ur: 'روسٹڈ عریبیکا کیپوچینو' },
    description: {
      en: 'Velvety microfoam over freshly extracted medium-dark roast espresso.',
      ur: 'تازہ پسی ہوئی عریبیکا کافی اور مخملی دودھ کی جھاگ۔',
    },
    pricePkr: 540,
    image: CAFE_IMAGES.outdoorAmbience,
    prepMinutes: 6,
  },
  {
    id: 'cardamom-karak-chai',
    category: 'coffee-tea',
    name: { en: 'Special Elaichi Karak Chai', ur: 'اسپیشل الائچی کڑک چائے' },
    description: {
      en: 'Slow-simmered whole milk tea infused with crushed green cardamom.',
      ur: 'سبز الائچی کے ساتھ دھیمی آنچ پر پکی ہوئی خاص کڑک دودھ پتی۔',
    },
    pricePkr: 280,
    isDailySpecial: true,
    mealWindow: 'evening',
    prepMinutes: 7,
  },
  // Desserts
  {
    id: 'molten-lava-gelato',
    category: 'desserts',
    name: { en: 'Warm Molten Lava Cake & Gelato', ur: 'گرم مولٹن لاوا کیک اور آئس کریم' },
    description: {
      en: 'Freshly baked dark chocolate sponge with flowing ganache center & vanilla bean scoop.',
      ur: 'تازہ بیکڈ ڈارک چاکلیٹ کیک پگھلتی ہوئی چاکلیٹ اور ونیلا اسکوپ کے ساتھ۔',
    },
    pricePkr: 790,
    isDailySpecial: true,
    mealWindow: 'evening',
    prepMinutes: 12,
  },
  {
    id: 'classic-tiramisu-cup',
    category: 'desserts',
    name: { en: 'Espresso Mascarpone Tiramisu', ur: 'ایسپریسو ماسکارپون تیرامیسو' },
    description: {
      en: 'Espresso-soaked ladyfingers layered with whipped mascarpone & Dutch cocoa.',
      ur: 'ایسپریسو میں بھیگے لیڈی فنگر بسکٹ اور ڈچ کوکو کریم۔',
    },
    pricePkr: 680,
    prepMinutes: 5,
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Hamza Tariq',
    location: 'Phase II Cantt, Gujranwala',
    rating: 5,
    category: 'Outdoor Seating & Coffee',
    comment:
      'Best evening hangout opposite Muhammadi Masjid in CBG Sports Complex. Their Belgian chocolate shake and double smash burger never miss, and the outdoor lights feel truly upscale.',
    date: '2 days ago',
    verifiedGuest: true,
  },
  {
    id: 'rev-2',
    author: 'Ayesha & Usman Malik',
    location: 'DOHS Phase 2, Gujranwala',
    rating: 4,
    category: 'Family Dinner & Biryani',
    comment:
      'Took our whole family for dinner around 8 PM. Saffron Chicken Biryani and Honey BBQ Wings arrived piping hot. Very comfortable family-friendly atmosphere.',
    date: '1 week ago',
    verifiedGuest: true,
  },
  {
    id: 'rev-3',
    author: 'Zainab Cheema',
    location: 'Satellite Town, Gujranwala',
    rating: 5,
    category: 'Late-Night Delivery',
    comment:
      'Ordered loaded fries, smoky tortilla wraps, and cardamom chai at 11:45 PM. Quick WhatsApp confirmation and delivered warm right on schedule.',
    date: '2 weeks ago',
    verifiedGuest: true,
  },
  {
    id: 'rev-4',
    author: 'Bilal Raza',
    location: 'Model Town, Gujranwala',
    rating: 4,
    category: 'Lunch & Wraps',
    comment:
      'Great spot right next to the sports complex. Iced caramel latte and Club Pavilion sandwich are super generous portions for the price.',
    date: '3 weeks ago',
    verifiedGuest: true,
  },
];
