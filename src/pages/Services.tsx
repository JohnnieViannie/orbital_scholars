import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useContent } from "@/contexts/ContentContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  HelpCircle
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Services = () => {
  const { content } = useContent();
  const [searchParams] = useSearchParams();
  const defaultTab = searchParams.get("tab") || "destinations";
  
  const stepIcons = [BookOpen, FileCheck, Users, Plane];
  const institutionIcons = [Building2, Send, Users, GraduationCap];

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
            animate={{ opacity: 1, y: 0 }}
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

      {/* Tabs Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="destinations" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">
                <MapPin className="w-4 h-4 mr-2" />
                Destinations
              </TabsTrigger>
              <TabsTrigger value="universities" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">
                <Building2 className="w-4 h-4 mr-2" />
                Universities
              </TabsTrigger>
              <TabsTrigger value="programs" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">
                <GraduationCap className="w-4 h-4 mr-2" />
                Programs
              </TabsTrigger>
              <TabsTrigger value="how-it-works" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">
                <HelpCircle className="w-4 h-4 mr-2" />
                How It Works
              </TabsTrigger>
            </TabsList>

            {/* Destinations Tab */}
            <TabsContent value="destinations">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">{content.destinations.heroTitle}</h2>
                <p className="text-muted-foreground">{content.destinations.heroSubtitle}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {content.destinations.destinations.map((destination, index) => (
                  <motion.div
                    key={destination.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all group border-border/50">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={destination.image}
                          alt={destination.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <div className="flex items-center gap-2">
                            <span className="text-3xl">{destination.flag}</span>
                            <h3 className="text-xl font-bold text-foreground">{destination.name}</h3>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <p className="text-muted-foreground text-sm mb-4">{destination.description}</p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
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
                          {destination.popularCourses.slice(0, 3).map((course) => (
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
            </TabsContent>

            {/* Universities Tab */}
            <TabsContent value="universities">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">{content.universities.heroTitle}</h2>
                <p className="text-muted-foreground">{content.universities.heroSubtitle}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {content.universities.universities.map((university, index) => (
                  <motion.div
                    key={university.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all group border-border/50">
                      <div className="relative h-40 overflow-hidden">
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
                      <CardContent className="p-5">
                        <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {university.name}
                        </h3>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                          <MapPin className="w-4 h-4" />
                          {university.location}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-gold fill-gold" />
                            <span className="font-medium text-foreground">{university.rating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{university.programs} programs</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Programs Tab */}
            <TabsContent value="programs">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">{content.programs.heroTitle}</h2>
                <p className="text-muted-foreground">{content.programs.heroSubtitle}</p>
              </div>
              <div className="grid gap-4">
                {content.programs.programs.map((program, index) => (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="hover:shadow-lg transition-all border-border/50">
                      <CardContent className="p-5">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="text-xs">
                                {program.type}
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {program.country}
                              </Badge>
                            </div>
                            <h3 className="font-bold text-foreground mb-1">{program.name}</h3>
                            <p className="text-sm text-muted-foreground">{program.university}</p>
                          </div>
                          <div className="flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <span className="text-foreground">{program.duration}</span>
                            </div>
                            <div className="font-semibold text-primary">{program.tuition}</div>
                            <Button variant="ghost" size="sm">
                              <ArrowRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* How It Works Tab */}
            <TabsContent value="how-it-works">
              {/* For Students */}
              <div className="mb-16">
                <div className="text-center mb-10">
                  <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                    {content.howItWorks.studentSectionBadge}
                  </Badge>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {content.howItWorks.studentSectionTitle}
                  </h2>
                  <p className="text-muted-foreground">{content.howItWorks.studentSectionSubtitle}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {content.howItWorks.studentSteps.map((step, index) => {
                    const Icon = stepIcons[index];
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="text-center p-6 h-full border-border/50 hover:shadow-lg transition-all">
                          <div className="w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Icon className="w-7 h-7 text-primary-foreground" />
                          </div>
                          <div className="text-3xl font-bold text-primary/20 mb-2">0{index + 1}</div>
                          <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* For Institutions */}
              <div className="mb-16">
                <div className="text-center mb-10">
                  <Badge className="mb-4 bg-gold/10 text-gold border-gold/20">
                    {content.howItWorks.institutionSectionBadge}
                  </Badge>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {content.howItWorks.institutionSectionTitle}
                  </h2>
                  <p className="text-muted-foreground">{content.howItWorks.institutionSectionSubtitle}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {content.howItWorks.institutionSteps.map((step, index) => {
                    const Icon = institutionIcons[index];
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="text-center p-6 h-full border-border/50 hover:shadow-lg transition-all">
                          <div className="w-14 h-14 bg-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Icon className="w-7 h-7 text-gold" />
                          </div>
                          <div className="text-3xl font-bold text-gold/20 mb-2">0{index + 1}</div>
                          <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* FAQs */}
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Frequently Asked Questions</h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {content.howItWorks.faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`faq-${index}`} className="border-border/50">
                      <AccordionTrigger className="text-foreground hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-sage">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Take the first step towards your international education journey today.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow">
              Contact Us
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
