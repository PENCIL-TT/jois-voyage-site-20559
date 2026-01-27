import React from "react";
import { Globe, Leaf } from "lucide-react";

const UniqueSection: React.FC = () => {
  return (
    <section className="w-full py-16 bg-white">
      {/* Title */}
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-blue-800 mb-10 relative inline-block">
          What Makes us Unique?
          <span className="absolute left-0 -bottom-2 w-full h-1 bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500"></span>
        </h2>

        {/* Puzzle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-lg">
          
          {/* Joyful Learning */}
          <div className="bg-blue-500 text-white p-10 flex flex-col justify-between min-h-[260px]">
            <h3 className="text-2xl font-semibold">Joyful Learning</h3>
            <div className="mt-6">
              <div className="w-14 h-14 border-2 border-white rounded-full flex items-center justify-center">
                🎈
              </div>
            </div>
          </div>

          {/* Global Standards */}
          <div className="bg-green-500 text-white p-10 flex flex-col justify-between min-h-[260px]">
            <h3 className="text-2xl font-semibold">
              Global Standards,<br /> local roots
            </h3>
            <div className="mt-6">
              <Globe size={48} />
            </div>
          </div>

          {/* Montessori */}
          <div className="bg-pink-500 text-white p-10 flex flex-col justify-between min-h-[260px]">
            <h3 className="text-2xl font-semibold">
              Montessori &<br /> Nature Blend
            </h3>
            <div className="mt-6 flex gap-2">
              <div className="w-10 h-10 bg-white text-pink-500 flex items-center justify-center font-bold rounded">
                A
              </div>
              <div className="w-10 h-10 bg-white text-pink-500 flex items-center justify-center font-bold rounded">
                B
              </div>
              <div className="w-10 h-10 bg-white text-pink-500 flex items-center justify-center font-bold rounded">
                C
              </div>
            </div>
          </div>

          {/* Holistic Growth */}
          <div className="bg-yellow-400 text-white p-10 flex flex-col justify-between min-h-[260px]">
            <h3 className="text-2xl font-semibold">Holistic Growth</h3>
            <div className="mt-6">
              <Leaf size={48} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default UniqueSection;
