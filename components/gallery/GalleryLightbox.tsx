'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { GalleryFrame } from '@/config/brand';
import { GALLERY_IMAGE_MAP } from './GalleryImages';
import { useAnimationContext } from '@/components/animations/AnimationProvider';

interface GalleryLightboxProps {
  frames: readonly GalleryFrame[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  restoreFocusRef?: React.RefObject<HTMLElement | null>;
}

export function GalleryLightbox({
  frames,
  activeIndex,
  onClose,
  onChangeIndex,
  restoreFocusRef,
}: GalleryLightboxProps) {
  const { setScrollLocked } = useAnimationContext();
  const reducedMotion = useReducedMotion();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  const isOpen = activeIndex !== null && frames[activeIndex] !== undefined;
  const activeFrame = isOpen ? frames[activeIndex] : null;

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Lock page scrolling & isolate background with `inert` when open
  useEffect(() => {
    const shell = document.getElementById('page-shell');

    if (isOpen) {
      wasOpenRef.current = true;
      setScrollLocked(true);
      shell?.setAttribute('inert', '');

      const raf = window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });

      return () => {
        window.cancelAnimationFrame(raf);
        shell?.removeAttribute('inert');
        setScrollLocked(false);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      shell?.removeAttribute('inert');
      setScrollLocked(false);
      restoreFocusRef?.current?.focus();
    }
  }, [isOpen, restoreFocusRef, setScrollLocked]);

  // Keyboard support: Escape, ArrowLeft, ArrowRight, and Tab focus trap
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + frames.length) % frames.length);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % frames.length);
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, frames.length, isOpen, onChangeIndex, onClose]);

  if (!mounted) {
    return null;
  }

  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + frames.length) % frames.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % frames.length);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && activeFrame && activeIndex !== null && (
        <motion.div
          key="gallery-lightbox-backdrop"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          aria-describedby="lightbox-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.32 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0c0705]/94 px-4 py-5 backdrop-blur-md sm:px-8 sm:py-7 lg:px-14"
        >
          {/* Top Bar: Plate Index & Close */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between border-b border-[#C9A477]/18 pb-4"
          >
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase">
              <span className="font-serif text-sm italic text-[#C9A477]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(frames.length).padStart(2, '0')}
              </span>
              <span className="hidden text-[#AFA194] sm:inline">
                {activeFrame.theme}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#C9A477]/35 px-4 text-[10.5px] tracking-[0.22em] text-[#F3E9D8] uppercase transition-colors hover:border-[#F3E9D8] hover:bg-[#F3E9D8] hover:text-[#17100D]"
            >
              <span>Close</span>
              <span aria-hidden="true" className="text-base leading-none">
                ×
              </span>
            </button>
          </div>

          {/* Center Image Stage with Touch Swipe & Side Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
              const delta = endX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (delta > 45) goPrev();
              else if (delta < -45) goNext();
            }}
            className="relative my-auto flex w-full flex-1 items-center justify-center py-4 sm:py-6"
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9A477]/30 text-[#F3E9D8] transition-colors hover:border-[#F3E9D8] hover:bg-[#F3E9D8] hover:text-[#17100D] md:inline-flex"
            >
              <span aria-hidden="true" className="text-lg">
                &larr;
              </span>
            </button>

            <div className="relative mx-auto h-[58vh] w-full max-w-4xl overflow-hidden sm:h-[64vh] md:mx-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFrame.id}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.985 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.985 }
                  }
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={GALLERY_IMAGE_MAP[activeFrame.imageKey]}
                    alt={activeFrame.alt}
                    fill
                    sizes="(max-width: 768px) 95vw, 80vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9A477]/30 text-[#F3E9D8] transition-colors hover:border-[#F3E9D8] hover:bg-[#F3E9D8] hover:text-[#17100D] md:inline-flex"
            >
              <span aria-hidden="true" className="text-lg">
                &rarr;
              </span>
            </button>
          </div>

          {/* Bottom Caption & Mobile Touch Nav */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col gap-4 border-t border-[#C9A477]/18 pt-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <h2
                id="lightbox-title"
                className="font-serif text-2xl text-[#F8F5EF]"
              >
                {activeFrame.title}
              </h2>
              <p
                id="lightbox-caption"
                className="mt-1 text-sm text-[#AFA194]"
              >
                {activeFrame.caption}
              </p>
            </div>

            <div className="flex items-center gap-3 md:hidden">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-[#C9A477]/35 px-5 text-[11px] tracking-[0.2em] text-[#F3E9D8] uppercase"
              >
                &larr; Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-[#C9A477]/35 px-5 text-[11px] tracking-[0.2em] text-[#F3E9D8] uppercase"
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
