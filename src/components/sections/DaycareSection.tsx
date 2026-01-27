import { Sun, Moon, Heart, Shield, Clock, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

export const DaycareSection = () => {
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
    { icon: Shield, text: "Safe, hygienic, and child-friendly spaces", color: "bg-pink-100 text-pink-600" },
    { icon: Heart, text: "Loving and trained caregivers", color: "bg-red-100 text-red-600" },
    { icon: Clock, text: "Balanced mix of play, learning, and rest", color: "bg-blue-100 text-blue-600" },
    { icon: Users, text: "Peace of mind knowing children are in caring hands", color: "bg-purple-100 text-purple-600" },
  ];

  return (
    <section 
      id="daycare"
      className="w-full bg-gradient-to-b from-yellow-50 to-pink-50 px-6 lg:px-16 py-16 lg:py-20"
    >
      {/* Playful header */}
      <div className="text-center mb-12">
        <div className="flex justify-center gap-2 mb-4">
          <div className="w-16 h-16 bg-yellow-300 rounded-full flex items-center justify-center rotate-12 animate-pulse">
            <Sun className="w-10 h-10 text-yellow-600" />
          </div>
          <div className="w-16 h-16 bg-indigo-300 rounded-full flex items-center justify-center -rotate-12 animate-pulse" style={{ animationDelay: '0.5s' }}>
            <Moon className="w-10 h-10 text-indigo-600" />
          </div>
        </div>
        <h2 className="font-heading text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tight">
          Day Care & Extended Care at JOIS 🌟
        </h2>
        <p className="font-body text-lg text-slate-700 max-w-2xl mx-auto">
          At JOIS, we understand that today’s family needs safe, nurturing, and flexible care options for 
their children. Our Day Care and Extended Care programs are designed to provide a home-like 
environment where children feel secure, loved, and engaged — no matter the hour.
        </p>
      </div>

      {/* Colorful cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 mb-12">
        <div className="bg-gradient-to-br from-yellow-200 to-orange-200 p-8 rounded-3xl shadow-lg border-4 border-white transform hover:scale-105 transition-transform">
          <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-md">
            <Sun className="w-8 h-8 text-orange-500" />
          </div>
          <h3 className="font-heading text-3xl font-black text-orange-900 mb-3">
            Day Care ☀️
          </h3>
          <p className="text-orange-800 font-bold mb-4">Care Beyond School Hours</p>
          <ul className="space-y-2">
            {dayCareFeatures.map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-2xl">•</span>
                <span className="text-orange-900">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-blue-200 to-purple-200 p-8 rounded-3xl shadow-lg border-4 border-white transform hover:scale-105 transition-transform">
          <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-md">
            <Moon className="w-8 h-8 text-indigo-500" />
          </div>
          <h3 className="font-heading text-3xl font-black text-indigo-900 mb-3">
            Extended Care 🌙
          </h3>
          <p className="text-indigo-800 font-bold mb-4">Peace of Mind for Parents</p>
          <ul className="space-y-2">
            {extendedCareFeatures.map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-2xl">•</span>
                <span className="text-indigo-900">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Fun benefits */}
      <div className="max-w-5xl mx-auto">
        <h3 className="font-heading text-3xl font-black text-center mb-8 text-slate-900">
          ✨ Why Parents Love JOIS Care ✨
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md border-2 border-slate-200 hover:border-slate-300 transition-all text-center transform hover:-rotate-1"
            >
              <div className={`w-14 h-14 mx-auto mb-3 rounded-full ${b.color} flex items-center justify-center`}>
                <b.icon className="w-7 h-7" />
              </div>
              <p className="font-body font-semibold text-slate-700 text-sm">{b.text}</p>
            </div>
          ))}
        </div>
        
        <p className="font-body text-base text-slate-700 mt-10 text-center max-w-3xl mx-auto">
          At JOIS, both Day Care and Extended Care are about more than supervision—they are about creating a space where children feel happy, secure, and cared for while families balance their busy lives.
        </p>
      </div>
    </section>
  );
};
