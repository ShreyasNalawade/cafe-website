'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CoffeeCup } from './CoffeeCup';
import { CoffeeBeans } from './CoffeeBeans';
import { SteamEffect } from './SteamEffect';
import { CoffeeLighting } from './CoffeeLighting';
import { CoffeeEnvironment } from './CoffeeEnvironment';
import { CoffeeCamera } from './CoffeeCamera';
import {
  HeroCanvasErrorBoundary,
  isWebGLAvailable,
} from './HeroCanvasErrorBoundary';
import {
  resolveViewportProfile,
  type HeroScrollState,
  type PointerTargetState,
  type ViewportProfile,
} from './types';

interface CoffeeSceneProps {
  scrollStateRef: React.RefObject<HeroScrollState>;
  active?: boolean;
  onReady?: () => void;
  onFallback?: () => void;
}

export function CoffeeScene({
  scrollStateRef,
  active = true,
  onReady,
  onFallback,
}: CoffeeSceneProps) {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [profile, setProfile] = useState<ViewportProfile>('desktop');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  const pointerRef = useRef<PointerTargetState>({ x: 0, y: 0 });
  const contextLostCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const supported = isWebGLAvailable();
    const initialProfile = resolveViewportProfile(window.innerWidth);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const frameId = window.requestAnimationFrame(() => {
      setWebglSupported(supported);
      setProfile(initialProfile);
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
      reducedMotion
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
  }, [profile, reducedMotion]);

  if (!webglSupported) {
    return null;
  }

  const shouldRunLoop = active && tabVisible;

  return (
    <HeroCanvasErrorBoundary fallback={null} onError={onFallback}>
      <Canvas
        frameloop={shouldRunLoop ? 'always' : 'demand'}
        dpr={profile === 'mobile' ? [1, 1.5] : [1, 2]}
        camera={{ position: [0.05, 0.56, 4.35], fov: 35, near: 0.1, far: 30 }}
        gl={{
          antialias: true,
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

        <Suspense fallback={null}>
          <CoffeeEnvironment profile={profile} />
        </Suspense>

        <CoffeeCamera
          scrollStateRef={scrollStateRef}
          pointerRef={pointerRef}
          profile={profile}
          reducedMotion={reducedMotion}
        />

        <CoffeeCup
          scrollStateRef={scrollStateRef}
          pointerRef={pointerRef}
          profile={profile}
          reducedMotion={reducedMotion}
        />

        <CoffeeBeans
          scrollStateRef={scrollStateRef}
          pointerRef={pointerRef}
          profile={profile}
          reducedMotion={reducedMotion}
        />

        <SteamEffect
          scrollStateRef={scrollStateRef}
          pointerRef={pointerRef}
          profile={profile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </HeroCanvasErrorBoundary>
  );
}
