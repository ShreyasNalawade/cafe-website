'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import roasteryBeansImg from '@/public/images/story/roastery-beans.jpg';
import roasterCoolingImg from '@/public/images/experience/roaster-cooling.jpg';
import finishedCupImg from '@/public/images/coffee/single-origin-espresso.jpg';
import { EXPERIENCE_STAGES } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SplitWords } from '@/components/ui/AnimatedText';
import { useAnimationContext } from '@/components/animations/AnimationProvider';
import {
  animateImageReveal,
  animateMaskedReveal,
  CURTAIN_EASE,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

const STAGE_MEDIA = [
  {
    src: roasteryBeansImg,
    alt: 'Single-origin roasted Arabica beans resting in a brass scoop prior to roasting',
  },
  {
    src: roasterCoolingImg,
    alt: 'Freshly roasted specialty coffee beans cooling inside a cast-steel roaster drum',
  },
  {
    src: finishedCupImg,
    alt: 'Finished ceramic espresso cup with golden tiger-striped crema on dark wood',
  },
] as const;

export function ExperienceSection() {
  const { sceneReady, sceneFallback } = useAnimationContext();
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedContainerRef = useRef<HTMLDivElement>(null);
  const showFallbackPhotos = !sceneReady || sceneFallback;

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || !pinnedContainerRef.current) return;

      const mm = gsap.matchMedia();

      // Desktop pinned scrub storytelling sequence ("FROM BEAN TO MOMENT" -> "CRAFTED TO BE EXPERIENCED.")
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const root = sectionRef.current;
          const pinTarget = pinnedContainerRef.current;
          if (!root || !pinTarget) return;

          const stage2Visual = root.querySelector<HTMLElement>('.pin-stage-2-visual');
          const stage3Visual = root.querySelector<HTMLElement>('.pin-stage-3-visual');
          const stage1Text = root.querySelector<HTMLElement>('.pin-stage-1-text');
          const stage2Text = root.querySelector<HTMLElement>('.pin-stage-2-text');
          const stage3Text = root.querySelector<HTMLElement>('.pin-stage-3-text');
          const creamFinale = root.querySelector<HTMLElement>('.pin-cream-finale');
          const progressBar = root.querySelector<HTMLElement>('.pin-progress-bar');
          const ambientGlow = root.querySelector<HTMLElement>('.pin-ambient-glow');

          // Initial deterministic stacked states for pinned choreography
          if (stage2Visual) {
            gsap.set(stage2Visual, { clipPath: 'inset(100% 0% 0% 0%)' });
          }
          if (stage3Visual) {
            gsap.set(stage3Visual, { clipPath: 'inset(100% 0% 0% 0%)' });
          }
          if (stage2Text) gsap.set(stage2Text, { opacity: 0, y: 24 });
          if (stage3Text) gsap.set(stage3Text, { opacity: 0, y: 24 });
          if (creamFinale) gsap.set(creamFinale, { opacity: 0, y: 28 });
          if (progressBar) gsap.set(progressBar, { scaleX: 0.12 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinTarget,
              start: 'top top',
              end: '+=185%',
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.85,
            },
          });

          // Stage 01 -> Stage 02 transition (Bean -> Roast)
          if (stage1Text) {
            tl.to(stage1Text, { opacity: 0, y: -20, duration: 0.25, ease: 'none' }, 0.2);
          }
          if (stage2Visual) {
            tl.to(
              stage2Visual,
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 0.32,
                ease: CURTAIN_EASE,
              },
              0.24
            );
          }
          if (stage2Text) {
            tl.to(
              stage2Text,
              { opacity: 1, y: 0, duration: 0.24, ease: LUXURY_EASE },
              0.32
            );
          }
          if (progressBar) {
            tl.to(progressBar, { scaleX: 0.56, duration: 0.35, ease: 'none' }, 0.25);
          }

          // Stage 02 -> Stage 03 transition (Roast -> Finished Cup)
          if (stage2Text) {
            tl.to(stage2Text, { opacity: 0, y: -20, duration: 0.24, ease: 'none' }, 0.56);
          }
          if (stage3Visual) {
            tl.to(
              stage3Visual,
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 0.34,
                ease: CURTAIN_EASE,
              },
              0.58
            );
          }
          if (stage3Text) {
            tl.to(
              stage3Text,
              { opacity: 1, y: 0, duration: 0.22, ease: LUXURY_EASE },
              0.66
            );
          }
          if (ambientGlow) {
            tl.to(
              ambientGlow,
              { opacity: 1, scale: 1.12, duration: 0.4, ease: 'none' },
              0.6
            );
          }
          if (progressBar) {
            tl.to(progressBar, { scaleX: 1, duration: 0.32, ease: 'none' }, 0.65);
          }

          // Culminating cream editorial statement reveal
          if (creamFinale) {
            tl.to(
              creamFinale,
              { opacity: 1, y: 0, duration: 0.28, ease: LUXURY_EASE },
              0.76
            );
          }
        }
      );

      // Mobile & tablet graceful non-pinned reveals
      mm.add('(max-width: 1023px)', () => {
        if (!sectionRef.current || prefersReducedMotion()) return;

        const headingWords =
          sectionRef.current.querySelectorAll('.exp-mobile-word');
        if (headingWords.length > 0) {
          animateMaskedReveal(headingWords, {
            trigger: sectionRef.current,
            start: 'top 82%',
          });
        }

        const cards =
          sectionRef.current.querySelectorAll<HTMLElement>('.exp-mobile-card');
        cards.forEach((card) => {
          const frame = card.querySelector<HTMLElement>('.exp-mobile-frame');
          const media = card.querySelector<HTMLElement>('.exp-mobile-media');
          if (frame) {
            animateImageReveal(frame, media, {
              trigger: frame,
              start: 'top 85%',
            });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip border-t border-[#C9A477]/12 bg-[#1B110D]"
    >
      <h2 id="experience-heading" className="sr-only">
        From Bean to Moment
      </h2>

      {/* DESKTOP PINNED SEQUENCE (lg and up) */}
      <div
        ref={pinnedContainerRef}
        className="relative hidden min-h-[100svh] items-center py-24 lg:flex"
      >
        <div
          aria-hidden="true"
          className="pin-ambient-glow pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_50%,rgba(201,164,119,0.16),transparent_60%)] opacity-60"
        />

        <Container size="wide" className="relative z-20">
          <div className="grid grid-cols-12 items-center gap-12">
            {/* Left Narrative Rail */}
            <div className="col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 text-[#C9A477]">
                  <span className="font-serif text-sm italic tracking-wider text-[#C9A477]/80">
                    04
                  </span>
                  <span aria-hidden="true" className="h-px w-7 bg-[#C9A477]/50" />
                  <span className="type-eyebrow">Scroll Story</span>
                </div>

                <p
                  aria-hidden="true"
                  className="type-section mt-5 text-[#F8F5EF]"
                >
                  FROM BEAN
                  <br />
                  <span className="italic text-[#C9A477]">TO MOMENT.</span>
                </p>

                {/* Scrub Progress Indicator */}
                <div className="mt-8 flex items-center gap-4">
                  <span className="text-[10px] tracking-[0.22em] text-[#AFA194] uppercase">
                    01
                  </span>
                  <div className="h-px flex-1 overflow-hidden bg-[#C9A477]/20">
                    <div className="pin-progress-bar h-full w-full origin-left bg-[#C9A477]" />
                  </div>
                  <span className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                    03
                  </span>
                </div>
              </div>

              {/* Stacked Stage Copy */}
              <div className="relative mt-10 min-h-[168px]">
                {EXPERIENCE_STAGES.map((stage, idx) => (
                  <div
                    key={stage.step}
                    className={`pin-stage-${idx + 1}-text ${
                      idx === 0 ? 'relative' : 'absolute inset-0'
                    }`}
                  >
                    <p className="text-[10.5px] tracking-[0.24em] text-[#C9A477] uppercase">
                      {stage.step} · {stage.eyebrow}
                    </p>
                    <h3 className="mt-2.5 font-serif text-3xl text-[#F8F5EF]">
                      {stage.title}
                    </h3>
                    <p className="type-body mt-3 max-w-md text-[#D9C9B3]">
                      {stage.detail}
                    </p>
                    <p className="mt-4 text-[11px] tracking-[0.2em] text-[#AFA194] uppercase">
                      {stage.telemetry}
                    </p>
                  </div>
                ))}
              </div>

              {/* Final Cream Contrast Plate ("CRAFTED TO BE EXPERIENCED.") */}
              <div className="pin-cream-finale mt-8 border border-[#F3E9D8]/25 bg-[#F3E9D8] px-7 py-5 text-[#17100D]">
                <p className="text-[10px] font-semibold tracking-[0.26em] text-[#B87946] uppercase">
                  The Culmination
                </p>
                <p className="mt-1.5 font-serif text-2xl tracking-[-0.01em] text-[#17100D]">
                  CRAFTED TO BE{' '}
                  <span className="italic">EXPERIENCED.</span>
                </p>
              </div>
            </div>

            {/* Right Layered Brewing Stage (transparent to showcase live 3D Pour + Cup when WebGL active) */}
            <div className="col-span-7">
              <div
                id="experience-stage-anchor"
                data-cursor="image"
                className="relative aspect-[16/11] w-full overflow-hidden bg-transparent ring-1 ring-[#C9A477]/25"
              >
                {/* Static fallback photography when WebGL is inactive */}
                <div
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    showFallbackPhotos ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {/* Layer 1: Raw Bean */}
                  <div className="pin-stage-1-visual absolute inset-0">
                    <Image
                      src={STAGE_MEDIA[0].src}
                      alt={STAGE_MEDIA[0].alt}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      sizes="56vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Layer 2: Drum Roast */}
                  <div className="pin-stage-2-visual absolute inset-0">
                    <Image
                      src={STAGE_MEDIA[1].src}
                      alt={STAGE_MEDIA[1].alt}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      sizes="56vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Layer 3: Finished Cup */}
                  <div className="pin-stage-3-visual absolute inset-0">
                    <Image
                      src={STAGE_MEDIA[2].src}
                      alt={STAGE_MEDIA[2].alt}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      sizes="56vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                {/* Minimal studio stage reticle over live 3D brew */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#17100D]/75 via-[#17100D]/20 to-transparent px-6 py-4 text-[10px] tracking-[0.24em] text-[#D9C9B3] uppercase"
                >
                  <span>Live Extraction Sequence</span>
                  <span className="text-[#C9A477]">Pour · Crema · Steam</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* TABLET & MOBILE UNPINNED FLOW (< lg) */}
      <div className="relative z-20 py-24 sm:py-32 lg:hidden">
        <Container size="default">
          <div className="flex items-center gap-3.5 text-[#C9A477]">
            <span className="font-serif text-sm italic tracking-wider text-[#C9A477]/80">
              04
            </span>
            <span aria-hidden="true" className="h-px w-7 bg-[#C9A477]/50" />
            <span className="type-eyebrow">Scroll Story</span>
          </div>

          <p aria-hidden="true" className="type-section mt-5 text-[#F8F5EF]">
            <SplitWords
              text="FROM BEAN TO MOMENT."
              wordClassName="exp-mobile-word"
              highlightWords={['MOMENT']}
              highlightClassName="italic text-[#C9A477]"
            />
          </p>

          {!showFallbackPhotos && (
            <div
              aria-hidden="true"
              className="mt-8 flex aspect-[4/3] w-full items-end justify-between border border-[#C9A477]/22 bg-transparent p-4 text-[9.5px] tracking-[0.22em] text-[#D9C9B3] uppercase"
            >
              <span>Live 3D Extraction</span>
              <span className="text-[#C9A477]">Pour · Crema · Steam</span>
            </div>
          )}

          <div className="mt-12 flex flex-col gap-14">
            {EXPERIENCE_STAGES.map((stage, idx) => (
              <article key={stage.step} className="exp-mobile-card">
                <div className="exp-mobile-frame relative aspect-[4/3] w-full overflow-hidden bg-[#24150F]">
                  <div className="exp-mobile-media relative h-full w-full">
                    <Image
                      src={STAGE_MEDIA[idx].src}
                      alt={STAGE_MEDIA[idx].alt}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="mt-5 border-t border-[#C9A477]/18 pt-4">
                  <p className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                    {stage.step} · {stage.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#F8F5EF]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D9C9B3]">
                    {stage.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 border border-[#F3E9D8]/25 bg-[#F3E9D8] px-6 py-6 text-center text-[#17100D]">
            <p className="text-[10px] font-semibold tracking-[0.24em] text-[#B87946] uppercase">
              The Culmination
            </p>
            <p className="mt-1.5 font-serif text-2xl text-[#17100D]">
              CRAFTED TO BE <span className="italic">EXPERIENCED.</span>
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}
