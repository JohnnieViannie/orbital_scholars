import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useContent } from "@/contexts/ContentContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  GraduationCap,
  Plane,
  Users,
  DollarSign,
  ArrowRight,
  Clock,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const Programs = () => {
  const { content } = useContent();
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "programs";

  const programSections = {
    "career-guidance": {
      title: "Career Guidance, Counselling & Mentorship",
      icon: Briefcase,
      description: "Get personalized career guidance and mentorship to help you make informed decisions about your future.",
    },
    "admissions": {
      title: "University Admissions & Scholarship Support",
      icon: GraduationCap,
      description: "Comprehensive support for university applications and scholarship opportunities.",
    },
    "visa-processing": {
      title: "Visa Processing & Travel Support",
      icon: Plane,
      description: "Expert assistance with visa applications and travel arrangements.",
    },
    "student-support": {
      title: "Student Support Throughout Studies",
      icon: Users,
      description: "Ongoing support throughout your academic journey abroad.",
    },
    "internship": {
      title: "Internship Placement & Post-Study Reintegration",
      icon: Briefcase,
      description: "Help with finding internships and transitioning back home after studies.",
    },
    "loans": {
      title: "International Study Loans (No Collateral)",
      icon: DollarSign,
      description: "Access to study loans without collateral requirements.",
    },
  };

  useEffect(() => {
    if (section !== "programs" && section !== "career-guidance" && section !== "admissions" && 
        section !== "visa-processing" && section !== "student-support" && 
        section !== "internship" && section !== "loans") {
      // Scroll to top if it's a valid section
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [section]);

  const currentSection = programSections[section as keyof typeof programSections];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-sage to-background overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Our Programs
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Comprehensive <span className="text-primary">Support Services</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From career guidance to visa processing, we provide end-to-end support for your study abroad journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specific Program Section */}
      {currentSection && section !== "programs" && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-3xl p-10 border border-border shadow-lg"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <currentSection.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">{currentSection.title}</h2>
                </div>
                <p className="text-lg text-muted-foreground mb-8">{currentSection.description}</p>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    This section will contain detailed information about {currentSection.title.toLowerCase()}.
                    Content will be added here.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* All Programs Overview */}
      {section === "programs" && (
        <>
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Programs</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Explore all the services we offer to support your study abroad journey.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(programSections).map(([key, program]) => {
                  const Icon = program.icon;
                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      <Link to={`/programs/${key}`}>
                        <Card className="h-full hover:shadow-xl transition-all border-border/50 hover:border-primary/30 cursor-pointer">
                          <CardContent className="p-6">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                              <Icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-lg font-bold text-foreground mb-2">{program.title}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{program.description}</p>
                            <div className="flex items-center gap-2 text-primary text-sm font-medium">
                              Learn More
                              <ArrowRight className="w-4 h-4" />
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Featured Programs from Content */}
          {content?.programs && (
            <section className="py-16 bg-muted/30">
              <div className="container mx-auto px-4">
                <div className="mb-12 text-center">
                  <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                    Featured Programs
                  </Badge>
                  <h2 className="text-3xl font-bold text-foreground mb-4">{content.programs.heroTitle}</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{content.programs.heroSubtitle}</p>
                </div>
                <div className="grid gap-6">
                  {content.programs.programs.map((program, index) => (
                    <motion.div
                      key={program.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className="hover:shadow-lg transition-all border-border/50 hover:border-primary/30">
                        <CardContent className="p-6">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-3">
                                <Badge variant="outline" className="text-xs">
                                  {program.type}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  {program.country}
                                </Badge>
                                {program.scholarship && (
                                  <Badge className="bg-gold/20 text-gold border-gold/30 text-xs">
                                    Scholarship Available
                                  </Badge>
                                )}
                              </div>
                              <h3 className="text-xl font-bold text-foreground mb-2">{program.name}</h3>
                              <p className="text-muted-foreground mb-2">{program.university}</p>
                              <p className="text-sm text-muted-foreground">{program.description}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4">
                              <div className="flex items-center gap-6 text-sm">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                  <span className="text-foreground">{program.duration}</span>
                                </div>
                                <div className="font-bold text-lg text-primary">{program.tuition}</div>
                              </div>
                              <Button variant="outline" size="sm" className="gap-2">
                                View Details
                                <ArrowRight className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Start Your Journey?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Take the first step towards your international education journey today. Our team is ready to help you find the perfect program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow px-8">
                  Contact Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/apply">
                <Button size="lg" variant="outline" className="px-8">
                  Apply Now
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;

