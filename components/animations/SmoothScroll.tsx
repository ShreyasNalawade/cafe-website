'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAnimationContext } from './AnimationProvider';
import { ensureGSAPRegistered, prefersReducedMotion } from './animationUtils';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const { setLenisInstance, scrollToTarget } = useAnimationContext();

  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href^="#"]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;

      const destination = document.querySelector(href);
      if (!destination) return;

      event.preventDefault();
      scrollToTarget(href);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, [scrollToTarget]);

  useEffect(() => {
    ensureGSAPRegistered();

    const reducedMotion = prefersReducedMotion();
    if (reducedMotion) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
      autoRaf: false,
      anchors: false,
      respectReducedMotion: true,
    });

    setLenisInstance(lenis);

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on('scroll', handleScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let isDisposed = false;

    // Ensure triggers below pinned sections compute against final layout offsets
    const refreshId = window.requestAnimationFrame(() => {
      if (!isDisposed) {
        ScrollTrigger.refresh();
      }
    });

    // Refresh ScrollTrigger once web fonts settle to ensure accurate offsets
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isDisposed) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(refreshId);
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [setLenisInstance]);

  return <>{children}</>;
}
