'use client';

import { useRef } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { useGSAP } from '@gsap/react';
import atelierBarImg from '@/public/images/gallery/atelier-bar.jpg';
import glassDripImg from '@/public/images/gallery/glass-drip-study.jpg';
import espressoExtractionImg from '@/public/images/gallery/espresso-extraction.jpg';
import cremaMacroImg from '@/public/images/gallery/crema-macro.jpg';
import { GALLERY_FRAMES, type GalleryFrame } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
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

const GALLERY_IMAGES: Record<GalleryFrame['imageKey'], StaticImageData> = {
  interior: atelierBarImg,
  drip: glassDripImg,
  extraction: espressoExtractionImg,
  crema: cremaMacroImg,
};

const FRAME_LAYOUT_CLASSES: Record<GalleryFrame['imageKey'], string> = {
  interior: 'lg:col-span-7',
  drip: 'lg:col-span-4 lg:col-start-9 lg:mt-16',
  extraction: 'lg:col-span-4 lg:-mt-10',
  crema: 'lg:col-span-7 lg:col-start-6 lg:mt-6',
};

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const headingWords =
        sectionRef.current.querySelectorAll('.gallery-head-word');
      if (headingWords.length > 0) {
        animateMaskedReveal(headingWords, {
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

      animateSectionReveal(sectionRef.current, '.gallery-reveal', {
        stagger: 0.08,
        y: 22,
      });

      const frames =
        sectionRef.current.querySelectorAll<HTMLElement>('.gallery-frame');
      frames.forEach((frame, idx) => {
        const media = frame.querySelector<HTMLElement>('.gallery-media');
        animateImageReveal(frame, media, {
          trigger: frame,
          start: 'top 86%',
          delay: (idx % 2) * 0.1,
        });
        if (media) {
          attachParallaxMedia(frame, media, idx % 2 === 0 ? 5 : 7);
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-24 sm:py-32 lg:py-40"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end lg:pb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              indexLabel="05"
              eyebrow="Atelier Journal"
              title={
                <span id="gallery-heading" className="block">
                  <SplitWords
                    text="LIGHT, SHADOW"
                    wordClassName="gallery-head-word"
                  />
                  <br />
                  <SplitWords
                    text="& RITUAL."
                    wordClassName="gallery-head-word"
                    highlightWords={['&', 'RITUAL']}
                    highlightClassName="italic text-[#D9C9B3]"
                  />
                </span>
              }
            />
          </div>

          <p className="gallery-reveal type-body max-w-md text-[#AFA194] lg:col-span-5 lg:justify-self-end lg:text-right">
            Quiet moments inside the Mercer Street bar — warm steel, smoked
            glass, and slow morning light.
          </p>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/16"
        />

        {/* Asymmetric 12-Column Editorial Image Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
          {GALLERY_FRAMES.map((frame, index) => (
            <figure
              key={frame.id}
              className={`group ${FRAME_LAYOUT_CLASSES[frame.imageKey]}`}
            >
              <div
                data-cursor="image"
                className={`gallery-frame relative w-full overflow-hidden bg-[#24150F] ${frame.aspectClass}`}
              >
                <div className="gallery-media relative h-full w-full">
                  <Image
                    src={GALLERY_IMAGES[frame.imageKey]}
                    alt={frame.alt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 48vw, 50vw"
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15"
                />
              </div>

              <figcaption className="gallery-reveal mt-4 flex items-baseline justify-between gap-6 border-b border-[#C9A477]/12 pb-3.5">
                <div>
                  <h3 className="font-serif text-xl text-[#F8F5EF]">
                    {frame.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#AFA194]">{frame.caption}</p>
                </div>
                <span className="shrink-0 font-serif text-xs italic text-[#C9A477]">
                  Plate 0{index + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
