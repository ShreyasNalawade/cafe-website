'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { BRAND } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { animateSectionReveal } from '@/components/animations/animationUtils';

export function ReservationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      animateSectionReveal(sectionRef.current, '.reserve-reveal', {
        stagger: 0.1,
        y: 26,
      });
    },
    { scope: sectionRef }
  );

  const conciergeMailHref = `mailto:${BRAND.contact.email}?subject=${encodeURIComponent(
    'Table & Tasting Inquiry — NOIRÉ'
  )}`;

  return (
    <section
      id="reserve"
      ref={sectionRef}
      aria-labelledby="reserve-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/15 bg-[#24150F] py-24 sm:py-32 lg:py-40"
    >
      {/* Subtle architectural warm light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,164,119,0.14),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#17100D] to-transparent"
      />

      <Container size="narrow" className="relative">
        <div className="border border-[#C9A477]/22 bg-[#17100D]/80 px-6 py-14 text-center sm:px-14 sm:py-20 lg:px-20 lg:py-24">
          <div className="reserve-reveal">
            <SectionHeading
              indexLabel="06"
              eyebrow="Reservations & Tastings"
              align="center"
              title={
                <span id="reserve-heading" className="block">
                  RESERVE YOUR
                  <br />
                  <span className="italic text-[#C9A477]">QUIET HOUR.</span>
                </span>
              }
              description="Walk-in counter seating is welcomed daily. For curated single-origin tasting flights or intimate evening tables, our concierge arranges every sitting directly."
            />
          </div>

          <div className="reserve-reveal mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Button href={conciergeMailHref} variant="primary" size="lg">
              Request a Table via Concierge
            </Button>
            <Button
              href={`tel:${BRAND.contact.phone.replace(/[^+\d]/g, '')}`}
              variant="secondary"
              size="lg"
              showArrow={false}
            >
              {BRAND.contact.phone}
            </Button>
          </div>

          <div className="reserve-reveal mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-6 border-t border-[#C9A477]/15 pt-8 text-left sm:grid-cols-3">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                Location
              </p>
              <p className="mt-2 text-sm text-[#F3E9D8]">
                {BRAND.location.addressLine}
              </p>
              <p className="text-xs text-[#AFA194]">{BRAND.location.city}</p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                Tasting Hours
              </p>
              <p className="mt-2 text-sm text-[#F3E9D8]">
                {BRAND.hours[0].days}
              </p>
              <p className="text-xs text-[#AFA194]">{BRAND.hours[0].time}</p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                Weekend Lounge
              </p>
              <p className="mt-2 text-sm text-[#F3E9D8]">
                {BRAND.hours[1].days}
              </p>
              <p className="text-xs text-[#AFA194]">{BRAND.hours[1].time}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
