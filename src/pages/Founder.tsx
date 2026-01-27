import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { FoundersSection } from "@/components/sections/FoundersSection";
import { ClosingSection } from "@/components/sections/ClosingSection";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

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
      <Header scrollProgress={scrollProgress} />

      <main className="pt-16 lg:pt-20 space-y-0">
        <FoundersSection />
        <ClosingSection />
      </main>

      <ScrollToTopButton scrollProgress={scrollProgress} />
    </>
  );
};

export default Index;
