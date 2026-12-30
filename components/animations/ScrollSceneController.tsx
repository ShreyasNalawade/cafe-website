'use client';

import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ensureGSAPRegistered } from './animationUtils';
import { CoffeeCanvas } from '@/components/3d/CoffeeCanvas';
import {
  globalWorldProgress,
  resetWorldProgress,
} from '@/components/3d/ScrollProgressManager';
import type { WorldUnlockState } from '@/components/3d/types';

/**
 * Mounts once at root home shell to orchestrate GSAP ScrollTrigger milestones across
 * all sections into `globalWorldProgress`, dynamically unlocking secondary 3D chunks
 * only when needed and pausing the shared WebGL render loop past Reservations.
 */
export function ScrollSceneController() {
  const [unlockedStages, setUnlockedStages] = useState<WorldUnlockState>({
    origin: false,
    craft: false,
  });
  const [sceneActive, setSceneActive] = useState(true);

  useEffect(() => {
    ensureGSAPRegistered();
    resetWorldProgress();

    const triggerConfigs: Array<{
      id: string;
      start: string;
      end: string;
      onUpdate: (progress: number) => void;
    }> = [
      {
        id: 'home',
        start: 'top top',
        end: 'bottom top',
        onUpdate: (p) => {
          globalWorldProgress.hero = p;
        },
      },
      {
        id: 'the-ritual',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (p) => {
          globalWorldProgress.ritual = p;
          if (p > 0.1) {
            setUnlockedStages((prev) =>
              prev.origin ? prev : { ...prev, origin: true }
            );
          }
        },
      },
      {
        id: 'our-story',
        start: 'top 80%',
        end: 'bottom 20%',
        onUpdate: (p) => {
          globalWorldProgress.story = p;
          if (p > 0.05) {
            setUnlockedStages((prev) =>
              prev.origin ? prev : { ...prev, origin: true }
            );
          }
          if (p > 0.4) {
            setUnlockedStages((prev) =>
              prev.craft ? prev : { ...prev, craft: true }
            );
          }
        },
      },
      {
        id: 'craftsmanship',
        start: 'top 85%',
        end: 'bottom 15%',
        onUpdate: (p) => {
          globalWorldProgress.craft = p;
          if (p > 0.01) {
            setUnlockedStages({ origin: true, craft: true });
          }
        },
      },
      {
        id: 'experience',
        start: 'top 65%',
        end: 'bottom top',
        onUpdate: (p) => {
          globalWorldProgress.brew = p;
          if (p > 0.01) {
            setUnlockedStages({ origin: true, craft: true });
          }
        },
      },
      {
        id: 'coffee',
        start: 'top 85%',
        end: 'bottom top',
        onUpdate: (p) => {
          globalWorldProgress.menu = p;
        },
      },
      {
        id: 'gallery',
        start: 'top 85%',
        end: 'bottom top',
        onUpdate: (p) => {
          globalWorldProgress.gallery = p;
        },
      },
      {
        id: 'reserve',
        start: 'top 85%',
        end: 'bottom 20%',
        onUpdate: (p) => {
          globalWorldProgress.reserve = p;
        },
      },
      {
        id: 'contact',
        start: 'top 90%',
        end: 'top 35%',
        onUpdate: (p) => {
          globalWorldProgress.footerFade = p;
          setSceneActive(p < 0.98);
        },
      },
    ];

    const created: ScrollTrigger[] = [];

    for (const cfg of triggerConfigs) {
      const el = document.getElementById(cfg.id);
      if (!el) continue;

      created.push(
        ScrollTrigger.create({
          trigger: el,
          start: cfg.start,
          end: cfg.end,
          onUpdate: (self) => cfg.onUpdate(self.progress),
        })
      );
    }

    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      created.forEach((st) => st.kill());
      resetWorldProgress();
    };
  }, []);

  return <CoffeeCanvas unlockedStages={unlockedStages} active={sceneActive} />;
}
