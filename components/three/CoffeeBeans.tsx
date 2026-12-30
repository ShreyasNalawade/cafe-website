'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getHeroCupTransform,
  type HeroScrollState,
  type PointerTargetState,
  type ViewportProfile,
} from './types';

interface CoffeeBeansProps {
  scrollStateRef: React.RefObject<HeroScrollState>;
  pointerRef: React.RefObject<PointerTargetState>;
  profile: ViewportProfile;
  reducedMotion: boolean;
  count?: number;
}

interface BeanSpec {
  offset: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  floatSpeed: number;
  rotSpeed: [number, number, number];
  orbitSpeed: number;
  orbitRadius: number;
  phase: number;
  parallaxWeight: number;
}

// Curated floating bean choreography framed cleanly around the cup
const BEAN_SPECS: readonly BeanSpec[] = [
  {
    offset: [-0.25, 0.88, -0.55],
    rotation: [0.6, 0.4, 0.9],
    scale: 0.115,
    floatSpeed: 0.72,
    rotSpeed: [0.16, 0.24, 0.12],
    orbitSpeed: 0.14,
    orbitRadius: 0.08,
    phase: 0.2,
    parallaxWeight: 0.24,
  },
  {
    offset: [1.18, 0.65, 0.42],
    rotation: [-0.4, 1.1, 0.3],
    scale: 0.135,
    floatSpeed: 0.64,
    rotSpeed: [-0.14, 0.19, 0.11],
    orbitSpeed: 0.12,
    orbitRadius: 0.09,
    phase: 1.5,
    parallaxWeight: 0.36,
  },
  {
    offset: [1.34, -0.45, -0.32],
    rotation: [1.1, -0.6, 0.5],
    scale: 0.105,
    floatSpeed: 0.82,
    rotSpeed: [0.18, -0.15, 0.2],
    orbitSpeed: -0.11,
    orbitRadius: 0.07,
    phase: 2.8,
    parallaxWeight: 0.2,
  },
  {
    offset: [-0.42, -0.62, 0.58],
    rotation: [0.3, 0.9, -0.7],
    scale: 0.125,
    floatSpeed: 0.58,
    rotSpeed: [0.12, 0.22, -0.14],
    orbitSpeed: 0.15,
    orbitRadius: 0.08,
    phase: 3.9,
    parallaxWeight: 0.42,
  },
  {
    offset: [0.76, 1.15, -0.82],
    rotation: [-0.8, 0.2, 1.2],
    scale: 0.095,
    floatSpeed: 0.75,
    rotSpeed: [-0.2, 0.14, 0.16],
    orbitSpeed: 0.1,
    orbitRadius: 0.06,
    phase: 4.7,
    parallaxWeight: 0.16,
  },
  {
    offset: [0.22, -0.96, -0.42],
    rotation: [0.9, 1.4, -0.3],
    scale: 0.11,
    floatSpeed: 0.69,
    rotSpeed: [0.15, -0.18, 0.12],
    orbitSpeed: -0.13,
    orbitRadius: 0.07,
    phase: 5.4,
    parallaxWeight: 0.28,
  },
  {
    offset: [1.58, 0.12, -0.85],
    rotation: [0.2, -1.1, 0.8],
    scale: 0.09,
    floatSpeed: 0.6,
    rotSpeed: [0.11, 0.16, -0.17],
    orbitSpeed: 0.09,
    orbitRadius: 0.07,
    phase: 0.9,
    parallaxWeight: 0.14,
  },
  {
    offset: [-0.68, 0.22, -0.76],
    rotation: [1.3, 0.5, -0.4],
    scale: 0.102,
    floatSpeed: 0.78,
    rotSpeed: [-0.16, 0.21, 0.1],
    orbitSpeed: 0.13,
    orbitRadius: 0.06,
    phase: 2.1,
    parallaxWeight: 0.18,
  },
  {
    offset: [0.88, -0.82, 0.68],
    rotation: [-0.5, 0.7, 1.0],
    scale: 0.12,
    floatSpeed: 0.66,
    rotSpeed: [0.13, -0.17, 0.19],
    orbitSpeed: -0.12,
    orbitRadius: 0.08,
    phase: 3.4,
    parallaxWeight: 0.38,
  },
  {
    offset: [0.42, 0.98, 0.52],
    rotation: [0.7, -0.8, 0.4],
    scale: 0.098,
    floatSpeed: 0.74,
    rotSpeed: [-0.15, 0.18, -0.13],
    orbitSpeed: 0.14,
    orbitRadius: 0.07,
    phase: 4.2,
    parallaxWeight: 0.33,
  },
] as const;

/**
 * Sculpts a realistic roasted Arabica bean geometry with dorsal dome,
 * flattened ventral face, and S-curved central groove.
 */
function createRoastedBeanGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 26, 20);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    const z = pos.getZ(i);

    // Taper ends slightly into organic coffee bean silhouette
    const endTaper = 1 - Math.pow(Math.abs(z), 2.4) * 0.16;
    x *= 0.68 * endTaper;
    const zScaled = z * 1.02;

    if (y >= 0) {
      // Rounded dorsal crown
      y *= 0.48;
    } else {
      // Flattened ventral belly with S-curved central cleft
      y *= 0.24;
      const curveCenter = Math.sin(zScaled * 2.05) * 0.085;
      const distFromCrease = Math.abs(x - curveCenter);
      const grooveDepth = Math.exp(-distFromCrease * distFromCrease * 64) * 0.22;
      const creaseLip =
        Math.exp(-Math.pow(distFromCrease - 0.15, 2) * 38) * 0.032;
      y = y + grooveDepth - creaseLip;
    }

    pos.setXYZ(i, x, y, zScaled);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function createBeanTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 256;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const cCtx = cCanvas.getContext('2d');

  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d');

  if (cCtx && rCtx) {
    const grad = cCtx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#2d170c');
    grad.addColorStop(0.5, '#3d2112');
    grad.addColorStop(1, '#26130a');
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = 'rgb(132, 132, 132)';
    rCtx.fillRect(0, 0, size, size);

    let seed = 9001;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Subtle organic roast surface oil & grain variation
    for (let i = 0; i < 900; i++) {
      const x = nextRand() * size;
      const y = nextRand() * size;
      const r = 0.6 + nextRand() * 2.2;
      const warm = nextRand() > 0.5;
      cCtx.fillStyle = warm
        ? `rgba(112, 62, 30, ${0.08 + nextRand() * 0.12})`
        : `rgba(18, 9, 5, ${0.14 + nextRand() * 0.18})`;
      cCtx.beginPath();
      cCtx.arc(x, y, r, 0, Math.PI * 2);
      cCtx.fill();

      const rv = warm ? 96 : 162;
      rCtx.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.25)`;
      rCtx.beginPath();
      rCtx.arc(x, y, r * 1.2, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(rCanvas);

  return { map, roughnessMap };
}

export function CoffeeBeans({
  scrollStateRef,
  pointerRef,
  profile,
  reducedMotion,
  count,
}: CoffeeBeansProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const activeCount = useMemo(() => {
    const requested =
      count ?? (profile === 'desktop' ? 10 : profile === 'tablet' ? 6 : 4);
    return Math.min(requested, BEAN_SPECS.length);
  }, [count, profile]);

  const { geometry, material, textures } = useMemo(() => {
    const geo = createRoastedBeanGeometry();
    const tex = createBeanTextures();

    const mat = new THREE.MeshStandardMaterial({
      map: tex.map,
      roughnessMap: tex.roughnessMap,
      roughness: 0.48,
      metalness: 0.08,
      envMapIntensity: 1.05,
    });

    return { geometry: geo, material: mat, textures: tex };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      textures.map.dispose();
      textures.roughnessMap.dispose();
    };
  }, [geometry, material, textures]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const mesh = meshRef.current;
    if (!mesh) return;

    const scrollProgress = scrollStateRef.current?.progress ?? 0;
    const pointer = pointerRef.current;

    const targetPx =
      profile === 'desktop' && !reducedMotion && pointer ? pointer.x : 0;
    const targetPy =
      profile === 'desktop' && !reducedMotion && pointer ? pointer.y : 0;

    smoothedPointer.current.x = THREE.MathUtils.damp(
      smoothedPointer.current.x,
      targetPx,
      4.0,
      delta
    );
    smoothedPointer.current.y = THREE.MathUtils.damp(
      smoothedPointer.current.y,
      targetPy,
      4.0,
      delta
    );

    const isDesktop = profile === 'desktop';
    const isTablet = profile === 'tablet';

    const { x: anchorX, y: anchorY } = getHeroCupTransform(
      profile,
      scrollProgress,
      reducedMotion
    );
    const groupSpreadScale = isDesktop ? 1.0 : isTablet ? 0.86 : 0.66;

    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    for (let i = 0; i < activeCount; i++) {
      const spec = BEAN_SPECS[i];

      const orbitAngle = t * spec.orbitSpeed + spec.phase;
      const orbitX = Math.cos(orbitAngle) * spec.orbitRadius;
      const orbitZ = Math.sin(orbitAngle) * spec.orbitRadius;
      const floatY = Math.sin(t * spec.floatSpeed + spec.phase) * 0.065;

      // Expand softly outward and drift upward with scroll progress
      const scrollExpand = 1 + scrollProgress * (reducedMotion ? 0.08 : 0.28);
      const scrollLift = scrollProgress * (reducedMotion ? 0.1 : 0.42) * (0.6 + (i % 3) * 0.25);

      const px =
        anchorX +
        spec.offset[0] * groupSpreadScale * scrollExpand +
        orbitX +
        smoothedPointer.current.x * spec.parallaxWeight;
      const py =
        anchorY +
        spec.offset[1] * groupSpreadScale +
        floatY +
        scrollLift +
        smoothedPointer.current.y * (spec.parallaxWeight * 0.75);
      const pz =
        spec.offset[2] * groupSpreadScale * scrollExpand + orbitZ;

      dummy.position.set(px, py, pz);

      dummy.rotation.set(
        spec.rotation[0] + t * spec.rotSpeed[0] + scrollProgress * 0.6,
        spec.rotation[1] + t * spec.rotSpeed[1] + scrollProgress * 0.9,
        spec.rotation[2] + t * spec.rotSpeed[2]
      );

      const scaleFactor =
        spec.scale * (isDesktop ? 1.0 : isTablet ? 0.9 : 0.78);
      dummy.scale.setScalar(scaleFactor);

      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, activeCount]}
      frustumCulled={false}
    />
  );
}
