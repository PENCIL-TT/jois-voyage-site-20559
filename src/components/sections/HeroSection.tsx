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
        src="/her.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/rainbow-characters.png"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex justify-center items-end">
        <div
          className={`w-full max-w-3xl px-6 sm:px-8 md:px-10 pb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* ==== BLUE BOX (Contact Us color) ==== */}
          <div className="p-6 sm:p-8 md:p-10 rounded-2xl bg-[#0EA5E9]/95 backdrop-blur-xl shadow-2xl text-white">

            {/* Tagline */}
            <p className="inline-block rounded-full px-4 py-1 text-xs sm:text-sm font-medium 
              bg-white/20 ring-1 ring-white/30 mb-4">
              “Sailing into Learning”
            </p>

            {/* Heading */}
            <h1 className="font-heading font-extrabold leading-tight">
              <span className="block text-2xl sm:text-3xl md:text-4xl">
                Welcome to
              </span>

              <span className="block mt-1 text-pink-300 text-3xl sm:text-4xl md:text-5xl">
                Junior Odyssey
              </span>

              <span className="block mt-1 text-xl sm:text-2xl md:text-3xl">
                International School
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 text-sm sm:text-base md:text-lg leading-relaxed">
              Where every child's journey begins with 
              <span className="font-semibold"> joy</span>, 
              <span className="font-semibold"> curiosity</span>, and 
              <span className="font-semibold"> discovery</span>. Our
              Homer Eduship Curriculum nurtures young minds through 
              <span className="font-semibold"> play-based</span> learning.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button className="px-6 py-3 rounded-xl bg-pink-400 text-gray-900 hover:bg-pink-300 shadow-xl">
                🚀 Start Your Child&apos;s Journey
              </Button>

              <Button
                variant="outline"
                className="px-6 py-3 rounded-xl border-white/80 text-white hover:bg-white/20"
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
