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

  // ✅ your original content (unchanged)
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
      className="relative w-full scroll-mt-24 bg-[#fbf4ea] dark:bg-slate-900"
    >
      {/* rounded bottom edge like the reference */}
      <div className="absolute inset-x-0 bottom-0 h-6 bg-[#fbf4ea] dark:bg-slate-900 rounded-b-[22px] z-[1]" />

      <div className="relative z-[2] mx-auto max-w-[1400px] px-4 md:px-6 xl:px-10 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: red gradient content panel */}
          <div
            className={[
              "relative overflow-hidden rounded-[18px] p-6 md:p-10",
              "bg-gradient-to-br from-[#d1382f] via-[#d74437] to-[#e25a45] text-white",
              "shadow-xl",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
              "transition-all duration-700",
            ].join(" ")}
          >
            {/* subtle cloud texture overlay */}
            <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light"
                 style={{
                   backgroundImage: "url('/assets/cloud-soft.png')",
                   backgroundSize: "cover",
                   backgroundPosition: "center"
                 }} />

            {/* heading block — content unchanged */}
            <div className="relative z-10 max-w-2xl mb-8 md:mb-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/15 ring-1 ring-white/20 shadow">
                  <span className="text-3xl md:text-4xl">🎓</span>
                </div>
                <div>
                  <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight">
                    Our Curriculum
                  </h2>
                  <p className="font-body text-sm md:text-base text-white/85 mt-1">
                    Seven essential areas of learning designed to nurture confident, curious, and capable young minds
                  </p>
                </div>
              </div>
            </div>

            {/* cards grid styled like the screenshot (3 × 2 primary layout) */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {highlights.map((item, index) => (
                <Card
                  key={index}
                  className={[
                    "relative bg-white text-slate-900 rounded-xl md:rounded-2xl p-4 md:p-5",
                    "shadow-md hover:shadow-xl border-0 transition-all duration-300 hover:-translate-y-1",
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                  ].join(" ")}
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  {/* dotted corner like the reference */}
                  <div className="absolute top-2 left-2 grid grid-cols-3 gap-1 opacity-30">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <span key={i} className="h-[3px] w-[3px] rounded-full bg-slate-400/70" />
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {/* circular icon coin */}
                    <div className="relative shrink-0">
                      <div className={`h-14 w-14 md:h-16 md:w-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow`}>
                        <span className="text-2xl md:text-3xl">{item.icon}</span>
                      </div>
                      <span className="absolute -top-2 -right-2 text-lg md:text-xl">{item.emoji}</span>
                    </div>

                    {/* text (unchanged) */}
                    <div className="min-w-0">
                      <h3 className="font-heading text-base md:text-lg font-bold leading-tight">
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

          {/* RIGHT: large image panel */}
          <div
            className={[
              "relative rounded-[18px] overflow-hidden min-h-[340px] md:min-h-[520px] bg-white shadow-xl",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
              "transition-all duration-700 delay-150",
            ].join(" ")}
          >
            <img
              src="/assets/facilities.jpg"
              alt="Facilities"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
            />
            {/* soft gradient overlay to match reference feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};
