'use client';

import { useRef } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { useGSAP } from '@gsap/react';
import singleOriginEspressoImg from '@/public/images/coffee/single-origin-espresso.jpg';
import velvetCortadoImg from '@/public/images/coffee/velvet-cortado.jpg';
import coldBrewReserveImg from '@/public/images/coffee/cold-brew-reserve.jpg';
import { FEATURED_COFFEES, type CoffeeCreation } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateImageReveal,
  animateMaskedReveal,
  animateSectionReveal,
  attachParallaxMedia,
  ensureGSAPRegistered,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

const COFFEE_IMAGES: Record<CoffeeCreation['imageKey'], StaticImageData> = {
  espresso: singleOriginEspressoImg,
  cortado: velvetCortadoImg,
  coldbrew: coldBrewReserveImg,
};

export function FeaturedCoffeeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRuleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const headingWords =
        sectionRef.current.querySelectorAll('.coffee-head-word');
      if (headingWords.length > 0) {
        animateMaskedReveal(headingWords, {
          trigger: sectionRef.current,
          start: 'top 80%',
          stagger: 0.055,
        });
      }

      if (headerRuleRef.current) {
        animateHorizontalRule(headerRuleRef.current, {
          trigger: sectionRef.current,
          start: 'top 78%',
        });
      }

      animateSectionReveal(sectionRef.current, '.coffee-reveal', {
        stagger: 0.09,
        y: 22,
      });

      const frames =
        sectionRef.current.querySelectorAll<HTMLElement>('.coffee-frame');
      frames.forEach((frame, idx) => {
        const media = frame.querySelector<HTMLElement>('.coffee-media');
        animateImageReveal(frame, media, {
          trigger: frame,
          start: 'top 86%',
          delay: idx * 0.08,
        });
        if (media) {
          attachParallaxMedia(frame, media, 4);
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="featured-coffee"
      ref={sectionRef}
      aria-labelledby="coffee-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-24 sm:py-32 lg:py-40"
    >
      <Container size="wide" className="relative z-20">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Signature Highlights"
              title={
                <span id="coffee-heading" className="block">
                  <SplitWords
                    text="A WORLD IN"
                    wordClassName="coffee-head-word"
                  />
                  <br />
                  <SplitWords
                    text="EVERY CUP."
                    wordClassName="coffee-head-word"
                    highlightWords={['EVERY', 'CUP']}
                    highlightClassName="italic text-[#D9C9B3]"
                  />
                </span>
              }
            />
          </div>

          <div className="coffee-reveal flex flex-col items-start justify-between gap-6 lg:col-span-5 lg:items-end lg:text-right">
            <p className="type-body max-w-md text-[#AFA194]">
              Seasonal single-origin pours, calibrated ristretto flights, and
              slow-drip infusions served in bespoke stoneware.
            </p>
            <span className="text-[11px] tracking-[0.24em] text-[#C9A477] uppercase">
              Curated Tasting Menu · Prepared to Order
            </span>
          </div>
        </div>

        <div
          ref={headerRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/18"
        />

        {/* Staggered Asymmetric Tasting Plates */}
        <div className="mt-14 grid grid-cols-1 gap-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {FEATURED_COFFEES.map((item, idx) => {
            const layoutClasses =
              idx === 1
                ? 'flex flex-col lg:col-span-4 lg:mt-16'
                : idx === 2
                  ? 'flex flex-col md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-10 lg:col-span-4 lg:flex lg:flex-col lg:items-stretch lg:gap-0 lg:mt-6'
                  : 'flex flex-col lg:col-span-4 lg:mt-0';

            return (
              <article key={item.id} className={`group ${layoutClasses}`}>
                {/* Unboxed Frameless Portrait */}
                <div
                  data-cursor="image"
                  className="coffee-frame relative aspect-[4/5] w-full overflow-hidden bg-[#24150F]"
                >
                  <div className="coffee-media relative h-full w-full">
                    <Image
                      src={COFFEE_IMAGES[item.imageKey]}
                      alt={item.alt}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 48vw, 31vw"
                      className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17100D]/50 via-transparent to-transparent opacity-70"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
                  />
                </div>

                {/* Editorial Ledger Details */}
                <div
                  className={`coffee-reveal mt-6 flex flex-1 flex-col justify-between border-t border-[#C9A477]/18 pt-5 ${
                    idx === 2 ? 'md:mt-0 lg:mt-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-serif text-sm italic text-[#C9A477]">
                        {item.index}
                      </span>
                      <span className="text-[10px] tracking-[0.2em] text-[#AFA194] uppercase">
                        {item.origin}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl leading-snug text-[#F8F5EF] transition-colors duration-300 group-hover:text-[#F3E9D8] sm:text-[1.7rem]">
                      {item.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#AFA194]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#C9A477]/12 pt-4">
                    <p className="text-[10px] tracking-[0.2em] text-[#C9A477] uppercase">
                      Tasting Notes
                    </p>
                    <p className="mt-1.5 text-xs tracking-wide text-[#D9C9B3]">
                      {item.notes.join(' · ')}
                    </p>
                    <p className="mt-2 text-[11px] text-[#AFA194]/80">
                      {item.vessel}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="coffee-reveal mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#C9A477]/15 pt-10 sm:flex-row sm:items-center">
          <p className="text-sm text-[#AFA194]">
            Single-origin flights and filter tastings are brewed at the slow bar
            daily.
          </p>
          <Button href="#reserve" variant="secondary" size="md">
            Book a Tasting Flight
          </Button>
        </div>
      </Container>
    </section>
  );
}
