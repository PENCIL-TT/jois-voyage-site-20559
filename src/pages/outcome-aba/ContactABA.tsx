import { Mail, MapPin, Phone } from "lucide-react";
import {
  BOOKING_WHATSAPP_URL,
  CENTRE_ADDRESS,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from "./constants";
import WhatsAppIcon from "./WhatsAppIcon";

const ContactABA = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-24 rounded-[2rem] lg:rounded-[2.5rem] bg-[#FAF7F0] border border-[#E3DDD0] shadow-[0_20px_50px_-28px_rgba(15,76,92,0.18)] px-6 sm:px-10 lg:px-14 py-14 sm:py-20 lg:py-24"
    >
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
        <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#D4E4E7] px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#0F4C5C] shadow-sm mb-5">
          Get In Touch
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F4C5C] tracking-tight mb-4">
          Contact
        </h2>
        <p className="text-base sm:text-lg text-[#4A5F65] leading-relaxed">
          Reach out to JOIS - Outcome ABA to discuss your child&apos;s
          developmental needs.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 sm:gap-7">
        {/* Address */}
        <div className="bg-white rounded-3xl border border-[#D4E6EA] p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="h-16 w-16 rounded-2xl bg-[#E8F3F5] text-[#0F4C5C] flex items-center justify-center mx-auto mb-5 shadow-sm">
            <MapPin className="h-7 w-7" />
          </div>
          <h3 className="font-heading text-xl font-bold text-[#0F4C5C] mb-2">
            Our Centre Address
          </h3>
          <p className="text-base text-[#42575D] font-medium">
            {CENTRE_ADDRESS}
          </p>
        </div>

        {/* Phone */}
        <div className="bg-white rounded-3xl border border-[#D1E5DA] p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="h-16 w-16 rounded-2xl bg-[#EBF4EF] text-[#2F6F56] flex items-center justify-center mx-auto mb-5 shadow-sm">
            <Phone className="h-7 w-7" />
          </div>
          <h3 className="font-heading text-xl font-bold text-[#0F4C5C] mb-2">
            Phone
          </h3>
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="text-base text-[#2F6F56] font-bold hover:underline"
          >
            {PHONE_DISPLAY}
          </a>
          <div className="mt-3">
            <a
              href={BOOKING_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF7F0] border border-[#C6E6D3] px-4 py-1.5 text-sm font-bold text-[#1E8E4E] hover:bg-[#1E8E4E] hover:text-white transition-colors"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Email */}
        <div className="bg-white rounded-3xl border border-[#F2D9C7] p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="h-16 w-16 rounded-2xl bg-[#FDF2EA] text-[#B85C2A] flex items-center justify-center mx-auto mb-5 shadow-sm">
            <Mail className="h-7 w-7" />
          </div>
          <h3 className="font-heading text-xl font-bold text-[#0F4C5C] mb-2">
            Email
          </h3>
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="text-base text-[#B85C2A] font-bold hover:underline break-all"
          >
            {EMAIL_ADDRESS}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactABA;
