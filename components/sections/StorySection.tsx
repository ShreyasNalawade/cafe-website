'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import roasteryBeansImg from '@/public/images/story/roastery-beans.jpg';
import baristaCraftImg from '@/public/images/story/barista-craft.jpg';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  animateImageReveal,
  animateSectionReveal,
} from '@/components/animations/animationUtils';

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wideFrameRef = useRef<HTMLDivElement>(null);
  const wideMediaRef = useRef<HTMLDivElement>(null);
  const tallFrameRef = useRef<HTMLDivElement>(null);
  const tallMediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      animateSectionReveal(sectionRef.current, '.story-reveal', {
        stagger: 0.1,
        y: 26,
      });

      if (wideFrameRef.current) {
        animateImageReveal(wideFrameRef.current, wideMediaRef.current, {
          trigger: wideFrameRef.current,
          start: 'top 84%',
        });
      }

      if (tallFrameRef.current) {
        animateImageReveal(tallFrameRef.current, tallMediaRef.current, {
          trigger: tallFrameRef.current,
          start: 'top 84%',
          delay: 0.12,
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="our-story"
      ref={sectionRef}
      aria-labelledby="story-heading"
      className="relative border-t border-[#C9A477]/12 bg-[#24150F] py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#17100D]/60 to-transparent"
      />

      <Container size="wide" className="relative">
        {/* Top Editorial Spread */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="story-reveal lg:col-span-7">
            <SectionHeading
              indexLabel="02"
              eyebrow="Our Story"
              title={
                <span id="story-heading" className="block">
                  CRAFTED WITH
                  <br />
                  <span className="italic text-[#C9A477]">INTENTION.</span>
                </span>
              }
            />
          </div>

          <div className="story-reveal lg:col-span-5 lg:pb-2">
            <p className="type-body text-[#D9C9B3]">
              Founded as an intimate sanctuary for slow mornings and late
              afternoon tastings, NOIRÉ treats coffee with the quiet discipline
              of fine winemaking.
            </p>
            <p className="type-body mt-4 text-[#AFA194]">
              We partner directly with high-altitude micro-estates across Huila,
              Guji, and Tarrazú, roasting each harvest in small batches to honor
              soil, elevation, and season.
            </p>
          </div>
        </div>

        {/* Asymmetric Dual Image Composition */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Primary Wide Photograph */}
          <div className="lg:col-span-7">
            <figure>
              <div
                ref={wideFrameRef}
                data-cursor="image"
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#17100D]"
              >
                <div ref={wideMediaRef} className="relative h-full w-full">
                  <Image
                    src={roasteryBeansImg}
                    alt="Single-origin roasted Arabica coffee beans spilling from an aged brushed brass scoop onto dark slate"
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
                />
              </div>

              <figcaption className="story-reveal mt-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#C9A477]/15 pb-4 text-[11px] tracking-[0.2em] text-[#AFA194] uppercase">
                <span>Lot Selection · Direct Estate Micro-Harvests</span>
                <span className="text-[#C9A477]">1,800 — 2,150 MASL</span>
              </figcaption>
            </figure>

            <div className="story-reveal mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="border-t border-[#C9A477]/20 pt-5">
                <p className="type-eyebrow text-[#C9A477]">Sourcing</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#AFA194]">
                  Single-parcel lots traced to individual family growers, rested
                  at controlled humidity prior to roast.
                </p>
              </div>
              <div className="border-t border-[#C9A477]/20 pt-5">
                <p className="type-eyebrow text-[#C9A477]">Roastery</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#AFA194]">
                  Gentle thermal curves preserve aromatic florals and natural
                  caramel sweetness in every bean.
                </p>
              </div>
            </div>
          </div>

          {/* Offset Vertical Portrait */}
          <div className="lg:col-span-4 lg:col-start-9 lg:mt-20">
            <figure>
              <div
                ref={tallFrameRef}
                data-cursor="image"
                className="group relative aspect-[3/4] w-full overflow-hidden bg-[#17100D]"
              >
                <div ref={tallMediaRef} className="relative h-full w-full">
                  <Image
                    src={baristaCraftImg}
                    alt="Master barista locking a walnut-handled naked portafilter into a matte bronze espresso grouphead"
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 32vw"
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
                />
              </div>

              <figcaption className="story-reveal mt-5 text-sm leading-relaxed text-[#AFA194]">
                <span className="mb-1.5 block text-[11px] tracking-[0.2em] text-[#C9A477] uppercase">
                  Atelier Calibration
                </span>
                Each espresso pull is dialed by weight, ambient humidity, and
                extraction flow every morning before doors open.
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
