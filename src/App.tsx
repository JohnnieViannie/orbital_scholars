import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ContentProvider } from "@/contexts/ContentContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Programs from "./pages/Programs";
import SuccessStories from "./pages/SuccessStories";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import Apply from "./pages/Apply";
import Partners from "./pages/Partners";
import Donate from "./pages/Donate";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ContentProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            
            {/* About Us Routes */}
            <Route path="/about" element={<About />} />
            <Route path="/about/who-we-are" element={<About />} />
            <Route path="/about/mission-vision" element={<About />} />
            <Route path="/about/our-story" element={<About />} />
            <Route path="/about/our-approach" element={<About />} />
            <Route path="/about/our-values" element={<About />} />
            <Route path="/about/our-impact" element={<About />} />
            <Route path="/about/leadership" element={<About />} />
            
            {/* Programs Routes */}
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/career-guidance" element={<Programs />} />
            <Route path="/programs/admissions" element={<Programs />} />
            <Route path="/programs/visa-processing" element={<Programs />} />
            <Route path="/programs/student-support" element={<Programs />} />
            <Route path="/programs/internship" element={<Programs />} />
            <Route path="/programs/loans" element={<Programs />} />
            
            {/* Success Stories Routes */}
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/success-stories/testimonials" element={<SuccessStories />} />
            <Route path="/success-stories/scholarships" element={<SuccessStories />} />
            <Route path="/success-stories/alumni" element={<SuccessStories />} />
            
            {/* Resources Routes */}
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/blog" element={<Resources />} />
            <Route path="/resources/webinars" element={<Resources />} />
            <Route path="/resources/guides" element={<Resources />} />
            <Route path="/resources/faqs" element={<Resources />} />
            
            {/* Contact Routes */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact/advisor" element={<Contact />} />
            <Route path="/contact/agent" element={<Contact />} />
            <Route path="/contact/schedule" element={<Contact />} />
            <Route path="/contact/office" element={<Contact />} />
            
            {/* Other Routes */}
            <Route path="/apply" element={<Apply />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/*" element={<Dashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ContentProvider>
  </QueryClientProvider>
);

export default App;
