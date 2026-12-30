'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  animateHorizontalRule,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function FooterReveal({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!containerRef.current || prefersReducedMotion()) return;

      const rule = containerRef.current.querySelector<HTMLElement>('.footer-rule');
      if (rule) {
        animateHorizontalRule(rule, {
          trigger: containerRef.current,
          start: 'top 90%',
        });
      }

      const items = containerRef.current.querySelectorAll('.footer-reveal-item');
      if (items.length > 0) {
        gsap.from(items, {
          y: 20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.9,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return <div ref={containerRef}>{children}</div>;
}
