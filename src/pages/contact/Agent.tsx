import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ContactAgent = () => {
  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Agent / Institution</h1>
            <p className="text-xl text-muted-foreground">Partner with us to expand your reach.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
              <Badge className="bg-secondary/10 text-secondary border-secondary/20">Agent / Institution</Badge>
              <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Partner With Us</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Are you an education agent or institution looking to partner with us? We'd love to hear from you.</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-secondary border border-secondary/30 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-white"></div>
                      </div>
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary/30"></div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Agent / Institution</h2>
                    <p className="text-muted-foreground">Partner with us to expand your reach</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-foreground mb-4">Why Partner With Us?</h3>
                    {["Access to qualified student applicants","Comprehensive student support services","Transparent partnership terms","Regular updates and communication","Marketing and promotional support"].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-secondary"></div>
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-foreground mb-4">Partner Benefits</h3>
                    {["Commission-based partnerships","Dedicated account manager","Training and resources","Joint marketing opportunities","Priority support"].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-secondary"></div>
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border/30 text-center">
                  <Link to="/application-form">
                    <Button size="lg" className="gap-3 group bg-gradient-gold text-primary-foreground hover:opacity-90">
                      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                      </div>
                      Become a Partner
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
            {/* Action Button */}
            <div className="mt-10 text-center">
              <Link to="/contact">
                <Button size="lg" className="gap-3 group">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  Partner With Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactAgent;
