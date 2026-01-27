import React from 'react';
import { Globe, Balloon, Trees, LayoutGrid } from 'lucide-react';

const UniqueFeatures = () => {
  const features = [
    {
      title: "Joyful Learning",
      color: "bg-[#3498db]",
      icon: <Balloon className="w-12 h-12 text-white" />,
      // Top-left: rounded outside, puzzle tabs on right and bottom
      className: "rounded-tl-[40px] border-r-0 border-b-0",
    },
    {
      title: "Global Standards, local roots",
      color: "bg-[#58bc34]",
      icon: <Globe className="w-12 h-12 text-white" />,
      // Top-right: rounded outside, puzzle tab on bottom, socket on left
      className: "rounded-tr-[40px] border-l-0 border-b-0",
    },
    {
      title: "Montessori & Nature Blend",
      color: "bg-[#e91e63]",
      icon: <LayoutGrid className="w-12 h-12 text-white" />,
      // Bottom-left: rounded outside, puzzle tab on top, socket on right
      className: "rounded-bl-[40px] border-r-0 border-t-0",
    },
    {
      title: "Holistic Growth",
      color: "bg-[#f1c40f]",
      icon: <Trees className="w-12 h-12 text-white" />,
      // Bottom-right: rounded outside, sockets on top and left
      className: "rounded-br-[40px] border-l-0 border-t-0",
    },
  ];

  return (
    <div className="flex flex-col items-center p-8 bg-gray-50 min-h-screen font-sans">
      <div className="w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-[#1a3a8a] mb-2">What Makes us Unique?</h2>
        <div className="h-1 w-full bg-gradient-to-r from-orange-400 via-pink-500 to-pink-500 mb-8" />
        
        <div className="grid grid-cols-2 gap-0 relative">
          {features.map((f, index) => (
            <div
              key={index}
              className={`${f.color} ${f.className} h-64 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden`}
            >
              {/* Decorative Puzzle "Tabs" using pseudo-elements logic */}
              <div className="flex flex-col items-center gap-4">
                <span className="text-white text-2xl font-bold leading-tight drop-shadow-sm">
                  {f.title}
                </span>
                {f.icon}
              </div>

              {/* Custom SVG Puzzle Connectors */}
              {index === 0 && <PuzzleTab position="right" color="#3498db" />}
              {index === 0 && <PuzzleTab position="bottom" color="#3498db" />}
              {index === 1 && <PuzzleTab position="bottom" color="#58bc34" />}
              {index === 2 && <PuzzleTab position="right" color="#e91e63" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Helper component to render the "connector" knobs
const PuzzleTab = ({ position, color }) => {
  const styles = {
    right: "absolute -right-4 top-1/2 -translate-y-1/2 z-10",
    bottom: "absolute -bottom-4 left-1/2 -translate-x-1/2 z-10",
  };

  return (
    <div className={styles[position]}>
      <div 
        className="w-10 h-10 rounded-full" 
        style={{ backgroundColor: color }}
      />
    </div>
  );
};

export default UniqueFeatures;
