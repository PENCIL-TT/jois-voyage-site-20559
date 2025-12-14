import { Music, Ship, Palette, volleyball, cooking-pot } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ActivitiesSection = () => {
  const navigate = useNavigate();

  const activities = [
    {
      title: "Performing Arts",
      desc: "Music, movement, and creative expression come alive as children explore rhythm, melody, and dance—building confidence and coordination.",
      icon: <Music className="w-12 h-12 lg:w-14 lg:h-14" />,
      image: "/Performingarts.jpg",
      color: "from-jois-yellow/60",
      link: "/performing-arts",
    },
    {
      title: "Physical Education",
      desc: "Active play, yoga, and gross motor development help children build strength, balance, and a healthy relationship with movement.",
      icon: <volleyball className="w-12 h-12 lg:w-14 lg:h-14" />,
      image: "/physical education.jpg",
      color: "from-jois-green/60",
      link: "/physical-education",
    },
    {
      title: "Flameless Cooking",
      desc: "Hands-on culinary experiences teach measurement, following instructions, and nutrition—all while having delicious fun!",
      icon: <cooking-pot className="w-12 h-12 lg:w-14 lg:h-14" />,
      image: "/Flameless Cooking.jpg",
      color: "from-jois-pink/60",
      link: "/flameless-cooking",
    },
    {
      title: "Art & Craft",
      desc: "From painting to sculpting, children express imagination, develop fine motor skills, and discover the joy of creating.",
      icon: <Palette className="w-12 h-12 lg:w-14 lg:h-14" />,
      image: "/artncraft.jpg",
      color: "from-jois-blue/60",
      link: "/art-craft",
    },
  ];

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-background">
      <div className="w-full grid grid-cols-1 lg:grid-cols-4">
        {activities.map((item, i) => (
          <div
            key={i}
            className="relative group overflow-hidden min-h-[60vh] lg:min-h-screen cursor-pointer"
            onClick={() => navigate(item.link)}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
            />

            <div
              className={`absolute inset-0 bg-gradient-to-t ${item.color} to-transparent flex items-end p-6 lg:p-8`}
            >
              <div className="space-y-3 lg:space-y-4 text-white">
                {item.icon}
                <h2 className="font-heading text-2xl lg:text-3xl font-bold">
                  {item.title}
                </h2>
                <p className="font-body text-sm lg:text-base">{item.desc}</p>
              </div>
            </div>

            {/* Read More Button on Hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
              <button
                className="bg-white text-slate-900 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-slate-100 transition"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(item.link);
                }}
              >
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ActivitiesSection;
