// src/components/sections/VisionMissionSection.tsx
import React from "react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Telescope, Target } from "lucide-react";

export const VisionMissionSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="vision-mission"
      className="relative w-full px-6 lg:px-16 py-20 bg-[rgba(243,229,211,0.4)] overflow-hidden"
    >
      {/* Main content */}
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 items-stretch relative z-10">
        {/* VISION */}
        <div className="relative flex flex-col">
          {/* top icon */}
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20">
            <div className="h-16 w-16 rounded-full bg-white/30 ring-4 ring-white/60 shadow-lg backdrop-blur flex items-center justify-center">
              <Telescope className="h-8 w-8 text-white drop-shadow-md" />
            </div>
          </div>

          <Card
            className={[
              "rounded-3xl shadow-xl text-white flex flex-col justify-center flex-grow",
              "bg-jois-blue min-h-[260px]",
              "px-6 md:px-8 py-12 md:py-14",
              "transition-all duration-500 ease-out",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
            ].join(" ")}
          >
            <div className="space-y-6 text-center">
              <h3 className="tracking-[0.35em] text-sm md:text-[0.95rem] font-extrabold uppercase">
                Vision
              </h3>
              <p className="text-base md:text-lg leading-relaxed max-w-md mx-auto">
                “To be a guiding light in every child’s odyssey of discovery, inspiring lifelong
                learning and holistic growth.”
              </p>
            </div>
          </Card>

          {/* soft glow */}
          <div className="mx-10 mt-3 h-6 rounded-full bg-jois-blue/30 blur-2xl" />
        </div>

        {/* MISSION */}
        <div className="relative flex flex-col">
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20">
            <div className="h-16 w-16 rounded-full bg-white/30 ring-4 ring-white/60 shadow-lg backdrop-blur flex items-center justify-center">
              <Target className="h-8 w-8 text-white drop-shadow-md" />
            </div>
          </div>

          <Card
            className={[
              "rounded-3xl shadow-xl text-white flex flex-col justify-center flex-grow",
              "bg-jois-green min-h-[260px]",
              "px-6 md:px-8 py-12 md:py-14",
              "transition-all duration-500 ease-out",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
            ].join(" ")}
          >
            <div className="space-y-6 text-center">
              <h3 className="tracking-[0.35em] text-sm md:text-[0.95rem] font-extrabold uppercase">
                Mission
              </h3>
              <p className="text-base md:text-lg leading-relaxed max-w-md mx-auto">
                “At JOIS, we craft joyful, child-first experiences that ignite imagination, nurture
                character, and prepare young minds to soar — ready for both academic success and
                life’s grand adventures with confidence and freedom.”
              </p>
            </div>
          </Card>

          <div className="mx-10 mt-3 h-6 rounded-full bg-jois-green/30 blur-2xl" />
        </div>
      </div>

      {/* Animated image at bottom (center-right) */}
      <div
        className={`absolute bottom-0 right-6 lg:right-16 transition-all duration-700 ${
          isVisible
            ? "opacity-100 translate-y-0 animate-floating"
            : "opacity-0 translate-y-10"
        }`}
      >
        <img
          src="/two-child.webp"
          alt="Children smiling"
          className="w-64 sm:w-72 lg:w-80 h-auto object-contain drop-shadow-2xl rounded-2xl"
        />
      </div>

      {/* Floating animation keyframes */}
      <style>{`
        @keyframes floating {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        .animate-floating {
          animation: floating 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default VisionMissionSection;
