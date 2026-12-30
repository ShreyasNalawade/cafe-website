import type { CoffeeWorldProgress } from './types';

export function createInitialWorldProgress(): CoffeeWorldProgress {
  return {
    hero: 0,
    ritual: 0,
    story: 0,
    craft: 0,
    brew: 0,
    menu: 0,
    gallery: 0,
    reserve: 0,
    footerFade: 0,
  };
}

/**
 * Shared scroll progress store updated by GSAP ScrollTrigger callbacks.
 * Mutated via RefObject directly inside Three.js useFrame to guarantee zero React re-renders per frame.
 */
export const globalWorldProgress: CoffeeWorldProgress =
  createInitialWorldProgress();

export function resetWorldProgress(): void {
  Object.assign(globalWorldProgress, createInitialWorldProgress());
}

/**
 * Evaluates a bell-shaped visibility window [0..1] peaking between `inEnd` and `outStart`.
 */
export function bandWeight(
  value: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number
): number {
  if (value <= inStart || value >= outEnd) return 0;
  if (value < inEnd) {
    const t = (value - inStart) / Math.max(0.0001, inEnd - inStart);
    return t * t * (3 - 2 * t);
  }
  if (value > outStart) {
    const t = 1 - (value - outStart) / Math.max(0.0001, outEnd - outStart);
    return t * t * (3 - 2 * t);
  }
  return 1;
}

export function smoothstep01(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
