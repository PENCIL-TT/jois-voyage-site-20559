import { useEffect, useState } from "react";
// 1. Import Arrow icon (assuming you have lucide-react, standard in shadcn)
import { ArrowUp } from "lucide-react"; 

import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ShipSection } from "@/components/sections/ShipSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection"; 
import { CurriculumSection } from "@/components/sections/CurriculumSection";
import { MontessoriSection } from "@/components/sections/MontessoriSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { DaycareSection } from "@/components/sections/DaycareSection";
import { SafetySection } from "@/components/sections/SafetySection";
import { FoundersSection } from "@/components/sections/FoundersSection";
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

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // 2. Define the Scroll to Top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header />

      <main className="pt-16 lg:pt-20 space-y-0">
        <HeroSection />
        <PhilosophySection />
        <VisionMissionSection />
        <ShipSection />
        <ProgramsSection />
        <CurriculumSection />
        <MontessoriSection />
        <ActivitiesSection />
        <ScheduleSection />
        <DaycareSection />
        <SafetySection />
        <ClosingSection />
      </main>

      {/* 3. The Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        // Only show if scrolled more than 2% (scrollProgress > 2)
        className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 p-3 rounded-full bg-[#0EA5E9] text-white shadow-2xl transition-all duration-500 hover:bg-[#0284c7] hover:scale-110 ${
          scrollProgress > 2 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </>
  );
};

export default Index;
