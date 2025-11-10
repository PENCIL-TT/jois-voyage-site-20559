// src/components/sections/VisionMissionSection.tsx
import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const VisionMissionSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.12);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="vision-mission"
      // JOIS logo yellow (tweak if you have a design token)
      className="relative w-full px-6 lg:px-16 py-14 lg:py-20 bg-[#FFE94D]"
    >
      <div
        className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12 items-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        {/* LEFT: VISION & MISSION copy (old content, new layout) */}
        <div>
          <h3 className="text-[2.25rem] leading-none md:text-5xl font-extrabold tracking-wide text-slate-900">
            VISION
          </h3>
          <p className="mt-4 max-w-xl text-base md:text-lg leading-7 text-slate-900/90">
            “To be a guiding light in every child’s odyssey of discovery,
            inspiring lifelong learning and holistic growth.”
          </p>

          <h3 className="mt-10 text-[2.25rem] leading-none md:text-5xl font-extrabold tracking-wide text-slate-900">
            MISSION
          </h3>
          <p className="mt-4 max-w-xl text-base md:text-lg leading-7 text-slate-900/90">
            “At JOIS, we craft joyful, child-first experiences that ignite
            imagination, nurture character, and prepare young minds to soar —
            ready for both academic success and life’s grand adventures with
            confidence and freedom.”
          </p>
        </div>

        {/* RIGHT: target-bulb illustration (inline SVG) */}
        <div className="flex justify-center md:justify-end">
          <svg
            viewBox="0 0 560 420"
            className="w-[320px] sm:w-[380px] lg:w-[520px] h-auto drop-shadow-sm"
            aria-hidden="true"
          >
            {/* cream blob */}
            <path
              d="M120 180c0-78 84-120 172-104 44 8 78 8 110 36 40 34 84 78 36 142-36 48-118 96-206 76-86-20-112-72-112-150z"
              fill="#FFF6DE"
            />
            {/* dashed loop accents */}
            <path
              d="M92 170c0 56 46 102 102 102"
              fill="none"
              stroke="#E6C96A"
              strokeWidth="8"
              strokeDasharray="18 16"
              strokeLinecap="round"
            />
            <path
              d="M468 260c26-50-10-96-58-116"
              fill="none"
              stroke="#E6C96A"
              strokeWidth="8"
              strokeDasharray="18 16"
              strokeLinecap="round"
            />
            {/* “spark” strokes */}
            <g stroke="#F6C44D" strokeWidth="10" strokeLinecap="round">
              <line x1="310" y1="88" x2="316" y2="62" />
              <line x1="356" y1="100" x2="370" y2="76" />
              <line x1="396" y1="126" x2="420" y2="112" />
            </g>

            {/* target */}
            <g transform="translate(210,120)">
              <circle r="110" cx="110" cy="110" fill="#fff" />
              <circle r="90" cx="110" cy="110" fill="#F56565" opacity="0.15" />
              <circle r="75" cx="110" cy="110" fill="#F56565" opacity="0.85" />
              <circle r="55" cx="110" cy="110" fill="#fff" />
              <circle r="35" cx="110" cy="110" fill="#F56565" />
              <circle r="16" cx="110" cy="110" fill="#fff" opacity="0.9" />
              {/* outer stroke */}
              <circle
                r="110"
                cx="110"
                cy="110"
                fill="none"
                stroke="#3C3C3C"
                strokeWidth="8"
              />
            </g>

            {/* arrow */}
            <g transform="translate(210,120)" strokeLinecap="round">
              <path
                d="M60 160 L194 76"
                stroke="#E2E8F0"
                strokeWidth="12"
                opacity="0.9"
              />
              <path d="M60 160 L194 76" stroke="#A0AEC0" strokeWidth="5" />
              <path
                d="M194 76 l24-24 c16-16 34 6 18 20 l-24 24 z"
                fill="#EF4444"
                stroke="#B91C1C"
                strokeWidth="4"
              />
            </g>

            {/* bulb base */}
            <g transform="translate(210,120)">
              <path
                d="M70 210a20 20 0 0 1 20-20h60a20 20 0 0 1 20 20v6H70z"
                fill="#FFF6DE"
                stroke="#3C3C3C"
                strokeWidth="8"
              />
              <g stroke="#3C3C3C" strokeWidth="8" strokeLinecap="round">
                <line x1="95" y1="226" x2="145" y2="226" />
                <line x1="95" y1="240" x2="145" y2="240" />
                <line x1="105" y1="254" x2="135" y2="254" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
