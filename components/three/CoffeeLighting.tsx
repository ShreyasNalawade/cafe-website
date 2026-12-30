'use client';

import type { ViewportProfile } from './types';

interface CoffeeLightingProps {
  profile: ViewportProfile;
}

export function CoffeeLighting({ profile }: CoffeeLightingProps) {
  const isMobile = profile === 'mobile';

  return (
    <>
      {/* Controlled warm espresso ambient floor */}
      <ambientLight color="#2b1b13" intensity={0.55} />

      <hemisphereLight
        args={['#f3e9d8', '#17100d', isMobile ? 0.55 : 0.48]}
      />

      {/* Warm Studio Key Light — sculpts ceramic lip and espresso crema */}
      <directionalLight
        position={[3.4, 4.4, 3.8]}
        color="#f6dfc2"
        intensity={isMobile ? 2.15 : 2.35}
      />

      {/* Caramel Rim Light — traces right & back ceramic silhouette against #17100D */}
      <spotLight
        position={[-3.2, 2.8, -3.5]}
        color="#cf8b52"
        intensity={isMobile ? 24 : 32}
        distance={14}
        angle={0.62}
        penumbra={0.85}
        decay={2}
      />

      {/* Soft Gold Side Fill — lifts dark stoneware contours without blowing highlights */}
      {!isMobile && (
        <pointLight
          position={[-3.6, -0.3, 2.9]}
          color="#c9a477"
          intensity={3.6}
          distance={12}
          decay={2}
        />
      )}

      {/* Focused Overhead Accent — reveals tiger-striped espresso crema shimmer */}
      <pointLight
        position={[0.8, 3.1, 1.4]}
        color="#f3e9d8"
        intensity={isMobile ? 4.2 : 5.0}
        distance={9}
        decay={2}
      />
    </>
  );
}
