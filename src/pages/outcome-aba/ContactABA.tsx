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
  );
};

export default ContactABA;
