import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ContentProvider } from "@/contexts/ContentContext";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Programs from "./pages/Programs";
import SuccessStories from "./pages/SuccessStories";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import AcademicPrograms from "./pages/programs/AcademicPrograms";
import Apply from "./pages/Apply";
import ApplicationForm from "./pages/ApplicationForm";
import Partners from "./pages/Partners";
import Donate from "./pages/Donate";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
// Dedicated subpages for Resources
import ResourcesBlog from "./pages/resources/Blog";
import ResourcesWebinars from "./pages/resources/Webinars";
import ResourcesGuides from "./pages/resources/Guides";
import ResourcesFaqs from "./pages/resources/Faqs";
// Dedicated subpages for Success Stories
import SuccessTestimonials from "./pages/success-stories/Testimonials";
import SuccessScholarships from "./pages/success-stories/Scholarships";
import SuccessAlumni from "./pages/success-stories/Alumni";
// Dedicated subpages for About
import AboutWhoWeAre from "./pages/about/WhoWeAre";
import AboutMissionVision from "./pages/about/MissionVision";
import AboutOurStory from "./pages/about/OurStory";
import AboutOurApproach from "./pages/about/OurApproach";
import AboutOurValues from "./pages/about/OurValues";
import AboutOurImpact from "./pages/about/OurImpact";
import AboutLeadership from "./pages/about/Leadership";
// Dedicated subpages for Contact
import ContactAdvisor from "./pages/contact/Advisor";
import ContactAgent from "./pages/contact/Agent";
import ContactSchedule from "./pages/contact/Schedule";
import ContactOffice from "./pages/contact/Office";
import ContactForm from "./pages/contact/Form";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ContentProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            
            {/* About Us Routes */}
            <Route path="/about" element={<About />} />
            <Route path="/about/who-we-are" element={<AboutWhoWeAre />} />
            <Route path="/about/mission-vision" element={<AboutMissionVision />} />
            <Route path="/about/our-story" element={<AboutOurStory />} />
            <Route path="/about/our-approach" element={<AboutOurApproach />} />
            <Route path="/about/our-values" element={<AboutOurValues />} />
            <Route path="/about/our-impact" element={<AboutOurImpact />} />
            <Route path="/about/leadership" element={<AboutLeadership />} />
            
            {/* Programs Routes */}
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/academic-programs" element={<AcademicPrograms />} />
            <Route path="/programs/career-guidance" element={<Programs />} />
            <Route path="/programs/admissions" element={<Programs />} />
            <Route path="/programs/visa-processing" element={<Programs />} />
            <Route path="/programs/student-support" element={<Programs />} />
            <Route path="/programs/internship" element={<Programs />} />
            <Route path="/programs/loans" element={<Programs />} />
            
            {/* Success Stories Routes */}
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/success-stories/testimonials" element={<SuccessTestimonials />} />
            <Route path="/success-stories/scholarships" element={<SuccessScholarships />} />
            <Route path="/success-stories/alumni" element={<SuccessAlumni />} />
            
            {/* Resources Routes */}
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/blog" element={<ResourcesBlog />} />
            <Route path="/resources/webinars" element={<ResourcesWebinars />} />
            <Route path="/resources/guides" element={<ResourcesGuides />} />
            <Route path="/resources/faqs" element={<ResourcesFaqs />} />
            
            {/* Contact Routes */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact/advisor" element={<ContactAdvisor />} />
            <Route path="/contact/agent" element={<ContactAgent />} />
            <Route path="/contact/schedule" element={<ContactSchedule />} />
            <Route path="/contact/office" element={<ContactOffice />} />
            <Route path="/contact/form" element={<ContactForm />} />
            
            {/* Other Routes */}
            <Route path="/apply" element={<Apply />} />
            <Route path="/application-form" element={<ApplicationForm />} />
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
