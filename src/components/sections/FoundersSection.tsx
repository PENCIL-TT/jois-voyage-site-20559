import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const FoundersSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="w-full bg-gradient-to-br from-slate-50 via-blue-50 to-white py-12 px-4 lg:px-8"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">
        
        {/* TEXT SIDE (Left on Desktop, Bottom on Mobile) */}
        <div
          className={`order-2 lg:order-1 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
          }`}
        >
          {/* Quote Section */}
          <div className="mb-6 relative">
            <svg className="absolute -top-4 -left-6 h-8 w-8 text-blue-200 transform -scale-x-100" fill="currentColor" viewBox="0 0 24 24">
               <path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9C9.00012 13.1783 11.2351 10.9996 14.0002 11C14.5525 11 15 10.5523 15 10V3C15 2.44772 14.5525 2 14.0002 2C9.50029 2 5.00029 6 5.00029 12V19C5.00029 20.1046 5.89572 21 7.00029 21H14.017ZM22.017 21L22.017 18C22.017 16.8954 21.1216 16 20.017 16H17C17.0001 13.1783 19.2351 10.9996 22.0002 11C22.5525 11 23 10.5523 23 10V3C23 2.44772 22.5525 2 22.0002 2C17.5003 2 13.0003 6 13.0003 12V19C13.0003 20.1046 13.8957 21 15.0003 21H22.017Z" />
            </svg>
            <blockquote className="pl-2 italic text-lg lg:text-xl text-blue-800 font-medium leading-relaxed">
              “A ship in harbor is safe, but that is not what ships are built for. At Junior Odyssey, we build ships meant for the open sea.”
            </blockquote>
          </div>

          <div className="mb-6">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Welcome to <span className="text-blue-600">JOIS</span>
            </h2>
            <div className="mt-3 h-1 bg-yellow-400 rounded-full w-24" />
          </div>

          <div className="space-y-4 font-body text-base lg:text-lg leading-relaxed text-gray-700">
            <p>
             It is my pleasure to welcome you to our new institution, opening in 2026. From the outset, my vision has been to create more than a traditional classroom—rather, a <span className="font-semibold text-gray-900">launchpad for life</span>. Our motto, “Sailing into Learning,” reflects our belief that education should be an engaging journey.
            </p>
            <p>
             Every child carries an innate curiosity, a natural compass guiding their exploration. Our role as educators is to help them understand that compass and equip them with the skills and values needed to navigate an ever-changing world with confidence and integrity.
            </p>
            <p>
              I invite you to join us on this journey. Together, let us raise the sails and empower your child to chart their own course toward a bright and boundless future.
            </p>
          </div>

          {/* Signature Block */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="font-heading text-xl font-bold text-gray-900">
              Mr. Arivazhagan
            </h4>
            <p className="text-sm font-medium text-rose-500 uppercase tracking-wide">
              Founder & Director
            </p>
          </div>
        </div>

        {/* IMAGE SIDE (Right on Desktop, Top on Mobile) */}
        <div
          className={`order-1 lg:order-2 relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
          }`}
        >
          <img
            src="/arivu2.png" 
            alt="Mr. Arivazhagan, Founder & Director of Junior Odyssey"
            loading="lazy"
            decoding="async"
            className="w-full h-auto object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-in-out"
          />
          {/* Optional decorative element */}
          <div className="absolute inset-0 border-4 border-white/20 rounded-2xl lg:rounded-3xl pointer-events-none"></div>
        </div>

      </div>
    </section>
  );
};

export default FoundersSection;
