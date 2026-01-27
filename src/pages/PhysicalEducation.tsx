import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Ship, Home } from "lucide-react";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

const PhysicalEducation = () => {
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = document.scrollingElement || document.documentElement;
      const maxScroll = el.scrollHeight - el.clientHeight;
      const progress = maxScroll > 0 ? (el.scrollTop / maxScroll) * 100 : 0;
      setScrollProgress(progress);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header scrollProgress={scrollProgress} />

      {/* Hero Section — finished style */}
      <section
        className="relative w-full min-h-[60vh] lg:min-h-[72vh] flex items-center justify-center overflow-hidden"
        aria-label="Physical Education hero"
      >
        {/* Background image */}
        <img
          src="/game.png"
          alt="Children engaging in sports and physical activities"
          className="absolute inset-0 w-full h-full object-cover animate-fade-in-up"
          style={{ objectPosition: "center 35%" }}
          loading="eager"
        />

        {/* Soft dark overlay + brand color tint */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-jois-green/30 mix-blend-multiply" />
        </div>

        {/* Feather fade to white */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black,black,black,rgba(0,0,0,0)_90%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white" />
        </div>

        {/* Copy */}
        <div className="relative z-10 text-center text-white px-6 py-20">
          <Ship className="w-14 h-14 lg:w-20 lg:h-20 mx-auto mb-5 drop-shadow" />
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 drop-shadow-md">
            Physical Education
          </h1>
          <p className="font-body text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto drop-shadow">
            Movement is the Foundation of Learning and Growth
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 lg:py-24">
        <div className="space-y-12">
          {/* Introduction */}
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-foreground/80 leading-relaxed">
              At JOIS, we believe movement is the foundation of learning and growth. That's why we
              offer a variety of age-appropriate physical spaces and activities designed to nurture
              your child's overall development.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed mt-4">
              From open play areas that encourage free exploration, to calming yoga sessions that
              build focus and balance, to the joy of soccer games that spark teamwork and confidence,
              every activity is thoughtfully planned. Our splash pool adds another dimension of playful
              learning, supporting not just physical growth but also social, emotional, and sensory
              development.
            </p>
          </div>

          {/* Benefits */}
          <div className="bg-gradient-to-br from-jois-green/10 to-jois-green/5 rounded-2xl p-8 lg:p-10 border border-jois-green/20">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Through Active Play &amp; Guided Movement
            </h2>
            <p className="text-lg text-foreground/80 mb-6">Children grow to become:</p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white/50 rounded-xl p-5">
                <span className="text-3xl">💪</span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                    Physically Strong and Healthy
                  </h3>
                  <p className="text-foreground/70">
                    Building strength, coordination, and a love for active living
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white/50 rounded-xl p-5">
                <span className="text-3xl">🤝</span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                    Socially Confident and Caring
                  </h3>
                  <p className="text-foreground/70">
                    Learning teamwork, cooperation, and empathy through play
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white/50 rounded-xl p-5">
                <span className="text-3xl">🧘</span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                    Emotionally Aware and Resilient
                  </h3>
                  <p className="text-foreground/70">
                    Developing self-regulation, focus, and inner balance
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Closing Message */}
          <div className="bg-gradient-to-br from-jois-green/20 to-jois-green/10 rounded-2xl p-8 lg:p-10 text-center border border-jois-green/30">
            <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-foreground">
              Nurturing the Whole Child
            </h3>
            <p className="text-lg text-foreground/80 leading-relaxed">
              At every step, we nurture the whole child—body, mind, and heart—through joyful,
              purposeful physical experiences.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              onClick={() => navigate("/")}
              size="lg"
              className="bg-jois-green hover:bg-jois-green/90 text-white font-bold"
            >
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Button>
            <Button
              onClick={() => navigate("/#programs")}
              variant="outline"
              size="lg"
              className="font-bold"
            >
              Explore Programs
            </Button>
          </div>
        </div>
      </section>

      <ScrollToTopButton scrollProgress={scrollProgress} />
    </div>
  );
};

export default PhysicalEducation;
