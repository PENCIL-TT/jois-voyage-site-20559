// src/components/sections/HealthSafetySection.tsx
import { Quote } from "lucide-react";
import DoctorImg from "/1.png";
import NurseImg from "/2.png";

export const HealthSafetySection = () => {
  return (
    <section className="w-full bg-white px-4 sm:px-6 lg:px-16 py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center md:text-left">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
            Health & Safety at JOIS
          </h2>
          <div className="flex gap-1 mt-3 justify-center md:justify-start">
            <div className="h-1.5 w-16 bg-[#FCD34D] rounded-full" />
            <div className="h-1.5 w-16 bg-[#48bb78] rounded-full" />
            <div className="h-1.5 w-16 bg-[#4299e1] rounded-full" />
          </div>
        </div>

        {/* Cards Container - Increased gap on mobile to fit the popping images */}
        <div className="flex flex-col gap-20 md:gap-12">
          
          {/* Card 1: Paediatrician */}
          {/* Added mt-8 on mobile to ensure the head doesn't hit the header */}
          <div className="relative mt-8 md:mt-0"> 
            <div className="bg-[#2B82C9] rounded-[2.5rem] p-8 pb-10 md:p-12 md:pl-72 shadow-lg">
              
              {/* Doctor Image */}
              {/* Mobile: Static, centered, negative margin to pop up. 
                  Desktop: Absolute, positioned left. */}
              <div className="relative -mt-24 mb-6 mx-auto w-44 h-52 md:absolute md:-top-4 md:left-6 md:w-64 md:h-72 md:m-0 md:mb-0">
                <img
                  src={DoctorImg}
                  alt="Paediatrician"
                  className="w-full h-full object-contain drop-shadow-md"
                />
              </div>

              {/* Text Content */}
              <div className="text-center md:text-left">
                <h3 className="text-2xl md:text-4xl font-bold text-white mb-3 tracking-tight">
                  Paediatrician On Call
                </h3>
                <p className="text-white text-lg md:text-xl font-medium leading-snug opacity-95">
                  A qualified child specialist is always just a call away to handle any medical concerns.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Nurse */}
          <div className="relative">
            <div className="bg-[#19A68A] rounded-[2.5rem] p-8 pb-10 md:p-12 md:pr-72 shadow-lg">
              
              {/* Nurse Image */}
              {/* Mobile: First in DOM (for stacking), Static, centered, negative margin.
                  Desktop: Absolute, positioned right. */}
              <div className="relative -mt-24 mb-6 mx-auto w-44 h-52 md:absolute md:-top-4 md:right-6 md:w-64 md:h-72 md:m-0 md:mb-0">
                <img
                  src={NurseImg}
                  alt="Nurse"
                  className="w-full h-full object-contain drop-shadow-md"
                />
              </div>

              {/* Text Content */}
              <div className="text-center md:text-left">
                <h3 className="text-2xl md:text-4xl font-bold text-white mb-3 tracking-tight">
                  Full-Time Nurse on Campus
                </h3>
                <p className="text-white text-lg md:text-xl font-medium leading-snug opacity-95">
                  Ensures immediate care, first aid, and regular health monitoring for children.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Quote Section */}
        <div className="mt-20 md:mt-16 bg-slate-50 rounded-3xl p-8 border border-slate-200 relative">
          <Quote className="absolute top-6 left-6 w-8 h-8 text-slate-300" />
          <p className="font-body text-slate-700 text-lg md:text-xl leading-relaxed text-center italic px-2 md:px-6">
            At JOIS, your child's well-being comes first — we provide a safe, caring, and 
            health-conscious environment so parents have complete peace of mind.
          </p>
          <div className="absolute bottom-6 right-6 text-pink-500 text-3xl">★</div>
        </div>

      </div>
    </section>
  );
};

export default HealthSafetySection;
