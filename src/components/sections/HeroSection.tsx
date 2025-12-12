import React from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react"; // Ensure you have lucide-react or similar icon

export const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const navigate = useNavigate();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="home"
      className="relative w-full h-screen overflow-hidden bg-slate-900"
    >
      {/* --- 1. Background Video with Overlay --- */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover scale-105" // scale-105 prevents white edges on some browsers
          src="/herovideo1.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/rainbow-characters.png"
          aria-hidden="true"
        />
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
      </div>

      {/* --- 2. Main Content (Centered) --- */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center px-4 sm:px-6">
        <div
          className={`w-full max-w-4xl text-center transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Glassmorphism Card Container */}
          <div className="relative inline-block p-8 md:p-12 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl overflow-hidden">
            
            {/* Decorative Glow behind the text */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1/2 bg-blue-500/20 blur-[80px] rounded-full pointer-events-none" />

            {/* Tagline Pill */}
            <div className="relative inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-[#0EA5E9]/20 border border-[#0EA5E9]/30 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-sky-100 uppercase">
                Sailing into Learning
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="relative font-heading font-extrabold text-white leading-tight drop-shadow-lg">
              <span className="block text-xl sm:text-2xl md:text-3xl font-medium tracking-wider text-slate-200 mb-2">
                Welcome to
              </span>
              <span className="block text-4xl sm:text-6xl md:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white via-sky-100 to-sky-200">
                Junior Odyssey
              </span>
              <span className="block text-2xl sm:text-3xl md:text-4xl mt-2 text-sky-100 font-light">
                International School
              </span>
            </h1>

            {/* Description */}
            <p className="relative mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-100 leading-relaxed font-light">
              Where every child&apos;s journey begins with joy, curiosity, and
              discovery. Experience the <span className="font-semibold text-yellow-300">Homer Eduship Curriculum</span> through play-based excellence.
            </p>

            {/* CTA Button */}
            <div className="relative mt-8 sm:mt-10 flex justify-center">
              <Button
                onClick={() => navigate("/apply-now")}
                className="group relative px-8 py-6 text-lg font-bold rounded-2xl bg-[#FACC15] text-slate-900 hover:bg-[#EAB308] shadow-[0_0_20px_rgba(250,204,21,0.4)] transition-all duration-300 hover:scale-105 border-none"
              >
                <span className="mr-2 text-xl">🚀</span> 
                Start The Journey
                {/* Arrow animation on hover */}
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* --- 3. Scroll Down Indicator --- */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-opacity duration-700 ${isVisible ? 'opacity-80' : 'opacity-0'}`}>
        <div className="flex flex-col items-center animate-bounce text-white/70">
          <span className="text-xs uppercase tracking-widest mb-2">Explore</span>
          <ChevronDown className="w-6 h-6" />
        </div>
      </div>

      {/* Accessibility / Reduced Motion */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          #home video { display: none; }
          #home { background-image: url('/rainbow-characters.png'); background-size: cover; background-position: center; }
        }
      `}</style>
    </section>
  );
};
