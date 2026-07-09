import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Users, Globe, Award, Shield, BookOpen, GraduationCap, Briefcase, Plane, DollarSign, CheckCircle, ArrowRight, Lightbulb, Handshake, Scale, TrendingUp, UserCheck, Banknote, Database } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useContent } from "@/contexts/ContentContext";
import { ReadMore } from "@/components/ui/ReadMore";
import { useEffect, useRef } from "react";

// Icon mapping for values and programs
const iconMap: Record<string, any> = {
  Shield: Shield,
  Award: Award,
  Heart: Heart,
  Scale: Scale,
  Users: Users,
  TrendingUp: TrendingUp,
  Lightbulb: Lightbulb,
  GraduationCap: GraduationCap,
  Plane: Plane,
  UserCheck: UserCheck,
  Banknote: Banknote,
  Briefcase: Briefcase,
};

const About = () => {
  const { content } = useContent();
  const aboutContent = content.about;
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "about";
  
  // Refs for scrolling to sections
  const whoWeAreRef = useRef<HTMLDivElement>(null);
  const missionVisionRef = useRef<HTMLDivElement>(null);
  const ourStoryRef = useRef<HTMLDivElement>(null);
  const ourApproachRef = useRef<HTMLDivElement>(null);
  const coreProgramsRef = useRef<HTMLDivElement>(null);
  const ourImpactRef = useRef<HTMLDivElement>(null);
  const leadershipRef = useRef<HTMLDivElement>(null);
  const whyWeExistRef = useRef<HTMLDivElement>(null);
  const commitmentRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  
  // Scroll to section when route changes
  useEffect(() => {
    const scrollToSection = () => {
      let targetRef: React.RefObject<HTMLDivElement> | null = null;
      
      switch (section) {
        case "who-we-are":
          targetRef = whoWeAreRef;
          break;
        case "mission-vision":
          targetRef = missionVisionRef;
          break;
        case "our-story":
          targetRef = ourStoryRef;
          break;
        case "our-approach":
          targetRef = ourApproachRef;
          break;
        case "our-impact":
          targetRef = ourImpactRef;
          break;
        case "leadership":
          targetRef = leadershipRef;
          break;
        case "our-values":
          targetRef = valuesRef;
          break;
        default:
          // For "about" page, scroll to top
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

  // Map core programs to routes
  const corePrograms = aboutContent.corePrograms.map((program) => {
    const programPaths: Record<string, string> = {
      "Career Guidance, Counselling & Mentorship": "/programs/career-guidance",
      "University Admissions & Scholarship Support": "/programs/admissions",
      "Visa Processing & Travel Assistance": "/programs/visa-processing",
      "Student Support Throughout Studies": "/programs/student-support",
      "International Student Study Loans": "/programs/loans",
      "Internship Placement & Post-Study Reintegration": "/programs/internship",
    };
    return {
      ...program,
      path: programPaths[program.title] || "/programs",
      icon: iconMap[program.icon] || Briefcase,
    };
  });

  const sections = {
    "who-we-are": {
      title: "Who We Are",
      description: "Learn about our organization and what we stand for.",
    },
    "mission-vision": {
      title: "Mission & Vision",
      description: "Our mission and vision for the future of international education.",
    },
    "our-story": {
      title: "Our Story",
      description: "The journey that led us to where we are today.",
    },
    "our-approach": {
      title: "Our Approach",
      description: "How we work to support students and institutions.",
    },
    "our-values": {
      title: "Our Values",
      description: "The principles that guide everything we do.",
    },
    "our-impact": {
      title: "Our Impact",
      description: "The difference we're making in students' lives.",
    },
    "leadership": {
      title: "Leadership Team",
      description: "Meet the people behind orbit scholars.",
    },
  };

  const currentSection = sections[section as keyof typeof sections] || sections["who-we-are"];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {section === "about" ? (
                <>About <span className="text-gradient">Orbit Scholars</span></>
              ) : (
                <>{currentSection.title}</>
              )}
            </h1>
            <p className="text-xl text-muted-foreground">
              {section === "about"
                ? aboutContent.heroSubtitle
                : currentSection.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      {(section === "about" || section === "who-we-are") && (
        <section ref={whoWeAreRef} id="who-we-are" className="py-28 bg-background scroll-mt-20">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Image on Left - Professional sizing */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  {/* Main image container with professional proportions */}
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-muted/30 to-muted/10">
                    <div className="aspect-[4/3] w-full relative">
                      <img
                        src="/img_1.png"
                        alt="Who We Are"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      {/* Subtle overlay gradient for image depth */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-background/10 via-transparent to-transparent" />
                    </div>

                    {/* Professional corner accent - no icon */}
                    <div className="absolute top-8 left-8">
                      <div className="flex flex-col gap-2">
                        <div className="w-8 h-1 bg-primary rounded-full"></div>
                        <div className="w-6 h-1 bg-primary/70 rounded-full"></div>
                        <div className="w-4 h-1 bg-primary/50 rounded-full"></div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative background elements */}
                  <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-primary/5 blur-3xl -z-10" />
                  <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-accent/5 blur-3xl -z-10" />
                </motion.div>

                {/* Content on Right */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-card rounded-3xl p-12 border border-border/50 shadow-xl"
                >
                  {/* Header with subtle accent */}
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary/60 rounded-full"></div>
                      <span className="text-sm font-medium text-primary uppercase tracking-wider">
                        Our Identity
                      </span>
                    </div>

                    <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight">
                      Who We Are
                    </h2>

                    {/* Subtle decorative element */}
                    <div className="w-32 h-0.5 bg-gradient-to-r from-muted to-transparent mb-4"></div>
                  </div>

                  <div className="space-y-8">
                    <ReadMore
                      text={aboutContent.whoWeAre}
                      maxLength={250}
                      className="text-muted-foreground text-lg leading-relaxed"
                    />

                    {/* Visual separator with accent */}
                    <div className="pt-6 border-t border-border/30">
                      <div className="flex items-center gap-4">
                        <div className="w-3 h-3 rounded-full bg-primary/30"></div>
                        <div className="w-3 h-3 rounded-full bg-primary/40"></div>
                        <div className="w-3 h-3 rounded-full bg-primary/50"></div>
                        <p className="text-sm text-muted-foreground/80 font-medium ml-4">
                          Our team is driven by a shared purpose and vision
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mission & Vision */}
      {(section === "about" || section === "mission-vision") && (
        <section ref={missionVisionRef} id="mission-vision" className={`py-24 ${section === "mission-vision" ? "bg-background" : "bg-muted/30"} scroll-mt-20`}>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-3xl p-10 border border-border shadow-lg"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{aboutContent.missionTitle}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {aboutContent.missionText}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-3xl p-10 border border-border shadow-lg"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{aboutContent.visionTitle}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {aboutContent.visionText}
              </p>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Our Story */}
      {(section === "about" || section === "our-story") && (
        <section ref={ourStoryRef} id="our-story" className={`py-28 ${section === "our-story" ? "bg-background" : "bg-muted/30"} scroll-mt-20`}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Content on Left */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-card rounded-3xl p-12 border border-border/50 shadow-xl lg:order-1"
                >
                  {/* Header with journey-themed accent */}
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-sm font-medium text-primary uppercase tracking-wider">
                        Our Journey
                      </span>
                      <div className="flex-1 h-1 bg-gradient-to-r from-primary/40 to-primary/10 rounded-full"></div>
                    </div>

                    <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight">
                      Our Story
                    </h2>

                    {/* Timeline-inspired decorative element */}
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                      <div className="flex-1 h-0.5 bg-primary/30"></div>
                      <div className="w-3 h-3 rounded-full bg-primary/70"></div>
                      <div className="flex-1 h-0.5 bg-primary/20"></div>
                      <div className="w-3 h-3 rounded-full bg-primary/40"></div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <ReadMore
                      text={aboutContent.ourStory}
                      maxLength={300}
                      className="text-muted-foreground text-lg leading-relaxed"
                    />
                  </div>

                  {/* Milestone accent */}
                  <div className="mt-12 pt-8 border-t border-border/30">
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-16 bg-gradient-to-b from-primary to-primary/30 rounded-full mt-1"></div>
                      <div>
                        <p className="text-sm text-muted-foreground/80 font-medium">
                          Every chapter of our story is written with purpose and dedication to our mission.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Image on Right - Professional sizing */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative lg:order-2"
                >
                  {/* Main image container with professional proportions */}
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-bl from-muted/30 to-muted/10">
                    <div className="aspect-[4/3] w-full relative">
                      <img
                        src="/img_2.png"
                        alt="Our Story"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      {/* Subtle overlay gradient for image depth */}
                      <div className="absolute inset-0 bg-gradient-to-tl from-background/15 via-transparent to-transparent" />
                    </div>

                    {/* Story/book-inspired corner accent - no icon */}
                    <div className="absolute bottom-8 right-8">
                      <div className="flex">
                        {/* Represents pages of a book */}
                        <div className="w-3 h-12 bg-gradient-to-b from-primary to-primary/60 rounded-l-lg shadow-sm"></div>
                        <div className="w-2 h-10 bg-gradient-to-b from-primary/80 to-primary/40 ml-0.5 shadow-sm"></div>
                        <div className="w-1 h-8 bg-gradient-to-b from-primary/60 to-primary/30 ml-0.5 shadow-sm"></div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative background elements */}
                  <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-primary/5 blur-3xl -z-10" />
                  <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-accent/5 blur-3xl -z-10" />

                  {/* Story timeline accent */}
                  <div className="absolute -left-6 top-1/2 -translate-y-1/2">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary/60"></div>
                      <div className="w-0.5 h-8 bg-gradient-to-b from-primary/40 to-transparent"></div>
                      <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                      <div className="w-0.5 h-8 bg-gradient-to-b from-primary/20 to-transparent"></div>
                      <div className="w-2 h-2 rounded-full bg-primary/20"></div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      )}
      {/* Our Approach */}
      {(section === "about" || section === "our-approach") && (
        <section ref={ourApproachRef} id="our-approach" className={`py-24 ${section === "our-approach" ? "bg-background" : "bg-muted/30"} scroll-mt-20`}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16 max-w-3xl mx-auto"
              >
                <span className="inline-block px-4 py-1 rounded-full bg-muted/20 text-muted-foreground text-sm font-medium mb-4">
                  Our Methodology
                </span>
                <h2 className="text-4xl font-bold text-foreground mb-6">Our Approach</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {aboutContent.ourApproach}
                </p>
              </motion.div>

              {/* 3 Cards Per Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {[
                    {
                      title: "Mentorship-Driven",
                      desc: "Personalized guidance from trained advisors",
                      color: "primary"
                    },
                    {
                      title: "Ethical & Transparent",
                      desc: "Student welfare prioritized over profit",
                      color: "secondary"
                    },
                    {
                      title: "Data-Informed",
                      desc: "Smart matching to programs aligned with student goals",
                      color: "accent"
                    },
                    {
                      title: "Community-Centred",
                      desc: "Support networks across borders fostering collaboration",
                      color: "primary"
                    },
                    {
                      title: "Holistic Support",
                      desc: "Comprehensive assistance throughout the educational journey",
                      color: "secondary"
                    },
                    {
                      title: "Results-Oriented",
                      desc: "Focus on measurable outcomes and student success",
                      color: "accent"
                    }
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="group p-7 rounded-2xl border border-border/50 bg-card hover:bg-card/90 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full"
                    >
                      {/* Top accent line */}
                      <div className="absolute top-6 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent group-hover:via-primary/40 transition-all"></div>

                      {/* Pillar indicator */}
                      <div className="mb-6 pt-8">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-xl bg-${item.color}/10 flex items-center justify-center group-hover:bg-${item.color}/20 transition-colors`}>
                            <div className={`w-4 h-4 rounded-full bg-${item.color} border border-${item.color}/30 group-hover:scale-110 transition-transform`}></div>
                          </div>
                          <div className="w-8 h-0.5 bg-gradient-to-r from-muted to-transparent"></div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-4 text-xl group-hover:text-foreground/90 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      {/* Bottom indicator */}
                      <div className="mt-8 pt-5 border-t border-border/20 group-hover:border-primary/20 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full bg-${item.color}/50 animate-pulse`}></div>
                            <div className="text-xs text-muted-foreground/60 font-medium">
                              Core Principle
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground/40">
                            {String(idx + 1).padStart(2, '0')}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary note - Full width */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="relative py-10 px-8 rounded-3xl bg-gradient-to-r from-muted/30 to-muted/10 border border-border/30">
                    {/* Decorative corners */}
                    <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-primary/30 rounded-tl-lg"></div>
                    <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-primary/30 rounded-tr-lg"></div>
                    <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-primary/30 rounded-bl-lg"></div>
                    <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-primary/30 rounded-br-lg"></div>

                    <div className="max-w-3xl mx-auto">
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <div className="w-2 h-2 rounded-full bg-primary/70"></div>
                          <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                        </div>
                        <p className="text-lg font-medium text-foreground/90">
                          Integrated Approach • Systematic Support • Lasting Impact
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                          <div className="w-2 h-2 rounded-full bg-primary/70"></div>
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground/80 max-w-2xl mx-auto">
                        Our methodology combines these six core principles to deliver comprehensive, effective support for every student's journey.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Core Programs - Only show on main about page */}
      {section === "about" && (
        <section
          ref={coreProgramsRef}
          id="core-programs"
          className="py-28 bg-background scroll-mt-20"
        >
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Our Core Programs
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Orbit Scholars delivers structured programs that guide students from
                early career discovery through international education and
                post-study reintegration.
              </p>
            </motion.div>

            {/* Programs */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {corePrograms.map((program, index) => (
                <motion.div
                  key={program.path}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <Link to={program.path} className="block h-full">
                    <Card className="group h-full rounded-2xl border border-border/70 bg-background transition-all duration-200 hover:border-foreground/40 hover:shadow-sm">
                      <CardContent className="p-8 flex flex-col h-full">
                        <h3 className="text-lg font-semibold text-foreground mb-3 leading-snug">
                          {program.title}
                        </h3>

                        <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                          {program.description}
                        </p>

                        {/* Quiet affordance */}
                        <div className="mt-6">
                          <span className="text-xs text-muted-foreground opacity-60 group-hover:opacity-100 transition">
                            View program details
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Footer note */}
            <p className="mt-14 text-center text-sm text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Every program is grounded in personalised mentorship, ethical guidance,
              and long-term student outcomes — not shortcuts.
            </p>
          </div>
        </section>
      )}


      {/* Our Impact */}
      {(section === "about" || section === "our-impact") && (
        <section className={`py-24 md:py-32 ${section === "our-impact" ? "bg-background" : "bg-muted/20"}`}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-center mb-20 md:mb-28"
              >
                {/* Decorative accent without icon */}
                <div className="relative inline-block mb-10">
                  <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full mb-4"></div>
                  <div className="w-32 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full mb-4"></div>
                  <div className="absolute -top-2 -left-2 w-3 h-3 rounded-full bg-primary/30"></div>
                  <div className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-primary/30"></div>
                </div>

                <span className="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 tracking-wider uppercase">
                  Measurable Results
                </span>
                <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
                  Our Impact
                </h2>
                <div className="max-w-3xl mx-auto">
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
                    {aboutContent.ourImpact}
                  </p>
                  <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary/60 rounded-full mx-auto"></div>
                </div>
              </motion.div>

              {/* Impact Points - Text Overlay on Images (Improved Design) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                {aboutContent.impactPoints.map((impact, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.7 }}
                    className="group relative h-[300px] md:h-[350px] rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-1"
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      <img
                        src={
                          index === 0
                            ? "https://www.shutterstock.com/image-photo/we-studied-together-now-were-600nw-2137211055.jpg"
                            : index === 1
                              ? "img_1.png"
                              : index === 2
                                ? "https://www.bgca.org/wp-content/uploads/2024/01/24-MKTG-0002-BoysGirls_Clubs_of_America_Mentorship_945x625-1.jpg"
                                : "img_5.png"
                        }
                        alt={impact}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Enhanced gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
                      {/* Subtle color tint based on position */}
                      <div className={`absolute inset-0 mix-blend-overlay opacity-20 ${index % 2 === 0 ? 'bg-primary/30' : 'bg-secondary/30'
                        }`}></div>
                    </div>

                    {/* Overlay Content - Improved Layout */}
                    <div className="relative h-full flex flex-col justify-end p-8">
                      {/* Big Number - More Subtle */}
                      <div className="absolute top-6 right-6 text-7xl md:text-8xl font-black text-white/10 leading-none select-none">
                        0{index + 1}
                      </div>

                      {/* Top accent */}
                      <div className="absolute top-6 left-6 flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${index % 2 === 0 ? 'bg-primary' : 'bg-secondary'}`}></div>
                        <div className="w-8 h-0.5 bg-white/40 rounded-full"></div>
                      </div>

                      {/* Content */}
                      <div className="relative">
                        {/* Custom checkmark without icon */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="relative">
                            <div className={`w-6 h-6 rounded-full ${index % 2 === 0 ? 'bg-primary' : 'bg-secondary'}`}></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white"></div>
                          </div>
                          <span className="text-sm font-medium text-white/80 uppercase tracking-wider">
                            Impact {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Impact text */}
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                          {impact}
                        </h3>

                        {/* Bottom indicator */}
                        <div className="flex items-center justify-between pt-4 border-t border-white/20">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              <div className="w-2 h-2 rounded-full bg-white/60"></div>
                              <div className="w-2 h-2 rounded-full bg-white/40"></div>
                              <div className="w-2 h-2 rounded-full bg-white/20"></div>
                            </div>
                            <span className="text-xs text-white/70 font-medium">
                              Verified Results
                            </span>
                          </div>
                          <div className="text-xs text-white/50 font-mono">
                            ✓ Impact
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hover accent */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </motion.div>
                ))}
              </div>

              {/* Closing Note - Enhanced */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-center"
              >
                <div className="relative py-12 px-8 rounded-3xl bg-gradient-to-r from-card to-card/80 border border-border/30 shadow-lg">
                  {/* Decorative corner accents */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

                  <div className="max-w-3xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-primary/20 animate-pulse"></div>
                        <div className="w-4 h-4 rounded-full bg-primary/40 animate-pulse delay-150"></div>
                        <div className="w-4 h-4 rounded-full bg-primary/60 animate-pulse delay-300"></div>
                      </div>

                      <p className="text-lg md:text-xl text-foreground font-semibold">
                        Growing Legacy • Sustainable Change • Continental Impact
                      </p>

                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-primary/60 animate-pulse delay-300"></div>
                        <div className="w-4 h-4 rounded-full bg-primary/40 animate-pulse delay-150"></div>
                        <div className="w-4 h-4 rounded-full bg-primary/20 animate-pulse"></div>
                      </div>
                    </div>

                    <p className="text-base text-muted-foreground leading-relaxed">
                      Our expanding alumni network continues to drive meaningful, lasting transformation across Africa's educational landscape.
                    </p>

                    {/* Bottom accent */}
                    <div className="mt-8 pt-6 border-t border-border/20">
                      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent rounded-full mx-auto"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Leadership Team */}
      {(section === "about" || section === "leadership") && (
        <section ref={leadershipRef} id="leadership" className={`py-24 ${section === "leadership" ? "bg-background" : "bg-muted/30"} scroll-mt-20`}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Leadership Team</h2>
                <p className="text-muted-foreground">
                  Meet the dedicated team leading Orbit Scholars
                </p>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {aboutContent.leadership.map((leader, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-border/50 h-full hover:shadow-lg transition-shadow overflow-hidden">
                      <CardContent className="p-0">
                        <div className="flex flex-col">
                          {/* Leader Image */}
                          <div className="relative h-64 w-full overflow-hidden">
                            {leader.image ? (
                              <img
                                src={leader.image}
                                alt={leader.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                <Users className="w-16 h-16 text-primary/50" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                          </div>
                          
                          {/* Leader Info */}
                          <div className="p-6">
                            <h4 className="font-semibold text-foreground text-lg mb-1">{leader.name}</h4>
                            <p className="text-sm font-medium text-primary mb-4">{leader.role}</p>
                            <ReadMore 
                              text={leader.bio}
                              maxLength={150}
                              className="text-sm text-muted-foreground leading-relaxed"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why We Exist / The Problem We Solve */}
      {section === "about" && (
        <section ref={whyWeExistRef} id="why-we-exist" className="py-28 bg-background scroll-mt-20">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Image on Left - Professional sizing */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  {/* Main image container with professional proportions */}
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-muted/30 to-muted/10">
                    <div className="aspect-[4/3] w-full relative">
                      <img
                        src="/img_4.png"
                        alt="Why We Exist"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      {/* Subtle overlay gradient for image depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
                    </div>

                    {/* Professional corner accent - no icon */}
                    <div className="absolute top-8 left-8 w-4 h-16 bg-gradient-to-b from-primary to-primary/70 rounded-r-lg shadow-lg"></div>
                  </div>

                  {/* Decorative background elements */}
                  <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-primary/5 blur-3xl -z-10" />
                  <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-secondary/5 blur-3xl -z-10" />
                </motion.div>

                {/* Content on Right */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-card rounded-3xl p-12 border border-border/50 shadow-xl"
                >
                  {/* Subtle header accent without icon */}
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary/60 rounded-full"></div>
                      <span className="text-sm font-medium text-primary uppercase tracking-wider">
                        The Challenge
                      </span>
                    </div>

                    <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight">
                      Why We Exist /<br />
                      <span className="text-primary/90">The Problem We Solve</span>
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div className="w-24 h-0.5 bg-muted/50 mb-2"></div>
                    <ReadMore
                      text={aboutContent.whyWeExist}
                      maxLength={300}
                      className="text-muted-foreground text-lg leading-relaxed"
                    />
                  </div>

                  {/* Subtle footer accent */}
                  <div className="mt-12 pt-8 border-t border-border/30">
                    <p className="text-sm text-muted-foreground/80 font-medium">
                      Understanding the challenge is the first step toward meaningful solutions.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      )}
      {/* Our Commitment */}
      {/* Our Commitment */}
      {section === "about" && (
        <section ref={commitmentRef} id="our-commitment" className="py-28 bg-muted/30 scroll-mt-20">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Content on Left */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-card rounded-3xl p-12 border border-border/50 shadow-xl lg:order-1"
                >
                  {/* Subtle header accent without icon */}
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-sm font-medium text-secondary uppercase tracking-wider">
                        Our Promise
                      </span>
                      <div className="w-16 h-1 bg-gradient-to-r from-secondary to-secondary/60 rounded-full"></div>
                    </div>

                    <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight">
                      Our Commitment to<br />
                      <span className="text-secondary/90">Students & Parents</span>
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div className="w-24 h-0.5 bg-muted/50 mb-2"></div>
                    <ReadMore
                      text={aboutContent.commitment}
                      maxLength={300}
                      className="text-muted-foreground text-lg leading-relaxed"
                    />
                  </div>

                  {/* Subtle commitment elements */}
                  <div className="mt-12 pt-8 border-t border-border/30">
                    <div className="flex flex-wrap gap-4">
                      <div className="px-4 py-2 bg-secondary/10 rounded-full text-sm font-medium text-secondary">
                        Trust
                      </div>
                      <div className="px-4 py-2 bg-secondary/10 rounded-full text-sm font-medium text-secondary">
                        Support
                      </div>
                      <div className="px-4 py-2 bg-secondary/10 rounded-full text-sm font-medium text-secondary">
                        Partnership
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Image on Right - Professional sizing */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative lg:order-2"
                >
                  {/* Main image container with professional proportions */}
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-bl from-muted/30 to-muted/10">
                    <div className="aspect-[4/3] w-full relative">
                      <img
                        src="/img_5.png"
                        alt="Our Commitment"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      {/* Subtle overlay gradient for image depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
                    </div>

                    {/* Professional corner accent - no icon */}
                    <div className="absolute bottom-8 right-8 w-16 h-4 bg-gradient-to-r from-secondary to-secondary/70 rounded-t-lg shadow-lg"></div>
                  </div>

                  {/* Decorative background elements */}
                  <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-secondary/5 blur-3xl -z-10" />
                  <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-primary/5 blur-3xl -z-10" />

                  {/* Subtle floating accent */}
                  <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-3 h-24 bg-gradient-to-b from-secondary/40 to-secondary/10 rounded-l-lg shadow-sm"></div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      )}


      {/* Values - Show on main about page or our-values section */}
      {(section === "about" || section === "our-values") && (
        <section
          ref={valuesRef}
          id="our-values"
          className={`py-28 ${section === "our-values" ? "bg-background" : "bg-muted/30"
            } scroll-mt-24`}
        >
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-20 max-w-3xl mx-auto"
              >
                <span className="inline-block px-4 py-1 rounded-full bg-muted/20 text-muted-foreground text-sm font-medium mb-4">
                  Our Values
                </span>
                <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4">
                  What Drives Us
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our work is grounded in values that shape every decision we make.
                </p>
              </motion.div>

              {/* Values grid - Enhanced with subtle visual separation */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                {aboutContent.values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="relative group"
                  >
                    {/* Subtle decorative element instead of icons */}
                    <div className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Content */}
                    <div className="pl-6">
                      <div className="mb-3">
                        <div className="w-8 h-0.5 bg-primary/50 mb-4"></div>
                        <h3 className="text-xl font-semibold text-foreground mb-3">
                          {value.title}
                        </h3>
                      </div>
                      <p className="text-base text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Closing note */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-28 max-w-3xl mx-auto text-center"
              >
                <div className="relative py-6">
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                  <p className="text-lg text-muted-foreground leading-relaxed font-light italic">
                    These values are embedded in all our programs and operations, guiding
                    how we support students and collaborate with partners.
                  </p>
                  <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action - Only on main about page */}
      {section === "about" && (
        <section className="py-24 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {aboutContent.ctaTitle}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
                {aboutContent.ctaText} Start your journey today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/apply">
                  <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow px-8">
                    Start Your Journey
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="px-8">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default About;
