'use client';

import { Environment, Lightformer } from '@react-three/drei';
import type { ViewportProfile } from './types';

interface CoffeeEnvironmentProps {
  profile: ViewportProfile;
}

/**
 * Procedural WebGL studio softbox environment.
 * Avoids external HDRI fetches while delivering warm gallery reflections on ceramic and crema.
 */
export function CoffeeEnvironment({ profile }: CoffeeEnvironmentProps) {
  const resolution = profile === 'mobile' ? 128 : 256;

  return (
    <Environment
      resolution={resolution}
      frames={1}
      environmentIntensity={profile === 'mobile' ? 0.72 : 0.85}
    >
      {/* Overhead warm cream softbox */}
      <Lightformer
        form="rect"
        intensity={2.4}
        color="#f5e6d0"
        scale={[6, 3, 1]}
        position={[0.5, 5, 1.5]}
        rotation={[Math.PI / 2, 0, 0]}
      />

      {/* Right vertical warm strip light — creates crisp ceramic edge specular */}
      <Lightformer
        form="rect"
        intensity={3.2}
        color="#e0b583"
        scale={[1.4, 5.5, 1]}
        position={[4.6, 1.2, 2.2]}
        target={[0, 0.3, 0]}
      />

      {/* Back-left caramel kicker strip */}
      <Lightformer
        form="rect"
        intensity={2.8}
        color="#b87946"
        scale={[2.2, 4.5, 1]}
        position={[-4.4, 1.8, -3.2]}
        target={[0, 0.4, 0]}
      />

      {/* Subtle warm floor bounce */}
      <Lightformer
        form="circle"
        intensity={0.65}
        color="#3a2419"
        scale={[8, 8, 1]}
        position={[0, -3.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
    </Environment>
  );
}
