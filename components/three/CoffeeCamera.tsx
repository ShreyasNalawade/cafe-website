'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type {
  HeroScrollState,
  PointerTargetState,
  ViewportProfile,
} from './types';

interface CoffeeCameraProps {
  scrollStateRef: React.RefObject<HeroScrollState>;
  pointerRef: React.RefObject<PointerTargetState>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

export function CoffeeCamera({
  scrollStateRef,
  pointerRef,
  profile,
  reducedMotion,
}: CoffeeCameraProps) {
  const lookTargetRef = useRef(new THREE.Vector3(0.18, 0.06, 0));

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const cam = state.camera;
    const scrollProgress = scrollStateRef.current?.progress ?? 0;
    const pointer = pointerRef.current;

    const isDesktop = profile === 'desktop';
    const isTablet = profile === 'tablet';

    const baseX = isDesktop ? 0.05 : 0.0;
    const baseY = isDesktop ? 0.56 : isTablet ? 0.52 : 0.45;
    const baseZ = isDesktop ? 4.35 : isTablet ? 4.95 : 5.65;
    const targetFov = isDesktop ? 35 : isTablet ? 38 : 42;

    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const idleX = Math.sin(t * 0.28) * 0.055;
    const idleY = Math.cos(t * 0.22) * 0.032;

    const pointerX =
      isDesktop && !reducedMotion && pointer ? pointer.x * 0.16 : 0;
    const pointerY =
      isDesktop && !reducedMotion && pointer ? pointer.y * 0.1 : 0;

    // Cinematic elevation & subtle zoom-in glide as user scrolls into IntroSection
    const scrollOffsetY = reducedMotion ? 0 : scrollProgress * 0.55;
    const scrollOffsetZ = reducedMotion ? 0 : -scrollProgress * 0.58;

    const targetPosX = baseX + idleX + pointerX;
    const targetPosY = baseY + idleY + pointerY + scrollOffsetY;
    const targetPosZ = baseZ + scrollOffsetZ;

    const dampFactor = reducedMotion ? 10 : 3.4;

    cam.position.x = THREE.MathUtils.damp(
      cam.position.x,
      targetPosX,
      dampFactor,
      delta
    );
    cam.position.y = THREE.MathUtils.damp(
      cam.position.y,
      targetPosY,
      dampFactor,
      delta
    );
    cam.position.z = THREE.MathUtils.damp(
      cam.position.z,
      targetPosZ,
      dampFactor,
      delta
    );

    const targetLookX = isDesktop
      ? THREE.MathUtils.lerp(0.16, 0.08, scrollProgress)
      : isTablet
        ? 0.08
        : 0.0;
    const targetLookY =
      (isDesktop ? 0.04 : isTablet ? 0.02 : 0.08) +
      (reducedMotion ? 0 : scrollProgress * 0.12);

    lookTargetRef.current.x = THREE.MathUtils.damp(
      lookTargetRef.current.x,
      targetLookX,
      dampFactor,
      delta
    );
    lookTargetRef.current.y = THREE.MathUtils.damp(
      lookTargetRef.current.y,
      targetLookY,
      dampFactor,
      delta
    );

    cam.lookAt(lookTargetRef.current);

    if (
      cam instanceof THREE.PerspectiveCamera &&
      Math.abs(cam.fov - targetFov) > 0.05
    ) {
      cam.fov = THREE.MathUtils.damp(cam.fov, targetFov, 6, delta);
      cam.updateProjectionMatrix();
    }
  });

  return null;
}
