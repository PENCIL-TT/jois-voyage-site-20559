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
            src="about.png"
            alt="Children learning together"
            className="w-full h-[320px] md:h-[380px] lg:h-[420px] object-cover"
          />
        </div>

        {/* Text */}
        <div
          className={`space-y-4 lg:space-y-6 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
          }`}
        >
          <div>
            <div className="inline-block">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-1 text-foreground">
                About us
              </h2>
              <div className="h-1 bg-primary rounded-full w-20"></div>
            </div>
            <p className="mt-4 font-body text-[15.5px] lg:text-[17px] text-foreground/80 leading-[1.65]">
              At <strong>Junior Odyssey International School (JOIS)</strong>, our Curriculum is designed to 
              nurture young learners in their most formative years. Inspired by the UK’s Early 
              Years Foundation Stage (EYFS) and enriched with global best practices, it blends 
              play, inquiry, and creativity with a strong academic foundation.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-heading text-2xl lg:text-2xl font-semibold text-primary">
              Our Philosophy
            </h3>
            <div className="space-y-4 font-body text-[15.5px] lg:text-[17px] text-foreground/80 leading-[1.65]">
              <p>
                Every child is on a unique journey. The <strong>Ship approach</strong> fosters curiosity, confidence, 
                and independence—helping children grow in mind, body, and heart. Rooted in 
                EYFS, adapted for India, and enriched with international standards, it celebrates 
                both global relevance and national meaning.
              </p>
              <p>
                At <strong>JOIS</strong>, the schooling is more than education—it’s a voyage. From curiosity to 
                confidence, from seeds to soaring, every child is prepared to thrive in school and in 
                life.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative character — ONLY on large desktop */}
      <img
        src={`${import.meta.env?.BASE_URL ?? "/"}7.png`}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none select-none absolute hidden xl:block left-[-10px] bottom-[-6px] w-64 drop-shadow-xl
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
