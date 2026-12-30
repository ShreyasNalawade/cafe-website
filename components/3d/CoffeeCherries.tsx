'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeOriginChoreography } from './choreography';
import type { CoffeeWorldProgress, ViewportProfile } from './types';

interface CoffeeCherriesProps {
  worldProgressRef: React.RefObject<CoffeeWorldProgress>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

export function CoffeeCherries({
  worldProgressRef,
  profile,
  reducedMotion,
}: CoffeeCherriesProps) {
  const rootRef = useRef<THREE.Group>(null);
  const clusterRef = useRef<THREE.Group>(null);

  const {
    stemGeo,
    cherryGeo,
    leafGeo,
    stemMat,
    cherryMat,
    cherryDimpleMat,
    leafMat,
  } = useMemo(() => {
    const isMobile = profile === 'mobile';

    // Slender curved organic coffee branch stem
    const branchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, -0.58, -0.14),
      new THREE.Vector3(-0.22, -0.14, 0.04),
      new THREE.Vector3(0.18, 0.34, 0.1),
      new THREE.Vector3(0.56, 0.68, -0.04),
    ]);
    const stem = new THREE.TubeGeometry(branchCurve, isMobile ? 20 : 32, 0.026, 8, false);

    // Slightly elongated botanical cherry shape with subtle apical dimple
    const cherry = new THREE.SphereGeometry(0.155, isMobile ? 18 : 26, isMobile ? 14 : 20);
    const cPos = cherry.attributes.position;
    for (let i = 0; i < cPos.count; i++) {
      const x = cPos.getX(i);
      const y = cPos.getY(i);
      const z = cPos.getZ(i);
      cPos.setXYZ(i, x * 0.94, y * 1.12, z * 0.92);
    }
    cPos.needsUpdate = true;
    cherry.computeVertexNormals();

    // Tapered coffee leaf with central midrib curl
    const leaf = new THREE.PlaneGeometry(0.32, 0.72, 8, 14);
    const lPos = leaf.attributes.position;
    for (let i = 0; i < lPos.count; i++) {
      const ux = lPos.getX(i) / 0.16; // -1 .. 1
      const vy = lPos.getY(i) / 0.36; // -1 .. 1
      const tipProfile = Math.max(0.05, Math.cos(vy * Math.PI * 0.48));
      const newX = lPos.getX(i) * tipProfile;
      // Midrib V-crease + natural downward arch along length
      const creaseZ = Math.abs(ux) * 0.025 - vy * vy * 0.075;
      lPos.setXYZ(i, newX, lPos.getY(i), creaseZ);
    }
    lPos.needsUpdate = true;
    leaf.computeVertexNormals();

    const stMat = new THREE.MeshStandardMaterial({
      color: '#2e1d13',
      roughness: 0.72,
      metalness: 0.04,
    });

    const chMat = new THREE.MeshPhysicalMaterial({
      color: '#6e191c',
      roughness: 0.24,
      metalness: 0.03,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.1,
    });

    const chDimple = new THREE.MeshPhysicalMaterial({
      color: '#4e1214',
      roughness: 0.3,
      metalness: 0.03,
      clearcoat: 0.5,
      clearcoatRoughness: 0.26,
      envMapIntensity: 1.0,
    });

    const lfMat = new THREE.MeshPhysicalMaterial({
      color: '#233622',
      roughness: 0.36,
      metalness: 0.04,
      clearcoat: 0.32,
      clearcoatRoughness: 0.35,
      side: THREE.DoubleSide,
      envMapIntensity: 0.95,
    });

    return {
      stemGeo: stem,
      cherryGeo: cherry,
      leafGeo: leaf,
      stemMat: stMat,
      cherryMat: chMat,
      cherryDimpleMat: chDimple,
      leafMat: lfMat,
    };
  }, [profile]);

  useEffect(() => {
    return () => {
      stemGeo.dispose();
      cherryGeo.dispose();
      leafGeo.dispose();
      stemMat.dispose();
      cherryMat.dispose();
      cherryDimpleMat.dispose();
      leafMat.dispose();
    };
  }, [cherryDimpleMat, cherryGeo, cherryMat, leafGeo, leafMat, stemGeo, stemMat]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const root = rootRef.current;
    const cluster = clusterRef.current;
    if (!root || !cluster) return;

    const target = computeOriginChoreography(
      worldProgressRef.current,
      profile,
      reducedMotion
    );

    root.visible = target.visible;
    if (!target.visible) return;

    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const idleFloat = Math.sin(t * 0.85) * 0.045;

    root.position.x = THREE.MathUtils.damp(root.position.x, target.x, 4.5, delta);
    root.position.y = THREE.MathUtils.damp(
      root.position.y,
      target.y + idleFloat,
      4.5,
      delta
    );
    root.position.z = THREE.MathUtils.damp(root.position.z, target.z, 4.5, delta);

    const nextScale = THREE.MathUtils.damp(
      root.scale.x,
      target.scale,
      4.8,
      delta
    );
    root.scale.setScalar(nextScale);

    cluster.rotation.y = THREE.MathUtils.damp(
      cluster.rotation.y,
      target.rotY + Math.sin(t * 0.4) * 0.12,
      4.0,
      delta
    );
    cluster.rotation.z = THREE.MathUtils.damp(
      cluster.rotation.z,
      target.rotZ,
      4.0,
      delta
    );
  });

  return (
    <group ref={rootRef} visible={false} scale={0.01}>
      <group ref={clusterRef}>
        <mesh geometry={stemGeo} material={stemMat} />

        {/* Ripe Coffee Cherries Clustered Along Node */}
        <mesh
          geometry={cherryGeo}
          material={cherryMat}
          position={[-0.08, 0.04, 0.16]}
          rotation={[0.2, 0.4, -0.3]}
        />
        <mesh
          geometry={cherryGeo}
          material={cherryDimpleMat}
          position={[0.16, 0.18, 0.14]}
          rotation={[-0.25, -0.2, 0.4]}
          scale={0.88}
        />
        <mesh
          geometry={cherryGeo}
          material={cherryMat}
          position={[0.04, -0.14, 0.04]}
          rotation={[0.35, 0.1, 0.2]}
          scale={0.95}
        />

        {/* Sculpted Deep Botanical Coffee Leaves */}
        <mesh
          geometry={leafGeo}
          material={leafMat}
          position={[0.42, 0.45, 0.02]}
          rotation={[0.45, -0.4, -0.82]}
        />
        <mesh
          geometry={leafGeo}
          material={leafMat}
          position={[-0.36, -0.22, -0.05]}
          rotation={[-0.38, 0.45, 2.35]}
          scale={0.92}
        />
        <mesh
          geometry={leafGeo}
          material={leafMat}
          position={[-0.14, 0.48, -0.12]}
          rotation={[0.55, 0.35, 0.55]}
          scale={0.8}
        />
      </group>
    </group>
  );
}
