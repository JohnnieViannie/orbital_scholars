import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ResourcesWebinars = () => {
  const webinars = [
    { id: 1, month: "MAR", day: "12", date: "March 12, 2026", time: "2:00 PM EST", title: "Study Abroad Scholarship Opportunities", description: "Learn how to find and secure scholarships for your international education journey.", topics: ["Scholarship Search Strategies", "Application Tips", "Financial Planning"] },
    { id: 2, month: "MAR", day: "30", date: "March 30, 2026", time: "3:30 PM EST", title: "Visa Application Masterclass", description: "Step-by-step guidance on visa requirements, documentation, and interview preparation.", topics: ["Document Checklist", "Interview Preparation", "Common Pitfalls"] },
    { id: 3, month: "APR", day: "20", date: "April 20, 2026", time: "1:00 PM EST", title: "Choosing the Right University & Program", description: "How to select the perfect university and program that matches your career goals.", topics: ["University Rankings", "Program Selection", "Career Alignment"] },
    { id: 4, month: "MAY", day: "15", date: "May 15, 2026", time: "2:00 PM EST", title: "Mastering University Applications", description: "Complete guide to crafting winning applications and personal statements.", topics: ["Application Review", "Personal Statements", "Recommendation Letters"] },
  ];

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Webinars & Workshops</h1>
            <p className="text-xl text-muted-foreground">Join our upcoming events to learn more about studying abroad.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
              <Badge className="bg-secondary/10 text-secondary border-secondary/20">Webinars & Workshops</Badge>
              <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Upcoming Events</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Join our webinars and workshops to learn more about studying abroad.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {webinars.map((webinar) => (
              <motion.div key={webinar.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: webinar.id * 0.1 }}>
                <Card className="border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                  <CardContent className="p-8 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-lg font-bold text-secondary">{webinar.month}</div>
                          <div className="text-sm font-medium text-secondary/80">{webinar.day}</div>
                        </div>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{webinar.date} • {webinar.time}</p>
                        <p className="text-sm text-muted-foreground">Live Virtual Event</p>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-4">{webinar.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">{webinar.description}</p>

                    <div className="space-y-3 mb-8">
                      {webinar.topics.map((topic, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-secondary"></div>
                          <span className="text-sm text-muted-foreground">{topic}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto">
                      <Link to="/contact">
                        <Button className="w-full gap-3 group">
                          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          </div>
                          Register Now
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ResourcesWebinars;
