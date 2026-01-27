// src/components/sections/SafetySection.tsx
import { useRef, useState } from "react";
import { Shield, Lock, Video, Star, Smartphone } from "lucide-react";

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
      <div className="max-w-4xl mx-auto"> {/* Centered max width container */}
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white rounded-full shadow-md mb-4 border border-blue-200">
            <Shield className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-black text-blue-600 uppercase tracking-wider">Your Child’s Safety, Your Peace of Mind</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-slate-900 mb-4">
            CCTV Live Footage Access at JOIS
          </h2>
          <p className="font-body text-lg text-slate-700 leading-relaxed">
            At JOIS, nothing matters more than the safety and security of every child. To give parents 
            complete confidence, we provide secure live CCTV access to our classrooms, play areas, and activity zones.
          </p>
        </div>

        {/* Main Content - Centered Single Column */}
        <div className="flex flex-col gap-12">
          
          {/* Live Video Preview Area */}
          <div className="relative w-full">
            <div className="bg-white rounded-3xl p-4 md:p-6 shadow-xl border border-slate-200">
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
                    // Providing a placeholder image if video fails to load
                    setVideoError("Secure connection required.");
                    setVideoLoaded(false);
                  }}
                >
                  <source src={VIDEO_SRC} type="video/mp4" />
                </video>

                {/* Status Badge */}
                <div className={`absolute top-4 right-4 flex items-center gap-2 ${
                  isPlaying ? "bg-red-500" : "bg-gray-500"
                } text-white text-[10px] md:text-xs font-black px-3 py-1.5 rounded-full shadow-lg z-10 ${
                  isPlaying ? "animate-pulse" : ""
                }`}>
                  <Video className="w-3 h-3 md:w-4 h-4" />
                  {isPlaying ? "LIVE FEED" : "PAUSED"}
                </div>
                
                {(!videoLoaded || videoError) && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Using your provided classroom image as the preview/placeholder */}
                    <img 
                      src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=80" 
                      alt="Classroom View" 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                       <Lock className="text-white w-12 h-12 opacity-80" />
                    </div>
                  </div>
                )}
              </div>

              {/* Sub-Views (Gallery) */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  "https://images.unsplash.com/photo-1588072432836-e10032774350?w=400&q=80",
                  "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80",
                  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&q=80",
                ].map((src, i) => (
                  <div key={i} className="aspect-video bg-slate-200 rounded-xl overflow-hidden border border-slate-300">
                    <img src={src} alt="Campus View" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Screen-Free Info Card */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-center">
            <h3 className="font-heading text-2xl font-black text-slate-900 mb-4 flex items-center justify-center gap-2">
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

          {/* Feature List */}
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              const [bg, text, border] = f.color.split(" ");
              return (
                <div
                  key={f.title}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:border-blue-200 transition-all flex flex-col items-center text-center"
                >
                  <div className={`flex-shrink-0 w-14 h-14 ${bg} ${text} rounded-2xl flex items-center justify-center border ${border} mb-4`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h4 className="font-heading text-lg font-black text-slate-900 mb-2">{f.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Footer Note */}
          <div className="pt-8 text-center border-t border-slate-100">
            <p className="text-slate-500 italic leading-relaxed">
              At JOIS, CCTV live access isn’t just about security—it’s about building a trusting 
              partnership with parents and ensuring every child grows in a space that is safe, open, and nurturing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetySection;
