import React from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useNavigate } from "react-router-dom";

export const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const navigate = useNavigate();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-black"
    >
      {/* --- MOBILE VIDEO (Visible only on screens smaller than md) --- */}
      <video
        className="block md:hidden absolute inset-0 w-full h-full object-cover z-0"
        src="/herovideo3.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/rainbow-characters.png"
        aria-hidden="true"
      />

      {/* --- DESKTOP VIDEO (Visible only on screens md and larger) --- */}
      <video
        className="hidden md:block absolute inset-0 w-full h-full object-cover z-0"
        src="/herovideo2.mp4"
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
          // UPDATED HERE: changed 'pb-14' to 'pb-32 md:pb-14'
          // 'pb-32' lifts the box up on mobile. 'md:pb-14' keeps it lower on desktop.
          className={`w-full max-w-2xl px-4 sm:px-6 pb-32 md:pb-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Smaller blue box, centered text */}
          <div className="p-5 sm:p-6 md:p-7 rounded-2xl bg-[#0EA5E9]/95 backdrop-blur-xl shadow-2xl text-white text-center">
            
            {/* Tagline - HIDDEN on Mobile */}
            <p className="hidden md:inline-block rounded-full px-4 py-1 text-[11px] sm:text-xs font-medium bg-white/15 ring-1 ring-white/30 mb-3">
              “Sailing into Learning”
            </p>

            {/* Heading */}
            <h1 className="font-heading font-extrabold leading-snug">
              {/* "Welcome to" - HIDDEN on Mobile */}
              <span className="hidden md:block text-xl sm:text-2xl md:text-3xl">
                Welcome to
              </span>

              {/* School Name - VISIBLE always */}
              <span className="block mt-1 text-2xl sm:text-3xl md:text-4xl">
                Junior Odyssey
              </span>

              <span className="block mt-1 text-lg sm:text-xl md:text-2xl">
                International School
              </span>
            </h1>

            {/* --- SHORT NOTE (Mobile Only) --- */}
            <p className="block md:hidden mt-2 text-sm font-medium text-white/90">
              Nurturing young minds through play-based learning.
            </p>

            {/* --- LONG DESCRIPTION (Desktop Only) --- */}
            <p className="hidden md:block mt-3 sm:mt-4 text-xs sm:text-sm md:text-base leading-relaxed">
              Where every child&apos;s journey begins with joy, curiosity, and
              discovery. Our Homer Eduship Curriculum nurtures young minds
              through play-based learning.
            </p>

            {/* Yellow Button - VISIBLE always */}
            <div className="mt-5 flex justify-center">
              <Button
                onClick={() => navigate("/apply-now")}
                className="px-6 sm:px-7 py-3 rounded-xl bg-[#FACC15] text-black hover:bg-[#FACC15]/90 shadow-xl border-none"
              >
                🚀 Start Your Child&apos;s Journey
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
