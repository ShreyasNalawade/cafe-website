'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PHILOSOPHY_PILLARS } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const words = sectionRef.current.querySelectorAll('.phil-head-word');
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

      const blocks = sectionRef.current.querySelectorAll<HTMLElement>('.phil-block');
      blocks.forEach((block, index) => {
        const rule = block.querySelector<HTMLElement>('.phil-block-rule');
        if (rule) {
          animateHorizontalRule(rule, {
            trigger: block,
            start: 'top 84%',
            delay: index * 0.08,
          });
        }

        gsap.from(block.querySelectorAll('.phil-stagger'), {
          y: 22,
          opacity: 0,
          stagger: 0.09,
          delay: index * 0.07,
          duration: 0.85,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-28 sm:py-36 lg:py-44"
    >
      <Container size="wide" className="relative z-20">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5 text-[#C9A477]">
              <span aria-hidden="true" className="h-px w-8 bg-[#C9A477]/55" />
              <h2
                id="philosophy-heading"
                className="type-eyebrow text-[#C9A477]"
              >
                OUR PHILOSOPHY
              </h2>
            </div>

            <p className="mt-6 font-serif text-[clamp(2.2rem,4vw,3.9rem)] leading-[1.03] font-normal text-[#F8F5EF]">
              <SplitWords
                text="GOOD COFFEE IS AN ART."
                wordClassName="phil-head-word"
              />
              <br />
              <SplitWords
                text="GREAT COFFEE IS AN EXPERIENCE."
                wordClassName="phil-head-word"
                highlightWords={['EXPERIENCE']}
                highlightClassName="italic text-[#C9A477]"
              />
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pb-2">
            <p className="type-body text-[#AFA194]">
              Every decision inside NOIRÉ is guided by three quiet convictions—from
              the way green beans are evaluated to how ceramic warmth meets the
              table.
            </p>
          </div>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/20"
        />

        {/* Three Distinctive Editorial Philosophy Columns */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => {
            const offsetClass =
              idx === 1 ? 'lg:mt-14' : idx === 2 ? 'lg:mt-28' : 'lg:mt-0';

            return (
              <article
                key={pillar.number}
                className={`phil-block group relative lg:col-span-4 ${offsetClass}`}
              >
                <div
                  aria-hidden="true"
                  className="phil-block-rule h-px w-full bg-[#C9A477]/25 transition-colors duration-500 group-hover:bg-[#C9A477]/65"
                />

                <div className="mt-8 flex items-baseline justify-between">
                  <span className="phil-stagger font-serif text-[clamp(3.25rem,5vw,4.5rem)] leading-none font-light text-[#C9A477]/45 transition-colors duration-500 group-hover:text-[#C9A477]">
                    {pillar.number}
                  </span>
                  <span className="phil-stagger text-[10px] tracking-[0.22em] text-[#AFA194] uppercase transition-colors duration-300 group-hover:text-[#F3E9D8]">
                    {pillar.cue}
                  </span>
                </div>

                <h3 className="phil-stagger mt-7 font-serif text-3xl tracking-[0.04em] text-[#F8F5EF] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
                  {pillar.title}
                </h3>

                <p className="phil-stagger type-body mt-4 text-[#D9C9B3]">
                  {pillar.description}
                </p>

                <div
                  aria-hidden="true"
                  className="phil-stagger mt-8 h-px w-10 bg-[#C9A477]/45 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20 group-hover:bg-[#F3E9D8]"
                />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
