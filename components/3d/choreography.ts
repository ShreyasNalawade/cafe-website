import {
  bandWeight,
  lerpNum,
  smoothstep01,
} from './ScrollProgressManager';
import type { CoffeeWorldProgress, ViewportProfile } from './types';

export interface CupChoreographyState {
  visible: boolean;
  x: number;
  y: number;
  z: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  fillLevel: number;     // 0.05 (nearly empty for pour) .. 1.0 (full crema)
  saucerMix: number;     // 0 .. 1 table saucer disc reveal in Reservation
  steamIntensity: number;// 0 .. 1
}

export interface OriginChoreographyState {
  visible: boolean;
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
  rotZ: number;
}

export interface CraftChoreographyState {
  grinderVisible: boolean;
  grinderX: number;
  grinderY: number;
  grinderZ: number;
  grinderScale: number;
  grinderRotY: number;
  machineVisible: boolean;
  machineX: number;
  machineY: number;
  machineZ: number;
  machineScale: number;
  portafilterLock: number; // 0 (open angle) -> 1 (locked into grouphead)
}

export interface PourChoreographyState {
  visible: boolean;
  targetX: number;
  targetY: number;
  targetZ: number;
  cupScale: number;
  streamProgress: number; // 0 -> 1 pouring pulse
  fillLevel: number;
}

export interface CameraChoreographyState {
  posX: number;
  posY: number;
  posZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  fov: number;
}

export function computeCupChoreography(
  p: CoffeeWorldProgress,
  profile: ViewportProfile,
  reducedMotion: boolean
): CupChoreographyState {
  const isDesktop = profile === 'desktop';
  const isTablet = profile === 'tablet';

  // Visibility windows across journey:
  // 1) Hero -> Ritual diagonal exit (present while hero < 0.98 or ritual < 0.45)
  const heroPresence = 1 - smoothstep01((p.ritual - 0.08) / 0.42);
  // 2) Brewing pour showcase (#experience)
  const brewPresence = bandWeight(p.brew, 0.02, 0.16, 0.86, 0.99);
  // 3) Restraint silhouette accent in Gallery (#gallery)
  const galleryAccent = bandWeight(p.gallery, 0.12, 0.35, 0.7, 0.92);
  // 4) Hospitality resting cup in Reservation (#reserve)
  const reservePresence =
    bandWeight(p.reserve, 0.05, 0.28, 0.88, 1.02) * (1 - smoothstep01(p.footerFade));

  const heroBaseX = isDesktop ? 1.02 : isTablet ? 0.58 : 0.0;
  const heroBaseY = isDesktop ? -0.1 : isTablet ? -0.12 : 0.68;
  const heroBaseScale = isDesktop ? 1.06 : isTablet ? 0.9 : 0.66;

  // Hero -> Brand Story diagonal glide & scale sweep
  const diagT = reducedMotion ? p.hero * 0.25 : smoothstep01(p.hero * 0.65 + p.ritual * 0.55);
  const heroX = lerpNum(heroBaseX, isDesktop ? -1.42 : -0.68, diagT);
  const heroY = lerpNum(heroBaseY, isDesktop ? -0.62 : -0.25, diagT);
  const heroZ = lerpNum(0, -0.85, diagT);
  const heroScale = lerpNum(heroBaseScale, heroBaseScale * 0.32, diagT);
  const heroRotY = -0.46 + diagT * (reducedMotion ? 0.3 : 1.55);
  const heroRotX = 0.24 + diagT * 0.22;

  // Brewing stage placement (syncs directly inside right-hand #experience stage)
  const brewFill = smoothstep01((p.brew - 0.14) / 0.62);
  const brewX = isDesktop ? 0.62 : 0.0;
  const brewY = isDesktop ? -0.22 : 0.42;
  const brewZ = 0.15;
  const brewScale = isDesktop ? 0.92 : isTablet ? 0.78 : 0.56;
  const brewFinishSpin = smoothstep01((p.brew - 0.72) / 0.28);
  const brewRotY = -0.35 + brewFinishSpin * (reducedMotion ? 0.2 : 1.15);
  const brewRotX = 0.34; // Tilted enough to look clearly inside cup cavity as it fills

  // Gallery subtle background silhouette
  const galX = isDesktop ? -1.78 : -0.95;
  const galY = -0.42;
  const galZ = -2.25;
  const galScale = isDesktop ? 0.42 : 0.28;

  // Reservation table resting composition (nestled cleanly in lower-left open niche on desktop)
  const resX = isDesktop ? -1.22 : 0.0;
  const resY = isDesktop ? -0.58 : 0.58;
  const resZ = -0.08;
  const resScale = isDesktop ? 0.72 : isTablet ? 0.62 : 0.48;

  // Priority blend by active dominant chapter
  const totalWeight =
    heroPresence + brewPresence + galleryAccent + reservePresence;

  if (totalWeight < 0.005) {
    return {
      visible: false,
      x: 0,
      y: -3,
      z: -2,
      scale: 0.001,
      rotX: 0.24,
      rotY: -0.46,
      rotZ: 0,
      fillLevel: 1,
      saucerMix: 0,
      steamIntensity: 0,
    };
  }

  let x = heroX;
  let y = heroY;
  let z = heroZ;
  let scale = heroScale * heroPresence;
  let rotX = heroRotX;
  let rotY = heroRotY;
  let rotZ = -0.05;
  let fillLevel = 1;
  let saucerMix = 0;
  let steamIntensity = heroPresence * (1 - diagT * 0.85);

  if (brewPresence >= heroPresence && brewPresence >= reservePresence) {
    const exitSweep = smoothstep01((p.menu - 0.05) / 0.35);
    x = lerpNum(brewX, isDesktop ? 1.85 : 0.9, exitSweep * 0.65);
    y = lerpNum(brewY, -0.55, exitSweep * 0.45);
    z = brewZ;
    scale = brewScale * brewPresence * (1 - exitSweep * 0.45);
    rotX = brewRotX;
    rotY = brewRotY;
    rotZ = 0;
    fillLevel = lerpNum(0.06, 1.0, brewFill);
    steamIntensity =
      brewPresence * smoothstep01((p.brew - 0.45) / 0.3) * 0.85;
  } else if (galleryAccent > reservePresence && galleryAccent > 0.15) {
    x = galX;
    y = galY;
    z = galZ;
    scale = galScale * galleryAccent;
    rotX = 0.18;
    rotY = -0.2 + p.gallery * 0.55;
    rotZ = 0;
    fillLevel = 1;
    steamIntensity = 0;
  } else if (reservePresence > 0.05) {
    x = resX;
    y = resY;
    z = resZ;
    scale = resScale * reservePresence;
    rotX = 0.28;
    rotY = -0.35 + (reducedMotion ? 0 : p.reserve * 0.45);
    rotZ = 0;
    fillLevel = 1;
    saucerMix = reservePresence;
    steamIntensity = reservePresence * 0.62;
  }

  return {
    visible: scale > 0.02,
    x,
    y,
    z,
    scale,
    rotX,
    rotY,
    rotZ,
    fillLevel,
    saucerMix,
    steamIntensity,
  };
}

export function computeOriginChoreography(
  p: CoffeeWorldProgress,
  profile: ViewportProfile,
  reducedMotion: boolean
): OriginChoreographyState {
  const isDesktop = profile === 'desktop';
  const weight = bandWeight(p.story, 0.02, 0.22, 0.62, 0.92);

  if (weight < 0.01) {
    return {
      visible: false,
      x: -1.2,
      y: 0,
      z: -0.5,
      scale: 0.001,
      rotY: 0,
      rotZ: 0,
    };
  }

  const baseX = isDesktop ? -1.18 : 0.0;
  const baseY = isDesktop ? 0.08 : 0.56;
  const travel = smoothstep01(p.story);

  return {
    visible: true,
    x: lerpNum(baseX - 0.35, baseX + 0.18, travel),
    y: lerpNum(baseY - 0.18, baseY + 0.12, travel),
    z: lerpNum(-0.6, 0.25, bandWeight(p.story, 0.1, 0.38, 0.65, 0.9)),
    scale: (isDesktop ? 0.95 : 0.62) * weight,
    rotY: reducedMotion ? 0.2 : -0.45 + travel * 1.4,
    rotZ: Math.sin(travel * Math.PI) * 0.08,
  };
}

export function computeCraftChoreography(
  p: CoffeeWorldProgress,
  profile: ViewportProfile,
  reducedMotion: boolean
): CraftChoreographyState {
  const isDesktop = profile === 'desktop';
  const grinderWeight = bandWeight(p.craft, 0.02, 0.2, 0.58, 0.85);
  const machineWeight = bandWeight(p.craft, 0.38, 0.56, 0.86, 1.0);

  const gMove = smoothstep01(p.craft / 0.78);
  const mMove = smoothstep01((p.craft - 0.38) / 0.6);

  return {
    grinderVisible: grinderWeight > 0.01,
    grinderX: lerpNum(
      isDesktop ? -1.45 : -0.35,
      isDesktop ? -0.96 : 0.0,
      gMove
    ),
    grinderY: lerpNum(-0.32, -0.08, gMove),
    grinderZ: lerpNum(-0.5, 0.1, grinderWeight),
    grinderScale: (isDesktop ? 0.86 : 0.56) * grinderWeight,
    grinderRotY: reducedMotion ? -0.3 : -0.65 + gMove * 0.85,
    machineVisible: machineWeight > 0.01,
    machineX: lerpNum(
      isDesktop ? 1.42 : 0.35,
      isDesktop ? 0.92 : 0.0,
      mMove
    ),
    machineY: isDesktop ? 0.06 : 0.42,
    machineZ: lerpNum(-0.5, 0.12, machineWeight),
    machineScale: (isDesktop ? 0.88 : 0.58) * machineWeight,
    portafilterLock: smoothstep01((p.craft - 0.48) / 0.36),
  };
}

export function computePourChoreography(
  p: CoffeeWorldProgress,
  profile: ViewportProfile,
  reducedMotion: boolean
): PourChoreographyState {
  const cup = computeCupChoreography(p, profile, reducedMotion);
  const active = bandWeight(p.brew, 0.1, 0.18, 0.76, 0.86);

  return {
    visible: active > 0.01 && p.brew > 0.08 && p.brew < 0.92,
    targetX: cup.x,
    targetY: cup.y,
    targetZ: cup.z,
    cupScale: cup.scale,
    streamProgress: active,
    fillLevel: cup.fillLevel,
  };
}

export function computeCameraChoreography(
  p: CoffeeWorldProgress,
  profile: ViewportProfile,
  reducedMotion: boolean
): CameraChoreographyState {
  const isDesktop = profile === 'desktop';
  const isTablet = profile === 'tablet';

  const basePosX = isDesktop ? 0.05 : 0.0;
  const basePosY = isDesktop ? 0.56 : isTablet ? 0.52 : 0.45;
  const basePosZ = isDesktop ? 4.35 : isTablet ? 4.95 : 5.65;
  const baseFov = isDesktop ? 35 : isTablet ? 38 : 42;

  if (reducedMotion) {
    return {
      posX: basePosX,
      posY: basePosY,
      posZ: basePosZ,
      lookX: isDesktop ? 0.16 : 0.0,
      lookY: 0.04,
      lookZ: 0,
      fov: baseFov,
    };
  }

  // Smooth coordinated dolly & tracking cues keyed by dominant chapter
  const storyDolly = bandWeight(p.story, 0.0, 0.35, 0.75, 1.0);
  const craftTrack = bandWeight(p.craft, 0.0, 0.35, 0.75, 1.0);
  const brewDollyIn = bandWeight(p.brew, 0.05, 0.3, 0.8, 0.98);
  const menuPullBack = bandWeight(p.menu, 0.0, 0.35, 0.75, 1.0);
  const reserveSettle = bandWeight(p.reserve, 0.05, 0.35, 0.9, 1.05);

  const posX =
    basePosX +
    p.hero * 0.18 -
    storyDolly * (isDesktop ? 0.28 : 0.0) +
    craftTrack * (isDesktop ? 0.15 : 0.0) +
    brewDollyIn * (isDesktop ? 0.22 : 0.0) -
    reserveSettle * (isDesktop ? 0.24 : 0.0);

  const posY =
    basePosY +
    p.hero * 0.22 +
    storyDolly * 0.08 -
    brewDollyIn * 0.1 +
    menuPullBack * 0.18 +
    reserveSettle * 0.06;

  const posZ =
    basePosZ -
    p.hero * 0.24 +
    storyDolly * 0.22 -
    brewDollyIn * (isDesktop ? 0.52 : 0.22) +
    menuPullBack * 0.78 -
    reserveSettle * 0.08;

  const lookX =
    (isDesktop ? 0.16 : isTablet ? 0.08 : 0.0) -
    storyDolly * (isDesktop ? 0.36 : 0.0) +
    brewDollyIn * (isDesktop ? 0.28 : 0.0) -
    reserveSettle * (isDesktop ? 0.42 : 0.0);

  const lookY =
    (isDesktop ? 0.04 : 0.06) + brewDollyIn * 0.02 - reserveSettle * 0.14;

  const fov = baseFov - brewDollyIn * 2.2 + menuPullBack * 2.0;

  return { posX, posY, posZ, lookX, lookY, lookZ: 0, fov };
}
