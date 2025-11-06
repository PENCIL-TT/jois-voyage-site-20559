import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const CurriculumSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const highlights = [
    { title: "Language & Communication", color: "bg-gradient-pink" },
    { title: "Physical Development", color: "bg-gradient-yellow" },
    { title: "Literacy & Reading", color: "bg-gradient-green" },
    { title: "Mathematical Thinking", color: "bg-gradient-blue" },
    { title: "Understanding the World", color: "bg-gradient-pink" },
    { title: "Creative Arts", color: "bg-gradient-yellow" },
    { title: "Social-Emotional Growth", color: "bg-gradient-green" },
  ];

  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      id="curriculum" 
      className="w-full min-h-screen scroll-mt-24 flex items-center justify-center bg-gradient-to-br from-background via-muted/40 to-background p-6 lg:p-16"
    >
      <div className="max-w-7xl w-full">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-4 text-foreground">
            Curriculum Highlights
          </h2>
          <p className="font-body text-base lg:text-xl text-foreground/70">
            Seven pillars of comprehensive development
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {highlights.map((item, index) => (
            <Card
              key={index}
              className={`p-4 lg:p-6 ${item.color} text-primary-foreground hover:scale-110 hover:rotate-2 transition-all duration-500 rounded-xl lg:rounded-2xl shadow-lg ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h3 className="font-heading text-sm lg:text-lg font-bold text-center">
                {item.title}
              </h3>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
