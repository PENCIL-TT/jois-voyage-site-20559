// src/components/sections/HealthSafetySection.tsx
import { Quote } from "lucide-react";
import DoctorImg from "/1.png";
import NurseImg from "/2.png";

export const HealthSafetySection = () => {
  return (
    <section className="w-full bg-slate-50 px-4 sm:px-6 lg:px-16 py-16 lg:py-24">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10 md:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
            Health & Safety at JOIS
          </h2>
          <div className="flex gap-1 mt-3">
            <div className="h-1.5 w-16 bg-jois-yellow rounded-full" />
            <div className="h-1.5 w-16 bg-jois-green rounded-full" />
            <div className="h-1.5 w-16 bg-jois-blue rounded-full" />
          </div>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-6">

          {/* Card 1: Paediatrician On Call */}
          <div className="group bg-jois-blue rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10 overflow-hidden transition-all duration-300">
            {/* Image Container - Removed the white box/padding */}
            <div className="flex-shrink-0 w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 overflow-hidden rounded-2xl shadow-lg">
              <img
                src={DoctorImg}
                alt="Paediatrician"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl font-black text-white mb-3">
                Paediatrician On Call
              </h3>
              <p className="font-body text-white/90 text-base sm:text-lg leading-relaxed max-w-md">
                A qualified child specialist is always just a call away to handle any medical concerns.
              </p>
            </div>
          </div>

          {/* Card 2: Full-Time Nurse on Campus */}
          <div className="group bg-emerald-500 rounded-3xl p-6 sm:p-8 flex flex-col-reverse md:flex-row items-center gap-6 md:gap-10 overflow-hidden transition-all duration-300">
            <div className="text-center md:text-left flex-1">
              <h3 className="font-heading text-2xl sm:text-3xl font-black text-white mb-3">
                Full-Time Nurse on Campus
              </h3>
              <p className="font-body text-white/90 text-base sm:text-lg leading-relaxed max-w-md">
                Ensures immediate care, first aid, and regular health monitoring for children.
              </p>
            </div>

            {/* Image Container - Removed the white box/padding */}
            <div className="flex-shrink-0 w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 overflow-hidden rounded-2xl shadow-lg">
              <img
                src={NurseImg}
                alt="Nurse"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="mt-10 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm relative">
          <Quote className="absolute top-4 left-4 w-8 h-8 text-jois-blue/30" />
          <p className="font-body text-slate-700 text-base sm:text-lg leading-relaxed text-center px-4 sm:px-8 italic">
            At JOIS, your child's well-being comes first — we provide a safe, caring, and 
            health-conscious environment so parents have complete peace of mind.
          </p>
          <div className="absolute bottom-4 right-4 text-jois-pink text-2xl">★</div>
        </div>

      </div>
    </section>
  );
};

export default HealthSafetySection;
