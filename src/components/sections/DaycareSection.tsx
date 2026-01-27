import { Sun, Moon, Heart, Shield, Clock, Users } from "lucide-react";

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
    <section id="daycare" className="w-full bg-slate-50 px-6 lg:px-16 py-16 lg:py-20 font-sans">
      {/* Container to match the split-card look */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row shadow-2xl rounded-[40px] overflow-hidden bg-white">
        
        {/* Left Side: Day Care (Yellow) */}
        <div className="relative flex-1 bg-[#FCD34D] p-10 md:p-16">
          {/* Decorative Sun & Clouds */}
          <div className="absolute top-[-20px] right-10 flex items-center">
            <div className="bg-yellow-400 w-16 h-16 rounded-full blur-sm opacity-80" />
            <div className="absolute -bottom-2 -left-4 bg-white/40 w-12 h-6 rounded-full blur-md" />
          </div>

          <div className="relative z-10">
            <h2 className="text-[#1E3A8A] text-4xl font-black leading-tight mb-2">
              Day Care
            </h2>
            <h3 className="text-[#1E3A8A] text-2xl font-bold mb-10">
              Care Beyond School Hours
            </h3>
            
            <ul className="space-y-6">
              {dayCareFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="text-[#1E3A8A] text-xl mt-1">•</span>
                  <span className="text-[#1E3A8A] text-lg font-medium leading-snug">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side: Extended Care (Deep Blue) */}
        <div className="relative flex-1 bg-[#1E3A8A] p-10 md:p-16">
          {/* Decorative Moon & Stars */}
          <div className="absolute top-4 right-10 opacity-80">
             <div className="w-12 h-12 bg-slate-200 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
             {/* Small CSS Stars could go here */}
          </div>

          <div className="relative z-10">
            <h2 className="text-white text-4xl font-black leading-tight mb-2">
              Extended Care
            </h2>
            <h3 className="text-white text-2xl font-bold mb-10">
              Peace of Mind for Parents
            </h3>
            
            <ul className="space-y-6">
              {extendedCareFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="text-white text-xl mt-1">•</span>
                  <span className="text-white text-lg font-medium leading-snug">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Benefits Section below the main graphic */}
      <div className="max-w-5xl mx-auto mt-20">
        <h3 className="text-3xl font-black text-center mb-10 text-slate-900">
          ✨ Why Parents Love JOIS Care ✨
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow"
            >
              <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl ${b.color} flex items-center justify-center`}>
                <b.icon className="w-7 h-7" />
              </div>
              <p className="font-bold text-slate-800 text-sm leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
