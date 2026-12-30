export type ViewportProfile = 'desktop' | 'tablet' | 'mobile';

export interface WorldUnlockState {
  origin: boolean;
  craft: boolean;
}

export interface CoffeeWorldProgress {
  hero: number;      // 0 -> 1 as #home scrolls out
  ritual: number;    // 0 -> 1 through #the-ritual (Hero -> Story bridge)
  story: number;     // 0 -> 1 through #our-story (Origin cherries -> beans)
  craft: number;     // 0 -> 1 through #craftsmanship (Grinder -> Portafilter)
  brew: number;      // 0 -> 1 through #experience (Empty cup -> Pour -> Rotate)
  menu: number;      // 0 -> 1 through #featured-coffee / #coffee / #signature-creation
  gallery: number;   // 0 -> 1 through #gallery
  reserve: number;   // 0 -> 1 through #reserve (Calm resting table cup)
  footerFade: number;// 0 -> 1 as #contact..#footer enter (fades 3D stage out cleanly)
}

export interface PointerTargetState {
  x: number;
  y: number;
}

export function resolveViewportProfile(width: number): ViewportProfile {
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

export function isLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as { deviceMemory?: number }).deviceMemory ?? 4;
  return cores <= 2 || memory <= 2;
}
