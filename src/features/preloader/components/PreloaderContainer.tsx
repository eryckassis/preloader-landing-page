"use client";

import { useEffect } from "react";
import { registerGSAPPlugins } from "@/shared/lib/gsap/plugins";
import { usePreloaderAnimation } from "../hooks/usePreloaderAnimation";
import { ProgressBar } from "./ProgressBar";
import { ImageCarousel } from "./ImageCarousel";
import { PreloaderCopy } from "./AnimatedText";

export function PreloaderContainer() {
  useEffect(() => {
    registerGSAPPlugins();
  }, []);

  usePreloaderAnimation();

  return (
    <div
      className="preloader fixed left-0 top-0 h-svh w-full overflow-hidden bg-black"
      style={{
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        willChange: "clip-path",
        zIndex: 2,
      }}
    >
      <ProgressBar />
      <ImageCarousel />
      <PreloaderCopy />
    </div>
  );
}
