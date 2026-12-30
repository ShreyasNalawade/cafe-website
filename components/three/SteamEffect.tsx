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

interface SteamEffectProps {
  scrollStateRef: React.RefObject<HeroScrollState>;
  pointerRef: React.RefObject<PointerTargetState>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

const STEAM_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uBendX;
  uniform float uBendZ;
  uniform float uPhase;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Gradual height factor so steam originates tight above crema and billows gently upward
    float heightFactor = smoothstep(0.0, 1.0, uv.y);
    float sway = sin(uv.y * 4.2 - uTime * 0.85 + uPhase) * 0.065 * heightFactor;
    float crossSway = cos(uv.y * 3.1 - uTime * 0.65 + uPhase * 1.3) * 0.045 * heightFactor;

    pos.x += sway + uBendX * (heightFactor * heightFactor) * 0.22;
    pos.z += crossSway + uBendZ * (heightFactor * heightFactor) * 0.16;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const STEAM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPhase;
  uniform vec3 uColorWarm;
  uniform vec3 uColorHighlight;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 3; i++) {
      val += amp * noise(p);
      p = p * 2.03 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    float centeredX = vUv.x - 0.5;

    // Gentle widening plume as steam rises
    float plumeSpread = mix(0.24, 0.44, vUv.y);
    float normX = centeredX / plumeSpread;
    float radialMask = exp(-(normX * normX) * 2.2);

    // Smooth entry just above liquid surface and clean dissipation at top
    float verticalFade =
      smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));

    // Rising organic curl noise
    vec2 flowUv = vec2(
      vUv.x * 2.6 + sin(vUv.y * 3.5 - uTime * 0.35 + uPhase) * 0.22,
      vUv.y * 2.8 - uTime * 0.22 + uPhase
    );

    float wispA = fbm(flowUv);
    float wispB = fbm(flowUv * 1.65 + vec2(2.4, -uTime * 0.14));
    float density = smoothstep(0.32, 0.82, mix(wispA, wispB, 0.45));

    float alpha = density * radialMask * verticalFade * uOpacity;
    if (alpha < 0.003) discard;

    vec3 color = mix(uColorWarm, uColorHighlight, smoothstep(0.0, 0.7, vUv.y));
    gl_FragColor = vec4(color, alpha);
  }
`;

interface SteamRibbonConfig {
  rotationY: number;
  position: [number, number, number];
  scale: [number, number, number];
  phase: number;
  opacity: number;
}

const RIBBON_CONFIGS: readonly SteamRibbonConfig[] = [
  {
    rotationY: 0.15,
    position: [0.0, 1.12, 0.0],
    scale: [0.88, 1.65, 1],
    phase: 0.0,
    opacity: 0.15,
  },
  {
    rotationY: Math.PI / 3 + 0.1,
    position: [0.03, 1.18, -0.02],
    scale: [0.82, 1.78, 1],
    phase: 2.1,
    opacity: 0.12,
  },
  {
    rotationY: -Math.PI / 3 - 0.1,
    position: [-0.03, 1.15, 0.03],
    scale: [0.76, 1.55, 1],
    phase: 4.3,
    opacity: 0.11,
  },
] as const;

export function SteamEffect({
  scrollStateRef,
  pointerRef,
  profile,
  reducedMotion,
}: SteamEffectProps) {
  const rootRef = useRef<THREE.Group>(null);
  const activeRibbons = profile === 'mobile' ? RIBBON_CONFIGS.slice(0, 2) : RIBBON_CONFIGS;

  const { geometry, materials } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, 1, 8, 22);

    const mats = RIBBON_CONFIGS.map(
      (cfg) =>
        new THREE.ShaderMaterial({
          vertexShader: STEAM_VERTEX_SHADER,
          fragmentShader: STEAM_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          uniforms: {
            uTime: { value: 0 },
            uOpacity: { value: reducedMotion ? cfg.opacity * 0.55 : cfg.opacity },
            uPhase: { value: cfg.phase },
            uBendX: { value: 0 },
            uBendZ: { value: 0 },
            uColorWarm: { value: new THREE.Color('#c9a477') },
            uColorHighlight: { value: new THREE.Color('#f3e9d8') },
          },
        })
    );

    return { geometry: geo, materials: mats };
  }, [reducedMotion]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      materials.forEach((m) => m.dispose());
    };
  }, [geometry, materials]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const root = rootRef.current;
    if (!root) return;

    const scrollProgress = scrollStateRef.current?.progress ?? 0;
    const pointer = pointerRef.current;
    const isDesktop = profile === 'desktop';

    const {
      x: targetX,
      y: baseTargetY,
      scale: targetScale,
    } = getHeroCupTransform(profile, scrollProgress, reducedMotion);

    const idleFloatY = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 0.9) * 0.048;
    const targetY = baseTargetY + idleFloatY;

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

    // Fade steam gently as hero scrolls out
    const scrollOpacityFade = Math.max(0, 1 - scrollProgress * 1.15);
    const bendX =
      isDesktop && !reducedMotion && pointer ? -pointer.x * 0.85 : 0;
    const bendZ =
      isDesktop && !reducedMotion && pointer ? pointer.y * 0.45 : 0;

    materials.forEach((mat, idx) => {
      const baseOpacity = RIBBON_CONFIGS[idx].opacity;
      mat.uniforms.uTime.value = reducedMotion ? 1.2 : state.clock.elapsedTime;
      mat.uniforms.uBendX.value = THREE.MathUtils.damp(
        mat.uniforms.uBendX.value,
        bendX,
        3.5,
        delta
      );
      mat.uniforms.uBendZ.value = THREE.MathUtils.damp(
        mat.uniforms.uBendZ.value,
        bendZ,
        3.5,
        delta
      );
      mat.uniforms.uOpacity.value =
        (reducedMotion ? baseOpacity * 0.55 : baseOpacity) * scrollOpacityFade;
    });
  });

  const initialTransform = getHeroCupTransform(profile, 0, reducedMotion);

  return (
    <group
      ref={rootRef}
      position={[initialTransform.x, initialTransform.y, 0]}
      scale={initialTransform.scale}
    >
      {activeRibbons.map((cfg, idx) => (
        <mesh
          key={cfg.phase}
          position={cfg.position}
          rotation={[0, cfg.rotationY, 0]}
          scale={cfg.scale}
          geometry={geometry}
          material={materials[idx]}
          renderOrder={2}
        />
      ))}
    </group>
  );
}
