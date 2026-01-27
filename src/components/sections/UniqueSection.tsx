import React from "react";
import { Globe, Leaf } from "lucide-react";

const UniqueSection: React.FC = () => {
  return (
    <section className="w-full py-16 bg-white font-sans overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        {/* Title Section */}
        <div className="mb-16 text-left">
          <h2 className="text-4xl font-black text-[#2b4289] inline-block relative pb-2">
            What Makes us Unique?
            <div className="absolute bottom-0 left-0 w-full h-[4px] rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-blue-500"></div>
          </h2>
        </div>

        {/* Puzzle Grid Wrapper */}
        {/* We use a scaling transform on small screens to keep the puzzle pieces intact without breaking the complex clip-paths */}
        <div className="flex justify-center w-full overflow-visible">
          <div className="grid grid-cols-2 w-[340px] h-[340px] md:w-[600px] md:h-[600px] relative">
            
            {/* 1. Joyful Learning (Blue) - TOP LEFT */}
            {/* Z-30: Overlaps Green (Right) but underlaps Pink (Bottom) */}
            <div 
              className="relative z-30 group transition-transform duration-300 hover:scale-105 hover:z-50 cursor-pointer"
              style={{
                width: '100%',
                height: '100%',
                // Blue Path: Top-Left Rounded, Right Knob OUT, Bottom Socket IN
                clipPath: "path('M 30 0 L 270 0 L 270 105 C 270 105 300 105 300 135 C 300 165 270 165 270 165 L 270 270 L 165 270 C 165 270 165 240 135 240 C 105 240 105 270 105 270 L 0 270 L 0 30 Q 0 0 30 0 Z')"
              }}
            >
              <div className="absolute inset-0 bg-[#4299e1] p-6 md:p-10 flex flex-col justify-between">
                <h3 className="text-xl md:text-3xl font-bold text-white leading-tight">Joyful<br/>Learning</h3>
                <div className="flex justify-center items-center mt-4">
                  {/* Custom SVG for the Balloon to match image */}
                  <svg width="64" height="80" viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white drop-shadow-md">
                    <path d="M32 2C16.5 2 4 14.5 4 30C4 45 16 56 30 57.5V70C30 70 26 74 22 74" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                    <path d="M14 12C18 8 26 8 30 12" stroke="white" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round"/>
                    <circle cx="32" cy="30" r="28" stroke="white" strokeWidth="3"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* 2. Global Standards (Green) - TOP RIGHT */}
            {/* Z-20: Underlaps Blue (Left), Overlaps Yellow (Bottom) */}
            <div 
              className="relative z-20 -ml-[30px] group transition-transform duration-300 hover:scale-105 hover:z-50 cursor-pointer"
              style={{
                width: '100%',
                height: '100%',
                // Green Path: Top-Right Rounded, Left Socket IN, Bottom Knob OUT
                // Starts at x=30 to account for overlap
                clipPath: "path('M 30 0 L 270 0 Q 300 0 300 30 L 300 270 L 195 270 C 195 270 195 300 165 300 C 135 300 135 270 135 270 L 30 270 L 30 165 C 30 165 60 165 60 135 C 60 105 30 105 30 105 L 30 0 Z')"
              }}
            >
              <div className="absolute inset-0 bg-[#48bb78] pl-[50px] p-6 md:p-10 flex flex-col justify-between">
                <h3 className="text-xl md:text-3xl font-bold text-white leading-tight text-right">Global<br/>Standards,<br/><span className="text-lg md:text-2xl opacity-90 font-medium">local roots</span></h3>
                <div className="flex justify-end">
                   <Globe size={56} className="text-white" strokeWidth={1.5} />
                </div>
              </div>
            </div>

            {/* 3. Montessori (Pink) - BOTTOM LEFT */}
            {/* Z-40 (Highest): Overlaps Blue (Top) and Yellow (Right) */}
            <div 
              className="relative z-40 -mt-[30px] group transition-transform duration-300 hover:scale-105 hover:z-50 cursor-pointer"
              style={{
                width: '100%',
                height: '100%',
                // Pink Path: Bottom-Left Rounded, Top Knob OUT, Right Knob OUT
                // Starts at y=30
                clipPath: "path('M 0 30 L 105 30 C 105 30 105 0 135 0 C 165 0 165 30 165 30 L 270 30 L 270 135 C 270 135 300 135 300 165 C 300 195 270 195 270 195 L 270 300 L 30 300 Q 0 300 0 270 L 0 30 Z')"
              }}
            >
              <div className="absolute inset-0 bg-[#ed64a6] pt-[50px] p-6 md:p-10 flex flex-col justify-between">
                <div className="flex gap-2">
                  {['A', 'B', 'C'].map((letter, i) => (
                    <div key={letter} className={`w-10 h-10 md:w-14 md:h-14 bg-white text-[#ed64a6] flex items-center justify-center text-xl md:text-2xl font-black rounded-md shadow-sm transform ${i===1 ? '-mt-2' : 'mt-0'}`}>
                      {letter}
                    </div>
                  ))}
                </div>
                <h3 className="text-xl md:text-3xl font-bold text-white leading-tight mt-4">Montessori<br/>& Nature Blend</h3>
              </div>
            </div>

            {/* 4. Holistic Growth (Yellow) - BOTTOM RIGHT */}
            {/* Z-10 (Lowest): Underlaps Pink (Left) and Green (Top) */}
            <div 
              className="relative z-10 -ml-[30px] -mt-[30px] group transition-transform duration-300 hover:scale-105 hover:z-50 cursor-pointer"
              style={{
                width: '100%',
                height: '100%',
                // Yellow Path: Bottom-Right Rounded, Top Socket IN, Left Socket IN
                // Starts at x=30, y=30
                clipPath: "path('M 30 30 L 135 30 C 135 30 135 60 165 60 C 195 60 195 30 195 30 L 300 30 L 300 270 Q 300 300 270 300 L 30 300 L 30 195 C 30 195 60 195 60 165 C 60 135 30 135 30 135 L 30 30 Z')"
              }}
            >
              <div className="absolute inset-0 bg-[#f6ad55] pl-[50px] pt-[50px] p-6 md:p-10 flex flex-col justify-between">
                 <div className="flex justify-end gap-1">
                    <Leaf size={40} className="text-white fill-white transform -rotate-12" />
                    <Leaf size={32} className="text-white fill-white transform rotate-45 translate-y-2" />
                </div>
                <h3 className="text-xl md:text-3xl font-bold text-white leading-tight text-right">Holistic<br/>Growth</h3>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default UniqueSection;
