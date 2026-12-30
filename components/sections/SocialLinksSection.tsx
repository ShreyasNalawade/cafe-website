'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BRAND } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function SocialLinksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const words = sectionRef.current.querySelectorAll('.connect-head-word');
      if (words.length > 0) {
        animateMaskedReveal(words, {
          trigger: sectionRef.current,
          start: 'top 82%',
          stagger: 0.055,
        });
      }

      if (topRuleRef.current) {
        animateHorizontalRule(topRuleRef.current, {
          trigger: sectionRef.current,
          start: 'top 80%',
        });
      }

      const cards = sectionRef.current.querySelectorAll('.connect-card');
      if (cards.length > 0) {
        gsap.from(cards, {
          y: 20,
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
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="connect"
      ref={sectionRef}
      aria-labelledby="connect-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-24 sm:py-28"
    >
      <Container size="wide" className="relative z-20">
        <div className="flex flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="type-eyebrow text-[#C9A477]">Social Channels</p>
            <h2
              id="connect-heading"
              className="mt-4 font-serif text-[clamp(2.1rem,3.8vw,3.6rem)] leading-none font-normal text-[#F8F5EF]"
            >
              <SplitWords
                text="LET'S STAY CONNECTED."
                wordClassName="connect-head-word"
                highlightWords={['CONNECTED']}
                highlightClassName="italic text-[#C9A477]"
              />
            </h2>
          </div>

          <p className="type-body max-w-md text-[#AFA194]">
            Stories from the tasting bar, seasonal pours, and quiet atelier
            dispatches as channels launch.
          </p>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/16"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRAND.socialChannels.map((channel, index) => {
            const isConfigured = Boolean(channel.url);

            if (isConfigured) {
              return (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  aria-label={`${channel.name} — Opens in a new tab`}
                  className="connect-card group flex items-center justify-between border border-[#C9A477]/22 bg-[#24150F]/45 px-7 py-6 transition-[border-color,background-color] duration-400 hover:border-[#C9A477]/65 hover:bg-[#24150F]"
                >
                  <div>
                    <span className="font-serif text-xs italic text-[#C9A477]">
                      0{index + 1}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl text-[#F8F5EF] transition-colors group-hover:text-[#F3E9D8]">
                      {channel.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#AFA194]">
                      {channel.handle}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-lg text-[#C9A477] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </a>
              );
            }

            // Non-clickable placeholder when no verified social URL is configured
            return (
              <div
                key={channel.id}
                className="connect-card flex items-center justify-between border border-[#C9A477]/15 bg-[#24150F]/25 px-7 py-6"
              >
                <div>
                  <span className="font-serif text-xs italic text-[#C9A477]/75">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl text-[#F3E9D8]">
                    {channel.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#AFA194]">
                    Placeholder · Set URL in config/brand.ts
                  </p>
                </div>

                <span className="rounded-full border border-[#C9A477]/22 px-3 py-1 text-[9.5px] tracking-[0.18em] text-[#AFA194] uppercase">
                  Soon
                </span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
