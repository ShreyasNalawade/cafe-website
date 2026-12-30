'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import heroEspressoImg from '@/public/images/hero/hero-espresso.jpg';
import { BRAND } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useAnimationContext } from '@/components/animations/AnimationProvider';
import {
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';
import gsap from 'gsap';

export function HeroSection() {
  const { preloaderReady, scrollToTarget } = useAnimationContext();
  const heroRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);

  useGSAP(
    () => {
      if (!heroRef.current || !preloaderReady || hasAnimatedRef.current) return;
      if (prefersReducedMotion()) return;

      hasAnimatedRef.current = true;
      const items = heroRef.current.querySelectorAll('.hero-stagger');

      gsap.fromTo(
        items,
        { y: 20, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
        }
      );
    },
    { scope: heroRef, dependencies: [preloaderReady] }
  );

  return (
    <section
      id="home"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#17100D] pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14"
    >
      {/* Background Photography Layer & Lighting Vignettes */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <div className="relative h-full w-full lg:ml-auto lg:w-[78%]">
          <Image
            src={heroEspressoImg}
            alt="Sculptural matte dark stoneware cup of specialty espresso with rising steam on basalt stone"
            fill
            preload
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 78vw"
            className="object-cover object-[72%_48%] opacity-55 sm:opacity-65 lg:object-[78%_50%] lg:opacity-85"
          />
        </div>

        {/* Left-to-right editorial shadow scrim preserving negative space & contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17100D] via-[#17100D]/88 to-[#17100D]/20 lg:via-[#17100D]/75 lg:to-transparent"
        />

        {/* Extra mobile readability veil while keeping desktop right visual luminous */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#17100D]/35 lg:bg-transparent"
        />

        {/* Top & bottom ambient edge transitions */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#17100D]/80 via-transparent to-[#17100D]"
        />

        {/* Warm chiaroscuro radial highlight reserved for future 3D focal area */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 right-[10%] h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,121,70,0.16),transparent_68%)] blur-2xl"
        />

        {/* Subtle tactile film grain */}
        <div
          aria-hidden="true"
          className="noire-grain absolute inset-0 opacity-[0.035]"
        />
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <Container
        size="wide"
        className="relative z-10 my-auto grid grid-cols-1 items-end gap-12 lg:grid-cols-12"
      >
        <div className="lg:col-span-7 xl:col-span-7">
          <div className="hero-stagger flex items-center gap-3.5 text-[#C9A477]">
            <span aria-hidden="true" className="h-px w-8 bg-[#C9A477]/65" />
            <p className="type-eyebrow">{BRAND.tagline.toUpperCase()}</p>
          </div>

          <h1
            id="hero-heading"
            className="hero-stagger type-hero mt-6 text-[#F8F5EF] sm:mt-8"
          >
            A LITTLE MORE
            <br />
            <span className="italic text-[#F3E9D8]">THAN COFFEE.</span>
          </h1>

          <p className="hero-stagger type-body mt-7 max-w-md text-[#D9C9B3] sm:mt-8 sm:max-w-lg">
            An extraordinary coffee experience, crafted for moments worth
            remembering.
          </p>

          <div className="hero-stagger mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="#coffee" variant="primary" size="lg">
              Discover Our Coffee
            </Button>
            <Button href="#our-story" variant="secondary" size="lg">
              Explore Our Story
            </Button>
          </div>
        </div>

        {/* Dedicated Spatial Stage Reserved for Phase 2 3D Coffee Cup */}
        <div
          id="hero-stage-anchor"
          aria-hidden="true"
          className="hidden lg:col-span-5 lg:flex lg:min-h-[340px] lg:items-end lg:justify-end"
        >
          <div className="hero-stagger border-r border-[#C9A477]/30 pr-5 text-right">
            <p className="text-[10px] tracking-[0.26em] text-[#C9A477] uppercase">
              House Harvest
            </p>
            <p className="mt-1.5 font-serif text-lg italic text-[#F3E9D8]">
              Huila · Guji · Tarrazú
            </p>
          </div>
        </div>
      </Container>

      {/* Bottom Scroll Cue & Atelier Footnote */}
      <Container
        size="wide"
        className="relative z-10 mt-12 flex items-end justify-between border-t border-[#C9A477]/15 pt-6"
      >
        <a
          href="#the-ritual"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget('#the-ritual');
          }}
          className="hero-stagger group inline-flex items-center gap-4 text-[10.5px] tracking-[0.26em] text-[#AFA194] uppercase transition-colors duration-300 hover:text-[#F8F5EF]"
        >
          <span
            aria-hidden="true"
            className="relative block h-8 w-px overflow-hidden bg-[#C9A477]/25"
          >
            <span className="absolute top-0 left-0 h-3 w-full animate-pulse bg-[#C9A477]" />
          </span>
          <span>Scroll to Explore</span>
        </a>

        <p className="hero-stagger hidden text-[10.5px] tracking-[0.24em] text-[#AFA194]/85 uppercase sm:block">
          {BRAND.location.neighborhood}
        </p>
      </Container>
    </section>
  );
}
