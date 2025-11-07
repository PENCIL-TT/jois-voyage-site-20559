// src/components/sections/DaycareSection.tsx
import React from "react";
import { Sun, Moon, Heart, Shield, Clock, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

/** PRESENTATION-ONLY animal wrapper (pure style; does not change your text) */
const AnimalShell: React.FC<
  React.PropsWithChildren<{ variant: "panda" | "cat" }>
> = ({ variant, children }) => {
  const skins = {
    panda: {
      body: "from-[#e9f6ff] to-[#dff2ff]",
      ear: "bg-neutral-800",
      blush: "bg-rose-300",
      badge: "text-[#6e7df0]",
    },
    cat: {
      body: "from-[#fff1c8] to-[#ffe3b0]",
      ear: "bg-[#ffa24a]",
      blush: "bg-rose-300",
      badge: "text-[#ff9c36]",
    },
  }[variant];

  return (
    <div className="relative w-full max-w-[320px]">
      {/* ears */}
      <span className={`absolute -top-3 left-8 h-10 w-10 rounded-full ${skins.ear}`} />
      <span className={`absolute -top-4 right-8 h-12 w-12 rounded-full ${skins.ear}`} />
      {/* arms */}
      <span className="absolute left-0 top-24 h-10 w-6 rounded-full bg-black/10" />
      <span className="absolute right-0 top-24 h-10 w-6 rounded-full bg-black/10" />

      <div className={`rounded-[36px] ring-8 ring-white/70 bg-gradient-to-b ${skins.body} shadow-lg p-5`}>
        {/* simple face */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-3 w-3 rounded-full bg-neutral-900" />
          <span className="h-2 w-5 rounded-full bg-neutral-900" />
          <span className="h-3 w-3 rounded-full bg-neutral-900" />
        </div>

        {/* space where the day badge would be in the reference */}
        <div className={`text-center font-semibold ${skins.badge} mb-3`} />

        {/* inner white panel for your original content */}
        <div className="rounded-2xl bg-white/90 p-4 shadow-sm">{children}</div>

        {/* feet / blush */}
        <div className="mt-3 flex justify-center gap-6">
          <span className={`h-3 w-8 rounded-full ${skins.blush}`} />
          <span className={`h-3 w-8 rounded-full ${skins.blush}`} />
        </div>
      </div>
    </div>
  );
};

export const DaycareSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  // ✅ original content (unchanged)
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
      className="w-full min-h-screen scroll-mt-24 flex items-center justify-center bg-[#fcf3e7] p-6 lg:p-16"
    >
      <div className={`max-w-7xl w-full transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        {/* header (unchanged text) */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="flex justify-center gap-4 mb-4">
            <Sun className="w-12 h-12 lg:w-14 lg:h-14 text-jois-yellow animate-pulse" />
            <Moon className="w-12 h-12 lg:w-14 lg:h-14 text-jois-blue animate-pulse" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-4 text-neutral-900">
            Day Care & Extended Care at JOIS
          </h2>
          <p className="font-body text-base lg:text-xl text-neutral-700 max-w-3xl mx-auto">
            We understand that today's families need safe, nurturing, and flexible care options for their children
          </p>
        </div>

        {/* two animal-styled cards; your content inside */}
        <div className="grid md:grid-cols-2 gap-10 mb-12 place-items-center">
          {/* Day Care (cat shell) */}
          <AnimalShell variant="cat">
            <div className="flex items-center gap-3 mb-4">
              <Sun className="w-8 h-8 text-jois-yellow" />
              <h3 className="font-heading text-xl lg:text-2xl font-bold text-neutral-900">
                Day Care
              </h3>
            </div>
            <p className="font-body text-base text-neutral-800 mb-4 font-semibold">
              Care Beyond School Hours
            </p>
            <ul className="space-y-3">
              {dayCareFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-jois-pink text-xl mt-1">●</span>
                  <span className="font-body text-sm lg:text-base text-neutral-700">{feature}</span>
                </li>
              ))}
            </ul>
          </AnimalShell>

          {/* Extended Care (panda shell) */}
          <AnimalShell variant="panda">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="w-8 h-8 text-jois-blue" />
              <h3 className="font-heading text-xl lg:text-2xl font-bold text-neutral-900">
                Extended Care
              </h3>
            </div>
            <p className="font-body text-base text-neutral-800 mb-4 font-semibold">
              Peace of Mind for Parents
            </p>
            <ul className="space-y-3">
              {extendedCareFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-jois-blue text-xl mt-1">●</span>
                  <span className="font-body text-sm lg:text-base text-neutral-700">{feature}</span>
                </li>
              ))}
            </ul>
          </AnimalShell>
        </div>

        {/* why choose (same text, softer playful cards) */}
        <div className={`text-center transition-all duration-700 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          <h3 className="font-heading text-2xl lg:text-4xl font-bold mb-8 text-neutral-900">
            💫 Why Parents Choose JOIS Care
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="p-6 rounded-3xl bg-white/90 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <benefit.icon className="w-8 h-8 lg:w-10 lg:h-10 mx-auto mb-4 text-jois-green" />
                <p className="font-body text-sm lg:text-base text-neutral-700 text-center">
                  {benefit.text}
                </p>
              </Card>
            ))}
          </div>
          <p className="font-body text-base lg:text-lg text-neutral-700 mt-8 max-w-3xl mx-auto">
            At JOIS, both Day Care and Extended Care are about more than supervision—they are about creating a space where children feel happy, secure, and cared for while families balance their busy lives.
          </p>
        </div>
      </div>
    </section>
  );
};
