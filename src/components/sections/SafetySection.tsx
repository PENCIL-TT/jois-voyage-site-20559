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
    <section className="w-full bg-white px-6 lg:px-16 py-16 lg:py-24">
      {/* Container limited to 6xl and centered to pull the content away from the screen edges */}
      <div className="max-w-6xl mx-auto"> 
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white rounded-full shadow-md mb-4 border border-blue-200">
            <Shield className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-black text-blue-600 uppercase tracking-wider">Your Child’s Safety, Your Peace of Mind</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-slate-900 mb-4">
            CCTV Live Footage Access at JOIS
          </h2>
          <p className="font-body text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            At JOIS, nothing matters more than the safety and security of every child. To give parents 
            complete confidence, we provide secure live CCTV access.
          </p>
        </div>

        {/* Side-by-Side Content centered within the container */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          
          {/* Left Column: Visuals */}
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-4 shadow-xl border border-slate-200">
              <div className="aspect-video bg-slate-100 rounded-2xl relative overflow-hidden group">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  controls
                  muted
                  playsInline
                  loop
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => setVideoError("Connection error")}
                >
                  <source src={VIDEO_SRC} type="video/mp4" />
                </video>

                {/* Status Overlay */}
                <div className={`absolute top-4 right-4 flex items-center gap-2 ${
                  isPlaying ? "bg-red-500" : "bg-gray-500"
                } text-white text-[10px] font-black px-3 py-1.5 rounded-full z-10 shadow-lg`}>
                  <Video className="w-3 h-3" />
                  {isPlaying ? "LIVE FEED" : "PAUSED"}
                </div>

                {/* Placeholder image from your screenshot if video isn't active */}
                {!isPlaying && (
                  <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />
                )}
              </div>

              {/* Grid Gallery underneath main video */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-video bg-slate-200 rounded-xl overflow-hidden border border-slate-100 shadow-inner">
                     <img 
                      src={`https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80`} 
                      className="w-full h-full object-cover opacity-80" 
                      alt="CCTV Angle"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Info & Features */}
          <div className="flex flex-col gap-6">
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="font-heading text-2xl font-black text-slate-900 mb-4 flex items-center gap-3">
                <Smartphone className="text-blue-500 w-6 h-6" /> Screen-Free Campus
              </h3>
              <p className="text-slate-700 leading-relaxed mb-4">
                At JOIS, we believe young children learn best through real-world experiences. 
                Our campus is thoughtfully designed to be <strong>screen-free</strong>, encouraging hands-on exploration.
              </p>
              <p className="text-slate-700 text-sm leading-relaxed">
                Children engage with people, materials, nature, and experiences that support healthy brain 
                development, social skills, and emotional well-being.
              </p>
            </div>

            {/* Vertical Feature List */}
            <div className="space-y-4">
              {features.map((f) => {
                const Icon = f.icon;
                const [bg, text, border] = f.color.split(" ");
                return (
                  <div key={f.title} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex gap-4 items-start">
                    <div className={`flex-shrink-0 w-12 h-12 ${bg} ${text} rounded-xl flex items-center justify-center border ${border}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-black text-slate-900 mb-1">{f.title}</h4>
                      <p className="text-slate-600 text-sm leading-snug">{f.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Centered Footer Paragraph */}
        <div className="mt-20 text-center border-t border-slate-100 pt-10">
          <p className="text-slate-500 italic max-w-3xl mx-auto leading-relaxed">
            At JOIS, CCTV live access isn’t just about security—it’s about building a trusting 
            partnership with parents and ensuring every child grows in a space that is safe, open, and nurturing.
          </p>
        </div>

      </div>
    </section>
  );
};

export default SafetySection;
