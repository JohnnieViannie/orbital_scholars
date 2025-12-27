import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Building2, GraduationCap, Handshake, Globe, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Partners = () => {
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
              Partners & <span className="text-gradient">Agents</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Our trusted network of universities, companies, and loan partners.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Partners</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We work with leading institutions and organizations worldwide to provide the best opportunities for our students.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { icon: GraduationCap, title: "Partner Universities", count: "500+", desc: "Accredited institutions worldwide" },
              { icon: Building2, title: "Corporate Partners", count: "100+", desc: "Leading companies and organizations" },
              { icon: Handshake, title: "Education Agents", count: "50+", desc: "Certified recruitment partners" },
              { icon: Globe, title: "Global Network", count: "60+", desc: "Countries represented" },
              { icon: Award, title: "Scholarship Providers", count: "200+", desc: "Scholarship opportunities available" },
            ].map((partner, index) => {
              const Icon = partner.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full border-border/50 hover:shadow-lg transition-all">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{partner.title}</h3>
                      <p className="text-3xl font-bold text-primary mb-2">{partner.count}</p>
                      <p className="text-sm text-muted-foreground">{partner.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-border/50">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Become a Partner</h3>
                  <p className="text-muted-foreground">
                    Are you a university, institution, or organization interested in partnering with us?
                    Join our network and help us connect more students with quality education opportunities.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact/agent">
                    <Button className="bg-gradient-primary text-primary-foreground">
                      Partner With Us
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button variant="outline">
                      Learn More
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

export default Partners;

