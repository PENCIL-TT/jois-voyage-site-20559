import {
  ArrowRight,
  Brain,
  Hand,
  MessageCircle,
  MessageSquareHeart,
} from "lucide-react";
import abaServiceImg from "@/assets/outcome-aba-service.jpg";
import speechServiceImg from "@/assets/outcome-speech-service.jpg";
import otServiceImg from "@/assets/outcome-ot-service.jpg";
import { buildWhatsAppUrl } from "./constants";

const THERAPY_SERVICES = [
  {
    number: "01.",
    title: "ABA Therapy",
    subtitle: "Applied Behaviour Analysis",
    description:
      "Individualised programmes that will help children develop communication, social interaction, learning, independence and everyday life skills through positive, meaningful learning experiences.",
    image: abaServiceImg,
    imageAlt:
      "Therapist guiding a young child in an ABA play-based learning session",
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
    imageAlt:
      "Child practicing fine motor bead-threading with an occupational therapist",
    icon: Hand,
    accentBg: "bg-[#FDF2EA]",
    accentText: "text-[#B85C2A]",
    accentBorder: "border-[#F1D2BE]",
    badgeBg: "bg-[#B85C2A]",
    whatsappMessage:
      "Hello JOIS - Outcome ABA, I would like to enquire about Occupational Therapy for my child.",
  },
];

const ServicesABA = () => {
  return (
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
            We bring together specialised therapies under one roof, creating an
            integrated approach to child development.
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
  );
};

export default ServicesABA;
