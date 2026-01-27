import React from "react";
import { Globe, Leaf } from "lucide-react";

const UniqueSection: React.FC = () => {
  return (
    <section className="w-full py-12 md:py-24 bg-slate-50 font-sans overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Title Section */}
        <div className="mb-12 md:mb-20 text-center">
          <span className="text-pink-500 font-bold tracking-wider uppercase text-xs md:text-sm">Why Choose Us</span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-800 mt-2 relative inline-block">
            What Makes us <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-pink-500">Unique?</span>
            {/* Decorative underline */}
            <div className="absolute -bottom-3 md:-bottom-4 left-1/2 transform -translate-x-1/2 w-16 md:w-24 h-1 md:h-1.5 rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-blue-500"></div>
          </h2>
        </div>

        {/* Puzzle Grid Wrapper */}
        {/* RESPONSIVE TRICK: 
            The puzzle relies on precise coordinate paths (300px per piece).
            To make it responsive without breaking the shapes, we build it at full size (600px)
            and scale it down using CSS transforms for smaller screens.
        */}
        <div className="flex justify-center w-full my-4 md:my-10">
          <div className="relative w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px]">
             <div className="absolute top-0 left-0 origin-top-left w-[600px] h-[600px] transform scale-[0.53] sm:scale-[0.75] md:scale-100 grid grid-cols-2">
            
            {/* 1. Joyful Learning (Blue) - TOP LEFT */}
            <div 
              className="relative z-30 group transition-all duration-300 hover:scale-[1.03] hover:z-50 cursor-pointer drop-shadow-2xl"
              style={{
                width: '300px',
                height: '300px',
                clipPath: "path('M 30 0 L 270 0 L 270 105 C 270 105 300 105 300 135 C 300 165 270 165 270 165 L 270 270 L 165 270 C 165 270 165 240 135 240 C 105 240 105 270 105 270 L 0 270 L 0 30 Q 0 0 30 0 Z')"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 p-10 flex flex-col justify-between overflow-hidden">
                {/* Gloss Effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
                
                <h3 className="text-3xl font-bold text-white leading-tight drop-shadow-md">Joyful<br/>Learning</h3>
                <div className="flex justify-center items-center mt-4 transform group-hover:-translate-y-2 transition-transform duration-500">
                  {/* Colorful Balloon SVG */}
                  <svg width="80" height="90" viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="filter drop-shadow-lg">
                    <line x1="32" y1="58" x2="32" y2="78" stroke="#FDE047" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M32 2C16.5 2 4 14.5 4 30C4 45 16 56 30 57.5V62C30 62 26 64 22 64" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round"/>
                    {/* Main Balloon Body - Yellow/Orange Gradient */}
                    <circle cx="32" cy="30" r="28" fill="url(#balloon-gradient)" />
                    <defs>
                      <radialGradient id="balloon-gradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(20 20) rotate(51) scale(45)">
                        <stop stopColor="white" />
                        <stop offset="0.4" stopColor="#FCD34D" />
                        <stop offset="1" stopColor="#F59E0B" />
                      </radialGradient>
                    </defs>
                    {/* Shine */}
                    <path d="M14 12C18 8 26 8 30 12" stroke="white" strokeWidth="3" strokeOpacity="0.8" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* 2. Global Standards (Green) - TOP RIGHT */}
            <div 
              className="relative z-20 -ml-[30px] group transition-all duration-300 hover:scale-[1.03] hover:z-50 cursor-pointer drop-shadow-2xl"
              style={{
                width: '300px',
                height: '300px',
                clipPath: "path('M 30 0 L 270 0 Q 300 0 300 30 L 300 270 L 195 270 C 195 270 195 300 165 300 C 135 300 135 270 135 270 L 30 270 L 30 165 C 30 165 60 165 60 135 C 60 105 30 105 30 105 L 30 0 Z')"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-bl from-emerald-400 to-green-600 pl-[50px] p-10 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>

                <h3 className="text-3xl font-bold text-white leading-tight text-right drop-shadow-md">Global<br/>Standards,<br/><span className="text-2xl opacity-90 font-medium">local roots</span></h3>
                <div className="flex justify-end transform group-hover:rotate-12 transition-transform duration-500">
                   {/* Colorful Globe - Cyan/Blue */}
                   <div className="bg-white/20 p-1 rounded-full backdrop-blur-sm">
                      <Globe size={64} className="text-cyan-100" fill="#0ea5e9" strokeWidth={1.5} />
                   </div>
                </div>
              </div>
            </div>

            {/* 3. Montessori (Pink) - BOTTOM LEFT */}
            <div 
              className="relative z-40 -mt-[30px] group transition-all duration-300 hover:scale-[1.03] hover:z-50 cursor-pointer drop-shadow-2xl"
              style={{
                width: '300px',
                height: '300px',
                clipPath: "path('M 0 30 L 105 30 C 105 30 105 0 135 0 C 165 0 165 30 165 30 L 270 30 L 270 135 C 270 135 300 135 300 165 C 300 195 270 195 270 195 L 270 300 L 30 300 Q 0 300 0 270 L 0 30 Z')"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 to-rose-400 pt-[50px] p-10 flex flex-col justify-between overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>

                <div className="flex gap-3 pt-2">
                  {/* Colorful Blocks */}
                  <div className="w-14 h-14 bg-yellow-300 text-yellow-800 flex items-center justify-center text-2xl font-black rounded-lg shadow-lg transform rotate-[-6deg] group-hover:rotate-[-12deg] transition-transform">A</div>
                  <div className="w-14 h-14 bg-sky-300 text-sky-900 flex items-center justify-center text-2xl font-black rounded-lg shadow-lg -mt-3 z-10">B</div>
                  <div className="w-14 h-14 bg-red-400 text-white flex items-center justify-center text-2xl font-black rounded-lg shadow-lg transform rotate-[6deg] group-hover:rotate-[12deg] transition-transform">C</div>
                </div>
                <h3 className="text-3xl font-bold text-white leading-tight mt-4 drop-shadow-md">Montessori<br/>& Nature Blend</h3>
              </div>
            </div>

            {/* 4. Holistic Growth (Yellow) - BOTTOM RIGHT */}
            <div 
              className="relative z-10 -ml-[30px] -mt-[30px] group transition-all duration-300 hover:scale-[1.03] hover:z-50 cursor-pointer drop-shadow-2xl"
              style={{
                width: '300px',
                height: '300px',
                clipPath: "path('M 30 30 L 135 30 C 135 30 135 60 165 60 C 195 60 195 30 195 30 L 300 30 L 300 270 Q 300 300 270 300 L 30 300 L 30 195 C 30 195 60 195 60 165 C 60 135 30 135 30 135 L 30 30 Z')"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-tl from-amber-400 to-orange-400 pl-[50px] pt-[50px] p-10 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>

                 <div className="flex justify-end gap-1 transform group-hover:scale-110 transition-transform duration-500 origin-bottom-right">
                    {/* Colorful Leaves - Bright Green */}
                    <Leaf size={44} className="text-green-600 fill-lime-300 drop-shadow-md transform -rotate-12" />
                    <Leaf size={34} className="text-green-700 fill-green-400 drop-shadow-md transform rotate-45 translate-y-3" />
                </div>
                <div className="flex items-center justify-end gap-2 text-right">
                  <h3 className="text-3xl font-bold text-white leading-tight drop-shadow-md">Holistic<br/>Growth</h3>
                </div>
              </div>
            </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UniqueSection;
