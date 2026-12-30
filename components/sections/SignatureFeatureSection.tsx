'use client';

import { useCallback, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SIGNATURE_PRODUCT, type CoffeeProduct } from '@/config/menu';
import { MENU_IMAGE_MAP } from '@/components/menu/MenuImages';
import { Container } from '@/components/ui/Container';

const DynamicProductDetailModal = dynamic(
  () =>
    import('@/components/menu/ProductDetailModal').then(
      (mod) => mod.ProductDetailModal
    ),
  { ssr: false }
);
import { Button } from '@/components/ui/Button';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateImageReveal,
  animateMaskedReveal,
  attachParallaxMedia,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function SignatureFeatureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const [detailProduct, setDetailProduct] = useState<CoffeeProduct | null>(
    null
  );
  const [modalMounted, setModalMounted] = useState(false);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const words = sectionRef.current.querySelectorAll('.sig-head-word');
      if (words.length > 0) {
        animateMaskedReveal(words, {
          trigger: sectionRef.current,
          start: 'top 78%',
          stagger: 0.055,
        });
      }

      if (ruleRef.current) {
        animateHorizontalRule(ruleRef.current, {
          trigger: sectionRef.current,
          start: 'top 76%',
        });
      }

      const fades = sectionRef.current.querySelectorAll('.sig-fade');
      if (fades.length > 0) {
        gsap.from(fades, {
          y: 22,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }

      if (frameRef.current) {
        animateImageReveal(frameRef.current, mediaRef.current, {
          trigger: frameRef.current,
          start: 'top 82%',
        });
        if (mediaRef.current) {
          attachParallaxMedia(frameRef.current, mediaRef.current, 6);
        }
      }
    },
    { scope: sectionRef }
  );

  const handleOpenDetail = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      triggerRef.current = e.currentTarget;
      setModalMounted(true);
      setDetailProduct(SIGNATURE_PRODUCT);
    },
    []
  );

  const handleCloseDetail = useCallback(() => {
    setDetailProduct(null);
  }, []);

  return (
    <section
      id="signature-creation"
      ref={sectionRef}
      aria-labelledby="signature-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/15 bg-[#24150F] py-28 sm:py-36 lg:py-44"
    >
      {/* Subtle architectural decorative geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[22%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9A477]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[22%] h-[25rem] w-[25rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9A477]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(184,121,70,0.14),transparent_60%)]"
      />

      <Container size="wide" className="relative z-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left: Sculptural Product Frame */}
          <div className="lg:col-span-5">
            <figure className="relative">
              <div
                ref={frameRef}
                data-cursor="image"
                className="group relative aspect-[3/4] w-full overflow-hidden bg-[#17100D]"
              >
                <div ref={mediaRef} className="relative h-full w-full">
                  <Image
                    src={MENU_IMAGE_MAP[SIGNATURE_PRODUCT.imageKey]}
                    alt={SIGNATURE_PRODUCT.alt}
                    fill
                    loading="lazy"
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17100D]/55 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/22"
                />
              </div>

              <figcaption className="sig-fade mt-5 flex items-center justify-between text-[11px] tracking-[0.22em] text-[#AFA194] uppercase">
                <span>{SIGNATURE_PRODUCT.name}</span>
                <span className="text-[#C9A477]">
                  {SIGNATURE_PRODUCT.priceFormatted}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right: Oversized Editorial Feature Copy */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="sig-fade flex items-center gap-3.5 text-[#C9A477]">
              <span className="font-serif text-sm italic">House Signature</span>
              <span aria-hidden="true" className="h-px w-7 bg-[#C9A477]/55" />
              <span className="type-eyebrow">
                {SIGNATURE_PRODUCT.categoryLabel}
              </span>
            </div>

            <h2
              id="signature-heading"
              className="mt-7 font-serif text-[clamp(2.55rem,5vw,5.1rem)] leading-[0.97] font-normal tracking-[-0.02em] text-[#F8F5EF]"
            >
              <SplitWords
                text="NOT JUST COFFEE."
                wordClassName="sig-head-word"
              />
              <br />
              <SplitWords
                text="A SIGNATURE."
                wordClassName="sig-head-word"
                highlightWords={['SIGNATURE']}
                highlightClassName="italic text-[#C9A477]"
              />
            </h2>

            <div
              ref={ruleRef}
              aria-hidden="true"
              className="mt-9 h-px w-full max-w-lg bg-gradient-to-r from-[#C9A477]/65 via-[#C9A477]/25 to-transparent"
            />

            <p className="sig-fade mt-7 max-w-lg font-serif text-[clamp(1.3rem,1.9vw,1.7rem)] leading-[1.45] text-[#F3E9D8]">
              Some flavours stay with you long after the final sip.
            </p>

            <p className="sig-fade type-body mt-5 max-w-lg text-[#AFA194]">
              {SIGNATURE_PRODUCT.editorialDescription}
            </p>

            {/* Key Product Metrics Strip */}
            <div className="sig-fade mt-10 grid max-w-lg grid-cols-3 gap-6 border-y border-[#C9A477]/18 py-6">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#AFA194] uppercase">
                  Creation
                </p>
                <p className="mt-1.5 font-serif text-lg text-[#F3E9D8]">
                  {SIGNATURE_PRODUCT.name}
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#AFA194] uppercase">
                  Profile
                </p>
                <p className="mt-1.5 font-serif text-lg italic text-[#D9C9B3]">
                  {SIGNATURE_PRODUCT.characteristics.join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#AFA194] uppercase">
                  Tariff
                </p>
                <p className="mt-1.5 font-serif text-2xl text-[#C9A477]">
                  {SIGNATURE_PRODUCT.priceFormatted}
                </p>
              </div>
            </div>

            <div className="sig-fade mt-9 flex flex-wrap items-center gap-5">
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={handleOpenDetail}
              >
                Inspect Signature Notes
              </Button>
              <span className="text-[11px] tracking-[0.2em] text-[#AFA194] uppercase">
                {SIGNATURE_PRODUCT.servingNotes}
              </span>
            </div>
          </div>
        </div>
      </Container>

      {modalMounted && (
        <DynamicProductDetailModal
          product={detailProduct}
          onClose={handleCloseDetail}
          restoreFocusRef={triggerRef}
        />
      )}
    </section>
  );
}
