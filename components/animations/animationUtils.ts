'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

/**
 * Registers GSAP plugins idempotently on the client.
 */
export function ensureGSAPRegistered(): void {
  if (typeof window === 'undefined' || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  isRegistered = true;
}

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const LUXURY_EASE = 'power3.out';
export const CURTAIN_EASE = 'power4.inOut';
export const EDITORIAL_EASE = 'power4.out';

export interface BaseMotionOptions {
  delay?: number;
  duration?: number;
  ease?: string;
  trigger?: gsap.DOMTarget;
  start?: string;
}

/**
 * Subtle editorial fade-in animation.
 */
export function animateFadeIn(
  target: gsap.TweenTarget,
  options: BaseMotionOptions = {}
): gsap.core.Tween | null {
  ensureGSAPRegistered();
  if (prefersReducedMotion()) return null;

  const {
    delay = 0,
    duration = 0.85,
    ease = LUXURY_EASE,
    trigger,
    start = 'top 86%',
  } = options;

  return gsap.from(target, {
    opacity: 0,
    duration,
    delay,
    ease,
    clearProps: 'opacity',
    ...(trigger
      ? {
          scrollTrigger: {
            trigger,
            start,
            once: true,
          },
        }
      : {}),
  });
}

/**
 * Subtle slide-up reveal for blocks, captions, and section content.
 */
export function animateSlideUp(
  target: gsap.TweenTarget,
  options: BaseMotionOptions & { y?: number } = {}
): gsap.core.Tween | null {
  ensureGSAPRegistered();
  if (prefersReducedMotion()) return null;

  const {
    y = 26,
    delay = 0,
    duration = 0.9,
    ease = LUXURY_EASE,
    trigger,
    start = 'top 86%',
  } = options;

  return gsap.from(target, {
    y,
    opacity: 0,
    duration,
    delay,
    ease,
    clearProps: 'transform,opacity',
    ...(trigger
      ? {
          scrollTrigger: {
            trigger,
            start,
            once: true,
          },
        }
      : {}),
  });
}

/**
 * Staggered text / line entrance animation.
 */
export function animateStaggerText(
  targets: gsap.TweenTarget,
  options: BaseMotionOptions & { stagger?: number; y?: number } = {}
): gsap.core.Tween | null {
  ensureGSAPRegistered();
  if (prefersReducedMotion()) return null;

  const {
    y = 24,
    stagger = 0.09,
    delay = 0,
    duration = 0.95,
    ease = LUXURY_EASE,
    trigger,
    start = 'top 84%',
  } = options;

  return gsap.from(targets, {
    y,
    opacity: 0,
    stagger,
    delay,
    duration,
    ease,
    clearProps: 'transform,opacity',
    ...(trigger
      ? {
          scrollTrigger: {
            trigger,
            start,
            once: true,
          },
        }
      : {}),
  });
}

/**
 * Masked line-by-line or word-by-word reveal where spans sit inside overflow-hidden clips.
 */
export function animateMaskedReveal(
  targets: gsap.TweenTarget,
  options: BaseMotionOptions & {
    stagger?: number;
    yPercent?: number;
  } = {}
): gsap.core.Tween | null {
  ensureGSAPRegistered();
  if (prefersReducedMotion()) return null;

  const {
    stagger = 0.06,
    yPercent = 108,
    delay = 0,
    duration = 0.95,
    ease = EDITORIAL_EASE,
    trigger,
    start = 'top 84%',
  } = options;

  return gsap.from(targets, {
    yPercent,
    opacity: 0.25,
    stagger,
    delay,
    duration,
    ease,
    clearProps: 'transform,opacity',
    ...(trigger
      ? {
          scrollTrigger: {
            trigger,
            start,
            once: true,
          },
        }
      : {}),
  });
}

/**
 * Subtle letter-spacing compression settle for display headers & eyebrows.
 */
export function animateTrackingSettle(
  target: gsap.TweenTarget,
  options: BaseMotionOptions & { fromSpacing?: string; toSpacing?: string } = {}
): gsap.core.Tween | null {
  ensureGSAPRegistered();
  if (prefersReducedMotion()) return null;

  const {
    fromSpacing = '0.06em',
    delay = 0,
    duration = 1.15,
    ease = EDITORIAL_EASE,
    trigger,
    start = 'top 85%',
  } = options;

  return gsap.from(target, {
    letterSpacing: fromSpacing,
    duration,
    delay,
    ease,
    clearProps: 'letterSpacing',
    ...(trigger
      ? {
          scrollTrigger: {
            trigger,
            start,
            once: true,
          },
        }
      : {}),
  });
}

/**
 * Animates a hairline divider horizontally from left to right.
 */
export function animateHorizontalRule(
  ruleEl: gsap.DOMTarget,
  options: BaseMotionOptions & { origin?: string } = {}
): gsap.core.Tween | null {
  ensureGSAPRegistered();
  if (prefersReducedMotion()) return null;

  const {
    delay = 0,
    duration = 1.1,
    ease = CURTAIN_EASE,
    origin = 'left center',
    trigger = ruleEl,
    start = 'top 88%',
  } = options;

  return gsap.from(ruleEl, {
    scaleX: 0,
    transformOrigin: origin,
    duration,
    delay,
    ease,
    clearProps: 'transform,transformOrigin',
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });
}

/**
 * Editorial image reveal: smooth clip-path curtain combined with subtle scale settle.
 */
export function animateImageReveal(
  frame: gsap.DOMTarget,
  media: gsap.TweenTarget | null,
  options: BaseMotionOptions = {}
): gsap.core.Timeline | null {
  ensureGSAPRegistered();
  if (prefersReducedMotion()) return null;

  const {
    delay = 0,
    duration = 1.15,
    ease = 'power3.inOut',
    trigger = frame,
    start = 'top 84%',
  } = options;

  const tl = gsap.timeline({
    delay,
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });

  tl.from(frame, {
    clipPath: 'inset(12% 0% 0% 0%)',
    opacity: 0.25,
    duration,
    ease,
    clearProps: 'clipPath,opacity',
  });

  if (media) {
    tl.from(
      media,
      {
        scale: 1.09,
        duration: duration + 0.22,
        ease: LUXURY_EASE,
        clearProps: 'transform',
      },
      0
    );
  }

  return tl;
}

/**
 * Subtle continuous scroll parallax for inner image media inside an overflow-hidden frame.
 */
export function attachParallaxMedia(
  frame: gsap.DOMTarget,
  media: gsap.TweenTarget,
  amount = 6
): gsap.core.Tween | null {
  ensureGSAPRegistered();
  if (prefersReducedMotion()) return null;

  return gsap.fromTo(
    media,
    { yPercent: -amount, scale: 1.1 },
    {
      yPercent: amount,
      scale: 1.1,
      ease: 'none',
      scrollTrigger: {
        trigger: frame,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    }
  );
}

/**
 * Scroll-triggered section reveal orchestrating heading + content blocks.
 */
export function animateSectionReveal(
  sectionEl: gsap.DOMTarget,
  targets: gsap.TweenTarget,
  options: { stagger?: number; y?: number; start?: string } = {}
): gsap.core.Tween | null {
  return animateStaggerText(targets, {
    trigger: sectionEl,
    start: options.start ?? 'top 82%',
    stagger: options.stagger ?? 0.1,
    y: options.y ?? 24,
  });
}

/**
 * Returns hover enter/leave handlers for subtle directional arrow micro-interactions.
 */
export function createButtonHoverHandlers(arrowEl: HTMLElement | null) {
  return {
    onEnter: () => {
      if (!arrowEl || prefersReducedMotion()) return;
      gsap.to(arrowEl, {
        x: 4,
        duration: 0.32,
        ease: LUXURY_EASE,
      });
    },
    onLeave: () => {
      if (!arrowEl || prefersReducedMotion()) return;
      gsap.to(arrowEl, {
        x: 0,
        duration: 0.32,
        ease: LUXURY_EASE,
      });
    },
  };
}
