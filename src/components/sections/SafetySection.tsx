import { Camera, Shield, Clock, Eye, Lock, CheckCircle2, Monitor } from "lucide-react";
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
      description: "End-to-end encrypted connections with multi-factor authentication ensure only authorized parents can access their child's classroom feed.",
      color: "text-emerald-600"
    },
    {
      icon: Monitor,
      title: "HD Live Streaming",
      description: "High-definition video quality with adaptive streaming technology provides clear, real-time visibility into your child's daily activities.",
      color: "text-blue-600"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Access from any device, anywhere in the world. Our cloud infrastructure ensures reliable connectivity at all times.",
      color: "text-purple-600"
    }
  ];

  const securityFeatures = [
    "SSL/TLS Encryption",
    "GDPR Compliant",
    "SOC 2 Certified",
    "Regular Security Audits"
  ];

  return (
    <section 
      ref={ref}
      className="relative w-full min-h-screen flex items-center justify-center bg-white p-6 lg:p-16 overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}></div>
      </div>

      <div className={`relative z-10 max-w-7xl w-full space-y-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Header */}
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 rounded-full">
            <Lock className="w-4 h-4 text-slate-600" />
            <span className="text-sm font-semibold text-slate-700 tracking-wide uppercase">Parental Monitoring System</span>
          </div>
          
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
            Live CCTV Surveillance Access
          </h2>
          
          <p className="font-body text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Experience unparalleled transparency and peace of mind with our secure parent portal. 
            Monitor your child's learning environment in real-time through our professionally 
            managed surveillance system.
          </p>
        </div>

        {/* Main feature showcase */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Visual representation */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative bg-slate-50 rounded-2xl p-8 lg:p-12 border-2 border-slate-200">
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10"></div>
                <Eye className="w-20 h-20 text-white/80 relative z-10" />
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  LIVE
                </div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-video bg-slate-200 rounded-lg flex items-center justify-center">
                    <Camera className="w-6 h-6 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features list */}
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center">
                      <Icon className={`w-7 h-7 ${feature.color}`} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="font-body text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security certifications */}
        <div className="bg-slate-50 rounded-2xl p-8 lg:p-12 border-2 border-slate-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-slate-900 mb-1">
                  Enterprise-Grade Security
                </h3>
                <p className="text-slate-600 text-sm">
                  Protecting your family's privacy with industry-leading standards
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              {securityFeatures.map((item, index) => (
                <div key={index} className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats/Benefits bar */}
        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8">
          <div className="text-center p-6 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">99.9%</div>
            <div className="text-sm text-slate-600">Uptime Guarantee</div>
          </div>
          <div className="text-center p-6 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">&lt;2s</div>
            <div className="text-sm text-slate-600">Stream Latency</div>
          </div>
          <div className="text-center p-6 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">1080p</div>
            <div className="text-sm text-slate-600">HD Quality</div>
          </div>
        </div>

        {/* Footer note */}
        <div className="text-center">
          <p className="text-sm text-slate-500">
            All footage is encrypted in transit and at rest. Access credentials are never stored in plain text. 
            Compliant with international data protection regulations.
          </p>
        </div>
      </div>
    </section>
  );
};
