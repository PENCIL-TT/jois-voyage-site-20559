import { Camera, Shield, Clock, Eye, Lock, Wifi } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export const SafetySection = () => {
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
  
  const features = [
    {
      icon: Shield,
      title: "Secure Access",
      description: "Military-grade encryption with password-protected viewing for authorized parents only",
      color: "from-emerald-400 to-teal-500",
      bgColor: "bg-emerald-500/10"
    },
    {
      icon: Camera,
      title: "Real-Time Streaming",
      description: "Crystal-clear HD video streaming so you can watch your child's activities as they happen",
      color: "from-blue-400 to-indigo-500",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Access footage anytime, anywhere from your phone, tablet, or computer",
      color: "from-purple-400 to-pink-500",
      bgColor: "bg-purple-500/10"
    }
  ];

  return (
    <section 
      ref={ref}
      className="relative w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 lg:p-16 overflow-hidden"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className={`relative z-10 max-w-6xl w-full space-y-12 lg:space-y-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 lg:w-28 lg:h-28 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl shadow-blue-500/50 mb-4">
            <Eye className="w-10 h-10 lg:w-14 lg:h-14 animate-pulse" />
          </div>
          
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 backdrop-blur-sm">
              <Lock className="w-4 h-4" />
              <span className="text-sm font-semibold">Parent Safety Portal</span>
            </div>
            
            <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-extrabold">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                Live CCTV Access
              </span>
            </h2>
            
            <p className="font-body text-lg lg:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Stay connected with your child's day through secure, real-time video streaming. 
              Your peace of mind is our top priority.
            </p>
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:border-slate-600 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10 space-y-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-2xl group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className={`w-8 h-8 bg-clip-text text-transparent bg-gradient-to-br ${feature.color}`} style={{ fill: 'url(#gradient)' }} />
                    <svg width="0" height="0">
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="rgb(96, 165, 250)" />
                          <stop offset="100%" stopColor="rgb(147, 51, 234)" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  
                  <h3 className="font-heading text-xl lg:text-2xl font-bold text-white">
                    {feature.title}
                  </h3>
                  
                  <p className="font-body text-sm lg:text-base text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.color} opacity-5 rounded-bl-full`}></div>
              </div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <div className="relative">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 p-8 lg:p-10 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-3xl border border-slate-700/50">
            <div className="flex items-center gap-3">
              <Wifi className="w-6 h-6 text-green-400 animate-pulse" />
              <span className="font-semibold text-lg">Always Online</span>
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-600"></div>
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-blue-400" />
              <span className="font-semibold text-lg">Bank-Level Security</span>
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-600"></div>
            <div className="flex items-center gap-3">
              <Camera className="w-6 h-6 text-purple-400" />
              <span className="font-semibold text-lg">HD Quality</span>
            </div>
          </div>
        </div>

        {/* CTA text */}
        <div className="text-center">
          <p className="text-slate-400 text-sm lg:text-base">
            All footage is stored securely and accessible only to registered parents
          </p>
        </div>
      </div>
    </section>
  );
};
