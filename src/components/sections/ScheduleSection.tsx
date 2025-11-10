import { Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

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
      bgGradient: "from-yellow-300 via-yellow-400 to-yellow-500",
    },
    {
      time: "10:45 - 11:10 AM",
      title: "Quick Bites Break",
      <span>
       <span>
      description: "Light snacks to recharge little learners",
    <\span>
       <\span>
      character: "🐭",
      characterName: "Jerry Mouse",
      bgGradient: "from-amber-300 via-amber-400 to-orange-400",
    },
    {
      time: "12:30 PM",
      title: "Wrap-up Time (Toddlers & Pre-KG)",
      description: "Storytime, reflection, and getting ready to go home",
      character: "🐱",
      characterName: "Tom Cat",
      bgGradient: "from-blue-300 via-blue-400 to-blue-500",
    },
    {
      time: "12:30 PM",
      title: "Lunch Time (KG 1 & KG 2)",
      description:
        "Nutritious meals shared together in a happy, social setting",
      character: "🐸",
      characterName: "Kermit Frog",
      bgGradient: "from-green-300 via-green-400 to-green-500",
    },
    {
      time: "2:00 PM",
      title: "Time to Head Home",
      description:
        "Saying goodbye, heading home with smiles and stories to share",
      character: "🐶",
      characterName: "Snoopy Dog",
      bgGradient: "from-pink-300 via-pink-400 to-pink-500",
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="schedule"
      className="w-full bg-gradient-to-br from-background via-muted/30 to-background px-6 lg:px-16 py-10 lg:py-14"
    >
      {/* Header */}
      <div className="text-center mb-8 lg:mb-10">
        <Clock className="w-10 h-10 lg:w-12 lg:h-12 mx-auto mb-3 text-jois-pink" />
        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold mb-2 text-gray-900">
          A Day at JOIS Preschool
        </h2>
        <p className="font-body text-sm md:text-base lg:text-lg text-gray-600">
          Every day is filled with joy, learning, and discovery
        </p>
      </div>

      {/* Cards */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 auto-rows-fr">
        {scheduleItems.map((item, index) => (
          <div
            key={index}
            className={`h-full transition-all duration-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${index * 90}ms` }}
          >
            <div
              className={`relative flex flex-col justify-between h-full rounded-3xl p-6 bg-gradient-to-br ${item.bgGradient} shadow-xl overflow-hidden`}
            >
              {/* Character and Badge */}
              <div className="flex items-start justify-between mb-3">
                <span className="text-6xl leading-none">{item.character}</span>
                <span className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-[11px] font-bold text-gray-700">
                  {item.characterName}
                </span>
              </div>

              {/* Info Section */}
              <div className="text-gray-900 flex flex-col flex-1 justify-start mt-1">
                <div className="font-heading text-xl md:text-2xl font-bold mb-1">
                  {item.time}
                </div>
                <h3 className="font-heading text-lg md:text-xl font-semibold leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-gray-800">
                  {item.description}
                </p>
              </div>

              {/* Decorative bubbles */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -top-3 -left-3 w-12 h-12 bg-white/10 rounded-full blur-xl"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScheduleSection;
