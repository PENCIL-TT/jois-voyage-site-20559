import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/jois-logo.png";
import {
  CENTRE_ADDRESS,
  EMAIL_ADDRESS,
  NAV_ITEMS,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from "./constants";

interface FooterABAProps {
  onNavigate: (id: string) => void;
}

const FooterABA = ({ onNavigate }: FooterABAProps) => {
  return (
    <footer className="bg-white border-t border-[#E3DDD0] relative overflow-hidden">
      {/* Subtle top brand accent bar */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#0F4C5C] via-[#3D8B6E] to-[#D97742]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-12 items-start">
          {/* Official Logo & Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="flex items-center gap-3.5 text-left group focus:outline-none"
            >
              <img
                src={logo}
                alt="JOIS Official Logo"
                className="h-14 sm:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="h-11 w-px bg-[#D7DDD8]"
              />
              <div className="leading-tight">
                <p className="font-heading text-xl sm:text-2xl font-bold text-[#0F4C5C]">
                  JOIS <span className="text-[#3D8B6E]">–</span> Outcome ABA
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#52656B]">
                  Child Development and therapy centre
                </p>
              </div>
            </button>
            <p className="text-sm leading-relaxed text-[#4C6167] max-w-sm">
              Personalised ABA, Speech &amp; Language, and Occupational Therapy
              programmes designed to empower children and support families.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-[#0F4C5C]">
              Quick Links
            </h3>
            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-2.5 text-sm font-semibold"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-[#42575D] hover:text-[#0F4C5C] transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/"
                className="text-[#42575D] hover:text-[#0F4C5C] transition-colors"
              >
                JOIS School
              </Link>
            </nav>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-[#0F4C5C]">
              Contact Us
            </h3>
            <ul className="space-y-2.5 text-sm text-[#42575D]">
              <li className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-[#E8F3F5] text-[#0F4C5C] flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>{CENTRE_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-[#EBF4EF] text-[#2F6F56] flex items-center justify-center shrink-0">
                  <Phone className="h-4 w-4" />
                </span>
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="font-semibold text-[#2F6F56] hover:underline"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-[#FDF2EA] text-[#B85C2A] flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="font-semibold text-[#B85C2A] hover:underline break-all"
                >
                  {EMAIL_ADDRESS}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#0F4C5C] text-white/85">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>
            © {new Date().getFullYear()} JOIS - Outcome ABA. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterABA;
