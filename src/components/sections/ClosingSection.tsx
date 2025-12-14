import { useState, useEffect, useRef } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Youtube 
} from "lucide-react";
import logo from "@/assets/jois-logo.png";
import { useNavigate, useLocation } from "react-router-dom";

export const ClosingSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId: string) => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = [
    { 
      icon: Facebook, 
      label: "Facebook", 
      href: "https://www.facebook.com/jois.chennai" 
    },
    { 
      icon: Instagram, 
      label: "Instagram", 
      href: "https://www.instagram.com/joischennai/" 
    },
    { 
      icon: Linkedin, 
      label: "LinkedIn", 
      href: "https://www.linkedin.com/company/junior-odyssey-international-school/" 
    },
    { 
      icon: Twitter, 
      label: "X (Twitter)", 
      href: "https://x.com/Joischennai" 
    },
    { 
      icon: Youtube, 
      label: "YouTube", 
      href: "https://www.youtube.com/@JoisChennai" 
    },
  ];

  return (
    <section
      ref={ref}
      className="relative w-full bg-white text-black overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* FINAL BOTTOM IMAGE */}
      <img
        src="/final-bottom.png"
        alt=""
        className="absolute bottom-0 left-0 w-full h-auto pointer-events-none select-none z-0"
      />

      {/* CONTENT – NO BORDER */}
      <div className="relative z-10">
        <div
          className={`max-w-6xl mx-auto px-6 lg:px-12 py-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="grid gap-8 md:grid-cols-3">
            {/* ABOUT */}
            <div className="space-y-3">
              <img src={logo} alt="JOIS Logo" className="h-12 w-auto mb-2" />
              <h4 className="font-heading text-lg font-bold">About JOIS</h4>
              <p className="text-sm text-slate-700">
                Junior Odyssey International School fosters early excellence through play, inquiry, and care.
              </p>

              <div className="flex items-center gap-2 pt-1.5">
                {socialLinks.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white border border-slate-300 hover:border-slate-500 rounded-md flex items-center justify-center transition-colors group"
                      aria-label={s.label}
                    >
                      <Icon className="w-4 h-4 text-slate-600 group-hover:text-black transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h4 className="font-heading text-lg font-bold mb-3">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  ["hero", "Home"],
                  ["about", "About"],
                  ["programs", "Programs"],
                  ["curriculum", "Curriculum"],
                  ["schedule", "Schedule"],
                ].map(([id, label]) => (
                  <li key={id}>
                    <button
                      onClick={() => handleNavClick(id)}
                      className="text-sm text-slate-700 hover:text-black transition-colors text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT INFO */}
            <div>
              <h4 className="font-heading text-lg font-bold mb-3">Contact Us</h4>
              <ul className="space-y-3 text-slate-700 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-black" />
                  Pudupakkam, Chennai – 603103
                </li>

                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 text-black" />
                  <a
                    href="tel:+918012345678"
                    className="hover:text-black underline-offset-2 hover:underline"
                  >
                    +91 80 1234 5678
                  </a>
                </li>

                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-0.5 text-black" />
                  <a
                    href="mailto:admissions@jois.edu"
                    className="hover:text-black underline-offset-2 hover:underline"
                  >
                    admissions@jois.edu
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* BOTTOM BAR – WHITE TEXT, NO BORDER */}
          <div className="mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white">
              © 2024 Junior Odyssey International School. All rights reserved.
            </p>

            <div className="flex flex-wrap gap-4 text-xs">
              <a href="#" className="text-white hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-white hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-white hover:text-white transition-colors">
                Cookies
              </a>
              <a href="#" className="text-white hover:text-white transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
