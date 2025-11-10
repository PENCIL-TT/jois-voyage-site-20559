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
    { title: "Language & Communication", color: "from-pink-400 to-rose-500", icon: "💬", emoji: "🗣️", description: "Express, listen, and connect" },
    { title: "Physical Development", color: "from-amber-400 to-orange-500", icon: "⚽", emoji: "🤸", description: "Move, play, and grow strong" },
    { title: "Literacy & Reading", color: "from-emerald-400 to-teal-500", icon: "📚", emoji: "📖", description: "Discover stories and words" },
    { title: "Mathematical Thinking", color: "from-blue-400 to-indigo-500", icon: "🔢", emoji: "🧮", description: "Count, solve, and explore" },
    { title: "Understanding the World", color: "from-purple-400 to-pink-500", icon: "🌍", emoji: "🔬", description: "Question, discover, wonder" },
    { title: "Creative Arts", color: "from-yellow-400 to-amber-500", icon: "🎨", emoji: "🖌️", description: "Imagine, create, express" },
    { title: "Social-Emotional Growth", color: "from-rose-400 to-red-500", icon: "❤️", emoji: "🤗", description: "Feel, share, and care" },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="curriculum"
      className="relative w-full scroll-mt-24 bg-white"
    >
      {/* remove horizontal padding at lg+ so pink hugs the left side; tighten vertical padding */}
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-0 xl:px-0 py-12 md:py-16">
        {/* widen pink column; remove min-h that created empty space */}
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-0 items-stretch rounded-[18px] overflow-hidden shadow-2xl">
          
          {/* LEFT: Pink Box */}
          <div className="flex">
            <div
              className={`relative flex flex-col justify-start w-full p-6 md:p-8 bg-gradient-to-br from-[#fcb8d2] via-[#f78bc0] to-[#f46bab] text-white transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {/* Header (tighter spacing) */}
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
                      Seven essential areas of learning designed to nurture confident, curious, and capable young minds
                    </p>
                  </div>
                </div>
              </div>

              {/* Cards Grid (tighter gaps) */}
              <div
                className={[
                  "relative z-10 grid gap-4 md:gap-4",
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
                    {/* dotted corner */}
                    <div className="absolute top-2 left-2 grid grid-cols-3 gap-1 opacity-30">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span key={i} className="h-[3px] w-[3px] rounded-full bg-slate-400/70" />
                      ))}
                    </div>

                    {/* content */}
                    <div className="flex items-start gap-4">
                      <div className="relative shrink-0">
                        <div
                          className={`h-12 w-12 md:h-14 md:w-14 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow`}
                        >
                          <span className="text-xl md:text-2xl">{item.icon}</span>
                        </div>
                        <span className="absolute -top-2 -right-2 text-base md:text-lg">{item.emoji}</span>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-heading text-base md:text-lg font-bold leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs md:text-sm text-slate-600 mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Vertical Image (auto height; no extra space) */}
          <div className="flex">
            <div
              className={`relative w-full h-full overflow-hidden transition-all duration-700 delay-150 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <img
                src="/teacher.jpg"
                alt="Teacher with students"
                className="w-full h-full object-cover"
                onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = 'none')}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
