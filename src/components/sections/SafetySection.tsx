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

  const VIDEO_SRC = "/cctv.mp4";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <section className="relative w-full bg-white px-6 lg:px-16 pb-36 pt-16 lg:pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white rounded-full shadow-md mb-4 border border-slate-300">
            <Lock className="w-5 h-5 text-black" />
            <span className="text-sm font-black text-black uppercase">Safe & Secure</span>
          </div>

          {/* TEXT COLORS UPDATED TO BLACK */}
          <h2 className="font-heading text-4xl md:text-5xl font-black text-black mb-3">
            Live CCTV Access 📹
          </h2>
          <p className="font-body text-lg text-black max-w-2xl mx-auto">
            Watch your little ones anytime, anywhere!
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Live Video */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-transform">
              <div className="aspect-video bg-slate-100 rounded-2xl relative overflow-hidden group">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  controls
                  muted
                  playsInline
                  loop
                  preload="metadata"
                  onLoadedData={() => {
                    setVideoLoaded(true);
                    setVideoError(null);
                  }}
                  onLoadedMetadata={() => {
                    videoRef.current?.play().catch(() => {});
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => {
                    setVideoError(
                      "Cannot load video. Ensure /public/cctv.mp4 exists and is in correct format."
                    );
                    setVideoLoaded(false);
                  }}
                >
                  <source src={VIDEO_SRC} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {!videoLoaded && !videoError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
                    <div className="text-white text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mx-auto mb-2"></div>
                      <p className="text-sm font-bold">Loading video...</p>
                    </div>
                  </div>
                )}

                {/* GRADIENT REMOVED & COLOR UPDATED */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />

                <div
                  className={`absolute top-4 right-4 flex items-center gap-2 ${
                    isPlaying ? "bg-white" : "bg-white"
                  } text-black text-xs font-black px-3 py-1.5 rounded-full shadow-lg ${
                    isPlaying ? "animate-pulse" : ""
                  } pointer-events-none`}
                >
                  <Video className="w-4 h-4" />
                  {isPlaying ? "LIVE" : "PAUSED"}
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-black text-xs font-bold px-3 py-1.5 rounded-full pointer-events-none">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  HD Quality
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <Eye className="w-16 h-16 text-white drop-shadow-lg" />
                </div>

                {videoError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 p-6">
                    <div className="bg-white rounded-lg p-6 max-w-md text-center">
                      <div className="text-red-500 mb-3">
                        <Video className="w-12 h-12 mx-auto" />
                      </div>
                      <h4 className="font-bold text-slate-900 mb-2">Video Not Found</h4>
                      <p className="text-sm text-slate-600 mb-3">{videoError}</p>
                      <p className="text-xs text-slate-500">
                        Current path:{" "}
                        <code className="bg-slate-100 px-2 py-1 rounded">{VIDEO_SRC}</code>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  "/cam1.jpg",
                  "/cam2.jpg",
                  "/cam3.jpg",
                ].map((src, i) => (
                  <div
                    key={i}
                    className="aspect-video bg-slate-200 rounded-xl overflow-hidden border border-slate-300 hover:border-black transition-all cursor-pointer"
                  >
                    <img src={src} alt="Camera view" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-10 h-10 text-black" />
            </div>
          </div>

          {/* Feature Cards */}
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
                      <h3 className="font-heading text-xl font-black text-black mb-1.5">
                        {f.title}
                      </h3>
                      <p className="text-black font-medium">{f.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FINAL IMAGE ADDED AT THE BOTTOM */}
      <img
        src="/final-bottom.png"
        className="absolute bottom-0 left-0 w-full pointer-events-none select-none"
        alt="Decorative bottom"
      />
    </section>
  );
};

export default SafetySection;
