import { Sun, Moon, Heart, Shield, Clock, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const DaycareSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const dayCareFeatures = [
    "A safe and stimulating space for children after school",
    "Engaging activities: art, music, storytelling, and free play",
    "Nutritious snacks and rest time included",
    "Caring staff who support homework help and social interaction"
  ];

  const extendedCareFeatures = [
    "Gentle routines that support calmness and comfort",
    "Cozy sleeping arrangements in a safe, supervised environment",
    "Age-appropriate bedtime stories, quiet play, and relaxation activities",
    "Professional caregivers ensuring children feel at home while parents attend to work, travel, or commitments"
  ];

  const benefits = [
    { icon: Shield, text: "Safe, hygienic, and child-friendly spaces" },
    { icon: Heart, text: "Loving and trained caregivers" },
    { icon: Clock, text: "Balanced mix of play, learning, and rest" },
    { icon: Users, text: "Peace of mind knowing children are in caring hands" }
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="daycare"
      className="w-full min-h-screen scroll-mt-24 flex items-center justify-center bg-gradient-to-br from-jois-pink/10 via-background to-jois-green/10 p-6 lg:p-16"
    >
      <div className="max-w-7xl w-full">
        <div className="text-center mb-12 lg:mb-16">
          <div className="flex justify-center gap-4 mb-4">
            <Sun className="w-12 h-12 lg:w-14 lg:h-14 text-jois-yellow animate-pulse" />
            <Moon className="w-12 h-12 lg:w-14 lg:h-14 text-jois-blue animate-pulse" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-4 text-foreground">
            Day Care & Extended Care at JOIS
          </h2>
          <p className="font-body text-base lg:text-xl text-foreground/70 max-w-3xl mx-auto">
            We understand that today's families need safe, nurturing, and flexible care options for their children
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Day Care */}
          <Card className={`p-6 lg:p-8 bg-gradient-to-br from-jois-yellow/20 to-jois-pink/20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="flex items-center gap-3 mb-6">
              <Sun className="w-10 h-10 text-jois-yellow" />
              <h3 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
                Day Care
              </h3>
            </div>
            <p className="font-body text-base lg:text-lg text-foreground/80 mb-6 font-semibold">
              Care Beyond School Hours
            </p>
            <ul className="space-y-3">
              {dayCareFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-jois-pink text-xl mt-1">●</span>
                  <span className="font-body text-sm lg:text-base text-foreground/70">{feature}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Extended Care */}
          <Card className={`p-6 lg:p-8 bg-gradient-to-br from-jois-blue/20 to-jois-green/20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`} style={{ transitionDelay: '200ms' }}>
            <div className="flex items-center gap-3 mb-6">
              <Moon className="w-10 h-10 text-jois-blue" />
              <h3 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
                Extended Care
              </h3>
            </div>
            <p className="font-body text-base lg:text-lg text-foreground/80 mb-6 font-semibold">
              Peace of Mind for Parents
            </p>
            <ul className="space-y-3">
              {extendedCareFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-jois-blue text-xl mt-1">●</span>
                  <span className="font-body text-sm lg:text-base text-foreground/70">{feature}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Why Choose JOIS Care */}
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '400ms' }}>
          <h3 className="font-heading text-2xl lg:text-4xl font-bold mb-8 text-foreground">
            💫 Why Parents Choose JOIS Care
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 bg-card hover:shadow-lg transition-all duration-300 hover:scale-105">
                <benefit.icon className="w-8 h-8 lg:w-10 lg:h-10 mx-auto mb-4 text-jois-green" />
                <p className="font-body text-sm lg:text-base text-foreground/80 text-center">
                  {benefit.text}
                </p>
              </Card>
            ))}
          </div>
          <p className="font-body text-base lg:text-lg text-foreground/70 mt-8 max-w-3xl mx-auto">
            At JOIS, both Day Care and Extended Care are about more than supervision—they are about creating a space where children feel happy, secure, and cared for while families balance their busy lives.
          </p>
        </div>
      </div>
    </section>
  );
};
