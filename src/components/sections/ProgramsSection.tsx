import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { FloatingObjects } from "./FloatingObjects";
import { useNavigate } from "react-router-dom";

export const ProgramsSection = () => {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const programs = [
    {
      emoji: "🌱",
      title: "Little Seeds",
      age: "1.8 - 3 years | Toddlers",
      description:
        "Gentle introduction to learning through sensory play and exploration.",
      color: "from-pink-400 to-pink-500",
      badge: "Play Group",
      features: ["Sensory Play", "Music & Movement", "Safe Exploration"],
      route: "/little-seeds",
    },
    {
      emoji: "🦊",
      title: "Curiosity Cubs",
      age: "3 - 4 years | Pre-KG",
      description:
        "Building independence and social skills through structured play.",
      color: "from-yellow-400 to-yellow-500",
      badge: "Pre-KG",
      features: ["Creative Arts", "Early Language", "Social Skills"],
      route: "/curiosity-cubs",
    },
    {
      emoji: "🦉",
      title: "Odyssey Owls",
      age: "4 - 5 years | Kindergarten 1",
      description:
        "Developing literacy, numeracy, and critical thinking foundations.",
      color: "from-green-400 to-green-500",
      badge: "KG 1",
      features: ["Early Literacy", "Problem Solving", "Teamwork"],
      route: "/odyssey-owls",
    },
    {
      emoji: "🚀",
      title: "Future Makers",
      age: "5 - 6 years | Kindergarten 2",
      description:
        "School readiness with advanced inquiry and project-based learning.",
      color: "from-blue-400 to-blue-500",
      badge: "KG 2",
      features: ["School Readiness", "Leadership", "Project-Based Learning"],
      route: "/future-makers",
    },
  ];

  // background image (works in dev + prod)
  const bgUrl = `${import.meta.env.BASE_URL}teacher-bg.jpg`;

  return (
    <section
      id="programs"
      className="relative w-full min-h-screen scroll-mt-24 flex items-center justify-center p-6 lg:p-16 pt-20 lg:pt-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url(${bgUrl})` }}
        />
        <div className="absolute inset-0 bg-white/40" />
      </div>

      {/* Floating animation — ONLY on large desktop */}
      <div className="hidden xl:block">
        <FloatingObjects />
      </div>

      <div className="relative z-10 max-w-7xl w-full">
        {/* Heading */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-block mb-4 text-6xl lg:text-8xl animate-float">
            🎒
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-4 text-foreground drop-shadow-lg">
            Programs Offered
          </h2>
          <p className="font-body text-base lg:text-xl text-foreground/70 max-w-2xl mx-auto">
            Age-appropriate learning journeys tailored for every stage of growth
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {programs.map((program, index) => (
            <Card
              key={index}
              onClick={() =>
                navigate(program.route, { state: { fromPrograms: true } })
              }
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`
                relative overflow-hidden p-6 lg:p-8 text-white rounded-2xl lg:rounded-3xl shadow-2xl
                bg-gradient-to-br ${program.color}
                transition-all duration-500 cursor-pointer
                ${
                  hoveredIndex === index
                    ? "scale-110 z-20 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                    : "scale-100 z-10"
                }
              `}
            >
              {/* Badge */}
              <div className="absolute top-3 right-3 bg-white/20 px-3 py-1 rounded-full text-xs font-bold">
                {program.badge}
              </div>

              <div className="text-center space-y-3 lg:space-y-4">
                <div
                  className={`text-6xl lg:text-7xl transition-transform duration-500 ${
                    hoveredIndex === index ? "scale-125 rotate-12" : ""
                  }`}
                >
                  {program.emoji}
                </div>

                <h3 className="font-heading text-xl lg:text-2xl font-bold drop-shadow-md">
                  {program.title}
                </h3>

                <p className="font-body text-xs lg:text-sm opacity-90 font-semibold">
                  {program.age}
                </p>

                <p className="font-body text-sm lg:text-base opacity-95 leading-relaxed mb-4">
                  {program.description}
                </p>

                {/* Hover Features */}
                <div
                  className={`flex flex-wrap gap-2 justify-center transition-all duration-300 mb-4 ${
                    hoveredIndex === index
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  {program.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="bg-white/25 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(program.route, {
                      state: { fromPrograms: true },
                    });
                  }}
                  className="bg-white/90 text-gray-800 hover:bg-white hover:scale-105 transition-all duration-300 w-full font-bold"
                >
                  Read More
                </Button>
              </div>

              {/* Decorative lights */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
            </Card>
          ))}
        </div>

        {/* Footer tagline */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-xl lg:text-2xl font-body text-foreground/70 bg-white/80 px-6 py-3 rounded-full shadow-lg">
            <span className="animate-pulse">🌈</span>
            <span className="font-semibold">
              Every stage, every child, every moment matters
            </span>
            <span className="animate-pulse">🌈</span>
          </div>
        </div>
      </div>
    </section>
  );
};

