import React from "react";
import { Globe, Leaf } from "lucide-react";

const UniqueSection: React.FC = () => {
  return (
    <section className="w-full py-16 bg-white font-sans">
      <div className="max-w-5xl mx-auto px-4">
        {/* Title Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-black text-[#2b4289] inline-block relative pb-2">
            What Makes us Unique?
            <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-yellow-400 via-pink-500 to-blue-500"></div>
          </h2>
        </div>

        {/* Puzzle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-4xl mx-auto">
          
          {/* 1. Joyful Learning (Blue) */}
          <div className="relative group transition-transform duration-300 hover:scale-105 hover:z-10 cursor-pointer">
            <div 
              className="bg-[#3b82f6] p-12 min-h-[300px] flex flex-col justify-between"
              style={{ clipPath: "path('M 0 40 C 0 17.9 17.9 0 40 0 L 200 0 C 220 0 220 20 220 20 C 220 20 220 40 240 40 C 260 40 260 20 260 20 C 260 20 260 0 280 0 L 400 0 L 400 120 C 400 120 380 120 380 140 C 380 160 400 160 400 160 L 400 300 L 0 300 Z')" }}
            >
              <h3 className="text-4xl font-bold text-white leading-tight">Joyful<br/>Learning</h3>
              <div className="w-16 h-16 border-2 border-white rounded-full flex items-center justify-center">
                 <span className="text-3xl">🎈</span>
              </div>
            </div>
          </div>

          {/* 2. Global Standards (Green) */}
          <div className="relative group transition-transform duration-300 hover:scale-105 hover:z-10 cursor-pointer -ml-0 md:-ml-8">
            <div 
              className="bg-[#48bb78] p-12 min-h-[300px] flex flex-col justify-between"
              style={{ clipPath: "path('M 40 0 L 400 0 C 422 0 440 17.9 440 40 L 440 300 L 120 300 C 120 300 120 280 100 280 C 80 280 80 300 80 300 L 40 300 L 40 160 C 40 160 60 160 60 140 C 60 120 40 120 40 120 Z')" }}
            >
              <h3 className="text-4xl font-bold text-white leading-tight">Global<br/>Standards,<br/><span className="text-3xl opacity-90">local roots</span></h3>
              <Globe size={64} color="white" strokeWidth={1.5} />
            </div>
          </div>

          {/* 3. Montessori (Pink) */}
          <div className="relative group transition-transform duration-300 hover:scale-105 hover:z-10 cursor-pointer -mt-0 md:-mt-8">
            <div 
              className="bg-[#ec4899] p-12 min-h-[300px] flex flex-col justify-between"
              style={{ clipPath: "path('M 0 0 L 120 0 C 120 0 120 20 140 20 C 160 20 160 0 160 0 L 280 0 L 280 120 C 280 120 300 120 300 140 C 300 160 280 160 280 160 L 280 260 C 280 282 262 300 240 300 L 0 300 Z')" }}
            >
              <div className="flex gap-2">
                {['A', 'B', 'C'].map((letter) => (
                  <div key={letter} className="w-12 h-12 bg-white text-[#ec4899] flex items-center justify-center text-2xl font-black rounded-lg shadow-sm">
                    {letter}
                  </div>
                ))}
              </div>
              <h3 className="text-3xl font-bold text-white leading-tight mt-8">Montessori<br/>& Nature Blend</h3>
            </div>
          </div>

          {/* 4. Holistic Growth (Yellow) */}
          <div className="relative group transition-transform duration-300 hover:scale-105 hover:z-10 cursor-pointer -ml-0 md:-ml-8 -mt-0 md:-mt-8">
            <div 
              className="bg-[#f6ad55] p-12 min-h-[300px] flex flex-col justify-between"
              style={{ clipPath: "path('M 40 0 L 40 120 C 40 120 60 120 60 140 C 60 160 40 160 40 160 L 40 300 L 360 300 C 382 300 400 282 400 260 L 400 40 C 400 17 382 0 360 0 Z')" }}
            >
              <div className="flex justify-end">
                <Leaf size={64} color="white" fill="white" />
              </div>
              <h3 className="text-4xl font-bold text-white leading-tight">Holistic<br/>Growth</h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default UniqueSection;
