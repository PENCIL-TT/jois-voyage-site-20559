import { Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const ScheduleSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const scheduleItems = [
    {
      time: "9:00 AM",
      title: "Starting the Day with Smiles",
      description: "Circle time, greetings, settling in with morning songs and activities",
      character: "🟡",
      characterName: "Sunny Minion",
      bgGradient: "from-yellow-300 via-yellow-400 to-yellow-500",
      textColor: "text-gray-800",
    },
    {
      time: "10:45 - 11:10 AM",
      title: "Quick Bites Break",
      description: "Light snacks to recharge little learners",
      character: "🐭",
      characterName: "Jerry Mouse",
      bgGradient: "from-amber-300 via-amber-400 to-orange-400",
      textColor: "text-gray-800",
    },
    {
      time: "12:30 PM",
      title: "Wrap-up Time (Toddlers & Pre-KG)",
      description: "Storytime, reflection, and getting ready to go home",
      character: "🐱",
      characterName: "Tom Cat",
      bgGradient: "from-blue-300 via-blue-400 to-blue-500",
      textColor: "text-white",
    },
    {
      time: "12:30 PM",
      title: "Lunch Time (KG 1 & KG 2)",
      description: "Nutritious meals shared together in a happy, social setting",
      character: "🐸",
      characterName: "Kermit Frog",
      bgGradient: "from-green-300 via-green-400 to-green-500",
      textColor: "text-white",
    },
    {
      time: "2:00 PM",
      title: "Time to Head Home",
      description: "Saying goodbye, heading home with smiles and stories to share",
      character: "🐶",
      characterName: "Snoopy Dog",
      bgGradient: "from-pink-300 via-pink-400 to-pink-500",
      textColor: "text-white",
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="schedule"
      className="w-full bg-gradient-to-br from-background via-muted/30 to-background px-6 lg:px-16 py-10 lg:py-14"
    >
      {/* Header (tighter spacing) */}
      <div className="text-center mb-8 lg:mb-10">
        <Clock className="w-10 h-10 lg:w-12 lg:h-12 mx-auto mb-3 text-jois-pink" />
        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold mb-2 text-foreground">
          A Day at JOIS Preschool
        </h2>
        <p className="font-body text-sm md:text-base lg:text-lg text-foreground/70">
          Every day is filled with joy, learning, and discovery
        </p>
      </div>

      {/* Equal-height grid, no extra gaps */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 auto-rows-fr items-stretch">
        {scheduleItems.map((item, index) => (
          <div
            key={index}
            className={`h-full transition-all duration-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${index * 90}ms` }}
          >
            {/* Card */}
            <div
              className={`h-full flex flex-col rounded-3xl p-5 bg-gradient-to-br ${item.bgGradient} shadow-xl overflow-hidden`}
            >
              {/* Badge */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-[11px] font-bold text-gray-700">
                  {item.characterName}
                </span>
              </div>

              {/* Emoji area (fixed) */}
              <div className="h-16 flex items-center">
                <span className="text-6xl leading-none">{item.character}</span>
              </div>

              {/* Content fills remaining height */}
              <div className={`mt-3 ${item.textColor} flex-1 flex flex-col`}>
                <div className="font-heading text-xl md:text-2xl font-bold">
                  {item.time}
                </div>
                <h3 className="font-heading text-lg md:text-xl font-bold leading-tight mt-1">
                  {item.title}
                </h3>
                <p className="font-body text-sm leading-relaxed opacity-90 mt-2">
                  {item.description}
                </p>

                {/* Decorative bubbles pinned to bottom-right but inside card */}
                <div className="relative mt-4">
                  <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute -top-3 -left-3 w-12 h-12 bg-white/10 rounded-full blur-xl" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScheduleSection;
