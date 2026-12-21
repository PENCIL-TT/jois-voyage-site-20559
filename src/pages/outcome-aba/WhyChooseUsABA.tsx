import {
  Award,
  CheckCircle2,
  Heart,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Target,
} from "lucide-react";
import { BOOKING_WHATSAPP_URL } from "./constants";
import WhatsAppIcon from "./WhatsAppIcon";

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

const WhyChooseUsABA = () => {
  return (
    <section
      id="why-choose-us"
      className="scroll-mt-24 rounded-[2rem] lg:rounded-[2.5rem] bg-gradient-to-br from-[#0D4351] via-[#0F4C5C] to-[#135A5B] text-white relative overflow-hidden border border-[#0B3641] shadow-[0_26px_64px_-24px_rgba(11,54,65,0.55)] px-6 sm:px-10 lg:px-14 py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle pattern & glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#3D8B6E]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#D97742]/20 blur-3xl"
      />

      <div className="relative">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#9BEED0] mb-5">
            Our Promise
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Why Choose Us?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-start gap-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 hover:bg-white/15 hover:border-white/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-12 w-12 rounded-xl bg-white text-[#0F4C5C] flex items-center justify-center shrink-0 shadow-md">
                  <Icon className="h-6 w-6" />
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
        <div className="mt-12 sm:mt-16 rounded-3xl bg-white text-[#1A2B30] p-8 sm:p-11 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F4C5C]">
              Let&apos;s work together to unlock your child&apos;s potential.
            </p>
            <p className="text-[#4A5F65] mt-2 text-base sm:text-lg">
              Connect with our team on WhatsApp to schedule an initial
              assessment consultation.
            </p>
          </div>
          <a
            href={BOOKING_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 shrink-0 bg-[#1E8E4E] hover:bg-[#187640] text-white font-bold text-sm sm:text-base px-7 py-4 rounded-full shadow-[0_12px_26px_-8px_rgba(30,142,78,0.55)] hover:shadow-[0_16px_32px_-8px_rgba(30,142,78,0.65)] transition-all hover:-translate-y-0.5 text-center"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Book for Assessment Consultation</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsABA;
