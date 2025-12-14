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
      // FIX 1: Use min-h-[100dvh] for better mobile address bar handling
      className="relative w-full min-h-[100dvh] overflow-hidden bg-black"
    >
      {/* --- MOBILE VIDEO --- */}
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

      {/* --- DESKTOP VIDEO --- */}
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

      {/* Content Container */}
      {/* FIX 2: Added 'pointer-events-none' so this big div doesn't block touches */}
      {/* FIX 3: Increased z-10 to z-20 to ensure it's on top */}
      <div className="absolute inset-0 z-20 flex justify-center items-end pointer-events-none">
        <div
          className={`w-full max-w-2xl px-4 sm:px-6 pb-32 md:pb-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Blue Box */}
          {/* FIX 2 (Part B): Added 'pointer-events-auto' so the content IS clickable */}
          <div className="pointer-events-auto p-5 sm:p-6 md:p-7 rounded-2xl bg-[#0EA5E9]/95 backdrop-blur-xl shadow-2xl text-white text-center">
            
            {/* Tagline - HIDDEN on Mobile */}
            <p className="hidden md:inline-block rounded-full px-4 py-1 text-[11px] sm:text-xs font-medium bg-white/15 ring-1 ring-white/30 mb-3">
              “Sailing into Learning”
            </p>

            {/* Heading */}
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

            {/* Yellow Button */}
            <div className="mt-5 flex justify-center">
              {/* Added z-index to button just in case */}
              <Button
                onClick={(e) => {
                    e.stopPropagation(); // Prevents bubbling issues
                    navigate("/apply-now");
                }}
                className="relative z-30 px-6 sm:px-7 py-3 rounded-xl bg-[#FACC15] text-black hover:bg-[#FACC15]/90 shadow-xl border-none cursor-pointer"
              >
                🚀 Start Your Child&apos;s Journey
              </Button>
            </div>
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
