import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  ArrowLeft,
  ExternalLink,
  Sparkles,
  Home,
  RotateCcw,
} from "lucide-react";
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
    location.pathname === "/apply-popup";

  const formEmbedUrl = isPopupForm ? POPUP_FORM_EMBED : MAIN_FORM_EMBED;
  const formDirectUrl = isPopupForm ? POPUP_FORM_DIRECT : MAIN_FORM_DIRECT;
  // Popup form is 1 page (triggers submit on 2nd load)
  // Main form is 2 pages: Page 1 (load 1) -> Page 2 (load 2) -> Submit (load 3)
  const requiredLoads = isPopupForm ? 2 : 3;

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(3);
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
      setIsSubmitted(true);
    }
  };

  const handleReturnHome = () => {
    toast.success("Application submitted successfully! Welcome to Junior Odyssey.");
    navigate("/");
  };

  const handleContinueEditing = () => {
    // Escape hatch if user went back to previous page
    setIsSubmitted(false);
    loadCountRef.current = 1;
    setCurrentStep(1);
  };

  useEffect(() => {
    if (!isSubmitted) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          toast.success("Application submitted successfully! Welcome to Junior Odyssey.");
          navigate("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSubmitted, navigate]);

  return (
    <div className="min-h-screen w-full bg-slate-900 flex flex-col">
      {/* Top Header Bar */}
      <header className="w-full bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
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
          {loadCountRef.current >= 2 && !isSubmitted && (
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
        {isSubmitted ? (
          /* Submission Success State */
          <div className="w-full max-w-xl mx-4 my-12 bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center border border-gray-100 animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner animate-bounce">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-jois-blue text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isPopupForm ? "Admission Enquiry" : "Student Admission Application"}
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 mb-3">
              Application Submitted Successfully!
            </h1>

            <p className="text-gray-600 mb-6 leading-relaxed text-sm md:text-base">
              Thank you for applying to Junior Odyssey International School. We have received your response and our admissions team will contact you shortly.
            </p>

            {/* Countdown notice */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-6">
              <p className="text-sm font-medium text-slate-700">
                Redirecting you to the home page in{" "}
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-jois-blue text-white font-bold text-xs ml-1">
                  {countdown}
                </span>{" "}
                seconds...
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                onClick={handleReturnHome}
                className="w-full sm:w-auto bg-jois-blue hover:bg-blue-700 text-white font-bold py-6 px-8 text-base rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Home className="w-5 h-5" />
                <span>Return to Home Now</span>
              </Button>

              <Button
                variant="outline"
                onClick={handleContinueEditing}
                className="w-full sm:w-auto py-6 px-6 text-sm text-gray-600 hover:text-gray-900 rounded-full border-gray-300 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Continue Editing Form</span>
              </Button>
            </div>
          </div>
        ) : (
          /* Embedded Google Form */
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
        )}
      </main>
    </div>
  );
};

export default Admission;
