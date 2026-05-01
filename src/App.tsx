import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

// Page Imports
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LittleSeeds from "./pages/LittleSeeds";
import CuriosityCubs from "./pages/CuriosityCubs";
import OdysseyOwls from "./pages/OdysseyOwls";
import FutureMakers from "./pages/FutureMakers";
import PerformingArts from "./pages/PerformingArts";
import PhysicalEducation from "./pages/PhysicalEducation";
import FlamelessCooking from "./pages/FlamelessCooking";
import Founder from "./pages/Founder";
import QrRegistration from "./pages/QrRegistration";
import ArtCraft from "./pages/ArtCraft";
import Admission from "./pages/Admission";
import Careers from "./pages/Careers";
import EventLanding from "./pages/EventLanding";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import LinkTree from "./pages/LinkTree";

// Component Imports
import AdmissionPopup from "@/components/AdmissionPopup";
import ContactSection from "./components/ContactSection"; // Adjust path if needed
// import Footer from "./components/Footer"; // Uncomment this when you add your Footer component

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AdmissionPopup />
        <ScrollToTop />
        
        {/* Main layout wrapper to push footer to the bottom */}
        <div className="flex min-h-screen flex-col">
          
          {/* Main Content Area */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/little-seeds" element={<LittleSeeds />} />
              <Route path="/curiosity-cubs" element={<CuriosityCubs />} />
              <Route path="/odyssey-owls" element={<OdysseyOwls />} />
              <Route path="/future-makers" element={<FutureMakers />} />
              <Route path="/performing-arts" element={<PerformingArts />} />
              <Route path="/physical-education" element={<PhysicalEducation />} />
              <Route path="/flameless-cooking" element={<FlamelessCooking />} />
              <Route path="/tcs-family-day" element={<QrRegistration />} />
              <Route path="/founders" element={<Founder />} />
              <Route path="/art-craft" element={<ArtCraft />} />
              <Route path="/apply-now" element={<Admission />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/eventlanding" element={<EventLanding />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              
              {/* ADMIN & UTILITY ROUTES */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/links" element={<LinkTree />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* GLOBAL PRE-FOOTER: Contact Section */}
          <div className="bg-gray-50 py-16 px-4">
            <ContactSection />
          </div>

          {/* GLOBAL FOOTER */}
          {/* <Footer /> */}
          
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
