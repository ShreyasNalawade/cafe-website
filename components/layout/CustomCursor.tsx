'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '@/components/animations/animationUtils';

type CursorMode = 'default' | 'link' | 'button' | 'image';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!finePointer.matches || prefersReducedMotion()) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setEnabled(true);
    });

    const handleMediaChange = () => {
      setEnabled(finePointer.matches && !prefersReducedMotion());
    };

    finePointer.addEventListener('change', handleMediaChange);
    return () => {
      window.cancelAnimationFrame(frame);
      finePointer.removeEventListener('change', handleMediaChange);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !ringRef.current || !dotRef.current) return;

    const ring = ringRef.current;
    const dot = dotRef.current;

    const xToRing = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const yToRing = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });
    const xToDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power2.out' });
    const yToDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power2.out' });

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return 'default';
      const cursorAttrEl = target.closest('[data-cursor]');
      const attr = cursorAttrEl?.getAttribute('data-cursor');
      if (attr === 'image') return 'image';
      if (attr === 'button') return 'button';
      if (attr === 'link') return 'link';
      if (target.closest('a, button, [role="button"]')) return 'link';
      return 'default';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      xToRing(e.clientX);
      yToRing(e.clientY);
      xToDot(e.clientX);
      yToDot(e.clientY);

      const nextMode = resolveMode(e.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      modeRef.current = 'default';
      setVisible(false);
      setMode('default');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isImage = mode === 'image';
  const isAction = mode === 'button' || mode === 'link';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center ${
          isImage
            ? 'h-16 w-16 border-[#C9A477]/80 bg-[#17100D]/40 backdrop-blur-[2px]'
            : isAction
              ? 'h-11 w-11 border-[#F3E9D8]/80 bg-[#C9A477]/10'
              : 'h-7 w-7 border-[#C9A477]/45 bg-transparent'
        }`}
      >
        <span
          className={`font-sans text-[8px] tracking-[0.22em] uppercase text-[#F3E9D8] transition-opacity duration-200 ${
            isImage ? 'opacity-100' : 'opacity-0'
          }`}
        >
          View
        </span>
      </div>

      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F3E9D8] transition-[width,height,opacity] duration-200 ${
          isImage ? 'h-0 w-0 opacity-0' : isAction ? 'h-1.5 w-1.5 opacity-90' : 'h-1.5 w-1.5 opacity-80'
        }`}
      />
    </div>
  );
}
