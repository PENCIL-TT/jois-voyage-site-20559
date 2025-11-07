import { Card } from "@/components/ui/card";
import { useState, useEffect, useRef } from "react";

export const CurriculumSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);
  const highlights = [
    { title: "Language & Communication", color: "from-pink-400 to-rose-500", icon: "💬", emoji: "🗣️", description: "Express, listen, and connect" },
    { title: "Physical Development", color: "from-amber-400 to-orange-500", icon: "⚽", emoji: "🤸", description: "Move, play, and grow strong" },
    { title: "Literacy & Reading", color: "from-emerald-400 to-teal-500", icon: "📚", emoji: "📖", description: "Discover stories and words" },
    { title: "Mathematical Thinking", color: "from-blue-400 to-indigo-500", icon: "🔢", emoji: "🧮", description: "Count, solve, and explore" },
    { title: "Understanding the World", color: "from-purple-400 to-pink-500", icon: "🌍", emoji: "🔬", description: "Question, discover, wonder" },
    { title: "Creative Arts", color: "from-yellow-400 to-amber-500", icon: "🎨", emoji: "🖌️", description: "Imagine, create, express" },
    { title: "Social-Emotional Growth", color: "from-rose-400 to-red-500", icon: "❤️", emoji: "🤗", description: "Feel, share, and care" },
  ];

  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      id="curriculum" 
      className="relative w-full min-h-screen scroll-mt-24 flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6 lg:p-16 overflow-hidden"
    >
      
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl w-full">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center justify-center w-20 h-20 lg:w-24 lg:h-24 mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-xl">
            <span className="text-4xl lg:text-5xl">🎓</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-extrabold mb-4 lg:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
            Our Curriculum
          </h2>
          <p className="font-body text-lg lg:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Seven essential areas of learning designed to nurture confident, curious, and capable young minds
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {highlights.map((item, index) => (
            <Card
              key={index}
              className={`group relative overflow-hidden bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-transparent hover:shadow-2xl transition-all duration-500 rounded-3xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10 p-6 lg:p-8">
                <div className="flex flex-col items-center text-center space-y-4">
                  {/* Icon container */}
                  <div className="relative">
                    <div className="text-5xl lg:text-6xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                      {item.icon}
                    </div>
                    {/* Floating emoji */}
                    <div className="absolute -top-3 -right-3 text-3xl opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                      {item.emoji}
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-heading text-lg lg:text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-white transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm lg:text-base text-slate-600 dark:text-slate-400 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${item.color} opacity-10 rounded-bl-full`}></div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <span className="text-2xl animate-pulse">✨</span>
              <span className="font-body text-xl lg:text-2xl font-semibold text-slate-700 dark:text-slate-200">
                Building foundations for lifelong learning
              </span>
              <span className="text-2xl animate-pulse">✨</span>
            </div>
            <p className="text-sm lg:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              Every activity, every moment, every interaction is thoughtfully designed to support holistic development
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};
