import { Language } from '../types/cafe';

export const UI_COPY: Record<
  Language,
  {
    nav: {
      home: string;
      menu: string;
      booking: string;
      tracking: string;
      profile: string;
    };
    utility: {
      searchPlaceholder: string;
      dailyMenuBtn: string;
      cartBtn: string;
      installApp: string;
      offlineBanner: string;
      onlineSynced: string;
    };
    hero: {
      displayWordmark: string;
      headline: string;
      subcopy: string;
      primaryCta: string;
      secondaryCta: string;
      ratingLine: string;
      feature1Title: string;
      feature1Sub: string;
      feature2Title: string;
      feature2Sub: string;
      feature3Title: string;
      feature3Sub: string;
    };
    bestSellers: {
      kicker: string;
      title: string;
      viewFullMenu: string;
      addToOrder: string;
    };
    dailySection: {
      kicker: string;
      title: string;
      subtitle: string;
      point1Title: string;
      point1Sub: string;
      point2Title: string;
      point2Sub: string;
      point3Title: string;
      point3Sub: string;
      dailyTab: string;
      reserveCta: string;
    };
    promoBanner: {
      kicker: string;
      title: string;
      description: string;
      whatsappOrderCta: string;
      bookTableCta: string;
    };
    menuPage: {
      title: string;
      subtitle: string;
      dailyOnlyLabel: string;
      allItemsLabel: string;
      noResults: string;
      orderWhatsapp: string;
    };
    bookingPage: {
      title: string;
      subtitle: string;
      guestName: string;
      guestPhone: string;
      date: string;
      timeSlot: string;
      guests: string;
      seatingArea: string;
      outdoor: string;
      familyIndoor: string;
      sportsView: string;
      notes: string;
      confirmBooking: string;
      confirmWhatsapp: string;
      recentBookings: string;
    };
    trackingPage: {
      title: string;
      subtitle: string;
      noOrders: string;
      placeOrderCta: string;
      enablePush: string;
      pushEnabled: string;
      advanceStage: string;
      stages: {
        placed: string;
        preparing: string;
        quality_check: string;
        out_for_delivery: string;
        delivered: string;
      };
    };
    reviewsSection: {
      kicker: string;
      title: string;
      verifiedStats: string;
      leaveReviewTitle: string;
      yourName: string;
      yourNeighborhood: string;
      categoryLabel: string;
      commentPlaceholder: string;
      submitReview: string;
    };
    profilePage: {
      title: string;
      subtitle: string;
      encryptionBadge: string;
      saveProfile: string;
      savedNotice: string;
      favoritesTitle: string;
      orderHistoryTitle: string;
      bookingHistoryTitle: string;
      vaultInspectorTitle: string;
      clearVault: string;
    };
    cart: {
      title: string;
      empty: string;
      delivery: string;
      dineIn: string;
      takeaway: string;
      paymentMethod: string;
      cod: string;
      jazzcash: string;
      easypaisa: string;
      card: string;
      subtotal: string;
      deliveryFee: string;
      total: string;
      placeOrder: string;
      orderViaWhatsapp: string;
    };
    chat: {
      title: string;
      subtitle: string;
      placeholder: string;
      send: string;
      whatsappHandoff: string;
    };
    footer: {
      about: string;
      quickLinks: string;
      contactHeading: string;
      rights: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      menu: 'Menu',
      booking: 'Book Table',
      tracking: 'Track Order',
      profile: 'Profile',
    },
    utility: {
      searchPlaceholder: 'Search burgers, biryani, chocolate shakes...',
      dailyMenuBtn: 'Daily Menu',
      cartBtn: 'Bag',
      installApp: 'Install App',
      offlineBanner: 'Offline Mode — Saved menu & vault available; orders queue automatically.',
      onlineSynced: 'Online — Offline orders synchronized.',
    },
    hero: {
      displayWordmark: 'The Pavilion',
      headline: 'Crafted Flavor & Evening Serenity in Gujranwala Cantt',
      subcopy:
        'From double-shot Arabica espresso and Belgian chocolate shakes to sizzling smash burgers, saffron biryani, and open-air family dining at CBG Sports Complex.',
      primaryCta: 'Explore Menu',
      secondaryCta: 'Book a Table',
      ratingLine: '4.2 ★ · 213 Verified Reviews · Open Daily 4:30 PM – 1:00 AM',
      feature1Title: 'Specialty Coffee & Shakes',
      feature1Sub: 'Freshly pulled espresso & Belgian cocoa',
      feature2Title: 'Gourmet Burgers & Rice',
      feature2Sub: 'Lunch, dinner & late-night cravings',
      feature3Title: 'Outdoor Family Patio',
      feature3Sub: 'CBG Sports Complex, Phase II Cantt',
    },
    bestSellers: {
      kicker: 'House Favorites',
      title: 'Our Signature Best Sellers',
      viewFullMenu: 'View Full Menu',
      addToOrder: 'Add to Bag',
    },
    dailySection: {
      kicker: 'Fresh Today · Lunch & Dinner',
      title: "Today's Daily Menu & Outdoor Lounge",
      subtitle:
        'Prepared fresh every afternoon from 4:30 PM until 1:00 AM. Enjoy open-air courtyard seating opposite Muhammadi Masjid or prompt home delivery across Gujranwala Cantt.',
      point1Title: 'Outdoor Garden & Family Seating',
      point1Sub: 'Spacious open-air tables and quiet indoor family dining at CBG Sports Complex.',
      point2Title: 'Fresh Lunch, Dinner & Late-Night Kitchen',
      point2Sub: 'Curated daily specials alongside our full menu of burgers, wraps, wings, and biryani.',
      point3Title: 'Direct WhatsApp & Live Order Tracking',
      point3Sub: 'Instant table reservations and kitchen-to-door live updates on +92 339 8887876.',
      dailyTab: "Today's Specials",
      reserveCta: 'Reserve Your Table',
    },
    promoBanner: {
      kicker: 'Direct Cafe Concierge',
      title: 'Craving Something Hot Tonight?',
      description:
        'Order directly in-app with live kitchen tracking or send your table & takeaway request straight to our Pavilion Cafe WhatsApp desk.',
      whatsappOrderCta: 'Order on WhatsApp',
      bookTableCta: 'Book Outdoor Patio',
    },
    menuPage: {
      title: 'The Pavilion Culinary Menu',
      subtitle: 'Transparent PKR pricing across burgers, wraps, wings, rice bowls, shakes, coffee, and desserts.',
      dailyOnlyLabel: "Today's Daily Menu Only",
      allItemsLabel: 'Full Cafe Menu',
      noResults: 'No dishes matched your search. Try "burger", "biryani", or "chocolate".',
      orderWhatsapp: 'Quick WhatsApp Order',
    },
    bookingPage: {
      title: 'Reserve Your Table',
      subtitle: 'Open daily 4:30 PM – 1:00 AM at CBG Sports Complex, Phase II Cantt, Gujranwala.',
      guestName: 'Full Name',
      guestPhone: 'Mobile / WhatsApp Number',
      date: 'Reservation Date',
      timeSlot: 'Preferred Time',
      guests: 'Party Size',
      seatingArea: 'Seating Preference',
      outdoor: 'Outdoor Garden Patio',
      familyIndoor: 'Family Indoor Lounge',
      sportsView: 'CBG Sports Complex View',
      notes: 'Special Occasion or Notes (Optional)',
      confirmBooking: 'Confirm Reservation',
      confirmWhatsapp: 'Confirm via WhatsApp',
      recentBookings: 'Your Saved Reservations',
    },
    trackingPage: {
      title: 'Live Order Tracking',
      subtitle: 'Real-time kitchen & rider status updates with push alert notifications.',
      noOrders: 'You have no active orders yet. Explore our signature menu to place an order.',
      placeOrderCta: 'Browse Menu',
      enablePush: 'Enable Push Alerts',
      pushEnabled: 'Push Alerts Active',
      advanceStage: 'Simulate Next Kitchen Step',
      stages: {
        placed: 'Order Confirmed',
        preparing: 'Chef Preparing',
        quality_check: 'Packed & Sealed',
        out_for_delivery: 'Rider En Route / Ready',
        delivered: 'Delivered',
      },
    },
    reviewsSection: {
      kicker: 'Guest Voices · Gujranwala Cantt',
      title: 'Rated 4.2 ★ Across 213 Cafe Reviews',
      verifiedStats: 'Real feedback from families, coffee regulars & evening diners at CBG Sports Complex.',
      leaveReviewTitle: 'Share Your Pavilion Experience',
      yourName: 'Your Name',
      yourNeighborhood: 'Area (e.g. Phase II Cantt)',
      categoryLabel: 'What did you try?',
      commentPlaceholder: 'Tell us about the food, coffee, or outdoor seating...',
      submitReview: 'Publish Review',
    },
    profilePage: {
      title: 'Guest Profile & Encrypted Vault',
      subtitle: 'Preferences, delivery addresses, and order history protected with local AES-GCM encryption.',
      encryptionBadge: 'AES-GCM 256-Bit Encrypted Storage',
      saveProfile: 'Save Preferences',
      savedNotice: 'Profile encrypted & saved locally.',
      favoritesTitle: 'Saved Favorite Dishes',
      orderHistoryTitle: 'Order History',
      bookingHistoryTitle: 'Table Reservations',
      vaultInspectorTitle: 'Privacy & E2E Encryption Vault',
      clearVault: 'Erase Local Encrypted Vault',
    },
    cart: {
      title: 'Your Order Bag',
      empty: 'Your bag is empty. Add burgers, biryani, or Belgian shakes to begin.',
      delivery: 'Home Delivery',
      dineIn: 'Dine-In',
      takeaway: 'Takeaway',
      paymentMethod: 'Secure Payment Gateway',
      cod: 'Cash on Delivery',
      jazzcash: 'JazzCash Wallet',
      easypaisa: 'Easypaisa Wallet',
      card: 'Visa / Mastercard',
      subtotal: 'Subtotal',
      deliveryFee: 'Delivery (Cantt / DOHS)',
      total: 'Total Payable',
      placeOrder: 'Complete Secure Order',
      orderViaWhatsapp: 'Send Order via WhatsApp',
    },
    chat: {
      title: 'Pavilion Concierge',
      subtitle: 'Instant replies · Daily 4:30 PM – 1:00 AM',
      placeholder: 'Ask about timing, menu, delivery or directions...',
      send: 'Send',
      whatsappHandoff: 'Chat on WhatsApp',
    },
    footer: {
      about:
        'A warm luxury culinary destination at CBG Sports Complex, Phase II Cantt, Gujranwala. Serving artisan espresso, gourmet burgers, saffron biryani, and thick shakes daily until 1:00 AM.',
      quickLinks: 'Explore Pavilion',
      contactHeading: 'Visit & Contact',
      rights: '© 2026 The Pavilion Cafe, Gujranwala Cantt. All rights reserved.',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      menu: 'مینیو',
      booking: 'ٹیبل بکنگ',
      tracking: 'آرڈر ٹریکنگ',
      profile: 'پروفائل',
    },
    utility: {
      searchPlaceholder: 'برگر، بریانی، چاکلیٹ شیک تلاش کریں...',
      dailyMenuBtn: 'آج کا خاص مینیو',
      cartBtn: 'بیگ',
      installApp: 'ایپ انسٹال کریں',
      offlineBanner: 'آف لائن موڈ — مینیو محفوظ ہے؛ آن لائن ہونے پر آرڈرز خودکار سنک ہوں گے۔',
      onlineSynced: 'آن لائن — آف لائن ڈیٹا سنک ہو گیا۔',
    },
    hero: {
      displayWordmark: 'دی پویلین',
      headline: 'گوجرانوالہ کینٹ میں عمدہ ذائقہ اور پُرسکون شامیں',
      subcopy:
        'تازہ عریبیکا کافی اور بیلجین چاکلیٹ شیک سے لے کر سمیش برگر، زعفرانی بریانی اور سی بی جی اسپورٹس کمپلیکس میں فیملی آؤٹ ڈور ڈائننگ تک۔',
      primaryCta: 'مینیو دیکھیں',
      secondaryCta: 'ٹیبل بک کریں',
      ratingLine: '4.2 ★ · 213 ریویوز · روزانہ شام 4:30 تا رات 1:00 بجے',
      feature1Title: 'اسپیشلٹی کافی اور شیکس',
      feature1Sub: 'تازہ ایسپریسو اور بیلجین چاکلیٹ',
      feature2Title: 'گورمے برگر اور اسپیشل رائس',
      feature2Sub: 'لنچ، ڈنر اور لیٹ نائٹ ڈائننگ',
      feature3Title: 'آؤٹ ڈور فیملی پیٹیو',
      feature3Sub: 'سی بی جی اسپورٹس کمپلیکس، فیز II کینٹ',
    },
    bestSellers: {
      kicker: 'سب سے زیادہ پسندیدہ',
      title: 'ہمارے سگنیچر بیسٹ سیلرز',
      viewFullMenu: 'مکمل مینیو دیکھیں',
      addToOrder: 'بیگ میں شامل کریں',
    },
    dailySection: {
      kicker: 'آج کا تازہ مینیو · لنچ اور ڈنر',
      title: 'روزانہ کا خاص مینیو اور آؤٹ ڈور لاؤنج',
      subtitle:
        'روزانہ شام 4:30 سے رات 1:00 بجے تک تازہ تیار۔ محمدی مسجد کے بالمقابل کھلی فضا میں بیٹھنے کی سہولت یا گوجرانوالہ کینٹ میں تیز ہوم ڈیلیوری حاصل کریں۔',
      point1Title: 'آؤٹ ڈور گارڈن اور فیملی سیٹنگ',
      point1Sub: 'سی بی جی اسپورٹس کمپلیکس میں پُرسکون فیملی ماحول اور کھلی فضا۔',
      point2Title: 'لنچ، ڈنر اور لیٹ نائٹ کچن',
      point2Sub: 'برگر، ریپس، ونگز، بریانی اور چائے کافی کی مکمل ورائٹی۔',
      point3Title: 'واٹس ایپ اور لائیو آرڈر ٹریکنگ',
      point3Sub: '+92 339 8887876 پر فوری ٹیبل بکنگ اور لائیو آرڈر اپڈیٹس۔',
      dailyTab: 'آج کے اسپیشلز',
      reserveCta: 'ابھی ٹیبل بک کریں',
    },
    promoBanner: {
      kicker: 'پویلین ڈائریکٹ آرڈر',
      title: 'آج رات کچھ خاص کھانے کا موڈ ہے؟',
      description:
        'براہ راست ویب سائٹ سے لائیو ٹریکنگ کے ساتھ آرڈر کریں یا اپنا آرڈر اور ٹیبل بکنگ واٹس ایپ ڈیسک پر بھیجیں۔',
      whatsappOrderCta: 'واٹس ایپ پر آرڈر کریں',
      bookTableCta: 'آؤٹ ڈور ٹیبل بک کریں',
    },
    menuPage: {
      title: 'دی پویلین مکمل مینیو',
      subtitle: 'برگر، ریپس، ونگز، بریانی، شیکس، کافی اور ڈیزرٹس کی واضح قیمتیں۔',
      dailyOnlyLabel: 'صرف آج کا ڈیلی مینیو',
      allItemsLabel: 'مکمل کیفے مینیو',
      noResults: 'کوئی آئٹم نہیں ملا۔ برگر، بریانی یا چاکلیٹ تلاش کریں۔',
      orderWhatsapp: 'واٹس ایپ فوری آرڈر',
    },
    bookingPage: {
      title: 'اپنا ٹیبل ریزرو کریں',
      subtitle: 'روزانہ شام 4:30 تا رات 1:00 بجے · سی بی جی اسپورٹس کمپلیکس، گوجرانوالہ کینٹ۔',
      guestName: 'مکمل نام',
      guestPhone: 'موبائل / واٹس ایپ نمبر',
      date: 'تاریخ',
      timeSlot: 'وقت منتخب کریں',
      guests: 'مہمانوں کی تعداد',
      seatingArea: 'بیٹھنے کی جگہ',
      outdoor: 'آؤٹ ڈور گارڈن پیٹیو',
      familyIndoor: 'فیملی انڈور لاؤنج',
      sportsView: 'اسپورٹس کمپلیکس ویو',
      notes: 'کوئی خاص ہدایت یا تقریب (اختیاری)',
      confirmBooking: 'بکنگ کنفرم کریں',
      confirmWhatsapp: 'واٹس ایپ پر کنفرم کریں',
      recentBookings: 'آپ کی محفوظ بکنگز',
    },
    trackingPage: {
      title: 'لائیو آرڈر ٹریکنگ',
      subtitle: 'کچن سے ڈیلیوری تک ہر لمحے کی لائیو صورتحال اور پُش نوٹیفکیشن۔',
      noOrders: 'ابھی کوئی فعال آرڈر نہیں ہے۔ نیا آرڈر دینے کے لیے مینیو دیکھیں۔',
      placeOrderCta: 'مینیو دیکھیں',
      enablePush: 'نوٹیفکیشن آن کریں',
      pushEnabled: 'پُش الرٹس فعال ہیں',
      advanceStage: 'اگلا اسٹیپ چلائیں',
      stages: {
        placed: 'آرڈر موصول ہو گیا',
        preparing: 'تیاری جاری ہے',
        quality_check: 'پیکنگ مکمل',
        out_for_delivery: 'رائیڈر روانہ / تیار',
        delivered: 'ڈیلیور ہو گیا',
      },
    },
    reviewsSection: {
      kicker: 'مہمانوں کی آراء · گوجرانوالہ کینٹ',
      title: '213 ریویوز کے ساتھ 4.2 ★ ریٹنگ',
      verifiedStats: 'سی بی جی اسپورٹس کمپلیکس میں فیملیز اور کافی شوقینوں کے حقیقی تاثرات۔',
      leaveReviewTitle: 'اپنا تجربہ شیئر کریں',
      yourName: 'آپ کا نام',
      yourNeighborhood: 'علاقہ (مثلاً فیز II کینٹ)',
      categoryLabel: 'آپ نے کیا آزمایا؟',
      commentPlaceholder: 'کھانے، کافی یا ماحول کے بارے میں اپنی رائے لکھیں...',
      submitReview: 'ریویو شائع کریں',
    },
    profilePage: {
      title: 'کسٹمر پروفائل اور انکرپٹڈ والٹ',
      subtitle: 'آپ کی معلومات اور آرڈر ہسٹری لوکل AES-GCM انکرپشن سے محفوظ ہے۔',
      encryptionBadge: 'AES-GCM 256-بٹ اینڈ ٹو اینڈ انکرپشن',
      saveProfile: 'ترجیحات محفوظ کریں',
      savedNotice: 'پروفائل محفوظ طریقے سے انکرپٹ ہو گیا۔',
      favoritesTitle: 'پسندیدہ ڈشز',
      orderHistoryTitle: 'سابقہ آرڈرز',
      bookingHistoryTitle: 'ٹیبل بکنگز',
      vaultInspectorTitle: 'پرائیویسی اور انکرپشن والٹ',
      clearVault: 'لوکل انکرپٹڈ ڈیٹا صاف کریں',
    },
    cart: {
      title: 'آپ کا آرڈر بیگ',
      empty: 'آپ کا بیگ خالی ہے۔ آرڈر شروع کرنے کے لیے برگر، بریانی یا شیک شامل کریں۔',
      delivery: 'ہوم ڈیلیوری',
      dineIn: 'ڈائن ان',
      takeaway: 'ٹیک اوے',
      paymentMethod: 'محفوظ ادائیگی کا طریقہ',
      cod: 'کیش آن ڈیلیوری',
      jazzcash: 'جاز کیش والٹ',
      easypaisa: 'ایزی پیسہ والٹ',
      card: 'ویزا / ماسٹر کارڈ',
      subtotal: 'کل رقم',
      deliveryFee: 'ڈیلیوری چارجز',
      total: 'واجب الادا رقم',
      placeOrder: 'محفوظ آرڈر مکمل کریں',
      orderViaWhatsapp: 'واٹس ایپ پر آرڈر بھیجیں',
    },
    chat: {
      title: 'پویلین اسسٹنٹ',
      subtitle: 'فوری مدد · شام 4:30 تا رات 1:00 بجے',
      placeholder: 'ٹائمنگ، مینیو، ڈیلیوری یا لوکیشن پوچھیں...',
      send: 'بھیجیں',
      whatsappHandoff: 'واٹس ایپ چیٹ',
    },
    footer: {
      about:
        'سی بی جی اسپورٹس کمپلیکس، فیز II کینٹ، گوجرانوالہ میں ایک پُروقار کیفے اور فیملی ڈائننگ کی جگہ۔ روزانہ شام 4:30 سے رات 1:00 بجے تک کھلا ہے۔',
      quickLinks: 'معلومات',
      contactHeading: 'پتہ اور رابطہ',
      rights: '© 2026 دی پویلین کیفے، گوجرانوالہ کینٹ۔ جملہ حقوق محفوظ ہیں۔',
    },
  },
};
