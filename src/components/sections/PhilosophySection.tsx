import heroImage from "@/assets/hero-children.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import React from "react";

export const PhilosophySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="about"
      className="relative w-full scroll-mt-24 bg-gradient-to-br from-background via-muted/30 to-background px-4 lg:px-8 py-10 lg:py-14 overflow-hidden"
    >
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1200px] w-full grid lg:grid-cols-[48%_52%] gap-6 lg:gap-10 items-center">
        {/* Image */}
        <div
          className={`relative rounded-xl lg:rounded-2xl overflow-hidden shadow-xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
          }`}
        >
          <img
            src={heroImage}
            alt="Children learning together"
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
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-1 text-foreground">
              About JOIS
            </h2>
            <div className="h-1 bg-primary rounded-full w-24"></div>
          </div>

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

      {/* Decorative character (7.png) — left bottom (hidden on mobile) */}
      <img
        src={`${import.meta.env?.BASE_URL ?? "/"}7.png`}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none select-none absolute hidden sm:block left-[-10px] bottom-[-6px] w-36 sm:w-44 md:w-56 lg:w-64 drop-shadow-xl
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
        `}
        style={{
          animation:
            "p_bob 7s ease-in-out infinite, p_swing 10s ease-in-out infinite, p_breathe 5.2s ease-in-out infinite",
          transformOrigin: "60% 92%",
          zIndex: 5,
          transition: "opacity 600ms ease, transform 600ms ease",
        }}
      />

      {/* Local keyframes */}
      <style>{`
        @keyframes p_bob {
          0% { transform: translateY(0) }
          25% { transform: translateY(-7px) }
          50% { transform: translateY(0) }
          75% { transform: translateY(-4px) }
          100% { transform: translateY(0) }
        }
        @keyframes p_swing {
          0% { rotate: -1.6deg }
          25% { rotate: 1deg }
          50% { rotate: -0.8deg }
          75% { rotate: 1.4deg }
          100% { rotate: -1.6deg }
        }
        @keyframes p_breathe {
          0%, 100% { scale: 1 }
          50% { scale: 1.025 }
        }
      `}</style>
    </section>
  );
};

export default PhilosophySection;
