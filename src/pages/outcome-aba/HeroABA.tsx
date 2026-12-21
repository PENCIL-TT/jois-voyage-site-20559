import {
  ArrowRight,
  Brain,
  Hand,
  Heart,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";
import heroImg from "@/assets/outcome-aba-hero.jpg";
import { BOOKING_WHATSAPP_URL } from "./constants";
import WhatsAppIcon from "./WhatsAppIcon";

interface HeroABAProps {
  onNavigate: (id: string) => void;
}

const HeroABA = ({ onNavigate }: HeroABAProps) => {
  return (
    <section
      id="home"
      className="scroll-mt-24 relative overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] bg-gradient-to-br from-[#F2F8F6] via-[#FFFDF9] to-[#FCEFE4] border border-[#E0E7E3] shadow-[0_24px_60px_-30px_rgba(15,76,92,0.22)] px-6 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle dot texture & ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #0F4C5C 1.25px, transparent 1.25px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#3D8B6E]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#D97742]/15 blur-3xl"
      />

      <div className="relative grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Hero Copy */}
        <div className="lg:col-span-6 space-y-6 sm:space-y-7">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#CFE3DD] shadow-sm text-xs sm:text-sm font-bold text-[#0F4C5C]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3D8B6E] animate-pulse" />
            <span>Child Development and therapy centre</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight text-[#0F4C5C]">
            ABA therapy for children in Tamilnadu
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed text-[#3F5359] max-w-xl">
            An intervention based on applied behaviour analysis, with individual
            goals for communication, learning and independence
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
            <a
              href={BOOKING_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#1E8E4E] hover:bg-[#187640] text-white font-bold text-base px-7 py-4 rounded-full shadow-[0_12px_26px_-8px_rgba(30,142,78,0.55)] hover:shadow-[0_16px_32px_-8px_rgba(30,142,78,0.65)] transition-all hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Book for Assessment Consultation</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate("services")}
              className="inline-flex items-center justify-center gap-2 text-[#0F4C5C] hover:text-[#2F6F56] font-bold text-base px-6 py-4 rounded-full border border-[#C3D8DD] bg-white/90 hover:bg-white shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span>Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Integrated therapy chips */}
          <div className="flex flex-wrap items-center gap-2.5 pt-3 text-sm text-[#354B52]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 border border-[#D8E5E8] shadow-sm font-semibold">
              <Brain className="h-4 w-4 text-[#0F4C5C]" />
              ABA Therapy
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 border border-[#D4E4DA] shadow-sm font-semibold">
              <MessageSquareHeart className="h-4 w-4 text-[#2F6F56]" />
              Speech &amp; Language Therapy
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 border border-[#F0D6C4] shadow-sm font-semibold">
              <Hand className="h-4 w-4 text-[#B85C2A]" />
              Occupational Therapy
            </span>
          </div>
        </div>

        {/* Hero Image with subtle accent badges */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none pb-5 sm:pb-0">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-[#0F4C5C]/15 via-[#3D8B6E]/12 to-[#D97742]/15 -rotate-1"
            />
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_26px_60px_-20px_rgba(15,76,92,0.3)] border-4 border-white bg-white">
              <img
                src={heroImg}
                alt="Therapist working warmly with a smiling child in a calm child development room"
                className="w-full h-[300px] sm:h-[390px] lg:h-[440px] object-cover"
              />
            </div>

            {/* Subtle floating highlights */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 left-6 bg-white/95 backdrop-blur-sm rounded-2xl border border-[#DCE7E4] px-4 py-3 shadow-[0_14px_30px_-12px_rgba(15,76,92,0.28)]">
              <div className="h-10 w-10 rounded-xl bg-[#E8F3F5] text-[#0F4C5C] flex items-center justify-center shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <p className="font-heading text-sm font-bold text-[#0F4C5C]">
                  Integrated Care
                </p>
                <p className="text-xs text-[#52656B]">
                  ABA, Speech &amp; OT Under One Roof
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 absolute -top-4 right-6 bg-white/95 backdrop-blur-sm rounded-2xl border border-[#F1D8C7] px-4 py-2.5 shadow-[0_14px_30px_-12px_rgba(184,92,42,0.24)]">
              <Heart className="h-4 w-4 text-[#B85C2A]" />
              <span className="font-heading text-xs font-bold text-[#0F4C5C]">
                Child-Centred Approach
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroABA;
