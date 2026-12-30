'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import type { CoffeeProduct } from '@/config/menu';
import { MENU_IMAGE_MAP } from './MenuImages';

interface ProductCardProps {
  product: CoffeeProduct;
  index: number;
  onSelect: (product: CoffeeProduct, triggerEl: HTMLElement | null) => void;
}

export function ProductCard({ product, index, onSelect }: ProductCardProps) {
  const reducedMotion = useReducedMotion();
  const imageAsset = MENU_IMAGE_MAP[product.imageKey];

  return (
    <motion.article
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      transition={{
        duration: reducedMotion ? 0.01 : 0.45,
        delay: reducedMotion ? 0 : Math.min(index * 0.055, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={(e) => onSelect(product, e.currentTarget)}
        aria-label={`View details for ${product.name}, ${product.priceFormatted}`}
        data-cursor="image"
        className="flex w-full flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A477] focus-visible:ring-offset-4 focus-visible:ring-offset-[#17100D]"
      >
        {/* Frameless Product Photography */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#24150F]">
          <Image
            src={imageAsset}
            alt={product.alt}
            fill
            loading="lazy"
            placeholder="blur"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 31vw"
            className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />

          {/* Subtle gradient depth & hover detail veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17100D]/75 via-[#17100D]/10 to-transparent transition-opacity duration-500"
          />

          {/* Subtle desktop hover accent (content never depends exclusively on hover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 bottom-5 left-5 hidden items-center justify-between border-t border-[#F3E9D8]/25 pt-3 text-[10px] tracking-[0.22em] text-[#F3E9D8] uppercase opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 lg:flex"
          >
            <span>{product.intensityLabel}</span>
            <span className="text-[#C9A477]">Inspect</span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A477]/15 transition-colors duration-500 group-hover:ring-[#C9A477]/35"
          />
        </div>

        {/* Product Header Row */}
        <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-[#C9A477]/18 pt-4">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-xs italic text-[#C9A477]">
              {product.number}
            </span>
            <span className="text-[10px] tracking-[0.22em] text-[#AFA194] uppercase">
              {product.categoryLabel}
            </span>
          </div>

          <span className="font-serif text-xl text-[#F3E9D8]">
            {product.priceFormatted}
          </span>
        </div>

        {/* Product Title + Directional Micro-Cue */}
        <div className="mt-2.5 flex items-center justify-between gap-4">
          <h3 className="font-serif text-2xl tracking-[0.01em] text-[#F8F5EF] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-[#F3E9D8]">
            {product.name}
          </h3>

          <svg
            aria-hidden="true"
            viewBox="0 0 18 12"
            fill="none"
            className="h-3 w-4 shrink-0 text-[#C9A477] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
          >
            <path
              d="M1 6H16M16 6L11.5 1.5M16 6L11.5 10.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Concise Description */}
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#AFA194]">
          {product.description}
        </p>

        {/* Three Flavor Characteristics */}
        <ul
          aria-label="Coffee characteristics"
          className="mt-5 flex flex-wrap gap-2 pt-1"
        >
          {product.characteristics.map((trait) => (
            <li
              key={trait}
              className="rounded-full border border-[#C9A477]/22 bg-[#24150F]/75 px-3 py-1 text-[10px] tracking-[0.16em] text-[#D9C9B3] uppercase"
            >
              {trait}
            </li>
          ))}
        </ul>

        {/* Always-Visible Touch-Friendly Action Link */}
        <div className="mt-5 flex items-center gap-2 text-[10.5px] tracking-[0.22em] text-[#C9A477] uppercase transition-colors duration-300 group-hover:text-[#F3E9D8]">
          <span>View Details</span>
          <span
            aria-hidden="true"
            className="h-px w-5 bg-[#C9A477]/60 transition-all duration-500 group-hover:w-8 group-hover:bg-[#F3E9D8]"
          />
        </div>
      </button>
    </motion.article>
  );
}
