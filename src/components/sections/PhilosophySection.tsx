import heroImage from "@/assets/hero-children.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const PhilosophySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  
  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      id="about" 
      className="w-full min-h-screen scroll-mt-24 flex items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background p-6 lg:p-16"
    >
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Image Section */}
        <div
          className={`relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
          }`}
        >
          <img
            src={heroImage}
            alt="Children learning together"
            className="w-full h-64 lg:h-[500px] object-cover"
          />
        </div>

        {/* Content Section */}
        <div
          className={`space-y-4 lg:space-y-6 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
          }`}
        >
          <div className="inline-block">
            <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-2 text-foreground">
              About JOIS
            </h2>
            <div className="h-1 bg-primary rounded-full w-24 lg:w-32"></div>
          </div>

          <div className="space-y-3 lg:space-y-5 font-body text-base lg:text-lg text-foreground/80 leading-relaxed">
           
            <p>
              At <strong>JOIS</strong>, the Homer Eduship Curriculum is more than education—it’s a voyage. From
              curiosity to confidence, from seeds to soaring, every child is prepared to thrive in school
              and in life.
            </p>
            
             <p>
              Every child is on a unique journey. The <strong>Homer Eduship Curriculum</strong> fosters curiosity,
              confidence, and independence—helping children grow in mind, body, and heart. Rooted
              in EYFS, adapted for India, and enriched with international standards, it celebrates both
              global relevance and national meaning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
