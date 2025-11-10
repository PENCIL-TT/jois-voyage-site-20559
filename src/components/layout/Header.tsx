import { Button } from "@/components/ui/button";
import logo from "@/assets/jois-logo.png";

interface HeaderProps {
  scrollProgress: number;
}

export const Header = ({ scrollProgress }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border shadow-lg">
      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-jois-pink via-jois-yellow to-jois-green transition-all duration-300" 
           style={{ width: `${scrollProgress}%` }} 
      />
      
      <div className="container mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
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
          <a href="#home" className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110">
            Home
          </a>
          <a href="#about" className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110">
            About
          </a>
          <a href="#programs" className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110">
            Programs
          </a>
          <a href="#curriculum" className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110">
            Curriculum
          </a>
          <a href="#schedule" className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110">
            Schedule
          </a>
          <a href="#activities" className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110">
            Activities
          </a>
          <a href="#safety" className="font-body text-sm lg:text-base hover:text-primary transition-all duration-300 hover:scale-110">
            Safety
          </a>
        </nav>

        <Button className="bg-gradient-to-r from-jois-pink to-jois-green hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm lg:text-base px-4 lg:px-6 text-white">
          Contact Us
        </Button>
      </div>
    </header>
  );
};
