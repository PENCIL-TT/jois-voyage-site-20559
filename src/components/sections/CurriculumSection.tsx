import { Card } from "@/components/ui/card";
import { useState, useEffect, useRef } from "react";

export const CurriculumSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => e.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );
    if (ref.current) ob.observe(ref.current);
    return () => ref.current && ob.unobserve(ref.current);
  }, []);

  // ✅ original content (unchanged)
  const highlights = [
    { title: "Language & Communication", color: "from-pink-400 to-rose-500", icon: "💬", emoji: "🗣️", description: "Express, listen, and connect" },
    { title: "Physical Development", color: "from-amber-400 to-orange-500", icon: "⚽", emoji: "🤸", description: "Move, play, and grow strong" },
    { title: "Literacy & Reading", color: "from-emerald-400 to-teal-500", icon: "📚", emoji: "📖", description: "Discover stories and words" },
    { title: "Mathematical Thinking", color: "from-blue-400 to-indigo-500", icon: "🔢", emoji: "🧮", description: "Count, solve, and explore" },
    { title: "Understanding the World", color: "from-purple-400 to-pink-500", icon: "🌍", emoji: "🔬", description: "Question, discover, wonder" },
    { title: "Creative Arts", color: "from-yellow-400 to-amber-500", icon: "🎨", emoji: "🖌️", description: "Imagine, create, express" },
    { title: "Social-Emotional Growth", color: "from-rose-400 to-red-500", icon: "❤️", emoji: "🤗", description: "Feel, share, and care" },
  ];

  // helper: one card (no text change)
  const CardItem = ({
    item,
    i,
  }: {
    item: (typeof highlights)[number];
    i: number;
  }) => (
    <Card
      className={[
        "relative bg-white text-slate-900 rounded-xl md:rounded-2xl p-4 md:p-5",
        "shadow-md hover:shadow-xl border-0 transition-all duration-300 hover:-translate-y-1",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
      ].join(" ")}
      style={{ transitionDelay: `${i * 60}ms` }}
    >
      <div className="absolute top-2 left-2 grid grid-cols-3 gap-1 opacity-30">
        {Array.from({ length: 9 }).map((_, dot) => (
          <span key={dot} className="h-[3px] w-[3px] rounded-full bg-slate-400/70" />
        ))}
      </div>

      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          <div
            className={`h-14 w-14 md:h-16 md:w-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow`}
          >
            <span className="text-2xl md:text-3xl">{item.icon}</span>
          </div>
          <span className="absolute -top-2 -right-2 text-lg md:text-xl">{item.emoji}</span>
        </div>

        <div className="min-w-0">
          <h3 className="font-heading text-base md:text-lg font-bold leading-snug whitespace-normal break-words hyphens-auto">
            {item.title}
          </h3>
          <p className="text-xs md:text-sm text-slate-600 mt-1 whitespace-normal break-words">
            {item.description}
          </p>
        </div>
      </div>
    </Card>
  );

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="curriculum"
      className="relative w-full scroll-mt-24 bg-[#fbf4ea] dark:bg-slate-900"
    >
      <div className="mx-auto max-w-[1400px] px-3 sm:px-4 md:px-6 xl:px-10 py-6 md:py-10">
        {/* tighter outer gutters & equal-height columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
          {/* LEFT — bigger, packed with cards */}
          <div className="lg:col-span-8">
            <div
              className={[
                "h-full relative overflow-hidden rounded-[18px] p-4 sm:p-6 md:p-8",
                "bg-gradient-to-br from-[#d1382f] via-[#d74437] to-[#e25a45] text-white shadow-xl",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
                "transition-all duration-700",
              ].join(" ")}
            >
              {/* header block */}
              <div className="relative z-10 mb-4 md:mb-6">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/15 ring-1 ring-white/20 shadow">
                    <span className="text-2xl md:text-3xl">🎓</span>
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight">
                      Our Curriculum
                    </h2>
                    <p className="font-body text-xs sm:text-sm md:text-base text-white/85 mt-0.5">
                      Seven essential areas of learning designed to nurture confident, curious, and capable young minds
                    </p>
                  </div>
                </div>
              </div>

              {/* grid that auto-fills width & height nicely */}
              <div
                className={[
                  "relative z-10 grid gap-3 sm:gap-4 md:gap-5",
                  "[grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]",
                ].join(" ")}
              >
                {highlights.map((item, i) => (
                  <CardItem key={`${item.title}-${i}`} item={item} i={i} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — smaller, also filled with cards to remove blank space */}
          <div className="lg:col-span-4">
            <div
              className={[
                "h-full relative rounded-[18px] overflow-hidden bg-white shadow-xl p-4 sm:p-5 md:p-6",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
                "transition-all duration-700 delay-100",
              ].join(" ")}
            >
              <div
                className={[
                  "grid gap-3 sm:gap-4",
                  // two equal columns on large screens to tightly fill the panel
                  "grid-cols-2",
                ].join(" ")}
              >
                {/**
                 * Reuse the same content to *fill* the right panel (no new text).
                 * If you want fewer, change .slice(0, X).
                 */}
                {highlights
                  .concat(highlights) // duplicate to ensure enough boxes to fill height
                  .slice(0, 8) // keep the panel dense but not too long
                  .map((item, i) => (
                    <CardItem key={`right-${item.title}-${i}`} item={item} i={i} />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
