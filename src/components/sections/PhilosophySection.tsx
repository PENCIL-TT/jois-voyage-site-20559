import heroImage from "@/assets/hero-children.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import React from "react";
import { Globe, Balloon, BookOpen, Leaf } from "lucide-react"; // Using Lucide for clean icons

export const PhilosophySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const uniqueFeatures = [
    {
      title: "Joyful Learning",
      icon: <Balloon className="w-10 h-10 lg:w-12 lg:h-12" />,
      bgColor: "bg-[#4285F4]", // Blue
      rounded: "rounded-tl-[40px] rounded-br-[40px] lg:rounded-tl-[60px]",
    },
    {
      title: "Global Standards, local roots",
      icon: <Globe className="w-10 h-10 lg:w-12 lg:h-12" />,
      bgColor: "bg-[#4FB346]", // Green
      rounded: "rounded-tr-[40px] rounded-bl-[40px] lg:rounded-tr-[60px]",
    },
    {
      title: "Montessori & Nature Blend",
      icon: <div className="text-2xl font-bold border-2 border-white p-1 rounded">ABC</div>,
      bgColor: "bg-[#E91E63]", // Pink/Red
      rounded: "rounded-bl-[40px] rounded-tr-[40px] lg:rounded-bl-[60px]",
    },
    {
      title: "Holistic Growth",
      icon: <Leaf className="w-10 h-10 lg:w-12 lg:h-12" />,
      bgColor: "bg-[#F4B400]", // Yellow/Gold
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
          {/* About & Philosophy */}
          <div className="space-y-6">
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
              <p className="font-body text-[15.5px] lg:text-[17px] text-foreground/80 leading-[1.65]">
                Every child is on a unique journey. The <strong>Ship approach</strong> fosters curiosity, confidence, 
                and independence—helping children grow in mind, body, and heart. Rooted in 
                EYFS, adapted for India, and enriched with international standards.
              </p>
            </div>
          </div>

          {/* NEW: What Makes Us Unique Section */}
          <div className="pt-4">
            <h3 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              What Makes Us Unique?
              <span className="h-px flex-1 bg-muted-foreground/20"></span>
            </h3>
            
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {uniqueFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className={`${feature.bgColor} ${feature.rounded} p-6 flex flex-col items-center justify-center text-center text-white shadow-lg transition-transform hover:scale-[1.02] duration-300 min-h-[160px] md:min-h-[180px]`}
                >
                  <div className="mb-3 opacity-90">{feature.icon}</div>
                  <h4 className="font-heading font-bold text-sm md:text-lg leading-tight">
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
        @keyframes p_bob { 0%, 50%, 100% { transform: translateY(0) } 25% { transform: translateY(-7px) } 75% { transform: translateY(-4px) } }
        @keyframes p_swing { 0%, 100% { rotate: -1.6deg } 25% { rotate: 1deg } 50% { rotate: -0.8deg } 75% { rotate: 1.4deg } }
        @keyframes p_breathe { 0%, 100% { scale: 1 } 50% { scale: 1.025 } }
      `}</style>
    </section>
  );
};

export default PhilosophySection;
