import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { BookMarked, Video, FileText, HelpCircle, Calendar, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useContent } from "@/contexts/ContentContext";

const Resources = () => {
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "blog";
  const { content } = useContent();

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Resources
            </h1>
            <p className="text-xl text-muted-foreground">
              Helpful guides, articles, and tools to support your study abroad journey.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          {section === "blog" && (
            <div>
              <div className="mb-12 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <BookMarked className="w-5 h-5 text-primary" />
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Blog & News
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Latest Articles & News</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Stay updated with the latest news, tips, and insights about studying abroad.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: item * 0.1 }}
                  >
                    <Card className="h-full border-border/50 hover:shadow-lg transition-all">
                      <CardContent className="p-6">
                        <div className="w-full h-48 bg-muted rounded-lg mb-4" />
                        <Badge variant="secondary" className="mb-2">Category</Badge>
                        <h3 className="text-lg font-bold text-foreground mb-2">
                          Article Title {item}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Brief description of the article content and what readers can expect to learn...
                        </p>
                        <Button variant="ghost" size="sm" className="gap-2">
                          Read More
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          {section === "webinars" && (
            <div>
              <div className="mb-12 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Video className="w-5 h-5 text-primary" />
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Webinars & Workshops
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Upcoming Events</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Join our webinars and workshops to learn more about studying abroad.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[1, 2, 3, 4].map((item) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: item * 0.1 }}
                  >
                    <Card className="border-border/50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Calendar className="w-5 h-5 text-primary" />
                          <div>
                            <p className="font-semibold text-foreground">Date & Time</p>
                            <p className="text-sm text-muted-foreground">Upcoming Event</p>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          Webinar Title {item}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Learn about important topics related to studying abroad and get your questions answered.
                        </p>
                        <Button className="w-full">Register Now</Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          {section === "guides" && (
            <div>
              <div className="mb-12 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-primary" />
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Guides
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Study Abroad Guides</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Comprehensive guides to help you navigate every step of your study abroad journey.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                  "Application Process",
                  "Visa Requirements",
                  "Scholarship Guide",
                  "Pre-Departure Checklist",
                  "Living Abroad Tips",
                  "Academic Success",
                ].map((title, index) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-border/50 hover:shadow-lg transition-all cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                            <FileText className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
                            <p className="text-sm text-muted-foreground">
                              Download our comprehensive guide
                            </p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          {section === "faqs" && (
            <div>
              <div className="mb-12 text-center">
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
                  {content?.howItWorks?.faqs?.map((faq, index) => (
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
                  )) || (
                    <>
                      {[
                        { q: "How do I apply for a program?", a: "You can start by browsing our programs and contacting our advisors for guidance." },
                        { q: "What documents do I need?", a: "Typically, you'll need academic transcripts, language test scores, and identification documents." },
                        { q: "Do you help with visa applications?", a: "Yes, we provide comprehensive visa processing support." },
                        { q: "Are scholarships available?", a: "Yes, we help students find and apply for various scholarship opportunities." },
                      ].map((faq, index) => (
                        <AccordionItem
                          key={index}
                          value={`faq-${index}`}
                          className="border-border/50 mb-4 bg-background rounded-lg px-4"
                        >
                          <AccordionTrigger className="text-lg font-medium text-foreground hover:text-primary py-4">
                            {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground pb-4">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </>
                  )}
                </Accordion>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Resources;

