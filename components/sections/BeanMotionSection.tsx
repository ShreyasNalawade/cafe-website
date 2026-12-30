'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Container } from '@/components/ui/Container';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

interface BeanLayerSpec {
  id: string;
  variant: 0 | 1 | 2;
  depth: 'back' | 'mid' | 'front';
  positionClass: string;
  sizePx: number;
  initialRotate: number;
  scrollY: number;
  scrollRotate: number;
}

const BEAN_LAYERS: readonly BeanLayerSpec[] = [
  // Background layer (soft focus, slow parallax)
  {
    id: 'bean-back-1',
    variant: 0,
    depth: 'back',
    positionClass: 'top-[12%] left-[8%] opacity-45 blur-[2.5px]',
    sizePx: 86,
    initialRotate: -28,
    scrollY: -26,
    scrollRotate: 14,
  },
  {
    id: 'bean-back-2',
    variant: 2,
    depth: 'back',
    positionClass: 'top-[58%] right-[11%] opacity-40 blur-[3px]',
    sizePx: 78,
    initialRotate: 42,
    scrollY: -22,
    scrollRotate: -16,
  },
  {
    id: 'bean-back-3',
    variant: 1,
    depth: 'back',
    positionClass: 'bottom-[14%] left-[22%] opacity-35 blur-[2.5px]',
    sizePx: 74,
    initialRotate: 18,
    scrollY: -30,
    scrollRotate: 18,
  },
  // Midground layer (crisp, moderate parallax)
  {
    id: 'bean-mid-1',
    variant: 1,
    depth: 'mid',
    positionClass: 'top-[22%] right-[18%] opacity-85',
    sizePx: 112,
    initialRotate: 26,
    scrollY: -64,
    scrollRotate: -28,
  },
  {
    id: 'bean-mid-2',
    variant: 0,
    depth: 'mid',
    positionClass: 'top-[52%] left-[12%] opacity-85',
    sizePx: 104,
    initialRotate: -44,
    scrollY: -74,
    scrollRotate: 24,
  },
  {
    id: 'bean-mid-3',
    variant: 2,
    depth: 'mid',
    positionClass: 'bottom-[16%] right-[24%] opacity-80',
    sizePx: 98,
    initialRotate: 14,
    scrollY: -58,
    scrollRotate: -22,
  },
  // Foreground layer (dominant depth, subtle drop-shadow, strongest parallax)
  {
    id: 'bean-front-1',
    variant: 1,
    depth: 'front',
    positionClass: 'top-[14%] right-[6%] hidden sm:block',
    sizePx: 142,
    initialRotate: -18,
    scrollY: -120,
    scrollRotate: 34,
  },
  {
    id: 'bean-front-2',
    variant: 0,
    depth: 'front',
    positionClass: 'bottom-[10%] left-[6%] hidden md:block',
    sizePx: 136,
    initialRotate: 36,
    scrollY: -110,
    scrollRotate: -32,
  },
] as const;

const SPRITE_CACHE = new Map<number, HTMLCanvasElement>();

/**
 * Generates a realistic 3D-shaded coffee bean sprite onto a cached offscreen 2D canvas
 * using ellipsoidal normals, ventral S-cleft ambient occlusion, and roasted mahogany sheen.
 */
function getBeanSpriteCanvas(variant: 0 | 1 | 2): HTMLCanvasElement {
  const cached = SPRITE_CACHE.get(variant);
  if (cached) return cached;

  const width = 120;
  const height = 160;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const img = ctx.createImageData(width, height);
  const data = img.data;

  const cx = width * 0.5;
  const cy = height * 0.5;
  const rx = width * 0.36;
  const ry = height * 0.42;

  // Slightly varied light directions & crease prominence per bean variant
  const keyLight =
    variant === 0
      ? [0.46, -0.52, 0.72]
      : variant === 1
        ? [-0.42, -0.5, 0.75]
        : [0.28, -0.62, 0.73];
  const rimLight =
    variant === 1 ? [0.65, 0.48, 0.58] : [-0.66, 0.44, 0.6];

  const showVentralCrease = variant !== 2;

  const sampleHeight = (u: number, v: number): number => {
    const r2 = u * u + v * v * (1 - 0.1 * u * u);
    if (r2 >= 1) return 0;

    let h = Math.sqrt(Math.max(0, 1 - r2));

    if (showVentralCrease) {
      const creaseCenter = Math.sin(v * 2.25) * 0.12;
      const dist = Math.abs(u - creaseCenter);
      const groove = Math.exp(-dist * dist * 42) * 0.38;
      const shoulder = Math.exp(-Math.pow(dist - 0.2, 2) * 28) * 0.06;
      h = Math.max(0.05, h - groove + shoulder);
    }

    // Subtle organic surface undulation
    h += Math.sin(u * 11 + v * 7) * 0.008;
    return h;
  };

  for (let py = 0; py < height; py++) {
    const v = (py - cy) / ry;
    for (let px = 0; px < width; px++) {
      const u = (px - cx) / rx;
      const r2 = u * u + v * v * (1 - 0.1 * u * u);
      const idx = (py * width + px) * 4;

      if (r2 >= 1.0) {
        data[idx + 3] = 0;
        continue;
      }

      const h = sampleHeight(u, v);
      const eps = 0.02;
      const hx = sampleHeight(u + eps, v) - sampleHeight(u - eps, v);
      const hy = sampleHeight(u, v + eps) - sampleHeight(u, v - eps);

      let nx = -hx / (2 * eps);
      let ny = -hy / (2 * eps);
      let nz = 1.0;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;

      const diffKey = Math.max(
        0,
        nx * keyLight[0] + ny * keyLight[1] + nz * keyLight[2]
      );
      const diffRim = Math.max(
        0,
        nx * rimLight[0] + ny * rimLight[1] + nz * rimLight[2]
      );

      // Half-vector specular for subtle roasted coffee oil sheen
      const hxVec = keyLight[0];
      const hyVec = keyLight[1];
      const hzVec = keyLight[2] + 1;
      const hLen = Math.hypot(hxVec, hyVec, hzVec) || 1;
      const ndoth = Math.max(
        0,
        (nx * hxVec + ny * hyVec + nz * hzVec) / hLen
      );
      const spec = Math.pow(ndoth, 28) * 0.34;

      // Crease darkening & warm roasted chaff line
      let creaseAO = 1.0;
      let chaffMix = 0.0;
      if (showVentralCrease) {
        const creaseCenter = Math.sin(v * 2.25) * 0.12;
        const dist = Math.abs(u - creaseCenter);
        creaseAO = 1.0 - Math.exp(-dist * dist * 46) * 0.65;
        chaffMix = Math.exp(-dist * dist * 160) * 0.45;
      }

      // Deterministic subtle surface pore variation
      const grain =
        (Math.sin(px * 0.73 + py * 0.41) * Math.cos(px * 0.29 - py * 0.83)) *
        0.04;

      // Base roasted Arabica mahogany (#361c0f -> #59311a)
      const baseR = 56 + chaffMix * 52;
      const baseG = 28 + chaffMix * 34;
      const baseB = 15 + chaffMix * 16;

      const litR =
        baseR * (0.28 + diffKey * 0.88 + grain) * creaseAO +
        diffRim * 58 +
        spec * 243;
      const litG =
        baseG * (0.26 + diffKey * 0.84 + grain) * creaseAO +
        diffRim * 36 +
        spec * 225;
      const litB =
        baseB * (0.24 + diffKey * 0.76 + grain) * creaseAO +
        diffRim * 18 +
        spec * 195;

      // Anti-aliased outer edge feather
      const edgeAlpha = Math.min(1, Math.max(0, (1 - r2) * 14)) * (0.85 + 0.15 * h);

      data[idx] = Math.min(255, Math.max(0, Math.round(litR)));
      data[idx + 1] = Math.min(255, Math.max(0, Math.round(litG)));
      data[idx + 2] = Math.min(255, Math.max(0, Math.round(litB)));
      data[idx + 3] = Math.round(edgeAlpha * 255);
    }
  }

  ctx.putImageData(img, 0, 0);
  SPRITE_CACHE.set(variant, canvas);
  return canvas;
}

function BeanSprite({
  variant,
  sizePx,
  depth,
  shouldRender,
}: {
  variant: 0 | 1 | 2;
  sizePx: number;
  depth: 'back' | 'mid' | 'front';
  shouldRender: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!shouldRender) return;
    const target = canvasRef.current;
    if (!target) return;
    const source = getBeanSpriteCanvas(variant);
    const ctx = target.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, target.width, target.height);
    ctx.drawImage(source, 0, 0, target.width, target.height);
  }, [shouldRender, variant]);

  const heightPx = Math.round((sizePx * 4) / 3);

  return (
    <canvas
      ref={canvasRef}
      width={120}
      height={160}
      style={{ width: sizePx, height: heightPx }}
      aria-hidden="true"
      className={
        depth === 'front'
          ? 'drop-shadow-[0_24px_30px_rgba(0,0,0,0.68)]'
          : 'drop-shadow-[0_14px_18px_rgba(0,0,0,0.45)]'
      }
    />
  );
}

export function BeanMotionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTopWordRef = useRef<HTMLDivElement>(null);
  const bgBottomWordRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const [spritesActive, setSpritesActive] = useState(false);

  // Defer offscreen bean sprite rasterization until approaching viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = window.requestAnimationFrame(() => setSpritesActive(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSpritesActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      // Giant background editorial text gliding gently horizontally from outside edges
      if (bgTopWordRef.current) {
        gsap.fromTo(
          bgTopWordRef.current,
          { xPercent: -9 },
          {
            xPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (bgBottomWordRef.current) {
        gsap.fromTo(
          bgBottomWordRef.current,
          { xPercent: 9 },
          {
            xPercent: -5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Multi-depth coffee bean parallax & rotation
      const beanEls =
        sectionRef.current.querySelectorAll<HTMLElement>('.bean-parallax');
      beanEls.forEach((el, idx) => {
        const spec = BEAN_LAYERS[idx];
        if (!spec) return;

        gsap.fromTo(
          el,
          {
            y: -spec.scrollY * 0.45,
            rotation: spec.initialRotate - spec.scrollRotate * 0.35,
          },
          {
            y: spec.scrollY,
            rotation: spec.initialRotate + spec.scrollRotate,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      });

      // Center statement & hairline rule reveal
      const headlineWords =
        sectionRef.current.querySelectorAll('.bean-title-word');
      if (headlineWords.length > 0) {
        animateMaskedReveal(headlineWords, {
          trigger: sectionRef.current,
          start: 'top 74%',
          stagger: 0.055,
        });
      }

      if (ruleRef.current) {
        animateHorizontalRule(ruleRef.current, {
          trigger: sectionRef.current,
          start: 'top 72%',
          origin: 'center center',
        });
      }

      const fades = sectionRef.current.querySelectorAll('.bean-fade');
      if (fades.length > 0) {
        gsap.from(fades, {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      aria-labelledby="beans-heading"
      ref={sectionRef}
      className="relative flex min-h-[76svh] items-center overflow-hidden border-t border-[#C9A477]/12 bg-[#17100D] py-28 sm:min-h-[82svh] sm:py-36"
    >
      {/* Subtle chiaroscuro studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(184,121,70,0.14),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="noire-grain pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      {/* Oversized Horizontal Viewport-Entering Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-between py-14 select-none overflow-hidden opacity-[0.045]"
      >
        <div
          ref={bgTopWordRef}
          className="whitespace-nowrap font-serif text-[clamp(4.5rem,13vw,13rem)] leading-none tracking-[0.08em] text-[#F3E9D8]"
        >
          HIGH ALTITUDE · SINGLE PARCEL
        </div>
        <div
          ref={bgBottomWordRef}
          className="self-end whitespace-nowrap font-serif text-[clamp(4.5rem,13vw,13rem)] leading-none italic tracking-[0.08em] text-[#C9A477]"
        >
          SMALL BATCH · ROASTED DAILY
        </div>
      </div>

      {/* Multi-Depth Floating Coffee Beans (Back, Mid, Front Parallax Layers) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {BEAN_LAYERS.map((bean) => {
          const zClass =
            bean.depth === 'front'
              ? 'z-20'
              : bean.depth === 'mid'
                ? 'z-10'
                : 'z-0';

          return (
            <div
              key={bean.id}
              className={`bean-parallax absolute ${zClass} ${bean.positionClass}`}
              style={{ transform: `rotate(${bean.initialRotate}deg)` }}
            >
              <BeanSprite
                variant={bean.variant}
                sizePx={bean.sizePx}
                depth={bean.depth}
                shouldRender={spritesActive}
              />
            </div>
          );
        })}
      </div>

      {/* Central Editorial Typography */}
      <Container size="narrow" className="relative z-20 text-center">
        <p className="bean-fade type-eyebrow text-[#C9A477]">
          Two Hundred Beans Per Pour
        </p>

        <h2
          id="beans-heading"
          className="mt-6 font-serif text-[clamp(2.5rem,5vw,4.9rem)] leading-[0.98] font-normal text-[#F8F5EF]"
        >
          <SplitWords
            text="EVERY ROAST HOLDS"
            wordClassName="bean-title-word"
          />
          <br />
          <SplitWords
            text="AN ENTIRE HARVEST."
            wordClassName="bean-title-word"
            highlightWords={['HARVEST']}
            highlightClassName="italic text-[#C9A477]"
          />
        </h2>

        <div
          ref={ruleRef}
          aria-hidden="true"
          className="mx-auto mt-8 h-px w-40 bg-[#C9A477]/55"
        />

        <p className="bean-fade type-body mx-auto mt-7 max-w-md text-[#D9C9B3]">
          Density, altitude, and volcanic soil shape the aroma locked inside
          each seed long before it meets heat.
        </p>
      </Container>

      {/* Seamless gradient bridge into the pinned Bean-to-Moment transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#1B110D]"
      />
    </section>
  );
}
