'use client';

import { useEffect, useState } from 'react';

interface CurrentYearProps {
  fallbackYear: string;
}

/**
 * Renders the current calendar year safely after client mount without
 * violating Next.js Cache Components deterministic SSR prerendering.
 */
export function CurrentYear({ fallbackYear }: CurrentYearProps) {
  const [year, setYear] = useState(fallbackYear);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setYear(String(new Date().getFullYear()));
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return <>{year}</>;
}
