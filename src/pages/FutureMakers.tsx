import { Header } from "@/components/layout/Header";
import { FloatingObjects } from "@/components/sections/FloatingObjects";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";

const FutureMakers = () => {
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

  // ✅ SAME BACK LOGIC AS OTHER PROGRAM PAGES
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
            backgroundImage: `url('/hero-future-makers.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-blue-500/20 to-transparent" />

          <FloatingObjects />

          <div className="relative z-10 max-w-5xl w-full">
            {/* ✅ UPDATED BACK BUTTON */}
            <Button
              onClick={() => navigate("/", { state: { scrollTo: "programs" } })}

              variant="outline"
              className="mb-8 bg-white/80 backdrop-blur-sm hover:bg-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Programs
            </Button>

            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 lg:p-12">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="text-8xl mb-4 animate-float">🚀</div>

                <div className="inline-block bg-gradient-to-r from-blue-400 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
                  KG 2
                </div>

                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                  Future Makers
                </h1>

                <p className="font-body text-xl lg:text-2xl text-foreground/70 font-semibold">
                  5 – 6 years
                </p>
              </div>

              {/* Content */}
              <div className="space-y-6 text-foreground/80">
                <p className="font-body text-lg lg:text-xl leading-relaxed">
                  As children prepare for formal schooling, KG 2 equips them
                  with the skills, confidence, and character needed for the
                  next big step. Literacy and numeracy take a stronger shape,
                  while creativity, problem-solving, and self-expression remain
                  central.
                </p>

                <p className="font-body text-lg lg:text-xl leading-relaxed">
                  Children take part in group projects, performances, and
                  real-world explorations that strengthen their independence
                  and confidence.
                </p>

                {/* Key Focus Areas */}
                <div className="grid md:grid-cols-2 gap-4 mt-8">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                    <div className="text-4xl mb-3">🎯</div>
                    <h3 className="font-heading text-xl font-bold mb-2 text-blue-600">
                      Key Focus
                    </h3>
                    <ul className="space-y-2 font-body text-foreground/70">
                      <li>✓ Academic readiness</li>
                      <li>✓ Problem-solving</li>
                      <li>✓ Creativity</li>
                      <li>✓ Leadership</li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                    <div className="text-4xl mb-3">🌟</div>
                    <h3 className="font-heading text-xl font-bold mb-2 text-blue-600">
                      Learning Methods
                    </h3>
                    <ul className="space-y-2 font-body text-foreground/70">
                      <li>✓ School readiness</li>
                      <li>✓ Leadership skills</li>
                      <li>✓ Project-based learning</li>
                      <li>✓ Group projects</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-400/20 to-blue-500/20 rounded-2xl p-6 mt-8">
                  <p className="font-body text-lg lg:text-xl text-center font-semibold text-foreground">
                    This stage ensures children move forward with curiosity,
                    courage, and a love for learning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default FutureMakers;

