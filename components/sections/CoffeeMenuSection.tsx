'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  MENU_CATEGORIES,
  MENU_PRODUCTS,
  type CoffeeProduct,
  type MenuCategory,
} from '@/config/menu';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SplitWords } from '@/components/ui/AnimatedText';
import { ProductCard } from '@/components/menu/ProductCard';

const DynamicProductDetailModal = dynamic(
  () =>
    import('@/components/menu/ProductDetailModal').then(
      (mod) => mod.ProductDetailModal
    ),
  { ssr: false }
);
import {
  animateHorizontalRule,
  animateMaskedReveal,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function CoffeeMenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);
  const triggerElRef = useRef<HTMLElement | null>(null);

  const [activeCategory, setActiveCategory] =
    useState<MenuCategory>('ALL COFFEE');
  const [selectedProduct, setSelectedProduct] = useState<CoffeeProduct | null>(
    null
  );
  const [modalMounted, setModalMounted] = useState(false);

  const motionReduced = useReducedMotion();

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'ALL COFFEE') return MENU_PRODUCTS;
    return MENU_PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Keep ScrollTrigger triggers below this section aligned when grid height changes
  useEffect(() => {
    ensureGSAPRegistered();
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);

    return () => window.clearTimeout(timer);
  }, [activeCategory]);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const headingWords =
        sectionRef.current.querySelectorAll('.menu-head-word');
      if (headingWords.length > 0) {
        animateMaskedReveal(headingWords, {
          trigger: sectionRef.current,
          start: 'top 80%',
          stagger: 0.055,
        });
      }

      if (topRuleRef.current) {
        animateHorizontalRule(topRuleRef.current, {
          trigger: sectionRef.current,
          start: 'top 78%',
        });
      }

      const fades = sectionRef.current.querySelectorAll('.menu-reveal');
      if (fades.length > 0) {
        gsap.from(fades, {
          y: 20,
          opacity: 0,
          stagger: 0.09,
          duration: 0.85,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  const handleSelectProduct = useCallback(
    (product: CoffeeProduct, triggerEl: HTMLElement | null) => {
      triggerElRef.current = triggerEl;
      setModalMounted(true);
      setSelectedProduct(product);
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  return (
    <section
      id="coffee"
      ref={sectionRef}
      aria-labelledby="coffee-menu-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-24 sm:py-32 lg:py-40"
    >
      <Container size="wide" className="relative z-20">
        {/* Editorial Menu Header */}
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end lg:pb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              indexLabel="03"
              eyebrow="THE NOIRÉ COLLECTION"
              title={
                <span id="coffee-menu-heading" className="block">
                  <SplitWords
                    text="DISCOVER YOUR"
                    wordClassName="menu-head-word"
                  />
                  <br />
                  <SplitWords
                    text="PERFECT CUP."
                    wordClassName="menu-head-word"
                    highlightWords={['PERFECT', 'CUP']}
                    highlightClassName="italic text-[#C9A477]"
                  />
                </span>
              }
            />
          </div>

          <div className="menu-reveal flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="type-body max-w-md text-[#D9C9B3]">
              Thoughtfully sourced. Carefully crafted. Made to be remembered.
            </p>
            <p className="text-[11px] tracking-[0.22em] text-[#AFA194] uppercase">
              Showing {filteredProducts.length} of {MENU_PRODUCTS.length}{' '}
              Creations
            </p>
          </div>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/18"
        />

        {/* Interactive Category Filter Bar */}
        <nav
          aria-label="Coffee menu categories"
          className="menu-reveal mt-10 flex flex-wrap items-center gap-2.5 sm:gap-3"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                data-cursor="button"
                className={`relative min-h-[42px] cursor-pointer rounded-full border px-5 py-2 text-[10.5px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A477] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17100D] ${
                  isActive
                    ? 'border-[#F3E9D8] text-[#17100D]'
                    : 'border-[#C9A477]/28 text-[#AFA194] hover:border-[#C9A477]/65 hover:text-[#F8F5EF]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={
                      motionReduced ? undefined : 'active-menu-category-pill'
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 340,
                      damping: 32,
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 -z-0 rounded-full bg-[#F3E9D8]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </nav>

        {/* Filtered Product Grid */}
        <motion.div
          layout={!motionReduced}
          className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onSelect={handleSelectProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      {/* Accessible Product Detail Modal / Mobile Bottom Sheet (lazy chunk) */}
      {modalMounted && (
        <DynamicProductDetailModal
          product={selectedProduct}
          onClose={handleCloseModal}
          restoreFocusRef={triggerElRef}
        />
      )}
    </section>
  );
}
