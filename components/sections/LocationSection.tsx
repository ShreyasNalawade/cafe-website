'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BRAND } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  CURTAIN_EASE,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapFrameRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const words = sectionRef.current.querySelectorAll('.loc-head-word');
      if (words.length > 0) {
        animateMaskedReveal(words, {
          trigger: sectionRef.current,
          start: 'top 80%',
          stagger: 0.055,
        });
      }

      if (ruleRef.current) {
        animateHorizontalRule(ruleRef.current, {
          trigger: sectionRef.current,
          start: 'top 78%',
        });
      }

      const reveals = sectionRef.current.querySelectorAll('.loc-reveal');
      if (reveals.length > 0) {
        gsap.from(reveals, {
          y: 22,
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

      if (mapFrameRef.current) {
        gsap.from(mapFrameRef.current, {
          clipPath: 'inset(12% 0% 0% 0%)',
          opacity: 0.3,
          duration: 1.15,
          ease: CURTAIN_EASE,
          clearProps: 'clipPath,opacity',
          scrollTrigger: {
            trigger: mapFrameRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  const hasDirectionsUrl = Boolean(BRAND.location.directionsUrl);
  const hasMapEmbedUrl = Boolean(BRAND.location.mapEmbedUrl);

  return (
    <section
      id="location"
      ref={sectionRef}
      aria-labelledby="location-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#24150F] py-28 sm:py-36"
    >
      <Container size="wide" className="relative z-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Location Address & Directions Action */}
          <div className="lg:col-span-5">
            <SectionHeading
              indexLabel="08"
              eyebrow="Location"
              title={
                <span id="location-heading" className="block">
                  <SplitWords
                    text="FIND YOUR WAY"
                    wordClassName="loc-head-word"
                  />
                  <br />
                  <SplitWords
                    text="TO NOIRÉ."
                    wordClassName="loc-head-word"
                    highlightWords={['NOIRÉ']}
                    highlightClassName="italic text-[#C9A477]"
                  />
                </span>
              }
            />

            <div
              ref={ruleRef}
              aria-hidden="true"
              className="mt-8 h-px w-full max-w-md bg-gradient-to-r from-[#C9A477]/60 via-[#C9A477]/20 to-transparent"
            />

            <p className="loc-reveal mt-7 font-serif text-xl leading-[1.45] text-[#F3E9D8]">
              Your next favourite coffee moment is waiting.
            </p>

            <address className="loc-reveal mt-8 border-l border-[#C9A477]/45 pl-5 not-italic text-base leading-relaxed text-[#D9C9B3]">
              <p className="font-serif text-xl text-[#F8F5EF]">
                {BRAND.location.name}
              </p>
              <p className="mt-1">{BRAND.location.addressLine}</p>
              <p className="text-[#AFA194]">{BRAND.location.city}</p>
            </address>

            <div className="loc-reveal mt-9">
              {hasDirectionsUrl ? (
                <Button
                  href={BRAND.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                >
                  Get Directions
                </Button>
              ) : (
                <div className="flex flex-col items-start gap-2.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    disabled
                    aria-disabled="true"
                    showArrow={false}
                    className="cursor-not-allowed opacity-65 hover:border-[#C9A477]/45 hover:bg-transparent"
                  >
                    Directions Pending Address
                  </Button>
                  <p className="text-[11px] text-[#AFA194]">
                    Add a verified <code className="font-mono text-[#D9C9B3]">directionsUrl</code>{' '}
                    in <code className="font-mono text-[#D9C9B3]">config/brand.ts</code> to enable navigation.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Configurable Map Embed or Architectural Map Placeholder */}
          <div className="lg:col-span-7">
            <div
              ref={mapFrameRef}
              className="relative aspect-[16/10] w-full overflow-hidden border border-[#C9A477]/22 bg-[#17100D]"
            >
              {hasMapEmbedUrl ? (
                <iframe
                  title={`${BRAND.location.name} Location Map`}
                  src={BRAND.location.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  {/* Subtle architectural grid lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(201,164,119,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,164,119,0.22) 1px, transparent 1px)',
                      backgroundSize: '48px 48px',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,164,119,0.14),transparent_65%)]"
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A477]/50 bg-[#24150F] text-[#C9A477]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5"
                      >
                        <path
                          d="M12 21C15.5 17.4 18 13.8 18 10A6 6 0 1 0 6 10C6 13.8 8.5 17.4 12 21Z"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                        <circle
                          cx="12"
                          cy="10"
                          r="2.2"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                      </svg>
                    </span>

                    <p className="mt-5 text-[10.5px] tracking-[0.26em] text-[#C9A477] uppercase">
                      Map Placeholder
                    </p>
                    <p className="mt-2 font-serif text-2xl text-[#F8F5EF]">
                      {BRAND.location.name}
                    </p>
                    <p className="mt-1.5 text-xs text-[#AFA194]">
                      {BRAND.location.addressLine} · {BRAND.location.city}
                    </p>
                    <p className="mt-4 text-[11px] text-[#AFA194]/80">
                      Configure <code className="font-mono text-[#D9C9B3]">mapEmbedUrl</code>{' '}
                      in <code className="font-mono text-[#D9C9B3]">config/brand.ts</code> once
                      a street address is finalized.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
