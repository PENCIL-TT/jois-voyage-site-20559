import { Card } from "@/components/ui/card";
import { useState, useEffect, useRef } from "react";

export const CurriculumSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => ref.current && observer.unobserve(ref.current);
  }, []);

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
      title: "Communication Skills", // Literacy/Reading context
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
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-0 xl:px-0 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-0 items-stretch rounded-[18px] overflow-hidden shadow-2xl">
          {/* LEFT: Curriculum Content */}
          <div className="flex">
            <div
              className={`relative flex flex-col justify-start w-full p-6 md:p-8 bg-gradient-to-br from-[#fcb8d2] via-[#f78bc0] to-[#f46bab] text-white transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {/* Header */}
              <div className="mb-4">
                <div className="flex items-center gap-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/15 ring-1 ring-white/20 shadow">
                    <span className="text-2xl md:text-3xl">🎓</span>
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight">
                      Our Curriculum
                    </h2>
                    <p className="font-body text-sm md:text-base text-white/85 mt-1 max-w-xl">
                      Seven essential areas of learning designed to nurture
                      confident, curious, and capable young minds
                    </p>
                  </div>
                </div>
              </div>

              {/* Cards */}
              <div
                className={[
                  "relative z-10 grid gap-4",
                  "[grid-template-columns:repeat(auto-fit,minmax(230px,1fr))]",
                ].join(" ")}
              >
                {highlights.map((item, index) => (
                  <Card
                    key={index}
                    className={`relative bg-white text-slate-900 rounded-xl md:rounded-2xl p-4 md:p-5 shadow-md hover:shadow-xl border-0 transition-all duration-300 hover:-translate-y-1 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${index * 60}ms` }}
                  >
                    <div className="absolute top-2 left-2 grid grid-cols-3 gap-1 opacity-30">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-[3px] w-[3px] rounded-full bg-slate-400/70"
                        />
                      ))}
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="relative shrink-0">
                        <div
                          className={`h-12 w-12 md:h-14 md:w-14 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow`}
                        >
                          <span className="text-xl md:text-2xl">{item.icon}</span>
                        </div>
                        <span className="absolute -top-2 -right-2 text-base md:text-lg">
                          {item.emoji}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-heading text-base md:text-lg font-bold leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs md:text-sm text-slate-600 mt-2 leading-relaxed">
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
          <div className="flex">
            <div
              className={`relative w-full h-full overflow-hidden transition-all duration-700 delay-150 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <img
                src="/montesseri.png"
                alt="Teacher with students"
                className="w-full h-full object-cover"
                onError={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.display = "none")
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative image — ONLY on large desktop */}
      <img
        src={`${import.meta.env?.BASE_URL ?? "/"}5.png`}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none select-none absolute hidden xl:block right-[-12px] bottom-[-10px] w-72 drop-shadow-xl
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
      `}
        style={{
          animation:
            "c_drift 7.2s ease-in-out infinite, c_sway 9.4s ease-in-out infinite, c_pulse 5.6s ease-in-out infinite",
          transformOrigin: "40% 92%",
          zIndex: 5,
          transition: "opacity 600ms ease, transform 600ms ease",
        }}
      />

      {/* Animations */}
      <style>{`
        @keyframes c_drift {
          0% { transform: translateY(0) }
          20% { transform: translateY(-8px) }
          50% { transform: translateY(0) }
          75% { transform: translateY(-5px) }
          100% { transform: translateY(0) }
        }
        @keyframes c_sway {
          0% { rotate: 1.2deg }
          25% { rotate: -1.2deg }
          50% { rotate: 0.6deg }
          75% { rotate: -1.6deg }
          100% { rotate: 1.2deg }
        }
        @keyframes c_pulse {
          0%, 100% { scale: 1 }
          50% { scale: 1.022 }
        }
      `}</style>
    </section>
  );
};
