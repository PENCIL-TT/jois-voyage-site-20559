import { Sun, Moon, Heart, Shield, Clock, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const DaycareSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  const dayCareFeatures = [
    "A safe and stimulating space for children after school",
    "Engaging activities: art, music, storytelling, and free play",
    "Nutritious snacks and rest time included",
    "Caring staff who support homework help and social interaction",
  ];

  const extendedCareFeatures = [
    "Gentle routines that support calmness and comfort",
    "Cozy sleeping arrangements in a safe, supervised environment",
    "Age-appropriate bedtime stories, quiet play, and relaxation activities",
    "Professional caregivers ensuring children feel at home while parents attend to work, travel, or commitments",
  ];

  const benefits = [
    { icon: Shield, text: "Safe, hygienic, and child-friendly spaces" },
    { icon: Heart, text: "Loving and trained caregivers" },
    { icon: Clock, text: "Balanced mix of play, learning, and rest" },
    { icon: Users, text: "Peace of mind knowing children are in caring hands" },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="daycare"
      className="w-full bg-gradient-to-b from-muted/20 to-background px-6 lg:px-16 py-12 lg:py-16"
    >
      {/* Heading */}
      <div className={`text-center mb-10 lg:mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
        <div className="flex justify-center gap-3 mb-3">
          <Sun className="w-10 h-10 text-yellow-500" />
          <Moon className="w-10 h-10 text-blue-500" />
        </div>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900">
          Day Care & Extended Care at JOIS
        </h2>
        <p className="font-body text-sm md:text-base text-slate-600 max-w-3xl mx-auto mt-2">
          We understand that today&apos;s families need safe, nurturing, and flexible care options for their children.
        </p>
      </div>

      {/* Two feature cards — classic style */}
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-10">
        {/* Day Care */}
        <Card
          className={`h-full p-6 lg:p-8 bg-white border border-green-300/60 rounded-2xl shadow-sm transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-green-100">
              <Sun className="w-6 h-6 text-green-600" />
            </span>
            <h3 className="font-heading text-xl lg:text-2xl font-bold text-sky-600">
              Day Care
            </h3>
          </div>
          <p className="font-body text-sm lg:text-base text-slate-700 mb-4 font-semibold">
            Care Beyond School Hours
          </p>
          <ul className="space-y-2">
            {dayCareFeatures.map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 inline-block w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="font-body text-sm lg:text-base text-slate-600">{f}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Extended Care */}
        <Card
          className={`h-full p-6 lg:p-8 bg-white border border-pink-300/70 rounded-2xl shadow-sm transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "120ms" }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-pink-100">
              <Moon className="w-6 h-6 text-pink-600" />
            </span>
            <h3 className="font-heading text-xl lg:text-2xl font-bold text-sky-600">
              Extended Care
            </h3>
          </div>
          <p className="font-body text-sm lg:text-base text-slate-700 mb-4 font-semibold">
            Peace of Mind for Parents
          </p>
          <ul className="space-y-2">
            {extendedCareFeatures.map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 inline-block w-1.5 h-1.5 rounded-full bg-pink-400" />
                <span className="font-body text-sm lg:text-base text-slate-600">{f}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Why Choose — neutral cards to match old set */}
      <div className={`text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`} style={{ transitionDelay: "220ms" }}>
        <h3 className="font-heading text-xl lg:text-2xl font-bold mb-6 text-slate-900">
          💫 Why Parents Choose JOIS Care
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => (
            <Card
              key={i}
              className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <b.icon className="w-8 h-8 mx-auto mb-3 text-green-600" />
              <p className="font-body text-sm lg:text-base text-slate-600">
                {b.text}
              </p>
            </Card>
          ))}
        </div>

        <p className="font-body text-sm md:text-base text-slate-600 mt-8 max-w-3xl mx-auto">
          At JOIS, both Day Care and Extended Care are about more than supervision—they are about creating a space where children feel happy, secure, and cared for while families balance their busy lives.
        </p>
      </div>
    </section>
  );
};
