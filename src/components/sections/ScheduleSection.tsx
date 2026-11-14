import { Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import React from "react";

export const ScheduleSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const scheduleItems = [
    {
      time: "9:30 AM",
      title: "Starting the Day with Smiles",
      description:
        "Circle time, greetings, settling in with morning songs and activities",
      tone: {
        bg: "bg-yellow-100",
        ribbon: "bg-[#ffd54f]",
        text: "text-yellow-900",
        shadow: "shadow-yellow-300/50",
      },
      img: "/Day-at-JOIS.png",
    },
    {
      time: "10:45 - 11:10 AM",
      title: "Quick Bites Break",
      description: "Light snacks to recharge little learners",
      tone: {
        bg: "bg-rose-100",
        ribbon: "bg-[#ffb3c1]",
        text: "text-rose-900",
        shadow: "shadow-rose-300/50",
      },
      img: "/JOIS-Quick-Bite.png",
    },
    {
      time: "12:30 PM",
      title: "Wrap-up Time (Toddlers & Pre-KG)",
      description: "Storytime, reflection, and getting ready to go home",
      tone: {
        bg: "bg-blue-100",
        ribbon: "bg-[#90caf9]",
        text: "text-blue-900",
        shadow: "shadow-blue-300/50",
      },
      img: "/004.png",
    },
    {
      time: "12:30 PM",
      title: "Lunch Time (KG 1 & KG 2)",
      description:
        "Nutritious meals shared together in a happy, social setting",
      tone: {
        bg: "bg-green-100",
        ribbon: "bg-[#a5d6a7]",
        text: "text-green-900",
        shadow: "shadow-green-300/50",
      },
      img: "/JOIS-Lunch-Time.png",
    },
    {
      time: "2:00 PM",
      title: "Time to Head Home",
      description:
        "Saying goodbye, heading home with smiles and stories to share",
      tone: {
        bg: "bg-pink-100",
        ribbon: "bg-[#f48fb1]",
        text: "text-pink-900",
        shadow: "shadow-pink-300/50",
      },
      img: "/005.png",
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="schedule"
      className="relative w-full bg-gradient-to-br from-background via-muted/30 to-background px-6 lg:px-20 py-20 overflow-hidden"
    >
      {/* Header */}
      <div className="text-center mb-14">
        <Clock className="w-12 h-12 mx-auto mb-4 text-jois-pink" />
        <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-3 text-gray-900">
          A Day at JOIS Preschool
        </h2>
        <p className="font-body text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
          Every day is filled with joy, learning, and discovery
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
        {scheduleItems.map((item, idx) => (
          <div
            key={idx}
            className={`relative flex flex-col justify-center overflow-hidden rounded-3xl ${item.tone.bg} ${item.tone.text} ${item.tone.shadow} shadow-xl transition-all duration-500 hover:scale-[1.02]`}
            style={{ minHeight: "260px" }}
          >
            {/* Background image — ONLY XL (>=1280px) */}
            <div className="absolute inset-0 hidden xl:block">
              <img
                src={item.img}
                alt=""
                className="w-full h-full object-cover object-left brightness-110 contrast-110"
                loading={idx > 1 ? "lazy" : "eager"}
              />
              <div className="absolute inset-y-0 left-0 w-[60%] bg-gradient-to-r from-white/95 via-white/85 to-transparent" />
            </div>

            {/* Text Content */}
            <div
              className={`relative z-10 p-7 sm:p-8 lg:p-10 max-w-full xl:max-w-[60%] transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              {/* Title Ribbon */}
              <div className="inline-block mb-4">
                <div
                  className={`relative ${item.tone.ribbon} text-gray-900 font-extrabold text-lg sm:text-xl lg:text-2xl rounded-2xl pl-5 pr-6 py-3`}
                >
                  {item.title}
                </div>
              </div>

              {/* Time */}
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center justify-center h-9 px-4 rounded-full bg-white/90 text-gray-900 text-sm font-semibold shadow-sm">
                  {item.time}
                </span>
              </div>

              {/* Description */}
              <p className="text-[15px] sm:text-base lg:text-lg font-body leading-relaxed text-gray-800">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative image — ONLY XL (>=1280px) */}
      <img
        src={`${import.meta.env?.BASE_URL ?? "/"}6.png`}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none select-none absolute hidden xl:block left-[-20px] bottom-[-8px] w-72 drop-shadow-xl
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
        `}
      />
    </section>
  );
};

export default ScheduleSection;
