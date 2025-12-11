import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header"; // Adjust path if needed
import { ClosingSection } from "@/components/sections/ClosingSection";// Adjust path if needed

// ✅ CHANGED: Use 'embedded=true' instead of 'usp=sharing' for iframes
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfMCc8_TbeNV_imO6nE93-kDbQsO04b84hi7NcA8fwfG9iCAg/viewform?embedded=true";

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
      {/* pt-24 ensures the fixed header doesn't cover the form */}
      <main className="flex-grow pt-20 lg:pt-24 px-4 pb-12 w-full max-w-5xl mx-auto">
        <div className="bg-white shadow-lg rounded-xl overflow-hidden w-full h-[800px] lg:h-[1000px] relative">
          
          {/* Loading / Fallback Text (appears behind iframe) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 z-0">
            <p>Loading Form...</p>
            <a 
              href={FORM_URL} 
              target="_blank" 
              rel="noreferrer"
              className="mt-2 text-blue-600 underline text-sm"
            >
              Click here if form doesn't load
            </a>
          </div>

          <iframe
            title="Registration Form"
            src={FORM_URL}
            className="w-full h-full border-0 relative z-10"
            allowFullScreen
          >
            Loading...
          </iframe>
        </div>
      </main>

      {/* 3. FOOTER */}
      <ClosingSection />
    </div>
  );
};

export default SimpleFormLanding;
