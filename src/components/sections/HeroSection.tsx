import React from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <>
      {/* 1) TOP: Video banner only */}
      <section
        id="home"
        className="relative w-full min-h-[70vh] md:min-h-screen overflow-hidden"
      >
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/rainbow-characters.png"
          aria-hidden="true"
        />
        {/* mild wash for readability if any text overlaps later */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />

        {/* prefers-reduced-motion: hide video */}
        <style>{`
          @media (prefers-reduced-motion: reduce) {
            #home video { display: none; }
          }
        `}</style>
      </section>

      {/* 2) BELOW: All original content (NOT on top of video) */}
      <section
        ref={ref as React.RefObject<HTMLElement>}
        className="relative w-full bg-gradient-to-br from-[#fdeee6] via-[#fff5f0] to-[#ffe8dc] p-6 lg:p-12"
      >
        {/* Decorative pastel rings */}
        <div className="pointer-events-none absolute -left-6 top-10 w-16 h-16 lg:w-24 lg:h-24 border-4 lg:border-8 border-rose-400 rounded-full opacity-40" />
        <div className="pointer-events-none absolute left-8 lg:left-16 top-20 lg:top-24 w-8 h-8 lg:w-12 lg:h-12 border-4 lg:border-6 border-rose-400 rounded-full opacity-30" />
        <div className="pointer-events-none absolute -right-6 lg:-right-10 bottom-20 lg:bottom-28 w-16 h-16 lg:w-24 lg:h-24 border-4 lg:border-8 border-rose-400 rounded-full opacity-40" />
        <div className="pointer-events-none absolute right-4 lg:right-8 bottom-12 lg:bottom-16 w-8 h-8 lg:w-12 lg:h-12 border-4 lg:border-6 border-rose-400 rounded-full opacity-30" />

        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-10">
          {/* Left framed photo */}
          <div
            className={`flex-1 flex justify-center items-center transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            }`}
          >
            <div className="relative p-3 lg:p-4 rounded-3xl lg:rounded-[3rem] border-4 lg:border-[6px] border-[#ffb84c] bg-[#fffaf6] shadow-lg">
              <img
                src="/child-left.jpg"
                alt="Child with books"
                className="w-40 h-40 lg:w-[260px] lg:h-[260px] object-cover rounded-2xl lg:rounded-[2.5rem]"
                onError={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.visibility = "hidden")
                }
              />
            </div>
          </div>

          {/* Center text/CTAs (same content as before) */}
          <div
            className={`flex-1 text-center max-w-2xl px-4 transition-all duration-1000 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <p className="inline-block rounded-full px-3 lg:px-4 py-1 text-xs lg:text-sm font-medium bg-black/5 text-gray-700 ring-1 ring-black/5 mb-3 lg:mb-4">
              "Sailing into Learning"
            </p>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
              Welcome to
              <br />
              <span className="mt-2 block">
                <span className="text-[#ff3366] font-extrabold">Junior</span>{" "}
                <span className="text-[#47b27d] font-extrabold">Odyssey</span>
              </span>
              <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-1">
                International School
              </span>
            </h1>

            <p className="mt-4 lg:mt-5 text-sm sm:text-base lg:text-xl text-gray-600 max-w-xl mx-auto">
              Where every child's journey begins with{" "}
              <span className="text-[#ff3366] font-semibold">joy</span>,{" "}
              <span className="text-[#47b27d] font-semibold">curiosity</span>, and{" "}
              <span className="text-[#3b82f6] font-semibold">discovery</span>. Our Homer
              Eduship Curriculum nurtures young minds through{" "}
              <span className="text-[#f59e0b] font-semibold">play-based</span> learning.
            </p>

            <div className="mt-6 lg:mt-7 flex flex-col sm:flex-row flex-wrap gap-3 lg:gap-4 justify-center">
              <Button className="px-6 lg:px-8 py-3 lg:py-4 rounded-xl bg-[#47b27d] hover:bg-[#3ca671] text-white shadow-lg text-sm lg:text-base">
                🚀 Start Your Child's Journey
              </Button>
              <Button
                variant="outline"
                className="px-6 lg:px-8 py-3 lg:py-4 rounded-xl border-gray-300 text-gray-800 hover:bg-black/5 text-sm lg:text-base"
              >
                Explore JOIS
              </Button>
            </div>
          </div>

          {/* Right framed photo */}
          <div
            className={`flex-1 flex justify-center items-center transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
            }`}
          >
            <div className="relative p-3 lg:p-4 rounded-3xl lg:rounded-[3rem] border-4 lg:border-[6px] border-[#47b27d] bg-[#fffaf6] shadow-lg">
              <img
                src="/child-right.jpg"
                alt="Excited student"
                className="w-40 h-40 lg:w-[260px] lg:h-[260px] object-cover rounded-2xl lg:rounded-[2.5rem]"
                onError={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.visibility = "hidden")
                }
              />
            </div>
          </div>
        </div>

        {/* Bottom rainbow/cartoon */}
        <div className="pointer-events-none relative mt-10 left-1/2 -translate-x-1/2 w-full max-w-xs lg:max-w-3xl">
          <img
            src="/rainbow-characters.png"
            alt="Playful characters"
            className="w-full h-auto"
            onError={(e) =>
              ((e.currentTarget as HTMLImageElement).style.display = "none")
            }
          />
        </div>
      </section>
    </>
  );
};
