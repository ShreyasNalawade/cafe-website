'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import heroEspressoImg from '@/public/images/hero/hero-espresso.jpg';
import { BRAND } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useAnimationContext } from '@/components/animations/AnimationProvider';
import {
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';
import type { HeroScrollState } from '@/components/three/types';

const DynamicCoffeeScene = dynamic(
  () => import('@/components/three/CoffeeScene').then((mod) => mod.CoffeeScene),
  { ssr: false }
);

export function HeroSection() {
  const { preloaderReady, scrollToTarget } = useAnimationContext();
  const heroRef = useRef<HTMLElement>(null);
  const scrollContentRef = useRef<HTMLDivElement>(null);
  const scrollFooterRef = useRef<HTMLDivElement>(null);
  const hasAnimatedEntranceRef = useRef(false);
  const scrollStateRef = useRef<HeroScrollState>({ progress: 0 });

  const [sceneReady, setSceneReady] = useState(false);
  const [useFallbackBackdrop, setUseFallbackBackdrop] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  // Pause background 3D frame rendering once visitor scrolls past the hero
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleSceneFallback = useCallback(() => {
    setUseFallbackBackdrop(true);
    setSceneReady(false);
  }, []);

  // Entrance stagger once Preloader finishes
  useGSAP(
    () => {
      if (!heroRef.current || !preloaderReady || hasAnimatedEntranceRef.current) {
        return;
      }
      if (prefersReducedMotion()) return;

      hasAnimatedEntranceRef.current = true;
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

  // Unified GSAP ScrollTrigger scrub driving both hero typography exit & 3D scene choreography
  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!heroRef.current) return;

      const reduced = prefersReducedMotion();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: reduced ? true : 0.75,
          onUpdate: (self) => {
            scrollStateRef.current.progress = self.progress;
          },
        },
      });

      if (scrollContentRef.current) {
        tl.to(
          scrollContentRef.current,
          {
            y: reduced ? 0 : -44,
            opacity: 0,
            ease: 'none',
            duration: 0.65,
          },
          0.08
        );
      }

      if (scrollFooterRef.current) {
        tl.to(
          scrollFooterRef.current,
          {
            opacity: 0,
            ease: 'none',
            duration: 0.35,
          },
          0.02
        );
      }
    },
    { scope: heroRef }
  );

  const showFallbackPhoto = !sceneReady || useFallbackBackdrop;

  return (
    <section
      id="home"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#17100D] pt-[34svh] pb-8 sm:pt-[38svh] sm:pb-12 lg:pt-36 lg:pb-14"
    >
      {/* LAYER 1: Dark Cinematic Atmosphere + Graceful Photography Fallback */}
      <div className="pointer-events-none absolute inset-0 z-0 select-none">
        <div
          className={`relative h-full w-full transition-opacity duration-700 ease-out lg:ml-auto lg:w-[78%] ${
            showFallbackPhoto ? 'opacity-100' : 'opacity-0'
          }`}
        >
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
          className="absolute inset-0 bg-gradient-to-r from-[#17100D] via-[#17100D]/82 to-[#17100D]/15 lg:via-[#17100D]/68 lg:to-transparent"
        />

        {/* Mobile bottom readability gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17100D] via-[#17100D]/55 to-transparent lg:bg-none"
        />

        {/* Top & bottom edge transitions */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#17100D]/80 via-transparent to-[#17100D]"
        />

        {/* Warm chiaroscuro spotlight halo behind 3D cup */}
        <div
          aria-hidden="true"
          className="absolute top-[28%] left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,121,70,0.18),transparent_68%)] blur-2xl lg:top-1/2 lg:right-[8%] lg:left-auto lg:h-[36rem] lg:w-[36rem] lg:translate-x-0"
        />

        {/* Subtle film grain */}
        <div
          aria-hidden="true"
          className="noire-grain absolute inset-0 opacity-[0.035]"
        />
      </div>

      {/* LAYER 2: Interactive 3D Coffee Scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 select-none"
      >
        <DynamicCoffeeScene
          scrollStateRef={scrollStateRef}
          active={isHeroVisible}
          onReady={handleSceneReady}
          onFallback={handleSceneFallback}
        />
      </div>

      {/* LAYER 3: Editorial Typography, Navigation Clearance & CTA Elements */}
      <div
        ref={scrollContentRef}
        className="relative z-20 my-auto w-full"
      >
        <Container
          size="wide"
          className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 xl:col-span-7">
            <div className="hero-stagger flex items-center gap-3.5 text-[#C9A477]">
              <span aria-hidden="true" className="h-px w-8 bg-[#C9A477]/65" />
              <p className="type-eyebrow">{BRAND.tagline.toUpperCase()}</p>
            </div>

            <h1
              id="hero-heading"
              className="hero-stagger type-hero mt-5 text-[#F8F5EF] sm:mt-7"
            >
              A LITTLE MORE
              <br />
              <span className="italic text-[#F3E9D8]">THAN COFFEE.</span>
            </h1>

            <p className="hero-stagger type-body mt-6 max-w-md text-[#D9C9B3] sm:mt-7 sm:max-w-lg">
              An extraordinary coffee experience, crafted for moments worth
              remembering.
            </p>

            <div className="hero-stagger mt-8 flex flex-col items-start gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-5">
              <Button href="#coffee" variant="primary" size="lg">
                Discover Our Coffee
              </Button>
              <Button href="#our-story" variant="secondary" size="lg">
                Explore Our Story
              </Button>
            </div>
          </div>

          {/* Balanced Right Editorial Note */}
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
      </div>

      {/* Bottom Scroll Cue & Atelier Footnote */}
      <div ref={scrollFooterRef} className="relative z-20">
        <Container
          size="wide"
          className="mt-10 flex items-end justify-between border-t border-[#C9A477]/15 pt-5 sm:mt-12 sm:pt-6"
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
      </div>
    </section>
  );
}
