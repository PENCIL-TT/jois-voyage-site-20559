import React from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
// 1. Import Link from react-router-dom
import { Link } from "react-router-dom"; 

export const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  // We don't need 'useNavigate' anymore because we are using a real Link

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="home"
      // FIX 2: Use min-h-[100dvh] to fix mobile browser address bar height issues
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
      {/* FIX 3: pointer-events-none ensures this overlay doesn't block touches on mobile */}
      <div className="absolute inset-0 z-20 flex justify-center items-end pointer-events-none">
        <div
          className={`w-full max-w-2xl px-4 sm:px-6 pb-32 md:pb-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Blue Box */}
          {/* FIX 4: pointer-events-auto re-enables clicking for this specific box */}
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

            <div className="mt-5 flex justify-center">
              {/* --- CRITICAL FIX START --- */}
              {/* By using 'asChild', the Button component renders the <Link> inside it 
                 as the root element. This creates a real <a> tag in the DOM.
                 Real links are much more reliable on mobile than JS onClick events.
              */}
              <Button
                asChild
                className="px-6 sm:px-7 py-3 rounded-xl bg-[#FACC15] text-black hover:bg-[#FACC15]/90 shadow-xl border-none cursor-pointer z-30 relative"
              >
                <Link to="/apply-now">
                  🚀 Start Your Child&apos;s Journey
                </Link>
              </Button>
              {/* --- CRITICAL FIX END --- */}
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
