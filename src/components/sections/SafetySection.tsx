/* ...imports above... */
import { useEffect, useRef, useState } from "react";

/* inside SafetySection component ... */

const VIDEO_PATH = "/CCTV.mp4"; // put the file in /public as CCTV.mp4 (no spaces, recommended)

const encodedSrc = encodeURI(VIDEO_PATH) + "?v=1"; // cache-bust to avoid stale asset
const videoRef = useRef<HTMLVideoElement | null>(null);
const [videoError, setVideoError] = useState<string | null>(null);

/* ...in JSX, replace ONLY the <img> / <video> block inside the big aspect-video box with this: */

<div className="aspect-video bg-slate-100 rounded-2xl relative overflow-hidden group">
  <video
    ref={videoRef}
    className="w-full h-full object-cover"
    src={encodedSrc}
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    controls
    onCanPlay={() => {
      setVideoError(null);
      // try to ensure autoplay actually starts
      try {
        videoRef.current?.play().catch(() => {/* ignore */});
      } catch {}
    }}
    onError={() => {
      setVideoError("Video failed to load. Check path/case or codec.");
    }}
  >
    {/* Optional WEBM fallback if you have it in /public */}
    {/* <source src="/CCTV.webm?v=1" type="video/webm" /> */}
    <source src={encodedSrc} type='video/mp4; codecs="avc1.42E01E, mp4a.40.2"' />
    Your browser does not support the video tag.
  </video>

  {/* Top gradient – no pointer events so it won't block controls */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

  {/* Live Badge */}
  <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg animate-pulse pointer-events-none">
    <Video className="w-4 h-4" />
    LIVE
  </div>

  {/* HD Badge */}
  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold px-3 py-1.5 rounded-full pointer-events-none">
    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
    HD Quality
  </div>

  {/* Hover Eye Overlay */}
  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
    <Eye className="w-16 h-16 text-white drop-shadow-lg" />
  </div>

  {/* Tiny diagnostic message (remove after it works) */}
  {videoError && (
    <div className="absolute bottom-2 right-2 text-[11px] bg-white/90 text-red-600 px-2 py-1 rounded">
      {videoError}
    </div>
  )}
</div>
