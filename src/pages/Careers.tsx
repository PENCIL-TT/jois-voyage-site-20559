import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header"; 
import { ClosingSection } from "@/components/sections/ClosingSection";
import { Button } from "@/components/ui/button";
import { ExternalLink, Briefcase } from "lucide-react";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

// The Hiring Form URL
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfMCc8_TbeNV_imO6nE93-kDbQsO04b84hi7NcA8fwfG9iCAg/viewform";

const SimpleFormLanding: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Calculate scroll progress for the Header
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* 1. HEADER */}
      <Header scrollProgress={scrollProgress} />

      {/* 2. MAIN CONTENT */}
      <main className="flex-grow flex items-center justify-center pt-20 lg:pt-24 px-4 pb-12">
        <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8 lg:p-12 text-center border border-gray-100 flex flex-col items-center">
          
          {/* Icon / Illustration */}
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
            <Briefcase className="w-10 h-10" />
          </div>

          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-4">
            Join Our Team
          </h1>
          
          <p className="text-gray-600 mb-8 leading-relaxed max-w-md text-lg">
            We are looking for passionate educators and staff to help shape the future. To ensure the security of your personal data and resume, our application process is hosted securely on Google Forms.
          </p>

          <Button 
            onClick={() => window.open(FORM_URL, "_blank")}
            className="bg-jois-blue hover:bg-blue-700 text-white font-bold py-6 px-10 text-lg rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center gap-3"
          >
            Open Application Form
            <ExternalLink className="w-5 h-5" />
          </Button>

          <p className="mt-6 text-sm text-gray-400">
            Opens in a new secure tab
          </p>

        </div>
      </main>

      {/* 3. FOOTER */}
      <ClosingSection />

      <ScrollToTopButton scrollProgress={scrollProgress} />
    </div>
  );
};

export default SimpleFormLanding;
