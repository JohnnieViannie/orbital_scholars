import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Users, GraduationCap, Globe, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const Donate = () => {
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
              Support Our <span className="text-gradient">Work</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Help us make international education accessible to more students.
            </p>
            <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow px-8">
              <Heart className="w-4 h-4 mr-2" />
              Donate Now
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">Your Impact</h2>
              <p className="text-lg text-muted-foreground">
                Every contribution helps us support more students in achieving their educational dreams.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: Users, title: "Students Supported", value: "10,000+", desc: "Students helped to date" },
                { icon: GraduationCap, title: "Scholarships", value: "$5M+", desc: "In scholarships secured" },
                { icon: Globe, title: "Countries", value: "60+", desc: "Global reach" },
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full border-border/50 text-center">
                      <CardContent className="p-6">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <p className="text-3xl font-bold text-primary mb-2">{stat.value}</p>
                        <h3 className="text-lg font-bold text-foreground mb-1">{stat.title}</h3>
                        <p className="text-sm text-muted-foreground">{stat.desc}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <Card className="border-border/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Make a Donation</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Amount</label>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {[50, 100, 250, 500].map((amount) => (
                        <Button key={amount} variant="outline" className="w-full">
                          ${amount}
                        </Button>
                      ))}
                    </div>
                    <Input type="number" placeholder="Enter custom amount" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <Input placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <Input type="email" placeholder="your@email.com" />
                  </div>
                  <Button className="w-full bg-gradient-primary text-primary-foreground">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Donate Now
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    Your donation is secure and tax-deductible. Thank you for your support!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Donate;

