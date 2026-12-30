'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  computeCraftChoreography,
  computeCupChoreography,
  computeOriginChoreography,
} from './choreography';
import { bandWeight, lerpNum, smoothstep01 } from './ScrollProgressManager';
import type {
  CoffeeWorldProgress,
  PointerTargetState,
  ViewportProfile,
} from './types';

interface CoffeeBeansProps {
  worldProgressRef: React.RefObject<CoffeeWorldProgress>;
  pointerRef: React.RefObject<PointerTargetState>;
  profile: ViewportProfile;
  reducedMotion: boolean;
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
  scatterDir: [number, number, number];
}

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
    scatterDir: [-1.8, 0.9, -0.6],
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
    scatterDir: [1.6, 0.85, 0.5],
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
    scatterDir: [1.7, -0.95, -0.5],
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
    scatterDir: [-1.5, -0.75, 0.7],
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
    scatterDir: [0.9, 1.4, -0.8],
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
    scatterDir: [-0.9, -1.2, -0.4],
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
    scatterDir: [1.9, 0.2, -0.8],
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
    scatterDir: [-1.7, 0.4, -0.6],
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
    scatterDir: [1.2, -1.1, 0.6],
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
    scatterDir: [0.5, 1.35, 0.45],
  },
  {
    offset: [-1.05, 0.72, 0.18],
    rotation: [0.2, 1.2, -0.5],
    scale: 0.095,
    floatSpeed: 0.7,
    rotSpeed: [0.14, 0.17, -0.12],
    orbitSpeed: 0.11,
    orbitRadius: 0.06,
    phase: 1.1,
    parallaxWeight: 0.22,
    scatterDir: [-1.6, 0.95, 0.2],
  },
  {
    offset: [1.75, -0.12, -0.15],
    rotation: [-0.7, 0.5, 0.9],
    scale: 0.09,
    floatSpeed: 0.65,
    rotSpeed: [-0.13, 0.2, 0.14],
    orbitSpeed: -0.1,
    orbitRadius: 0.07,
    phase: 2.5,
    parallaxWeight: 0.19,
    scatterDir: [1.85, -0.25, -0.2],
  },
] as const;

let cachedBeanGeo: THREE.BufferGeometry | null = null;
let cachedBeanTex: {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} | null = null;

function getSharedBeanGeometry(): THREE.BufferGeometry {
  if (cachedBeanGeo) return cachedBeanGeo;

  const geo = new THREE.SphereGeometry(1, 22, 18);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    const z = pos.getZ(i);

    const endTaper = 1 - Math.pow(Math.abs(z), 2.4) * 0.16;
    x *= 0.68 * endTaper;
    const zScaled = z * 1.02;

    if (y >= 0) {
      y *= 0.48;
    } else {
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
  cachedBeanGeo = geo;
  return geo;
}

function getSharedBeanTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  if (cachedBeanTex) return cachedBeanTex;

  const size = 192;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const cCtx = cCanvas.getContext('2d');

  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d');

  if (cCtx && rCtx) {
    // Neutral luminance base so instance colors shift cleanly from green -> amber -> dark roast
    cCtx.fillStyle = '#cfcac2';
    cCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = 'rgb(130, 130, 130)';
    rCtx.fillRect(0, 0, size, size);

    let seed = 9001;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 650; i++) {
      const x = nextRand() * size;
      const y = nextRand() * size;
      const r = 0.7 + nextRand() * 1.9;
      const bright = nextRand() > 0.5;
      cCtx.fillStyle = bright
        ? `rgba(255, 245, 232, ${0.12 + nextRand() * 0.14})`
        : `rgba(72, 54, 42, ${0.14 + nextRand() * 0.16})`;
      cCtx.fillRect(x, y, r * 1.5, r * 1.5);

      const rv = bright ? 96 : 162;
      rCtx.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.25)`;
      rCtx.fillRect(x, y, r * 1.5, r * 1.5);
    }
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(rCanvas);

  cachedBeanTex = { map, roughnessMap };
  return cachedBeanTex;
}

const COLOR_ROAST = new THREE.Color('#3b2011');
const COLOR_GREEN = new THREE.Color('#8ea072');
const COLOR_AMBER = new THREE.Color('#7c4623');

export function CoffeeBeans({
  worldProgressRef,
  pointerRef,
  profile,
  reducedMotion,
}: CoffeeBeansProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  const activeCount = profile === 'desktop' ? 12 : profile === 'tablet' ? 8 : 5;

  const { geometry, material } = useMemo(() => {
    const geo = getSharedBeanGeometry();
    const tex = getSharedBeanTextures();

    const mat = new THREE.MeshStandardMaterial({
      map: tex.map,
      roughnessMap: tex.roughnessMap,
      roughness: 0.48,
      metalness: 0.08,
      envMapIntensity: 1.05,
    });

    return { geometry: geo, material: mat };
  }, []);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const mesh = meshRef.current;
    if (!mesh) return;

    const p = worldProgressRef.current;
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
    const spreadScale = isDesktop ? 1.0 : isTablet ? 0.85 : 0.65;

    const cup = computeCupChoreography(p, profile, reducedMotion);
    const origin = computeOriginChoreography(p, profile, reducedMotion);
    const craft = computeCraftChoreography(p, profile, reducedMotion);

    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const fadeOut = 1 - smoothstep01(p.footerFade);

    // Chapter presence weights
    const wHero = 1 - smoothstep01(p.ritual * 1.4);
    const wScatter = bandWeight(p.ritual, 0.05, 0.45, 0.75, 1.0);
    const wOrigin = bandWeight(p.story, 0.02, 0.25, 0.68, 0.96);
    const wCraft = bandWeight(p.craft, 0.02, 0.22, 0.68, 0.94);
    const wBrew = bandWeight(p.brew, 0.04, 0.22, 0.8, 0.98);
    const wMenu = bandWeight(p.menu, 0.02, 0.25, 0.75, 0.98);
    const wGallery = bandWeight(p.gallery, 0.04, 0.25, 0.75, 0.96);
    const wReserve = bandWeight(p.reserve, 0.05, 0.28, 0.9, 1.05);

    // Smooth green -> amber -> roasted color transition during Story -> Craft
    const greenFactor =
      wOrigin * (1 - smoothstep01((p.story - 0.35) / 0.52));
    const amberFactor =
      wOrigin * bandWeight(p.story, 0.32, 0.55, 0.72, 0.95);

    for (let i = 0; i < activeCount; i++) {
      const spec = BEAN_SPECS[i];
      const orbitAngle = t * spec.orbitSpeed + spec.phase;
      const orbitX = Math.cos(orbitAngle) * spec.orbitRadius;
      const orbitZ = Math.sin(orbitAngle) * spec.orbitRadius;
      const floatY = Math.sin(t * spec.floatSpeed + spec.phase) * 0.065;

      // Default hero anchor position + scatter drift
      const scatterAmt = reducedMotion ? wScatter * 0.3 : wScatter * 1.15;
      let px =
        (isDesktop ? 1.02 : isTablet ? 0.58 : 0.0) +
        spec.offset[0] * spreadScale +
        spec.scatterDir[0] * scatterAmt +
        orbitX;
      let py =
        (isDesktop ? -0.1 : isTablet ? -0.12 : 0.68) +
        spec.offset[1] * spreadScale +
        spec.scatterDir[1] * scatterAmt +
        floatY;
      let pz =
        spec.offset[2] * spreadScale + spec.scatterDir[2] * scatterAmt + orbitZ;
      let scaleMod = spec.scale * (isDesktop ? 1.0 : isTablet ? 0.88 : 0.76);

      if (wOrigin > wHero && wOrigin >= wCraft) {
        // Brand Story / Origin: swarm gently around cherries and drift toward foreground
        const leadToStory = i < 2 ? 0.35 : 0;
        px = lerpNum(
          px,
          origin.x + Math.cos(i * 1.1 + t * 0.28) * 0.68 * spreadScale,
          wOrigin
        );
        py = lerpNum(
          py,
          origin.y + Math.sin(i * 1.5 + t * 0.35) * 0.52 + leadToStory,
          wOrigin
        );
        pz = lerpNum(pz, 0.35 + ((i % 3) - 1) * 0.45, wOrigin);
      } else if (wCraft > 0.25 && wBrew < 0.3) {
        // Craftsmanship: beans stream down toward grinder hopper
        const funnelT = smoothstep01(p.craft * 1.25);
        const hopX = craft.grinderX;
        const hopY = craft.grinderY + 0.82 - (funnelT * 0.35 * ((i % 3) + 1)) * 0.3;
        px = lerpNum(
          spec.offset[0] * 0.8 + hopX,
          hopX + Math.sin(i + t * 0.9) * 0.14,
          funnelT
        );
        py = lerpNum(hopY + 0.65, hopY, funnelT);
        pz = craft.grinderZ + Math.cos(i * 1.4) * 0.18;
        scaleMod *= lerpNum(1, 0.78, funnelT);
      } else if (wBrew >= 0.25) {
        // Brewing: surround the pouring cup calmly
        px =
          cup.x +
          Math.cos(spec.phase + t * 0.25) * (isDesktop ? 0.92 : 0.62);
        py = cup.y + Math.sin(spec.phase * 1.3 + t * 0.32) * 0.68 + 0.12;
        pz = cup.z + Math.sin(spec.phase + t * 0.2) * 0.52;
      } else if (wMenu > 0.25) {
        // Menu: sweeping upper-margin ribbon above the cards
        const arc = p.menu * 2.4 - 1.2;
        px = lerpNum(-2.1, 2.1, (i / activeCount + (arc + 1) * 0.25) % 1);
        py = 0.88 + Math.sin(i * 0.9 + p.menu * 3) * 0.22;
        pz = -0.8 - (i % 3) * 0.35;
        scaleMod *= 0.82;
      } else if (wGallery > 0.2) {
        // Gallery: push far to outer lateral frame edges so photos stay 100% clear
        const side = i % 2 === 0 ? -1 : 1;
        px = side * (isDesktop ? 2.25 + (i % 3) * 0.28 : 1.35);
        py = -0.9 + ((i * 0.43 + p.gallery * 1.8) % 1.8);
        pz = -1.75 - (i % 2) * 0.4;
        scaleMod *= 0.65;
      } else if (wReserve > 0.15) {
        // Reservation: only first 3 quiet beans beside the resting table cup
        if (i > 2) {
          scaleMod = 0.001;
        } else {
          const tableOffsets: Array<[number, number, number]> = [
            [-0.48, -0.5, 0.35],
            [0.44, -0.52, 0.25],
            [0.12, -0.54, 0.48],
          ];
          const [ox, oy, oz] = tableOffsets[i];
          px = cup.x + ox;
          py = cup.y + oy + Math.sin(t * 0.6 + i) * 0.015;
          pz = cup.z + oz;
          scaleMod *= 0.85 * wReserve;
        }
      }

      px += smoothedPointer.current.x * spec.parallaxWeight * (wHero + wBrew * 0.4);
      py += smoothedPointer.current.y * spec.parallaxWeight * 0.75 * (wHero + wBrew * 0.4);

      dummy.position.set(px, py, pz);
      dummy.rotation.set(
        spec.rotation[0] + t * spec.rotSpeed[0] + p.ritual * 0.8,
        spec.rotation[1] + t * spec.rotSpeed[1] + p.story * 0.9,
        spec.rotation[2] + t * spec.rotSpeed[2]
      );
      dummy.scale.setScalar(Math.max(0.0005, scaleMod * fadeOut));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      // Update per-instance roast color cleanly
      tempColor.copy(COLOR_ROAST);
      if (amberFactor > 0.01) {
        tempColor.lerp(COLOR_AMBER, amberFactor);
      }
      if (greenFactor > 0.01) {
        tempColor.lerp(COLOR_GREEN, i % 3 === 0 ? greenFactor * 0.92 : greenFactor * 0.62);
      }
      mesh.setColorAt(i, tempColor);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, activeCount]}
      frustumCulled={false}
    />
  );
}
