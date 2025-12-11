import React, { useState, useEffect } from 'react';
import { Header } from "@/components/layout/Header";
import { ClosingSection } from "@/components/sections/ClosingSection";

// IMPORTANT: You must use the full URL with '?embedded=true' for iframes to work.
// Short links (forms.gle) will break inside iframes.
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfMCc8_TbeNV_imO6nE93-kDbQsO04b84hi7NcA8fwfG9iCAg/viewform?embedded=true';

const SimpleFormLanding: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Calculate scroll progress so the Header styling works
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
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Header */}
      <Header scrollProgress={scrollProgress} />

      {/* 2. Main Iframe Content */}
      {/* pt-20 ensures the fixed header doesn't cover the top of the form */}
      <main className="flex-grow pt-20 w-full">
        <div className="w-full h-[110vh] lg:h-[150vh]">
          <iframe
            title="Registration Form"
            src={FORM_URL}
            className="w-full h-full border-0"
            style={{ display: 'block' }}
          />
        </div>
      </main>

      {/* 3. Footer */}
      <ClosingSection />
    </div>
  );
};

export default SimpleFormLanding;
