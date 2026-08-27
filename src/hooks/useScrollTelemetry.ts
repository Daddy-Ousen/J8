'use client';

import { useEffect, useState } from 'react';
import { TelemetryState, DeviceTier } from '@/types';

export function useScrollTelemetry(): TelemetryState {
  const [telemetry, setTelemetry] = useState<TelemetryState>({
    deviceTier: 'high',
    hasScrollTimeline: false,
    isDataSaver: false,
    isReducedMotion: false,
    effectiveType: '4g',
  });

  useEffect(() => {
    // 1. Check prefers-reduced-motion
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isReducedMotion = reducedMotionQuery.matches;

    // 2. Check connection & hardware constraints
    const nav = navigator as unknown as {
      connection?: {
        saveData?: boolean;
        effectiveType?: string;
      };
      deviceMemory?: number;
      hardwareConcurrency?: number;
    };

    const isDataSaver = Boolean(nav.connection?.saveData);
    const effectiveType = nav.connection?.effectiveType || '4g';
    const isSlowConnection = ['slow-2g', '2g', '3g'].includes(effectiveType);
    const isLowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4;
    const isLowCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency < 4;

    const isConstrained = isDataSaver || isSlowConnection || isLowMemory || isLowCpu;

    // 3. Check CSS scroll-timeline support
    let hasScrollTimeline = false;
    try {
      hasScrollTimeline =
        typeof CSS !== 'undefined' &&
        (CSS.supports('animation-timeline: scroll()') ||
          CSS.supports('animation-timeline', 'scroll()'));
    } catch {
      hasScrollTimeline = false;
    }

    let deviceTier: DeviceTier = 'high';
    if (isReducedMotion) {
      deviceTier = 'reduced-motion';
    } else if (isConstrained) {
      deviceTier = 'constrained';
    }

    setTelemetry({
      deviceTier,
      hasScrollTimeline,
      isDataSaver,
      isReducedMotion,
      effectiveType,
    });

    // Mark root dataset for CSS hooks
    const root = document.documentElement;
    root.dataset.deviceTier = deviceTier;
    root.dataset.scrollTimeline = hasScrollTimeline ? 'supported' : 'unsupported';

    // 4. If in full-fidelity or constrained mode, establish the rAF scroll listener fallback
    // We update --scroll-progress on documentElement without triggering React re-renders!
    if (!isReducedMotion) {
      let isTicking = false;

      const updateScrollProgress = () => {
        const scrollY = window.scrollY || window.pageYOffset;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
        
        // Write directly to CSS custom property
        root.style.setProperty('--scroll-progress', progress.toFixed(4));
        root.style.setProperty('--scroll-y-px', `${Math.round(scrollY)}px`);
        isTicking = false;
      };

      const onScroll = () => {
        if (!isTicking) {
          window.requestAnimationFrame(updateScrollProgress);
          isTicking = true;
        }
      };

      // Initial progress calculation
      updateScrollProgress();

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });

      const handleMotionChange = (e: MediaQueryListEvent) => {
        if (e.matches) {
          root.dataset.deviceTier = 'reduced-motion';
          setTelemetry((prev) => ({ ...prev, deviceTier: 'reduced-motion', isReducedMotion: true }));
        } else {
          const newTier = isConstrained ? 'constrained' : 'high';
          root.dataset.deviceTier = newTier;
          setTelemetry((prev) => ({ ...prev, deviceTier: newTier, isReducedMotion: false }));
        }
      };

      reducedMotionQuery.addEventListener('change', handleMotionChange);

      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        reducedMotionQuery.removeEventListener('change', handleMotionChange);
      };
    }
  }, []);

  return telemetry;
}
