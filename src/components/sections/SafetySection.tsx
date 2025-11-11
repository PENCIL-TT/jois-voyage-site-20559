import { Camera, Shield, Clock, Eye, Lock, Monitor, Video, Star } from "lucide-react";

export const SafetySection = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Access",
      desc: "Encrypted connections with multi-factor authentication.",
      color: "bg-green-100 text-green-600 border-green-300"
    },
    {
      icon: Monitor,
      title: "HD Live Streaming",
      desc: "Adaptive, high-definition video for real-time visibility.",
      color: "bg-blue-100 text-blue-600 border-blue-300"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      desc: "Reliable access from any device, anywhere.",
      color: "bg-purple-100 text-purple-600 border-purple-300"
    }
  ];

  return (
    <section className="w-full bg-gradient-to-b from-orange-50 to-pink-50 px-6 lg:px-16 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Playful Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white rounded-full shadow-lg mb-4 border-4 border-blue-200">
            <Lock className="w-6 h-6 text-blue-500" />
            <span className="text-sm font-black text-blue-600 uppercase">
              Safe & Secure
            </span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-slate-900 mb-3">
            Live CCTV Access 📹
          </h2>
          <p className="font-body text-lg text-slate-700 max-w-2xl mx-auto">
            Watch your little ones anytime, anywhere! 👀
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Video Preview with Real Photos */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-slate-200 transform hover:scale-105 transition-transform">
              {/* Main Live View */}
              <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1587616211892-7e7c2e7c5e9e?w=800&q=80" 
                  alt="Children in daycare classroom"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                
                {/* Live Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white text-xs font-black px-3 py-2 rounded-full shadow-lg animate-pulse">
                  <Video className="w-4 h-4" />
                  LIVE
                </div>
                
                {/* HD Quality Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/95 backdrop-blur-sm text-slate-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  HD Quality
                </div>

                {/* Camera Overlay Icon (subtle) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-16 h-16 text-white drop-shadow-lg" />
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="aspect-video bg-slate-200 rounded-xl overflow-hidden border-2 border-slate-300 hover:border-blue-400 transition-colors cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&q=80" 
                    alt="Playroom camera view"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-video bg-slate-200 rounded-xl overflow-hidden border-2 border-slate-300 hover:border-blue-400 transition-colors cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80" 
                    alt="Nap room camera view"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-video bg-slate-200 rounded-xl overflow-hidden border-2 border-slate-300 hover:border-blue-400 transition-colors cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&q=80" 
                    alt="Outdoor area camera view"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Camera Icon Decoration */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center shadow-xl z-10">
              <Camera className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Features */}
          <div className="space-y-5">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className={`bg-white rounded-2xl p-6 shadow-md border-3 ${f.color.split(' ')[2]} hover:shadow-xl transition-all transform hover:-translate-y-1`}
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className={`w-14 h-14 ${f.color.split(' ')[0]} rounded-2xl flex items-center justify-center shadow-md border-2 ${f.color.split(' ')[2]}`}>
                        <Icon className={`w-8 h-8 ${f.color.split(' ')[1]}`} />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-black text-slate-900 mb-2">
                        {f.title}
                      </h3>
                      <p className="text-slate-600 font-medium">{f.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trust badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg border-2 border-green-200">
            <Shield className="w-6 h-6 text-green-500" />
            <span className="font-bold text-slate-700">
              Trusted by <span className="text-green-600">500+</span> Happy Parents! 🎉
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
