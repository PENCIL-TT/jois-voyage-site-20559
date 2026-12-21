/**
 * Contact configuration for JOIS - Outcome ABA.
 * Uses the existing JOIS WhatsApp / phone and email from this site.
 * Update these constants if Outcome ABA has separate contact details.
 */
export const WHATSAPP_NUMBER = "919940455190";
export const PHONE_DISPLAY = "+91 99404 55190";
export const EMAIL_ADDRESS = "admin@joischools.com";
export const CENTRE_ADDRESS = "Chennai, Tamil Nadu";

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const BOOKING_WHATSAPP_URL = buildWhatsAppUrl(
  "Hello JOIS - Outcome ABA, I would like to book an Assessment Consultation for my child."
);

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "who-can-benefit", label: "Who Can Benefit" },
  { id: "why-choose-us", label: "Why Choose Us?" },
] as const;
