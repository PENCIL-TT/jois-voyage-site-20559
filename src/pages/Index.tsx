import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ShipSection } from "@/components/sections/ShipSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection"; // ✅ NEW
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

  return (
    <>
      <Header />

      <main className="pt-16 lg:pt-20 space-y-0">
        <HeroSection />
        <PhilosophySection />
        <FoundersSection />
         <VisionMissionSection /> {/* ✅ NEW */}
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
    </>
  );
};

export default Index;
