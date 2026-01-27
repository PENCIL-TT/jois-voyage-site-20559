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
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isScrolled = scrollProgress > 5 || location.pathname !== "/";

  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false);
    if (sectionId === "founder") return navigate("/founders");
    if (sectionId === "careers") return navigate("/careers");

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    ["home", "Home"],
    ["about", "About"],
    ["programs", "Programs"],
    ["curriculum", "Curriculum"],
    ["schedule", "Schedule"],
    ["founder", "Founder"],
    ["careers", "Careers"],
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white border-b shadow-sm" 
          : "bg-transparent border-transparent"
      }`}
    >
      <div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-jois-pink via-jois-yellow to-jois-green transition-opacity duration-300"
        style={{ 
          width: `${scrollProgress}%`,
          opacity: isScrolled ? 1 : 0 
        }}
      />

      {/* --- WIDTH UPDATED HERE --- */}
      {/* Changed max-w-7xl to max-w-[95%] for a wider feel, or use max-w-full px-8 */}
      <div className="max-w-[95%] mx-auto px-2 sm:px-4 h-20 flex items-center justify-between">

        {/* LOGO SECTION */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="JOIS Logo" className="h-12 w-auto" />
          <div className="hidden sm:block">
            <h1 className={`font-bold text-lg leading-tight transition-colors ${!isScrolled ? "text-white" : ""}`}>
              <span className={!isScrolled ? "text-white" : "text-jois-pink"}>Junior</span>{" "}
              <span className={!isScrolled ? "text-white" : "text-jois-green"}>Odyssey</span>
            </h1>
            <p className={`text-xs transition-colors ${!isScrolled ? "text-white/80" : "text-gray-600"}`}>
              International School
            </p>
          </div>
        </div>

        {/* INLINE MENU (Wider spacing gap-8) */}
        <nav className="hidden xl:flex items-center gap-8">
          {navItems.map(([id, label]) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className={`text-base font-semibold transition-colors ${
                !isScrolled ? "text-white hover:text-white/70" : "text-gray-700 hover:text-jois-blue"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* BUTTONS */}
        <div className="flex items-center gap-3">
          <Button
            onClick={() => window.open("/apply-now", "_blank")}
            className="hidden xl:flex bg-jois-pink text-white h-10 px-6 hover:opacity-90 font-bold rounded-full"
          >
            Apply Now
          </Button>

          <Button
            onClick={() => setIsContactOpen(true)}
            className="hidden lg:flex bg-jois-blue text-white h-10 px-6 hover:opacity-90 font-bold rounded-full"
          >
            Contact Us
          </Button>

          <div className="xl:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={!isScrolled ? "text-white" : "text-black"}>
                  <Menu className="h-7 w-7" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px]">
                <nav className="flex flex-col gap-5 mt-8">
                  {navItems.map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => handleNavClick(id)}
                      className="text-xl font-medium text-left hover:text-jois-blue"
                    >
                      {label}
                    </button>
                  ))}
                  <div className="block lg:hidden mt-4">
                    <div className="h-px bg-gray-200 my-6" />
                    <Button
                      onClick={() => { window.open("/apply-now", "_blank"); setIsMenuOpen(false); }}
                      className="bg-jois-pink text-white font-bold w-full py-6 text-lg"
                    >
                      Apply Now
                    </Button>
                    <Button
                      onClick={() => { setIsContactOpen(true); setIsMenuOpen(false); }}
                      className="bg-jois-blue text-white font-bold w-full mt-4 py-6 text-lg"
                    >
                      Contact Us
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />
    </header>
  );
};
