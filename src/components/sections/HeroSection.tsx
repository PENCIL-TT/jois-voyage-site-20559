import React from "react";
// 1. Remove Button import to avoid confusion/conflicts
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom"; 

export const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="home"
      // FIX 1: 'isolation-isolate' creates a new stacking context for this section
      // FIX 2: min-h-[100dvh] handles mobile address bars correctly
      className="relative w-full min-h-[100dvh] overflow-hidden bg-black isolate"
    >
      {/* --- MOBILE VIDEO --- */}
      <video
        // FIX 3: z-[-1] forces video strictly BEHIND everything else in the DOM
        className="block md:hidden absolute inset-0 w-full h-full object-cover z-[-1]"
        src="/herovideo3.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/rainbow-characters.png"
        aria-hidden="true"
      />

      {/* --- DESKTOP VIDEO --- */}
      <video
        className="hidden md:block absolute inset-0 w-full h-full object-cover z-[-1]"
        src="/herovideo2.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/rainbow-characters.png"
        aria-hidden="true"
      />

      {/* Content Container */}
      {/* FIX 4: pointer-events-none on wrapper ensures touches pass through empty space */}
      <div className="absolute inset-0 z-20 flex justify-center items-end pointer-events-none">
        <div
          className={`w-full max-w-2xl px-4 sm:px-6 pb-32 md:pb-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Blue Box */}
          {/* FIX 5: pointer-events-auto re-enables touches for the content box */}
          <div className="pointer-events-auto p-5 sm:p-6 md:p-7 rounded-2xl bg-[#0EA5E9]/95 backdrop-blur-xl shadow-2xl text-white text-center">
            
            <p className="hidden md:inline-block rounded-full px-4 py-1 text-[11px] sm:text-xs font-medium bg-white/15 ring-1 ring-white/30 mb-3">
              “Sailing into Learning”
            </p>

            <h1 className="font-heading font-extrabold leading-snug">
              <span className="hidden md:block text-xl sm:text-2xl md:text-3xl">
                Welcome to
              </span>
              <span className="block mt-1 text-2xl sm:text-3xl md:text-4xl">
                Junior Odyssey
              </span>
              <span className="block mt-1 text-lg sm:text-xl md:text-2xl">
                International School
              </span>
            </h1>

            <p className="block md:hidden mt-2 text-sm font-medium text-white/90">
              Nurturing young minds through play-based learning.
            </p>

            <p className="hidden md:block mt-3 sm:mt-4 text-xs sm:text-sm md:text-base leading-relaxed">
              Where every child&apos;s journey begins with joy, curiosity, and
              discovery. Our Homer Eduship Curriculum nurtures young minds
              through play-based learning.
            </p>

            {/* --- BUTTON FIX START --- */}
            <div className="mt-5 flex justify-center relative z-50">
              {/* Using a direct <Link> instead of <Button> component.
                  This eliminates any JavaScript event bubbling issues.
              */}
              <Link
                to="/apply-now"
                // 'touch-action-manipulation' disables double-tap-zoom delay on mobile
                // 'cursor-pointer' ensures mobile browsers treat it as a clickable link
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3 rounded-xl bg-[#FACC15] text-black hover:bg-[#FACC15]/90 shadow-xl font-medium transition-colors touch-manipulation cursor-pointer select-none"
              >
                🚀 Start Your Child&apos;s Journey
              </Link>
            </div>
            {/* --- BUTTON FIX END --- */}
          </div>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          #home video { display: none; }
        }
      `}</style>
    </section>
  );
};
