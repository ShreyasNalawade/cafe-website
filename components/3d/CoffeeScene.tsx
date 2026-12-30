'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CoffeeCup } from './CoffeeCup';
import { CoffeeBeans } from './CoffeeBeans';
import { CoffeeSteam } from './CoffeeSteam';
import { CoffeeLighting } from './CoffeeLighting';
import { CoffeeEnvironment } from './CoffeeEnvironment';
import { CoffeeCamera } from './CoffeeCamera';
import {
  HeroCanvasErrorBoundary,
  isWebGLAvailable,
} from './HeroCanvasErrorBoundary';
import {
  isLowPowerDevice,
  resolveViewportProfile,
  type CoffeeWorldProgress,
  type PointerTargetState,
  type ViewportProfile,
  type WorldUnlockState,
} from './types';

// Secondary 3D assemblies dynamically split and fetched only when approaching their sections
const LazyCoffeeCherries = lazy(() =>
  import('./CoffeeCherries').then((mod) => ({ default: mod.CoffeeCherries }))
);
const LazyCoffeeGrinder = lazy(() =>
  import('./CoffeeGrinder').then((mod) => ({ default: mod.CoffeeGrinder }))
);
const LazyEspressoMachine = lazy(() =>
  import('./EspressoMachine').then((mod) => ({ default: mod.EspressoMachine }))
);
const LazyCoffeePour = lazy(() =>
  import('./CoffeePour').then((mod) => ({ default: mod.CoffeePour }))
);

interface CoffeeSceneProps {
  worldProgressRef: React.RefObject<CoffeeWorldProgress>;
  unlockedStages: WorldUnlockState;
  active: boolean;
  onReady?: () => void;
  onFallback?: () => void;
}

export function CoffeeScene({
  worldProgressRef,
  unlockedStages,
  active,
  onReady,
  onFallback,
}: CoffeeSceneProps) {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [profile, setProfile] = useState<ViewportProfile>('desktop');
  const [lowPower, setLowPower] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  const pointerRef = useRef<PointerTargetState>({ x: 0, y: 0 });
  const contextLostCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const supported = isWebGLAvailable();
    const initialProfile = resolveViewportProfile(window.innerWidth);
    const lowPowerFlag = isLowPowerDevice();
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const frameId = window.requestAnimationFrame(() => {
      setWebglSupported(supported);
      setProfile(initialProfile);
      setLowPower(lowPowerFlag);
      setReducedMotion(motionQuery.matches);

      if (!supported) {
        onFallback?.();
      }
    });

    const handleResize = () => {
      setProfile(resolveViewportProfile(window.innerWidth));
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    const handleVisibilityChange = () => {
      setTabVisible(!document.hidden);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      contextLostCleanupRef.current?.();
    };
  }, [onFallback]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      profile !== 'desktop' ||
      reducedMotion ||
      !active
    ) {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      return;
    }

    const handlePointerMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleMouseLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [active, profile, reducedMotion]);

  if (!webglSupported) {
    return null;
  }

  const shouldRunLoop = active && tabVisible;
  const effectiveDpr: [number, number] =
    lowPower || profile === 'mobile' ? [1, 1.35] : [1, 2];

  return (
    <HeroCanvasErrorBoundary fallback={null} onError={onFallback}>
      <Canvas
        frameloop={shouldRunLoop ? 'always' : 'demand'}
        dpr={effectiveDpr}
        camera={{ position: [0.05, 0.56, 4.35], fov: 35, near: 0.1, far: 30 }}
        gl={{
          antialias: !lowPower,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        onCreated={({ gl }) => {
          const canvasEl = gl.domElement;
          const handleContextLost = (e: Event) => {
            e.preventDefault();
            onFallback?.();
          };
          canvasEl.addEventListener('webglcontextlost', handleContextLost, {
            once: true,
          });
          contextLostCleanupRef.current = () => {
            canvasEl.removeEventListener('webglcontextlost', handleContextLost);
          };
          onReady?.();
        }}
        className="h-full w-full pointer-events-none"
      >
        <CoffeeLighting profile={profile} />
        <CoffeeEnvironment profile={profile} />

        <CoffeeCamera
          worldProgressRef={worldProgressRef}
          pointerRef={pointerRef}
          profile={profile}
          reducedMotion={reducedMotion}
        />

        {/* Primary Hero Elements (always available immediately on hero mount) */}
        <CoffeeCup
          worldProgressRef={worldProgressRef}
          pointerRef={pointerRef}
          profile={profile}
          reducedMotion={reducedMotion}
        />

        <CoffeeBeans
          worldProgressRef={worldProgressRef}
          pointerRef={pointerRef}
          profile={profile}
          reducedMotion={reducedMotion}
        />

        <CoffeeSteam
          worldProgressRef={worldProgressRef}
          pointerRef={pointerRef}
          profile={profile}
          reducedMotion={reducedMotion}
        />

        {/* Secondary Origin Elements (lazy-loaded on approach to Brand Story) */}
        {unlockedStages.origin && (
          <Suspense fallback={null}>
            <LazyCoffeeCherries
              worldProgressRef={worldProgressRef}
              profile={profile}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        )}

        {/* Secondary Craft & Brewing Elements (lazy-loaded on approach to Craftsmanship) */}
        {unlockedStages.craft && (
          <Suspense fallback={null}>
            {!(lowPower && profile === 'mobile') && (
              <>
                <LazyCoffeeGrinder
                  worldProgressRef={worldProgressRef}
                  profile={profile}
                  reducedMotion={reducedMotion}
                />
                <LazyEspressoMachine
                  worldProgressRef={worldProgressRef}
                  profile={profile}
                  reducedMotion={reducedMotion}
                />
              </>
            )}
            <LazyCoffeePour
              worldProgressRef={worldProgressRef}
              profile={profile}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        )}
      </Canvas>
    </HeroCanvasErrorBoundary>
  );
}
