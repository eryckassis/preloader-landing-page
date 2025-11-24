// Componente da seção Hero
import { AnimatedHeader } from "./AnimatedHeader";

export function HeroSection() {
  return (
    <section className="hero relative flex h-svh w-full flex-col items-center justify-end overflow-hidden p-8 text-center">
      <AnimatedHeader />
    </section>
  );
}
