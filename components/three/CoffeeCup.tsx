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

interface CoffeeCupProps {
  scrollStateRef: React.RefObject<HeroScrollState>;
  pointerRef: React.RefObject<PointerTargetState>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

/**
 * Generates subtle artisanal stoneware glaze color, roughness, and bump textures.
 */
function createCeramicTextures(size: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const isCompact = size <= 256;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (cCtx && rCtx && bCtx) {
    // Base dark charcoal-espresso stoneware tone
    const baseGrad = cCtx.createLinearGradient(0, 0, 0, size);
    baseGrad.addColorStop(0, '#2a201b');
    baseGrad.addColorStop(0.22, '#231915');
    baseGrad.addColorStop(0.85, '#1d1411');
    baseGrad.addColorStop(1, '#261b16');
    cCtx.fillStyle = baseGrad;
    cCtx.fillRect(0, 0, size, size);

    // Base roughness (semi-matte ceramic ~ 115/255) & neutral bump
    rCtx.fillStyle = 'rgb(122, 122, 122)';
    rCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = 'rgb(128, 128, 128)';
    bCtx.fillRect(0, 0, size, size);

    // Subtle wheel-thrown horizontal ribs
    for (let y = 0; y < size; y += 2) {
      const wave = Math.sin(y * 0.28) * 6 + Math.cos(y * 0.09) * 4;
      const shade = Math.max(0, Math.min(255, Math.round(128 + wave)));
      bCtx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, 0.28)`;
      bCtx.fillRect(0, y, size, 2);

      const alpha = Math.abs(wave) * 0.008;
      cCtx.fillStyle =
        wave > 0 ? `rgba(217, 201, 179, ${alpha})` : `rgba(12, 8, 6, ${alpha})`;
      cCtx.fillRect(0, y, size, 2);
    }

    // Deterministic mineral stoneware flecks (no Math.random() for repeatable builds)
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const fleckCount = isCompact ? 950 : 2400;
    for (let i = 0; i < fleckCount; i++) {
      const x = nextRand() * size;
      const y = nextRand() * size;
      const r = 0.5 + nextRand() * 1.4;
      const isWarm = nextRand() > 0.42;

      cCtx.fillStyle = isWarm
        ? `rgba(184, 140, 102, ${0.06 + nextRand() * 0.09})`
        : `rgba(10, 7, 5, ${0.14 + nextRand() * 0.16})`;
      cCtx.beginPath();
      cCtx.arc(x, y, r, 0, Math.PI * 2);
      cCtx.fill();

      const roughVal = isWarm ? 92 : 165;
      rCtx.fillStyle = `rgba(${roughVal}, ${roughVal}, ${roughVal}, 0.22)`;
      rCtx.beginPath();
      rCtx.arc(x, y, r * 1.2, 0, Math.PI * 2);
      rCtx.fill();

      const bumpVal = isWarm ? 156 : 102;
      bCtx.fillStyle = `rgba(${bumpVal}, ${bumpVal}, ${bumpVal}, 0.25)`;
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.anisotropy = isCompact ? 1 : 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  return { map, roughnessMap, bumpMap };
}

/**
 * Generates an organic tiger-striped espresso crema surface texture + micro-foam bump.
 */
function createEspressoTextures(size: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const half = size / 2;
  const isCompact = size <= 256;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (cCtx && rCtx && bCtx) {
    // Rich dark espresso liquid core transitioning to warm hazelnut crema rim
    const radial = cCtx.createRadialGradient(
      half * 0.94,
      half * 0.92,
      size * 0.04,
      half,
      half,
      half
    );
    radial.addColorStop(0.0, '#1e0e08');
    radial.addColorStop(0.32, '#34190d');
    radial.addColorStop(0.58, '#6f3e1f');
    radial.addColorStop(0.84, '#a16437');
    radial.addColorStop(0.96, '#874f28');
    radial.addColorStop(1.0, '#4a2613');

    cCtx.fillStyle = radial;
    cCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = 'rgb(64, 64, 64)';
    rCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = 'rgb(128, 128, 128)';
    bCtx.fillRect(0, 0, size, size);

    // Deterministic tiger-stripe marbling & fine crema micro-bubbles
    let seed = 4242;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Subtle organic crema swirl arcs
    for (let i = 0; i < 42; i++) {
      const angle = nextRand() * Math.PI * 2;
      const dist = size * (0.08 + nextRand() * 0.34);
      const cx = half + Math.cos(angle) * dist;
      const cy = half + Math.sin(angle) * dist;
      const rad = size * (0.06 + nextRand() * 0.14);

      const swirl = cCtx.createRadialGradient(cx, cy, 2, cx, cy, rad);
      const isDarkStreak = nextRand() > 0.56;
      swirl.addColorStop(
        0,
        isDarkStreak ? 'rgba(34, 16, 9, 0.42)' : 'rgba(196, 146, 98, 0.28)'
      );
      swirl.addColorStop(1, 'rgba(0, 0, 0, 0)');
      cCtx.fillStyle = swirl;
      cCtx.beginPath();
      cCtx.arc(cx, cy, rad, 0, Math.PI * 2);
      cCtx.fill();
    }

    // Fine micro-foam bubbles concentrated near mid-outer crema band
    const bubbleCount = isCompact ? 640 : 1600;
    for (let i = 0; i < bubbleCount; i++) {
      const a = nextRand() * Math.PI * 2;
      const rDist = Math.pow(nextRand(), 0.72) * half * 0.96;
      const bx = half + Math.cos(a) * rDist;
      const by = half + Math.sin(a) * rDist;
      const br = 0.4 + nextRand() * 1.15;
      const bright = nextRand() > 0.45;

      cCtx.fillStyle = bright
        ? `rgba(216, 178, 134, ${0.09 + nextRand() * 0.15})`
        : `rgba(26, 12, 7, ${0.15 + nextRand() * 0.2})`;
      cCtx.beginPath();
      cCtx.arc(bx, by, br, 0, Math.PI * 2);
      cCtx.fill();

      const rv = bright ? 120 : 48;
      rCtx.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.28)`;
      rCtx.beginPath();
      rCtx.arc(bx, by, br, 0, Math.PI * 2);
      rCtx.fill();

      const bv = bright ? 152 : 110;
      bCtx.fillStyle = `rgba(${bv}, ${bv}, ${bv}, 0.28)`;
      bCtx.beginPath();
      bCtx.arc(bx, by, br, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = isCompact ? 1 : 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);

  return { map, roughnessMap, bumpMap };
}

export function CoffeeCup({
  scrollStateRef,
  pointerRef,
  profile,
  reducedMotion,
}: CoffeeCupProps) {
  const rootRef = useRef<THREE.Group>(null);
  const floatGroupRef = useRef<THREE.Group>(null);
  const cremaRef = useRef<THREE.Mesh>(null);

  const {
    cupGeometry,
    handleGeometry,
    espressoGeometry,
    ceramicMaterial,
    espressoMaterial,
    ceramicTextures,
    espressoTextures,
  } = useMemo(() => {
    const isMobile = profile === 'mobile';
    const radialSegments = isMobile ? 48 : 88;
    const splinePoints = isMobile ? 56 : 84;
    const textureSize = isMobile ? 256 : 512;

    // Sculpted artisanal demitasse ceramic profile:
    // Ordered bottom-center -> outer foot -> outer belly -> rolled rim -> inner wall -> inner floor center
    const profileControlPoints = [
      new THREE.Vector2(0.0, -0.5),
      new THREE.Vector2(0.24, -0.5),
      new THREE.Vector2(0.28, -0.53),
      new THREE.Vector2(0.35, -0.53),
      new THREE.Vector2(0.41, -0.49),
      new THREE.Vector2(0.52, -0.35),
      new THREE.Vector2(0.61, -0.11),
      new THREE.Vector2(0.66, 0.19),
      new THREE.Vector2(0.68, 0.44),
      new THREE.Vector2(0.684, 0.51),
      new THREE.Vector2(0.664, 0.548),
      new THREE.Vector2(0.635, 0.556),
      new THREE.Vector2(0.604, 0.536),
      new THREE.Vector2(0.59, 0.41),
      new THREE.Vector2(0.566, 0.17),
      new THREE.Vector2(0.504, -0.13),
      new THREE.Vector2(0.385, -0.32),
      new THREE.Vector2(0.21, -0.4),
      new THREE.Vector2(0.0, -0.41),
    ];

    const spline = new THREE.SplineCurve(profileControlPoints);
    const sampledProfile = spline
      .getPoints(splinePoints)
      .map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
    const cupGeo = new THREE.LatheGeometry(sampledProfile, radialSegments);
    cupGeo.computeVertexNormals();

    // Sculpted ergonomic ceramic ear handle embedded cleanly within wall thickness
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.648, 0.34, 0),
      new THREE.Vector3(0.74, 0.37, 0),
      new THREE.Vector3(0.95, 0.36, 0),
      new THREE.Vector3(1.045, 0.21, 0),
      new THREE.Vector3(1.0, -0.04, 0),
      new THREE.Vector3(0.82, -0.23, 0),
      new THREE.Vector3(0.61, -0.285, 0),
      new THREE.Vector3(0.515, -0.3, 0),
    ]);

    const handleGeo = new THREE.TubeGeometry(
      handleCurve,
      profile === 'mobile' ? 40 : 60,
      0.052,
      profile === 'mobile' ? 14 : 20,
      false
    );
    handleGeo.computeVertexNormals();

    // Espresso surface with natural meniscus curvature meeting inner ceramic wall (y ~ 0.34 -> r ~ 0.583)
    const liquidPoints = [
      new THREE.Vector2(0.0, 0.338),
      new THREE.Vector2(0.18, 0.339),
      new THREE.Vector2(0.38, 0.338),
      new THREE.Vector2(0.52, 0.341),
      new THREE.Vector2(0.568, 0.347),
      new THREE.Vector2(0.584, 0.357),
    ];
    const liquidGeo = new THREE.LatheGeometry(liquidPoints, radialSegments);
    liquidGeo.computeVertexNormals();

    // Override liquid UVs to planar top-down radial mapping for crema texture
    const posAttr = liquidGeo.attributes.position;
    const uvAttr = liquidGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const pz = posAttr.getZ(i);
      const u = px / (0.584 * 2) + 0.5;
      const v = pz / (0.584 * 2) + 0.5;
      uvAttr.setXY(i, u, v);
    }
    uvAttr.needsUpdate = true;

    const cTextures = createCeramicTextures(textureSize);
    const eTextures = createEspressoTextures(textureSize);

    const cMaterial = new THREE.MeshPhysicalMaterial({
      map: cTextures.map,
      roughnessMap: cTextures.roughnessMap,
      bumpMap: cTextures.bumpMap,
      bumpScale: 0.0032,
      roughness: 0.44,
      metalness: 0.05,
      clearcoat: 0.52,
      clearcoatRoughness: 0.32,
      ior: 1.52,
      envMapIntensity: 1.15,
    });

    const eMaterial = new THREE.MeshPhysicalMaterial({
      map: eTextures.map,
      roughnessMap: eTextures.roughnessMap,
      bumpMap: eTextures.bumpMap,
      bumpScale: 0.0018,
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.72,
      clearcoatRoughness: 0.18,
      ior: 1.38,
      envMapIntensity: 1.1,
    });

    return {
      cupGeometry: cupGeo,
      handleGeometry: handleGeo,
      espressoGeometry: liquidGeo,
      ceramicMaterial: cMaterial,
      espressoMaterial: eMaterial,
      ceramicTextures: cTextures,
      espressoTextures: eTextures,
    };
  }, [profile]);

  useEffect(() => {
    return () => {
      cupGeometry.dispose();
      handleGeometry.dispose();
      espressoGeometry.dispose();
      ceramicMaterial.dispose();
      espressoMaterial.dispose();
      ceramicTextures.map.dispose();
      ceramicTextures.roughnessMap.dispose();
      ceramicTextures.bumpMap.dispose();
      espressoTextures.map.dispose();
      espressoTextures.roughnessMap.dispose();
      espressoTextures.bumpMap.dispose();
    };
  }, [
    cupGeometry,
    handleGeometry,
    espressoGeometry,
    ceramicMaterial,
    espressoMaterial,
    ceramicTextures,
    espressoTextures,
  ]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const root = rootRef.current;
    const floatGroup = floatGroupRef.current;
    if (!root || !floatGroup) return;

    const scrollProgress = scrollStateRef.current?.progress ?? 0;
    const pointer = pointerRef.current;
    const isDesktop = profile === 'desktop';

    const {
      x: targetX,
      y: targetY,
      scale: targetScale,
    } = getHeroCupTransform(profile, scrollProgress, reducedMotion);

    const pointerRotY =
      isDesktop && !reducedMotion && pointer ? pointer.x * 0.24 : 0;
    const pointerRotX =
      isDesktop && !reducedMotion && pointer ? -pointer.y * 0.14 : 0;

    const t = state.clock.elapsedTime;
    const idleFloatY = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.048;
    const idleRotY = reducedMotion ? 0 : Math.sin(t * 0.34) * 0.16;
    const idleRollZ = reducedMotion ? 0 : Math.cos(t * 0.45) * 0.032;

    const scrollRotY = scrollProgress * (reducedMotion ? 0.35 : 1.15);
    const scrollRotX = scrollProgress * (reducedMotion ? 0.1 : 0.28);

    const dampFactor = reducedMotion ? 10 : 4.2;

    root.position.x = THREE.MathUtils.damp(
      root.position.x,
      targetX,
      dampFactor,
      delta
    );
    root.position.y = THREE.MathUtils.damp(
      root.position.y,
      targetY,
      dampFactor,
      delta
    );

    const nextScale = THREE.MathUtils.damp(
      root.scale.x,
      targetScale,
      dampFactor,
      delta
    );
    root.scale.setScalar(nextScale);

    floatGroup.position.y = THREE.MathUtils.damp(
      floatGroup.position.y,
      idleFloatY,
      3.5,
      delta
    );

    floatGroup.rotation.y = THREE.MathUtils.damp(
      floatGroup.rotation.y,
      -0.46 + idleRotY + pointerRotY + scrollRotY,
      3.8,
      delta
    );
    floatGroup.rotation.x = THREE.MathUtils.damp(
      floatGroup.rotation.x,
      0.24 + pointerRotX + scrollRotX,
      3.8,
      delta
    );
    floatGroup.rotation.z = THREE.MathUtils.damp(
      floatGroup.rotation.z,
      -0.05 + idleRollZ,
      3.8,
      delta
    );

    // Subtle living swirl on espresso crema surface
    if (cremaRef.current && !reducedMotion) {
      cremaRef.current.rotation.y += delta * 0.025;
    }
  });

  const initialTransform = getHeroCupTransform(profile, 0, reducedMotion);

  return (
    <group
      ref={rootRef}
      position={[initialTransform.x, initialTransform.y, 0]}
      scale={initialTransform.scale}
    >
      <group ref={floatGroupRef} rotation={[0.24, -0.46, -0.05]}>
        {/* Sculpted Ceramic Cup Body */}
        <mesh geometry={cupGeometry} material={ceramicMaterial} />

        {/* Ergonomic Oval Ceramic Handle */}
        <mesh
          geometry={handleGeometry}
          material={ceramicMaterial}
          scale={[1, 1, 0.74]}
        />

        {/* Rich Espresso & Tiger Crema Meniscus */}
        <mesh
          ref={cremaRef}
          geometry={espressoGeometry}
          material={espressoMaterial}
        />
      </group>
    </group>
  );
}
