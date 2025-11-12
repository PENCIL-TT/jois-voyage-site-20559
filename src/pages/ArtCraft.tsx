import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Palette, Home } from "lucide-react";

const ArtCraft = () => {
  const navigate = useNavigate();

  const benefits = [
    {
      title: "Boosts Creativity & Imagination",
      icon: "🎨",
      points: [
        "Children learn to think outside the box by experimenting with colors, textures, and materials",
        "They explore self-expression, turning simple shapes into stories or objects",
      ],
    },
    {
      title: "Develops Fine Motor Skills",
      icon: "✂️",
      points: [
        "Activities like cutting, tearing, painting, or threading beads strengthen hand–eye coordination and finger muscles, preparing children for writing",
      ],
    },
    {
      title: "Builds Confidence & Independence",
      icon: "⭐",
      points: [
        "Completing an art piece gives children pride in their work",
        "Making choices (what color to use, what shape to create) fosters independence",
      ],
    },
    {
      title: "Encourages Cognitive Growth",
      icon: "🧠",
      points: [
        "Sorting colors, recognizing patterns, and sequencing steps improve problem-solving and critical thinking",
        "Crafts often involve counting, symmetry, and spatial awareness",
      ],
    },
    {
      title: "Strengthens Social & Emotional Development",
      icon: "❤️",
      points: [
        "Group projects teach teamwork, patience, and sharing",
        "Art is a safe way to express emotions—joy, curiosity, or even frustration",
      ],
    },
    {
      title: "Supports Language Development",
      icon: "💬",
      points: [
        "While creating, children describe what they're making, improving vocabulary",
        "Storytelling through art connects language and creativity",
      ],
    },
    {
      title: "Introduces Culture & Traditions",
      icon: "🌍",
      points: [
        "Crafts around festivals, seasons, or community helpers connect children to heritage and the world around them",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header scrollProgress={0} />

      {/* Hero Section */}
      <section
        className="relative w-full min-h-[60vh] lg:min-h-[72vh] flex items-center justify-center overflow-hidden"
        aria-label="Art & Craft hero"
      >
        {/* Image - hidden on mobile */}
        <img
          src="/draw.png"
          alt="Child drawing with crayons"
          className="absolute inset-0 w-full h-full object-cover hidden md:block animate-fade-in-up"
          style={{ objectPosition: "center 35%" }}
          loading="eager"
        />

        {/* Soft overlay + feathered bottom - desktop only */}
        <div className="absolute inset-0 hidden md:block [mask-image:linear-gradient(to_bottom,black,black,black,rgba(0,0,0,0)_92%)]">
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-jois-blue/20 via-jois-blue/30 to-transparent" />
        </div>

        {/* Mobile background */}
        <div className="absolute inset-0 md:hidden bg-gradient-to-br from-jois-blue/20 to-jois-green/20" />

        {/* Copy */}
        <div className="relative z-10 text-center px-6 py-20">
          <Palette className="w-14 h-14 lg:w-20 lg:h-20 mx-auto mb-5 drop-shadow text-jois-blue md:text-white" />
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 drop-shadow-md text-foreground md:text-white">
            Art &amp; Craft
          </h1>
          <p className="font-body text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto drop-shadow text-foreground/80 md:text-white">
            Essential for Holistic Learning &amp; Growth
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="space-y-12">
          {/* Introduction */}
          <div className="text-center mb-12">
            <p className="text-lg lg:text-xl text-foreground/80 leading-relaxed max-w-4xl mx-auto">
              Art &amp; craft are not &quot;extra&quot;—they are essential. They help children learn,
              grow, and express themselves holistically, making learning joyful and meaningful.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="space-y-8">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-center mb-10 text-foreground">
              Why Art &amp; Craft Matter
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-jois-blue/5 to-jois-blue/10 rounded-2xl p-6 lg:p-8 border border-jois-blue/20 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-4xl">{benefit.icon}</span>
                    <h3 className="font-heading text-xl lg:text-2xl font-bold text-foreground">
                      {benefit.title}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {benefit.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-foreground/80">
                        <span className="text-jois-blue mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Closing Message */}
          <div className="bg-gradient-to-br from-jois-blue/20 to-jois-blue/10 rounded-2xl p-8 lg:p-12 text-center border border-jois-blue/30 mt-16">
            <div className="text-5xl mb-4">🎨✨</div>
            <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-foreground">
              The Power of Creative Expression
            </h3>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl mx-auto">
              Art and craft activities at JOIS are thoughtfully integrated into our curriculum,
              ensuring every child has the opportunity to explore, create, and grow through
              hands-on creative experiences.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              onClick={() => navigate("/")}
              size="lg"
              className="bg-jois-blue hover:bg-jois-blue/90 text-white font-bold"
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

export default ArtCraft;
