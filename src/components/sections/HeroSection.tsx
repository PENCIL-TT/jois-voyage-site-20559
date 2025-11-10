import React from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="home"
      className="relative w-full min-h-screen overflow-hidden"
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

      {/* Bottom gradient wash for readability (like the reference) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Overlay content on video */}
      <div
        className={`absolute inset-0 z-10 flex items-end md:items-end ${
          /* bottom-left on md+, centered on mobile */
          "justify-center md:justify-start"
        }`}
      >
        <div
          className={`w-full max-w-7xl px-5 sm:px-8 md:px-12 pb-10 sm:pb-14 md:pb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Small pill tagline */}
          <p className="inline-block rounded-full px-3 sm:px-4 py-1 text-[11px] sm:text-xs font-medium bg-white/15 text-white/90 ring-1 ring-white/30 backdrop-blur-[2px] mb-3 sm:mb-4">
            “Sailing into Learning”
          </p>

          {/* Main heading (big, over video) */}
          <h1 className="text-white font-heading font-extrabold leading-[0.95] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            <span className="block text-3xl sm:text-5xl md:text-6xl">Welcome to</span>
            <span className="mt-2 block">
              <span className="text-[#ff9bb3] sm:text-6xl md:text-7xl lg:text-8xl">
                Junior
              </span>{" "}
              <span className="text-[#9ef0c3] sm:text-6xl md:text-7xl lg:text-8xl">
                Odyssey
              </span>
            </span>
            <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl">
              International School
            </span>
          </h1>

          {/* Supporting copy */}
          <p className="mt-3 sm:mt-4 text-white/90 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
            Where every child's journey begins with{" "}
            <span className="font-semibold text-white">joy</span>,{" "}
            <span className="font-semibold text-white">curiosity</span>, and{" "}
            <span className="font-semibold text-white">discovery</span>. Our Homer
            Eduship Curriculum nurtures young minds through{" "}
            <span className="font-semibold text-white">play-based</span> learning.
          </p>

          {/* CTAs */}
          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-white text-gray-900 hover:bg-white/90 shadow-lg">
              🚀 Start Your Child&apos;s Journey
            </Button>
            <Button
              variant="outline"
              className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl border-white/70 text-white hover:bg-white/10 backdrop-blur-[2px]"
            >
              Explore JOIS
            </Button>
          </div>
        </div>
      </div>

      {/* Respect users who prefer reduced motion */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          #home video { display: none; }
        }
      `}</style>
    </section>
  );
};
