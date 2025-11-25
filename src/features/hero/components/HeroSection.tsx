'use client';

import { AnimatedHeader } from './AnimatedHeader';
import Image from 'next/image';
import { useHeroAnimation } from '../hooks/useHeroAnimation';

export function HeroSection() {
  useHeroAnimation(); // ✅ Ativar animação

  return (
    <section className="hero relative flex h-svh w-full flex-col items-center justify-end overflow-hidden p-8 text-center">
      <div
        className="hero-image absolute top-80 left-1/2 h-[374px] w-[850px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg"
        style={{
          clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
        }}
      >
        <Image
          src="/YEASS.png"
          alt="Background"
          fill
          className="hero-image-inner object-cover"
          style={{
            scale: 1,
          }}
          priority
          quality={90}
        />
      </div>

      <AnimatedHeader />
    </section>
  );
}
