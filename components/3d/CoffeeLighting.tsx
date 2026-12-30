'use client';

import type { ViewportProfile } from './types';

interface CoffeeLightingProps {
  profile: ViewportProfile;
}

export function CoffeeLighting({ profile }: CoffeeLightingProps) {
  const isMobile = profile === 'mobile';

  return (
    <>
      <ambientLight color="#2b1b13" intensity={0.55} />

      <hemisphereLight
        args={['#f3e9d8', '#17100d', isMobile ? 0.56 : 0.48]}
      />

      {/* Warm Studio Key Light — sculpts ceramic rim, grinder brass, & crema */}
      <directionalLight
        position={[3.4, 4.4, 3.8]}
        color="#f6dfc2"
        intensity={isMobile ? 2.1 : 2.35}
      />

      {/* Caramel Rim Light — traces dark stoneware & steel silhouettes */}
      <spotLight
        position={[-3.2, 2.8, -3.5]}
        color="#cf8b52"
        intensity={isMobile ? 24 : 34}
        distance={15}
        angle={0.62}
        penumbra={0.85}
        decay={2}
      />

      {/* Soft Gold Side Fill */}
      {!isMobile && (
        <pointLight
          position={[-3.6, -0.3, 2.9]}
          color="#c9a477"
          intensity={3.6}
          distance={12}
          decay={2}
        />
      )}

      {/* Overhead Cream Highlight — illuminates espresso meniscus & pouring stream */}
      <pointLight
        position={[0.8, 3.2, 1.4]}
        color="#f3e9d8"
        intensity={isMobile ? 4.2 : 5.2}
        distance={10}
        decay={2}
      />
    </>
  );
}
