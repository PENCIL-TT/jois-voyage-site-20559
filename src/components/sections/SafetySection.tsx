import { Camera, Shield, Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const SafetySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  
  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-primary-foreground p-6 lg:p-16"
    >
      <div className={`max-w-4xl w-full text-center space-y-6 lg:space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <Camera className="w-16 h-16 lg:w-24 lg:h-24 mx-auto text-jois-blue animate-bounce" />
        <h2 className="font-heading text-3xl md:text-4xl lg:text-6xl font-bold">
          CCTV Live Footage Access
        </h2>
        <p className="font-body text-base lg:text-xl opacity-90">
          Your peace of mind is our priority. Parents have secure access to
          live CCTV footage of classrooms, allowing you to stay connected with
          your child's day.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8 mt-8 lg:mt-12">
          <div className="space-y-2 lg:space-y-3">
            <Shield className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-jois-green" />
            <h3 className="font-heading text-lg lg:text-xl font-bold">Secure Access</h3>
            <p className="font-body text-xs lg:text-sm opacity-80">
              Password-protected viewing for authorized parents only
            </p>
          </div>
          <div className="space-y-2 lg:space-y-3">
            <Camera className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-jois-yellow" />
            <h3 className="font-heading text-lg lg:text-xl font-bold">Real-Time Streaming</h3>
            <p className="font-body text-xs lg:text-sm opacity-80">
              Watch your child's activities as they happen
            </p>
          </div>
          <div className="space-y-2 lg:space-y-3">
            <Clock className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-jois-pink" />
            <h3 className="font-heading text-lg lg:text-xl font-bold">24/7 Availability</h3>
            <p className="font-body text-xs lg:text-sm opacity-80">
              Access footage anytime, anywhere
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
