import { Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const ScheduleSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const scheduleItems = [
    {
      day: "9:00 AM",
      title: "Starting the Day",
      activities: [
        { name: "Circle Time & Greetings", color: "text-green-600" },
        { name: "Morning Songs", color: "text-purple-600" },
        { name: "Settling Activities", color: "text-orange-600" },
      ],
      bgColor: "from-blue-100 via-blue-50 to-blue-100",
      borderColor: "border-blue-300",
    },
    {
      day: "10:45 AM",
      title: "Snack Break",
      activities: [
        { name: "Light Snacks", color: "text-green-600" },
        { name: "Recharge Time", color: "text-orange-600" },
        { name: "Social Chat", color: "text-purple-600" },
      ],
      bgColor: "from-yellow-100 via-yellow-50 to-yellow-100",
      borderColor: "border-yellow-300",
    },
    {
      day: "12:30 PM",
      title: "Wrap-up (Toddlers)",
      activities: [
        { name: "Storytime", color: "text-purple-600" },
        { name: "Reflection", color: "text-green-600" },
        { name: "Ready to Go Home", color: "text-orange-600" },
      ],
      bgColor: "from-purple-100 via-purple-50 to-purple-100",
      borderColor: "border-purple-300",
    },
    {
      day: "12:30 PM",
      title: "Lunch (KG 1 & 2)",
      activities: [
        { name: "Nutritious Meals", color: "text-purple-600" },
        { name: "Social Setting", color: "text-green-600" },
        { name: "Happy Eating", color: "text-orange-600" },
      ],
      bgColor: "from-teal-100 via-teal-50 to-teal-100",
      borderColor: "border-teal-300",
    },
    {
      day: "2:00 PM",
      title: "Home Time",
      activities: [
        { name: "Goodbye Songs", color: "text-green-600" },
        { name: "Share Stories", color: "text-orange-600" },
        { name: "Head Home Happy", color: "text-purple-600" },
      ],
      bgColor: "from-pink-100 via-pink-50 to-pink-100",
      borderColor: "border-pink-300",
    },
    {
      day: "Saturday",
      title: "Fun Day",
      activities: [
        { name: "Special Activities", color: "text-green-600" },
        { name: "Creative Play", color: "text-orange-600" },
        { name: "Extra Fun", color: "text-purple-600" },
      ],
      bgColor: "from-blue-100 via-blue-50 to-blue-100",
      borderColor: "border-blue-300",
    },
  ];

  // Animal character SVG paths
  const animals = [
    // Panda
    `M160 60 Q140 40 120 60 Q100 40 80 60 L80 80 Q60 80 60 100 L60 160 Q60 180 80 180 L120 180 Q140 180 140 160 L140 100 Q140 80 120 80 L120 60 Z M85 100 A8 8 0 1 1 85 116 A8 8 0 1 1 85 100 M115 100 A8 8 0 1 1 115 116 A8 8 0 1 1 115 100 M100 120 Q95 125 100 130 Q105 125 100 120`,
    // Cat
    `M100 40 L80 70 L60 60 L60 180 L140 180 L140 60 L120 70 L100 40 Z M75 90 A8 8 0 1 1 75 106 A8 8 0 1 1 75 90 M125 90 A8 8 0 1 1 125 106 A8 8 0 1 1 125 90 M100 110 Q95 115 100 120 Q105 115 100 110`,
    // Mouse
    `M100 50 Q80 50 70 70 L40 60 Q30 60 30 70 L30 90 Q30 100 40 100 L70 90 L70 180 L130 180 L130 90 L160 100 Q170 100 170 90 L170 70 Q170 60 160 60 L130 70 Q120 50 100 50 Z M85 85 A6 6 0 1 1 85 97 A6 6 0 1 1 85 85 M115 85 A6 6 0 1 1 115 97 A6 6 0 1 1 115 85`,
    // Frog
    `M100 60 Q70 60 60 90 L40 80 Q30 85 35 95 Q40 105 50 100 L60 95 L60 180 L140 180 L140 95 L150 100 Q160 105 165 95 Q170 85 160 80 L140 90 Q130 60 100 60 Z M85 90 A8 8 0 1 1 85 106 A8 8 0 1 1 85 90 M115 90 A8 8 0 1 1 115 106 A8 8 0 1 1 115 90 M100 115 Q90 120 85 125 Q90 130 100 128 Q110 130 115 125 Q110 120 100 115`,
    // Dog
    `M85 50 L75 70 L60 60 L60 180 L140 180 L140 60 L125 70 L115 50 Q100 55 85 50 Z M80 90 A8 8 0 1 1 80 106 A8 8 0 1 1 80 90 M120 90 A8 8 0 1 1 120 106 A8 8 0 1 1 120 90 M100 110 L90 120 Q90 125 95 128 L100 125 L105 128 Q110 125 110 120 L100 110`,
    // Panda (repeat)
    `M160 60 Q140 40 120 60 Q100 40 80 60 L80 80 Q60 80 60 100 L60 160 Q60 180 80 180 L120 180 Q140 180 140 160 L140 100 Q140 80 120 80 L120 60 Z M85 100 A8 8 0 1 1 85 116 A8 8 0 1 1 85 100 M115 100 A8 8 0 1 1 115 116 A8 8 0 1 1 115 100 M100 120 Q95 125 100 130 Q105 125 100 120`,
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="schedule"
      className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50 p-6 lg:p-16 py-20"
    >
      {/* Header */}
      <div className="text-center mb-12 lg:mb-16">
        <Clock className="w-12 h-12 lg:w-16 lg:h-16 mx-auto mb-4 text-jois-pink animate-pulse" />
        <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-4 text-foreground">
          A Day at JOIS Preschool
        </h2>
        <p className="font-body text-base lg:text-xl text-foreground/70">
          Every day is filled with joy, learning, and discovery
        </p>
      </div>

      {/* Animal Schedule Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {scheduleItems.map((item, index) => (
          <div
            key={index}
            className={`relative ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            } transition-all duration-500`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {/* Animal Character */}
            <div className={`relative bg-gradient-to-br ${item.bgColor} rounded-[3rem] p-8 pt-16 pb-20 border-4 ${item.borderColor} shadow-lg hover:scale-105 transition-transform duration-300`}>
              {/* Cute Animal Head */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-24">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
                  <path
                    d={animals[index]}
                    fill="currentColor"
                    className={
                      index === 0 || index === 5
                        ? "text-gray-800"
                        : index === 1
                        ? "text-orange-400"
                        : index === 2
                        ? "text-gray-300"
                        : index === 3
                        ? "text-teal-400"
                        : "text-amber-600"
                    }
                  />
                  {/* Eyes */}
                  <circle cx="85" cy={index === 2 ? "85" : index === 3 ? "95" : "100"} r="5" fill="#1a1a1a" />
                  <circle cx="115" cy={index === 2 ? "85" : index === 3 ? "95" : "100"} r="5" fill="#1a1a1a" />
                  {/* Smile */}
                  <path
                    d={`M85 ${index === 3 ? "115" : "120"} Q100 ${index === 3 ? "125" : "130"} 115 ${index === 3 ? "115" : "120"}`}
                    stroke="#1a1a1a"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Day Badge */}
              <div className="bg-white rounded-full px-4 py-2 mb-4 text-center shadow-md">
                <h3 className="font-heading text-lg lg:text-xl font-bold text-blue-600">
                  {item.day}
                </h3>
              </div>

              {/* Title */}
              <h4 className="font-heading text-base lg:text-lg font-semibold text-center mb-4 text-gray-800">
                {item.title}
              </h4>

              {/* Activities */}
              <div className="space-y-3">
                {item.activities.map((activity, actIndex) => (
                  <div key={actIndex} className="text-center">
                    <p className={`font-heading text-sm lg:text-base font-semibold ${activity.color}`}>
                      {activity.name}
                    </p>
                    <p className="font-body text-xs text-gray-600">
                      07:30am - 08:30am
                    </p>
                  </div>
                ))}
              </div>

              {/* Cute Feet */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-8">
                <div className={`w-8 h-10 bg-gradient-to-br ${item.bgColor} rounded-full border-4 ${item.borderColor}`} />
                <div className={`w-8 h-10 bg-gradient-to-br ${item.bgColor} rounded-full border-4 ${item.borderColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScheduleSection;
