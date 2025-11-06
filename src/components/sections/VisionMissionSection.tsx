// src/components/sections/VisionMissionSection.tsx
import React from "react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const VisionMissionSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="vision-mission"
      className="w-full bg-gradient-to-br from-background via-muted/40 to-background py-12 px-6 lg:px-16"
    >
      {/* Heading */}
      <div
        className={[
          "max-w-6xl mx-auto text-center mb-10",
          isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-4",
        ].join(" ")}
        style={{ animationDelay: "50ms", animationFillMode: "both" }}
      >
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-3">
          Vision &amp; Mission
        </h2>
        <p className="text-foreground/70 text-base md:text-lg">
          Our guiding light for every child’s journey of discovery.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Vision */}
        <Card
          className={[
            "p-8 rounded-3xl shadow-xl bg-card/70 backdrop-blur",
            "transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl",
            isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-6",
          ].join(" ")}
          style={{ animationDelay: "150ms", animationFillMode: "both" }}
        >
          <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-foreground mb-4">
            Vision
          </h3>
          <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed italic">
            “To be a guiding light in every child’s odyssey of discovery,
            inspiring lifelong learning and holistic growth.”
          </p>
          {/* subtle underline that slides in */}
          <span
            className={[
              "mt-5 block h-1 w-20 rounded-full bg-jois-blue/70",
              isVisible ? "animate-slide-in" : "opacity-0 -translate-x-full",
            ].join(" ")}
            style={{ animationDelay: "300ms", animationFillMode: "both" }}
          />
        </Card>

        {/* Mission */}
        <Card
          className={[
            "p-8 rounded-3xl shadow-xl bg-card/70 backdrop-blur",
            "transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl",
            isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-6",
          ].join(" ")}
          style={{ animationDelay: "250ms", animationFillMode: "both" }}
        >
          <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-foreground mb-4">
            Mission
          </h3>
          <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed italic">
            “At JOIS, we craft joyful, child-first experiences that ignite
            imagination, nurture character, and prepare young minds to soar —
            ready for both academic success and life’s grand adventures with
            confidence and freedom.”
          </p>
          <span
            className={[
              "mt-5 block h-1 w-20 rounded-full bg-jois-green/70",
              isVisible ? "animate-slide-in" : "opacity-0 -translate-x-full",
            ].join(" ")}
            style={{ animationDelay: "400ms", animationFillMode: "both" }}
          />
        </Card>
      </div>

      {/* Decorative bottom wave (very subtle, optional) */}
      <div className="pointer-events-none mt-12 max-w-6xl mx-auto h-2 overflow-hidden rounded-full bg-gradient-to-r from-jois-pink via-jois-yellow to-jois-blue">
        <div className="h-full w-[160%] -translate-x-1/4 animate-wave bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </section>
  );
};

export default VisionMissionSection;
