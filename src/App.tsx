import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";

// Route-based Code Splitting (Lazy Loading)
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const LittleSeeds = lazy(() => import("./pages/LittleSeeds"));
const CuriosityCubs = lazy(() => import("./pages/CuriosityCubs"));
const OdysseyOwls = lazy(() => import("./pages/OdysseyOwls"));
const FutureMakers = lazy(() => import("./pages/FutureMakers"));
const PerformingArts = lazy(() => import("./pages/PerformingArts"));
const PhysicalEducation = lazy(() => import("./pages/PhysicalEducation"));
const FlamelessCooking = lazy(() => import("./pages/FlamelessCooking"));
const Founder = lazy(() => import("./pages/Founder"));
const QrRegistration = lazy(() => import("./pages/QrRegistration"));
const ArtCraft = lazy(() => import("./pages/ArtCraft"));
const Admission = lazy(() => import("./pages/Admission"));
const Careers = lazy(() => import("./pages/Careers"));
const EventLanding = lazy(() => import("./pages/EventLanding"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const Events = lazy(() => import("./pages/Events"));
const EventDetail = lazy(() => import("./pages/EventDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const LinkTree = lazy(() => import("./pages/LinkTree"));
const OutcomeABA = lazy(() => import("./pages/OutcomeABA"));

// Component Imports
import AdmissionPopup from "@/components/AdmissionPopup";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 15 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AdmissionPopup />
        <ScrollToTop />

        {/* Main layout wrapper */}
        <div className="flex min-h-screen flex-col">
          {/* Main Content Area */}
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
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
                <Route path="/apply-popup" element={<Admission />} />
                <Route path="/vijayadashmi/admissions" element={<Admission />} />
                <Route path="/vijayadashmi/admission" element={<Admission />} />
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
                <Route path="/outcome-aba" element={<OutcomeABA />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
