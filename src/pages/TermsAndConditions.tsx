import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";

const TermsAndConditions = () => {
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
            Terms & Conditions
          </h1>

          <div className="space-y-6 text-gray-700 leading-relaxed text-sm lg:text-base">
            <p>
              These Terms & Conditions govern your access to and use of the
              website <strong>www.joischools.com</strong>, owned and operated by
              <strong> Junior Odyssey International School (JOIS)</strong>. By
              accessing this website, you agree to be bound by these terms. If
              you do not agree, please discontinue use of the website.
            </p>

            <p>
              Visitors are prohibited from violating or attempting to violate
              the security of the website, including unauthorized access to
              systems, data, servers, or accounts; probing or testing system
              vulnerabilities; breaching security or authentication measures;
              introducing viruses, malware, or harmful code; disrupting website
              services; or sending unsolicited electronic communications or
              spam. Any such actions may result in civil or criminal liability.
            </p>

            <p>
              Users may not upload, post, or transmit any content that is
              unlawful, defamatory, obscene, abusive, misleading, or otherwise
              objectionable. Content must not violate intellectual property
              rights, privacy rights, or applicable laws. Posting personal or
              sensitive information of children or third parties without proper
              consent is strictly prohibited.
            </p>

            <p>
              By using this website, you consent to receive electronic
              communications from JOIS, including emails, notices, and messages
              related to admissions, programs, updates, or information relevant
              to the school.
            </p>

            <p>
              All content on this website, including text, images, graphics,
              logos, videos, and design elements, is the exclusive property of
              Junior Odyssey International School unless otherwise stated.
              Unauthorized reproduction, distribution, or use of any content is
              strictly prohibited.
            </p>

            <p>
              This website may contain links to third-party websites for
              convenience. JOIS does not control or endorse such websites and is
              not responsible for their content or accuracy. Accessing external
              links is at your own risk.
            </p>

            <p>
              JOIS shall not be liable for any direct, indirect, incidental, or
              consequential damages arising from the use or inability to use
              this website, including technical issues, data loss, or service
              interruptions.
            </p>

            <p>
              JOIS reserves the right to modify or update these Terms &
              Conditions at any time without prior notice. Continued use of the
              website constitutes acceptance of the revised terms.
            </p>

            <p>
              These Terms & Conditions shall be governed by the laws of India.
              Courts having jurisdiction over <strong>Chennai, Tamil Nadu</strong>{" "}
              shall have exclusive jurisdiction.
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

export default TermsAndConditions;
