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

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border shadow-lg">
      {/* Scroll Progress Bar */}
      <div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-jois-pink via-jois-yellow to-jois-green transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Main Header Bar */}
      <div className="container mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src={logo}
            alt="JOIS Logo"
            className="h-10 lg:h-14 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <h1 className="font-heading text-lg lg:text-xl font-bold leading-tight">
              <span className="text-jois-pink">Junior</span>{" "}
              <span className="text-jois-green">Odyssey</span>
            </h1>
            <p className="text-xs text-muted-foreground">International School</p>
          </div>
        </div>

        {/* Desktop Navigation — visible only from lg and up */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {[
            ["hero", "Home"],
            ["about", "About"],
            ["programs", "Programs"],
            ["curriculum", "Curriculum"],
            ["schedule", "Schedule"],
            ["activities", "Activities"],
            ["safety", "Safety"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110"
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Contact Button (Desktop only from lg) */}
        <div className="hidden lg:block">
          <Button
            onClick={() => setIsContactOpen(true)}
            className="bg-jois-blue hover:bg-jois-blue/90 hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm lg:text-base px-4 lg:px-6 text-white"
          >
            Contact Us
          </Button>
        </div>

        {/* Mobile + Tablet Menu (Right corner) */}
        <div className="flex items-center ml-auto lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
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
                  ["activities", "Activities"],
                  ["safety", "Safety"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => handleNavClick(id)}
                    className="font-body text-base hover:text-primary transition-all text-left p-2"
                  >
                    {label}
                  </button>
                ))}

                {/* Contact in Drawer (mobile + tablet) */}
                <Button
                  onClick={() => {
                    setIsContactOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="mt-6 bg-jois-blue hover:bg-jois-blue/90 text-white font-bold w-full"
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
