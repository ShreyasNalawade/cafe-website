export const BRAND = {
  name: 'NOIRÉ',
  legalName: 'NOIRÉ Coffee House',
  tagline: 'Specialty Coffee / Est. 2024',
  description:
    'A specialty coffee house devoted to rare single-origin harvests, tactile ceramics, and unhurried hospitality.',
  established: '2024',
  copyrightYear: '2026',
  location: {
    neighborhood: 'Mercer & Crosby District',
    addressLine: '148 Mercer Street, Atelier Ground',
    city: 'New York, NY 10012',
    coordinates: '40.7248° N, 73.9983° W',
  },
  hours: [
    { days: 'Tuesday — Friday', time: '07:30 — 19:00' },
    { days: 'Saturday — Sunday', time: '08:30 — 20:00' },
    { days: 'Monday', time: 'Closed for Roasting' },
  ],
  contact: {
    email: 'concierge@noirecoffee.com',
    phone: '+1 (212) 555-0194',
    instagram: '@noire.atelier',
  },
} as const;

export const DESIGN_TOKENS = {
  bgPrimary: '#17100D',
  bgSecondary: '#24150F',
  surfaceDark: '#302018',
  creamPrimary: '#F3E9D8',
  creamSecondary: '#D9C9B3',
  goldMuted: '#C9A477',
  caramel: '#B87946',
  textPrimary: '#F8F5EF',
  textSecondary: '#AFA194',
} as const;

export interface CoffeeCreation {
  id: string;
  index: string;
  name: string;
  origin: string;
  process: string;
  notes: readonly string[];
  description: string;
  vessel: string;
  imageKey: 'espresso' | 'cortado' | 'coldbrew';
  alt: string;
}

export const FEATURED_COFFEES: readonly CoffeeCreation[] = [
  {
    id: 'obsidian-single-origin',
    index: '01',
    name: 'Noiré No. 01 Espresso',
    origin: 'Huila, Colombia — 1,950 MASL',
    process: 'Washed Honey Lot · Light-Medium Roast',
    notes: ['Roasted Cacao', 'Fig Molasses', 'Toasted Hazelnut'],
    description:
      'Pulled at 9 bars with a syrupy tiger-striped crema, revealing dark stone fruit sweetness and a velvet cocoa finish.',
    vessel: 'Hand-thrown Charcoal Stoneware Demitasse',
    imageKey: 'espresso',
    alt: 'Single-origin espresso with rich hazelnut crema in a dark handmade ceramic demitasse cup',
  },
  {
    id: 'velvet-cortado',
    index: '02',
    name: 'Velvet Amber Cortado',
    origin: 'Guji, Ethiopia — 2,100 MASL',
    process: 'Natural Sun-Dried · Micro-Lot',
    notes: ['Salted Caramel', 'Bergamot Blossom', 'Sweet Cream'],
    description:
      'Equal parts ristretto and micro-textured Jersey milk kissed with smoked demerara warmth.',
    vessel: 'Fluted Amber Glass & Brushed Bronze Tray',
    imageKey: 'cortado',
    alt: 'Velvet cortado with micro-foam tulip art served on a dark bronze tray',
  },
  {
    id: 'kyoto-reserve',
    index: '03',
    name: '18-Hour Slow Reserve',
    origin: 'Tarrazú, Costa Rica — 1,800 MASL',
    process: 'Anaerobic Natural · Slow-Drip',
    notes: ['Black Cherry', 'Cacao Nib', 'Spiced Cedar'],
    description:
      'Extracted drop by drop through chilled volcanic water over hand-carved crystal ice for liqueur-like clarity.',
    vessel: 'Smoked Crystal Carafe & Hand-Carved Ice',
    imageKey: 'coldbrew',
    alt: 'Cold-extracted reserve coffee beside a smoked crystal carafe and hand-carved ice sphere',
  },
] as const;

export interface StoryMoment {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detailLabel: string;
  detailValue: string;
  imageKey: 'origin' | 'craft' | 'experience';
  alt: string;
}

export const STORY_MOMENTS: readonly StoryMoment[] = [
  {
    number: '01',
    title: 'THE ORIGIN',
    subtitle: 'High-Altitude Micro-Estates',
    description:
      'Every remarkable cup begins with exceptional beans, carefully selected from extraordinary places.',
    detailLabel: 'Provenance',
    detailValue: 'Huila · Guji · Tarrazú',
    imageKey: 'origin',
    alt: 'Glossy roasted single-origin Arabica coffee beans spilling from an aged brushed brass scoop onto dark slate',
  },
  {
    number: '02',
    title: 'THE CRAFT',
    subtitle: 'Roasting & Extraction',
    description:
      'Precision, patience, and passion transform carefully sourced beans into something unforgettable.',
    detailLabel: 'Calibration',
    detailValue: '9 Bar · 93°C · 28 Seconds',
    imageKey: 'craft',
    alt: 'Master barista locking a walnut-handled naked portafilter into a matte bronze espresso grouphead',
  },
  {
    number: '03',
    title: 'THE EXPERIENCE',
    subtitle: 'Unhurried Hospitality',
    description:
      'From the first aroma to the final sip, every detail is designed to be remembered.',
    detailLabel: 'Atmosphere',
    detailValue: 'Stoneware · Warm Walnut · Quiet Light',
    imageKey: 'experience',
    alt: 'Hands resting beside a matte charcoal stoneware cup of steaming espresso on dark walnut wood',
  },
] as const;

export interface ExperienceStage {
  step: string;
  eyebrow: string;
  title: string;
  detail: string;
  telemetry: string;
}

export const EXPERIENCE_STAGES: readonly ExperienceStage[] = [
  {
    step: '01',
    eyebrow: 'Raw Origin',
    title: 'The Bean',
    detail:
      'Dense high-elevation cherries sorted by hand, dried on raised beds, and rested until moisture stabilizes.',
    telemetry: '1,950 MASL · Single-Parcel Selection',
  },
  {
    step: '02',
    eyebrow: 'Thermal Alchemy',
    title: 'The Roast',
    detail:
      'Cast-iron drum roasting tuned by second-by-second temperature rate to balance caramel sweetness and clarity.',
    telemetry: '204°C First Crack · 11:40 Curve',
  },
  {
    step: '03',
    eyebrow: 'Final Expression',
    title: 'The Moment',
    detail:
      'Extracted into pre-warmed stoneware where rich crema, floral aromatics, and quiet room stillness converge.',
    telemetry: 'Crafted to be Experienced',
  },
] as const;

export interface GalleryFrame {
  id: string;
  title: string;
  caption: string;
  aspectClass: string;
  imageKey: 'interior' | 'drip' | 'extraction' | 'crema';
  alt: string;
}

export const GALLERY_FRAMES: readonly GalleryFrame[] = [
  {
    id: 'atelier-bar',
    title: 'The Tasting Room',
    caption: 'Fluted dark walnut paneling, honed limestone, and suspended brass light.',
    aspectClass: 'aspect-[4/5] lg:aspect-[16/11]',
    imageKey: 'interior',
    alt: 'Minimal architectural NOIRÉ coffee tasting room with fluted walnut paneling and warm brass pendant lights',
  },
  {
    id: 'glass-drip-study',
    title: 'Filter Drip Study',
    caption: 'Single-origin filter droplets settling across hand-blown borosilicate.',
    aspectClass: 'aspect-[4/5]',
    imageKey: 'drip',
    alt: 'Macro study of amber filter coffee dripping into a glass carafe on dark timber',
  },
  {
    id: 'golden-extraction',
    title: 'Twenty-Eight Seconds',
    caption: 'Dual espresso streams pulled through backlit steam.',
    aspectClass: 'aspect-[4/5]',
    imageKey: 'extraction',
    alt: 'Dual golden espresso streams pulling from a portafilter into a dark cup in backlit mist',
  },
  {
    id: 'crema-resonance',
    title: 'Crema & Resonance',
    caption: 'Fine micro-foam and aromatic oils settling into porcelain.',
    aspectClass: 'aspect-[4/3] lg:aspect-[16/10]',
    imageKey: 'crema',
    alt: 'Overhead close-up of rich golden-amber coffee crema over warm aged timber',
  },
] as const;
