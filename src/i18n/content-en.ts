/**
 * English versions of the site content in src/data (generated from docs/data).
 * Written as English copy for international guests and partners, not
 * word-for-word translation. Proper names, dish names, addresses and legal
 * numbers stay as they are. Anything missing here falls back to Indonesian.
 */

export const companyEn = {
  headline: "Crafting Flavour & Innovation in Indonesia's Food and Beverage Industry",
  intro:
    'PT Selera Tata Sentosa brings great food experiences to everyday life, from modern drinks and desserts to the comforting warmth of authentic Indonesian cooking.',
  about: [
    "Founded on 7 April 2021 and based in North Jakarta, PT Selera Tata Sentosa is a food and beverage company. We build and run distinct dining concepts around what today's Indonesian guests love to eat and drink.",
    'With measurable operating standards and carefully chosen ingredients, we keep growing with outlets that are comfortable, hygienic and loved by families, professionals and younger guests alike.',
  ],
  aboutHeading: 'Dedicated to Great Taste, Quality & Service',
  vision: 'To be a trusted Indonesian culinary group that brings together global food trends and the rich flavours of the archipelago.',
  mission: 'To serve high-quality food and drinks at fair prices, with warm, friendly service and steady, sustainable growth of our outlets.',
  stats: ['Year Founded', 'Active Culinary Brands', 'Legal Status', 'Commitment to Quality'],
  businessFields: {
    intro: 'Backed by official licences and a comprehensive set of business classifications (KBLI) in the food and beverage sector.',
    items: [
      { title: 'Restaurants', description: 'Dine-in restaurants with comfortable service for families and business guests.' },
      { title: 'Beverage Bars & Cafés', description: 'Modern drink outlets serving tea, ice cream and contemporary desserts.' },
      { title: 'Event Catering', description: 'Catering for office events, meetings, celebrations, seminars and corporate gatherings.' },
      { title: 'Bakery', description: 'Developing quality breads, cakes and packaged snacks.' },
    ],
  },
  legal: {
    intro:
      'PT Selera Tata Sentosa runs its business transparently and in full compliance with the regulations of the Republic of Indonesia, so partners and guests can work with us with confidence.',
    items: [
      { label: 'Legal Entity', value: 'Limited Liability Company (PMDN)', note: 'Registered under the domestic investment scheme' },
      { label: 'Date of Establishment', value: '7 April 2021', note: 'Deed of Establishment No. 12' },
      { label: 'Business Identification Number (NIB)', value: '1288001491869', note: 'Registered through the OSS RBA system' },
      { label: 'Registered Domicile', value: 'North Jakarta', note: 'Registered with the Ministry of Law of the Republic of Indonesia' },
    ],
  },
  contact: {
    intro: 'For group bookings, corporate catering orders, partnership opportunities or general questions, please get in touch with our head office.',
    topics: ['General corporate enquiry', 'Tian Lala (TSM Cibubur)', 'Gadang Barubah (Puri Indah)', 'Corporate catering & events', 'Partnership opportunities'],
  },
};

export const brandsEn: Record<string, {
  category: string; tagline: string; summary: string; story: string[]; cuisine: string[]; kbli: string;
}> = {
  tianlala: {
    category: 'Tea, Ice Cream & Dessert Bar',
    tagline: 'Modern Tea, Ice Cream & Refreshments',
    summary:
      'A modern drinks and dessert bar serving tea, ice cream and sweet treats made with quality ingredients at friendly prices. Refreshment that everyone can enjoy.',
    story: [
      'Tian Lala serves fresh fruit teas, premium milk teas, coffee, ice cream and sundaes at prices that work for everyone.',
      'Guest favourites include the Premium Milk Tea range (Blooming Jasmine, Peach Oolong and Signature Earl Grey), the Fruit Splash Shaker and one-litre buckets made for sharing.',
    ],
    cuisine: ['Drinks', 'Tea', 'Coffee', 'Ice Cream', 'Desserts'],
    kbli: 'Restaurant & Beverage Kiosk (KBLI 56101 & 56304)',
  },
  'gadang-barubah': {
    category: 'Padang Restaurant',
    tagline: 'Authentic Minangkabau • Modern Dining',
    summary:
      'An authentic Padang restaurant serving the bold flavours of Minangkabau, built on carefully chosen spices and presented in a modern, comfortable setting for family meals and company gatherings.',
    story: [
      'Gadang Barubah was born from a big idea: to take a rich culinary tradition and turn it into a modern, forward-looking dining experience, inspired by the depth and beauty of Minang culture.',
      'We take Padang cooking somewhere new, serving authentic dishes with a contemporary touch. It is not only about eating; it is about enjoying a cultural heritage in a fresh, inventive way.',
      'Welcome to the Gadang Barubah journey: a tradition that keeps moving forward.',
    ],
    cuisine: ['Padang Cuisine', 'Minangkabau', 'Indonesian'],
    kbli: 'Restaurant (KBLI 56101)',
  },
};

/** Outlet opening hours and services, keyed by the Indonesian text. */
export const outletTextEn: Record<string, string> = {
  'Setiap Hari: 10.00 – 22.00 WIB': 'Daily: 10:00 – 22:00 WIB',
  'Setiap Hari: 10.00 – 21.30 WIB': 'Daily: 10:00 – 21:30 WIB',
  'Nasi Box': 'Rice boxes',
  'Catering Acara': 'Event catering',
};

export const menuTitleEn: Record<string, string> = {
  'gadang-barubah': 'Gadang Barubah Menu',
  tianlala: 'Tianlala Menu',
};

export const menuNotesEn: Record<string, string[]> = {
  'gadang-barubah': ['All prices exclude tax and service charge.', "The chef mark highlights our chef's recommendations."],
  tianlala: [
    'Extra toppings Rp2,000: Boba, Coconut Jelly, Crystal Jelly, Pudding, Popping Boba, Waffle Cones, Oreo Crumbs.',
    'Sugar level: Normal 100%, Less 70%, Half 50%. Ice level: Normal / Less.',
  ],
};

/** Menu section titles, keyed by the Indonesian title. Titles already in English need no entry. */
export const sectionTitleEn: Record<string, string> = {
  'Menu Baru': 'New Dishes',
  'Rendang (Kemasan)': 'Packaged Rendang',
  Dendeng: 'Dendeng (Crispy Spiced Beef)',
  'Ikan & Seafood': 'Fish & Seafood',
  Ayam: 'Chicken',
  'Daging & Jeroan': 'Beef & Offal',
  Telur: 'Eggs',
  Sate: 'Satay',
  Sayur: 'Vegetables',
  Pelengkap: 'Sides',
  Dessert: 'Desserts',
  'Rancak Cilik (Paket Anak)': "Rancak Cilik (Kids' Meals)",
  'Add On': 'Add-ons',
  'Signature Drink': 'Signature Drinks',
  'Juice Series': 'Juices',
  'Coffee Series': 'Coffee',
  'Tea Series': 'Tea',
  Mineral: 'Mineral Water',
  'Bucket Series (Paket Berbagi 1 Liter)': 'Bucket Series (1-Litre Sharing Size)',
};

export const sectionNoteEn: Record<string, string> = {
  'Rendang Daging tersedia per porsi, ½ kg, dan 1 kg.': 'Beef rendang is available by the portion, by the ½ kg and by the kilo.',
};

/** Dish descriptions, keyed by item slug. */
export const itemDescriptionEn: Record<string, string> = {
  'rendang-daging':
    'Born in the Minangkabau kitchen as a symbol of patience and warmth, rendang is slow-cooked with the finest spices until its flavour turns deep, rich and timeless.',
  'gulai-ikan-kepala-kakap':
    'Fresh snapper head simmered slowly in a spice-rich gulai curry until savoury and tender. A classic of the archipelago with a modern touch: warm, refined and full of character.',
  'ayam-pop':
    'Ayam pop is simple, honest flavour kept alive by Minangkabau tradition. Cooked gently in light, aromatic spices, the chicken stays tender and clean-tasting. We serve this classic in a more refined, modern way without losing its authenticity.',
  'tunjang-hotplate':
    'Tender beef tendon served on a sizzling hotplate, which brings out the savoury, aromatic gulai sauce. Warm, rich and full of character.',
  'telur-barendo':
    'A light, crisp Minang-style fried egg, prepared the traditional way and served with a modern look. Simple, yet memorable.',
  'nasi-rames': 'Warm rice with a selection of side dishes and vegetables: a complete, satisfying meal on one plate.',
  'dendeng-bakar-sambal-hijau':
    'Dendeng batokok has long been a source of Minangkabau pride. We bring this heritage back to your table, seasoned with classic Minang spices that connect past and present.',
  'ikan-bilis-cabe-garam':
    'Selected anchovies fried until crisp, then tossed with fresh chilli and just the right amount of salt: savoury, spicy and salty in perfect balance.',
  'udang-tofu': 'Prawns and tofu in a light dish with real character, pairing soft tofu with sweet prawns in a neat, modern presentation.',
  'ayam-gulai':
    'Chicken cooked in a Minang-style gulai curry, rich in flavour yet gentle on the palate, bringing the warmth of tradition to a modern plate.',
  'ayam-goreng': 'Our modern take on fried chicken, made with care for both flavour and presentation. Crisp, light and neatly served.',
  'fresh-fruit-tea-bucket': 'A one-litre bucket of fresh fruit tea, made for sharing.',
  'happy-family-bucket': 'A one-litre bucket of milk tea for the whole family.',
};
