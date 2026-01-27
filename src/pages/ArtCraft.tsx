import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Palette, Home } from "lucide-react";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

const ArtCraft = () => {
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

      {/* Hero Section */}
      <section
        className="relative w-full min-h-[60vh] lg:min-h-[72vh] flex items-center justify-center overflow-hidden"
        aria-label="Art & Craft hero"
      >
        {/* Image */}
        <img
          src="/draw.png"
          alt="Child drawing with crayons"
          className="absolute inset-0 w-full h-full object-cover animate-fade-in-up"
          style={{ objectPosition: "center 35%" }}
          loading="eager"
        />

        {/* Soft overlay + feathered bottom */}
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black,black,black,rgba(0,0,0,0)_92%)]">
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-jois-blue/20 via-jois-blue/30 to-transparent" />
        </div>

        {/* Copy */}
        <div className="relative z-10 text-center text-white px-6 py-20">
          <Palette className="w-14 h-14 lg:w-20 lg:h-20 mx-auto mb-5 drop-shadow" />
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 drop-shadow-md">
            Art &amp; Craft
          </h1>
          <p className="font-body text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto drop-shadow">
            Essential for Holistic Learning &amp; Growth
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 lg:py-24">
        <div className="space-y-12">
          
          {/* Main Content Blocks */}
          <div className="grid gap-8 md:gap-12">
            
            {/* Exploration Block */}
            <div className="flex flex-col md:flex-row items-center gap-6 p-8 rounded-2xl bg-gradient-to-br from-jois-blue/5 to-transparent border border-jois-blue/10">
              <span className="text-5xl">🎨</span>
              <p className="text-lg lg:text-xl text-foreground/80 leading-relaxed">
                Children explore colours, textures, and materials to think creatively, express ideas, and transform 
                simple shapes into meaningful stories and creations.
              </p>
            </div>

            {/* Development Block */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-6 p-8 rounded-2xl bg-gradient-to-bl from-jois-blue/5 to-transparent border border-jois-blue/10">
              <span className="text-5xl">✂️</span>
              <p className="text-lg lg:text-xl text-foreground/80 leading-relaxed md:text-right">
                Hands-on activities such as cutting, painting, and threading strengthen hand–eye coordination and 
                finger control while building confidence, pride, and independent decision-making.
              </p>
            </div>

            {/* Connection Block */}
            <div className="flex flex-col md:flex-row items-center gap-6 p-8 rounded-2xl bg-gradient-to-br from-jois-blue/5 to-transparent border border-jois-blue/10">
              <span className="text-5xl">🌍</span>
              <p className="text-lg lg:text-xl text-foreground/80 leading-relaxed">
                Collaborative projects nurture teamwork and emotional expression, while crafts linked to festivals 
                and community themes connect children to culture and the world around them.
              </p>
            </div>

          </div>

          {/* Closing Message */}
          <div className="bg-gradient-to-br from-jois-blue/20 to-jois-blue/10 rounded-2xl p-8 lg:p-12 text-center border border-jois-blue/30 mt-16">
            <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-foreground">
              The Power of Creative Expression
            </h3>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl mx-auto">
              Art and craft activities at JOIS are thoughtfully integrated into our curriculum, 
              ensuring every child has the opportunity to explore, create, and grow through 
              hands-on creative experiences.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              onClick={() => navigate("/")}
              size="lg"
              className="bg-jois-blue hover:bg-jois-blue/90 text-white font-bold"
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

export default ArtCraft;
