import React from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-black"
    >
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/rainbow-characters.png"
        aria-hidden="true"
      />

      {/* No gradient */}

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-end md:items-center justify-center md:justify-start">
        <div
          className={`w-full max-w-7xl px-5 sm:px-8 md:px-12 pb-20 sm:pb-24 md:pb-32 lg:pb-40 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* All text shadow applied globally inside this wrapper */}
          <div className="max-w-xl md:max-w-2xl drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] text-white">

            {/* Tagline */}
            <p className="inline-block rounded-full px-3 sm:px-4 py-1 text-[11px] sm:text-xs font-medium 
              bg-black/40 ring-1 ring-white/20 mb-3 sm:mb-4
            ">
              “Sailing into Learning”
            </p>

            {/* Heading */}
            <h1 className="font-heading font-extrabold leading-tight">
              <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                Welcome to
              </span>

              <span className="block mt-1 text-[#ff9bb3] text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Junior Odyssey
              </span>

              <span className="block mt-1 text-xl sm:text-2xl md:text-3xl lg:text-4xl">
                International School
              </span>
            </h1>

            {/* Description */}
            <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed">
              Where every child&apos;s journey begins with 
              <span className="font-semibold"> joy</span>, 
              <span className="font-semibold"> curiosity</span>, and 
              <span className="font-semibold"> discovery</span>. Our
              Homer Eduship Curriculum nurtures young minds through 
              <span className="font-semibold"> play-based</span> learning.
            </p>

            {/* Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 text-white">
              <Button className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-[#ff9bb3] text-gray-900 hover:bg-[#ff9bb3]/90 shadow-xl">
                🚀 Start Your Child&apos;s Journey
              </Button>

              <Button
                variant="outline"
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl border-white/80 text-white hover:bg-white/10 backdrop-blur-[2px]"
              >
                Explore JOIS
              </Button>
            </div>

          </div>
        </div>
      </div>

      {/* Reduced motion */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          #home video { display: none; }
        }
      `}</style>
    </section>
  );
};
