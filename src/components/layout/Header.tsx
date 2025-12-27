import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, Users, Target, BookOpen, Award, Heart, Globe, Shield, GraduationCap, Briefcase, Plane, FileText, DollarSign, MessageSquare, Calendar, Building2, Mail, Phone, MapPin, Sparkles, Trophy, UserCheck, BookMarked, HelpCircle, Video, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// About Us dropdown items
const aboutDropdown = [
  { name: "Who We Are", path: "/about/who-we-are", icon: Users },
  { name: "Mission & Vision", path: "/about/mission-vision", icon: Target },
  { name: "Our Story", path: "/about/our-story", icon: BookOpen },
  { name: "Our Approach", path: "/about/our-approach", icon: Globe },
  { name: "Our Values", path: "/about/our-values", icon: Heart },
  { name: "Our Impact", path: "/about/our-impact", icon: Award },
  { name: "Leadership Team", path: "/about/leadership", icon: Users },
];

// Programs dropdown items
const programsDropdown = [
  { name: "Career Guidance, Counselling & Mentorship", path: "/programs/career-guidance", icon: Briefcase },
  { name: "University Admissions & Scholarship Support", path: "/programs/admissions", icon: GraduationCap },
  { name: "Visa Processing & Travel Support", path: "/programs/visa-processing", icon: Plane },
  { name: "Student Support Throughout Studies", path: "/programs/student-support", icon: Users },
  { name: "Internship Placement & Post-Study Reintegration", path: "/programs/internship", icon: Briefcase },
  { name: "International Study Loans (No Collateral)", path: "/programs/loans", icon: DollarSign },
];

// Success Stories dropdown items
const successStoriesDropdown = [
  { name: "Student Testimonials", path: "/success-stories/testimonials", icon: MessageSquare },
  { name: "Scholarship Winners", path: "/success-stories/scholarships", icon: Trophy },
  { name: "Alumni Impact Stories", path: "/success-stories/alumni", icon: Sparkles },
];

// Resources dropdown items
const resourcesDropdown = [
  { name: "Blog/News", path: "/resources/blog", icon: BookMarked },
  { name: "Webinars & Workshops", path: "/resources/webinars", icon: Video },
  { name: "Guides", path: "/resources/guides", icon: FileText },
  { name: "FAQs", path: "/resources/faqs", icon: HelpCircle },
];

// Contact Us dropdown items
const contactDropdown = [
  { name: "Talk to an Advisor", path: "/contact/advisor", icon: MessageSquare },
  { name: "Agent/Institution", path: "/contact/agent", icon: Building2 },
  { name: "Student / Schedule a Session", path: "/contact/schedule", icon: Calendar },
  { name: "Office / WhatsApp / Email", path: "/contact/office", icon: MapPin },
];

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about", hasDropdown: true, dropdown: aboutDropdown },
  { name: "Programs", path: "/programs", hasDropdown: true, dropdown: programsDropdown },
  { name: "Success Stories", path: "/success-stories", hasDropdown: true, dropdown: successStoriesDropdown },
  { name: "Resources", path: "/resources", hasDropdown: true, dropdown: resourcesDropdown },
  { name: "Contact Us", path: "/contact", hasDropdown: true, dropdown: contactDropdown },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      let clickedInside = false;
      Object.entries(dropdownRefs.current).forEach(([key, ref]) => {
        if (ref && ref.contains(event.target as Node)) {
          clickedInside = true;
        }
      });
      if (!clickedInside) {
        setOpenDropdown(null);
      }
    };
    if (openDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);

  const handleDropdownToggle = (linkName: string) => {
    setOpenDropdown(openDropdown === linkName ? null : linkName);
  };

  const handleMobileDropdownToggle = (linkName: string) => {
    setMobileOpenDropdown(mobileOpenDropdown === linkName ? null : linkName);
  };

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src="logo.png"
                alt="Global Study Abroad Logo"
                width={200}
                height={60}
                className="object-contain transition-transform duration-300 group-hover:scale-105"
              />
              {/* Optional overlay text if you want a text-based logo fallback */}
              {/* <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <span className="text-white font-bold text-xl">Orbit</span>
              </div> */}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.path}
                  className="relative"
                  ref={(el) => {
                    if (el) dropdownRefs.current[link.name] = el;
                  }}
                  onMouseEnter={() => setOpenDropdown(link.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      to={link.path}
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        isActive(link.path)
                          ? "text-primary bg-primary/10"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      {link.name}
                    </Link>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDropdownToggle(link.name);
                      }}
                      className="p-2 -ml-2"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${openDropdown === link.name ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {openDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-card rounded-xl border border-border shadow-lg overflow-hidden z-50"
                        onMouseEnter={() => setOpenDropdown(link.name)}
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {link.dropdown?.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                              setOpenDropdown(null);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                          >
                            <item.icon className="w-4 h-4 shrink-0" />
                            <span>{item.name}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          {/* CTA Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/apply">
              <Button size="sm" className="bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-glow">
                Apply / Start Your Journey
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted/50 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-card border-t border-border overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div key={link.path}>
                    <div className="flex items-center">
                      <Link
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                          isActive(link.path)
                            ? "text-primary bg-primary/10"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                      >
                        {link.name}
                      </Link>
                      <button
                        onClick={() => handleMobileDropdownToggle(link.name)}
                        className="px-2 py-3"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${mobileOpenDropdown === link.name ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {mobileOpenDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-4">
                            {link.dropdown?.map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => {
                                  setMobileOpenDropdown(null);
                                  setMobileMenuOpen(false);
                                }}
                                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                              >
                                <item.icon className="w-4 h-4" />
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      isActive(link.path)
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}

              {/* Mobile CTA Buttons */}
              <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                <Link to="/apply" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-gradient-primary text-primary-foreground">
                    Apply / Start Your Journey
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};