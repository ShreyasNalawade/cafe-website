'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { globalWorldProgress } from './ScrollProgressManager';
import { useAnimationContext } from '@/components/animations/AnimationProvider';
import type { CoffeeWorldProgress, WorldUnlockState } from './types';

const DynamicCoffeeScene = dynamic(
  () => import('./CoffeeScene').then((mod) => mod.CoffeeScene),
  { ssr: false }
);

interface CoffeeCanvasProps {
  unlockedStages: WorldUnlockState;
  active: boolean;
}

/**
 * Single persistent fixed WebGL stage layered cleanly above #17100D/#24150F
 * section backgrounds (z-0) and strictly behind editorial copy, imagery, menus,
 * gallery plates, and reservation forms (z-20).
 */
export function CoffeeCanvas({ unlockedStages, active }: CoffeeCanvasProps) {
  const { markSceneReady, markSceneFallback } = useAnimationContext();
  const progressRef = useRef<CoffeeWorldProgress>(globalWorldProgress);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 select-none"
    >
      <DynamicCoffeeScene
        worldProgressRef={progressRef}
        unlockedStages={unlockedStages}
        active={active}
        onReady={markSceneReady}
        onFallback={markSceneFallback}
      />
    </div>
  );
}
