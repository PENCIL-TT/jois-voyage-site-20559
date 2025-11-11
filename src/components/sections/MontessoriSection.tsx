import montessoriImage from "@/assets/montessori-learning.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const MontessoriSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      // removed min-h-screen, tightened paddings
      className="w-full bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-10 lg:py-16 px-6 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-10">
        {/* Text */}
        <div
          className={`order-2 lg:order-1 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
          }`}
        >
          <div className="mb-4">
            <h2 className="font-heading text-3xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-foreground">
              Montessori Excellence
            </h2>
            <div className="mt-2 h-1 w-24 lg:w-32 bg-primary rounded-full" />
          </div>

          {/* tighter paragraph spacing + line-height */}
          <div className="space-y-3 lg:space-y-4 font-body text-base lg:text-lg leading-relaxed text-foreground/80">
            <p className="leading-[1.6]">
              Our Montessori-inspired environment is carefully prepared to
              support independence, concentration, and a love for learning.
              Each material has a specific purpose and invites exploration.
            </p>
            <p className="leading-[1.6]">
              <span className="font-bold text-primary">Prepared Environment:</span>{" "}
              Thoughtfully designed spaces that encourage self-directed
              learning and discovery.
            </p>
            <p className="leading-[1.6]">
              <span className="font-bold text-secondary">Hands-On Materials:</span>{" "}
              Concrete learning tools that make abstract concepts tangible and
              accessible.
            </p>
            <p className="leading-[1.6]">
              <span className="font-bold text-accent">Mixed-Age Groups:</span>{" "}
              Collaborative learning across ages fosters mentorship, empathy,
              and social skills.
            </p>
          </div>
        </div>

        {/* Image */}
        <div
          className={`order-1 lg:order-2 relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
          }`}
        >
          {/* responsive height without forcing huge blank space */}
          <img
            src={montessoriImage}
            alt="Montessori learning activities"
            className="w-full h-64 sm:h-80 lg:h-[460px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};
