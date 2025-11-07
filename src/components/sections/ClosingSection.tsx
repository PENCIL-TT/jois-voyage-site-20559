import { useState, useEffect, useRef } from "react";
import { MapPin, Phone, Mail, ArrowRight, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export const ClosingSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      content: "123 Learning Lane, Education District",
      subContent: "Bengaluru, Karnataka 560001"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91 80 1234 5678",
      subContent: "Mon-Fri: 8:00 AM - 6:00 PM"
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "admissions@jois.edu",
      subContent: "We respond within 24 hours"
    }
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook" },
    { icon: Instagram, label: "Instagram" },
    { icon: Linkedin, label: "LinkedIn" },
    { icon: Twitter, label: "Twitter" }
  ];

  return (
    <section 
      ref={ref}
      className="relative w-full bg-slate-900 text-white overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}></div>
      </div>

      {/* Main CTA Section */}
      <div className={`relative z-10 px-6 lg:px-16 py-20 lg:py-32 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-block px-6 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 backdrop-blur-sm mb-4">
            <span className="text-sm font-semibold text-blue-300 tracking-wide uppercase">Begin Your Journey</span>
          </div>

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Shape Your Child&apos;s Future <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              With JOIS
            </span>
          </h2>

          <p className="font-body text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Join a community where education transcends academics. Experience an odyssey of 
            joy, discovery, and holistic growth that prepares your child for a lifetime of success.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <button className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-base lg:text-lg transition-all duration-300 flex items-center gap-2 hover:shadow-xl hover:shadow-blue-500/30 w-full sm:w-auto justify-center">
              Schedule a Campus Tour
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border-2 border-slate-700 hover:border-slate-600 rounded-xl font-semibold text-base lg:text-lg transition-all duration-300 w-full sm:w-auto">
              Download Prospectus
            </button>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="relative z-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 lg:py-20">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-16">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              const delay = index * 100;
              return (
                <div 
                  key={index} 
                  className={`group text-center space-y-3 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-slate-800 group-hover:bg-slate-700 rounded-xl transition-colors duration-300">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-slate-400">{item.content}</p>
                    <p className="text-sm text-slate-500 mt-1">{item.subContent}</p>
                  </div>
                </div>
              );
            })}
          </div>


        </div>
      </div>

      {/* Comprehensive Footer */}
      <div className="relative z-10 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12 lg:py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
            {/* About Column */}
            <div className="space-y-4">
              <h4 className="font-heading text-xl font-bold mb-4">About JOIS</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Junior Odyssey International School is committed to nurturing young minds through innovative early years education that combines academic excellence with holistic development.
              </p>
              <div className="flex items-center gap-3 pt-2">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <button
                      key={index}
                      className="w-9 h-9 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors duration-300 group"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="space-y-4">
              <h4 className="font-heading text-xl font-bold mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {['About Us', 'Curriculum', 'Admissions', 'Faculty', 'Gallery', 'News & Events'].map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group">
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all duration-300" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programs Column */}
            <div className="space-y-4">
              <h4 className="font-heading text-xl font-bold mb-4">Our Programs</h4>
              <ul className="space-y-3">
                {['Nursery (2-3 years)', 'Pre-KG (3-4 years)', 'LKG (4-5 years)', 'UKG (5-6 years)', 'Daycare Services', 'Summer Programs'].map((program, index) => (
                  <li key={index}>
                    <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group">
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all duration-300" />
                      {program}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="space-y-4">
              <h4 className="font-heading text-xl font-bold mb-4">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                  <div className="text-sm text-slate-400">
                    <p>123 Learning Lane</p>
                    <p>Education District</p>
                    <p>Bengaluru, Karnataka 560001</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <a href="tel:+918012345678" className="text-sm text-slate-400 hover:text-white transition-colors">
                    +91 80 1234 5678
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <a href="mailto:admissions@jois.edu" className="text-sm text-slate-400 hover:text-white transition-colors">
                    admissions@jois.edu
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Accreditation Section */}
          <div className="border-t border-slate-800 pt-8 pb-8">
            <div className="flex flex-wrap justify-center items-center gap-6 mb-8">
              <div className="text-sm text-slate-500 font-semibold">Accredited by:</div>
              <div className="px-5 py-2.5 bg-slate-900 rounded-lg text-sm text-slate-400 border border-slate-800 hover:border-slate-700 transition-colors">
                Ministry of Education
              </div>
              <div className="px-5 py-2.5 bg-slate-900 rounded-lg text-sm text-slate-400 border border-slate-800 hover:border-slate-700 transition-colors">
                International Schools Association
              </div>
              <div className="px-5 py-2.5 bg-slate-900 rounded-lg text-sm text-slate-400 border border-slate-800 hover:border-slate-700 transition-colors">
                Early Years Foundation Stage
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-slate-500 text-center md:text-left">
                © 2024 Junior Odyssey International School. All rights reserved.
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
                <span className="text-slate-700">|</span>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Terms of Service</a>
                <span className="text-slate-700">|</span>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Cookie Policy</a>
                <span className="text-slate-700">|</span>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
