export type ViewportProfile = 'desktop' | 'tablet' | 'mobile';

export interface HeroScrollState {
  progress: number;
}

export interface PointerTargetState {
  x: number;
  y: number;
}

export interface CupTransformTarget {
  x: number;
  y: number;
  scale: number;
}

export function resolveViewportProfile(width: number): ViewportProfile {
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

/**
 * Shared target placement for the ceramic cup, rising steam, and floating bean orbit
 * so all 3D layers stay synchronized across desktop, tablet, and mobile viewports.
 */
export function getHeroCupTransform(
  profile: ViewportProfile,
  scrollProgress: number,
  reducedMotion: boolean
): CupTransformTarget {
  const isDesktop = profile === 'desktop';
  const isTablet = profile === 'tablet';

  const baseX = isDesktop ? 1.02 : isTablet ? 0.6 : 0.0;
  const baseY = isDesktop ? -0.1 : isTablet ? -0.12 : 0.68;
  const baseScale = isDesktop ? 1.06 : isTablet ? 0.92 : 0.68;

  const targetX =
    isDesktop
      ? baseX + (0.22 - baseX) * scrollProgress
      : isTablet
        ? baseX + (0.15 - baseX) * scrollProgress
        : 0.0;

  const targetY =
    baseY + (reducedMotion ? 0 : scrollProgress * (isDesktop ? 0.42 : 0.28));

  const targetScale =
    baseScale * (1 - scrollProgress * (reducedMotion ? 0.08 : 0.18));

  return { x: targetX, y: targetY, scale: targetScale };
}
