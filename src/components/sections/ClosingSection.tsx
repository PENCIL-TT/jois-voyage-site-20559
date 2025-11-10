import { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";

export const ClosingSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => ref.current && observer.unobserve(ref.current);
  }, []);

  const contactInfo = [
    { icon: MapPin, label: "Pudupakkam, Chennai" },
    { icon: Phone, label: "+91 801234 5678", href: "tel:+918012345678" },
    { icon: Mail, label: "admissions@jois.edu", href: "mailto:admissions@jois.edu" },
  ];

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

      {/* CTA */}
      <div
        className={`relative z-10 px-6 lg:px-12 py-14 lg:py-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-block px-4 py-1.5 bg-blue-500/15 rounded-full border border-blue-400/20">
            <span className="text-xs font-semibold text-blue-300 tracking-wide uppercase">
              Begin Your Journey
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight">
            Shape Your Child&apos;s Future{" "}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              With JOIS
            </span>
          </h2>

          <p className="font-body text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
            A joyful, inquiry-led early years experience that nurtures confidence, curiosity, and character.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
            <button className="group px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-sm md:text-base transition-all duration-200 flex items-center gap-2 w-full sm:w-auto justify-center">
              Schedule a Campus Tour
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg font-semibold text-sm md:text-base transition-all w-full sm:w-auto">
              Download Prospectus
            </button>
          </div>
        </div>
      </div>

      {/* Contact strip */}
      <div className="relative z-10 border-t border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-8">
          <div className="grid gap-4 md:grid-cols-3">
            {contactInfo.map((c, i) => {
              const Icon = c.icon;
              const content = (
                <div className="flex items-center gap-3 bg-slate-800/60 hover:bg-slate-800 rounded-lg px-4 py-3 transition-colors">
                  <span className="inline-flex w-9 h-9 items-center justify-center bg-slate-900 rounded-md">
                    <Icon className="w-4 h-4 text-blue-300" />
                  </span>
                  <span className="text-sm text-slate-300 leading-snug">{c.label}</span>
                </div>
              );
              return c.href ? (
                <a key={i} href={c.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={i}>{content}</div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Slim footer with background image */}
      <div className="relative z-10 border-t border-slate-800/80">
        {/* Background image with gradient */}
        <div className="absolute inset-0">
          <img
            src="/footer.jpg"
            alt="Footer background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/40 to-transparent" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-12 py-10 z-10">
          <div className="grid gap-8 md:grid-cols-3">
            {/* About */}
            <div className="space-y-3">
              <h4 className="font-heading text-lg font-bold">About JOIS</h4>
              <p className="text-sm text-slate-200">
                Junior Odyssey International School fosters early excellence through play, inquiry, and care.
              </p>
              <div className="flex items-center gap-2 pt-1.5">
                {socialLinks.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={i}
                      className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-md flex items-center justify-center transition-colors group"
                      aria-label={s.label}
                    >
                      <Icon className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading text-lg font-bold mb-3">Quick Links</h4>
              <ul className="space-y-2">
                {["About Us", "Curriculum", "Admissions", "News & Events"].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/80 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-heading text-lg font-bold mb-3">Contact Us</h4>
              <ul className="space-y-3 text-white/80 text-sm">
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
          <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-white/80 text-xs">
            <p>© 2024 Junior Odyssey International School. All rights reserved.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
