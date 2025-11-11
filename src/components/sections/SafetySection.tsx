// src/components/sections/SafetySection.tsx
import { useRef, useState } from "react";
import { Camera, Shield, Clock, Eye, Lock, Monitor, Video, Star } from "lucide-react";

export const SafetySection = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Access",
      desc: "Encrypted connections with multi-factor authentication.",
      color: "bg-green-100 text-green-600 border-green-300",
    },
    {
      icon: Monitor,
      title: "HD Live Streaming",
      desc: "Adaptive, high-definition video for real-time visibility.",
      color: "bg-blue-100 text-blue-600 border-blue-300",
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      desc: "Reliable access from any device, anywhere.",
      color: "bg-purple-100 text-purple-600 border-purple-300",
    },
  ] as const;

  // Using local video from public folder
  const VIDEO_SRC = "/cctv.mp4";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <section className="w-full bg-white px-6 lg:px-16 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white rounded-full shadow-md mb-4 border border-blue-200">
            <Lock className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-black text-blue-600 uppercase">Safe & Secure</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-slate-900 mb-3">
            Live CCTV Access 📹
          </h2>
          <p className="font-body text-lg text-slate-700 max-w-2xl mx-auto">
            Watch your little ones anytime, anywhere! 👀
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Live Video */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-transform">
              <div className="aspect-video bg-slate-100 rounded-2xl relative overflow-hidden group">
                {/* 🎥 Working Video */}
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  controls
                  muted
                  playsInline
                  loop
                  preload="metadata"
                  onLoadedData={() => {
                    console.log("Video loaded successfully");
                    setVideoLoaded(true);
                    setVideoError(null);
                  }}
                  onLoadedMetadata={() => {
                    if (videoRef.current) {
                      videoRef.current.play().catch((err) => {
                        console.log("Auto-play prevented (click play):", err);
                      });
                    }
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={(e) => {
                    const video = e.currentTarget as HTMLVideoElement;
                    console.error("Video error:", video.error);
                    setVideoError(`Cannot load video. Check: 1) File exists at /public/cctv.mp4 2) Filename is lowercase 3) Format is MP4/H.264`);
                    setVideoLoaded(false);
                  }}
                >
                  <source src={VIDEO_SRC} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Loading indicator */}
                {!videoLoaded && !videoError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
                    <div className="text-white text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mx-auto mb-2"></div>
                      <p className="text-sm font-bold">Loading video...</p>
                    </div>
                  </div>
                )}

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

                {/* Live Badge */}
                <div className={`absolute top-4 right-4 flex items-center gap-2 ${isPlaying ? 'bg-red-500' : 'bg-gray-500'} text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg ${isPlaying ? 'animate-pulse' : ''} pointer-events-none`}>
                  <Video className="w-4 h-4" />
                  {isPlaying ? 'LIVE' : 'PAUSED'}
                </div>

                {/* HD Quality Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold px-3 py-1.5 rounded-full pointer-events-none">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  HD Quality
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <Eye className="w-16 h-16 text-white drop-shadow-lg" />
                </div>

                {/* Error message */}
                {videoError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 p-6">
                    <div className="bg-white rounded-lg p-6 max-w-md text-center">
                      <div className="text-red-500 mb-3">
                        <Video className="w-12 h-12 mx-auto" />
                      </div>
                      <h4 className="font-bold text-slate-900 mb-2">Video Not Found</h4>
                      <p className="text-sm text-slate-600 mb-3">{videoError}</p>
                      <p className="text-xs text-slate-500">Current path: <code className="bg-slate-100 px-2 py-1 rounded">{VIDEO_SRC}</code></p>
                    </div>
                  </div>
                )}
              </div>

              {/* Small preview thumbnails */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&q=80",
                  "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80",
                  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&q=80",
                ].map((src, i) => (
                  <div
                    key={i}
                    className="aspect-video bg-slate-200 rounded-xl overflow-hidden border border-slate-300 hover:border-blue-400 transition-all cursor-pointer"
                  >
                    <img src={src} alt="Camera view" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative camera icon */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Right side feature cards */}
          <div className="space-y-5">
            {features.map((f) => {
              const Icon = f.icon;
              const [bg, text, border] = f.color.split(" ");
              return (
                <div
                  key={f.title}
                  className={`bg-white rounded-2xl p-6 shadow-md border ${border} hover:shadow-lg transition-all hover:-translate-y-1`}
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div
                        className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center shadow-sm border ${border}`}
                      >
                        <Icon className={`w-8 h-8 ${text}`} />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-black text-slate-900 mb-1.5">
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

        {/* Trust badge footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-md border border-slate-200">
            <Shield className="w-6 h-6 text-green-500" />
            <span className="font-bold text-slate-700">
              Trusted by <span className="text-green-600 font-extrabold">500+</span> Happy Parents 🎉
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetySection;
