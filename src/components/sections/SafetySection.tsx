import { Camera, Shield, Clock, Eye, Lock, Monitor } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export const SafetySection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => ref.current && observer.unobserve(ref.current);
  }, []);

  const features = [
    {
      icon: Shield,
      title: "Secure Access",
      desc: "Encrypted connections with multi-factor authentication.",
      color: "text-emerald-600"
    },
    {
      icon: Monitor,
      title: "HD Live Streaming",
      desc: "Adaptive, high-definition video for real-time visibility.",
      color: "text-blue-600"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      desc: "Reliable access from any device, anywhere.",
      color: "text-purple-600"
    }
  ];

  return (
    <section
      ref={ref}
      className="relative w-full bg-white px-6 lg:px-16 py-12 lg:py-16 overflow-hidden"
    >
      {/* subtle bg */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
            backgroundSize: "24px 24px"
          }}
        />
      </div>

      <div
        className={`relative z-10 max-w-7xl mx-auto space-y-10 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        {/* Header (concise) */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-100 rounded-full">
            <Lock className="w-4 h-4 text-slate-600" />
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              Parental Monitoring
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900">
            Live CCTV Access
          </h2>
          <p className="font-body text-slate-600 text-sm md:text-base">
            Transparent, secure visibility into your child’s daily environment.
          </p>
        </div>

        {/* Visual + features */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Visual */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3"
            }`}
          >
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10" />
                <Eye className="w-16 h-16 text-white/80 relative z-10" />
                <div className="absolute top-3 right-3 flex items-center gap-2 bg-red-500 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  LIVE
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="aspect-video bg-slate-200 rounded-lg flex items-center justify-center"
                  >
                    <Camera className="w-5 h-5 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-3"
            }`}
          >
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                      <Icon className={`w-6 h-6 ${f.color}`} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading text-base md:text-lg font-semibold text-slate-900">
                      {f.title}
                    </h3>
                    <p className="text-sm text-slate-600">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
