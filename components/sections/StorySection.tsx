'use client';

import { useRef } from 'react';
import Image, { type StaticImageData } from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import roasteryBeansImg from '@/public/images/story/roastery-beans.jpg';
import baristaCraftImg from '@/public/images/story/barista-craft.jpg';
import momentExperienceImg from '@/public/images/story/moment-experience.jpg';
import { STORY_MOMENTS, type StoryMoment } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SplitWords } from '@/components/ui/AnimatedText';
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

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      // Header masked reveal
      const headerWords = sectionRef.current.querySelectorAll('.story-head-word');
      if (headerWords.length > 0) {
        animateMaskedReveal(headerWords, {
          trigger: sectionRef.current,
          start: 'top 80%',
          stagger: 0.06,
        });
      }

      const headerFade = sectionRef.current.querySelectorAll('.story-head-fade');
      if (headerFade.length > 0) {
        gsap.from(headerFade, {
          y: 22,
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }

      // Per-moment restrained scroll storytelling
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
          // Alternating subtle curtain clip styles per moment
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

      <Container size="wide" className="relative">
        {/* Top Editorial Spread */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#C9A477]/16 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-7">
            <SectionHeading
              indexLabel="02"
              eyebrow="Our Story"
              title={
                <span id="story-heading" className="block">
                  <SplitWords
                    text="CRAFTED WITH"
                    wordClassName="story-head-word"
                  />
                  <br />
                  <SplitWords
                    text="INTENTION."
                    wordClassName="story-head-word"
                    highlightWords={['INTENTION']}
                    highlightClassName="italic text-[#C9A477]"
                  />
                </span>
              }
            />
          </div>

          <div className="story-head-fade lg:col-span-5 lg:pb-2">
            <p className="type-body text-[#D9C9B3]">
              Three deliberate chapters guide every cup poured at NOIRÉ — from
              mountain provenance to cast-iron heat and unhurried table rituals.
            </p>
          </div>
        </div>

        {/* MOMENT 01: THE ORIGIN (Wide Left Photo + Right Editorial) */}
        <article className="story-moment mt-16 grid grid-cols-1 items-center gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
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
