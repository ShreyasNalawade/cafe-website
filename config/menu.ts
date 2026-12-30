export const MENU_CATEGORIES = [
  'ALL COFFEE',
  'ESPRESSO',
  'POUR OVER',
  'COLD BREW',
  'SIGNATURE DRINKS',
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];
export type ProductCategory = Exclude<MenuCategory, 'ALL COFFEE'>;

export type MenuImageKey =
  | 'noire-espresso'
  | 'velvet-latte'
  | 'ethiopian-sunrise'
  | 'colombian-reserve'
  | 'midnight-cold-brew'
  | 'noire-signature';

export interface CoffeeProduct {
  id: string;
  number: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  description: string;
  editorialDescription: string;
  price: number;
  priceFormatted: string;
  characteristics: readonly [string, string, string];
  intensity: 1 | 2 | 3 | 4 | 5;
  intensityLabel: string;
  servingNotes: string;
  imagePath: string;
  imageKey: MenuImageKey;
  alt: string;
}

/**
 * Centralized product catalog for THE NOIRÉ COLLECTION.
 * Edit prices, tasting descriptors, characteristics, or image paths here.
 */
export const MENU_PRODUCTS: readonly CoffeeProduct[] = [
  {
    id: 'noire-espresso',
    number: '01',
    name: 'NOIRÉ ESPRESSO',
    category: 'ESPRESSO',
    categoryLabel: 'Espresso',
    description:
      'Deep, balanced espresso with notes of dark chocolate and toasted caramel.',
    editorialDescription:
      'Extracted to order in a calibrated double ristretto pull, balancing bittersweet dark chocolate depth with lingering caramel warmth and dense hazelnut crema.',
    price: 180,
    priceFormatted: '₹180',
    characteristics: ['Strong', 'Chocolate', 'Rich'],
    intensity: 5,
    intensityLabel: 'Deep & Concentrated',
    servingNotes: 'Double Shot · Pre-Warmed Charcoal Stoneware',
    imagePath: '/images/menu/noire-espresso.jpg',
    imageKey: 'noire-espresso',
    alt: 'NOIRÉ ESPRESSO served in a thick charcoal stoneware demitasse with hazelnut crema',
  },
  {
    id: 'velvet-latte',
    number: '02',
    name: 'VELVET LATTE',
    category: 'ESPRESSO',
    categoryLabel: 'Espresso',
    description: 'Silky espresso blended with perfectly textured milk.',
    editorialDescription:
      'Velvety micro-foam poured gently through a round espresso base for an unhurried, silky mouthfeel where natural sweetness shines cleanly.',
    price: 220,
    priceFormatted: '₹220',
    characteristics: ['Smooth', 'Creamy', 'Balanced'],
    intensity: 3,
    intensityLabel: 'Velvet Medium',
    servingNotes: '220ml Pour · Micro-Textured Milk & Ceramic Cup',
    imagePath: '/images/menu/velvet-latte.jpg',
    imageKey: 'velvet-latte',
    alt: 'VELVET LATTE with delicate micro-foam tulip latte art on a matte obsidian counter',
  },
  {
    id: 'ethiopian-sunrise',
    number: '03',
    name: 'ETHIOPIAN SUNRISE',
    category: 'POUR OVER',
    categoryLabel: 'Pour Over',
    description:
      'Bright and expressive coffee with floral aromas and delicate citrus notes.',
    editorialDescription:
      'Hand-poured slowly through spiral ceramic ridges in three gentle pulses, opening fragrant floral aromatics and crisp citrus clarity as it cools.',
    price: 280,
    priceFormatted: '₹280',
    characteristics: ['Floral', 'Citrus', 'Light'],
    intensity: 2,
    intensityLabel: 'Delicate & Aromatic',
    servingNotes: '240ml Slow Pour · Ribbed Ceramic Dripper & Carafe',
    imagePath: '/images/menu/ethiopian-sunrise.jpg',
    imageKey: 'ethiopian-sunrise',
    alt: 'ETHIOPIAN SUNRISE hand-poured slowly from a matte gooseneck kettle into a ceramic V60',
  },
  {
    id: 'colombian-reserve',
    number: '04',
    name: 'COLOMBIAN RESERVE',
    category: 'POUR OVER',
    categoryLabel: 'Pour Over',
    description:
      'An elegant cup with notes of red fruits, caramel, and a clean finish.',
    editorialDescription:
      'Brewed patiently at controlled temperature to highlight luminous red berry acidity wrapped in brown sugar sweetness and an effortlessly clean finish.',
    price: 300,
    priceFormatted: '₹300',
    characteristics: ['Fruity', 'Sweet', 'Balanced'],
    intensity: 3,
    intensityLabel: 'Luminous & Structured',
    servingNotes: '240ml Glass Decanter · Warmed Tasting Glass',
    imagePath: '/images/menu/colombian-reserve.jpg',
    imageKey: 'colombian-reserve',
    alt: 'COLOMBIAN RESERVE filter infusion dripping gently into a smoked borosilicate carafe',
  },
  {
    id: 'midnight-cold-brew',
    number: '05',
    name: 'MIDNIGHT COLD BREW',
    category: 'COLD BREW',
    categoryLabel: 'Cold Brew',
    description:
      'Slow-steeped coffee with a naturally smooth texture and deep chocolate notes.',
    editorialDescription:
      'Patiently steeped cold over dark hours to draw out rounded cocoa body without bitterness, poured crisp and dark over clear hand-cut ice.',
    price: 240,
    priceFormatted: '₹240',
    characteristics: ['Smooth', 'Bold', 'Refreshing'],
    intensity: 4,
    intensityLabel: 'Dark & Chilled',
    servingNotes: '260ml Tall Glass · Slow Cold Extraction',
    imagePath: '/images/menu/midnight-cold-brew.jpg',
    imageKey: 'midnight-cold-brew',
    alt: 'MIDNIGHT COLD BREW glowing dark mahogany inside a minimalist tall crystal glass',
  },
  {
    id: 'noire-signature',
    number: '06',
    name: 'NOIRÉ SIGNATURE',
    category: 'SIGNATURE DRINKS',
    categoryLabel: 'Signature Drinks',
    description:
      'Our signature coffee creation, crafted for a truly memorable experience.',
    editorialDescription:
      'Layered dark espresso, toasted caramel essence, and fine cacao aromatics united in an unhurried atelier pour designed to linger long after the last sip.',
    price: 320,
    priceFormatted: '₹320',
    characteristics: ['Signature', 'Rich', 'Unique'],
    intensity: 5,
    intensityLabel: 'House Masterpiece',
    servingNotes: '180ml Signature Vessel · Prepared Tableside',
    imagePath: '/images/menu/noire-signature.jpg',
    imageKey: 'noire-signature',
    alt: 'NOIRÉ SIGNATURE dark espresso creation topped with velvety caramel-gold foam and cacao shavings',
  },
] as const;

export const SIGNATURE_PRODUCT: CoffeeProduct = MENU_PRODUCTS[5];
