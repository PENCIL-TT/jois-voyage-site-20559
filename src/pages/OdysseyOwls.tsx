import { Header } from "@/components/layout/Header";
import { FloatingObjects } from "@/components/sections/FloatingObjects";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

const OdysseyOwls = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollElement =
        document.scrollingElement || document.documentElement;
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

  // ✅ SAME BACK LOGIC (Programs-aware)
  const handleBack = () => {
    if (location.state?.fromPrograms) {
      navigate("/", { state: { scrollTo: "programs" } });
    } else {
      navigate(-1);
    }
  };

  return (
    <>
      <Header scrollProgress={scrollProgress} />

      <main className="pt-16 lg:pt-20">
        <section
          className="relative w-full min-h-screen flex items-center justify-center p-6 lg:p-16 overflow-hidden"
          style={{
            backgroundImage: `url('/hero-odyssey-owls.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 via-green-500/20 to-transparent" />

          <FloatingObjects />

          <div className="relative z-10 max-w-5xl w-full">
            {/* ✅ UPDATED BACK BUTTON */}
            <Button
              onClick={handleBack}
              variant="outline"
              className="mb-8 bg-white/80 backdrop-blur-sm hover:bg-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Programs
            </Button>

            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 lg:p-12">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="text-8xl mb-4 animate-float">🦉</div>

                <div className="inline-block bg-gradient-to-r from-green-400 to-green-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
                  KG 1
                </div>

                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-3 bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent">
                  Odyssey Owls
                </h1>

                <p className="font-body text-xl lg:text-2xl text-foreground/70 font-semibold">
                 (4–5 years | Kindergarten 1)
                </p>
              </div>

              {/* Content */}
              <div className="space-y-6 text-foreground/80">
                <p className="font-body text-lg lg:text-xl leading-relaxed">
                  In KG 1, curiosity blossoms into deeper exploration. Children
                  are introduced to early literacy and numeracy in playful,
                  engaging ways, making learning both joyful and meaningful.
                </p>

                <p className="font-body text-lg lg:text-xl leading-relaxed">
                  Collaborative activities, inquiry-based projects, and outdoor
                  play encourage teamwork, resilience, and critical thinking.
                </p>

                {/* Key Focus Areas */}
                <div className="grid md:grid-cols-2 gap-4 mt-8">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
                    <div className="text-4xl mb-3">🎯</div>
                    <h3 className="font-heading text-xl font-bold mb-2 text-green-600">
                      Key Focus
                    </h3>
                    <ul className="space-y-2 font-body text-foreground/70">
                      <li>✓ Early academics</li>
                      <li>✓ Inquiry skills</li>
                      <li>✓ Collaboration</li>
                      <li>✓ Resilience</li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
                    <div className="text-4xl mb-3">🌟</div>
                    <h3 className="font-heading text-xl font-bold mb-2 text-green-600">
                      Learning Methods
                    </h3>
                    <ul className="space-y-2 font-body text-foreground/70">
                      <li>✓ Early literacy</li>
                      <li>✓ Problem solving</li>
                      <li>✓ Teamwork</li>
                      <li>✓ Inquiry-based projects</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-400/20 to-green-500/20 rounded-2xl p-6 mt-8">
                  <p className="font-body text-lg lg:text-xl text-center font-semibold text-foreground">
                    This stage builds a strong bridge between playful exploration
                    and academic readiness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ScrollToTopButton scrollProgress={scrollProgress} />
    </>
  );
};

export default OdysseyOwls;
