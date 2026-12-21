import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Brain,
  CheckCircle2,
  Ear,
  Hand,
  Heart,
  HeartHandshake,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquareHeart,
  Phone,
  Puzzle,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/jois-logo.png";
import heroImg from "@/assets/outcome-aba-hero.jpg";
import abaServiceImg from "@/assets/outcome-aba-service.jpg";
import speechServiceImg from "@/assets/outcome-speech-service.jpg";
import otServiceImg from "@/assets/outcome-ot-service.jpg";

/**
 * Contact configuration for JOIS - Outcome ABA.
 * Uses the existing JOIS WhatsApp / phone and email from this site.
 * Update these constants if Outcome ABA has separate contact details.
 */
const WHATSAPP_NUMBER = "919940455190";
const PHONE_DISPLAY = "+91 99404 55190";
const EMAIL_ADDRESS = "admin@joischools.com";
const CENTRE_ADDRESS = "Chennai, Tamil Nadu";

const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const BOOKING_WHATSAPP_URL = buildWhatsAppUrl(
  "Hello JOIS - Outcome ABA, I would like to book an Assessment Consultation for my child."
);

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "who-can-benefit", label: "Who Can Benefit" },
  { id: "why-choose-us", label: "Why Choose Us?" },
] as const;

const THERAPY_SERVICES = [
  {
    number: "01.",
    title: "ABA Therapy",
    subtitle: "Applied Behaviour Analysis",
    description:
      "Individualised programmes that will help children develop communication, social interaction, learning, independence and everyday life skills through positive, meaningful learning experiences.",
    image: abaServiceImg,
    imageAlt: "Therapist guiding a young child in an ABA play-based learning session",
    icon: Brain,
    accentBg: "bg-[#E8F3F5]",
    accentText: "text-[#0F4C5C]",
    accentBorder: "border-[#C4DFE4]",
    badgeBg: "bg-[#0F4C5C]",
    whatsappMessage:
      "Hello JOIS - Outcome ABA, I would like to enquire about ABA Therapy for my child.",
  },
  {
    number: "02.",
    title: "Speech & Language Therapy",
    subtitle: "Helping Children Find Their Voice",
    description:
      "Supporting children with speech clarity, language development, understanding, expression, social communication and alternative communication methods when appropriate.",
    image: speechServiceImg,
    imageAlt: "Speech therapist reading and conversing with a smiling child",
    icon: MessageSquareHeart,
    accentBg: "bg-[#EBF4EF]",
    accentText: "text-[#2F6F56]",
    accentBorder: "border-[#C7DFD3]",
    badgeBg: "bg-[#2F6F56]",
    whatsappMessage:
      "Hello JOIS - Outcome ABA, I would like to enquire about Speech & Language Therapy for my child.",
  },
  {
    number: "03.",
    title: "Occupational Therapy",
    subtitle: "Building Everyday Independence",
    description:
      "Helping children develop fine motor skills, sensory processing, coordination, self-care abilities, attention and participation in everyday activities.",
    image: otServiceImg,
    imageAlt: "Child practicing fine motor bead-threading with an occupational therapist",
    icon: Hand,
    accentBg: "bg-[#FDF2EA]",
    accentText: "text-[#B85C2A]",
    accentBorder: "border-[#F1D2BE]",
    badgeBg: "bg-[#B85C2A]",
    whatsappMessage:
      "Hello JOIS - Outcome ABA, I would like to enquire about Occupational Therapy for my child.",
  },
];

const BENEFIT_ITEMS = [
  {
    text: "Autism spectrum-related developmental differences.",
    icon: Puzzle,
  },
  {
    text: "Speech and language delays.",
    icon: MessageSquareHeart,
  },
  {
    text: "Communication difficulties.",
    icon: Ear,
  },
  {
    text: "Attention and learning difficulties.",
    icon: Brain,
  },
  {
    text: "Sensory processing challenges.",
    icon: Sparkles,
  },
  {
    text: "Delays in motor and everyday living skills.",
    icon: Hand,
  },
  {
    text: "Social interaction challenges.",
    icon: Users,
  },
  {
    text: "Developmental delays.",
    icon: Heart,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    text: "Child-centred and individualised therapy.",
    icon: Heart,
  },
  {
    text: "Qualified and trained professionals.",
    icon: Award,
  },
  {
    text: "Integrated ABA, Speech and Occupational Therapy services.",
    icon: Layers,
  },
  {
    text: "Goal-oriented intervention plans.",
    icon: Target,
  },
  {
    text: "Regular parent consultations.",
    icon: HeartHandshake,
  },
  {
    text: "A safe, welcoming and supportive environment.",
    icon: ShieldCheck,
  },
];

const WhatsAppIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.63a11.9 11.9 0 0 0 5.86 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.42ZM12.07 21.85h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.88 9.88 0 0 1-1.51-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.94 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

const OutcomeABA = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

      const scrollPosition = window.scrollY + 140;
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
    setIsMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1A2B30] font-body selection:bg-[#0F4C5C]/15 selection:text-[#0F4C5C]">
      {/* STICKY HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E2DA] shadow-[0_2px_16px_rgba(15,76,92,0.05)]">
        <div
          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#0F4C5C] via-[#3D8B6E] to-[#D97742] transition-[width] duration-75"
          style={{
            width: `${scrollProgress}%`,
            opacity: scrollProgress > 0 ? 1 : 0,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 text-left focus:outline-none group shrink-0"
          >
            <img
              src={logo}
              alt="JOIS Logo"
              className="h-11 w-auto transition-transform duration-200 group-hover:scale-105"
            />
            <div className="leading-tight">
              <div className="font-heading text-lg sm:text-xl font-bold text-[#0F4C5C] tracking-tight">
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
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item, idx) => (
              <div key={item.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                    activeSection === item.id
                      ? "bg-[#E8F3F5] text-[#0F4C5C]"
                      : "text-[#35494F] hover:text-[#0F4C5C] hover:bg-[#F3F1EC]"
                  }`}
                >
                  {item.label}
                </button>
                {idx < NAV_ITEMS.length - 1 && (
                  <span className="text-[#D4CFC4] select-none text-xs px-0.5">
                    |
                  </span>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop WhatsApp CTA + Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={BOOKING_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 bg-[#1E8E4E] hover:bg-[#187640] text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all whitespace-nowrap"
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
                    className="text-[#0F4C5C] hover:bg-[#E8F3F5]"
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-[#FAF8F4]">
                  <div className="mt-6 flex items-center gap-3 pb-5 border-b border-[#E5E2DA]">
                    <img src={logo} alt="JOIS Logo" className="h-10 w-auto" />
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
                        onClick={() => scrollToSection(item.id)}
                        className={`text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                          activeSection === item.id
                            ? "bg-[#E8F3F5] text-[#0F4C5C]"
                            : "text-[#35494F] hover:bg-white"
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

      <main className="pt-20">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-br from-[#F4F8F7] via-[#FAF8F4] to-[#FDF5EE] py-14 sm:py-20 lg:py-24 border-b border-[#EAE6DD]"
        >
          {/* Subtle decorative blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#3D8B6E]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#D97742]/10 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Hero Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#D4E6E1] shadow-sm text-xs sm:text-sm font-semibold text-[#0F4C5C]">
                  <span className="h-2 w-2 rounded-full bg-[#3D8B6E]" />
                  <span>Child Development and therapy centre</span>
                </div>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.12] tracking-tight text-[#0F4C5C]">
                  ABA therapy for children in Tamilnadu
                </h1>

                <p className="text-lg sm:text-xl leading-relaxed text-[#3F5359] max-w-xl">
                  An intervention based on applied behaviour analysis, with
                  individual goals for communication, learning and independence
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
                  <a
                    href={BOOKING_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#1E8E4E] hover:bg-[#187640] text-white font-bold text-base px-7 py-4 rounded-full shadow-[0_10px_24px_-8px_rgba(30,142,78,0.5)] hover:shadow-[0_14px_28px_-8px_rgba(30,142,78,0.6)] transition-all hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>Book for Assessment Consultation</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToSection("services")}
                    className="inline-flex items-center justify-center gap-2 text-[#0F4C5C] hover:text-[#2F6F56] font-semibold text-base px-5 py-3.5 rounded-full border border-[#C7DCE0] bg-white/80 hover:bg-white transition-colors"
                  >
                    <span>Our Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Integrated therapy chips */}
                <div className="flex flex-wrap items-center gap-2.5 pt-4 text-sm text-[#42575D]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 border border-[#E5E2DA] font-medium">
                    <Brain className="h-3.5 w-3.5 text-[#0F4C5C]" />
                    ABA Therapy
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 border border-[#E5E2DA] font-medium">
                    <MessageSquareHeart className="h-3.5 w-3.5 text-[#2F6F56]" />
                    Speech &amp; Language Therapy
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 border border-[#E5E2DA] font-medium">
                    <Hand className="h-3.5 w-3.5 text-[#B85C2A]" />
                    Occupational Therapy
                  </span>
                </div>
              </div>

              {/* Hero Image */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-xl lg:max-w-none">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#0F4C5C]/12 via-[#3D8B6E]/10 to-[#D97742]/12 -rotate-1"
                  />
                  <div className="relative overflow-hidden rounded-[1.75rem] shadow-[0_24px_60px_-20px_rgba(15,76,92,0.28)] border border-white/80 bg-white">
                    <img
                      src={heroImg}
                      alt="Therapist working warmly with a smiling child in a calm child development room"
                      className="w-full h-[320px] sm:h-[400px] lg:h-[440px] object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PERSONALISED THERAPY SECTION */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-[#3D8B6E] mb-3">
              Helping Every Child Grow, Learn &amp; Thrive.
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F4C5C] tracking-tight mb-6">
              Personalised Therapy.
            </h2>
            <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#0F4C5C] via-[#3D8B6E] to-[#D97742] mx-auto mb-8" />

            <div className="space-y-5 text-lg sm:text-xl leading-relaxed text-[#3F5359] max-w-3xl mx-auto">
              <p>
                Every child is unique, and every child&apos;s developmental
                journey is different. We provide personalised, evidence-informed
                therapy programmes that help children build communication,
                social, behavioural, sensory and everyday living skills.
              </p>
              <p className="font-semibold text-[#0F4C5C]">
                Our goal is to empower children, support families and make every
                little milestone count.
              </p>
            </div>

            <div className="mt-12 grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto text-left">
              <div className="rounded-2xl bg-[#F4F8F7] border border-[#DCEAE7] p-5">
                <div className="h-10 w-10 rounded-xl bg-[#0F4C5C] text-white flex items-center justify-center mb-3">
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="font-heading text-base font-bold text-[#0F4C5C]">
                  Empower Children
                </p>
                <p className="text-sm text-[#4C6167] mt-1">
                  Communication, learning and everyday living skills.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F2F7F4] border border-[#D8E9DF] p-5">
                <div className="h-10 w-10 rounded-xl bg-[#2F6F56] text-white flex items-center justify-center mb-3">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <p className="font-heading text-base font-bold text-[#2F6F56]">
                  Support Families
                </p>
                <p className="text-sm text-[#4C6167] mt-1">
                  Collaborative guidance and regular parent consultations.
                </p>
              </div>
              <div className="rounded-2xl bg-[#FDF5EE] border border-[#F1DFD2] p-5">
                <div className="h-10 w-10 rounded-xl bg-[#B85C2A] text-white flex items-center justify-center mb-3">
                  <Target className="h-5 w-5" />
                </div>
                <p className="font-heading text-base font-bold text-[#B85C2A]">
                  Every Milestone Counts
                </p>
                <p className="text-sm text-[#4C6167] mt-1">
                  Individual goals tailored to each child&apos;s pace.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section
          id="services"
          className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#FAF8F4] border-y border-[#EAE6DD]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F4C5C] tracking-tight mb-4">
                Our Specialised Therapy Services
              </h2>
              <p className="text-lg sm:text-xl text-[#42575D] leading-relaxed">
                We bring together specialised therapies under one roof, creating
                an integrated approach to child development.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-7 lg:gap-8">
              {THERAPY_SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.number}
                    className={`group flex flex-col bg-white rounded-3xl overflow-hidden border ${service.accentBorder} shadow-[0_12px_36px_-18px_rgba(15,76,92,0.18)] hover:shadow-[0_20px_48px_-20px_rgba(15,76,92,0.26)] transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div className="relative h-56 overflow-hidden bg-[#ECEAE4]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-4 left-4 ${service.badgeBg} text-white font-heading font-bold text-sm px-3.5 py-1 rounded-full shadow-md`}
                      >
                        {service.number}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-7">
                      <div className="flex items-start gap-3 mb-3">
                        <div
                          className={`h-11 w-11 shrink-0 rounded-2xl ${service.accentBg} ${service.accentText} flex items-center justify-center`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3
                            className={`font-heading text-2xl font-bold leading-snug ${service.accentText}`}
                          >
                            {service.title}
                          </h3>
                          <p className="text-sm font-semibold text-[#5B7076]">
                            {service.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="text-base leading-relaxed text-[#3F5359] mt-2 flex-1">
                        {service.description}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#EEEAE2]">
                        <a
                          href={buildWhatsAppUrl(service.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 text-sm font-bold ${service.accentText} hover:underline`}
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Enquire on WhatsApp</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHO CAN BENEFIT SECTION */}
        <section
          id="who-can-benefit"
          className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-white"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F4C5C] tracking-tight mb-4">
                Who Can Benefit From Our Services?
              </h2>
              <p className="text-lg sm:text-xl text-[#42575D]">
                Our therapy programmes support children who may experience:
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {BENEFIT_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex flex-col gap-3 rounded-2xl bg-[#F7FAF9] border border-[#DFECE9] p-5 hover:border-[#9EC6BE] hover:bg-white hover:shadow-sm transition-all"
                  >
                    <div className="h-10 w-10 rounded-xl bg-[#E4F2EF] text-[#0F4C5C] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-[15px] font-semibold leading-snug text-[#1F353B]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 rounded-3xl bg-[#F4F8F7] border border-[#D4E6E1] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-base sm:text-lg font-medium text-[#1F353B] text-center md:text-left max-w-2xl">
                Every child is different. An individual assessment helps
                determine the most appropriate support.
              </p>
              <a
                href={BOOKING_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 shrink-0 bg-[#0F4C5C] hover:bg-[#0B3945] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors text-center"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Book for Assessment Consultation</span>
              </a>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US SECTION */}
        <section
          id="why-choose-us"
          className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#0F4C5C] text-white relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#3D8B6E]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#D97742]/15 blur-3xl"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Why Choose Us?
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-start gap-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 hover:bg-white/15 transition-colors"
                  >
                    <div className="h-11 w-11 rounded-xl bg-white text-[#0F4C5C] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-start gap-2 pt-1">
                      <CheckCircle2 className="h-4 w-4 text-[#7EE2B8] shrink-0 mt-1" />
                      <p className="text-base sm:text-[17px] font-semibold leading-snug text-white">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Closing CTA Banner */}
            <div className="mt-14 rounded-3xl bg-white text-[#1A2B30] p-8 sm:p-10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-bold text-[#0F4C5C]">
                  Let&apos;s work together to unlock your child&apos;s potential.
                </p>
                <p className="text-[#4A5F65] mt-2 text-base">
                  Connect with our team on WhatsApp to schedule an initial
                  assessment consultation.
                </p>
              </div>
              <a
                href={BOOKING_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 shrink-0 bg-[#1E8E4E] hover:bg-[#187640] text-white font-bold text-sm sm:text-base px-6 sm:px-7 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 text-center"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Book for Assessment Consultation</span>
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#FAF8F4]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F4C5C] tracking-tight mb-3">
                Contact
              </h2>
              <p className="text-base sm:text-lg text-[#4A5F65]">
                Reach out to JOIS - Outcome ABA to discuss your child&apos;s
                developmental needs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Address */}
              <div className="bg-white rounded-3xl border border-[#E5E2DA] p-7 text-center shadow-sm">
                <div className="h-14 w-14 rounded-2xl bg-[#E8F3F5] text-[#0F4C5C] flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0F4C5C] mb-1.5">
                  Our Centre Address
                </h3>
                <p className="text-base text-[#42575D] font-medium">
                  {CENTRE_ADDRESS}
                </p>
              </div>

              {/* Phone */}
              <div className="bg-white rounded-3xl border border-[#E5E2DA] p-7 text-center shadow-sm">
                <div className="h-14 w-14 rounded-2xl bg-[#EBF4EF] text-[#2F6F56] flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0F4C5C] mb-1.5">
                  Phone
                </h3>
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="text-base text-[#2F6F56] font-semibold hover:underline"
                >
                  {PHONE_DISPLAY}
                </a>
                <div className="mt-2">
                  <a
                    href={BOOKING_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E8E4E] hover:underline"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white rounded-3xl border border-[#E5E2DA] p-7 text-center shadow-sm">
                <div className="h-14 w-14 rounded-2xl bg-[#FDF2EA] text-[#B85C2A] flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0F4C5C] mb-1.5">
                  Email
                </h3>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="text-base text-[#B85C2A] font-semibold hover:underline break-all"
                >
                  {EMAIL_ADDRESS}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0B3641] text-white/85 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/15">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-xl p-1.5">
                <img src={logo} alt="JOIS Logo" className="h-9 w-auto" />
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-white leading-tight">
                  JOIS - Outcome ABA
                </p>
                <p className="text-xs text-white/70">
                  Child Development and therapy centre
                </p>
              </div>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/"
                className="text-white/80 hover:text-white transition-colors"
              >
                JOIS School
              </Link>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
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

      {/* FLOATING WHATSAPP ACTION (Mobile & Desktop) */}
      <a
        href={BOOKING_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book for Assessment Consultation on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1E8E4E] hover:bg-[#187640] text-white px-4 py-3.5 shadow-[0_10px_28px_-6px_rgba(30,142,78,0.6)] transition-transform hover:scale-105"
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
