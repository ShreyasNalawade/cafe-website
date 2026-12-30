'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import slowRitualImg from '@/public/images/intro/slow-ritual-pour.jpg';
import { Container } from '@/components/ui/Container';
import { MaskedLine, SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateImageReveal,
  animateMaskedReveal,
  animateTrackingSettle,
  attachParallaxMedia,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextureRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      // Subtle atmospheric coffee texture reveal behind the editorial statement
      if (bgTextureRef.current) {
        gsap.fromTo(
          bgTextureRef.current,
          { opacity: 0.02, scale: 1.08 },
          {
            opacity: 0.14,
            scale: 1,
            duration: 1.5,
            ease: LUXURY_EASE,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      // 1. Line 1 masked word-by-word reveal ("COFFEE IS NOT JUST A DRINK.")
      const line1Words = sectionRef.current.querySelectorAll('.intro-line1-word');
      if (line1Words.length > 0) {
        animateMaskedReveal(line1Words, {
          trigger: sectionRef.current,
          start: 'top 76%',
          stagger: 0.055,
          duration: 0.9,
        });
      }

      // 2. Line 2 delayed masked reveal ("IT'S A MOMENT.") + subtle letter-spacing settle
      const line2 = sectionRef.current.querySelector('.intro-line2');
      if (line2) {
        animateMaskedReveal(line2, {
          trigger: sectionRef.current,
          start: 'top 76%',
          delay: 0.36,
          duration: 1.0,
        });
        animateTrackingSettle(line2, {
          trigger: sectionRef.current,
          start: 'top 76%',
          delay: 0.36,
          fromSpacing: '0.05em',
        });
      }

      // 3. Thin decorative rule draws horizontally across the section
      if (ruleRef.current) {
        animateHorizontalRule(ruleRef.current, {
          trigger: sectionRef.current,
          start: 'top 74%',
          delay: 0.45,
        });
      }

      // 4. Supporting paragraph + telemetry staggered fade-in
      const fadeTargets = sectionRef.current.querySelectorAll('.intro-fade');
      if (fadeTargets.length > 0) {
        gsap.from(fadeTargets, {
          y: 22,
          opacity: 0,
          stagger: 0.12,
          delay: 0.48,
          duration: 0.9,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        });
      }

      // 5. Right portrait curtain reveal + continuous subtle scroll parallax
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

  return (
    <section
      id="the-ritual"
      ref={sectionRef}
      aria-labelledby="intro-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-28 sm:py-36 lg:py-44"
    >
      {/* Subtle atmospheric coffee pour texture revealed behind typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div
          ref={bgTextureRef}
          className="relative h-full w-full opacity-[0.12]"
        >
          <Image
            src={slowRitualImg}
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center blur-[2px] saturate-75"
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(23,16,13,0.78),#17100D_74%)]" />
      </div>

      <Container size="wide" className="relative z-20">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Masked Editorial Statement */}
          <div className="lg:col-span-7">
            <div className="intro-fade flex items-center gap-3.5 text-[#C9A477]">
              <span className="font-serif text-sm italic tracking-wider text-[#C9A477]/80">
                01
              </span>
              <span aria-hidden="true" className="h-px w-7 bg-[#C9A477]/50" />
              <span className="type-eyebrow">The Ritual</span>
            </div>

            <h2
              id="intro-heading"
              className="mt-8 font-serif text-[clamp(2.55rem,5.2vw,5.4rem)] leading-[0.98] font-normal tracking-[-0.02em] text-[#F8F5EF]"
            >
              <SplitWords
                text="COFFEE IS NOT JUST A DRINK."
                wordClassName="intro-line1-word"
              />
              <MaskedLine
                lineClassName="intro-line2"
                className="mt-2 sm:mt-3"
              >
                <span className="italic text-[#C9A477]">
                  IT&apos;S A MOMENT.
                </span>
              </MaskedLine>
            </h2>

            {/* Thin Decorative Horizontal Rule */}
            <div
              ref={ruleRef}
              aria-hidden="true"
              className="mt-10 h-px w-full max-w-xl bg-gradient-to-r from-[#C9A477]/65 via-[#C9A477]/25 to-transparent"
            />

            <p className="intro-fade mt-8 max-w-lg font-serif text-[clamp(1.25rem,1.85vw,1.65rem)] leading-[1.5] text-[#F3E9D8]">
              An invitation to slow down, discover something extraordinary, and
              enjoy the beauty of every detail.
            </p>

            {/* Editorial Telemetry Strip */}
            <dl className="intro-fade mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#C9A477]/18 pt-7">
              <div>
                <dt className="text-[10px] tracking-[0.22em] text-[#AFA194] uppercase">
                  Brew Temp
                </dt>
                <dd className="mt-2 font-serif text-2xl text-[#F3E9D8]">
                  93&deg;C
                </dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.22em] text-[#AFA194] uppercase">
                  Pour Ratio
                </dt>
                <dd className="mt-2 font-serif text-2xl text-[#F3E9D8]">
                  1 : 16
                </dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.22em] text-[#AFA194] uppercase">
                  Infusion
                </dt>
                <dd className="mt-2 font-serif text-2xl text-[#F3E9D8]">
                  03:15
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Masked & Parallax Editorial Portrait */}
          <div className="lg:col-span-5">
            <figure className="relative">
              <div
                ref={frameRef}
                data-cursor="image"
                className="group relative aspect-[3/4] w-full overflow-hidden bg-[#24150F]"
              >
                <div ref={mediaRef} className="relative h-full w-full">
                  <Image
                    src={slowRitualImg}
                    alt="Artisan pouring water from a matte black gooseneck kettle into a dark ceramic V60 dripper"
                    fill
                    loading="lazy"
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
                />
              </div>

              <figcaption className="intro-fade mt-5 flex items-center justify-between text-[11px] tracking-[0.2em] text-[#AFA194] uppercase">
                <span>Hand-Poured Filter Study</span>
                <span className="text-[#C9A477]">Atelier Bar</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
