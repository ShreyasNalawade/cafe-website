'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeCupChoreography } from './choreography';
import type {
  CoffeeWorldProgress,
  PointerTargetState,
  ViewportProfile,
} from './types';

interface CoffeeCupProps {
  worldProgressRef: React.RefObject<CoffeeWorldProgress>;
  pointerRef: React.RefObject<PointerTargetState>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

interface TextureSet {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

// Module-level cache prevents regenerating identical PBR textures across viewport/mount cycles
const CERAMIC_CACHE = new Map<number, TextureSet>();
const ESPRESSO_CACHE = new Map<number, TextureSet>();

function getCeramicTextures(size: number): TextureSet {
  const existing = CERAMIC_CACHE.get(size);
  if (existing) return existing;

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
    const baseGrad = cCtx.createLinearGradient(0, 0, 0, size);
    baseGrad.addColorStop(0, '#2c211c');
    baseGrad.addColorStop(0.22, '#231915');
    baseGrad.addColorStop(0.85, '#1d1411');
    baseGrad.addColorStop(1, '#261b16');
    cCtx.fillStyle = baseGrad;
    cCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = 'rgb(118, 118, 118)';
    rCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = 'rgb(128, 128, 128)';
    bCtx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y += 2) {
      const wave = Math.sin(y * 0.28) * 6 + Math.cos(y * 0.09) * 4;
      const shade = Math.max(0, Math.min(255, Math.round(128 + wave)));
      bCtx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, 0.26)`;
      bCtx.fillRect(0, y, size, 2);

      const alpha = Math.abs(wave) * 0.008;
      cCtx.fillStyle =
        wave > 0 ? `rgba(217, 201, 179, ${alpha})` : `rgba(12, 8, 6, ${alpha})`;
      cCtx.fillRect(0, y, size, 2);
    }

    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const fleckCount = isCompact ? 800 : 1800;
    for (let i = 0; i < fleckCount; i++) {
      const x = nextRand() * size;
      const y = nextRand() * size;
      const r = 0.5 + nextRand() * 1.4;
      const isWarm = nextRand() > 0.42;

      cCtx.fillStyle = isWarm
        ? `rgba(184, 140, 102, ${0.06 + nextRand() * 0.09})`
        : `rgba(10, 7, 5, ${0.14 + nextRand() * 0.16})`;
      cCtx.fillRect(x, y, r * 1.6, r * 1.6);

      const rv = isWarm ? 92 : 165;
      rCtx.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.22)`;
      rCtx.fillRect(x, y, r * 1.8, r * 1.8);

      const bv = isWarm ? 156 : 102;
      bCtx.fillStyle = `rgba(${bv}, ${bv}, ${bv}, 0.25)`;
      bCtx.fillRect(x, y, r * 1.5, r * 1.5);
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

  const set = { map, roughnessMap, bumpMap };
  CERAMIC_CACHE.set(size, set);
  return set;
}

function getEspressoTextures(size: number): TextureSet {
  const existing = ESPRESSO_CACHE.get(size);
  if (existing) return existing;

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

    rCtx.fillStyle = 'rgb(62, 62, 62)';
    rCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = 'rgb(128, 128, 128)';
    bCtx.fillRect(0, 0, size, size);

    let seed = 4242;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < (isCompact ? 24 : 38); i++) {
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

    const bubbleCount = isCompact ? 550 : 1200;
    for (let i = 0; i < bubbleCount; i++) {
      const a = nextRand() * Math.PI * 2;
      const rDist = Math.pow(nextRand(), 0.72) * half * 0.96;
      const bx = half + Math.cos(a) * rDist;
      const by = half + Math.sin(a) * rDist;
      const br = 0.5 + nextRand() * 1.1;
      const bright = nextRand() > 0.45;

      cCtx.fillStyle = bright
        ? `rgba(216, 178, 134, ${0.09 + nextRand() * 0.15})`
        : `rgba(26, 12, 7, ${0.15 + nextRand() * 0.2})`;
      cCtx.fillRect(bx, by, br * 1.5, br * 1.5);

      const rv = bright ? 120 : 48;
      rCtx.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.26)`;
      rCtx.fillRect(bx, by, br * 1.5, br * 1.5);

      const bv = bright ? 152 : 110;
      bCtx.fillStyle = `rgba(${bv}, ${bv}, ${bv}, 0.26)`;
      bCtx.fillRect(bx, by, br * 1.5, br * 1.5);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = isCompact ? 1 : 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);

  const set = { map, roughnessMap, bumpMap };
  ESPRESSO_CACHE.set(size, set);
  return set;
}

export function CoffeeCup({
  worldProgressRef,
  pointerRef,
  profile,
  reducedMotion,
}: CoffeeCupProps) {
  const rootRef = useRef<THREE.Group>(null);
  const floatGroupRef = useRef<THREE.Group>(null);
  const cremaRef = useRef<THREE.Mesh>(null);
  const saucerRef = useRef<THREE.Group>(null);
  const introProgressRef = useRef(0);

  const {
    cupGeometry,
    handleGeometry,
    espressoGeometry,
    saucerGeometry,
    coasterRingGeometry,
    ceramicMaterial,
    espressoMaterial,
    saucerMaterial,
    brassAccentMaterial,
  } = useMemo(() => {
    const isMobile = profile === 'mobile';
    const radialSegments = isMobile ? 48 : 84;
    const splinePoints = isMobile ? 54 : 80;
    const textureSize = isMobile ? 256 : 512;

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
      isMobile ? 36 : 56,
      0.052,
      isMobile ? 12 : 18,
      false
    );
    handleGeo.computeVertexNormals();

    // Espresso liquid surface centered cleanly at y=0 in local mesh space so Y offset controls fill depth
    const liquidPoints = [
      new THREE.Vector2(0.0, -0.008),
      new THREE.Vector2(0.18, -0.007),
      new THREE.Vector2(0.38, -0.007),
      new THREE.Vector2(0.52, -0.003),
      new THREE.Vector2(0.568, 0.004),
      new THREE.Vector2(0.584, 0.014),
    ];
    const liquidGeo = new THREE.LatheGeometry(liquidPoints, radialSegments);
    liquidGeo.computeVertexNormals();

    const posAttr = liquidGeo.attributes.position;
    const uvAttr = liquidGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const pz = posAttr.getZ(i);
      uvAttr.setXY(i, px / (0.584 * 2) + 0.5, pz / (0.584 * 2) + 0.5);
    }
    uvAttr.needsUpdate = true;

    // Chamfered ceramic saucer plate for calm Reservation resting moment
    const saucerProfile = [
      new THREE.Vector2(0.0, -0.06),
      new THREE.Vector2(0.42, -0.06),
      new THREE.Vector2(0.95, -0.025),
      new THREE.Vector2(1.06, 0.045),
      new THREE.Vector2(1.04, 0.065),
      new THREE.Vector2(0.92, 0.02),
      new THREE.Vector2(0.36, -0.005),
      new THREE.Vector2(0.0, -0.008),
    ];
    const saucerGeo = new THREE.LatheGeometry(saucerProfile, isMobile ? 40 : 64);
    saucerGeo.computeVertexNormals();

    const ringGeo = new THREE.TorusGeometry(0.96, 0.012, 8, isMobile ? 36 : 56);
    ringGeo.rotateX(Math.PI / 2);

    const cTex = getCeramicTextures(textureSize);
    const eTex = getEspressoTextures(textureSize);

    const cMaterial = new THREE.MeshPhysicalMaterial({
      map: cTex.map,
      roughnessMap: cTex.roughnessMap,
      bumpMap: cTex.bumpMap,
      bumpScale: 0.0032,
      roughness: 0.44,
      metalness: 0.05,
      clearcoat: 0.52,
      clearcoatRoughness: 0.32,
      ior: 1.52,
      envMapIntensity: 1.18,
    });

    const eMaterial = new THREE.MeshPhysicalMaterial({
      map: eTex.map,
      roughnessMap: eTex.roughnessMap,
      bumpMap: eTex.bumpMap,
      bumpScale: 0.0018,
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.72,
      clearcoatRoughness: 0.18,
      ior: 1.38,
      envMapIntensity: 1.12,
    });

    const sMaterial = new THREE.MeshPhysicalMaterial({
      map: cTex.map,
      roughnessMap: cTex.roughnessMap,
      roughness: 0.5,
      metalness: 0.04,
      clearcoat: 0.4,
      clearcoatRoughness: 0.36,
      envMapIntensity: 1.0,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: '#c9a477',
      metalness: 0.86,
      roughness: 0.26,
      envMapIntensity: 1.2,
    });

    return {
      cupGeometry: cupGeo,
      handleGeometry: handleGeo,
      espressoGeometry: liquidGeo,
      saucerGeometry: saucerGeo,
      coasterRingGeometry: ringGeo,
      ceramicMaterial: cMaterial,
      espressoMaterial: eMaterial,
      saucerMaterial: sMaterial,
      brassAccentMaterial: brassMat,
    };
  }, [profile]);

  useEffect(() => {
    return () => {
      cupGeometry.dispose();
      handleGeometry.dispose();
      espressoGeometry.dispose();
      saucerGeometry.dispose();
      coasterRingGeometry.dispose();
      ceramicMaterial.dispose();
      espressoMaterial.dispose();
      saucerMaterial.dispose();
      brassAccentMaterial.dispose();
    };
  }, [
    brassAccentMaterial,
    ceramicMaterial,
    coasterRingGeometry,
    cupGeometry,
    espressoGeometry,
    espressoMaterial,
    handleGeometry,
    saucerGeometry,
    saucerMaterial,
  ]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const root = rootRef.current;
    const floatGroup = floatGroupRef.current;
    if (!root || !floatGroup) return;

    const p = worldProgressRef.current;
    const pointer = pointerRef.current;
    const isDesktop = profile === 'desktop';

    const target = computeCupChoreography(p, profile, reducedMotion);

    // Smooth initial entrance sweep on mount
    if (!reducedMotion && introProgressRef.current < 1) {
      introProgressRef.current = Math.min(1, introProgressRef.current + delta * 1.1);
    } else if (reducedMotion) {
      introProgressRef.current = 1;
    }
    const introEase =
      1 - Math.pow(1 - introProgressRef.current, 3);

    root.visible = target.visible;
    if (!target.visible) return;

    const pointerRotY =
      isDesktop && !reducedMotion && pointer ? pointer.x * 0.22 : 0;
    const pointerRotX =
      isDesktop && !reducedMotion && pointer ? -pointer.y * 0.13 : 0;

    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const idleFloatY =
      reducedMotion || target.saucerMix > 0.3
        ? 0
        : Math.sin(t * 0.9) * 0.042;
    const idleRotY = reducedMotion ? 0 : Math.sin(t * 0.34) * 0.14;
    const idleRollZ =
      reducedMotion || target.saucerMix > 0.3
        ? 0
        : Math.cos(t * 0.45) * 0.028;

    const dampFactor = reducedMotion ? 12 : 4.8;

    root.position.x = THREE.MathUtils.damp(
      root.position.x,
      target.x,
      dampFactor,
      delta
    );
    root.position.y = THREE.MathUtils.damp(
      root.position.y,
      target.y,
      dampFactor,
      delta
    );
    root.position.z = THREE.MathUtils.damp(
      root.position.z,
      target.z,
      dampFactor,
      delta
    );

    const desiredScale = target.scale * (0.85 + 0.15 * introEase);
    const nextScale = THREE.MathUtils.damp(
      root.scale.x,
      desiredScale,
      dampFactor,
      delta
    );
    root.scale.setScalar(nextScale);

    floatGroup.position.y = THREE.MathUtils.damp(
      floatGroup.position.y,
      idleFloatY,
      3.8,
      delta
    );

    floatGroup.rotation.y = THREE.MathUtils.damp(
      floatGroup.rotation.y,
      target.rotY - (1 - introEase) * 0.55 + idleRotY + pointerRotY,
      4.2,
      delta
    );
    floatGroup.rotation.x = THREE.MathUtils.damp(
      floatGroup.rotation.x,
      target.rotX + pointerRotX,
      4.2,
      delta
    );
    floatGroup.rotation.z = THREE.MathUtils.damp(
      floatGroup.rotation.z,
      target.rotZ + idleRollZ,
      4.2,
      delta
    );

    // Update dynamic espresso fill level inside interior wall (from floor -0.37 to meniscus +0.346)
    if (cremaRef.current) {
      const targetCremaY = THREE.MathUtils.lerp(-0.37, 0.346, target.fillLevel);
      const targetCremaScale = THREE.MathUtils.lerp(0.56, 1.0, target.fillLevel);
      cremaRef.current.position.y = THREE.MathUtils.damp(
        cremaRef.current.position.y,
        targetCremaY,
        6.0,
        delta
      );
      cremaRef.current.scale.set(
        targetCremaScale,
        1,
        targetCremaScale
      );
      if (!reducedMotion) {
        cremaRef.current.rotation.y += delta * 0.025;
      }
    }

    // Table saucer coaster appears calmly during Reservation section
    if (saucerRef.current) {
      saucerRef.current.visible = target.saucerMix > 0.02;
      const saucerScale = THREE.MathUtils.damp(
        saucerRef.current.scale.x,
        target.saucerMix,
        5.0,
        delta
      );
      saucerRef.current.scale.setScalar(saucerScale);
    }
  });

  return (
    <group ref={rootRef} position={[1.02, -0.1, 0]} scale={0.9}>
      <group ref={floatGroupRef} rotation={[0.24, -0.46, -0.05]}>
        <mesh geometry={cupGeometry} material={ceramicMaterial} />
        <mesh
          geometry={handleGeometry}
          material={ceramicMaterial}
          scale={[1, 1, 0.74]}
        />
        <mesh
          ref={cremaRef}
          position={[0, 0.346, 0]}
          geometry={espressoGeometry}
          material={espressoMaterial}
        />

        <group ref={saucerRef} position={[0, -0.53, 0]} visible={false} scale={0.01}>
          <mesh geometry={saucerGeometry} material={saucerMaterial} />
          <mesh
            position={[0, 0.025, 0]}
            geometry={coasterRingGeometry}
            material={brassAccentMaterial}
          />
        </group>
      </group>
    </group>
  );
}
