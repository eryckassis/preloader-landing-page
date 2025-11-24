'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/shared/lib/gsap/plugins';

export function useGSAPTimeline(config?: gsap.TimelineVars) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    timelineRef.current = gsap.timeline(config);

    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  return timelineRef;
}
