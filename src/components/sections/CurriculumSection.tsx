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
        "We emphasize strong communication skills through storytelling, songs, and conversations that enhance vocabulary.",
    },
    {
      title: "Physical Development",
      color: "from-amber-400 to-orange-500",
      icon: "⚽",
      emoji: "🤸",
      description:
        "Activities that promote gross and fine motor skills, health and well-being through sports, dance, and outdoor play.",
    },
    {
      title: "Social & Emotional Growth",
      color: "from-rose-400 to-red-500",
      icon: "❤️",
      emoji: "🤗",
      description:
        "Building confidence, resilience, and social skills by encouraging teamwork, empathy, and positive behaviour.",
    },
    {
      title: "Communication Skills",
      color: "from-emerald-400 to-teal-500",
      icon: "📚",
      emoji: "📖",
      description:
        "Early reading and writing skills developed through phonics and creative writing to foster a love for literature.",
    },
    {
      title: "Mathematics",
      color: "from-blue-400 to-indigo-500",
      icon: "🔢",
      emoji: "🧮",
      description:
        "Introduction to numbers, counting, and problem-solving through engaging games that make math fun and intuitive.",
    },
    {
      title: "Understanding the World",
      color: "from-purple-400 to-pink-500",
      icon: "🌍",
      emoji: "🔬",
      description:
        "Cultivating curiosity about nature and cultures through science experiments and discussions on diversity.",
    },
    {
      title: "Expressive Arts & Design",
      color: "from-yellow-400 to-amber-500",
      icon: "🎨",
      emoji: "🖌️",
      description:
        "Nurturing creativity through art, music, and drama, allowing children to express themselves and explore imagination.",
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="curriculum"
      className="relative w-full scroll-mt-24 bg-white overflow-hidden"
    >
      <div className="w-full px-2 md:px-4 py-6 md:py-8">
        {/* Reduced min-height from 800px to 600px */}
        <div className="grid grid-cols-1 xl:grid-cols-[70%_30%] 2xl:grid-cols-[75%_25%] gap-0 items-stretch rounded-[20px] overflow-hidden shadow-xl min-h-[600px]">
          {/* LEFT: Curriculum Content */}
          <div className="flex">
            <div
              className={`relative flex flex-col justify-center w-full p-5 md:p-8 bg-gradient-to-br from-[#fcb8d2] via-[#f78bc0] to-[#f46bab] text-white transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/15 ring-1 ring-white/20 shadow-lg backdrop-blur-sm">
                    <span className="text-2xl md:text-3xl">🎓</span>
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight">
                      Our Curriculum
                    </h2>
                    <p className="font-body text-sm md:text-base text-white/90 mt-1 max-w-xl font-medium">
                      Seven essential areas of learning designed to nurture
                      confident young minds
                    </p>
                  </div>
                </div>
              </div>

              {/* Cards Grid: 4 Cols on XL screens */}
              <div
                className={`relative z-10 grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`}
              >
                {highlights.map((item, index) => (
                  <Card
                    key={index}
                    // Reduced padding from p-5 to p-3.5
                    className={`relative bg-white text-slate-900 rounded-xl p-3.5 shadow-sm hover:shadow-lg border-0 transition-all duration-300 hover:-translate-y-1 group ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    {/* Decorative dots */}
                    <div className="absolute top-2 left-2 grid grid-cols-3 gap-1 opacity-20 group-hover:opacity-40 transition-opacity">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-0.5 w-0.5 rounded-full bg-slate-400"
                        />
                      ))}
                    </div>

                    <div className="flex flex-col items-start gap-2 pt-1">
                      <div className="relative shrink-0">
                        {/* Reduced Icon Size h-12 -> h-10 */}
                        <div
                          className={`h-10 w-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md transform group-hover:scale-110 transition-transform duration-300`}
                        >
                          <span className="text-lg">{item.icon}</span>
                        </div>
                        <span className="absolute -top-1.5 -right-1.5 text-base animate-bounce duration-[2000ms]">
                          {item.emoji}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-heading text-sm font-bold leading-tight mb-1 text-slate-800">
                          {item.title}
                        </h3>
                        {/* Smaller text and tighter leading */}
                        <p className="text-[11px] leading-snug text-slate-600 font-medium line-clamp-4">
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
