import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// About Us dropdown items
const aboutDropdown = [
  { name: "Overview", path: "/about" },
  { name: "Who We Are", path: "/about/who-we-are" },
  { name: "Mission & Vision", path: "/about/mission-vision" },
  { name: "Our Story", path: "/about/our-story" },
  { name: "Our Approach", path: "/about/our-approach" },
  { name: "Our Values", path: "/about/our-values" },
  { name: "Our Impact", path: "/about/our-impact" },
  { name: "Leadership Team", path: "/about/leadership" },
];

// Programs dropdown items
const programsDropdown = [
  { name: "Overview", path: "/programs" },
  { name: "Career Guidance, Counselling & Mentorship", path: "/programs/career-guidance" },
  { name: "University Admissions & Scholarship Support", path: "/programs/admissions" },
  { name: "Visa Processing & Travel Support", path: "/programs/visa-processing" },
  { name: "Student Support Throughout Studies", path: "/programs/student-support" },
  { name: "Internship Placement & Post-Study Reintegration", path: "/programs/internship" },
  { name: "International Study Loans (No Collateral)", path: "/programs/loans" },
];

// Academic Programs dropdown items
const academicProgramsDropdown = [
  { name: "Academic Programs", path: "/programs/academic-programs" },
];

// Success Stories dropdown items
const successStoriesDropdown = [
  { name: "Overview", path: "/success-stories" },
  { name: "Student Testimonials", path: "/success-stories/testimonials" },
  { name: "Scholarship Winners", path: "/success-stories/scholarships" },
  { name: "Alumni Impact Stories", path: "/success-stories/alumni" },
];

// Resources dropdown items
const resourcesDropdown = [
  { name: "Overview", path: "/resources" },
  { name: "Blog/News", path: "/resources/blog" },
  { name: "Webinars & Workshops", path: "/resources/webinars" },
  { name: "Guides", path: "/resources/guides" },
  { name: "FAQs", path: "/resources/faqs" },
];

// Contact Us dropdown items
const contactDropdown = [
  { name: "Overview", path: "/contact" },
  { name: "Contact Form", path: "/contact/form" },
  { name: "Talk to an Advisor", path: "/contact/advisor" },
  { name: "Agent/Institution", path: "/contact/agent" },
  { name: "Student / Schedule a Session", path: "/contact/schedule" },
  { name: "Office / WhatsApp / Email", path: "/contact/office" },
];

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About ", path: "/about", hasDropdown: true, dropdown: aboutDropdown },
  { name: "Services", path: "/programs", hasDropdown: true, dropdown: programsDropdown },
  { name: "Programs", path: "/programs/academic-programs", hasDropdown: true, dropdown: academicProgramsDropdown },
  { name: "Success Stories", path: "/success-stories", hasDropdown: true, dropdown: successStoriesDropdown },
  { name: "Resources", path: "/resources", hasDropdown: true, dropdown: resourcesDropdown },
  { name: "Contact", path: "/contact", hasDropdown: true, dropdown: contactDropdown },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);

  const location = useLocation();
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
    if (path === "/programs") {
      return location.pathname.startsWith("/programs") && !location.pathname.startsWith("/programs/academic-programs");
    }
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
                src="/logo.png"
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
                  key={link.name}
                  className="relative"
                  ref={(el) => {
                    if (el) dropdownRefs.current[link.name] = el;
                  }}
                  onMouseEnter={() => setOpenDropdown(link.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleDropdownToggle(link.name)}
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        isActive(link.path)
                          ? "text-primary bg-primary/10"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      {link.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDropdownToggle(link.name)}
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
                        {link.dropdown?.map((item, index) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                              setOpenDropdown(null);
                            }}
                            className="w-full flex items-center px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors rounded-lg"
                          >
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
                  <div key={link.name}>
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => handleMobileDropdownToggle(link.name)}
                        className={`flex-1 text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                          isActive(link.path)
                            ? "text-primary bg-primary/10"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                      >
                        {link.name}
                      </button>
                      <button
                        type="button"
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
                                className="w-full flex items-center px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                              >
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