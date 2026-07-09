import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useContent } from "@/contexts/ContentContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Building2,
  GraduationCap,
  ArrowRight,
  Star,
  Clock,
  BookOpen,
  Users,
  FileCheck,
  Plane,
  Send,
  HelpCircle,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect } from "react";

const Services = () => {
  const { content } = useContent();
  const location = useLocation();

  const stepIcons = [BookOpen, FileCheck, Users, Plane];
  const institutionIcons = [Building2, Send, Users, GraduationCap];

  // Map query param tab → section id
  const tabToSection: Record<string, string> = {
    destinations: "#destinations",
    universities: "#universities",
    programs: "#programs",
    "how-it-works": "#how-it-works",
  };

  // Auto-scroll when page loads with ?tab=...
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab");
    if (tab && tabToSection[tab]) {
      const targetId = tabToSection[tab];
      setTimeout(() => {
        const element = document.querySelector(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
          // Optional: update URL without ?tab after scrolling
          window.history.replaceState({}, "", "/services");
        }
      }, 300); // Small delay to ensure layout is fully rendered
    }
  }, [location.search]);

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
              Our Services
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Everything You Need to <span className="text-primary">Study Abroad</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore destinations, universities, programs, and learn how our platform works for students and institutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Popular Destinations
              </Badge>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">{content.destinations.heroTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{content.destinations.heroSubtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.destinations.destinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all group border-border/50 h-full">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{destination.flag}</span>
                        <h3 className="text-xl font-bold text-foreground">{destination.name}</h3>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-4">{destination.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <span className="text-muted-foreground">Universities:</span>
                        <span className="ml-2 font-semibold text-foreground">{destination.universities}+</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Avg. Tuition:</span>
                        <span className="ml-2 font-semibold text-foreground">{destination.avgTuition}</span>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {destination.popularCourses.slice(0, 4).map((course) => (
                        <Badge key={course} variant="secondary" className="text-xs">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Universities Section */}
      <section id="universities" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Building2 className="w-5 h-5 text-primary" />
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Partner Universities
              </Badge>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">{content.universities.heroTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{content.universities.heroSubtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.universities.universities.map((university, index) => (
              <motion.div
                key={university.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all group border-border/50">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={university.image}
                      alt={university.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {university.featured && (
                      <Badge className="absolute top-3 right-3 bg-gold text-gold-foreground">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                      {university.name}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                      <MapPin className="w-4 h-4" />
                      {university.location}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-gold fill-gold" />
                        <span className="font-medium text-foreground">{university.rating}</span>
                        <span className="text-sm text-muted-foreground">({university.reviews} reviews)</span>
                      </div>
                      <span className="text-sm font-medium text-primary">{university.programs} programs</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-primary" />
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Featured Programs
              </Badge>
            </div>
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

      {/* How It Works Section (includes Students, Institutions, and FAQs) */}
      <section id="how-it-works" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* For Students */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-5 h-5 text-primary" />
              <Badge className="bg-primary/10 text-primary border-primary/20">
                For Students
              </Badge>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {content.howItWorks.studentSectionTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {content.howItWorks.studentSectionSubtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {content.howItWorks.studentSteps.map((step, index) => {
              const Icon = stepIcons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="text-center p-6 h-full border-border/50 hover:shadow-xl transition-all hover:border-primary/30">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">0{index + 1}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* For Institutions */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Building2 className="w-5 h-5 text-gold" />
              <Badge className="bg-gold/10 text-gold border-gold/20">
                For Institutions
              </Badge>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {content.howItWorks.institutionSectionTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {content.howItWorks.institutionSectionSubtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {content.howItWorks.institutionSteps.map((step, index) => {
              const Icon = institutionIcons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="text-center p-6 h-full border-border/50 hover:shadow-xl transition-all hover:border-gold/30">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-gold" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-gold/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-gold">0{index + 1}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* FAQs */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5 text-primary" />
              <Badge className="bg-primary/10 text-primary border-primary/20">
                FAQs
              </Badge>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Find answers to common questions about our services and study abroad process.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {content.howItWorks.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="border-border/50 mb-4 bg-background rounded-lg px-4"
                >
                  <AccordionTrigger className="text-lg font-medium text-foreground hover:text-primary py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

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
              <Link to="/programs/academic-programs">
                <Button size="lg" variant="outline" className="px-8">
                  Browse All Programs
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;