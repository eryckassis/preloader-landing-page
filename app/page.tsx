import { PreloaderContainer } from "@/features/preloader/components/PreloaderContainer";
import { PreloaderHeader } from "@/features/preloader/components/AnimatedText";
import { HeroSection } from "@/features/hero/components/HeroSection";

export default function Home() {
  return (
    <main>
      <PreloaderContainer />
      <PreloaderHeader />
      <HeroSection />
    </main>
  );
}
