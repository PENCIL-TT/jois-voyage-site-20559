import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Reusable, simple animal "shape" built with CSS + tiny SVG face
type Animal =
  | "panda"
  | "cat"
  | "mouse"
  | "frog"
  | "dog"
  | "pandaDark";

type Slot = { title: string; time: string; accent?: string };

const faces: Record<Animal, React.ReactNode> = {
  panda: (
    <svg viewBox="0 0 120 80" className="w-24 h-16">
      <circle cx="40" cy="28" r="10" fill="#2B2B2B" />
      <circle cx="80" cy="28" r="10" fill="#2B2B2B" />
      <circle cx="60" cy="48" r="26" fill="#fff" />
      <circle cx="50" cy="42" r="6" fill="#222" />
      <circle cx="70" cy="42" r="6" fill="#222" />
      <circle cx="60" cy="54" r="5" fill="#ff6b7a" />
    </svg>
  ),
  pandaDark: (
    <svg viewBox="0 0 120 80" className="w-24 h-16">
      <circle cx="40" cy="28" r="10" fill="#2B2B2B" />
      <circle cx="80" cy="28" r="10" fill="#2B2B2B" />
      <circle cx="60" cy="48" r="26" fill="#fff" />
      <circle cx="50" cy="42" r="6" fill="#222" />
      <circle cx="70" cy="42" r="6" fill="#222" />
      <circle cx="60" cy="54" r="5" fill="#7aa7ff" />
    </svg>
  ),
  cat: (
    <svg viewBox="0 0 120 80" className="w-24 h-16">
      <polygon points="25,18 40,2 55,18" fill="#ffd984" />
      <polygon points="65,18 80,2 95,18" fill="#ffa24a" />
      <ellipse cx="60" cy="50" rx="30" ry="24" fill="#ffe3a9" />
      <circle cx="50" cy="46" r="5" fill="#222" />
      <circle cx="70" cy="46" r="5" fill="#222" />
      <circle cx="60" cy="54" r="3" fill="#222" />
    </svg>
  ),
  mouse: (
    <svg viewBox="0 0 120 80" className="w-24 h-16">
      <circle cx="40" cy="20" r="14" fill="#f3d8ff" />
      <circle cx="80" cy="20" r="14" fill="#f3d8ff" />
      <ellipse cx="60" cy="48" rx="30" ry="24" fill="#e9ecf4" />
      <circle cx="50" cy="44" r="5" fill="#222" />
      <circle cx="70" cy="44" r="5" fill="#222" />
      <rect x="57" y="50" width="6" height="6" rx="1.5" fill="#222" />
    </svg>
  ),
  frog: (
    <svg viewBox="0 0 120 80" className="w-24 h-16">
      <circle cx="40" cy="22" r="12" fill="#7cecc1" />
      <circle cx="80" cy="22" r="12" fill="#7cecc1" />
      <ellipse cx="60" cy="50" rx="32" ry="24" fill="#55d8a8" />
      <circle cx="40" cy="22" r="5" fill="#222" />
      <circle cx="80" cy="22" r="5" fill="#222" />
      <path d="M45 56 Q60 64 75 56" stroke="#222" strokeWidth="3" fill="none" />
    </svg>
  ),
  dog: (
    <svg viewBox="0 0 120 80" className="w-24 h-16">
      <polygon points="30,22 18,10 38,8" fill="#b9805a" />
      <polygon points="90,22 102,10 82,8" fill="#b9805a" />
      <ellipse cx="60" cy="50" rx="30" ry="24" fill="#f0c7a0" />
      <circle cx="50" cy="46" r="5" fill="#222" />
      <circle cx="70" cy="46" r="5" fill="#222" />
      <circle cx="60" cy="54" r="4" fill="#8b5e3c" />
    </svg>
  ),
};

const animalShell = (a: Animal) => {
  // background & ring palette per animal
  const map: Record<
    Animal,
    { body: string; ring: string; badge: string; dot: string }
  > = {
    panda: {
      body: "from-[#e9f6ff] to-[#dff2ff]",
      ring: "ring-white/70",
      badge: "bg-white text-[#6e7df0]",
      dot: "bg-[#6e7df0]",
    },
    pandaDark: {
      body: "from-[#e9f6ff] to-[#dff2ff]",
      ring: "ring-white/70",
      badge: "bg-white text-[#6e7df0]",
      dot: "bg-[#6e7df0]",
    },
    cat: {
      body: "from-[#fff1c8] to-[#ffe6b0]",
      ring: "ring-white/70",
      badge: "bg-white text-[#ff9c36]",
      dot: "bg-[#ff9c36]",
    },
    mouse: {
      body: "from-[#f3f5fb] to-[#e8ecf8]",
      ring: "ring-white/70",
      badge: "bg-white text-[#7f86ff]",
      dot: "bg-[#7f86ff]",
    },
    frog: {
      body: "from-[#d5ffee] to-[#b9f6db]",
      ring: "ring-white/70",
      badge: "bg-white text-[#21b881]",
      dot: "bg-[#21b881]",
    },
    dog: {
      body: "from-[#ffe6cc] to-[#ffd9b0]",
      ring: "ring-white/70",
      badge: "bg-white text-[#e28a3a]",
      dot: "bg-[#e28a3a]",
    },
  };
  return map[a];
};

const AnimalCard: React.FC<{
  animal: Animal;
  day: string;
  slots: Slot[];
  delay?: number;
}> = ({ animal, day, slots, delay = 0 }) => {
  const skin = animalShell(animal);
  return (
    <div
      className="relative"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* ears / arms as simple blobs */}
      <div className="absolute -left-3 top-10 h-10 w-6 rounded-full bg-black/10" />
      <div className="absolute -right-3 top-10 h-10 w-6 rounded-full bg-black/10" />

      <div
        className={[
          "relative mx-auto flex w-full max-w-[280px] flex-col items-center rounded-[36px] p-4 sm:p-5",
          "bg-gradient-to-b shadow-lg ring-8",
          skin.body,
          skin.ring,
          "animate-[fadeInUp_700ms_ease_forwards] opacity-0 translate-y-6",
        ].join(" ")}
      >
        {/* Face */}
        <div className="mt-2">{faces[animal]}</div>

        {/* Day badge */}
        <div
          className={[
            "px-4 py-1 rounded-full font-semibold tracking-wide text-sm -mt-1 shadow",
            skin.badge,
          ].join(" ")}
        >
          {day}
        </div>

        {/* Inner white card */}
        <div className="mt-3 w-full rounded-2xl bg-white/90 p-4 text-center shadow-sm">
          {slots.map((s, i) => (
            <div key={i} className="mb-3 last:mb-0">
              <div
                className={[
                  "text-sm font-extrabold",
                  s.accent ?? "text-[#21b881]",
                ].join(" ")}
              >
                {s.title}
              </div>
              <div className="text-xs text-neutral-600 mt-1">{s.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DaycareSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  // You can tweak titles/times per card here
  const template: Slot[] = [
    { title: "Painting", time: "07:30am - 08:30am", accent: "text-[#39b54a]" },
    { title: "English", time: "07:30am - 08:30am", accent: "text-[#5a3dc8]" },
    { title: "Power Fitness", time: "07:30am - 08:30am", accent: "text-[#e2362c]" },
  ];

  const cards = [
    { animal: "panda" as Animal, day: "Saturday", slots: template },
    { animal: "cat" as Animal, day: "Tuesday", slots: template },
    { animal: "mouse" as Animal, day: "Wednesday", slots: template },
    { animal: "frog" as Animal, day: "Thursday", slots: template },
    { animal: "dog" as Animal, day: "Friday", slots: template },
    { animal: "pandaDark" as Animal, day: "Saturday", slots: template },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="daycare"
      className="w-full min-h-screen scroll-mt-24 flex items-center justify-center bg-[#fcf3e7] p-6 lg:p-12"
    >
      <div
        className={[
          "max-w-7xl w-full",
          isVisible ? "opacity-100" : "opacity-0 translate-y-6",
          "transition-all duration-700",
        ].join(" ")}
      >
        <h2 className="text-center font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-10">
          Weekly Activities
        </h2>

        {/* Grid of animal day cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {cards.map((c, i) => (
            <AnimalCard
              key={i}
              animal={c.animal}
              day={c.day}
              slots={c.slots}
              delay={i * 80}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/* small fade-in keyframes (Tailwind doesn't include this one by default) */
/* Add once in your global.css if not already present:
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(1.5rem); }
  to { opacity: 1; transform: translateY(0); }
}
*/
