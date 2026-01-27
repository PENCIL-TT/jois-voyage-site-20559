// src/components/sections/HealthSafetySection.tsx
import { Quote } from "lucide-react";
import DoctorImg from "/1.png";
import NurseImg from "/2.png";

export const HealthSafetySection = () => {
  return (
    <section className="w-full bg-white px-4 sm:px-6 lg:px-16 py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
            Health & Safety at JOIS
          </h2>
          <div className="flex gap-1 mt-3">
            <div className="h-1.5 w-16 bg-jois-yellow rounded-full" />
            <div className="h-1.5 w-16 bg-jois-green rounded-full" />
            <div className="h-1.5 w-16 bg-jois-blue rounded-full" />
          </div>
        </div>

        {/* Cards Container */}
        <div className="flex flex-col gap-12">
          
          {/* Card 1: Paediatrician */}
          <div className="relative pt-12 md:pt-16"> 
            <div className="bg-[#2B82C9] rounded-[2.5rem] p-8 md:p-12 md:pl-72 flex flex-col justify-center min-h-[200px] shadow-lg">
              {/* Doctor Image - Positioned to overlap top and left */}
              <div className="absolute -top-4 left-4 md:left-6 w-44 h-52 md:w-64 md:h-72">
                <img
                  src={DoctorImg}
                  alt="Paediatrician"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="relative">
                <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-tight">
                  Paediatrician On Call
                </h3>
                <p className="text-white text-lg md:text-xl font-medium leading-snug opacity-95 max-w-md">
                  A qualified child specialist is always just a call away to handle any medical concerns.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Nurse */}
          <div className="relative pt-12 md:pt-16">
            <div className="bg-[#19A68A] rounded-[2.5rem] p-8 md:p-12 md:pr-72 flex flex-col justify-center min-h-[200px] shadow-lg">
              <div className="relative">
                <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-tight">
                  Full-Time Nurse on Campus
                </h3>
                <p className="text-white text-lg md:text-xl font-medium leading-snug opacity-95 max-w-md">
                  Ensures immediate care, first aid, and regular health monitoring for children.
                </p>
              </div>
              {/* Nurse Image - Positioned to overlap top and right */}
              <div className="absolute -top-4 right-4 md:right-6 w-44 h-52 md:w-64 md:h-72">
                <img
                  src={NurseImg}
                  alt="Nurse"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Quote Section */}
        <div className="mt-16 bg-slate-50 rounded-3xl p-8 border border-slate-200 relative">
          <Quote className="absolute top-6 left-6 w-8 h-8 text-slate-300" />
          <p className="font-body text-slate-700 text-lg md:text-xl leading-relaxed text-center italic px-6">
            At JOIS, your child's well-being comes first — we provide a safe, caring, and 
            health-conscious environment so parents have complete peace of mind.
          </p>
          <div className="absolute bottom-6 right-6 text-jois-pink text-3xl">★</div>
        </div>
      </div>
    </section>
  );
};

export default HealthSafetySection;
