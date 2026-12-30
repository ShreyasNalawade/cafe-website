'use client';

import { useRef } from 'react';
import Image, { type StaticImageData } from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import roasteryBeansImg from '@/public/images/story/roastery-beans.jpg';
import baristaCraftImg from '@/public/images/story/barista-craft.jpg';
import momentExperienceImg from '@/public/images/story/moment-experience.jpg';
import slowPourHeroImg from '@/public/images/intro/slow-ritual-pour.jpg';
import { STORY_MOMENTS, type StoryMoment } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MaskedLine, SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  attachParallaxMedia,
  CURTAIN_EASE,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

const MOMENT_IMAGES: Record<StoryMoment['imageKey'], StaticImageData> = {
  origin: roasteryBeansImg,
  craft: baristaCraftImg,
  experience: momentExperienceImg,
};

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leadFrameRef = useRef<HTMLDivElement>(null);
  const leadMediaRef = useRef<HTMLDivElement>(null);
  const leadRuleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      // Brand story line-by-line masked reveal ("BUILT AROUND THE ART OF SLOWING DOWN.")
      const leadLines = sectionRef.current.querySelectorAll('.story-lead-line');
      if (leadLines.length > 0) {
        animateMaskedReveal(leadLines, {
          trigger: sectionRef.current,
          start: 'top 78%',
          stagger: 0.1,
          duration: 1.0,
        });
      }

      if (leadRuleRef.current) {
        animateHorizontalRule(leadRuleRef.current, {
          trigger: sectionRef.current,
          start: 'top 76%',
          delay: 0.2,
        });
      }

      const headerFade = sectionRef.current.querySelectorAll('.story-head-fade');
      if (headerFade.length > 0) {
        gsap.from(headerFade, {
          y: 22,
          opacity: 0,
          stagger: 0.12,
          delay: 0.25,
          duration: 0.9,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }

      // Lead asymmetrical photo clipping mask + subtle scroll parallax
      if (leadFrameRef.current) {
        gsap.from(leadFrameRef.current, {
          clipPath: 'inset(14% 0% 0% 0%)',
          opacity: 0.3,
          duration: 1.25,
          ease: CURTAIN_EASE,
          clearProps: 'clipPath,opacity',
          scrollTrigger: {
            trigger: leadFrameRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        if (leadMediaRef.current) {
          attachParallaxMedia(leadFrameRef.current, leadMediaRef.current, 6);
        }
      }

      // Three Phase 3 storytelling moments beneath
      const moments =
        sectionRef.current.querySelectorAll<HTMLElement>('.story-moment');

      moments.forEach((momentEl, index) => {
        const frame = momentEl.querySelector<HTMLElement>('.moment-frame');
        const media = momentEl.querySelector<HTMLElement>('.moment-media');
        const titleWords = momentEl.querySelectorAll('.moment-title-word');
        const textBlocks = momentEl.querySelectorAll('.moment-copy');
        const rule = momentEl.querySelector<HTMLElement>('.moment-rule');

        if (rule) {
          animateHorizontalRule(rule, {
            trigger: momentEl,
            start: 'top 82%',
          });
        }

        if (frame) {
          const initialClip =
            index === 1
              ? 'inset(0% 100% 0% 0%)'
              : index === 2
                ? 'inset(10% 6% 10% 6%)'
                : 'inset(14% 0% 0% 0%)';

          gsap.from(frame, {
            clipPath: initialClip,
            opacity: 0.3,
            duration: 1.2,
            ease: CURTAIN_EASE,
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: frame,
              start: 'top 82%',
              once: true,
            },
          });
        }

        if (frame && media) {
          attachParallaxMedia(frame, media, index === 1 ? 7 : 5);
        }

        if (titleWords.length > 0) {
          animateMaskedReveal(titleWords, {
            trigger: momentEl,
            start: 'top 76%',
            stagger: 0.06,
            duration: 0.9,
          });
        }

        if (textBlocks.length > 0) {
          gsap.from(textBlocks, {
            y: 22,
            opacity: 0,
            stagger: 0.1,
            delay: 0.14,
            duration: 0.85,
            ease: LUXURY_EASE,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: momentEl,
              start: 'top 76%',
              once: true,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  const [momentOrigin, momentCraft, momentExperience] = STORY_MOMENTS;

  return (
    <section
      id="our-story"
      ref={sectionRef}
      aria-labelledby="story-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#24150F] py-24 sm:py-32 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-[#17100D]/70 to-transparent"
      />

      <Container size="wide" className="relative z-20">
        {/* Phase 5 Brand Story Opening Spread */}
        <div className="grid grid-cols-1 items-center gap-14 border-b border-[#C9A477]/16 pb-20 lg:grid-cols-12 lg:gap-12 lg:pb-28">
          <div className="lg:col-span-7">
            <SectionHeading
              indexLabel="02"
              eyebrow="OUR STORY"
              title={
                <span id="story-heading" className="block">
                  <MaskedLine lineClassName="story-lead-line">
                    BUILT AROUND
                  </MaskedLine>
                  <MaskedLine lineClassName="story-lead-line">
                    THE ART OF{' '}
                    <span className="italic text-[#C9A477]">SLOWING DOWN.</span>
                  </MaskedLine>
                </span>
              }
            />

            <div
              ref={leadRuleRef}
              aria-hidden="true"
              className="mt-10 h-px w-full max-w-xl bg-gradient-to-r from-[#C9A477]/60 via-[#C9A477]/20 to-transparent"
            />

            <p className="story-head-fade mt-8 max-w-xl font-serif text-[clamp(1.3rem,1.9vw,1.65rem)] leading-[1.5] text-[#F3E9D8]">
              We believe great coffee deserves more than a quick moment. It
              deserves attention, patience, and appreciation. NOIRÉ was created
              around a simple idea: bringing people closer to the beauty of
              thoughtfully crafted coffee.
            </p>

            <div className="story-head-fade mt-9 flex items-center gap-4 text-[10.5px] tracking-[0.24em] text-[#C9A477] uppercase">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C9A477]" />
              <span>Crafted With Intention · Three Unhurried Chapters</span>
            </div>
          </div>

          {/* Asymmetrical Editorial Photograph */}
          <div className="lg:col-span-4 lg:col-start-9">
            <figure>
              <div
                ref={leadFrameRef}
                data-cursor="image"
                className="group relative aspect-[3/4] w-full overflow-hidden bg-[#17100D]"
              >
                <div ref={leadMediaRef} className="relative h-full w-full">
                  <Image
                    src={slowPourHeroImg}
                    alt="Gooseneck kettle pouring steaming water gently into a dark ribbed ceramic filter"
                    fill
                    loading="lazy"
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 32vw"
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/18"
                />
              </div>

              <figcaption className="story-head-fade mt-4 flex items-center justify-between text-[10.5px] tracking-[0.2em] text-[#AFA194] uppercase">
                <span>Slow Pour Study</span>
                <span className="text-[#C9A477]">NOIRÉ Atelier</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* MOMENT 01: THE ORIGIN (Wide Left Photo + Right Editorial) */}
        <article className="story-moment mt-20 grid grid-cols-1 items-center gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              data-cursor="image"
              className="moment-frame group relative aspect-[4/3] w-full overflow-hidden bg-[#17100D]"
            >
              <div className="moment-media relative h-full w-full">
                <Image
                  src={MOMENT_IMAGES[momentOrigin.imageKey]}
                  alt={momentOrigin.alt}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
              />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="moment-copy flex items-center gap-3 text-[#C9A477]">
              <span className="font-serif text-sm italic">
                Moment {momentOrigin.number}
              </span>
              <span className="text-[10px] tracking-[0.24em] text-[#AFA194] uppercase">
                / {momentOrigin.subtitle}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.4rem)] leading-none text-[#F8F5EF]">
              <SplitWords
                text={momentOrigin.title}
                wordClassName="moment-title-word"
              />
            </h3>

            <div
              aria-hidden="true"
              className="moment-rule mt-6 h-px w-full bg-[#C9A477]/35"
            />

            <p className="moment-copy type-body mt-6 text-[#D9C9B3]">
              {momentOrigin.description}
            </p>

            <dl className="moment-copy mt-8 border-t border-[#C9A477]/15 pt-5">
              <dt className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                {momentOrigin.detailLabel}
              </dt>
              <dd className="mt-1.5 font-serif text-lg italic text-[#F3E9D8]">
                {momentOrigin.detailValue}
              </dd>
            </dl>
          </div>
        </article>

        {/* MOMENT 02: THE CRAFT (Alternating Left Editorial + Tall Portrait Right) */}
        <article className="story-moment mt-24 grid grid-cols-1 items-center gap-10 lg:mt-36 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="moment-copy flex items-center gap-3 text-[#C9A477]">
              <span className="font-serif text-sm italic">
                Moment {momentCraft.number}
              </span>
              <span className="text-[10px] tracking-[0.24em] text-[#AFA194] uppercase">
                / {momentCraft.subtitle}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.4rem)] leading-none text-[#F8F5EF]">
              <SplitWords
                text={momentCraft.title}
                wordClassName="moment-title-word"
                highlightWords={['CRAFT']}
                highlightClassName="italic text-[#C9A477]"
              />
            </h3>

            <div
              aria-hidden="true"
              className="moment-rule mt-6 h-px w-full bg-[#C9A477]/35"
            />

            <p className="moment-copy type-body mt-6 max-w-md text-[#D9C9B3]">
              {momentCraft.description}
            </p>

            <dl className="moment-copy mt-8 border-t border-[#C9A477]/15 pt-5">
              <dt className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                {momentCraft.detailLabel}
              </dt>
              <dd className="mt-1.5 font-serif text-lg italic text-[#F3E9D8]">
                {momentCraft.detailValue}
              </dd>
            </dl>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <div
              data-cursor="image"
              className="moment-frame group relative aspect-[3/4] w-full overflow-hidden bg-[#17100D]"
            >
              <div className="moment-media relative h-full w-full">
                <Image
                  src={MOMENT_IMAGES[momentCraft.imageKey]}
                  alt={momentCraft.alt}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
              />
            </div>
          </div>
        </article>

        {/* MOMENT 03: THE EXPERIENCE (Widescreen Editorial Feature) */}
        <article className="story-moment mt-24 grid grid-cols-1 items-end gap-10 lg:mt-36 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div
              data-cursor="image"
              className="moment-frame group relative aspect-[4/3] w-full overflow-hidden bg-[#17100D] lg:aspect-[16/10]"
            >
              <div className="moment-media relative h-full w-full">
                <Image
                  src={MOMENT_IMAGES[momentExperience.imageKey]}
                  alt={momentExperience.alt}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 64vw"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17100D]/55 via-transparent to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
              />
            </div>
          </div>

          <div className="lg:col-span-4 lg:pb-4">
            <div className="moment-copy flex items-center gap-3 text-[#C9A477]">
              <span className="font-serif text-sm italic">
                Moment {momentExperience.number}
              </span>
              <span className="text-[10px] tracking-[0.24em] text-[#AFA194] uppercase">
                / {momentExperience.subtitle}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.4rem)] leading-none text-[#F8F5EF]">
              <SplitWords
                text={momentExperience.title}
                wordClassName="moment-title-word"
              />
            </h3>

            <div
              aria-hidden="true"
              className="moment-rule mt-6 h-px w-full bg-[#C9A477]/35"
            />

            <p className="moment-copy type-body mt-6 text-[#D9C9B3]">
              {momentExperience.description}
            </p>

            <dl className="moment-copy mt-8 border-t border-[#C9A477]/15 pt-5">
              <dt className="text-[10px] tracking-[0.22em] text-[#C9A477] uppercase">
                {momentExperience.detailLabel}
              </dt>
              <dd className="mt-1.5 font-serif text-lg italic text-[#F3E9D8]">
                {momentExperience.detailValue}
              </dd>
            </dl>
          </div>
        </article>
      </Container>
    </section>
  );
}
