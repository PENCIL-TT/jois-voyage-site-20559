import { useState } from "react";
import { Button } from "@/components/ui/button";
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

  const handleNavClick = (sectionId: string) => {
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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-sm">
      {/* Scroll progress */}
      <div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-jois-pink via-jois-yellow to-jois-green"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center gap-4">

        {/* LOGO */}
        <div
          className="flex items-center gap-2 cursor-pointer shrink-0"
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

        {/* NAV LINKS (ALWAYS VISIBLE) */}
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 flex-1">
          {[
            ["hero", "Home"],
            ["about", "About"],
            ["programs", "Programs"],
            ["curriculum", "Curriculum"],
            ["schedule", "Schedule"],
            ["founder", "Founder"],
            ["careers", "Careers"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className="text-sm md:text-base font-medium hover:text-jois-blue transition"
            >
              {label}
            </button>
          ))}
        </nav>

        {/* BUTTONS */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Apply → mobile + xl only */}
          <Button
            onClick={() => window.open("/apply-now", "_blank")}
            className="bg-jois-pink text-white h-9 px-4 lg:hidden xl:flex"
          >
            Apply Now
          </Button>

          {/* Contact → all sizes */}
          <Button
            onClick={() => setIsContactOpen(true)}
            className="bg-jois-blue text-white h-9 px-4"
          >
            Contact Us
          </Button>
        </div>
      </div>

      <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />
    </header>
  );
};
