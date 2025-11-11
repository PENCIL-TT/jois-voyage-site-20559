// src/components/sections/MontessoriSection.tsx
import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const IMG_SRC = "/montessori/M01.jpg";       // make sure this exists in /public/montessori/
const FALLBACK_SRC = "/placeholder.jpg";     // optional fallback in /public

export const MontessoriSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (FALLBACK_SRC) {
      e.currentTarget.src = FALLBACK_SRC;
      e.currentTarget.onerror = null;
    }
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="w-full bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-10 px-4 lg:px-8"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-10">
        {/* TEXT SIDE */}
        <div
          className={`order-2 lg:order-1 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
          }`}
        >
          <div className="mb-4">
            <h2 className="font-heading text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Montessori Excellence
            </h2>
            <div className="mt-2 h-1 bg-rose-500 rounded-full w-28" />
          </div>

          <div className="space-y-3 font-body text-base lg:text-lg leading-relaxed text-gray-700">
            <p>
              Our Montessori-inspired environment is carefully prepared to
              support independence, concentration, and a love for learning. Each
              material has a specific purpose and invites exploration.
            </p>
            <p>
              <span className="font-semibold text-rose-500">
                Prepared Environment:
              </span>{" "}
              Thoughtfully designed spaces that encourage self-directed learning
              and discovery.
            </p>
            <p>
              <span className="font-semibold text-yellow-500">
                Hands-On Materials:
              </span>{" "}
              Concrete learning tools that make abstract concepts tangible and
              accessible.
            </p>
            <p>
              <span className="font-semibold text-green-600">
                Mixed-Age Groups:
              </span>{" "}
              Collaborative learning across ages fosters mentorship, empathy,
              and social skills.
            </p>
          </div>
        </div>

        {/* IMAGE SIDE */}
        <div
          className={`order-1 lg:order-2 relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
          }`}
        >
          <img
            src={IMG_SRC}
            alt="Montessori learning activities"
            loading="lazy"
            decoding="async"
            onError={handleImgError}
            className="w-full h-auto max-h-[550px] object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
};

export default MontessoriSection;
