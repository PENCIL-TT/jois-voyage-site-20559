import { Header } from "@/components/layout/Header";
import { FloatingObjects } from "@/components/sections/FloatingObjects";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";

const LittleSeeds = () => {
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setScrollProgress(max > 0 ? (el.scrollTop / max) * 100 : 0);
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

      <main className="pt-16 lg:pt-20">
        <section
          className="relative min-h-screen flex items-center justify-center p-6 lg:p-16"
          style={{
            backgroundImage: `url('/hero-little-seeds.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-pink-900/40 via-pink-500/20 to-transparent" />

          <FloatingObjects />

          <div className="relative z-10 max-w-5xl w-full">
            {/* BACK TO PROGRAMS */}
            <Button
              onClick={() =>
                navigate("/", { state: { fromPrograms: true } })
              }
              variant="outline"
              className="mb-8 bg-white/80 backdrop-blur-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Programs
            </Button>

            {/* CONTENT */}
            <div className="bg-white/90 rounded-3xl p-8 lg:p-12 shadow-2xl">
              <h1 className="text-4xl lg:text-6xl font-bold text-center mb-6">
                Little Seeds
              </h1>
              <p className="text-center text-xl">2 – 3 Years</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default LittleSeeds;
