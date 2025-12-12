import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Rocket } from "lucide-react";

// Simplified Button component for standalone usage if UI library is missing
const Button = ({ children, onClick, className }) => (
  <button onClick={onClick} className={className}>
    {children}
  </button>
);

export const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  // Standard Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative w-full h-screen overflow-hidden bg-slate-900"
    >
      {/* --- 1. Background Video with Bottom-Weighted Gradient --- */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover scale-105"
          src="/herovideo1.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/rainbow-characters.png"
        />
        {/* Adjusted Gradient: Clear at top, Dark at bottom for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
      </div>

      {/* --- 2. Main Content (Positioned Bottom Center) --- */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end items-center px-4 pb-16 sm:pb-20">
        <div
          className={`w-full max-w-5xl transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Glassmorphism Container 
             - Removed heavy top/bottom padding to make it sleeker at the bottom
             - Added a wider layout for the bottom position
          */}
          <div className="relative flex flex-col items-center p-6 sm:p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl">
            
            {/* Subtle Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-sky-500/10 blur-[60px] rounded-full pointer-events-none" />

            {/* Tagline Pill */}
            <div className="relative inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-sky-500/20 border border-sky-400/30 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-sky-100 uppercase">
                Sailing into Learning
              </span>
            </div>

            {/* Main Heading - Stacked for impact but compact */}
            <h1 className="relative text-center">
              <span className="block text-lg sm:text-xl font-medium tracking-widest text-slate-300 uppercase mb-1">
                Welcome to
              </span>
              <span className="block text-4xl sm:text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-sky-200 drop-shadow-sm">
                Junior Odyssey
              </span>
            </h1>

            <div className="flex flex-col md:flex-row items-center gap-6 mt-6 w-full justify-center">
               {/* Description */}
              <p className="text-center md:text-left max-w-lg text-sm sm:text-base text-slate-200 font-light leading-relaxed">
                Where every child's journey begins with joy, curiosity, and
                discovery. Experience the <span className="font-semibold text-yellow-400">Homer Eduship Curriculum</span>.
              </p>

              {/* Vertical Divider (Hidden on mobile) */}
              <div className="hidden md:block w-px h-12 bg-white/20"></div>

              {/* CTA Button */}
              <Button
                onClick={() => navigate("/apply-now")}
                className="group relative flex items-center gap-3 px-8 py-4 bg-yellow-400 text-slate-900 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:bg-yellow-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transition-all duration-300"
              >
                <span>Start Journey</span>
                <Rocket className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* --- 3. Scroll Down Indicator (Subtle, at very bottom) --- */}
      <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 z-20 transition-opacity duration-1000 ${isVisible ? 'opacity-60' : 'opacity-0'}`}>
        <ChevronDown className="w-6 h-6 text-white animate-bounce" />
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          video { display: none; }
          section { background-image: url('/rainbow-characters.png'); background-size: cover; background-position: center; }
        }
      `}</style>
    </section>
  );
};
