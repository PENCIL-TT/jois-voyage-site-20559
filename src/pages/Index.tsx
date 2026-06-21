import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { Herofos } from "@/components/sections/Herofos";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import UniqueSection from "@/components/sections/UniqueSection"; // ✅ NEW
import { ShipSection } from "@/components/sections/ShipSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { CurriculumSection } from "@/components/sections/CurriculumSection";
import { MontessoriSection } from "@/components/sections/MontessoriSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { DaycareSection } from "@/components/sections/DaycareSection";
import { SafetySection } from "@/components/sections/SafetySection";
import { HealthSafetySection } from "@/components/sections/HealthSafetySection";
import  ContactSection  from "@/components/ContactSection";


import { ClosingSection } from "@/components/sections/ClosingSection";

const Index = () => {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  /* Scroll progress */
  useEffect(() => {
    const updateProgress = () => {
      const el = document.scrollingElement || document.documentElement;
      const maxScroll = el.scrollHeight - el.clientHeight;
      const progress = maxScroll > 0 ? (el.scrollTop / maxScroll) * 100 : 0;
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

  /* Program redirect */
  useEffect(() => {
    if (location.state?.scrollTo === "programs") {
      setTimeout(() => {
        document.getElementById("programs")?.scrollIntoView({
          behavior: "smooth",
        });
        window.history.replaceState({}, document.title);
      }, 150);
    }
  }, [location.state]);

  return (
    <>
      <Header scrollProgress={scrollProgress} />

      <main className="pt-16 lg:pt-20 space-y-0">
        <HeroSection/>
        <PhilosophySection />

        {/* ✅ WHAT MAKES US UNIQUE */}

        <VisionMissionSection />
        <ShipSection />

        {/* ✅ PROGRAMS ANCHOR */}
        <section id="programs" className="scroll-mt-24 lg:scroll-mt-28">
          <ProgramsSection />
        </section>

        <CurriculumSection />
        <MontessoriSection />
        <ActivitiesSection />
        <ScheduleSection />
        <DaycareSection />
        <HealthSafetySection />
        <UniqueSection />
        <SafetySection />
        <ContactSection />
        <ClosingSection />
      </main>

      <ScrollToTopButton scrollProgress={scrollProgress} />
    </>
  );
};

export default Index;
