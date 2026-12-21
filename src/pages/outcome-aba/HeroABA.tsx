import { ArrowRight, Brain, Hand, MessageSquareHeart } from "lucide-react";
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
                onClick={() => onNavigate("services")}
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
  );
};

export default HeroABA;
