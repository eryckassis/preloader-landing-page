'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/shared/lib/gsap/plugins';

// Configuração de posições únicas para cada card
const cardPositions = [
  { x: '-35%', y: '-55%', rotation: -8 }, // Card 1: Esquerda superior
  { x: '5%', y: '-55%', rotation: 8 }, // Card 2: Centro
  { x: '45%', y: '-55%', rotation: -8 }, // Card 3: Direita superior
];

export function useHoverImageReveal(activeIndex: number | null) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const images = gsap.utils.toArray<HTMLElement>('.hero-hover-image');

    // Mata todas as animações anteriores
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    images.forEach((img) => gsap.killTweensOf(img));

    if (activeIndex !== null) {
      const activeImage = images[activeIndex];
      const position = cardPositions[activeIndex];

      if (activeImage && position) {
        timelineRef.current = gsap.timeline();

        timelineRef.current.to(
          images.filter((_, i) => i !== activeIndex),
          {
            opacity: 0,
            scale: 0.95,
            duration: 0.2,
            ease: 'power2.out',
          },
          0
        );

        timelineRef.current.fromTo(
          activeImage,
          {
            opacity: 0,
            scale: 1.1,
            rotation: position.rotation,
            x: position.x,
            y: position.y,
            clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
          },
          {
            opacity: 1,
            scale: 1,
            rotation: position.rotation,
            x: position.x,
            y: position.y,
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 0.6,
            ease: 'power3.out',
          },
          0.1
        );
      }
    } else {
      timelineRef.current = gsap.timeline();

      timelineRef.current.to(images, {
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        ease: 'power2.in',
        clearProps: 'all',
      });
    }

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [activeIndex]);
}
