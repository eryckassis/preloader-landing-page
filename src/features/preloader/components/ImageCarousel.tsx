"use client";

import Image from "next/image";
import { ANIMATION_CONFIG } from "../config/animation-config";

export function ImageCarousel() {
  return (
    <div
      className="preloader-images absolute left-1/2 top-[45%] h-100 w-100 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
      style={{
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        willChange: "clip-path",
      }}
    >
      {ANIMATION_CONFIG.images.map((src, index) => (
        <div
          key={index}
          className="img absolute h-full w-full overflow-hidden"
          style={{
            clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            willChange: "clip-path",
          }}
        >
          <Image
            src={src}
            alt={`Preloader image ${index + 1}`}
            fill
            className="object-cover"
            style={{
              transform: "scale(2)",
              willChange: "transform",
            }}
            priority
            quality={75} // ✅ Mudado de 90 para 75 (padrão Next.js)
          />
        </div>
      ))}
    </div>
  );
}
