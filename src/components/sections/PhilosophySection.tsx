import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import React from "react";
import { Globe, Leaf, Sparkles } from "lucide-react";

export const PhilosophySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const uniqueFeatures = [
    {
      title: "Joyful Learning",
      // Custom Balloon SVG to match the image precisely
      icon: (
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-10 h-10 lg:w-12 lg:h-12"
        >
          <path d="M12 2a7 7 0 0 1 7 7c0 2.3-1.2 4.3-3 5.4V19a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4.6A7 7 0 0 1 5 9a7 7 0 0 1 7-7Z" />
          <path d="M12 21v-3" />
        </svg>
      ),
      bgColor: "bg-[#4285F4]",
      rounded: "rounded-tl-[40px] rounded-br-[40px] lg:rounded-tl-[60px]",
    },
    {
      title: "Global Standards, local roots",
      icon: <Globe className="w-10 h-10 lg:w-12 lg:h-12" />,
      bgColor: "bg-[#4FB346]",
      rounded: "rounded-tr-[40px] rounded-bl-[40px] lg:rounded-tr-[60px]",
    },
    {
      title: "Montessori & Nature Blend",
      // Custom ABC Blocks
      icon: (
        <div className="flex flex-col items-center gap-1">
          <div className="bg-white text-[#E91E63] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-sm">A</div>
          <div className="flex gap-1">
            <div className="bg-white text-[#E91E63] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-sm">B</div>
            <div className="bg-white text-[#E91E63] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-sm">C</div>
          </div>
        </div>
      ),
      bgColor: "bg-[#E91E63]",
      rounded: "rounded-bl-[40px] rounded-tr-[40px] lg:rounded-bl-[60px]",
    },
    {
      title: "Holistic Growth",
      icon: <Leaf className="w-10 h-10 lg:w-12 lg:h-12" />,
      bgColor: "bg-[#F4B400]",
      rounded: "rounded-br-[40px] rounded-tl-[40px] lg:rounded-br-[60px]",
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="about"
      className="relative w-full scroll-mt-24 bg-gradient-to-br from-background via-muted/30 to-background px-4 lg:px-8 py-10 lg:py-14 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] w-full grid lg:grid-cols-[45%_55%] gap-10 lg:gap-16 items-start">
        {/* Left Column: Image */}
        <div
          className={`relative rounded-xl lg:rounded-2xl overflow-hidden shadow-xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
          }`}
        >
          <img
            src="about.png"
            alt="Children learning together"
            className="w-full h-[320px] md:h-[500px] lg:h-[600px] object-cover"
          />
        </div>

        {/* Right Column: Text + Unique Grid */}
        <div
          className={`space-y-8 transition-all duration-700 delay-200 ${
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
            <h3 className="font-heading text-2xl font-semibold text-primary">
              Our Philosophy
            </h3>
            <div className="space-y-4 font-body text-[15.5px] lg:text-[17px] text-foreground/80 leading-[1.65]">
              <p>
                Every child is on a unique journey. The <strong>Ship approach</strong> fosters curiosity, confidence, 
                and independence—helping children grow in mind, body, and heart. Rooted in 
                EYFS, adapted for India, and enriched with international standards.
              </p>
              <p>
                At <strong>JOIS</strong>, the schooling is more than education—it’s a voyage. From curiosity to 
                confidence, from seeds to soaring, every child is prepared to thrive in school and in 
                life.
              </p>
            </div>
          </div>

          {/* Unique Features Grid */}
          <div className="pt-4">
            <h3 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              What Makes Us Unique?
              <span className="h-px flex-1 bg-muted-foreground/20"></span>
            </h3>
            
            <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-md lg:max-w-full">
              {uniqueFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className={`${feature.bgColor} ${feature.rounded} p-6 flex flex-col items-center justify-center text-center text-white shadow-lg transition-transform hover:scale-[1.03] duration-300 min-h-[150px] md:min-h-[170px]`}
                >
                  <div className="mb-3 opacity-95">{feature.icon}</div>
                  <h4 className="font-heading font-bold text-sm md:text-base lg:text-lg leading-tight">
                    {feature.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative character */}
      <img
        src={`${import.meta.env?.BASE_URL ?? "/"}7.png`}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none select-none absolute hidden xl:block left-[-10px] bottom-[-6px] w-64 drop-shadow-xl
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
        `}
        style={{
          animation: "p_bob 7s ease-in-out infinite, p_swing 10s ease-in-out infinite, p_breathe 5.2s ease-in-out infinite",
          transformOrigin: "60% 92%",
          zIndex: 5,
          transition: "opacity 600ms ease, transform 600ms ease",
        }}
      />

      <style>{`
        @keyframes p_bob { 
          0%, 50%, 100% { transform: translateY(0) } 
          25% { transform: translateY(-7px) } 
          75% { transform: translateY(-4px) } 
        }
        @keyframes p_swing { 
          0%, 100% { rotate: -1.6deg } 
          25% { rotate: 1deg } 
          50% { rotate: -0.8deg } 
          75% { rotate: 1.4deg } 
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
