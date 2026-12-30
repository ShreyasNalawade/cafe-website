'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import slowRitualImg from '@/public/images/intro/slow-ritual-pour.jpg';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  animateImageReveal,
  animateSectionReveal,
} from '@/components/animations/animationUtils';

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      animateSectionReveal(sectionRef.current, '.intro-reveal', {
        stagger: 0.1,
        y: 26,
      });

      if (frameRef.current) {
        animateImageReveal(frameRef.current, mediaRef.current, {
          trigger: frameRef.current,
          start: 'top 84%',
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="the-ritual"
      ref={sectionRef}
      aria-labelledby="intro-heading"
      className="relative border-t border-[#C9A477]/12 bg-[#17100D] py-24 sm:py-32 lg:py-40"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Manifesto */}
          <div className="lg:col-span-6">
            <div className="intro-reveal">
              <SectionHeading
                indexLabel="01"
                eyebrow="The Ritual"
                title={
                  <span id="intro-heading" className="block">
                    THE ART OF
                    <br />
                    <span className="italic text-[#D9C9B3]">SLOWING DOWN.</span>
                  </span>
                }
              />
            </div>

            <blockquote className="intro-reveal mt-10 border-l border-[#C9A477]/45 pl-6 sm:pl-8">
              <p className="font-serif text-[clamp(1.35rem,2.1vw,1.95rem)] leading-[1.4] text-[#F3E9D8]">
                &ldquo;Some moments deserve more than a passing glance. Discover
                coffee crafted with intention, served with care and enjoyed
                without hurry.&rdquo;
              </p>
            </blockquote>

            <p className="intro-reveal type-body mt-8 max-w-lg text-[#AFA194]">
              Every cup at NOIRÉ begins with patience: precision water
              chemistry, hand-thrown stoneware warmed to temperature, and quiet
              room acoustics designed for unhurried conversation.
            </p>

            {/* Editorial Telemetry Strip */}
            <dl className="intro-reveal mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#C9A477]/18 pt-7">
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

          {/* Right Column: Vertical Editorial Photography */}
          <div className="lg:col-span-5 lg:col-start-8">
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

              <figcaption className="intro-reveal mt-5 flex items-center justify-between text-[11px] tracking-[0.2em] text-[#AFA194] uppercase">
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
