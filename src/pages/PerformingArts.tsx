import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Music, ArrowLeft, Home } from "lucide-react";

const PerformingArts = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header scrollProgress={0} />
      
      {/* Hero Section */}
      <section className="relative w-full min-h-[50vh] flex items-center justify-center overflow-hidden">
        <img
          src="/Performingarts.jpg"
          alt="Performing arts at JOIS"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-jois-yellow/40 via-jois-yellow/60 to-background" />
        
        <div className="relative z-10 text-center text-white px-6 py-12">
          <Music className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-6" />
          <h1 className="font-heading text-4xl lg:text-6xl font-bold mb-4">
            Performing Arts
          </h1>
          <p className="font-body text-xl lg:text-2xl max-w-3xl mx-auto">
            Bringing Learning to Life Through Music & Movement
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 lg:py-24">
        <div className="space-y-12">
          {/* Introduction */}
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-foreground/80 leading-relaxed">
              At JOIS, we place creative expression at the heart of learning. Music and dance are not
              just activities—they are powerful tools that nurture emotional, social, and cognitive
              growth.
            </p>
          </div>

          {/* Music & Movement in Curriculum */}
          <div className="bg-gradient-to-br from-jois-yellow/10 to-jois-yellow/5 rounded-2xl p-8 lg:p-10 border border-jois-yellow/20">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Music & Movement in the Curriculum
            </h2>
            <ul className="space-y-4 text-lg text-foreground/80">
              <li className="flex items-start gap-3">
                <span className="text-jois-yellow text-2xl">♪</span>
                <span>Integrated into everyday learning</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-jois-yellow text-2xl">♪</span>
                <span>Guided by skilled and caring instructors</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-jois-yellow text-2xl">♪</span>
                <span>Conducted in safe, child-friendly spaces</span>
              </li>
            </ul>
          </div>

          {/* Benefits */}
          <div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Benefits Beyond the Stage
            </h2>
            <p className="text-lg text-foreground/80 mb-6">Through performing arts, children:</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <p className="text-foreground">✨ Build confidence and self-expression</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <p className="text-foreground">💬 Strengthen communication and social skills</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <p className="text-foreground">🤸 Develop coordination and body awareness</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <p className="text-foreground">🎭 Experience the joy of collaborative learning</p>
              </div>
            </div>
          </div>

          {/* Closing Message */}
          <div className="bg-gradient-to-br from-jois-yellow/20 to-jois-yellow/10 rounded-2xl p-8 lg:p-10 text-center border border-jois-yellow/30">
            <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-foreground">
              A Joyful, Nurturing Environment
            </h3>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Every performance, rhythm, and movement shapes well-rounded individuals who are
              ready to shine—both in the classroom and beyond.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              onClick={() => navigate("/")}
              size="lg"
              className="bg-jois-yellow hover:bg-jois-yellow/90 text-gray-900 font-bold"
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

export default PerformingArts;
