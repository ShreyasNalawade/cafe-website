'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type Lenis from 'lenis';
import { ensureGSAPRegistered } from './animationUtils';

interface AnimationContextValue {
  lenis: Lenis | null;
  setLenisInstance: (instance: Lenis | null) => void;
  scrollToTarget: (target: string, offset?: number) => void;
  setScrollLocked: (locked: boolean) => void;
  preloaderReady: boolean;
  markPreloaderDone: () => void;
}

const AnimationContext = createContext<AnimationContextValue | null>(null);

export function AnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [preloaderReady, setPreloaderReady] = useState(false);

  useEffect(() => {
    ensureGSAPRegistered();
  }, []);

  const setLenisInstance = useCallback((instance: Lenis | null) => {
    setLenis(instance);
  }, []);

  const markPreloaderDone = useCallback(() => {
    setPreloaderReady(true);
  }, []);

  const setScrollLocked = useCallback(
    (locked: boolean) => {
      if (typeof document === 'undefined') return;

      if (locked) {
        lenis?.stop();
        document.documentElement.style.overflow = 'hidden';
      } else {
        lenis?.start();
        document.documentElement.style.overflow = '';
      }
    },
    [lenis]
  );

  const scrollToTarget = useCallback(
    (target: string, offset = -72) => {
      if (typeof window === 'undefined') return;

      const element =
        target === '#' || target === '#top'
          ? document.body
          : document.querySelector<HTMLElement>(target);

      if (!element) return;

      if (lenis) {
        lenis.scrollTo(target === '#home' ? 0 : element, {
          offset: target === '#home' ? 0 : offset,
          duration: 1.15,
        });
      } else {
        const reduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        if (target === '#home') {
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        } else {
          element.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      }
    },
    [lenis]
  );

  return (
    <AnimationContext.Provider
      value={{
        lenis,
        setLenisInstance,
        scrollToTarget,
        setScrollLocked,
        preloaderReady,
        markPreloaderDone,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimationContext(): AnimationContextValue {
  const ctx = useContext(AnimationContext);
  if (!ctx) {
    throw new Error(
      'useAnimationContext must be used within an AnimationProvider'
    );
  }
  return ctx;
}
