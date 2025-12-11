import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header"; 
import { ClosingSection } from "@/components/sections/ClosingSection";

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

      {/* 2. MAIN CONTENT (Only the form) */}
      <main className="flex-grow pt-20 lg:pt-24 px-4 pb-12 w-full max-w-5xl mx-auto">
        <div className="bg-white shadow-lg rounded-xl overflow-hidden w-full h-[800px] lg:h-[1000px] relative">
          
          <iframe
            title="Registration Form"
            src={FORM_URL}
            className="w-full h-full border-0"
            allowFullScreen
          />
          
        </div>
      </main>

      {/* 3. FOOTER */}
      <ClosingSection />
    </div>
  );
};

export default SimpleFormLanding;
