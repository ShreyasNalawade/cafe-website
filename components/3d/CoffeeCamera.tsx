'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeCameraChoreography } from './choreography';
import type {
  CoffeeWorldProgress,
  PointerTargetState,
  ViewportProfile,
} from './types';

interface CoffeeCameraProps {
  worldProgressRef: React.RefObject<CoffeeWorldProgress>;
  pointerRef: React.RefObject<PointerTargetState>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

export function CoffeeCamera({
  worldProgressRef,
  pointerRef,
  profile,
  reducedMotion,
}: CoffeeCameraProps) {
  const lookTargetRef = useRef(new THREE.Vector3(0.16, 0.04, 0));

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const cam = state.camera;
    const p = worldProgressRef.current;
    const pointer = pointerRef.current;
    const isDesktop = profile === 'desktop';

    const target = computeCameraChoreography(p, profile, reducedMotion);

    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const idleX = Math.sin(t * 0.28) * 0.05;
    const idleY = Math.cos(t * 0.22) * 0.028;

    const pointerX =
      isDesktop && !reducedMotion && pointer ? pointer.x * 0.15 : 0;
    const pointerY =
      isDesktop && !reducedMotion && pointer ? pointer.y * 0.09 : 0;

    const dampFactor = reducedMotion ? 10 : 3.6;

    cam.position.x = THREE.MathUtils.damp(
      cam.position.x,
      target.posX + idleX + pointerX,
      dampFactor,
      delta
    );
    cam.position.y = THREE.MathUtils.damp(
      cam.position.y,
      target.posY + idleY + pointerY,
      dampFactor,
      delta
    );
    cam.position.z = THREE.MathUtils.damp(
      cam.position.z,
      target.posZ,
      dampFactor,
      delta
    );

    lookTargetRef.current.x = THREE.MathUtils.damp(
      lookTargetRef.current.x,
      target.lookX,
      dampFactor,
      delta
    );
    lookTargetRef.current.y = THREE.MathUtils.damp(
      lookTargetRef.current.y,
      target.lookY,
      dampFactor,
      delta
    );
    lookTargetRef.current.z = THREE.MathUtils.damp(
      lookTargetRef.current.z,
      target.lookZ,
      dampFactor,
      delta
    );

    cam.lookAt(lookTargetRef.current);

    if (
      cam instanceof THREE.PerspectiveCamera &&
      Math.abs(cam.fov - target.fov) > 0.05
    ) {
      cam.fov = THREE.MathUtils.damp(cam.fov, target.fov, 5, delta);
      cam.updateProjectionMatrix();
    }
  });

  return null;
}
