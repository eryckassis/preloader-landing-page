'use client';

import { useState } from 'react';
import Image from 'next/image';
import { HERO_CONTENT } from '../config/hero-config';
import { useHoverImageReveal } from '../hooks/useHoverImageReveal';

interface HeaderRowProps {
  text: string;
  index: number;
  onHover: (index: number | null) => void;
}

function HeaderRow({ text, index, onHover }: HeaderRowProps) {
  return (
    <div
      className="header-row relative"
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      <div
        className="divider absolute left-1/2 h-[1.5px] w-screen origin-center -translate-x-1/2 scale-x-0 bg-black/20"
        style={{ willChange: 'transform' }}
      />
      <h1
        className="cursor-pointer text-center text-[8rem] leading-none font-normal uppercase transition-opacity duration-300 hover:opacity-10"
        style={{
          letterSpacing: '0.3rem',
          willChange: 'transform',
        }}
      >
        {text}
      </h1>
    </div>
  );
}

export function AnimatedHeader() {
  const [activeImage, setActiveImage] = useState<number | null>(null);

  // Hook de animação GSAP
  useHoverImageReveal(activeImage);

  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute top-1/2 left-1/2 z-50 h-[550px] w-[400px] -translate-x-1/2 -translate-y-1/2">
        {HERO_CONTENT.map((item, index) => (
          <div
            key={index}
            className="hero-hover-image absolute inset-0 overflow-hidden rounded-2xl opacity-0"
            style={{
              clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
            }}
          >
            <Image
              src={item.image}
              alt={item.text}
              fill
              className="object-cover"
              quality={90}
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      <div className="relative z-10">
        {HERO_CONTENT.map((item, index) => (
          <HeaderRow
            key={index}
            text={item.text}
            index={index}
            onHover={setActiveImage}
          />
        ))}
      </div>
    </div>
  );
}
