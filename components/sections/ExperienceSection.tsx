'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import roasterCoolingImg from '@/public/images/experience/roaster-cooling.jpg';
import { EXPERIENCE_STAGES } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  animateImageReveal,
  animateSectionReveal,
} from '@/components/animations/animationUtils';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageFrameRef = useRef<HTMLDivElement>(null);
  const stageMediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      animateSectionReveal(sectionRef.current, '.exp-reveal', {
        stagger: 0.1,
        y: 26,
      });

      if (stageFrameRef.current) {
        animateImageReveal(stageFrameRef.current, stageMediaRef.current, {
          trigger: stageFrameRef.current,
          start: 'top 84%',
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#24150F] py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(184,121,70,0.12),transparent_60%)]"
      />

      <Container size="wide" className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Bean to Beauty Narrative & Stages */}
          <div className="lg:col-span-5">
            <div className="exp-reveal">
              <SectionHeading
                indexLabel="04"
                eyebrow="The Experience"
                title={
                  <span id="experience-heading" className="block">
                    FROM BEAN
                    <br />
                    <span className="italic text-[#C9A477]">TO BEAUTY.</span>
                  </span>
                }
                description="Every harvest travels through disciplined stages of heat, rest, and extraction before touching porcelain."
              />
            </div>

            <ol className="mt-12 divide-y divide-[#C9A477]/16 border-y border-[#C9A477]/16">
              {EXPERIENCE_STAGES.map((stage) => (
                <li
                  key={stage.step}
                  className="exp-reveal group py-6 transition-colors duration-300"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-serif text-base italic text-[#C9A477]/80 transition-colors group-hover:text-[#F3E9D8]">
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-[#F8F5EF] transition-colors group-hover:text-[#C9A477] sm:text-2xl">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#AFA194]">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Column: Spatial Stage Prepared for Future 3D Storytelling */}
          <div className="lg:col-span-7">
            <div
              id="experience-stage-anchor"
              className="relative"
            >
              <div
                ref={stageFrameRef}
                data-cursor="image"
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#17100D] lg:aspect-[16/11]"
              >
                <div ref={stageMediaRef} className="relative h-full w-full">
                  <Image
                    src={roasterCoolingImg}
                    alt="Small-batch roasted coffee beans cooling inside a brushed steel roaster drum"
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                </div>

                {/* Dramatic atmospheric edge grading */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#17100D]/75 via-[#17100D]/15 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/18"
                />

                {/* Minimalist Telemetry Readout */}
                <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3E9D8]/15 pt-4 text-[10px] tracking-[0.22em] text-[#F3E9D8]/90 uppercase sm:bottom-7 sm:left-7 sm:right-7">
                  <span>Drum Roast · Batch 14</span>
                  <span className="text-[#C9A477]">204&deg;C · First Crack</span>
                </div>
              </div>

              <div className="exp-reveal mt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.2em] text-[#AFA194] uppercase">
                <span>Roastery Floor · Daily Small-Batch Profiles</span>
                <span className="text-[#C9A477]">Resting 7 Days Pre-Brew</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
