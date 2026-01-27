import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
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
import { HealthSafetySection } from "@/components/sections/HealthSafetySection";
import { ClosingSection } from "@/components/sections/ClosingSection";

const Index = () => {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  /* Scroll progress (Header + Back to Top button) */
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

  /* ✅ HANDLE PROGRAM PAGE REDIRECT */
  useEffect(() => {
    if (location.state?.scrollTo === "programs") {
      setTimeout(() => {
        const el = document.getElementById("programs");
        el?.scrollIntoView({ behavior: "smooth" });

        // ✅ clear state to prevent re-scroll on refresh
        window.history.replaceState({}, document.title);
      }, 150);
    }
  }, [location.state]);

  /* Scroll to top button */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header scrollProgress={scrollProgress} />

      <main className="pt-16 lg:pt-20 space-y-0">
        <HeroSection />
        <PhilosophySection />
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
        <SafetySection />
        <ClosingSection />
      </main>

      {/* Scroll To Top Button */}
      <button
        onClick={scrollToTop}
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
