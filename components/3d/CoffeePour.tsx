'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computePourChoreography } from './choreography';
import type { CoffeeWorldProgress, ViewportProfile } from './types';

interface CoffeePourProps {
  worldProgressRef: React.RefObject<CoffeeWorldProgress>;
  profile: ViewportProfile;
  reducedMotion: boolean;
}

const POUR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float waist = mix(1.0, 0.62, smoothstep(0.0, 1.0, 1.0 - uv.y));
    pos.xz *= waist + sin(uv.y * 14.0 + uTime * 8.5) * 0.045;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const POUR_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    float flow = fract(vUv.y * 3.0 + uTime * 2.2);
    float band = smoothstep(0.1, 0.5, flow) * (1.0 - smoothstep(0.55, 0.95, flow));

    vec3 deepEspresso = vec3(0.14, 0.06, 0.03);
    vec3 goldenCrema = vec3(0.76, 0.49, 0.25);
    vec3 highlight = vec3(0.95, 0.87, 0.74);

    vec3 col = mix(deepEspresso, goldenCrema, 0.35 + band * 0.55);
    float edgeGlow = pow(1.0 - abs(vUv.x - 0.5) * 2.0, 1.6);
    col = mix(col, highlight, edgeGlow * 0.22);

    float fadeEnds = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.9, vUv.y);
    gl_FragColor = vec4(col, fadeEnds * uOpacity);
  }
`;

/**
 * Lightweight shader-based coffee pouring stream and concentric surface ripple rings
 * synchronized directly with `computePourChoreography` above the filling cup.
 */
export function CoffeePour({
  worldProgressRef,
  profile,
  reducedMotion,
}: CoffeePourProps) {
  const rootRef = useRef<THREE.Group>(null);
  const streamMeshRef = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>>(null);
  const rippleOuterRef = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>>(null);
  const rippleInnerRef = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>>(null);

  const { streamGeo, rippleGeo, streamMat, rippleOuterMat, rippleInnerMat } =
    useMemo(() => {
      const geo = new THREE.CylinderGeometry(0.038, 0.024, 1.85, 16, 18, true);

      const sMat = new THREE.ShaderMaterial({
        vertexShader: POUR_VERTEX_SHADER,
        fragmentShader: POUR_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0.92 },
        },
      });

      const rGeo = new THREE.RingGeometry(0.07, 0.105, 32);
      rGeo.rotateX(-Math.PI / 2);

      const roMat = new THREE.MeshBasicMaterial({
        color: '#c9a477',
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const riMat = new THREE.MeshBasicMaterial({
        color: '#f3e9d8',
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      return {
        streamGeo: geo,
        rippleGeo: rGeo,
        streamMat: sMat,
        rippleOuterMat: roMat,
        rippleInnerMat: riMat,
      };
    }, []);

  useEffect(() => {
    return () => {
      streamGeo.dispose();
      rippleGeo.dispose();
      streamMat.dispose();
      rippleOuterMat.dispose();
      rippleInnerMat.dispose();
    };
  }, [rippleGeo, rippleInnerMat, rippleOuterMat, streamGeo, streamMat]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const root = rootRef.current;
    if (!root) return;

    const target = computePourChoreography(
      worldProgressRef.current,
      profile,
      reducedMotion
    );

    root.visible = target.visible;
    if (!target.visible) return;

    root.position.x = THREE.MathUtils.damp(root.position.x, target.targetX, 6.0, delta);
    root.position.y = THREE.MathUtils.damp(root.position.y, target.targetY, 6.0, delta);
    root.position.z = THREE.MathUtils.damp(root.position.z, target.targetZ, 6.0, delta);
    root.scale.setScalar(target.cupScale);

    const liquidY = THREE.MathUtils.lerp(-0.37, 0.355, target.fillLevel);
    const t = reducedMotion ? 0.5 : state.clock.elapsedTime;

    if (streamMeshRef.current) {
      streamMeshRef.current.position.y = liquidY + 0.925;
      streamMeshRef.current.scale.x = 0.65 + target.streamProgress * 0.45;
      streamMeshRef.current.scale.z = 0.65 + target.streamProgress * 0.45;

      const shaderMat = streamMeshRef.current.material;
      shaderMat.uniforms.uTime.value = t;
      shaderMat.uniforms.uOpacity.value = target.streamProgress * 0.94;
    }

    if (rippleOuterRef.current && rippleInnerRef.current) {
      const pulseA = (t * 0.9) % 1;
      const pulseB = (t * 0.9 + 0.5) % 1;

      rippleOuterRef.current.position.y = liquidY + 0.012;
      rippleOuterRef.current.scale.setScalar(0.5 + pulseA * 3.1);
      rippleOuterRef.current.material.opacity =
        (1 - pulseA) * 0.38 * target.streamProgress;

      rippleInnerRef.current.position.y = liquidY + 0.014;
      rippleInnerRef.current.scale.setScalar(0.4 + pulseB * 2.2);
      rippleInnerRef.current.material.opacity =
        (1 - pulseB) * 0.45 * target.streamProgress;
    }
  });

  return (
    <group ref={rootRef} visible={false}>
      <mesh
        ref={streamMeshRef}
        position={[0, 0.92, 0]}
        geometry={streamGeo}
        material={streamMat}
        renderOrder={2}
      />
      <mesh
        ref={rippleOuterRef}
        geometry={rippleGeo}
        material={rippleOuterMat}
        renderOrder={2}
      />
      <mesh
        ref={rippleInnerRef}
        geometry={rippleGeo}
        material={rippleInnerMat}
        renderOrder={2}
      />
    </group>
  );
}
