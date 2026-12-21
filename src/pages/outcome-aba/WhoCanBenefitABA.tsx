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

const WhoCanBenefitABA = () => {
  return (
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
            Every child is different. An individual assessment helps determine
            the most appropriate support.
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
  );
};

export default WhoCanBenefitABA;
