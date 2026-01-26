import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const MontessoriSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative w-full bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-16 lg:py-24 px-4 lg:px-8 mb-24 overflow-visible"
    >
      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
        {/* TEXT SIDE */}
        <div
          className={`order-2 lg:order-1 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
          }`}
        >
          <div className="mb-8">
            <h2 className="font-heading text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Montessori Influence
            </h2>
            <div className="mt-3 h-1.5 bg-rose-500 rounded-full w-28" />
          </div>

          <div className="space-y-8 font-body text-base lg:text-lg leading-relaxed text-gray-700">
            {/* Subsection 1 */}
            <div>
              <h3 className="text-2xl font-bold text-rose-500 mb-3">
                Philosophy & Structure
              </h3>
              <p className="leading-relaxed">
                Emphasizes self-directed, hands-on learning in a prepared
                environment. Children choose activities that interest them,
                developing independence and concentration. Mixed-age classrooms
                foster peer learning.
              </p>
            </div>

            {/* Subsection 2 */}
            <div>
              <h3 className="text-2xl font-bold text-amber-600 mb-3">
                Teacher’s Role
              </h3>
              <p className="leading-relaxed">
                Guides through observation, introducing materials when
                appropriate and supporting “help me to do it alone” moments.
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE SIDE */}
        <div
          className={`order-1 lg:order-2 relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-2xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
          }`}
        >
          <img
            src="/arts.png"
            alt="Montessori learning activities"
            loading="lazy"
            decoding="async"
            className="w-full h-auto max-h-[600px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      {/* DECORATIVE IMAGE 5.png - Animated and moved up */}
      <img
        src="/5.png"
        alt=""
        aria-hidden="true"
        // Changed bottom position from -12 to 4 to move it up
        className="absolute bottom-4 right-0 w-40 md:w-56 lg:w-72 opacity-100 pointer-events-none select-none z-20 drop-shadow-lg"
        style={{
          animation: "c_float 4s ease-in-out infinite",
        }}
      />

      {/* Keyframes for the floating animation */}
      <style>{`
        @keyframes c_float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
};

export default MontessoriSection;
