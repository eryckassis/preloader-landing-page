"use client";

import { useEffect } from "react";
import { useGSAPTimeline } from "./useGSAPTimeline";
import { gsap, createSplitText } from "@/shared/lib/gsap/plugins";
import {
  ANIMATION_CONFIG,
  INITIAL_TRANSFORMS,
} from "../config/animation-config";
import {
  calculateCenterPosition,
  setMaskOverflow,
} from "@/shared/lib/gsap/utils";

export function usePreloaderAnimation() {
  const timelineRef = useGSAPTimeline({
    delay: ANIMATION_CONFIG.timing.initialDelay,
  });

  useEffect(() => {
    if (!timelineRef.current) return;

    const tl = timelineRef.current;

    // === SPLIT TEXT ===
    const splitPreloaderHeader = createSplitText(
      ".preloader-header a",
      "chars",
      "char"
    );
    const splitPreloaderCopy = createSplitText(
      ".preloader-copy p",
      "lines",
      "line"
    );
    const splitHeader = createSplitText(".header-row h1", "lines", "line");

    const chars = splitPreloaderHeader.chars;
    const lines = splitPreloaderCopy.lines;
    const headerLines = splitHeader.lines;
    const initialChar = chars[0];
    const lastChar = chars[chars.length - 1];

    // === SETUP INICIAL ===
    chars.forEach((char, index) => {
      gsap.set(char, {
        yPercent:
          index % 2 === 0
            ? INITIAL_TRANSFORMS.charAlternate.even
            : INITIAL_TRANSFORMS.charAlternate.odd,
      });
    });

    gsap.set(lines, { yPercent: INITIAL_TRANSFORMS.lineHidden.yPercent });
    gsap.set(headerLines, { yPercent: INITIAL_TRANSFORMS.lineHidden.yPercent });

    const preloaderImages = gsap.utils.toArray<HTMLElement>(
      ".preloader-images .img"
    );
    const preloaderImagesInner = gsap.utils.toArray<HTMLElement>(
      ".preloader-images .img img"
    );

    // === TIMELINE DE ANIMAÇÃO ===

    // 1. Barra de Progresso
    tl.to(".progress-bar", {
      scaleX: 1,
      duration: ANIMATION_CONFIG.durations.progressBar,
      ease: ANIMATION_CONFIG.ease.powerInOut,
    })
      .set(".progress-bar", { transformOrigin: "right" })
      .to(".progress-bar", {
        scaleX: 0,
        duration: ANIMATION_CONFIG.durations.progressBarFade,
        ease: ANIMATION_CONFIG.ease.powerIn,
      });

    // 2. Imagens Reveal
    preloaderImages.forEach((img, index) => {
      tl.to(
        img,
        {
          clipPath: INITIAL_TRANSFORMS.imageClip.visible,
          duration: ANIMATION_CONFIG.durations.imageReveal,
          ease: ANIMATION_CONFIG.ease.hop,
          delay: index * ANIMATION_CONFIG.timing.imageStagger,
        },
        "-=5"
      );
    });

    preloaderImagesInner.forEach((imgInner, index) => {
      tl.to(
        imgInner,
        {
          scale: 1,
          duration: ANIMATION_CONFIG.durations.imageScale,
          ease: ANIMATION_CONFIG.ease.hop,
          delay: index * ANIMATION_CONFIG.timing.imageStagger,
        },
        "-=5.25"
      );
    });

    // 3. Texto Animado (Linhas)
    tl.to(
      lines,
      {
        yPercent: 0,
        duration: ANIMATION_CONFIG.durations.textReveal,
        ease: ANIMATION_CONFIG.ease.hop,
        stagger: ANIMATION_CONFIG.timing.textStagger,
      },
      "-=5.5"
    );

    // 4. Header Caracteres (entrada)
    tl.to(
      chars,
      {
        yPercent: 0,
        duration: ANIMATION_CONFIG.durations.charAnimation,
        ease: ANIMATION_CONFIG.ease.hop,
        stagger: ANIMATION_CONFIG.timing.charStagger,
      },
      "-=5"
    );

    // 5. Esconder Imagens
    tl.to(
      ".preloader-images",
      {
        clipPath: INITIAL_TRANSFORMS.preloaderClip.hidden,
        duration: ANIMATION_CONFIG.durations.imageReveal,
        ease: ANIMATION_CONFIG.ease.hop,
      },
      "-=1.5"
    );

    // 6. Esconder Texto
    tl.to(
      lines,
      {
        y: "-125%",
        duration: ANIMATION_CONFIG.durations.textReveal,
        ease: ANIMATION_CONFIG.ease.hop,
        stagger: ANIMATION_CONFIG.timing.textStagger,
      },
      "-=2"
    );

    // 7. Header Caracteres (saída + centralização)
    tl.to(
      chars,
      {
        yPercent: (index: number) => {
          if (index === 0 || index === chars.length - 1) return 0;
          return index % 2 === 0
            ? INITIAL_TRANSFORMS.charAlternate.odd
            : INITIAL_TRANSFORMS.charAlternate.even;
        },
        duration: ANIMATION_CONFIG.durations.charAnimation,
        ease: ANIMATION_CONFIG.ease.hop,
        stagger: ANIMATION_CONFIG.timing.charStagger,
        delay: 0.5,
        onStart: () => {
          // Permitir overflow nos caracteres inicial/final
          setMaskOverflow(initialChar as HTMLElement, "visible");
          setMaskOverflow(lastChar as HTMLElement, "visible");

          // Centralizar caracteres
          gsap.to([initialChar, lastChar], {
            duration: ANIMATION_CONFIG.durations.charAnimation,
            ease: ANIMATION_CONFIG.ease.hop,
            delay: 0.5,
            x: (i: number) => {
              const element = i === 0 ? initialChar : lastChar;
              return calculateCenterPosition(element as HTMLElement);
            },
            onComplete: () => {
              gsap.set(".preloader-header", { mixBlendMode: "difference" });
              gsap.to(".preloader-header", {
                y: "2rem",
                scale: 0.35,
                duration: ANIMATION_CONFIG.durations.preloaderExit,
                ease: ANIMATION_CONFIG.ease.hop,
              });
            },
          });
        },
      },
      "-=2.5"
    );

    // 8. Preloader Exit
    tl.to(
      ".preloader",
      {
        clipPath: INITIAL_TRANSFORMS.preloaderClip.hidden,
        duration: ANIMATION_CONFIG.durations.preloaderExit,
        ease: ANIMATION_CONFIG.ease.hop,
      },
      "-=0.5"
    );

    // 9. Hero Reveal
    tl.to(
      ".header-row .line",
      {
        yPercent: 0,
        duration: ANIMATION_CONFIG.durations.heroReveal,
        ease: ANIMATION_CONFIG.ease.powerOut,
        stagger: ANIMATION_CONFIG.timing.textStagger,
      },
      "-=0.75"
    ).to(
      ".divider",
      {
        scaleX: 1,
        duration: ANIMATION_CONFIG.durations.heroReveal,
        ease: ANIMATION_CONFIG.ease.powerOut,
        stagger: ANIMATION_CONFIG.timing.textStagger,
      },
      "<"
    );

    // Cleanup
    return () => {
      splitPreloaderHeader.revert();
      splitPreloaderCopy.revert();
      splitHeader.revert();
    };
  }, [timelineRef]);
}
