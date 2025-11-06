import { Card } from "@/components/ui/card";
import { useState } from "react";

export const ProgramsSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const programs = [
    {
      emoji: "🌱",
      title: "Little Seeds",
      age: "18 months - 2.5 years",
      description: "Gentle introduction to learning through sensory play and exploration.",
      color: "from-pink-400 to-pink-500",
    },
    {
      emoji: "🦊",
      title: "Curiosity Cubs",
      age: "2.5 - 3.5 years",
      description: "Building independence and social skills through structured play.",
      color: "from-yellow-400 to-yellow-500",
    },
    {
      emoji: "🦉",
      title: "Odyssey Owls",
      age: "3.5 - 4.5 years",
      description: "Developing literacy, numeracy, and critical thinking foundations.",
      color: "from-green-400 to-green-500",
    },
    {
      emoji: "🚀",
      title: "Future Makers",
      age: "4.5 - 6 years",
      description: "School readiness with advanced inquiry and project-based learning.",
      color: "from-blue-400 to-blue-500",
    },
  ];

  return (
    <section
      id="programs"
      className="relative w-full min-h-screen scroll-mt-24 flex items-center justify-center p-6 lg:p-16 pt-20 lg:pt-24"
      style={{
        backgroundImage: `url('/BG01.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>

      <div className="relative z-10 max-w-7xl w-full">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-4 text-foreground drop-shadow-lg">
            Programs Offered
          </h2>
          <p className="font-body text-base lg:text-xl text-foreground/70">
            Age-appropriate learning journeys
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {programs.map((program, index) => (
            <Card
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`
                relative p-6 lg:p-8 text-white rounded-2xl lg:rounded-3xl shadow-2xl
                bg-gradient-to-br ${program.color}
                transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)]
                ${hoveredIndex === index ? "scale-110 z-20" : "scale-100 z-10"}
              `}
            >
              <div className="text-center space-y-3 lg:space-y-4">
                <div className="text-5xl lg:text-6xl">{program.emoji}</div>
                <h3 className="font-heading text-xl lg:text-2xl font-bold drop-shadow-sm">
                  {program.title}
                </h3>
                <p className="font-body text-xs lg:text-sm opacity-90">{program.age}</p>
                <p className="font-body text-sm lg:text-base opacity-95">
                  {program.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
