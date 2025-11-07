import React from "react";
import { Card } from "@/components/ui/card";
import { Users, Anchor, BookOpen, Palette } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ITEMS = [
  {
    num: "01",
    title: "Student-Centric",
    text:
      "Every child's unique journey is honored and celebrated through personalized learning experiences.",
    icon: <Users className="w-10 h-10 text-[#ff4d30]" />,
  },
  {
    num: "02",
    title: "Holistic",
    text:
      "We nurture the whole child—mind, body, and spirit—through comprehensive developmental support.",
    icon: <Anchor className="w-10 h-10 text-[#ff4d30]" />,
  },
  {
    num: "03",
    title: "Inquiry-Based",
    text:
      "Curiosity drives learning as children explore, question, and discover through guided investigation.",
    icon: <BookOpen className="w-10 h-10 text-[#ff4d30]" />,
  },
  {
    num: "04",
    title: "Play-Based",
    text:
      "Learning through play fosters creativity, problem-solving, and social-emotional development.",
    icon: <Palette className="w-10 h-10 text-[#ff4d30]" />,
  },
];

export const ServicesSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="services"
      className="relative z-10 -mt-14 lg:-mt-24 bg-white rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.15)]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-14 pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, idx) => (
            <Card
              key={item.title}
              className={`rounded-2xl bg-[#f5f7fb] border-0 p-7 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="relative w-14 h-14 rounded-full bg-white shadow flex items-center justify-center mb-4 ring-1 ring-black/5">
                <div className="absolute inset-0 rounded-full ring-4 ring-[#ff4d30]/20" />
                <div className="text-[#ff4d30]">{item.icon}</div>
              </div>
              <div className="text-xs font-bold text-gray-400 mb-2">#{item.num}</div>
              <h3 className="text-[17px] font-extrabold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
