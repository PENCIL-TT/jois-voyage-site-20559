// src/components/sections/ShipSection.tsx
import React from "react";
import { Card } from "@/components/ui/card";
import { Users, Anchor, BookOpen, Palette } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FloatingObjects } from "./FloatingObjects";

type Item = {
  num: string;
  title: string;
  text: string;
  icon: React.ReactNode;
  img: string;
};

const ITEMS: Item[] = [
  {
    num: "01",
    title: "Student-Centric",
    text:
      "Every child's unique journey is honored and celebrated through personalized learning experiences.",
    icon: <Users className="w-14 h-14 md:w-16 md:h-16 text-white" />,
    img: "/1.jpg",
  },
  {
    num: "02",
    title: "Holistic",
    text:
      "We nurture the whole child—mind, body, and spirit—through comprehensive developmental support.",
    icon: <Anchor className="w-14 h-14 md:w-16 md:h-16 text-white" />,
    img: "/2.png",
  },
  {
    num: "03",
    title: "Inquiry-Based",
    text:
      "Curiosity drives learning as children explore, question, and discover through guided investigation.",
    icon: <BookOpen className="w-14 h-14 md:w-16 md:h-16 text-white" />,
    img: "/3.png",
  },
  {
    num: "04",
    title: "Play-Based",
    text:
      "Learning through play fosters creativity, problem-solving, and social-emotional development.",
    icon: <Palette className="w-14 h-14 md:w-16 md:h-16 text-white" />,
    img: "/assets/tiles/play.jpg",
  },
];

export const ShipSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="ship"
      className="relative w-full bg-background px-4 md:px-6 xl:px-10 py-6 md:py-8 overflow-hidden"
    >
      {/* Decorative floating shapes */}
      <FloatingObjects />

      {/* Right-corner decorative image (slightly smaller now) */}
      <img
        src="/two-child.webp"
        alt="Decorative children illustration"
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={[
          "pointer-events-none select-none",
          "absolute right-0 bottom-0",
          // ⬇️ slightly smaller size for better proportion
          "w-32 sm:w-44 md:w-60 lg:w-[280px] xl:w-[320px]",
          "drop-shadow-xl opacity-90",
          "z-0",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          "transition-all duration-1000 ease-out",
          "twc-float-slow",
        ].join(" ")}
      />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Tiles */}
        <div className="grid grid-flow-col auto-cols-[86%] gap-8 overflow-x-auto pb-4 md:auto-cols-[60%] lg:grid-flow-row lg:auto-cols-auto lg:grid lg:grid-cols-4 lg:gap-10 lg:overflow-visible lg:pb-0">
          {ITEMS.map((item, idx) => (
            <Tile key={item.title} item={item} idx={idx} visible={isVisible} />
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-10 text-center max-w-3xl mx-auto">
          <p className="text-[16px] md:text-lg text-foreground/80 italic leading-relaxed">
            We believe children learn best when they feel supported, heard, and free to explore.
          </p>
        </div>
      </div>

      {/* Floating animation keyframes */}
      <style>{`
        @keyframes twc-float-slow {
          0% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0); }
        }
        .twc-float-slow {
          animation: twc-float-slow 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

function Tile({ item, idx, visible }: { item: Item; idx: number; visible: boolean }) {
  return (
    <article className="relative group">
      <div className="mb-3 select-none font-heading text-[44px] md:text-[52px] font-extrabold tracking-tight text-[#6f2324]">
        {item.num}
      </div>

      <Card
        className={[
          "overflow-hidden rounded-md shadow-sm",
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          "transition duration-300",
        ].join(" ")}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={item.img}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading={idx > 1 ? "lazy" : "eager"}
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/20">
            {item.icon}
          </div>
        </div>
      </Card>

      <div className="mt-5 space-y-2">
        <h3 className="font-heading text-2xl md:text-[26px] font-extrabold tracking-tight text-foreground">
          {item.title}
        </h3>
        <p className="text-[15px] md:text-base text-foreground/80">{item.text}</p>
      </div>
    </article>
  );
}

export default ShipSection;
