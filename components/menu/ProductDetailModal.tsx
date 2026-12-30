'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { CoffeeProduct } from '@/config/menu';
import { MENU_IMAGE_MAP } from './MenuImages';
import { useAnimationContext } from '@/components/animations/AnimationProvider';

interface ProductDetailModalProps {
  product: CoffeeProduct | null;
  onClose: () => void;
  restoreFocusRef?: React.RefObject<HTMLElement | null>;
}

export function ProductDetailModal({
  product,
  onClose,
  restoreFocusRef,
}: ProductDetailModalProps) {
  const { setScrollLocked } = useAnimationContext();
  const reducedMotion = useReducedMotion();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Lock page scroll & isolate #page-shell with `inert` when open
  useEffect(() => {
    const shell = document.getElementById('page-shell');

    if (product) {
      wasOpenRef.current = true;
      setScrollLocked(true);
      shell?.setAttribute('inert', '');

      const raf = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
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
  }, [product, restoreFocusRef, setScrollLocked]);

  // Escape key dismissal and Tab focus trapping inside the dialog
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [product, onClose]);

  if (!mounted) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.32 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0d0806]/82 p-0 backdrop-blur-md sm:items-center sm:p-6 lg:p-10"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            aria-describedby="product-modal-description"
            data-lenis-prevent
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            transition={{
              duration: reducedMotion ? 0.01 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-[#C9A477]/28 bg-[#17100D] shadow-[0_32px_80px_rgba(0,0,0,0.75)] sm:rounded-none"
          >
            {/* Mobile drag handle visual cue */}
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-1 w-10 rounded-full bg-[#C9A477]/35 sm:hidden"
            />

            {/* Accessible Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={`Close ${product.name} details`}
              className="absolute top-4 right-4 z-20 inline-flex h-11 items-center gap-2 rounded-full border border-[#C9A477]/35 bg-[#17100D]/85 px-4 text-[10.5px] tracking-[0.2em] text-[#F3E9D8] uppercase backdrop-blur-sm transition-colors duration-300 hover:border-[#F3E9D8] hover:bg-[#F3E9D8] hover:text-[#17100D] sm:top-6 sm:right-6"
            >
              <span>Close</span>
              <span aria-hidden="true" className="text-base leading-none">
                ×
              </span>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Large Product Photography */}
              <div className="relative aspect-[4/3] w-full bg-[#24150F] md:col-span-6 md:aspect-auto md:min-h-[520px]">
                <Image
                  src={MENU_IMAGE_MAP[product.imageKey]}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17100D]/55 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#17100D]/40"
                />
              </div>

              {/* Editorial Product Specifications */}
              <div className="flex flex-col justify-between p-6 sm:p-10 md:col-span-6 md:p-11">
                <div>
                  <div className="flex items-center gap-3 text-[#C9A477]">
                    <span className="font-serif text-sm italic">
                      {product.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-[#C9A477]/50"
                    />
                    <span className="text-[10.5px] tracking-[0.24em] uppercase">
                      {product.categoryLabel}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#C9A477]/16 pb-5">
                    <h2
                      id="product-modal-title"
                      className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.02] text-[#F8F5EF]"
                    >
                      {product.name}
                    </h2>
                    <span className="font-serif text-2xl text-[#C9A477] sm:text-3xl">
                      {product.priceFormatted}
                    </span>
                  </div>

                  <p
                    id="product-modal-description"
                    className="mt-5 font-serif text-xl leading-[1.45] text-[#F3E9D8]"
                  >
                    {product.description}
                  </p>

                  <p className="type-body mt-4 text-sm text-[#AFA194]">
                    {product.editorialDescription}
                  </p>

                  {/* Flavor Characteristics */}
                  <div className="mt-7">
                    <p className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                      Flavor Characteristics
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {product.characteristics.map((trait) => (
                        <li
                          key={trait}
                          className="rounded-full border border-[#C9A477]/30 bg-[#24150F] px-3.5 py-1.5 text-[10.5px] tracking-[0.18em] text-[#F3E9D8] uppercase"
                        >
                          {trait}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Coffee Intensity Indicator */}
                  <div className="mt-7 border-t border-[#C9A477]/15 pt-6">
                    <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase">
                      <span className="text-[#AFA194]">Coffee Intensity</span>
                      <span className="text-[#F3E9D8]">
                        {product.intensity} / 5 · {product.intensityLabel}
                      </span>
                    </div>

                    <div
                      role="img"
                      aria-label={`Coffee intensity ${product.intensity} out of 5: ${product.intensityLabel}`}
                      className="mt-3 grid grid-cols-5 gap-2"
                    >
                      {[1, 2, 3, 4, 5].map((level) => {
                        const active = level <= product.intensity;
                        return (
                          <span
                            key={level}
                            className={`h-1.5 rounded-full transition-colors ${
                              active ? 'bg-[#C9A477]' : 'bg-[#302018]'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Serving Presentation Footer */}
                <div className="mt-8 border-t border-[#C9A477]/15 pt-5">
                  <p className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                    Atelier Presentation
                  </p>
                  <p className="mt-1.5 text-xs tracking-wide text-[#D9C9B3]">
                    {product.servingNotes}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
