'use client';

import { useRef } from 'react';
import Image, { type StaticImageData } from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import selectImg from '@/public/images/experience/roaster-cooling.jpg';
import prepareImg from '@/public/images/intro/slow-ritual-pour.jpg';
import serveImg from '@/public/images/menu/noire-signature.jpg';
import { CRAFTSMANSHIP_STEPS, type CraftsmanshipStep } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateImageReveal,
  animateMaskedReveal,
  attachParallaxMedia,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

const STEP_IMAGES: Record<CraftsmanshipStep['imageKey'], StaticImageData> = {
  select: selectImg,
  prepare: prepareImg,
  serve: serveImg,
};

export function CraftsmanshipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const words = sectionRef.current.querySelectorAll('.craft-head-word');
      if (words.length > 0) {
        animateMaskedReveal(words, {
          trigger: sectionRef.current,
          start: 'top 80%',
          stagger: 0.055,
        });
      }

      if (topRuleRef.current) {
        animateHorizontalRule(topRuleRef.current, {
          trigger: sectionRef.current,
          start: 'top 78%',
        });
      }

      const steps =
        sectionRef.current.querySelectorAll<HTMLElement>('.craft-step');
      steps.forEach((stepEl) => {
        const frame = stepEl.querySelector<HTMLElement>('.craft-frame');
        const media = stepEl.querySelector<HTMLElement>('.craft-media');
        const rule = stepEl.querySelector<HTMLElement>('.craft-step-rule');
        const copyEls = stepEl.querySelectorAll('.craft-copy');

        if (rule) {
          animateHorizontalRule(rule, {
            trigger: stepEl,
            start: 'top 84%',
          });
        }

        if (frame) {
          animateImageReveal(frame, media, {
            trigger: frame,
            start: 'top 84%',
          });
          if (media) {
            attachParallaxMedia(frame, media, 5);
          }
        }

        if (copyEls.length > 0) {
          gsap.from(copyEls, {
            y: 22,
            opacity: 0,
            stagger: 0.09,
            duration: 0.85,
            ease: LUXURY_EASE,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: stepEl,
              start: 'top 82%',
              once: true,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      aria-labelledby="craftsmanship-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#24150F] py-28 sm:py-36 lg:py-44"
    >
      <Container size="wide" className="relative z-20">
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Craftsmanship"
              title={
                <span id="craftsmanship-heading" className="block">
                  <SplitWords
                    text="THE BEAUTY IS"
                    wordClassName="craft-head-word"
                  />
                  <br />
                  <SplitWords
                    text="IN THE DETAILS."
                    wordClassName="craft-head-word"
                    highlightWords={['DETAILS']}
                    highlightClassName="italic text-[#C9A477]"
                  />
                </span>
              }
            />
          </div>

          <p className="type-body max-w-md text-[#AFA194] lg:col-span-4 lg:justify-self-end lg:text-right">
            A quiet sequence of disciplined choices transforms raw character
            into a composed pour.
          </p>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/18"
        />

        {/* Editorial Timeline Sequence */}
        <ol className="relative mt-16 flex flex-col gap-20 lg:mt-24 lg:gap-28">
          {CRAFTSMANSHIP_STEPS.map((step, index) => {
            const isEven = index % 2 === 1;

            return (
              <li
                key={step.number}
                className="craft-step grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Step Number & Copy */}
                <div
                  className={`${
                    isEven ? 'lg:order-2 lg:col-span-5 lg:col-start-8' : 'lg:col-span-5'
                  }`}
                >
                  <div className="craft-copy flex items-baseline gap-4">
                    <span className="font-serif text-4xl font-light text-[#C9A477] sm:text-5xl">
                      {step.number}
                    </span>
                    <span className="text-[11px] tracking-[0.26em] text-[#AFA194] uppercase">
                      / Process
                    </span>
                  </div>

                  <h3 className="craft-copy mt-4 font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-none tracking-[0.04em] text-[#F8F5EF]">
                    {step.title}
                  </h3>

                  <div
                    aria-hidden="true"
                    className="craft-step-rule mt-6 h-px w-full max-w-md bg-[#C9A477]/35"
                  />

                  <p className="craft-copy mt-6 max-w-md font-serif text-xl leading-[1.5] text-[#F3E9D8]">
                    {step.description}
                  </p>

                  <p className="craft-copy mt-4 text-xs tracking-[0.18em] text-[#AFA194] uppercase">
                    {step.caption}
                  </p>
                </div>

                {/* Step Editorial Image */}
                <div
                  className={`${
                    isEven
                      ? 'lg:order-1 lg:col-span-6'
                      : 'lg:col-span-6 lg:col-start-7'
                  }`}
                >
                  <div
                    data-cursor="image"
                    className="craft-frame group relative aspect-[4/3] w-full overflow-hidden bg-[#17100D]"
                  >
                    <div className="craft-media relative h-full w-full">
                      <Image
                        src={STEP_IMAGES[step.imageKey]}
                        alt={step.alt}
                        fill
                        loading="lazy"
                        placeholder="blur"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/18"
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
