import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";

const ContactSchedule = () => {
  const [prefill, setPrefill] = useState({ subject: "", message: "" });

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Schedule a Session</h1>
            <p className="text-xl text-muted-foreground">Book a consultation with our advisors to discuss your study plans.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-accent/60"></div>
              <Badge className="bg-accent/10 text-accent border-accent/20">Schedule a Session</Badge>
              <div className="w-3 h-3 rounded-full bg-accent/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Book a Consultation</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose a session type, pick a convenient time, and get tailored guidance from our team.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-accent border border-accent/30 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-white"></div>
                      </div>
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent/30"></div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Schedule a Session</h2>
                    <p className="text-muted-foreground">Book a consultation with our team</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-4">Session Options</h3>
                    {["30-minute introductory call","1-hour comprehensive consultation","Application review session","Visa preparation workshop","Scholarship strategy planning"].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 mb-3">
                        <div className="w-3 h-3 rounded-full bg-accent"></div>
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-4">How It Works</h3>
                    <div className="space-y-3">
                      {["Select your preferred session type","Choose a convenient time slot","Provide your contact information","Receive confirmation and preparation materials","Join your session with our expert"].map((step, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-xs font-bold text-accent">{idx + 1}</div>
                          <span className="text-sm text-foreground">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border/30 text-center">
                  <Link to="/application-form">
                    <Button size="lg" className="gap-3 group">
                      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                      </div>
                      Book Your Session Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactSchedule;
