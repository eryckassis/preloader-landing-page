/**
 * Tipos TypeScript para animações GSAP
 */

export interface GSAPTimelineConfig {
  delay?: number;
  paused?: boolean;
  repeat?: number;
  yoyo?: boolean;
}

export interface SplitTextConfig {
  type: "chars" | "words" | "lines";
  className: string;
}

export type EaseType = "hop" | "power3.inOut" | "power3.in" | "power4.out";
