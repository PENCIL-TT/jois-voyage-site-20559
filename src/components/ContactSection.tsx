import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* HEADER SECTION - CENTERED */}
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Contact Us
          </h2>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Reach out to us using the details below or find us on the map.
          </p>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT SIDE: EMBEDDED MAP */}
          <div className="w-full aspect-video lg:aspect-square max-h-[500px] overflow-hidden rounded-3xl shadow-sm border border-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.3396125762533!2d80.19853417934569!3d12.8213174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525b9b91a3142b%3A0x3b99c67273630ea6!2sJunior%20Odyssey%20International%20School!5e0!3m2!1sen!2sin!4v1777627128830!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="School Location Map"
            />
          </div>

          {/* RIGHT SIDE: CONTACT DETAILS */}
          <div className="flex flex-col justify-center space-y-10 lg:pl-12">
            {/* ADDRESS */}
            <div className="flex items-start gap-6">
              <div className="h-14 w-14 shrink-0 rounded-full bg-[#4299E1] flex items-center justify-center shadow-lg shadow-blue-100">
                <MapPin className="h-7 w-7 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                  Address
                </h4>
                <p className="text-lg leading-relaxed text-gray-600 mt-1">
                  1/13, MR Radha Street, Pudupakkam, <br />
                  OMR Near SIPCOT Siruseri, <br />
                  Chennai – 603103
                </p>
              </div>
            </div>

            {/* PHONE */}
            <div className="flex items-start gap-6">
              <div className="h-14 w-14 shrink-0 rounded-full bg-[#48BB78] flex items-center justify-center shadow-lg shadow-green-100">
                <Phone className="h-7 w-7 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                  Phone
                </h4>
                <div className="text-lg text-gray-600 mt-1 space-y-1 font-medium">
                  <p>+91 99404 55190</p>
                  <p>+91 99404 55580</p>
                </div>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex items-start gap-6">
              <div className="h-14 w-14 shrink-0 rounded-full bg-[#ED64A6] flex items-center justify-center shadow-lg shadow-pink-100">
                <Mail className="h-7 w-7 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                  Email
                </h4>
                <p className="text-lg text-gray-600 mt-1 font-medium">
                  admin@joischools.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
