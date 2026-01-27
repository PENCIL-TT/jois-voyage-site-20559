// src/components/sections/SafetySection.tsx
import { useRef, useState } from "react";
import { Camera, Shield, Clock, Eye, Lock, Monitor, Video, Star, Smartphone } from "lucide-react";

export const SafetySection = () => {
  const features = [
    {
      icon: Shield,
      title: "How It Works",
      desc: "Parents receive secure login access to view real-time footage. Cameras are installed in all key child spaces for transparency.",
      color: "bg-green-100 text-green-600 border-green-300",
    },
    {
      icon: Star,
      title: "Benefits for Parents",
      desc: "Peace of mind knowing your child is safe and happy, with full transparency in daily routines and activities.",
      color: "bg-blue-100 text-blue-600 border-blue-300",
    },
    {
      icon: Lock,
      title: "Privacy & Trust",
      desc: "The system ensures privacy, safety, and controlled access at all times to build a trusting partnership between home and school.",
      color: "bg-purple-100 text-purple-600 border-purple-300",
    },
  ] as const;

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
            <Shield className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-black text-blue-600 uppercase tracking-wider">Your Child’s Safety, Your Peace of Mind</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-slate-900 mb-4">
            CCTV Live Footage Access at JOIS
          </h2>
          <p className="font-body text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed">
            At JOIS, nothing matters more than the safety and security of every child. To give parents 
            complete confidence, we provide secure live CCTV access to our classrooms, play areas, and activity zones.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Live Video Preview Column */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200">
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
                    setVideoError("Secure connection required for live stream.");
                    setVideoLoaded(false);
                  }}
                >
                  <source src={VIDEO_SRC} type="video/mp4" />
                </video>

                {!videoLoaded && !videoError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
                    <div className="text-white text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mx-auto mb-2"></div>
                      <p className="text-sm font-bold">Connecting to Secure Feed...</p>
                    </div>
                  </div>
                )}

                <div className={`absolute top-4 right-4 flex items-center gap-2 ${
                  isPlaying ? "bg-red-500" : "bg-gray-500"
                } text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg ${
                  isPlaying ? "animate-pulse" : ""
                }`}>
                  <Video className="w-4 h-4" />
                  {isPlaying ? "LIVE FEED" : "PAUSED"}
                </div>
                
                {videoError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 p-6 text-center">
                    <div className="text-white">
                      <Lock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p className="text-sm font-medium">Encrypted Live Access Restricted to Enrolled Parents</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Gallery / Angles */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&q=80",
                  "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80",
                  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&q=80",
                ].map((src, i) => (
                  <div key={i} className="aspect-video bg-slate-200 rounded-xl overflow-hidden border border-slate-300">
                    <img src={src} alt="Campus View" className="w-full h-full object-cover grayscale-[50%]" />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 hidden md:flex w-24 h-24 bg-blue-600 rounded-2xl items-center justify-center shadow-2xl rotate-12">
               <Monitor className="w-12 h-12 text-white -rotate-12" />
            </div>
          </div>

          {/* Content Column */}
          <div className="flex flex-col gap-8">
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="font-heading text-2xl font-black text-slate-900 mb-4 flex items-center gap-2">
                <Smartphone className="text-blue-500" /> Screen-Free Campus
              </h3>
              <p className="text-slate-700 leading-relaxed mb-4">
                At JOIS, we believe young children learn best through real-world experiences. 
                Our campus is thoughtfully designed to be <strong>screen-free</strong>, encouraging hands-on exploration, 
                meaningful interactions, movement, and imaginative play.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Children engage with people, materials, nature, and experiences that support healthy brain 
                development, social skills, focus, and emotional well-being.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((f) => {
                const Icon = f.icon;
                const [bg, text, border] = f.color.split(" ");
                return (
                  <div
                    key={f.title}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-blue-200 transition-all"
                  >
                    <div className="flex gap-4 items-start">
                      <div className={`flex-shrink-0 w-12 h-12 ${bg} ${text} rounded-xl flex items-center justify-center border ${border}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-heading text-lg font-black text-slate-900 mb-1">{f.title}</h4>
                        <p className="text-slate-600 text-sm leading-snug">{f.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 italic max-w-3xl mx-auto">
            At JOIS, CCTV live access isn’t just about security—it’s about building a trusting 
            partnership with parents and ensuring every child grows in a space that is safe, open, and nurturing.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SafetySection;
