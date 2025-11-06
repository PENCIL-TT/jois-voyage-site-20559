import montessoriImage from "@/assets/montessori-learning.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const MontessoriSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  
  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 p-6 lg:p-16"
    >
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className={`space-y-4 lg:space-y-6 order-2 lg:order-1 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          <div className="inline-block">
            <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-2 text-foreground">
              Montessori Excellence
            </h2>
            <div className="h-1 bg-primary rounded-full w-24 lg:w-32"></div>
          </div>

          <div className="space-y-3 lg:space-y-4 font-body text-base lg:text-lg text-foreground/80">
            <p>
              Our Montessori-inspired environment is carefully prepared to
              support independence, concentration, and a love for learning.
              Each material has a specific purpose and invites exploration.
            </p>
            <p>
              <span className="font-bold text-primary">Prepared Environment:</span>{" "}
              Thoughtfully designed spaces that encourage self-directed
              learning and discovery.
            </p>
            <p>
              <span className="font-bold text-secondary">Hands-On Materials:</span>{" "}
              Concrete learning tools that make abstract concepts tangible and
              accessible.
            </p>
            <p>
              <span className="font-bold text-accent">Mixed-Age Groups:</span>{" "}
              Collaborative learning across ages fosters mentorship, empathy,
              and social skills.
            </p>
          </div>
        </div>

        <div className={`relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl order-1 lg:order-2 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
          <img
            src={montessoriImage}
            alt="Montessori learning activities"
            className="w-full h-64 lg:h-[500px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};
