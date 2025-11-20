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
    img: "/play-based-learning.jpg",
  },
];

export const ShipSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="ship"
      className="relative w-full bg-background px-4 md:px-6 xl:px-10 py-10 overflow-hidden"
    >
      {/* Decorative floating shapes */}
      <FloatingObjects />

      {/* Right-corner decorative image — desktop only */}
      <img
        src="/two-child.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={[
          "pointer-events-none select-none hidden lg:block",
          "absolute right-4 bottom-4",
          "w-32 md:w-40 lg:w-[200px] xl:w-[240px]",
          "drop-shadow-md",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          "transition-all duration-1000 ease-out twc-float-slow",
        ].join(" ")}
      />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* MOBILE: 1 col, TABLET: 2 col, DESKTOP: 4 col */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, idx) => (
            <Tile key={item.title} item={item} idx={idx} visible={isVisible} />
          ))}
        </div>

        <div className="mt-10 text-center max-w-2xl mx-auto px-4">
          <p className="text-[14px] md:text-lg text-foreground/80 italic leading-relaxed">
            We believe children learn best when they feel supported, heard, and
            free to explore.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes twc-float-slow {
          0% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
          100% { transform: translateY(0); }
        }
        .twc-float-slow {
          animation: twc-float-slow 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

function Tile({
  item,
  idx,
  visible,
}: {
  item: Item;
  idx: number;
  visible: boolean;
}) {
  return (
    <article className="relative group">
      <div className="mb-2 select-none font-heading text-[32px] md:text-[44px] font-extrabold tracking-tight text-[#6f2324]">
        {item.num}
      </div>

      <Card
        className={[
          "overflow-hidden rounded-xl shadow-md bg-card",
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
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/25">
            {item.icon}
          </div>
        </div>
      </Card>

      <div className="mt-4 space-y-1">
        <h3 className="font-heading text-xl md:text-2xl font-extrabold text-foreground">
          {item.title}
        </h3>
        <p className="text-[14px] md:text-base text-foreground/80 leading-relaxed">
          {item.text}
        </p>
      </div>
    </article>
  );
}

export default ShipSection;
