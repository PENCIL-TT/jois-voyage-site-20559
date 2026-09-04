import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowLeft, ExternalLink, Sparkles, Home } from "lucide-react";
import logo from "@/assets/jois-logo.png";

const FORM_EMBED_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdSxsSW2LC9WgxtH_j7ClaCEN2F5-L_tJZlV1T8YQkcm84Lqw/viewform?embedded=true";
const FORM_DIRECT_URL = "https://forms.gle/mPA5d7kh89iwaPTw8";

const Admission: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const loadCountRef = useRef(0);
  const mountTimeRef = useRef(Date.now());
  const navigate = useNavigate();

  const handleIframeLoad = () => {
    loadCountRef.current += 1;
    // The first load event occurs when the Google Form initially renders.
    // The second load event triggers when the user submits the form and Google loads the confirmation page.
    if (loadCountRef.current > 1 && Date.now() - mountTimeRef.current > 2000) {
      setIsSubmitted(true);
    }
  };

  const handleReturnHome = () => {
    toast.success("Application submitted successfully! Welcome to Junior Odyssey.");
    navigate("/");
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
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-jois-blue transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Junior Odyssey International School"
            className="h-8 md:h-9 object-contain"
          />
          <span className="hidden sm:inline-block font-heading font-bold text-gray-900 text-sm md:text-base">
            Junior Odyssey International School
          </span>
        </div>

        <a
          href={FORM_DIRECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          <span>Open form in new tab</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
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
              <span>Admission Application</span>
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

            <Button
              onClick={handleReturnHome}
              className="w-full sm:w-auto bg-jois-blue hover:bg-blue-700 text-white font-bold py-6 px-8 text-base rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mx-auto"
            >
              <Home className="w-5 h-5" />
              <span>Return to Home Now</span>
            </Button>
          </div>
        ) : (
          /* Embedded Google Form */
          <div className="w-full h-full flex-1 flex flex-col">
            <iframe
              title="Registration Form"
              src={FORM_EMBED_URL}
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
