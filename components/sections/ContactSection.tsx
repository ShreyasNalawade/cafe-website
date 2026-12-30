'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BRAND } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SplitWords } from '@/components/ui/AnimatedText';
import { OpeningHours } from '@/components/sections/OpeningHours';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const words = sectionRef.current.querySelectorAll('.contact-head-word');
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

      const reveals = sectionRef.current.querySelectorAll('.contact-reveal');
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
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-28 sm:py-36"
    >
      <Container size="wide" className="relative z-20">
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end lg:pb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              indexLabel="07"
              eyebrow="Contact"
              title={
                <span id="contact-heading" className="block">
                  <SplitWords
                    text="WE'D LOVE TO"
                    wordClassName="contact-head-word"
                  />
                  <br />
                  <SplitWords
                    text="HEAR FROM YOU."
                    wordClassName="contact-head-word"
                    highlightWords={['HEAR', 'YOU']}
                    highlightClassName="italic text-[#C9A477]"
                  />
                </span>
              }
            />
          </div>

          <p className="contact-reveal type-body max-w-md text-[#D9C9B3] lg:col-span-5 lg:justify-self-end lg:text-right">
            Have a question, planning a visit, or simply want to say hello? Get
            in touch.
          </p>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/18"
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Contact Information Blocks */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1 lg:gap-8">
            {/* Email Block */}
            <div className="contact-reveal border-b border-[#C9A477]/15 pb-7">
              <div className="flex items-center justify-between gap-4">
                <p className="type-eyebrow text-[#C9A477]">Email</p>
                {!BRAND.contact.emailConfigured && (
                  <span className="text-[9.5px] tracking-[0.18em] text-[#AFA194] uppercase">
                    Placeholder
                  </span>
                )}
              </div>

              {BRAND.contact.emailConfigured ? (
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="nav-link-underline mt-3 inline-block font-serif text-2xl text-[#F8F5EF] transition-colors hover:text-[#C9A477] sm:text-3xl"
                >
                  {BRAND.contact.email}
                </a>
              ) : (
                <p className="mt-3 font-serif text-2xl text-[#F3E9D8] sm:text-3xl">
                  {BRAND.contact.email}
                </p>
              )}
              <p className="mt-2 text-xs text-[#AFA194]">
                General inquiries &amp; private tasting notes.
              </p>
            </div>

            {/* Phone Block */}
            <div className="contact-reveal border-b border-[#C9A477]/15 pb-7">
              <div className="flex items-center justify-between gap-4">
                <p className="type-eyebrow text-[#C9A477]">Phone</p>
                {!BRAND.contact.phoneConfigured && (
                  <span className="text-[9.5px] tracking-[0.18em] text-[#AFA194] uppercase">
                    Placeholder
                  </span>
                )}
              </div>

              {BRAND.contact.phoneConfigured ? (
                <a
                  href={`tel:${BRAND.contact.phone.replace(/[^+\d]/g, '')}`}
                  className="nav-link-underline mt-3 inline-block font-serif text-2xl text-[#F8F5EF] transition-colors hover:text-[#C9A477] sm:text-3xl"
                >
                  {BRAND.contact.phone}
                </a>
              ) : (
                <p className="mt-3 font-serif text-2xl text-[#F3E9D8] sm:text-3xl">
                  {BRAND.contact.phone}
                </p>
              )}
              <p className="mt-2 text-xs text-[#AFA194]">
                Concierge desk during tasting room hours.
              </p>
            </div>

            {/* Address Block */}
            <div className="contact-reveal border-b border-[#C9A477]/15 pb-7 sm:border-b lg:border-b-0 lg:pb-0">
              <div className="flex items-center justify-between gap-4">
                <p className="type-eyebrow text-[#C9A477]">Address</p>
                {BRAND.location.isPlaceholder && (
                  <span className="text-[9.5px] tracking-[0.18em] text-[#AFA194] uppercase">
                    Placeholder
                  </span>
                )}
              </div>

              <address className="mt-3 not-italic font-serif text-2xl leading-snug text-[#F3E9D8] sm:text-[1.75rem]">
                <span className="block">{BRAND.location.name}</span>
                <span className="block text-[#D9C9B3]">
                  {BRAND.location.addressLine}
                </span>
                <span className="block text-[#AFA194]">
                  {BRAND.location.city}
                </span>
              </address>
            </div>
          </div>

          {/* Right Column: Opening Hours */}
          <div className="contact-reveal lg:col-span-5">
            <OpeningHours />
          </div>
        </div>
      </Container>
    </section>
  );
}
