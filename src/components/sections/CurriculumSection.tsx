import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FloatingObjects } from "./FloatingObjects";

export const CurriculumSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const highlights = [
    { title: "Language & Communication", color: "bg-gradient-pink", icon: "💬", emoji: "🗣️" },
    { title: "Physical Development", color: "bg-gradient-yellow", icon: "⚽", emoji: "🤸" },
    { title: "Literacy & Reading", color: "bg-gradient-green", icon: "📚", emoji: "📖" },
    { title: "Mathematical Thinking", color: "bg-gradient-blue", icon: "🔢", emoji: "🧮" },
    { title: "Understanding the World", color: "bg-gradient-pink", icon: "🌍", emoji: "🔬" },
    { title: "Creative Arts", color: "bg-gradient-yellow", icon: "🎨", emoji: "🖌️" },
    { title: "Social-Emotional Growth", color: "bg-gradient-green", icon: "❤️", emoji: "🤗" },
  ];

  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      id="curriculum" 
      className="relative w-full min-h-screen scroll-mt-24 flex items-center justify-center bg-gradient-to-br from-background via-muted/40 to-background p-6 lg:p-16 overflow-hidden"
    >
      <FloatingObjects />
      
      <div className="relative z-10 max-w-7xl w-full">
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-block mb-4 text-6xl lg:text-8xl animate-bounce">
            🎓
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-4 text-foreground">
            Curriculum Highlights
          </h2>
          <p className="font-body text-base lg:text-xl text-foreground/70 max-w-2xl mx-auto">
            Seven pillars of comprehensive development guiding every child's learning journey
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {highlights.map((item, index) => (
            <Card
              key={index}
              className={`group relative p-6 lg:p-8 ${item.color} text-primary-foreground hover:scale-110 hover:rotate-2 transition-all duration-500 rounded-2xl lg:rounded-3xl shadow-2xl cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-center space-y-3">
                <div className="text-4xl lg:text-5xl mb-2 group-hover:scale-125 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-heading text-sm lg:text-lg font-bold leading-tight">
                  {item.title}
                </h3>
                <div className="absolute -top-2 -right-2 text-3xl opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-opacity duration-300">
                  {item.emoji}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-xl lg:text-2xl font-body text-foreground/60">
            <span className="animate-pulse">✨</span>
            <span>Building foundations for lifelong learning</span>
            <span className="animate-pulse">✨</span>
          </div>
        </div>
      </div>
    </section>
  );
};
