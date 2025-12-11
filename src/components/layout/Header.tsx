import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import logo from "@/assets/jois-logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { ContactDialog } from "@/components/ContactDialog";

interface HeaderProps {
  scrollProgress: number;
}

export const Header = ({ scrollProgress }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // If we are on the founders page (or any other page), we might not want transparent header
  // logic can remain, but scrollProgress acts on the current window scroll
  const isAtHero = scrollProgress < 8 && location.pathname === "/";

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);

    // ✅ Special handling for Founder: Redirect to /founders path
    if (sectionId === "founder") {
      navigate("/founders");
      return;
    }

      if (sectionId === "careers") {
      navigate("/careers");
      return;
    }

    // Default handling for other sections (Scroll)
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-300 border-b
        ${isAtHero 
          ? "bg-transparent border-transparent text-white" 
          : "bg-white border-gray-200 shadow-sm text-black"
        }
      `}
      style={{ backgroundColor: isAtHero ? "transparent" : "white" }}
    >
      {/* Scroll progress bar */}
      <div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-jois-pink via-jois-yellow to-jois-green transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="container mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between">

        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="JOIS Logo" className="h-10 lg:h-14 w-auto" />

          <div className="hidden sm:block">
            <h1
              className={`
                font-heading text-lg lg:text-xl font-bold leading-tight
                ${isAtHero ? "text-white" : "text-black"}
              `}
            >
              <span className="text-jois-pink">Junior</span>{" "}
              <span className="text-jois-green">Odyssey</span>
            </h1>

            <p className={`text-xs ${isAtHero ? "text-white/80" : "text-gray-600"}`}>
              International School
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {[
            ["hero", "Home"],
            ["about", "About"],
            ["programs", "Programs"],
            ["curriculum", "Curriculum"],
            ["schedule", "Schedule"],
            ["founder", "Founder"], // Will trigger route change now
            ["careers", "Careers"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className={`
                font-body text-sm lg:text-base transition-all duration-300 hover:scale-110
                ${isAtHero ? "text-white hover:text-white/70" : "text-black hover:text-jois-blue"}
              `}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Desktop Buttons: Apply Now + Contact Us */}
        <div className="hidden lg:flex items-center gap-4">
          <Button
            onClick={() => window.open("/apply-now", "_blank")}
            className={`
              px-5 py-2 font-semibold transition duration-300
              ${isAtHero 
                ? "bg-jois-green text-white hover:bg-jois-green/90" 
                : "bg-jois-pink text-white hover:bg-jois-pink/90"
              }
            `}
          >
            Apply Now
          </Button>

          <Button
            onClick={() => setIsContactOpen(true)}
            className={`
              px-5 py-2 font-semibold transition duration-300
              ${isAtHero 
                ? "bg-white text-black hover:bg-white/90" 
                : "bg-jois-blue text-white hover:bg-jois-blue/90"
              }
            `}
          >
            Contact Us
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={isAtHero ? "text-white" : "text-black"}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[280px]">
              <nav className="flex flex-col gap-4 mt-8">
                {[
                  ["hero", "Home"],
                  ["about", "About"],
                  ["programs", "Programs"],
                  ["curriculum", "Curriculum"],
                  ["schedule", "Schedule"],
                  ["founder", "Founder"], // Will trigger route change now
                  ["careers", "Careers"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => handleNavClick(id)}
                    className="text-lg p-2 text-left hover:text-jois-blue"
                  >
                    {label}
                  </button>
                ))}

                {/* Apply Now (Mobile) */}
                <Button
                  onClick={() => {
                    window.open("https://forms.gle/mPA5d7kh89iwaPTw8", "_blank");
                    setIsMobileMenuOpen(false);
                  }}
                  className="mt-6 bg-jois-pink text-white font-bold w-full"
                >
                  Apply Now
                </Button>

                {/* Contact Us (Mobile) */}
                <Button
                  onClick={() => {
                    setIsContactOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="bg-jois-blue text-white font-bold w-full"
                >
                  Contact Us
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />
    </header>
  );
};
