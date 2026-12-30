export interface SocialChannel {
  id: 'instagram' | 'facebook' | 'youtube';
  name: string;
  handle: string;
  url: string;
}

export interface OpeningHoursEntry {
  days: string;
  time: string;
}

/**
 * Centralized brand, contact, sample hours, location, and social configuration.
 * Replace demonstration placeholders below with verified live details when ready.
 */
export const BRAND = {
  name: 'NOIRÉ',
  legalName: 'NOIRÉ Coffee House',
  tagline: 'Specialty Coffee / Est. 2024',
  footerTagline: 'MADE FOR MOMENTS THAT MATTER.',
  description:
    'A specialty coffee house devoted to rare harvests, tactile ceramics, and unhurried hospitality.',
  established: '2024',
  copyrightYear: '2026',

  // Demonstration location placeholders (replace with real address & URLs when live)
  location: {
    name: 'NOIRÉ Coffee House',
    neighborhood: 'Specialty Roastery & Tasting Room',
    addressLine: '[Street Address]',
    city: '[Mumbai, Maharashtra, India]',
    isPlaceholder: true,
    // Populate with a Google Maps / map embed URL and directions URL when confirmed
    mapEmbedUrl: '',
    directionsUrl: '',
  },

  // Sample opening hours for demonstration only
  hoursAreSample: true,
  hours: [
    { days: 'Monday – Friday', time: '9:00 AM – 9:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 10:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 8:00 PM' },
  ] satisfies readonly OpeningHoursEntry[],

  // Demonstration contact placeholders; set `*Configured: true` once verified live details are added
  contact: {
    email: 'hello@noire.example',
    emailConfigured: false,
    phone: '+91 XXXXX XXXXX',
    phoneConfigured: false,
    instagramHandle: '@noire.coffee (Placeholder)',
    instagramUrl: '',
  },

  // Configurable social accounts; leave `url` empty while accounts are not yet configured
  socialChannels: [
    {
      id: 'instagram',
      name: 'Instagram',
      handle: 'Instagram Placeholder',
      url: '',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: 'Facebook Placeholder',
      url: '',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: 'YouTube Placeholder',
      url: '',
    },
  ] satisfies readonly SocialChannel[],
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
    origin: 'Dark Roast Reserve · Double Ristretto',
    process: 'Small-Batch Profile · Rich & Balanced',
    notes: ['Roasted Cacao', 'Fig Molasses', 'Toasted Hazelnut'],
    description:
      'Pulled with a syrupy tiger-striped crema, revealing dark stone fruit depth and a velvet cocoa finish.',
    vessel: 'Hand-thrown Charcoal Stoneware Demitasse',
    imageKey: 'espresso',
    alt: 'Espresso with rich hazelnut crema in a dark handmade ceramic demitasse cup',
  },
  {
    id: 'velvet-cortado',
    index: '02',
    name: 'Velvet Amber Cortado',
    origin: 'Micro-Foam Infusion · Balanced Pull',
    process: 'Textured Milk · Silky Pour',
    notes: ['Salted Caramel', 'Sweet Cream', 'Warm Cocoa'],
    description:
      'Equal parts concentrated espresso and micro-textured milk kissed with smoked demerara warmth.',
    vessel: 'Dark Stoneware Cup & Brushed Tray',
    imageKey: 'cortado',
    alt: 'Velvet coffee with micro-foam tulip art served on a matte dark counter',
  },
  {
    id: 'kyoto-reserve',
    index: '03',
    name: '18-Hour Slow Reserve',
    origin: 'Cold Extraction · Hand-Cut Ice',
    process: 'Slow-Steeped · Smooth Texture',
    notes: ['Dark Cherry', 'Cacao Nib', 'Spiced Cedar'],
    description:
      'Extracted drop by drop through chilled water over clear crystal ice for liqueur-like clarity.',
    vessel: 'Minimalist Smoked Crystal Glass',
    imageKey: 'coldbrew',
    alt: 'Cold-extracted coffee inside a minimalist clear glass on dark stone',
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
    subtitle: 'Thoughtful Selection',
    description:
      'Every remarkable cup begins with exceptional beans, carefully selected from extraordinary places.',
    detailLabel: 'Foundation',
    detailValue: 'Dense Bean Character · Aromatic Clarity',
    imageKey: 'origin',
    alt: 'Glossy dark roasted coffee beans spilling from an aged brushed brass scoop onto dark slate',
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
    alt: 'Barista hands locking a walnut-handled naked portafilter into a matte bronze espresso grouphead',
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

export interface PhilosophyPillar {
  number: string;
  title: string;
  description: string;
  cue: string;
}

export const PHILOSOPHY_PILLARS: readonly PhilosophyPillar[] = [
  {
    number: '01',
    title: 'QUALITY',
    description:
      'Every detail matters. From the beans we choose to the way each cup is prepared, quality is never an afterthought.',
    cue: 'Uncompromised Standards',
  },
  {
    number: '02',
    title: 'CRAFT',
    description:
      'Coffee is a craft that rewards patience, precision, and passion. We believe the smallest details create the biggest difference.',
    cue: 'Patience & Precision',
  },
  {
    number: '03',
    title: 'EXPERIENCE',
    description:
      'We create moments worth remembering. A place to pause, reconnect, and appreciate something extraordinary.',
    cue: 'Calm & Connection',
  },
] as const;

export interface CraftsmanshipStep {
  number: string;
  title: string;
  description: string;
  caption: string;
  imageKey: 'select' | 'prepare' | 'serve';
  alt: string;
}

export const CRAFTSMANSHIP_STEPS: readonly CraftsmanshipStep[] = [
  {
    number: '01',
    title: 'SELECT',
    description:
      'Thoughtfully chosen beans form the foundation of every exceptional cup.',
    caption: 'Density, roast potential, and clean aromatic structure.',
    imageKey: 'select',
    alt: 'Selected dark roasted coffee beans tumbling inside a stainless roaster cooling drum',
  },
  {
    number: '02',
    title: 'PREPARE',
    description:
      'Every preparation is approached with precision, care, and consistency.',
    caption: 'Controlled water flow, heat stability, and unhurried timing.',
    imageKey: 'prepare',
    alt: 'Artisan barista pouring hot water slowly from a matte gooseneck kettle into a V60 ceramic dripper',
  },
  {
    number: '03',
    title: 'SERVE',
    description:
      'Each cup is presented with the attention it deserves.',
    caption: 'Pre-warmed stoneware, tactile calm, and quiet hospitality.',
    imageKey: 'serve',
    alt: 'Handcrafted ceramic cup with espresso crema and chocolate shavings resting on dark slate',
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
    eyebrow: 'Raw Foundation',
    title: 'The Bean',
    detail:
      'Carefully selected coffee beans rested and evaluated for balance before meeting heat.',
    telemetry: '01 · Careful Selection',
  },
  {
    step: '02',
    eyebrow: 'Thermal Alchemy',
    title: 'The Roast',
    detail:
      'Small-batch heat curves tuned to coax natural caramel sweetness and velvety body.',
    telemetry: '204°C · Controlled Curve',
  },
  {
    step: '03',
    eyebrow: 'Final Expression',
    title: 'The Moment',
    detail:
      'Extracted into pre-warmed stoneware where rich crema, warm aromatics, and stillness converge.',
    telemetry: 'Crafted to be Experienced',
  },
] as const;

export type GalleryImageKey =
  | 'interior'
  | 'barista'
  | 'extraction'
  | 'roasting'
  | 'latte'
  | 'serving'
  | 'details'
  | 'atmosphere';

export interface GalleryFrame {
  id: string;
  theme: string;
  title: string;
  caption: string;
  layoutClass: string;
  aspectClass: string;
  imageKey: GalleryImageKey;
  alt: string;
}

export const GALLERY_FRAMES: readonly GalleryFrame[] = [
  {
    id: 'gallery-interior',
    theme: '01 · Coffee Shop Interior',
    title: 'The Tasting Room',
    caption: 'Fluted dark walnut paneling, honed limestone, and suspended brass warmth.',
    layoutClass: 'lg:col-span-7',
    aspectClass: 'aspect-[4/3] lg:aspect-[16/10]',
    imageKey: 'interior',
    alt: 'Minimal architectural NOIRÉ coffee bar interior with fluted walnut walls and brass pendant lights',
  },
  {
    id: 'gallery-barista',
    theme: '02 · Barista Craft',
    title: 'Morning Calibration',
    caption: 'Walnut and brushed brass locked steadily into warm steel.',
    layoutClass: 'lg:col-span-4 lg:col-start-9 lg:mt-16',
    aspectClass: 'aspect-[3/4]',
    imageKey: 'barista',
    alt: 'Barista hands locking a walnut-handled naked portafilter into a matte bronze grouphead',
  },
  {
    id: 'gallery-extraction',
    theme: '03 · Espresso Extraction',
    title: 'Twenty-Eight Seconds',
    caption: 'Dual golden streams cascading through warm studio steam.',
    layoutClass: 'lg:col-span-4 lg:-mt-12',
    aspectClass: 'aspect-[4/5]',
    imageKey: 'extraction',
    alt: 'Dual golden espresso streams pulling from a portafilter into a dark ceramic cup',
  },
  {
    id: 'gallery-roasting',
    theme: '04 · Beans & Roasting',
    title: 'First Crack & Rest',
    caption: 'Glossy roasted beans gliding from aged brass onto obsidian slate.',
    layoutClass: 'lg:col-span-7 lg:col-start-6 lg:mt-4',
    aspectClass: 'aspect-[4/3] lg:aspect-[16/10]',
    imageKey: 'roasting',
    alt: 'Dark roasted coffee beans spilling from an aged brass scoop onto textured dark slate',
  },
  {
    id: 'gallery-latte',
    theme: '05 · Latte Art',
    title: 'Copper & Micro-Foam',
    caption: 'Silky milk rosetta poured into dark glazed stoneware.',
    layoutClass: 'lg:col-span-5',
    aspectClass: 'aspect-[3/4]',
    imageKey: 'latte',
    alt: 'Rosetta latte art poured from a brushed copper pitcher into a dark stoneware cup',
  },
  {
    id: 'gallery-serving',
    theme: '06 · Premium Serving',
    title: 'House Signature Plate',
    caption: 'Velvety espresso foam finished with delicate dark chocolate curls.',
    layoutClass: 'lg:col-span-6 lg:col-start-7 lg:mt-14',
    aspectClass: 'aspect-[4/5]',
    imageKey: 'serving',
    alt: 'Handcrafted black ceramic espresso cup topped with caramel foam and chocolate shavings on slate',
  },
  {
    id: 'gallery-details',
    theme: '07 · Details & Textures',
    title: 'Amber Crema Study',
    caption: 'Delicate micro-foam and aromatic espresso oils resting on timber.',
    layoutClass: 'lg:col-span-4 lg:-mt-8',
    aspectClass: 'aspect-[4/5]',
    imageKey: 'details',
    alt: 'Close-up overhead study of rich golden espresso crema texture on dark wood',
  },
  {
    id: 'gallery-atmosphere',
    theme: '08 · Cafe Atmosphere',
    title: 'The Quiet Hour',
    caption: 'Late-afternoon light drifting across dark walnut and ceramic.',
    layoutClass: 'lg:col-span-7 lg:col-start-6 lg:mt-8',
    aspectClass: 'aspect-[4/3] lg:aspect-[16/10]',
    imageKey: 'atmosphere',
    alt: 'Guest hands beside a steaming dark stoneware cup of espresso in warm afternoon cafe light',
  },
] as const;

export interface SocialMomentTile {
  id: string;
  label: string;
  imageKey: GalleryImageKey;
  alt: string;
}

export const SOCIAL_MOMENTS: readonly SocialMomentTile[] = [
  {
    id: 'social-1',
    label: 'Evening Bar',
    imageKey: 'interior',
    alt: 'Quiet twilight espresso bar interior at NOIRÉ',
  },
  {
    id: 'social-2',
    label: 'Golden Pour',
    imageKey: 'latte',
    alt: 'Latte art pouring from a brushed copper pitcher',
  },
  {
    id: 'social-3',
    label: 'Roast Texture',
    imageKey: 'roasting',
    alt: 'Dark roasted beans in aged brass roaster scoop',
  },
  {
    id: 'social-4',
    label: 'Table Ritual',
    imageKey: 'atmosphere',
    alt: 'Guest seated with warm stoneware espresso on walnut',
  },
  {
    id: 'social-5',
    label: 'Extraction',
    imageKey: 'extraction',
    alt: 'Double espresso extraction in warm steam',
  },
  {
    id: 'social-6',
    label: 'Signature Cup',
    imageKey: 'serving',
    alt: 'Signature espresso creation with chocolate curls',
  },
] as const;
