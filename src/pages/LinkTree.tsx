import { Facebook, Instagram, Linkedin, Globe, Phone, Mail, Youtube } from "lucide-react";
import logo from "@/assets/jois-logo.png";
import heroBg from "@/assets/hero-children.jpg";

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/jois.chennai" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/joischennai" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/110264906/admin/dashboard/" },
  { icon: Globe, label: "Website", href: "https://www.joischools.com" },
  { icon: Phone, label: "Phone", href: "tel:+919940455190" },
  { icon: Mail, label: "Email", href: "mailto:admin@joischools.com" },
  {
    icon: ({ className }: { className?: string }) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    label: "X (Twitter)",
    href: "https://x.com/Joischennai",
  },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@joisofficial" },
];

const LinkTree = () => {
  return (
    <div className="min-h-screen w-full bg-background">
      <div className="mx-auto max-w-md px-4 py-8">
        {/* Header banner */}
        <div className="relative">
          <div
            className="h-44 w-full rounded-3xl bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute left-1/2 -bottom-12 -translate-x-1/2">
            <div className="h-24 w-24 rounded-full bg-white p-1 shadow-lg ring-2 ring-primary/30">
              <img src={logo} alt="JOIS Logo" className="h-full w-full rounded-full object-contain" />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="mt-16 text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground">
            Junior Odyssey
            <br />
            International School
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Education</p>
        </div>

        {/* Social icons row */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          {socialLinks.map((s) => {
            const Icon = s.icon as any;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-foreground transition-transform hover:scale-110"
              >
                <Icon className="h-6 w-6" />
              </a>
            );
          })}
        </div>

        {/* Address card */}
        <div className="mt-8 rounded-2xl bg-secondary/40 p-6 shadow-sm">
          <h3 className="text-center text-base font-semibold text-foreground">Address</h3>
          <div className="my-4 h-px w-full bg-border" />
          <p className="text-sm font-semibold text-foreground">
            Junior Odyssey International School (JOIS)
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            1/13, MR Radha Street, Pudupakkam, OMR Near SIPCOT Siruseri, Chennai – 603103, Tamil Nadu, India.
          </p>

          <a
            href="tel:+919940455190"
            className="mt-5 flex h-12 w-full items-center justify-center rounded-full bg-foreground font-semibold text-background transition hover:opacity-90"
          >
            Call Us
          </a>
          <a
            href="https://wa.me/919940455190"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex h-12 w-full items-center justify-center rounded-full bg-foreground font-semibold text-background transition hover:opacity-90"
          >
            Whatsapp
          </a>
          <a
            href="tel:+919940455580"
            className="mt-3 flex h-12 w-full items-center justify-center rounded-full border border-foreground font-semibold text-foreground transition hover:bg-foreground hover:text-background"
          >
            Call: +91 99404 55580
          </a>
          <a
            href="mailto:admin@joischools.com"
            className="mt-3 flex h-12 w-full items-center justify-center rounded-full border border-foreground font-semibold text-foreground transition hover:bg-foreground hover:text-background"
          >
            Email Us
          </a>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Junior Odyssey International School
        </p>
      </div>
    </div>
  );
};

export default LinkTree;
