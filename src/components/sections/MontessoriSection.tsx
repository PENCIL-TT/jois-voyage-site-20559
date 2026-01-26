import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const MontessoriSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative w-full bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-10 px-4 lg:px-8 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-10">
        {/* TEXT SIDE */}
        <div
          className={`order-2 lg:order-1 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
          }`}
        >
          <div className="mb-6">
            <h2 className="font-heading text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Montessori Influence
            </h2>
            <div className="mt-2 h-1 bg-rose-500 rounded-full w-28" />
          </div>

          <div className="space-y-6 font-body text-base lg:text-lg leading-relaxed text-gray-700">
            {/* Subsection 1 */}
            <div>
              <h3 className="text-xl font-bold text-rose-500 mb-2">
                Philosophy & Structure
              </h3>
              <p>
                Emphasizes self-directed, hands-on learning in a prepared
                environment. Children choose activities that interest them,
                developing independence and concentration. Mixed-age classrooms
                foster peer learning.
              </p>
            </div>

            {/* Subsection 2 */}
            <div>
              <h3 className="text-xl font-bold text-amber-600 mb-2">
                Teacher’s Role
              </h3>
              <p>
                Guides through observation, introducing materials when
                appropriate and supporting “help me to do it alone” moments.
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE SIDE */}
        <div
          className={`order-1 lg:order-2 relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
          }`}
        >
          <img
            src="/arts.png"
            alt="Montessori learning activities"
            loading="lazy"
            decoding="async"
            className="w-full h-auto max-h-[550px] object-cover object-center"
          />
        </div>
      </div>

      {/* DECORATIVE IMAGE 5.png */}
      <img
        src="/5.png"
        alt=""
        aria-hidden="true"
        className="absolute bottom-[-10px] right-[-10px] w-32 md:w-48 lg:w-64 opacity-100 pointer-events-none select-none z-0"
      />
    </section>
  );
};

export default MontessoriSection;
