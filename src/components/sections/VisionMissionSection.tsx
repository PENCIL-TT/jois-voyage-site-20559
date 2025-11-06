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
      className="w-full px-6 lg:px-16 py-10 bg-gradient-to-b from-background via-muted/30 to-background"
    >
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
        {/* VISION */}
        <div className="relative">
          {/* top badge */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">
            <div className="h-14 w-14 rounded-full bg-white/10 ring-4 ring-white/40 shadow-md backdrop-blur flex items-center justify-center">
              <Telescope className="h-6 w-6 text-white" />
            </div>
          </div>

          <Card
            className={[
              "rounded-3xl shadow-xl text-white",
              "bg-jois-blue", // uses your Tailwind token (hsl var)
              "px-6 md:px-8 py-8 md:py-10",
              "transition-all duration-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            ].join(" ")}
          >
            <div className="space-y-5">
              <h3 className="tracking-[0.35em] text-sm md:text-[0.95rem] font-extrabold uppercase">
                Vision
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                “To be a guiding light in every child’s odyssey of discovery, inspiring lifelong
                learning and holistic growth.”
              </p>
            </div>
          </Card>

          {/* subtle glow */}
          <div className="mx-6 mt-3 h-6 rounded-full bg-jois-blue/20 blur-xl" />
        </div>

        {/* MISSION */}
        <div className="relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">
            <div className="h-14 w-14 rounded-full bg-white/10 ring-4 ring-white/40 shadow-md backdrop-blur flex items-center justify-center">
              <Target className="h-6 w-6 text-white" />
            </div>
          </div>

          <Card
            className={[
              "rounded-3xl shadow-xl text-white",
              "bg-jois-green",
              "px-6 md:px-8 py-8 md:py-10",
              "transition-all duration-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            ].join(" ")}
          >
            <div className="space-y-5">
              <h3 className="tracking-[0.35em] text-sm md:text-[0.95rem] font-extrabold uppercase">
                Mission
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                “At JOIS, we craft joyful, child-first experiences that ignite imagination, nurture
                character, and prepare young minds to soar — ready for both academic success and
                life’s grand adventures with confidence and freedom.”
              </p>
            </div>
          </Card>

          <div className="mx-6 mt-3 h-6 rounded-full bg-jois-green/20 blur-xl" />
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
