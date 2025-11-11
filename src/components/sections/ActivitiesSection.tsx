import { Music, Ship, Palette } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ActivitiesSection = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-background">
      {/* Single 1×4 Layout */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-4">
        {/* Performing Arts */}
        <div 
          className="relative group overflow-hidden min-h-[60vh] lg:min-h-screen cursor-pointer"
          onClick={() => navigate("/performing-arts")}
        >
          <img
            src="/Performingarts.jpg"
            alt="Performing arts activities"
            className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-jois-yellow/60 to-transparent flex items-end p-6 lg:p-8">
            <div className="space-y-3 lg:space-y-4 text-white">
              <Music className="w-12 h-12 lg:w-14 lg:h-14" />
              <h2 className="font-heading text-2xl lg:text-3xl font-bold">Performing Arts</h2>
              <p className="font-body text-sm lg:text-base">
                Music, movement, and creative expression come alive as children explore rhythm,
                melody, and dance—building confidence and coordination.
              </p>
            </div>
          </div>
        </div>

        {/* Physical Education */}
        <div 
          className="relative group overflow-hidden min-h-[60vh] lg:min-h-screen cursor-pointer"
          onClick={() => navigate("/physical-education")}
        >
          <img
            src="/physical education.jpg"
            alt="Physical education activities"
            className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-jois-green/60 to-transparent flex items-end p-6 lg:p-8">
            <div className="space-y-3 lg:space-y-4 text-white">
              <Ship className="w-12 h-12 lg:w-14 lg:h-14" />
              <h2 className="font-heading text-2xl lg:text-3xl font-bold">Physical Education</h2>
              <p className="font-body text-sm lg:text-base">
                Active play, yoga, and gross motor development help children build strength, balance,
                and a healthy relationship with movement.
              </p>
            </div>
          </div>
        </div>

        {/* Flameless Cooking */}
        <div 
          className="relative group overflow-hidden min-h-[60vh] lg:min-h-screen cursor-pointer"
          onClick={() => navigate("/flameless-cooking")}
        >
          <img
            src="/Flameless Cooking.jpg"
            alt="Cooking activities"
            className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-jois-pink/60 to-transparent flex items-end p-6 lg:p-8">
            <div className="space-y-3 lg:space-y-4 text-white">
              <div className="text-4xl lg:text-5xl">👨‍🍳</div>
              <h2 className="font-heading text-2xl lg:text-3xl font-bold">Flameless Cooking</h2>
              <p className="font-body text-sm lg:text-base">
                Hands-on culinary experiences teach measurement, following instructions, and
                nutrition—all while having delicious fun!
              </p>
            </div>
          </div>
        </div>

        {/* Art & Craft */}
        <div 
          className="relative group overflow-hidden min-h-[60vh] lg:min-h-screen cursor-pointer"
          onClick={() => navigate("/art-craft")}
        >
          <img
            src="/artncraft.jpg"
            alt="Art and craft activities"
            className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-jois-blue/60 to-transparent flex items-end p-6 lg:p-8">
            <div className="space-y-3 lg:space-y-4 text-white">
              <Palette className="w-12 h-12 lg:w-14 lg:h-14" />
              <h2 className="font-heading text-2xl lg:text-3xl font-bold">Art & Craft</h2>
              <p className="font-body text-sm lg:text-base">
                From painting to sculpting, children express imagination, develop fine motor skills,
                and discover the joy of creating.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
