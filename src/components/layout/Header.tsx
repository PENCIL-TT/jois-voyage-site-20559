import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import logo from "@/assets/jois-logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { ContactDialog } from "@/components/ContactDialog";
import { PongalBanner } from "@/components/PongalBanner";

interface HeaderProps {
  scrollProgress: number;
}

export const Header = ({ scrollProgress }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false);

    if (sectionId === "founder") return navigate("/founders");
    if (sectionId === "careers") return navigate("/careers");

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    ["hero", "Home"],
    ["about", "About"],
    ["programs", "Programs"],
    ["curriculum", "Curriculum"],
    ["schedule", "Schedule"],
    ["founder", "Founder"],
    ["careers", "Careers"],
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-sm">
    {/* Pongal Banner */}
      <PongalBanner />
      {/* Scroll progress */}
      <div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-jois-pink via-jois-yellow to-jois-green"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* LOGO */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="JOIS Logo" className="h-10 w-auto" />
          <div className="hidden sm:block">
            <h1 className="font-bold leading-tight">
              <span className="text-jois-pink">Junior</span>{" "}
              <span className="text-jois-green">Odyssey</span>
            </h1>
            <p className="text-xs text-gray-600">International School</p>
          </div>
        </div>

        {/* INLINE MENU → XL ONLY */}
        <nav className="hidden xl:flex items-center gap-6">
          {navItems.map(([id, label]) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className="text-base font-medium hover:text-jois-blue transition"
            >
              {label}
            </button>
          ))}
        </nav>

        {/* HEADER BUTTONS */}
        <div className="flex items-center gap-2">

          {/* APPLY → XL ONLY */}
          <Button
            onClick={() => window.open("/apply-now", "_blank")}
            className="hidden xl:flex bg-jois-pink text-white h-9 px-5"
          >
            Apply Now
          </Button>

          {/* CONTACT → Small desktop + XL */}
          <Button
            onClick={() => setIsContactOpen(true)}
            className="hidden lg:flex bg-jois-blue text-white h-9 px-5"
          >
            Contact Us
          </Button>

          {/* HAMBURGER → Mobile + Tablet + Small Desktop */}
          <div className="xl:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-[300px]">
                <nav className="flex flex-col gap-5 mt-8">
                  {navItems.map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => handleNavClick(id)}
                      className="text-lg text-left hover:text-jois-blue"
                    >
                      {label}
                    </button>
                  ))}

                  {/* BUTTONS → MOBILE & TABLET ONLY */}
                  <div className="block lg:hidden">
                    <div className="h-px bg-gray-200 my-4" />

                    <Button
                      onClick={() => {
                        window.open("/apply-now", "_blank");
                        setIsMenuOpen(false);
                      }}
                      className="bg-jois-pink text-white font-bold w-full"
                    >
                      Apply Now
                    </Button>

                    <Button
                      onClick={() => {
                        setIsContactOpen(true);
                        setIsMenuOpen(false);
                      }}
                      className="bg-jois-blue text-white font-bold w-full mt-3"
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
