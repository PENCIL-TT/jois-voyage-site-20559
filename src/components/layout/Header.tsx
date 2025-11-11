import { Button } from "@/components/ui/button";
import logo from "@/assets/jois-logo.png";
import { useNavigate, useLocation } from "react-router-dom";

interface HeaderProps {
  scrollProgress: number;
}

export const Header = ({ scrollProgress }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId: string) => {
    if (location.pathname !== "/") {
      // If not on homepage, navigate to homepage first
      navigate("/");
      // Wait for navigation, then scroll to section
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      // If on homepage, just scroll to section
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

        <Button className="bg-gradient-to-r from-jois-pink to-jois-green hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm lg:text-base px-4 lg:px-6 text-white">
          Contact Us
        </Button>
      </div>
    </header>
  );
};
