'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeCraftChoreography } from './choreography';
import type { CoffeeWorldProgress, ViewportProfile } from './types';

interface CoffeeGrinderProps {
  worldProgressRef: React.RefObject<CoffeeWorldProgress>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

/**
 * Architectural luxury single-dose espresso burr grinder with dark anodized
 * tilted body, brushed brass grind-setting collar, spout chute, dosing cup,
 * and smoked glass hopper containing visible coffee beans.
 */
export function CoffeeGrinder({
  worldProgressRef,
  profile,
  reducedMotion,
}: CoffeeGrinderProps) {
  const rootRef = useRef<THREE.Group>(null);
  const grinderSpinRef = useRef<THREE.Group>(null);
  const dialRef = useRef<THREE.Mesh>(null);

  const {
    baseGeo,
    bodyGeo,
    collarGeo,
    chuteGeo,
    hopperGeo,
    dosingCupGeo,
    beanSeedGeo,
    darkAnodizedMat,
    brassMat,
    steelMat,
    hopperGlassMat,
    beanSeedMat,
  } = useMemo(() => {
    const segs = profile === 'mobile' ? 28 : 44;

    const base = new THREE.CylinderGeometry(0.42, 0.46, 0.09, segs);
    const body = new THREE.CylinderGeometry(0.24, 0.27, 0.92, segs);
    const collar = new THREE.CylinderGeometry(0.265, 0.265, 0.11, segs);
    const chute = new THREE.CylinderGeometry(0.055, 0.072, 0.24, 18);

    // Tapered hopper silhouette
    const hopperPts = [
      new THREE.Vector2(0.11, 0),
      new THREE.Vector2(0.29, 0.38),
      new THREE.Vector2(0.31, 0.46),
      new THREE.Vector2(0.28, 0.47),
      new THREE.Vector2(0.09, 0.04),
    ];
    const hopper = new THREE.LatheGeometry(hopperPts, segs);

    const dosingCup = new THREE.CylinderGeometry(0.145, 0.115, 0.24, 24);
    const seedBean = new THREE.SphereGeometry(0.055, 10, 8);
    seedBean.scale(0.68, 0.48, 1.0);

    const darkMat = new THREE.MeshStandardMaterial({
      color: '#1b1614',
      roughness: 0.38,
      metalness: 0.72,
      envMapIntensity: 1.15,
    });

    const bMat = new THREE.MeshStandardMaterial({
      color: '#c9a477',
      roughness: 0.24,
      metalness: 0.88,
      envMapIntensity: 1.25,
    });

    const sMat = new THREE.MeshStandardMaterial({
      color: '#b7aea5',
      roughness: 0.22,
      metalness: 0.92,
      envMapIntensity: 1.2,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#2d2018',
      roughness: 0.14,
      metalness: 0.05,
      transparent: true,
      opacity: 0.48,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.35,
    });

    const seedMat = new THREE.MeshStandardMaterial({
      color: '#341c0e',
      roughness: 0.46,
      metalness: 0.08,
    });

    return {
      baseGeo: base,
      bodyGeo: body,
      collarGeo: collar,
      chuteGeo: chute,
      hopperGeo: hopper,
      dosingCupGeo: dosingCup,
      beanSeedGeo: seedBean,
      darkAnodizedMat: darkMat,
      brassMat: bMat,
      steelMat: sMat,
      hopperGlassMat: glassMat,
      beanSeedMat: seedMat,
    };
  }, [profile]);

  useEffect(() => {
    return () => {
      baseGeo.dispose();
      bodyGeo.dispose();
      collarGeo.dispose();
      chuteGeo.dispose();
      hopperGeo.dispose();
      dosingCupGeo.dispose();
      beanSeedGeo.dispose();
      darkAnodizedMat.dispose();
      brassMat.dispose();
      steelMat.dispose();
      hopperGlassMat.dispose();
      beanSeedMat.dispose();
    };
  }, [
    baseGeo,
    beanSeedGeo,
    beanSeedMat,
    bodyGeo,
    brassMat,
    chuteGeo,
    collarGeo,
    darkAnodizedMat,
    dosingCupGeo,
    hopperGeo,
    hopperGlassMat,
    steelMat,
  ]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const root = rootRef.current;
    const spin = grinderSpinRef.current;
    if (!root || !spin) return;

    const target = computeCraftChoreography(
      worldProgressRef.current,
      profile,
      reducedMotion
    );

    root.visible = target.grinderVisible;
    if (!target.grinderVisible) return;

    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    root.position.x = THREE.MathUtils.damp(
      root.position.x,
      target.grinderX,
      4.8,
      delta
    );
    root.position.y = THREE.MathUtils.damp(
      root.position.y,
      target.grinderY + Math.sin(t * 0.8) * 0.025,
      4.8,
      delta
    );
    root.position.z = THREE.MathUtils.damp(
      root.position.z,
      target.grinderZ,
      4.8,
      delta
    );

    const nextScale = THREE.MathUtils.damp(
      root.scale.x,
      target.grinderScale,
      5.0,
      delta
    );
    root.scale.setScalar(nextScale);

    spin.rotation.y = THREE.MathUtils.damp(
      spin.rotation.y,
      target.grinderRotY,
      4.2,
      delta
    );

    if (dialRef.current && !reducedMotion) {
      dialRef.current.rotation.y += delta * 0.35;
    }
  });

  // Compact cluster of roasted beans resting inside the smoked hopper
  const hopperBeans: Array<[number, number, number]> = [
    [0.0, 0.72, 0.0],
    [-0.1, 0.74, 0.08],
    [0.11, 0.75, -0.06],
    [0.05, 0.81, 0.09],
    [-0.08, 0.82, -0.07],
    [0.0, 0.87, 0.02],
  ];

  return (
    <group ref={rootRef} visible={false} scale={0.01}>
      <group ref={grinderSpinRef} rotation={[0.14, -0.45, 0]}>
        {/* Heavy Machined Base & Brass Trim */}
        <mesh position={[0, -0.56, 0]} geometry={baseGeo} material={darkAnodizedMat} />

        {/* Tilted Precision Burr Column */}
        <group position={[0, -0.06, -0.04]} rotation={[0.16, 0, 0]}>
          <mesh geometry={bodyGeo} material={darkAnodizedMat} />

          {/* Brushed Brass Grind Collar */}
          <mesh
            ref={dialRef}
            position={[0, 0.44, 0]}
            geometry={collarGeo}
            material={brassMat}
          />

          {/* Smoked Glass Bean Hopper */}
          <group position={[0, 0.48, 0]}>
            {hopperBeans.map((pos, idx) => (
              <mesh
                key={idx}
                position={[pos[0], pos[1] - 0.62, pos[2]]}
                rotation={[idx * 0.8, idx * 1.1, idx * 0.4]}
                geometry={beanSeedGeo}
                material={beanSeedMat}
              />
            ))}
            <mesh geometry={hopperGeo} material={hopperGlassMat} renderOrder={2} />
          </group>

          {/* Stainless Grounds Chute */}
          <mesh
            position={[0, 0.14, 0.28]}
            rotation={[0.58, 0, 0]}
            geometry={chuteGeo}
            material={steelMat}
          />
        </group>

        {/* Stainless & Charcoal Dosing Cup */}
        <mesh
          position={[0, -0.39, 0.22]}
          geometry={dosingCupGeo}
          material={darkAnodizedMat}
        />
        <mesh
          position={[0, -0.275, 0.22]}
          geometry={collarGeo}
          material={brassMat}
          scale={[0.56, 0.16, 0.56]}
        />
      </group>
    </group>
  );
}
