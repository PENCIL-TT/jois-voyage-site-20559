import React, { useState, useRef } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, ExternalLink } from "lucide-react";
import logo from "@/assets/jois-logo.png";

// General Admission Form (2 Pages: Student Details -> Parent Details -> Submit)
const MAIN_FORM_EMBED =
  "https://docs.google.com/forms/d/e/1FAIpQLSdSxsSW2LC9WgxtH_j7ClaCEN2F5-L_tJZlV1T8YQkcm84Lqw/viewform?embedded=true";
const MAIN_FORM_DIRECT = "https://forms.gle/mPA5d7kh89iwaPTw8";

// Admission Popup Form (1 Page: Vijayadhasami / Bridge Course Admission Form)
const POPUP_FORM_EMBED =
  "https://docs.google.com/forms/d/e/1FAIpQLSf9z-_bdDfTU7GE2CEavZo0OVlGMfdOHWRwC19kIx8ruhL7Kg/viewform?embedded=true";
const POPUP_FORM_DIRECT =
  "https://docs.google.com/forms/d/e/1FAIpQLSf9z-_bdDfTU7GE2CEavZo0OVlGMfdOHWRwC19kIx8ruhL7Kg/viewform";

const Admission: React.FC = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Check if opened from admission popup
  const isPopupForm =
    searchParams.get("source") === "popup" ||
    searchParams.get("type") === "popup" ||
    searchParams.get("from") === "popup" ||
    searchParams.get("popup") === "true" ||
    location.pathname === "/apply-popup" ||
    location.pathname.startsWith("/vijayadashmi") ||
    location.pathname.startsWith("/vijayadhasami");

  const formEmbedUrl = isPopupForm ? POPUP_FORM_EMBED : MAIN_FORM_EMBED;
  const formDirectUrl = isPopupForm ? POPUP_FORM_DIRECT : MAIN_FORM_DIRECT;
  // Popup form is 1 page (triggers submit on 2nd load)
  // Main form is 2 pages: Page 1 (load 1) -> Page 2 (load 2) -> Submit (load 3)
  const requiredLoads = isPopupForm ? 2 : 3;

  const [currentStep, setCurrentStep] = useState(1);
  const loadCountRef = useRef(0);
  const mountTimeRef = useRef(Date.now());

  const handleIframeLoad = () => {
    loadCountRef.current += 1;
    const count = loadCountRef.current;
    const elapsed = Date.now() - mountTimeRef.current;

    // Track multi-page progress for the main form
    if (!isPopupForm) {
      if (count === 1) setCurrentStep(1);
      else if (count === 2) setCurrentStep(2);
    }

    // Only trigger submission after user has had the chance to fill ALL pages!
    if (count >= requiredLoads && elapsed > 2000) {
      toast.success("Application submitted successfully! Welcome to Junior Odyssey.");
      navigate("/", { replace: true });
    }
  };

  const handleReturnHome = () => {
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex flex-col">
      {/* Top Header Bar */}
      <header className="w-full bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={handleReturnHome}
            className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-jois-blue transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>

          {!isPopupForm && (
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-jois-blue border border-blue-200">
              {currentStep === 1 ? "Step 1 of 2: Student Info" : "Step 2 of 2: Parent Info"}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Junior Odyssey International School"
            className="h-8 md:h-9 object-contain"
          />
          <span className="hidden md:inline-block font-heading font-bold text-gray-900 text-sm md:text-base">
            {isPopupForm ? "Admission Enquiry Form" : "Junior Odyssey International School"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {loadCountRef.current >= 2 && (
            <button
              onClick={handleReturnHome}
              className="text-xs font-medium text-jois-blue hover:underline hidden sm:block"
            >
              Done submitting? Return to Home
            </button>
          )}

          <a
            href={formDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            <span className="hidden sm:inline">Open in new tab</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative flex items-center justify-center w-full">
        <div className="w-full h-full flex-1 flex flex-col">
          <iframe
            key={formEmbedUrl}
            title="Registration Form"
            src={formEmbedUrl}
            onLoad={handleIframeLoad}
            className="w-full flex-1 border-0"
            style={{ minHeight: "calc(100vh - 61px)", background: "white" }}
          />
        </div>
      </main>
    </div>
  );
};

export default Admission;
