import { Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import React from "react";

export const ScheduleSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const scheduleItems = [
    {
      time: "9:00 AM",
      title: "Starting the Day with Smiles",
      description:
        "Circle time, greetings, settling in with morning songs and activities",
      character: "🟡",
      characterName: "Sunny Minion",
      tone: {
        bg: "bg-yellow-100",
        ribbon: "bg-[#ffd54f]",
        text: "text-yellow-900",
        shadow: "shadow-yellow-300/50",
      },
      img: "/001.png",
    },
    {
      time: "10:45 - 11:10 AM",
      title: "Quick Bites Break",
      description: "Light snacks to recharge little learners",
      character: "🐭",
      characterName: "Jerry Mouse",
      tone: {
        bg: "bg-rose-100",
        ribbon: "bg-[#ffb3c1]",
        text: "text-rose-900",
        shadow: "shadow-rose-300/50",
      },
      img: "/002.png",
    },
    {
      time: "12:30 PM",
      title: "Wrap-up Time (Toddlers & Pre-KG)",
      description: "Storytime, reflection, and getting ready to go home",
      character: "🐱",
      characterName: "Tom Cat",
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
      character: "🐸",
      characterName: "Kermit Frog",
      tone: {
        bg: "bg-green-100",
        ribbon: "bg-[#a5d6a7]",
        text: "text-green-900",
        shadow: "shadow-green-300/50",
      },
      img: "/003.png",
    },
    {
      time: "2:00 PM",
      title: "Time to Head Home",
      description:
        "Saying goodbye, heading home with smiles and stories to share",
      character: "🐶",
      characterName: "Snoopy Dog",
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
            style={{ minHeight: "280px" }}
          >
            {/* === Mobile image: small, pinned bottom-right === */}
            <div className="absolute inset-0 md:hidden">
              {/* narrow left gradient for clean text area */}
              <div className="absolute inset-y-0 left-0 w-[75%] bg-gradient-to-r from-white/96 via-white/90 to-white/0" />
              <img
                src={item.img}
                alt=""
                className="absolute bottom-2 right-2 w-24 h-24 xs:w-28 xs:h-28 sm:w-32 sm:h-32 object-contain drop-shadow-lg z-20"
                loading={idx > 1 ? "lazy" : "eager"}
              />
            </div>

            {/* === Tablet/Desktop background image variant === */}
            <div className="absolute inset-0 hidden md:block">
              <img
                src={item.img}
                alt=""
                className="w-full h-full object-cover object-center brightness-110 contrast-110"
                loading={idx > 1 ? "lazy" : "eager"}
              />
              <div className="absolute inset-y-0 left-0 w-[64%] lg:w-[60%] bg-gradient-to-r from-white/95 via-white/85 to-transparent" />
            </div>

            {/* Text Content */}
            <div
              className={`relative z-10 p-7 sm:p-8 lg:p-10 max-w-[85%] sm:max-w-[75%] md:max-w-[70%] lg:max-w-[64%] transition-all duration-700 ${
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

              {/* Info Row */}
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center justify-center h-9 px-4 rounded-full bg-white/90 backdrop-blur text-gray-900 text-sm font-semibold shadow-sm">
                  <span className="text-lg mr-1.5">{item.character}</span>
                  {item.time}
                </span>
                <span className="inline-flex items-center justify-center h-9 px-4 rounded-full bg-white/90 backdrop-blur text-gray-800 text-xs lg:text-sm font-bold">
                  {item.characterName}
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

      {/* Decorative Image — desktop only (hidden on mobile & tablet) */}
      <img
        src={`${import.meta.env?.BASE_URL ?? "/"}6.png`}
        alt="Decorative character"
        aria-hidden="true"
        className={`pointer-events-none select-none absolute hidden lg:block left-[-12px] bottom-[-8px] w-40 md:w-56 lg:w-64 xl:w-72 drop-shadow-xl
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
        `}
        style={{
          animation:
            "joisFloat 6.5s ease-in-out infinite, joisTilt 9s ease-in-out infinite",
          transformOrigin: "60% 90%",
          zIndex: 5,
          transition: "opacity 600ms ease, transform 600ms ease",
          transform: "scaleX(-1)",
        }}
      />

      {/* Keyframes */}
      <style>{`
        @keyframes joisFloat {
          0%   { transform: translateY(0px); }
          25%  { transform: translateY(-8px); }
          50%  { transform: translateY(0px); }
          75%  { transform: translateY(-5px); }
          100% { transform: translateY(0px); }
        }
        @keyframes joisTilt {
          0%   { rotate: -2deg; }
          20%  { rotate: 1.2deg; }
          40%  { rotate: -1deg; }
          60%  { rotate: 1.6deg; }
          80%  { rotate: -0.6deg; }
          100% { rotate: -2deg; }
        }
      `}</style>
    </section>
  );
};

export default ScheduleSection;
