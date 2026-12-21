import {
  Brain,
  Ear,
  Hand,
  Heart,
  MessageSquareHeart,
  Puzzle,
  Sparkles,
  Users,
} from "lucide-react";
import { BOOKING_WHATSAPP_URL } from "./constants";
import WhatsAppIcon from "./WhatsAppIcon";

const BENEFIT_ITEMS = [
  {
    text: "Autism spectrum-related developmental differences.",
    icon: Puzzle,
    tone: "teal",
  },
  {
    text: "Speech and language delays.",
    icon: MessageSquareHeart,
    tone: "sage",
  },
  {
    text: "Communication difficulties.",
    icon: Ear,
    tone: "amber",
  },
  {
    text: "Attention and learning difficulties.",
    icon: Brain,
    tone: "teal",
  },
  {
    text: "Sensory processing challenges.",
    icon: Sparkles,
    tone: "amber",
  },
  {
    text: "Delays in motor and everyday living skills.",
    icon: Hand,
    tone: "sage",
  },
  {
    text: "Social interaction challenges.",
    icon: Users,
    tone: "teal",
  },
  {
    text: "Developmental delays.",
    icon: Heart,
    tone: "sage",
  },
] as const;

const TONE_STYLES = {
  teal: {
    card: "bg-[#F4F9FA] border-[#D4E6EA] hover:border-[#7FB1BC]",
    icon: "bg-[#E2F0F3] text-[#0F4C5C]",
  },
  sage: {
    card: "bg-[#F2F8F5] border-[#D1E5DA] hover:border-[#86BFA0]",
    icon: "bg-[#E0EFE7] text-[#2F6F56]",
  },
  amber: {
    card: "bg-[#FEF6F0] border-[#F2D9C7] hover:border-[#DFA57D]",
    icon: "bg-[#FBE7D8] text-[#B85C2A]",
  },
};

const WhoCanBenefitABA = () => {
  return (
    <section
      id="who-can-benefit"
      className="scroll-mt-24 rounded-[2rem] lg:rounded-[2.5rem] bg-white border border-[#E3DDD0] shadow-[0_20px_50px_-28px_rgba(15,76,92,0.18)] px-6 sm:px-10 lg:px-14 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF4EC] border border-[#F0D3BE] px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#B85C2A] mb-5">
          Who We Support
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F4C5C] tracking-tight mb-4">
          Who Can Benefit From Our Services?
        </h2>
        <p className="text-lg sm:text-xl text-[#42575D]">
          Our therapy programmes support children who may experience:
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {BENEFIT_ITEMS.map((item) => {
          const Icon = item.icon;
          const style = TONE_STYLES[item.tone];
          return (
            <div
              key={item.text}
              className={`flex flex-col gap-4 rounded-2xl border p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${style.card}`}
            >
              <div
                className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${style.icon}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-[15px] font-semibold leading-snug text-[#1F353B]">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#EEF6F6] via-[#F2F8F4] to-[#FEF4EC] border border-[#D4E6E1] p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <p className="text-base sm:text-lg font-semibold text-[#1F353B] text-center md:text-left max-w-2xl leading-relaxed">
          Every child is different. An individual assessment helps determine the
          most appropriate support.
        </p>
        <a
          href={BOOKING_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 shrink-0 bg-[#0F4C5C] hover:bg-[#0B3945] text-white font-bold text-sm sm:text-base px-7 py-4 rounded-full shadow-[0_10px_24px_-8px_rgba(15,76,92,0.5)] transition-all hover:-translate-y-0.5 text-center"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>Book for Assessment Consultation</span>
        </a>
      </div>
    </section>
  );
};

export default WhoCanBenefitABA;
