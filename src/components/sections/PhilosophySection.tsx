import heroImage from "@/assets/hero-children.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const PhilosophySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="about"
      // ⬇️ Removed min-h-screen and heavy padding; kept subtle bg
      className="w-full scroll-mt-24 bg-gradient-to-br from-background via-muted/30 to-background px-4 lg:px-8 py-10 lg:py-14"
    >
      {/* ⬇️ Slightly narrower container + tighter gaps */}
      <div className="mx-auto max-w-[1200px] w-full grid lg:grid-cols-[48%_52%] gap-6 lg:gap-10 items-center">
        {/* Image */}
        <div
          className={`relative rounded-xl lg:rounded-2xl overflow-hidden shadow-xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
          }`}
        >
          <img
            src={heroImage}
            alt="Children learning together"
            // ⬇️ Fixed responsive heights to avoid tall empty areas
            className="w-full h-[320px] md:h-[380px] lg:h-[420px] object-cover"
          />
        </div>

        {/* Text */}
        <div
          className={`space-y-3 lg:space-y-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
          }`}
        >
          <div className="inline-block">
            {/* ⬇️ Slightly smaller heading for compactness */}
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-1 text-foreground">
              About JOIS
            </h2>
            <div className="h-1 bg-primary rounded-full w-24"></div>
          </div>

          {/* ⬇️ Tighter line-height & spacing */}
          <div className="space-y-3 font-body text-[15.5px] lg:text-[17px] text-foreground/80 leading-[1.65]">
            <p>
              At <strong>JOIS</strong>, the Homer Eduship Curriculum is more than
              education—it’s a voyage. From curiosity to confidence, from seeds to
              soaring, every child is prepared to thrive in school and in life.
            </p>
            <p>
              Every child is on a unique journey. The{" "}
              <strong>Homer Eduship Curriculum</strong> fosters curiosity,
              confidence, and independence—helping children grow in mind, body, and
              heart. Rooted in EYFS, adapted for India, and enriched with
              international standards, it celebrates both global relevance and
              national meaning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
