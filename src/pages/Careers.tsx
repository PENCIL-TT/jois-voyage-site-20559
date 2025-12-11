import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header"; 
import { ClosingSection } from "@/components/sections/ClosingSection";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

// The Form URL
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
        <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8 lg:p-12 text-center border border-gray-100">
          
          {/* Icon / Illustration */}
          <div className="mx-auto w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="w-8 h-8"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>

          <h1 className="text-2xl lg:text-3xl font-heading font-bold text-gray-900 mb-4">
            Student Application Form
          </h1>
          
          <p className="text-gray-600 mb-8 leading-relaxed max-w-md mx-auto">
            To ensure the security of your documents (such as birth certificates and photos), our application form is hosted directly on Google's secure servers.
          </p>

          <Button 
            onClick={() => window.open(FORM_URL, "_blank")}
            className="bg-jois-blue hover:bg-blue-700 text-white font-bold py-6 px-8 text-lg rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 w-full sm:w-auto flex items-center justify-center gap-2"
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
    </div>
  );
};

export default SimpleFormLanding;
