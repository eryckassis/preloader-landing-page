'use client';

import { useEffect } from 'react';
import { gsap } from '@/shared/lib/gsap/plugins';

export function useHeroAnimation() {
  useEffect(() => {
    const tl = gsap.timeline({ delay: 6 });

    tl.to('.hero-image', {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 1.5,
      ease: 'power4.out',
    });

    tl.to(
      '.hero-image-inner',
      {
        scale: 1,
        duration: 1.8,
        ease: 'power3.out',
      },
      '<'
    );

    return () => {
      tl.kill();
    };
  }, []);
}
