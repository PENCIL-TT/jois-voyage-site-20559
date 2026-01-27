import { Header } from "@/components/layout/Header";
import { FloatingObjects } from "@/components/sections/FloatingObjects";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

const LittleSeeds = () => {
  const navigate = useNavigate();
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

  return (
    <>
      <Header scrollProgress={scrollProgress} />

      <main className="pt-16 lg:pt-20">
        <section
          className="relative w-full min-h-screen flex items-center justify-center p-6 lg:p-16 overflow-hidden"
          style={{
            backgroundImage: `url('/hero-little-seeds.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-pink-900/40 via-pink-500/20 to-transparent" />

          <FloatingObjects />

          <div className="relative z-10 max-w-5xl w-full">
            {/* ✅ FIXED BACK BUTTON */}
            <Button
              onClick={() =>
                navigate("/", { state: { scrollTo: "programs" } })
              }
              variant="outline"
              className="mb-8 bg-white/80 backdrop-blur-sm hover:bg-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Programs
            </Button>

            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 lg:p-12">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="text-8xl mb-4 animate-float">🌱</div>

                <div className="inline-block bg-gradient-to-r from-pink-400 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
                  Play Group
                </div>

                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-3 bg-gradient-to-r from-pink-400 to-pink-500 bg-clip-text text-transparent">
                  Little Seeds
                </h1>

                <p className="font-body text-xl lg:text-2xl text-foreground/70 font-semibold">
                  (1.8 – 3 years | Toddlers)
                </p>
              </div>

              {/* Content */}
              <div className="space-y-6 text-foreground/80">
                <p className="font-body text-lg lg:text-xl leading-relaxed">
                  At this tender stage, children take their very first steps into
                  structured learning, and we ensure the journey begins with
                  warmth, care, and joy. Little Seeds is designed as a gentle,
                  secure environment where toddlers feel safe to explore and
                  connect.
                </p>

                <p className="font-body text-lg lg:text-xl leading-relaxed">
                  Through sensory play, music, movement, and simple hands-on
                  activities, children develop early motor skills, strengthen
                  emotional bonds, and nurture their natural curiosity.
                </p>

                {/* Key Focus Areas */}
                <div className="grid md:grid-cols-2 gap-4 mt-8">
                  <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-6">
                    <div className="text-4xl mb-3">🎯</div>
                    <h3 className="font-heading text-xl font-bold mb-2 text-pink-600">
                      Key Focus
                    </h3>
                    <ul className="space-y-2 font-body text-foreground/70">
                      <li>✓ Emotional security</li>
                      <li>✓ Sensory exploration</li>
                      <li>✓ Attachment building</li>
                      <li>✓ Motor development</li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-6">
                    <div className="text-4xl mb-3">🌟</div>
                    <h3 className="font-heading text-xl font-bold mb-2 text-pink-600">
                      Learning Methods
                    </h3>
                    <ul className="space-y-2 font-body text-foreground/70">
                      <li>✓ Sensory play</li>
                      <li>✓ Music & movement</li>
                      <li>✓ Safe exploration</li>
                      <li>✓ Hands-on activities</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-pink-400/20 to-pink-500/20 rounded-2xl p-6 mt-8">
                  <p className="font-body text-lg lg:text-xl text-center font-semibold text-foreground">
                    We lay the foundation for confident and happy learners who
                    are ready to blossom.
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

export default LittleSeeds;
