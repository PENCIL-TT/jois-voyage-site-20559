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
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border shadow-lg">
      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-jois-pink via-jois-yellow to-jois-green transition-all duration-300" 
           style={{ width: `${scrollProgress}%` }} 
      />
      
      <div className="container mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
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
        
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <button 
            onClick={() => handleNavClick("hero")} 
            className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110"
          >
            Home
          </button>
          <button 
            onClick={() => handleNavClick("about")} 
            className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110"
          >
            About
          </button>
          <button 
            onClick={() => handleNavClick("programs")} 
            className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110"
          >
            Programs
          </button>
          <button 
            onClick={() => handleNavClick("curriculum")} 
            className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110"
          >
            Curriculum
          </button>
          <button 
            onClick={() => handleNavClick("schedule")} 
            className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110"
          >
            Schedule
          </button>
          <button 
            onClick={() => handleNavClick("activities")} 
            className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110"
          >
            Activities
          </button>
          <button 
            onClick={() => handleNavClick("safety")} 
            className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110"
          >
            Safety
          </button>
        </nav>

        {/* Mobile Menu */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px]">
            <nav className="flex flex-col gap-4 mt-8">
              <button 
                onClick={() => handleNavClick("hero")} 
                className="font-body text-base hover:text-primary transition-all text-left p-2"
              >
                Home
              </button>
              <button 
                onClick={() => handleNavClick("about")} 
                className="font-body text-base hover:text-primary transition-all text-left p-2"
              >
                About
              </button>
              <button 
                onClick={() => handleNavClick("programs")} 
                className="font-body text-base hover:text-primary transition-all text-left p-2"
              >
                Programs
              </button>
              <button 
                onClick={() => handleNavClick("curriculum")} 
                className="font-body text-base hover:text-primary transition-all text-left p-2"
              >
                Curriculum
              </button>
              <button 
                onClick={() => handleNavClick("schedule")} 
                className="font-body text-base hover:text-primary transition-all text-left p-2"
              >
                Schedule
              </button>
              <button 
                onClick={() => handleNavClick("activities")} 
                className="font-body text-base hover:text-primary transition-all text-left p-2"
              >
                Activities
              </button>
              <button 
                onClick={() => handleNavClick("safety")} 
                className="font-body text-base hover:text-primary transition-all text-left p-2"
              >
                Safety
              </button>
            </nav>
          </SheetContent>
        </Sheet>

        <Button 
          onClick={() => setIsContactOpen(true)}
          className="bg-jois-blue hover:bg-jois-blue/90 hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm lg:text-base px-4 lg:px-6 text-white"
        >
          Contact Us
        </Button>
      </div>

      <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />
    </header>
  );
};
