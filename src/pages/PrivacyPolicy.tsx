import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";

const PrivacyPolicy = () => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollElement =
        document.scrollingElement || document.documentElement;
      const { scrollTop, scrollHeight, clientHeight } = scrollElement;
      const maxScroll = scrollHeight - clientHeight;
      const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      setScrollProgress(progress);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <>
      <Header scrollProgress={scrollProgress} />

      <main className="pt-16 lg:pt-20">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl lg:text-4xl font-bold mb-8 text-gray-900">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-gray-700 leading-relaxed text-sm lg:text-base">
            <p>
              Junior Odyssey International School (JOIS) is committed to
              protecting the privacy of students, parents, guardians, and
              visitors to the website <strong>www.joischools.com</strong>. This
              Privacy Policy explains how we collect, use, store, and protect
              your personal information when you access or interact with our
              website.
            </p>

            <p>
              We may collect personal information such as names, contact
              details, email addresses, phone numbers, and enquiry information
              when you voluntarily submit forms, admissions enquiries, or
              communicate with us through the website. We do not knowingly
              collect personal data from children without parental or guardian
              consent.
            </p>

            <p>
              The information collected is used solely for purposes including
              responding to enquiries, processing admissions, providing school
              updates, improving our services, and communicating relevant
              academic or administrative information.
            </p>

            <p>
              JOIS does not sell, rent, or trade personal information to third
              parties. Information may be shared only with authorized staff,
              service providers, or partners strictly for operational,
              academic, or administrative purposes, and only to the extent
              necessary.
            </p>

            <p>
              We implement reasonable administrative, technical, and physical
              safeguards to protect personal information against unauthorized
              access, alteration, disclosure, or destruction. However, no
              method of data transmission over the internet is completely
              secure, and we cannot guarantee absolute security.
            </p>

            <p>
              Our website may contain links to third-party websites. JOIS is not
              responsible for the privacy practices or content of such external
              websites. Users are encouraged to review the privacy policies of
              third-party sites before providing personal information.
            </p>

            <p>
              By using this website, you consent to the collection and use of
              information in accordance with this Privacy Policy. JOIS reserves
              the right to update or modify this policy at any time. Any changes
              will be reflected on this page and are effective immediately upon
              posting.
            </p>

            <p>
              If you have questions, concerns, or requests regarding your
              personal data or this Privacy Policy, you may contact us using
              the details below.
            </p>

            <div className="pt-6 border-t">
              <p className="font-semibold text-gray-900">
                Contact Information
              </p>
              <p className="mt-2">
                Junior Odyssey International School (JOIS) <br />
                1/13, MR Radha Street, Pudupakkam, <br />
                OMR Near SIPCOT Siruseri, Chennai – 603103 <br />
                Phone: +91 99404 55190, +91 99404 55580 <br />
                Email: admin@joischools.com
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default PrivacyPolicy;
