import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import CustomEase from "gsap/CustomEase";

export function registerGSAPPlugins() {
  if (typeof window !== "undefined") {
    gsap.registerPlugin(CustomEase, SplitText);
    CustomEase.create("hop", "0.9, 0, 0.1, 1");
  }
}

export function createSplitText(
  selector: string,
  type: "chars" | "words" | "lines",
  className: string
) {
  return SplitText.create(selector, {
    type: type,
    [`${type}Class`]: className,
    mask: type,
  });
}

export { gsap };
export type { Timeline } from "gsap";
