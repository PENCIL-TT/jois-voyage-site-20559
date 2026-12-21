import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/jois-logo.png";
import { BOOKING_WHATSAPP_URL, NAV_ITEMS } from "./constants";
import WhatsAppIcon from "./WhatsAppIcon";

interface HeaderABAProps {
  scrollProgress: number;
  activeSection: string;
  onNavigate: (id: string) => void;
}

const HeaderABA = ({
  scrollProgress,
  activeSection,
  onNavigate,
}: HeaderABAProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setIsMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E3DDD0] shadow-[0_6px_24px_-12px_rgba(15,76,92,0.16)]">
      <div
        className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#0F4C5C] via-[#3D8B6E] to-[#D97742] transition-[width] duration-75"
        style={{
          width: `${scrollProgress}%`,
          opacity: scrollProgress > 0 ? 1 : 0,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Official JOIS Logo + Outcome ABA Brand */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 text-left focus:outline-none group shrink-0"
        >
          <img
            src={logo}
            alt="JOIS Official Logo"
            className="h-12 sm:h-[52px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block h-9 w-px bg-[#D7DDD8]"
          />
          <div className="leading-tight">
            <div className="font-heading text-base sm:text-xl font-bold text-[#0F4C5C] tracking-tight">
              JOIS <span className="text-[#3D8B6E] font-semibold">–</span> Outcome ABA
            </div>
            <div className="text-[11px] sm:text-xs font-medium text-[#52656B]">
              Child Development and therapy centre
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-1 bg-[#F7F4EE] border border-[#E6E0D3] rounded-full p-1"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeSection === item.id
                  ? "bg-white text-[#0F4C5C] shadow-sm"
                  : "text-[#3B4F55] hover:text-[#0F4C5C]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop WhatsApp CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={BOOKING_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-[#1E8E4E] hover:bg-[#187640] text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-[0_8px_20px_-8px_rgba(30,142,78,0.6)] hover:shadow-[0_10px_24px_-8px_rgba(30,142,78,0.7)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Book for Assessment Consultation</span>
          </a>

          <div className="xl:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="text-[#0F4C5C] hover:bg-[#E8F3F5] rounded-full"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[310px] bg-white">
                <div className="mt-6 flex items-center gap-3 pb-5 border-b border-[#E5E2DA]">
                  <img
                    src={logo}
                    alt="JOIS Official Logo"
                    className="h-12 w-auto object-contain"
                  />
                  <div>
                    <p className="font-heading font-bold text-[#0F4C5C] leading-tight">
                      JOIS - Outcome ABA
                    </p>
                    <p className="text-xs text-[#52656B]">
                      Child Development and therapy centre
                    </p>
                  </div>
                </div>
                <nav className="flex flex-col gap-2 mt-6">
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                        activeSection === item.id
                          ? "bg-[#E8F3F5] text-[#0F4C5C]"
                          : "text-[#35494F] hover:bg-[#F7F4EE]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
                <div className="mt-8 pt-6 border-t border-[#E5E2DA] space-y-3">
                  <a
                    href={BOOKING_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full bg-[#1E8E4E] hover:bg-[#187640] text-white font-semibold py-3.5 px-4 rounded-full text-sm shadow-sm"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Book for Assessment Consultation</span>
                  </a>
                  <Link
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-center text-sm font-medium text-[#52656B] hover:text-[#0F4C5C] py-2"
                  >
                    Visit JOIS International School →
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderABA;
