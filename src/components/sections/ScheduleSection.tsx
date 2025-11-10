import { Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const ScheduleSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const scheduleItems = [
    {
      time: "9:00 AM",
      title: "Starting the Day with Smiles",
      description:
        "Circle time, greetings, settling in with morning songs and activities",
      character: "🟡",
      characterName: "Sunny Minion",
      // theme
      tone: {
        bg: "bg-yellow-100",
        ribbon: "bg-[#ffd54f]",
        text: "text-yellow-900",
        bubble: "bg-yellow-200",
        shadow: "shadow-yellow-200/60",
      },
      img: "https://images.unsplash.com/photo-1529158062015-cad636e2059b?q=80&w=800&auto=format&fit=crop",
    },
    {
      time: "10:45 - 11:10 AM",
      title: "Quick Bites Break",
      description: "Light snacks to recharge little learners",
      character: "🐭",
      characterName: "Jerry Mouse",
      tone: {
        bg: "bg-rose-100",
        ribbon: "bg-[#ffb3c1]",
        text: "text-rose-900",
        bubble: "bg-rose-200",
        shadow: "shadow-rose-200/60",
      },
      img: "https://images.unsplash.com/photo-1542691457-cbe4df041eb2?q=80&w=800&auto=format&fit=crop",
    },
    {
      time: "12:30 PM",
      title: "Wrap-up Time (Toddlers & Pre-KG)",
      description: "Storytime, reflection, and getting ready to go home",
      character: "🐱",
      characterName: "Tom Cat",
      tone: {
        bg: "bg-blue-100",
        ribbon: "bg-[#90caf9]",
        text: "text-blue-900",
        bubble: "bg-blue-200",
        shadow: "shadow-blue-200/60",
      },
      img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
    },
    {
      time: "12:30 PM",
      title: "Lunch Time (KG 1 & KG 2)",
      description:
        "Nutritious meals shared together in a happy, social setting",
      character: "🐸",
      characterName: "Kermit Frog",
      tone: {
        bg: "bg-green-100",
        ribbon: "bg-[#a5d6a7]",
        text: "text-green-900",
        bubble: "bg-green-200",
        shadow: "shadow-green-200/60",
      },
      img: "https://images.unsplash.com/photo-1524594227084-5e4c59ef2a06?q=80&w=800&auto=format&fit=crop",
    },
    {
      time: "2:00 PM",
      title: "Time to Head Home",
      description:
        "Saying goodbye, heading home with smiles and stories to share",
      character: "🐶",
      characterName: "Snoopy Dog",
      tone: {
        bg: "bg-pink-100",
        ribbon: "bg-[#f48fb1]",
        text: "text-pink-900",
        bubble: "bg-pink-200",
        shadow: "shadow-pink-200/60",
      },
      img: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="schedule"
      className="w-full bg-gradient-to-br from-background via-muted/30 to-background px-6 lg:px-16 py-12 lg:py-16"
    >
      {/* Header */}
      <div className="text-center mb-10">
        <Clock className="w-10 h-10 lg:w-12 lg:h-12 mx-auto mb-3 text-jois-pink" />
        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold mb-2 text-gray-900">
          A Day at JOIS Preschool
        </h2>
        <p className="font-body text-sm md:text-base lg:text-lg text-gray-600">
          Every day is filled with joy, learning, and discovery
        </p>
      </div>

      {/* Cards — reference style (2 columns, big soft cards) */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {scheduleItems.map((item, idx) => (
          <div
            key={idx}
            className={`relative rounded-3xl ${item.tone.bg} ${item.tone.text} shadow-xl ${item.tone.shadow} overflow-hidden`}
          >
            {/* Inner padding wrapper */}
            <div
              className={`relative p-6 sm:p-8 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
              }`}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              {/* Ribbon Title (like the screenshot) */}
              <div className="relative inline-block">
                <div
                  className={`relative ${item.tone.ribbon} text-gray-900 font-extrabold text-xl sm:text-2xl rounded-l-2xl rounded-r-md pl-5 pr-8 py-2 leading-none`}
                >
                  {/* the label text */}
                  {item.title}
                  {/* ribbon notch (triangle) */}
                  <span
                    className="absolute top-0 right-[-16px] w-0 h-0"
                    style={{
                      borderTop: "16px solid transparent",
                      borderBottom: "16px solid transparent",
                      borderLeft: `16px solid`,
                      borderLeftColor: "inherit",
                    }}
                  />
                </div>
              </div>

              {/* Badges row (character + name) */}
              <div className="mt-4 flex items-center gap-3">
                <span className={`inline-flex items-center justify-center h-9 px-3 rounded-full ${item.tone.bubble} text-gray-900 text-sm font-semibold`}>
                  <span className="text-lg mr-1.5">{item.character}</span>
                  {item.time}
                </span>
                <span className="inline-flex items-center justify-center h-9 px-3 rounded-full bg-white/80 backdrop-blur text-gray-800 text-[12px] font-bold">
                  {item.characterName}
                </span>
              </div>

              {/* Content + Image row */}
              <div className="mt-5 grid grid-cols-[1fr_auto] gap-6 items-end">
                {/* Left copy — keep your content unchanged */}
                <div className="text-gray-800">
                  <p className="font-body text-[15px] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Right image (soft rounded, inside the card) */}
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={item.img}
                    alt=""
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScheduleSection;
