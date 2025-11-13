import { useState, useEffect, useRef } from "react";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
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
    return () => ref.current && observer.unobserve(ref.current);
  }, []);

  const handleNavClick = (sectionId: string) => {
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

  const socialLinks = [
    { icon: Facebook, label: "Facebook" },
    { icon: Instagram, label: "Instagram" },
    { icon: Linkedin, label: "LinkedIn" },
    { icon: Twitter, label: "Twitter" },
  ];

  return (
    <section
      ref={ref}
      className="relative w-full bg-slate-900 text-white overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.06]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Slim footer only */}
      <div className="relative z-10 bg-slate-950 border-t border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-10">
          <div className="grid gap-8 md:grid-cols-3">
            {/* About */}
            <div className="space-y-3">
              <img src={logo} alt="JOIS Logo" className="h-12 w-auto mb-2" />
              <h4 className="font-heading text-lg font-bold">About JOIS</h4>
              <p className="text-sm text-slate-400">
                Junior Odyssey International School fosters early excellence through play, inquiry, and care.
              </p>
              <div className="flex items-center gap-2 pt-1.5">
                {socialLinks.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={i}
                      className="w-8 h-8 bg-slate-900 hover:bg-slate-800 rounded-md flex items-center justify-center transition-colors group"
                      aria-label={s.label}
                    >
                      <Icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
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
                      className="text-sm text-slate-400 hover:text-white transition-colors text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-heading text-lg font-bold mb-3">Contact Us</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-blue-300" />
                  Pudupakkam, Chennai – 603103
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 text-blue-300" />
                  <a href="tel:+918012345678" className="hover:text-white transition-colors">
                    +91 80 1234 5678
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-0.5 text-blue-300" />
                  <a
                    href="mailto:admissions@jois.edu"
                    className="hover:text-white transition-colors"
                  >
                    admissions@jois.edu
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              © 2024 Junior Odyssey International School. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 text-xs">
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                Cookies
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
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
