import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChefHat, ArrowLeft, Home } from "lucide-react";

const FlamelessCooking = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header scrollProgress={0} />
      
      {/* Hero Section */}
      <section className="relative w-full min-h-[50vh] flex items-center justify-center overflow-hidden">
        <img
          src="/Flameless Cooking.jpg"
          alt="Flameless cooking at JOIS"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-jois-pink/40 via-jois-pink/60 to-background" />
        
        <div className="relative z-10 text-center text-white px-6 py-12">
          <div className="text-6xl lg:text-7xl mb-6">👨‍🍳</div>
          <h1 className="font-heading text-4xl lg:text-6xl font-bold mb-4">
            Flameless Cooking
          </h1>
          <p className="font-body text-xl lg:text-2xl max-w-3xl mx-auto">
            The Kitchen as a Joyful Classroom
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 lg:py-24">
        <div className="space-y-12">
          {/* Introduction */}
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-foreground/80 leading-relaxed">
              At JOIS, we believe the kitchen can be a joyful classroom! Our flameless cooking
              sessions introduce children to the world of food in a safe, engaging, and hands-on way.
            </p>
          </div>

          {/* Skills Developed */}
          <div className="bg-gradient-to-br from-jois-pink/10 to-jois-pink/5 rounded-2xl p-8 lg:p-10 border border-jois-pink/20">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              What Children Discover & Develop
            </h2>
            <p className="text-lg text-foreground/80 mb-6">
              Through simple, no-heat recipes, children discover and develop:
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-white/50 rounded-xl p-6">
                <div className="text-3xl mb-3">🎨</div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Creativity</h3>
                <p className="text-foreground/70">
                  Decorating, assembling, and experimenting with food
                </p>
              </div>
              <div className="bg-white/50 rounded-xl p-6">
                <div className="text-3xl mb-3">✋</div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Fine Motor Skills</h3>
                <p className="text-foreground/70">
                  Mixing, spreading, scooping, and rolling
                </p>
              </div>
              <div className="bg-white/50 rounded-xl p-6">
                <div className="text-3xl mb-3">🔬</div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Math & Science</h3>
                <p className="text-foreground/70">
                  Measuring, counting, and observing changes
                </p>
              </div>
              <div className="bg-white/50 rounded-xl p-6">
                <div className="text-3xl mb-3">🥗</div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Healthy Eating & Hygiene</h3>
                <p className="text-foreground/70">
                  Enjoying fresh fruits, vegetables, and wholesome snacks while learning dining etiquette
                </p>
              </div>
            </div>
          </div>

          {/* Additional Learning */}
          <div className="bg-card rounded-2xl p-8 lg:p-10 border border-border">
            <h3 className="font-heading text-2xl font-bold mb-4 text-foreground">
              Essential Life Skills
            </h3>
            <p className="text-lg text-foreground/80 leading-relaxed">
              These sessions also give children a chance to explore traditional foods and understand the
              value of avoiding junk food.
            </p>
          </div>

          {/* Closing Message */}
          <div className="bg-gradient-to-br from-jois-pink/20 to-jois-pink/10 rounded-2xl p-8 lg:p-10 text-center border border-jois-pink/30">
            <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-foreground">
              More Than Just Cooking
            </h3>
            <p className="text-lg text-foreground/80 leading-relaxed">
              It's about building confidence, independence, and joy. Our little
              chefs at JOIS learn that preparing food can be fun, healthy, and meaningful.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              onClick={() => navigate("/")}
              size="lg"
              className="bg-jois-pink hover:bg-jois-pink/90 text-white font-bold"
            >
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Button>
            <Button
              onClick={() => navigate("/#programs")}
              variant="outline"
              size="lg"
              className="font-bold"
            >
              Explore Programs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FlamelessCooking;
