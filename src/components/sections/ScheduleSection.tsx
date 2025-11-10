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
      className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background p-6 lg:p-16"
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

      {/* Schedule Cards with Character Styles */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full max-w-7xl">
        {scheduleItems.map((item, index) => (
          <div
            key={index}
            className={`relative transition-all duration-500 hover:scale-105 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {/* Character Container */}
            <div className={`relative rounded-3xl p-6 bg-gradient-to-br ${item.bgGradient} shadow-2xl overflow-hidden`}>
              {/* Character Emoji */}
              <div className="text-7xl mb-3 animate-bounce" style={{ animationDuration: '2s', animationDelay: `${index * 0.2}s` }}>
                {item.character}
              </div>
              
              {/* Character Name Badge */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-xs font-bold text-gray-700">{item.characterName}</span>
              </div>
              
              {/* Schedule Info */}
              <div className={`${item.textColor} space-y-2`}>
                <div className="font-heading text-2xl font-bold">
                  {item.time}
                </div>
                <h3 className="font-heading text-xl font-bold leading-tight">
                  {item.title}
                </h3>
                <p className="font-body text-sm leading-relaxed opacity-90">
                  {item.description}
                </p>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScheduleSection;
