import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full max-w-[1024px] mx-auto bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
      {/* HEADER SECTION */}
      <div className="space-y-2 mb-10">
        <h2 className="text-3xl font-heading font-bold text-gray-900">
          Contact Us
        </h2>
        <p className="text-base text-muted-foreground">
          Reach out to us using the details below or find us on the map.
        </p>
      </div>

      {/* TWO COLUMN LAYOUT */}
      <div className="flex flex-col md:flex-row gap-10 items-stretch">
        
        {/* LEFT SIDE: EMBEDDED MAP */}
        <div className="w-full md:w-1/2 overflow-hidden rounded-2xl border border-gray-100 shadow-sm min-h-[300px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.3396125762533!2d80.19853417934569!3d12.8213174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525b9b91a3142b%3A0x3b99c67273630ea6!2sJunior%20Odyssey%20International%20School!5e0!3m2!1sen!2sin!4v1777627128830!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "300px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="School Location Map"
          />
        </div>

        {/* RIGHT SIDE: CONTACT DETAILS */}
        <div className="w-full md:w-1/2 space-y-8 flex flex-col justify-center">
          {/* ADDRESS */}
          <div className="flex items-start gap-5">
            <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shadow-md">
              <MapPin className="h-6 w-6 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                Address
              </h4>
              <p className="text-base leading-relaxed text-muted-foreground mt-1">
                1/13, MR Radha Street, Pudupakkam, <br />
                OMR Near SIPCOT Siruseri, <br />
                Chennai – 603103
              </p>
            </div>
          </div>

          {/* PHONE */}
          <div className="flex items-start gap-5">
            <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center shadow-md">
              <Phone className="h-6 w-6 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                Phone
              </h4>
              <div className="text-base text-muted-foreground mt-1 space-y-1">
                <p>+91 99404 55190</p>
                <p>+91 99404 55580</p>
              </div>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex items-start gap-5">
            <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center shadow-md">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                Email
              </h4>
              <p className="text-base text-muted-foreground mt-1">
                admin@joischools.com
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
