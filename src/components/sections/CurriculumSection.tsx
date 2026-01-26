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

  // Updated content exactly as requested
  const highlights = [
    {
      title: "Communication and Language",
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
      title: "Expressive Arts and Design",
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
      {/* Changed max-w-[1400px] to max-w-full and reduced horizontal padding 
        to utilize the white blank space on left and right.
      */}
      <div className="w-full px-2 md:px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 xl:grid-cols-[70%_30%] 2xl:grid-cols-[75%_25%] gap-0 items-stretch rounded-[24px] overflow-hidden shadow-2xl min-h-[800px]">
          
          {/* LEFT: Curriculum Content */}
          <div className="flex">
            <div
              className={`relative flex flex-col justify-start w-full p-6 md:p-10 lg:p-12 bg-gradient-to-br from-[#fcb8d2] via-[#f78bc0] to-[#f46bab] text-white transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-5">
                  <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/15 ring-1 ring-white/20 shadow-lg backdrop-blur-sm">
                    <span className="text-3xl md:text-4xl">🎓</span>
                  </div>
                  <div>
                    <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                      Our Curriculum
                    </h2>
                    <p className="font-body text-base md:text-lg text-white/90 mt-2 max-w-2xl font-medium">
                      Seven essential areas of learning designed to nurture confident, curious, and capable young minds
                    </p>
                  </div>
                </div>
              </div>

              {/* Cards Grid - Adjusted for better spacing */}
              <div
                className={[
                  "relative z-10 grid gap-5",
                  "[grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]", // Increased min-width for wider cards
                ].join(" ")}
              >
                {highlights.map((item, index) => (
                  <Card
                    key={index}
                    className={`relative bg-white text-slate-900 rounded-2xl p-6 shadow-md hover:shadow-2xl border-0 transition-all duration-300 hover:-translate-y-1 group ${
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

                    <div className="flex flex-col sm:flex-row items-start gap-4 pt-2">
                      <div className="relative shrink-0">
                        <div
                          className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
                        >
                          <span className="text-2xl">{item.icon}</span>
                        </div>
                        <span className="absolute -top-3 -right-3 text-xl animate-bounce duration-[2000ms]">
                          {item.emoji}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-heading text-lg font-bold leading-tight mb-2 text-slate-800">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed font-medium">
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
                alt="Teacher interacting with students in a classroom"
                className="w-full h-full object-cover"
                onError={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.display = "none")
                }
              />
              {/* Overlay to ensure text readability if needed, though mostly image here */}
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/5" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative floating elements */}
      <img
        src={`${import.meta.env?.BASE_URL ?? "/"}5.png`}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none select-none absolute hidden 2xl:block right-[1%] bottom-[-20px] w-80 drop-shadow-2xl z-20
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
        style={{
          animation: "c_float 6s ease-in-out infinite",
          transition: "opacity 800ms ease, transform 800ms ease",
        }}
      />

      <style>{`
        @keyframes c_float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
      `}</style>
    </section>
  );
};
