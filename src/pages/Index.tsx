import React, { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection"; // ← use ServicesSection instead of ShipSection

// keep your other sections if you use them:
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { CurriculumSection } from "@/components/sections/CurriculumSection";
import { MontessoriSection } from "@/components/sections/MontessoriSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { SafetySection } from "@/components/sections/SafetySection";
import { ClosingSection } from "@/components/sections/ClosingSection";

const Index = () => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollElement = document.scrollingElement || document.documentElement;
      const { scrollTop, scrollHeight, clientHeight } = scrollElement;
      const maxScroll = scrollHeight - clientHeight;
      const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Dark hero */}
        <HeroSection />
        {/* White rounded services strip just below hero */}
        <ServicesSection />

        {/* keep the rest of your site sections as-is */}
        <PhilosophySection />
        <VisionMissionSection />
        <CurriculumSection />
        <MontessoriSection />
        <ActivitiesSection />
        <ProgramsSection />
        <SafetySection />
        <ClosingSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
