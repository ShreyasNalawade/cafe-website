'use client';

import { useCallback, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { GALLERY_FRAMES } from '@/config/brand';
import { GALLERY_IMAGE_MAP } from '@/components/gallery/GalleryImages';
import { Container } from '@/components/ui/Container';

const DynamicGalleryLightbox = dynamic(
  () =>
    import('@/components/gallery/GalleryLightbox').then(
      (mod) => mod.GalleryLightbox
    ),
  { ssr: false }
);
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

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);
  const activeTriggerRef = useRef<HTMLElement | null>(null);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxMounted, setLightboxMounted] = useState(false);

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
          delay: (idx % 2) * 0.08,
        });
        if (media) {
          attachParallaxMedia(frame, media, idx % 2 === 0 ? 4 : 6);
        }
      });
    },
    { scope: sectionRef }
  );

  const handleOpenLightbox = useCallback(
    (index: number, triggerEl: HTMLElement | null) => {
      activeTriggerRef.current = triggerEl;
      setLightboxMounted(true);
      setLightboxIndex(index);
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-24 sm:py-32 lg:py-40"
    >
      <Container size="wide" className="relative z-20">
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end lg:pb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              indexLabel="05"
              eyebrow="Atelier Gallery"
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
            Eight intimate perspectives of the NOIRÉ experience—from warm room
            architecture and extraction physics to quiet late-afternoon pours.
            Select any plate to inspect full screen.
          </p>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="h-px w-full bg-[#C9A477]/16"
        />

        {/* Asymmetrical 8-Theme Editorial Photo Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
          {GALLERY_FRAMES.map((frame, index) => (
            <figure
              key={frame.id}
              className={`group ${frame.layoutClass}`}
            >
              <button
                type="button"
                onClick={(e) => handleOpenLightbox(index, e.currentTarget)}
                aria-label={`Open ${frame.title} in gallery lightbox`}
                data-cursor="image"
                className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A477] focus-visible:ring-offset-4 focus-visible:ring-offset-[#17100D]"
              >
                <div
                  className={`gallery-frame relative w-full overflow-hidden bg-[#24150F] ${frame.aspectClass}`}
                >
                  <div className="gallery-media relative h-full w-full">
                    <Image
                      src={GALLERY_IMAGE_MAP[frame.imageKey]}
                      alt={frame.alt}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 48vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15 transition-colors duration-500 group-hover:ring-[#C9A477]/40"
                  />
                </div>

                <figcaption className="gallery-reveal mt-4 flex items-baseline justify-between gap-6 border-b border-[#C9A477]/12 pb-3.5">
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-[#C9A477] uppercase">
                      {frame.theme}
                    </span>
                    <h3 className="mt-1 font-serif text-xl text-[#F8F5EF] transition-colors group-hover:text-[#F3E9D8]">
                      {frame.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#AFA194]">
                      {frame.caption}
                    </p>
                  </div>
                  <span className="shrink-0 font-serif text-xs italic text-[#C9A477]">
                    Plate {String(index + 1).padStart(2, '0')}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </Container>

      {lightboxMounted && (
        <DynamicGalleryLightbox
          frames={GALLERY_FRAMES}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onChangeIndex={setLightboxIndex}
          restoreFocusRef={activeTriggerRef}
        />
      )}
    </section>
  );
}
