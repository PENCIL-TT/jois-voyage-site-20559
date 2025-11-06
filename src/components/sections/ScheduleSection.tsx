import { Clock, Coffee, Book, Home, Sun, Moon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const ScheduleSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const scheduleItems = [
    {
      time: "9:00 AM",
      title: "Starting the Day with Smiles",
      description: "Circle time, greetings, settling in with morning songs and activities",
      icon: Sun,
      color: "text-jois-pink"
    },
    {
      time: "10:45 - 11:10 AM",
      title: "Quick Bites Break",
      description: "Light snacks to recharge little learners",
      icon: Coffee,
      color: "text-jois-yellow"
    },
    {
      time: "12:30 PM",
      title: "Wrap-up Time (Toddlers & Pre-KG)",
      description: "Storytime, reflection, and getting ready to go home",
      icon: Book,
      color: "text-jois-green"
    },
    {
      time: "12:30 PM",
      title: "Lunch Time (KG 1 & KG 2)",
      description: "Nutritious meals shared together in a happy, social setting",
      icon: Coffee,
      color: "text-jois-blue"
    },
    {
      time: "2:00 PM",
      title: "Time to Head Home",
      description: "Saying goodbye, heading home with smiles and stories to share",
      icon: Home,
      color: "text-jois-pink"
    }
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="schedule"
      className="w-full min-h-screen scroll-mt-24 flex items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background p-6 lg:p-16"
    >
      <div className="max-w-6xl w-full">
        <div className="text-center mb-12 lg:mb-16">
          <Clock className="w-12 h-12 lg:w-16 lg:h-16 mx-auto mb-4 text-jois-pink animate-pulse" />
          <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-4 text-foreground">
            A Day at JOIS Preschool
          </h2>
          <p className="font-body text-base lg:text-xl text-foreground/70">
            Every day is filled with joy, learning, and discovery
          </p>
        </div>

        <div className="space-y-6">
          {scheduleItems.map((item, index) => (
            <Card
              key={index}
              className={`p-6 lg:p-8 bg-card hover:shadow-xl transition-all duration-500 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className={`flex-shrink-0 ${item.color}`}>
                  <item.icon className="w-10 h-10 lg:w-12 lg:h-12" />
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                    <span className="font-heading text-xl lg:text-2xl font-bold text-foreground">
                      {item.time}
                    </span>
                    <span className="hidden md:inline text-foreground/30">•</span>
                    <span className="font-heading text-lg lg:text-xl font-semibold text-foreground/90">
                      {item.title}
                    </span>
                  </div>
                  <p className="font-body text-sm lg:text-base text-foreground/70">
                    💡 {item.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
