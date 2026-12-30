'use client';

import Image from 'next/image';
import heroEspressoImg from '@/public/images/hero/hero-espresso.jpg';

interface CoffeeFallbackProps {
  visible: boolean;
}

/**
 * Static editorial fallback visual displayed seamlessly when WebGL is still
 * hydrating or unavailable, preventing any layout shifts or missing hero imagery.
 */
export function CoffeeFallback({ visible }: CoffeeFallbackProps) {
  return (
    <div
      className={`relative h-full w-full transition-opacity duration-700 ease-out lg:ml-auto lg:w-[78%] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Image
        src={heroEspressoImg}
        alt="Sculptural matte dark stoneware cup of specialty espresso with rising steam on basalt stone"
        fill
        preload
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        sizes="(max-width: 1024px) 100vw, 78vw"
        className="object-cover object-[72%_48%] opacity-55 sm:opacity-65 lg:object-[78%_50%] lg:opacity-85"
      />
    </div>
  );
}
