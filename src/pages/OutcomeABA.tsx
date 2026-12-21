import { useEffect, useState } from "react";
import { BOOKING_WHATSAPP_URL, NAV_ITEMS } from "./outcome-aba/constants";
import HeaderABA from "./outcome-aba/HeaderABA";
import HeroABA from "./outcome-aba/HeroABA";
import PersonalisedTherapyABA from "./outcome-aba/PersonalisedTherapyABA";
import ServicesABA from "./outcome-aba/ServicesABA";
import WhoCanBenefitABA from "./outcome-aba/WhoCanBenefitABA";
import WhyChooseUsABA from "./outcome-aba/WhyChooseUsABA";
import ContactABA from "./outcome-aba/ContactABA";
import FooterABA from "./outcome-aba/FooterABA";
import WhatsAppIcon from "./outcome-aba/WhatsAppIcon";

const OutcomeABA = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "JOIS - Outcome ABA | Child Development & Therapy Centre";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.scrollingElement || document.documentElement;
      const maxScroll = el.scrollHeight - el.clientHeight;
      setScrollProgress(maxScroll > 0 ? (el.scrollTop / maxScroll) * 100 : 0);

      const scrollPosition = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#EFEAE0] text-[#1A2B30] font-body selection:bg-[#0F4C5C]/15 selection:text-[#0F4C5C]">
      <HeaderABA
        scrollProgress={scrollProgress}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <main className="pt-24 sm:pt-28 pb-12 sm:pb-16 lg:pb-20 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10 sm:space-y-14 lg:space-y-16">
          <HeroABA onNavigate={scrollToSection} />
          <PersonalisedTherapyABA />
          <ServicesABA />
          <WhoCanBenefitABA />
          <WhyChooseUsABA />
          <ContactABA />
        </div>
      </main>

      <FooterABA onNavigate={scrollToSection} />

      {/* FLOATING WHATSAPP ACTION (Mobile & Desktop) */}
      <a
        href={BOOKING_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book for Assessment Consultation on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1E8E4E] hover:bg-[#187640] text-white px-4 py-3.5 shadow-[0_12px_30px_-6px_rgba(30,142,78,0.65)] ring-4 ring-white/80 transition-all hover:scale-105"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden sm:inline font-semibold text-sm pr-1">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
};

export default OutcomeABA;
