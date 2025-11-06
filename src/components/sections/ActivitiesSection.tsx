import { Music, Ship, Palette } from "lucide-react";
import performingArtsImage from "@/assets/performing-arts.jpg";
import physicalEdImage from "@/assets/physical-education.jpg";
import cookingImage from "@/assets/cooking.jpg";
import artCraftImage from "@/assets/art-craft.jpg";

export const ActivitiesSection = () => {
  return (
    <>
      {/* Performing Arts & PE */}
      <section className="w-full min-h-screen flex items-center justify-center bg-background">
        <div className="w-full h-full grid lg:grid-cols-2">
          <div className="relative group overflow-hidden min-h-[50vh] lg:min-h-screen">
            <img
              src={performingArtsImage}
              alt="Performing arts activities"
              className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jois-yellow/90 to-transparent flex items-end p-6 lg:p-12">
              <div className="space-y-3 lg:space-y-4 text-foreground">
                <Music className="w-12 h-12 lg:w-16 lg:h-16" />
                <h2 className="font-heading text-2xl lg:text-4xl font-bold">Performing Arts</h2>
                <p className="font-body text-sm lg:text-lg">
                  Music, movement, and creative expression come alive as children
                  explore rhythm, melody, and dance—building confidence and
                  coordination.
                </p>
              </div>
            </div>
          </div>

          <div className="relative group overflow-hidden min-h-[50vh] lg:min-h-screen">
            <img
              src={physicalEdImage}
              alt="Physical education activities"
              className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jois-green/90 to-transparent flex items-end p-6 lg:p-12">
              <div className="space-y-3 lg:space-y-4 text-foreground">
                <Ship className="w-12 h-12 lg:w-16 lg:h-16" />
                <h2 className="font-heading text-2xl lg:text-4xl font-bold">Physical Education</h2>
                <p className="font-body text-sm lg:text-lg">
                  Active play, yoga, and gross motor development help children
                  build strength, balance, and a healthy relationship with
                  movement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cooking & Art */}
      <section className="w-full min-h-screen flex items-center justify-center bg-background">
        <div className="w-full h-full grid lg:grid-cols-2">
          <div className="relative group overflow-hidden min-h-[50vh] lg:min-h-screen">
            <img
              src={cookingImage}
              alt="Cooking activities"
              className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jois-pink/90 to-transparent flex items-end p-6 lg:p-12">
              <div className="space-y-3 lg:space-y-4 text-primary-foreground">
                <div className="text-4xl lg:text-6xl">👨‍🍳</div>
                <h2 className="font-heading text-2xl lg:text-4xl font-bold">Flameless Cooking</h2>
                <p className="font-body text-sm lg:text-lg">
                  Hands-on culinary experiences teach measurement, following
                  instructions, and nutrition—all while having delicious fun!
                </p>
              </div>
            </div>
          </div>

          <div className="relative group overflow-hidden min-h-[50vh] lg:min-h-screen">
            <img
              src={artCraftImage}
              alt="Art and craft activities"
              className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jois-blue/90 to-transparent flex items-end p-6 lg:p-12">
              <div className="space-y-3 lg:space-y-4 text-primary-foreground">
                <Palette className="w-12 h-12 lg:w-16 lg:h-16" />
                <h2 className="font-heading text-2xl lg:text-4xl font-bold">Art & Craft</h2>
                <p className="font-body text-sm lg:text-lg">
                  From painting to sculpting, children express imagination,
                  develop fine motor skills, and discover the joy of creating.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
