'use client';

import { useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ViewportProfile } from './types';

interface CoffeeEnvironmentProps {
  profile: ViewportProfile;
}

/**
 * Generates a lightweight procedural PMREM studio environment texture directly via Three.js,
 * attached declaratively onto the R3F Scene without external HDRI fetches or heavy loaders.
 */
export function CoffeeEnvironment({ profile }: CoffeeEnvironmentProps) {
  const gl = useThree((state) => state.gl);
  const [envTexture, setEnvTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    pmremGenerator.compileEquirectangularShader();

    const studioScene = new THREE.Scene();
    studioScene.background = new THREE.Color('#130b08');

    const planeGeo = new THREE.PlaneGeometry(1, 1);

    const panels: Array<{
      color: string;
      intensity: number;
      scale: [number, number, number];
      pos: [number, number, number];
      lookAt?: [number, number, number];
      rot?: [number, number, number];
    }> = [
      {
        color: '#f5e6d0',
        intensity: profile === 'mobile' ? 1.9 : 2.3,
        scale: [6.5, 3.2, 1],
        pos: [0.4, 5.2, 1.4],
        rot: [Math.PI / 2, 0, 0],
      },
      {
        color: '#e0b583',
        intensity: profile === 'mobile' ? 2.5 : 3.1,
        scale: [1.4, 5.5, 1],
        pos: [4.6, 1.2, 2.2],
        lookAt: [0, 0.25, 0],
      },
      {
        color: '#b87946',
        intensity: profile === 'mobile' ? 2.1 : 2.6,
        scale: [2.2, 4.5, 1],
        pos: [-4.4, 1.8, -3.2],
        lookAt: [0, 0.35, 0],
      },
      {
        color: '#3a2419',
        intensity: 0.75,
        scale: [8, 8, 1],
        pos: [0, -3.8, 0],
        rot: [-Math.PI / 2, 0, 0],
      },
    ];

    const mats: THREE.MeshBasicMaterial[] = [];

    for (const p of panels) {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color).multiplyScalar(p.intensity),
        side: THREE.DoubleSide,
      });
      mats.push(mat);

      const mesh = new THREE.Mesh(planeGeo, mat);
      mesh.position.set(...p.pos);
      mesh.scale.set(...p.scale);
      if (p.lookAt) {
        mesh.lookAt(...p.lookAt);
      } else if (p.rot) {
        mesh.rotation.set(...p.rot);
      }
      studioScene.add(mesh);
    }

    const renderTarget = pmremGenerator.fromScene(studioScene, 0.04);

    // Dispose temporary softbox scene & generator immediately while keeping baked env texture
    planeGeo.dispose();
    mats.forEach((m) => m.dispose());
    pmremGenerator.dispose();

    const frameId = window.requestAnimationFrame(() => {
      setEnvTexture(renderTarget.texture);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      renderTarget.dispose();
    };
  }, [gl, profile]);

  if (!envTexture) return null;

  return <primitive object={envTexture} attach="environment" />;
}
