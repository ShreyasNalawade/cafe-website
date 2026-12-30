'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import momentBackdropImg from '@/public/images/gallery/atelier-bar.jpg';
import { Container } from '@/components/ui/Container';
import { MaskedLine } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  attachParallaxMedia,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function BrandMomentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgMediaRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      if (bgMediaRef.current) {
        attachParallaxMedia(sectionRef.current, bgMediaRef.current, 8);
      }

      const lines = sectionRef.current.querySelectorAll('.moment-banner-line');
      if (lines.length > 0) {
        animateMaskedReveal(lines, {
          trigger: sectionRef.current,
          start: 'top 72%',
          stagger: 0.12,
          duration: 1.05,
        });
      }

      if (ruleRef.current) {
        animateHorizontalRule(ruleRef.current, {
          trigger: sectionRef.current,
          start: 'top 70%',
          origin: 'center center',
        });
      }

      const fades = sectionRef.current.querySelectorAll('.moment-banner-fade');
      if (fades.length > 0) {
        gsap.from(fades, {
          y: 22,
          opacity: 0,
          stagger: 0.12,
          delay: 0.25,
          duration: 0.9,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="brand-moment"
      ref={sectionRef}
      aria-labelledby="brand-moment-heading"
      className="relative flex min-h-[76svh] items-center overflow-hidden border-t border-[#C9A477]/15 bg-[#17100D] py-28 sm:min-h-[84svh] sm:py-36"
    >
      {/* Full-Width Atmospheric Parallax Photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15] select-none overflow-hidden"
      >
        <div ref={bgMediaRef} className="relative h-full w-full">
          <Image
            src={momentBackdropImg}
            alt=""
            fill
            loading="lazy"
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
        </div>

        {/* Rich editorial contrast overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#24150F] via-[#17100D]/62 to-[#17100D]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(23,16,13,0.45),rgba(23,16,13,0.88)_75%)]" />
      </div>

      <Container size="narrow" className="relative z-20 text-center">
        <p className="moment-banner-fade type-eyebrow text-[#C9A477]">
          Atelier Pause
        </p>

        <h2
          id="brand-moment-heading"
          className="mt-7 font-serif text-[clamp(2.75rem,6vw,6rem)] leading-[0.96] font-normal tracking-[-0.02em] text-[#F8F5EF]"
        >
          <MaskedLine lineClassName="moment-banner-line">
            TAKE A MOMENT.
          </MaskedLine>
          <MaskedLine
            lineClassName="moment-banner-line"
            className="mt-2"
          >
            <span className="italic text-[#F3E9D8]">MAKE IT YOURS.</span>
          </MaskedLine>
        </h2>

        <div
          ref={ruleRef}
          aria-hidden="true"
          className="mx-auto mt-10 h-px w-44 bg-[#C9A477]/55"
        />

        <p className="moment-banner-fade mx-auto mt-8 max-w-lg font-serif text-[clamp(1.25rem,1.9vw,1.65rem)] leading-[1.45] text-[#D9C9B3]">
          Because the best moments are often found in the simplest things.
        </p>
      </Container>
    </section>
  );
}
