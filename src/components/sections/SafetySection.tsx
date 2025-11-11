// src/components/sections/SafetySection.tsx
export const SafetySection = () => {
  return (
    <section className="w-full bg-white px-6 lg:px-16 py-16 lg:py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 text-center mb-8">
          Live CCTV Feed
        </h2>

        <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
          <div className="aspect-video bg-black">
            <video
              src="/cctv.mp4" // ✅ Ensure file name matches exactly (lowercase)
              className="w-full h-full object-cover"
              controls
              autoPlay
              muted
              playsInline
              loop
              preload="auto"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetySection;
