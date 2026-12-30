'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeCraftChoreography } from './choreography';
import type { CoffeeWorldProgress, ViewportProfile } from './types';

interface EspressoMachineProps {
  worldProgressRef: React.RefObject<CoffeeWorldProgress>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

/**
 * Studio espresso grouphead tower paired with a naked walnut-handled
 * portafilter that rotates upward to lock seamlessly before Brewing begins.
 */
export function EspressoMachine({
  worldProgressRef,
  profile,
  reducedMotion,
}: EspressoMachineProps) {
  const rootRef = useRef<THREE.Group>(null);
  const portafilterPivotRef = useRef<THREE.Group>(null);

  const {
    towerGeo,
    crownGeo,
    groupGeo,
    gaugeBezelGeo,
    gaugeFaceGeo,
    basketGeo,
    collarGeo,
    stemGeo,
    walnutHandleGeo,
    steelMat,
    darkMetalMat,
    brassMat,
    dialFaceMat,
    walnutMat,
  } = useMemo(() => {
    const segs = profile === 'mobile' ? 24 : 40;

    const tower = new THREE.BoxGeometry(0.82, 0.96, 0.52);
    const crown = new THREE.CylinderGeometry(0.28, 0.3, 0.14, segs);
    const grouphead = new THREE.CylinderGeometry(0.24, 0.22, 0.22, segs);
    const bezel = new THREE.TorusGeometry(0.11, 0.016, 10, 28);
    const dial = new THREE.CircleGeometry(0.098, 24);

    // Naked Portafilter basket & walnut grip
    const basket = new THREE.CylinderGeometry(0.2, 0.165, 0.14, segs, 1, false);
    const collar = new THREE.CylinderGeometry(0.036, 0.042, 0.18, 16);
    collar.rotateX(Math.PI / 2);
    const stem = new THREE.CylinderGeometry(0.025, 0.025, 0.12, 12);
    stem.rotateX(Math.PI / 2);

    const handlePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.034, 0.02),
      new THREE.Vector2(0.045, 0.12),
      new THREE.Vector2(0.056, 0.34),
      new THREE.Vector2(0.044, 0.44),
      new THREE.Vector2(0.0, 0.455),
    ];
    const handle = new THREE.LatheGeometry(handlePts, 22);
    handle.rotateX(Math.PI / 2);

    const sMat = new THREE.MeshStandardMaterial({
      color: '#c8bfb6',
      roughness: 0.22,
      metalness: 0.92,
      envMapIntensity: 1.28,
    });

    const dMat = new THREE.MeshStandardMaterial({
      color: '#1f1916',
      roughness: 0.42,
      metalness: 0.65,
      envMapIntensity: 1.05,
    });

    const bMat = new THREE.MeshStandardMaterial({
      color: '#c9a477',
      roughness: 0.25,
      metalness: 0.86,
      envMapIntensity: 1.25,
    });

    const fMat = new THREE.MeshStandardMaterial({
      color: '#f3e9d8',
      roughness: 0.45,
      metalness: 0.1,
    });

    const wMat = new THREE.MeshPhysicalMaterial({
      color: '#462614',
      roughness: 0.36,
      metalness: 0.05,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
      envMapIntensity: 1.0,
    });

    return {
      towerGeo: tower,
      crownGeo: crown,
      groupGeo: grouphead,
      gaugeBezelGeo: bezel,
      gaugeFaceGeo: dial,
      basketGeo: basket,
      collarGeo: collar,
      stemGeo: stem,
      walnutHandleGeo: handle,
      steelMat: sMat,
      darkMetalMat: dMat,
      brassMat: bMat,
      dialFaceMat: fMat,
      walnutMat: wMat,
    };
  }, [profile]);

  useEffect(() => {
    return () => {
      towerGeo.dispose();
      crownGeo.dispose();
      groupGeo.dispose();
      gaugeBezelGeo.dispose();
      gaugeFaceGeo.dispose();
      basketGeo.dispose();
      collarGeo.dispose();
      stemGeo.dispose();
      walnutHandleGeo.dispose();
      steelMat.dispose();
      darkMetalMat.dispose();
      brassMat.dispose();
      dialFaceMat.dispose();
      walnutMat.dispose();
    };
  }, [
    basketGeo,
    brassMat,
    collarGeo,
    crownGeo,
    darkMetalMat,
    dialFaceMat,
    gaugeBezelGeo,
    gaugeFaceGeo,
    groupGeo,
    steelMat,
    stemGeo,
    towerGeo,
    walnutHandleGeo,
    walnutMat,
  ]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const root = rootRef.current;
    const pf = portafilterPivotRef.current;
    if (!root || !pf) return;

    const target = computeCraftChoreography(
      worldProgressRef.current,
      profile,
      reducedMotion
    );

    root.visible = target.machineVisible;
    if (!target.machineVisible) return;

    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    root.position.x = THREE.MathUtils.damp(
      root.position.x,
      target.machineX,
      4.6,
      delta
    );
    root.position.y = THREE.MathUtils.damp(
      root.position.y,
      target.machineY + Math.sin(t * 0.75) * 0.02,
      4.6,
      delta
    );
    root.position.z = THREE.MathUtils.damp(
      root.position.z,
      target.machineZ,
      4.6,
      delta
    );

    const nextScale = THREE.MathUtils.damp(
      root.scale.x,
      target.machineScale,
      4.8,
      delta
    );
    root.scale.setScalar(nextScale);

    // Smoothly lift and lock the walnut-handled portafilter into the grouphead
    const lock = target.portafilterLock;
    const desiredRotY = THREE.MathUtils.lerp(-0.62, 0.0, lock);
    const desiredOffsetY = THREE.MathUtils.lerp(-0.18, -0.02, lock);

    pf.rotation.y = THREE.MathUtils.damp(pf.rotation.y, desiredRotY, 5.2, delta);
    pf.position.y = THREE.MathUtils.damp(pf.position.y, desiredOffsetY, 5.2, delta);
  });

  return (
    <group ref={rootRef} visible={false} scale={0.01} rotation={[0.14, -0.42, 0]}>
      {/* Dark Brushed Espresso Housing */}
      <mesh position={[0, 0.25, -0.26]} geometry={towerGeo} material={darkMetalMat} />
      <mesh position={[0, 0.74, -0.24]} geometry={towerGeo} material={brassMat} scale={[1.01, 0.04, 1.02]} />

      {/* Circular Brass Pressure Gauge */}
      <group position={[0, 0.44, 0.02]}>
        <mesh geometry={gaugeBezelGeo} material={brassMat} />
        <mesh position={[0, 0, -0.005]} geometry={gaugeFaceGeo} material={dialFaceMat} />
      </group>

      {/* Chrome E61 Brew Grouphead */}
      <group position={[0, 0.05, 0.22]}>
        <mesh position={[0, 0.14, 0]} geometry={crownGeo} material={steelMat} />
        <mesh position={[0, -0.02, 0]} geometry={groupGeo} material={steelMat} />

        {/* Brass Grouphead Accents */}
        <mesh
          position={[0.24, 0.08, 0.08]}
          rotation={[0, 0, -0.45]}
          geometry={stemGeo}
          material={walnutMat}
          scale={[1.4, 1.4, 1.8]}
        />

        {/* Animated Locking Walnut Naked Portafilter */}
        <group ref={portafilterPivotRef} position={[0, -0.18, 0]}>
          <mesh position={[0, -0.13, 0]} geometry={basketGeo} material={steelMat} />
          <mesh position={[0, -0.12, 0.22]} geometry={stemGeo} material={steelMat} />
          <mesh position={[0, -0.12, 0.34]} geometry={collarGeo} material={brassMat} />
          <mesh position={[0, -0.12, 0.42]} geometry={walnutHandleGeo} material={walnutMat} />
        </group>
      </group>
    </group>
  );
}
