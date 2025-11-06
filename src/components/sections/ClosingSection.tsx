import { Ship } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const ClosingSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  
  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-jois-pink via-jois-yellow to-jois-green p-6 lg:p-16"
    >
      <div className={`max-w-5xl w-full text-center space-y-8 lg:space-y-12 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <Ship className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-6 lg:mb-8 text-white animate-pulse" />
        <blockquote className="font-heading text-2xl md:text-3xl lg:text-5xl font-bold text-white leading-relaxed mb-6 lg:mb-8 px-4 drop-shadow-lg">
          "At JOIS, education is more than academics—it's an odyssey of joy,
          discovery & growth."
        </blockquote>

        <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center items-center">
          <Button variant="hero" size="lg" className="text-base lg:text-lg px-6 lg:px-8 py-4 lg:py-6 w-full sm:w-auto">
            Enroll Now
          </Button>
          <Button variant="accent" size="lg" className="text-base lg:text-lg px-6 lg:px-8 py-4 lg:py-6 w-full sm:w-auto">
            Visit Campus
          </Button>
        </div>

        <footer className="mt-12 lg:mt-16 font-body text-white/90">
          <p className="text-sm lg:text-base">Junior Odyssey International School</p>
          <p className="text-xs lg:text-sm mt-2">© 2024 JOIS. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
};
