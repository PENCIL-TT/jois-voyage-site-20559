import { Card } from "@/components/ui/card";
import { useState, useEffect, useRef } from "react";

export const CurriculumSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => ref.current && observer.unobserve(ref.current);
  }, []);

  const highlights = [
    {
      title: "Communication & Language",
      color: "from-pink-400 to-rose-500",
      icon: "💬",
      emoji: "🗣️",
      description:
        "We emphasize the development of strong communication skills through interactive storytelling, songs, and conversations that enhance vocabulary and comprehension.",
    },
    {
      title: "Physical Development",
      color: "from-amber-400 to-orange-500",
      icon: "⚽",
      emoji: "🤸",
      description:
        "Our curriculum includes activities that promote gross and fine motor skills, as well as health and well-being, through sports, dance, and outdoor play.",
    },
    {
      title: "Personal, Social, and Emotional Development",
      color: "from-rose-400 to-red-500",
      icon: "❤️",
      emoji: "🤗",
      description:
        "We focus on building confidence, resilience, and social skills by encouraging teamwork, empathy, and positive behaviour.",
    },
    {
      title: "Communication Skills",
      color: "from-emerald-400 to-teal-500",
      icon: "📚",
      emoji: "📖",
      description:
        "Early reading and writing skills are developed through phonics, storytelling, and creative writing activities that foster a love for literature.",
    },
    {
      title: "Mathematics",
      color: "from-blue-400 to-indigo-500",
      icon: "🔢",
      emoji: "🧮",
      description:
        "Children are introduced to numbers, counting, and problem-solving through engaging games and hands-on activities that make learning math fun and intuitive.",
    },
    {
      title: "Understanding the World",
      color: "from-purple-400 to-pink-500",
      icon: "🌍",
      emoji: "🔬",
      description:
        "We cultivate curiosity about the environment and cultures through science experiments, nature exploration, and discussions about global diversity.",
    },
    {
      title: "Expressive Arts & Design",
      color: "from-yellow-400 to-amber-500",
      icon: "🎨",
      emoji: "🖌️",
      description:
        "Creativity is nurtured through art, music, and drama, allowing children to express themselves and explore their imagination.",
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="curriculum"
      className="relative w-full scroll-mt-24 bg-white overflow-hidden"
    >
      {/* Increased padding for a larger feel */}
      <div className="w-full px-4 md:px-8 py-12 md:py-20">
        {/* Increased min-height to 850px for a taller, more robust component */}
        <div className="grid grid-cols-1 xl:grid-cols-[70%_30%] 2xl:grid-cols-[75%_25%] gap-0 items-stretch rounded-[32px] overflow-hidden shadow-2xl min-h-[850px]">
          
          {/* LEFT: Curriculum Content */}
          <div className="flex">
            <div
              className={`relative flex flex-col justify-center w-full p-8 md:p-12 lg:p-16 bg-gradient-to-br from-[#fcb8d2] via-[#f78bc0] to-[#f46bab] text-white transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {/* Header */}
              <div className="mb-10">
                <div className="flex items-center gap-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/15 ring-1 ring-white/20 shadow-xl backdrop-blur-sm">
                    <span className="text-3xl md:text-4xl">🎓</span>
                  </div>
                  <div>
                    <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                      Our Curriculum
                    </h2>
                    <p className="font-body text-base md:text-lg text-white/90 mt-2 max-w-2xl font-medium leading-relaxed">
                      Seven essential areas of learning designed to nurture confident, curious, and capable young minds
                    </p>
                  </div>
                </div>
              </div>

              {/* Cards Grid: Spacious Layout */}
              <div
                className={`relative z-10 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`}
              >
                {highlights.map((item, index) => (
                  <Card
                    key={index}
                    // Increased padding to p-6 for breathing room
                    className={`relative bg-white text-slate-900 rounded-2xl p-6 shadow-md hover:shadow-2xl border-0 transition-all duration-300 hover:-translate-y-2 group flex flex-col ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    {/* Decorative dots */}
                    <div className="absolute top-3 left-3 grid grid-cols-3 gap-1.5 opacity-20 group-hover:opacity-40 transition-opacity">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-1 w-1 rounded-full bg-slate-400"
                        />
                      ))}
                    </div>

                    <div className="flex flex-col items-start gap-4 pt-2 h-full">
                      <div className="relative shrink-0">
                        {/* Larger Icon Size */}
                        <div
                          className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
                        >
                          <span className="text-2xl">{item.icon}</span>
                        </div>
                        <span className="absolute -top-2.5 -right-2.5 text-xl animate-bounce duration-[2000ms]">
                          {item.emoji}
                        </span>
                      </div>

                      <div className="min-w-0 flex-grow">
                        <h3 className="font-heading text-lg font-bold leading-tight mb-2 text-slate-800">
                          {item.title}
                        </h3>
                        {/* Larger text size and relaxed leading */}
                        <p className="text-sm leading-relaxed text-slate-600 font-medium">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Image */}
          <div className="hidden xl:flex relative min-h-full">
            <div
              className={`absolute inset-0 transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
            >
              <img
                src="/montesseri.png" 
                alt="Teacher interacting with students"
                className="w-full h-full object-cover"
                onError={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.display = "none")
                }
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
