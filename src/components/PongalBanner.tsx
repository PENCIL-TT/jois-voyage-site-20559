import { Sun, Sparkles } from "lucide-react";

export const PongalBanner = () => {
  return (
    <div className="bg-gradient-to-r from-pongal-orange via-[hsl(25_100%_62%)] to-pongal-orange text-white py-2 px-4 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {[...Array(15)].map((_, i) => (
          <span
            key={i}
            className="absolute text-pongal-gold animate-sunPulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            ✨
          </span>
        ))}
      </div>

      <div className="relative flex items-center justify-center gap-3 font-heading font-semibold">
        <Sun className="w-4 h-4 animate-sunPulse text-pongal-gold" />

        <div className="flex flex-col items-center leading-tight">
          <span className="text-sm md:text-base drop-shadow-md">
            இனிய பொங்கல் நல்வாழ்த்துக்கள்!
          </span>
          <span className="text-sm md:text-base drop-shadow-md">
            🎋 Happy Pongal! 🎋
          </span>
        </div>

        <Sparkles className="w-4 h-4 animate-sunPulse text-pongal-gold" />
      </div>
    </div>
  );
};
