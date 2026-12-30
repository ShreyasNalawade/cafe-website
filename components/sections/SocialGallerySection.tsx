'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BRAND, SOCIAL_MOMENTS } from '@/config/brand';
import { GALLERY_IMAGE_MAP } from '@/components/gallery/GalleryImages';
import { Container } from '@/components/ui/Container';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function SocialGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const words = sectionRef.current.querySelectorAll('.social-head-word');
      if (words.length > 0) {
        animateMaskedReveal(words, {
          trigger: sectionRef.current,
          start: 'top 82%',
          stagger: 0.05,
        });
      }

      if (topRuleRef.current) {
        animateHorizontalRule(topRuleRef.current, {
          trigger: sectionRef.current,
          start: 'top 80%',
        });
      }

      const tiles = sectionRef.current.querySelectorAll('.social-tile');
      if (tiles.length > 0) {
        gsap.from(tiles, {
          y: 20,
          opacity: 0,
          stagger: 0.06,
          duration: 0.8,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  const hasLiveInstagramUrl = Boolean(BRAND.contact.instagramUrl);

  return (
    <section
      id="follow-moment"
      ref={sectionRef}
      aria-labelledby="social-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-24 sm:py-32"
    >
      <Container size="wide" className="relative z-20">
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5 text-[#C9A477]">
              <span aria-hidden="true" className="h-px w-7 bg-[#C9A477]/55" />
              <span className="type-eyebrow">Journal Preview</span>
            </div>

            <h2
              id="social-heading"
              className="mt-5 font-serif text-[clamp(2.2rem,4.1vw,4rem)] leading-[1.0] font-normal text-[#F8F5EF]"
            >
              <SplitWords
                text="FOLLOW THE NOIRÉ MOMENT."
                wordClassName="social-head-word"
                highlightWords={['NOIRÉ', 'MOMENT']}
                highlightClassName="italic text-[#C9A477]"
              />
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="type-body text-[#D9C9B3]">
              Coffee, conversations, and moments worth sharing.
            </p>

            {/* Configurable Instagram Placeholder / Link */}
            {hasLiveInstagramUrl ? (
              <a
                href={BRAND.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="nav-link-underline inline-flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#C9A477] uppercase transition-colors hover:text-[#F3E9D8]"
              >
                <span>{BRAND.contact.instagramHandle}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <div
                aria-label="Instagram handle placeholder"
                className="inline-flex items-center gap-3 rounded-full border border-[#C9A477]/28 bg-[#24150F]/80 px-4 py-2 text-[10.5px] tracking-[0.2em] text-[#D9C9B3] uppercase"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#C9A477]"
                />
                <span>{BRAND.contact.instagramHandle}</span>
              </div>
            )}
          </div>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/16"
        />

        {/* 6-Tile Visual Journal Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
          {SOCIAL_MOMENTS.map((tile, index) => (
            <figure
              key={tile.id}
              className="social-tile group relative overflow-hidden bg-[#24150F]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={GALLERY_IMAGE_MAP[tile.imageKey]}
                  alt={tile.alt}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 16vw"
                  className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17100D]/80 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
                />
              </div>

              <figcaption className="absolute right-3 bottom-3 left-3 flex items-baseline justify-between gap-2 text-[9.5px] tracking-[0.2em] text-[#F3E9D8] uppercase">
                <span>{tile.label}</span>
                <span className="font-serif italic text-[#C9A477]">
                  0{index + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
