import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { FeaturedUniversities } from "@/components/home/FeaturedUniversities";

const Programs = () => {
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "programs";

  // Refs for scrolling to sections
  const careerGuidanceRef = useRef<HTMLDivElement>(null);
  const admissionsRef = useRef<HTMLDivElement>(null);
  const visaProcessingRef = useRef<HTMLDivElement>(null);
  const studentSupportRef = useRef<HTMLDivElement>(null);
  const internshipRef = useRef<HTMLDivElement>(null);
  const loansRef = useRef<HTMLDivElement>(null);

  const programSections = {
    "career-guidance": {
      title: "Career Guidance, Counselling & Mentorship",
      color: "primary",
      description: "Get personalized career guidance and mentorship to help you make informed decisions about your future.",
      content: `Orbit Scholars provides comprehensive career discovery and mentorship support designed to help students understand their strengths, passions, and long-term goals. Through school outreach programs, workshops, webinars, and one-on-one counseling sessions, we guide learners in identifying suitable academic pathways and future careers.

Our mentorship model pairs students with trained advisors who walk with them from the early stages of exploration to final decision-making. We help students build confidence, develop clarity, and make informed choices that align with their personal aspirations and the needs of their communities.

This service ensures that every student begins their journey with purpose, direction, and a strong support system.`,
    },
    "admissions": {
      title: "University Admissions & Scholarship Support",
      color: "secondary",
      description: "Comprehensive support for university applications and scholarship opportunities.",
      content: `We provide end-to-end support for students applying to universities around the world. Our team assists with program selection, application strategy, document preparation, personal statements, recommendation letters, and application submission.

We also guide students through competitive scholarship and fellowship applications, helping them craft compelling narratives and meet all requirements. Our advisors use a personalised, data-driven approach to match students with programs that fit their academic background, financial situation, and long-term goals.

This service significantly increases students' chances of securing admission and funding at top global institutions.`,
    },
    "visa-processing": {
      title: "Visa Processing & Travel Support",
      color: "accent",
      description: "Expert assistance with visa applications and travel arrangements.",
      content: `Orbit Scholars offers full support for visa applications, ensuring students are well-prepared and confident throughout the process. We assist with gathering required documents, completing visa forms, preparing for embassy interviews, and understanding immigration expectations.

Beyond visas, we help students plan their travel, understand pre-departure requirements, and prepare for life in a new country. This service ensures a smooth, stress-free transition from home to their study destination, reducing anxiety for both students and parents.`,
    },
    "student-support": {
      title: "Student Support Throughout Studies",
      color: "primary",
      description: "Ongoing support throughout your academic journey abroad.",
      content: `Our commitment does not end once a student boards the plane. Orbit Scholars provides continuous support throughout their academic journey abroad. We conduct regular check-ins to monitor academic progress, mental well-being, and overall adjustment.

Students receive guidance on navigating campus life, accessing resources, managing challenges, and staying focused on their goals. We also offer community-building opportunities, connecting students with peers, mentors, and alumni for support and encouragement.

This service ensures that students not only reach university — they thrive there.`,
    },
    "internship": {
      title: "Internship Placement & Post-Study Reintegration",
      color: "secondary",
      description: "Help with finding internships and transitioning back home after studies.",
      content: `Orbit Scholars helps students transition from academic life to professional experience by connecting them to internship opportunities both locally and internationally. We support students in identifying suitable placements, preparing strong applications, and developing the skills needed to succeed in professional environments.

For students with entrepreneurial ambitions, we offer mentorship and guidance on startup ideas, helping them explore funding pathways and early-stage development. After internships, we assist graduates in reintegrating into their home countries, encouraging them to apply their skills, knowledge, and global exposure to contribute to national development.

This service completes the full cycle of impact — from career discovery to global education to meaningful contribution back home.`,
    },
    "loans": {
      title: "International Study Loans Without Collateral",
      color: "accent",
      description: "Access to study loans without collateral requirements.",
      content: `Orbit Scholars partners with trusted international financial institutions that provide study loans to eligible students pursuing Bachelor's, Master's, and PhD programs abroad — without the need for collateral, a guarantor, or upfront security.

Through this program, we help students access affordable financing options that cover tuition, living expenses, and other academic costs. Our team guides students through the loan application process, eligibility checks, document preparation, and communication with partner lenders.

This service ensures that financial limitations do not stop talented students from accessing world-class education. By removing traditional barriers such as collateral requirements, we open doors for learners who would otherwise be unable to pursue global opportunities.`,
    },
  };

  // Scroll to section when route changes
  useEffect(() => {
    const scrollToSection = () => {
      let targetRef: React.RefObject<HTMLDivElement> | null = null;

      switch (section) {
        case "career-guidance":
          targetRef = careerGuidanceRef;
          break;
        case "admissions":
          targetRef = admissionsRef;
          break;
        case "visa-processing":
          targetRef = visaProcessingRef;
          break;
        case "student-support":
          targetRef = studentSupportRef;
          break;
        case "internship":
          targetRef = internshipRef;
          break;
        case "loans":
          targetRef = loansRef;
          break;
        default:
          // For "programs" page, scroll to top
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
      }

      if (targetRef?.current) {
        setTimeout(() => {
          targetRef?.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest"
          });
        }, 100);
      }
    };

    scrollToSection();
  }, [section]);

  const currentSection = programSections[section as keyof typeof programSections];

  return (
    <Layout>
      {/* Hero Section - KEEP EXACTLY THE SAME */}
      <section className="relative py-24 bg-gradient-to-b from-sage/30 to-background overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Decorative accent */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-8 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
              <Badge className="bg-primary/10 text-primary border-primary/20 text-sm font-medium">
                Our services
              </Badge>
              <div className="w-8 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Comprehensive <span className="text-primary">Support Services</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From career guidance to visa processing, we provide end-to-end support for your study abroad journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specific Program Section - KEEP EXACTLY THE SAME */}
      {currentSection && section !== "programs" && (
        <section
          ref={
            section === "career-guidance" ? careerGuidanceRef :
              section === "admissions" ? admissionsRef :
                section === "visa-processing" ? visaProcessingRef :
                  section === "student-support" ? studentSupportRef :
                    section === "internship" ? internshipRef :
                      section === "loans" ? loansRef : null
          }
          id={section}
          className="py-20 bg-background scroll-mt-20"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-3xl p-10 border border-border/50 shadow-xl"
              >
                {/* Header with color accent */}
                <div className="mb-10">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="relative">
                      <div className={`w-16 h-16 rounded-2xl bg-${currentSection.color}/10 flex items-center justify-center`}>
                        <div className={`w-10 h-10 rounded-full bg-${currentSection.color} border border-${currentSection.color}/30 flex items-center justify-center`}>
                          <div className="w-4 h-4 rounded-full bg-white"></div>
                        </div>
                      </div>
                      <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-${currentSection.color}/30 border border-${currentSection.color}/20`}></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-12 h-1 bg-gradient-to-r from-${currentSection.color} to-${currentSection.color}/60 rounded-full`}></div>
                        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                          Program Service
                        </span>
                      </div>
                      <h2 className="text-3xl font-bold text-foreground">{currentSection.title}</h2>
                    </div>
                  </div>

                  <div className="mb-10">
                    <div className="w-24 h-1 bg-gradient-to-r from-muted to-transparent rounded-full mb-4"></div>
                    <p className="text-lg text-muted-foreground leading-relaxed">{currentSection.description}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-8">
                  {currentSection.content?.split('\n\n').map((paragraph, index) => (
                    <div key={index} className="relative pl-6">
                      <div className={`absolute left-0 top-2 w-3 h-3 rounded-full bg-${currentSection.color}/30`}></div>
                      <p className="text-muted-foreground leading-relaxed">
                        {paragraph}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Back button */}
                <div className="mt-12 pt-10 border-t border-border/30">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full bg-${currentSection.color}/50 animate-pulse`}></div>
                      <span className="text-sm text-muted-foreground/80 font-medium">
                        Ready to take the next step?
                      </span>
                    </div>
                    <Link to="/programs/academic-programs">
                      <Button variant="outline" className="gap-3 group">
                        <div className="w-5 h-5 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                          <div className="w-2 h-2 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors"></div>
                        </div>
                        Back to All Programs
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* All Programs Overview - KEEP EXACTLY THE SAME */}
      {section === "programs" && (
        <>
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="mb-16 text-center max-w-3xl mx-auto">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="w-12 h-1 bg-gradient-to-r from-transparent via-border to-transparent rounded-full"></div>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    Complete Service Suite
                  </span>
                  <div className="w-12 h-1 bg-gradient-to-r from-transparent via-border to-transparent rounded-full"></div>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Services</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Explore all the services we offer to support your study abroad journey.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Object.entries(programSections).map(([key, program]) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                  >
                    <Link to={`/programs/${key}`}>
                      <Card className="h-full hover:shadow-2xl transition-all duration-300 border-border/50 hover:border-primary/30 cursor-pointer group">
                        <CardContent className="p-7">
                          {/* Card header with accent */}
                          <div className="mb-6">
                            <div className={`w-14 h-14 rounded-2xl bg-${program.color}/10 flex items-center justify-center mb-4 group-hover:bg-${program.color}/20 transition-colors`}>
                              <div className={`w-8 h-8 rounded-full bg-${program.color} border border-${program.color}/30 flex items-center justify-center`}>
                                <div className="w-3 h-3 rounded-full bg-white"></div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 mb-3">
                              <div className={`w-8 h-1 bg-gradient-to-r from-${program.color} to-${program.color}/60 rounded-full`}></div>
                              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                Service {String(Object.keys(programSections).indexOf(key) + 1).padStart(2, '0')}
                              </span>
                            </div>
                          </div>

                          {/* Content */}
                          <h3 className="text-lg font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                            {program.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                            {program.description}
                          </p>

                          {/* CTA */}
                          <div className="flex items-center justify-between pt-5 border-t border-border/30 group-hover:border-primary/30 transition-colors">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full bg-${program.color}/50`}></div>
                              <span className="text-xs font-medium text-muted-foreground">
                                Learn More
                              </span>
                            </div>
                            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                              <div className="w-3 h-3 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors"></div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
            <FeaturedUniversities/>
          </section>
        </>
      )}

      {/* CTA Section - KEEP EXACTLY THE SAME */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="relative mb-10">
              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
            </div>

            <h2 className="text-3xl font-bold text-foreground mb-6">Ready to Start Your Journey?</h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Take the first step towards your international education journey today. Our team is ready to help you find the perfect program.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-lg hover:shadow-xl px-10 gap-3 group">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  Contact Us
                </Button>
              </Link>
              <Link to="/apply">
                <Button size="lg" variant="outline" className="px-10 gap-3 group">
                  <div className="w-5 h-5 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors"></div>
                  </div>
                  Apply Now
                </Button>
              </Link>
            </div>

            {/* Decorative bottom */}
            <div className="mt-12 pt-10 border-t border-border/20">
              <div className="flex items-center justify-center gap-4">
                <div className="w-3 h-3 rounded-full bg-primary/20"></div>
                <div className="w-3 h-3 rounded-full bg-primary/40"></div>
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                <div className="text-xs text-muted-foreground/60 font-medium">
                  Your journey starts here
                </div>
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                <div className="w-3 h-3 rounded-full bg-primary/40"></div>
                <div className="w-3 h-3 rounded-full bg-primary/20"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;