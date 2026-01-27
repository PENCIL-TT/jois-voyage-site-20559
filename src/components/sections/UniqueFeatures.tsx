import React from 'react';

// 1. Define the shape of a single feature
interface Feature {
  title: string;
  color: string;
  icon: React.ReactNode;
  className: string;
  tabRight?: boolean;
  tabBottom?: boolean;
  tabTop?: boolean;
  socketLeft?: boolean;
  socketTop?: boolean;
}

const UniqueFeatures: React.FC = () => {
  // 2. Apply the Feature[] type to the array
  const features: Feature[] = [
    {
      title: "Joyful Learning",
      color: "bg-[#3498db]",
      icon: (
        <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Z"/><path d="M12 12v9"/><path d="m15 15-3-3-3 3"/>
        </svg>
      ),
      className: "rounded-tl-[40px]",
      tabRight: true,
      tabBottom: true,
    },
    {
      title: "Global Standards, local roots",
      color: "bg-[#58bc34]",
      icon: (
        <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>
        </svg>
      ),
      className: "rounded-tr-[40px]",
      tabBottom: true,
      socketLeft: true,
    },
    {
      title: "Montessori & Nature Blend",
      color: "bg-[#e91e63]",
      icon: (
        <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="m4.93 19.07 2.83-2.83"/><path d="m16.24 7.76 2.83-2.83"/><path d="m19.07 19.07-2.83-2.83"/><path d="m7.76 7.76-2.83-2.83"/><path d="m16 12-4-4-4 4 4 4Z"/>
        </svg>
      ),
      className: "rounded-bl-[40px]",
      tabTop: true,
      tabRight: true,
    },
    {
      title: "Holistic Growth",
      color: "bg-[#f1c40f]",
      icon: (
        <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
        </svg>
      ),
      className: "rounded-br-[40px]",
      socketTop: true,
      socketLeft: true,
    },
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a3a8a] mb-1">
          What Makes us Unique?
        </h2>
        <div className="h-1.5 w-full bg-gradient-to-r from-orange-400 via-pink-500 to-pink-600 mb-12 rounded-full" />

        <div className="grid grid-cols-2 gap-0 relative">
          {features.map((f, i) => (
            <div
              key={i}
              className={`${f.color} ${f.className} aspect-square flex flex-col items-center justify-center p-4 md:p-8 text-center relative`}
            >
              <div className="flex flex-col items-center gap-4 z-20">
                <h3 className="text-white text-lg md:text-2xl font-bold leading-tight">
                  {f.title}
                </h3>
                {f.icon}
              </div>

              {/* Puzzle Tabs (The Knobs) */}
              {f.tabRight && (
                <div className={`absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full ${f.color} z-10`} />
              )}
              {f.tabBottom && (
                <div className={`absolute -bottom-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full ${f.color} z-10`} />
              )}
              {f.tabTop && (
                <div className={`absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full ${f.color} z-10`} />
              )}

              {/* Puzzle Sockets (The cutouts) */}
              {f.socketLeft && (
                <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white z-0" />
              )}
              {f.socketTop && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white z-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { UniqueFeatures };
