'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BRAND } from '@/config/brand';
import { useAnimationContext } from '@/components/animations/AnimationProvider';
import {
  CURTAIN_EASE,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function Preloader() {
  const { markPreloaderDone } = useAnimationContext();
  const [unmounted, setUnmounted] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (prefersReducedMotion()) {
      const id = window.requestAnimationFrame(() => {
        markPreloaderDone();
        setUnmounted(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    let cancelled = false;
    let exited = false;

    const bar = barFillRef.current;
    const root = rootRef.current;
    const wordmark = wordmarkRef.current;
    const subtitle = subtitleRef.current;

    if (!root || !bar || !wordmark || !subtitle) {
      markPreloaderDone();
      const id = window.requestAnimationFrame(() => setUnmounted(true));
      return () => window.cancelAnimationFrame(id);
    }

    // Subtle initial typography entry
    const introTl = gsap.timeline();
    introTl
      .fromTo(
        wordmark,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: LUXURY_EASE }
      )
      .fromTo(
        subtitle,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: LUXURY_EASE },
        '-=0.25'
      )
      .to(
        bar,
        { scaleX: 0.65, duration: 0.45, ease: 'power2.out' },
        0.05
      );

    const finishPreloader = () => {
      if (cancelled || exited) return;
      exited = true;

      const exitTl = gsap.timeline({
        onComplete: () => {
          if (!cancelled) {
            markPreloaderDone();
            setUnmounted(true);
          }
        },
      });

      exitTl
        .to(bar, {
          scaleX: 1,
          duration: 0.25,
          ease: 'power2.out',
        })
        .to(
          [wordmark, subtitle],
          {
            y: -14,
            opacity: 0,
            duration: 0.32,
            stagger: 0.04,
            ease: 'power2.in',
          },
          '-=0.05'
        )
        .to(
          root,
          {
            yPercent: -100,
            duration: 0.65,
            ease: CURTAIN_EASE,
          },
          '-=0.14'
        );
    };

    const waitForFonts = document.fonts?.ready
      ? document.fonts.ready.catch(() => undefined)
      : Promise.resolve();

    const waitForDocument =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            const done = () => resolve();
            window.addEventListener('load', done, { once: true });
            window.addEventListener('error', done, { once: true });
          });

    // Hard cap at 900ms so no slow asset or network hiccup ever delays usability
    const safetyTimer = window.setTimeout(finishPreloader, 900);
    const minVisibleTimer = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 360);
    });

    Promise.all([waitForFonts, waitForDocument, minVisibleTimer])
      .then(() => {
        window.clearTimeout(safetyTimer);
        finishPreloader();
      })
      .catch(() => {
        window.clearTimeout(safetyTimer);
        finishPreloader();
      });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      introTl.kill();
    };
  }, [markPreloaderDone]);

  if (unmounted) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#17100D] px-6 select-none"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(184,121,70,0.12),transparent_60%)]"
      />

      <div className="relative flex flex-col items-center text-center">
        <div ref={wordmarkRef} className="overflow-hidden">
          <span className="font-serif text-4xl tracking-[0.28em] text-[#F8F5EF] sm:text-5xl">
            {BRAND.name}
          </span>
        </div>

        <p
          ref={subtitleRef}
          className="mt-3 text-[10px] tracking-[0.34em] text-[#C9A477] uppercase"
        >
          {BRAND.tagline}
        </p>

        <div className="mt-7 h-px w-36 overflow-hidden bg-[#C9A477]/20">
          <div
            ref={barFillRef}
            className="h-full w-full origin-left scale-x-0 bg-[#C9A477]"
          />
        </div>
      </div>
    </div>
  );
}
