import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TracksSection } from "@/components/sections/TracksSection";
import { FaqSection } from "@/components/sections/FaqSection";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <TracksSection />
        <FaqSection />
      </main>
    </div>
  );
}
