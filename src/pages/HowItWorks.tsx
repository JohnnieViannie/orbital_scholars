import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Search, FileCheck, MessageCircle, Plane, CheckCircle, Building2, Users, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const studentSteps = [
  { icon: Search, title: "Browse & Discover", description: "Explore universities, programs, and destinations that match your goals and interests." },
  { icon: FileCheck, title: "Create Your Profile", description: "Set up your student profile with academic history, test scores, and documents." },
  { icon: MessageCircle, title: "Express Interest", description: "Submit inquiries to universities and receive guidance from our advisors." },
  { icon: Plane, title: "Apply & Prepare", description: "Complete applications, receive offers, and prepare for your journey abroad." },
];

const institutionSteps = [
  { icon: Building2, title: "Register Institution", description: "Create your institution profile with programs, facilities, and requirements." },
  { icon: Users, title: "Receive Inquiries", description: "Get access to qualified student inquiries matching your program criteria." },
  { icon: Mail, title: "Connect & Recruit", description: "Communicate directly with prospective students and manage applications." },
  { icon: CheckCircle, title: "Enroll Students", description: "Process successful applications and welcome new international students." },
];

const HowItWorks = () => {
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
              How It <span className="text-gradient">Works</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              A simple, streamlined process for students and institutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* For Students */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              For Students
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Journey to Study Abroad
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Four simple steps to begin your international education journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {studentSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative"
              >
                {index < studentSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
                )}
                <div className="bg-card rounded-2xl p-8 border border-border shadow-lg relative">
                  <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-lg">
                    {index + 1}
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/destinations">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-primary-foreground">
                Start Exploring
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* For Institutions */}
      <section className="py-24 bg-sage">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
              For Institutions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Expand Your International Reach
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Partner with us to connect with talented African students.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {institutionSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative"
              >
                {index < institutionSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-secondary/30 to-transparent" />
                )}
                <div className="bg-card rounded-2xl p-8 border border-border shadow-lg relative">
                  <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-gold text-secondary-foreground text-sm font-bold flex items-center justify-center shadow-lg">
                    {index + 1}
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6">
                    <step.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-gold hover:opacity-90 text-secondary-foreground">
                Partner With Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {[
                { q: "Is the platform free for students?", a: "Yes, students can browse programs, create profiles, and submit inquiries completely free of charge." },
                { q: "How long does the application process take?", a: "The timeline varies by institution, typically ranging from 4-12 weeks from application to decision." },
                { q: "Do you provide visa assistance?", a: "We provide guidance on visa requirements and can connect you with visa consultants if needed." },
                { q: "Can institutions join from any country?", a: "Yes, we welcome verified institutions from around the world looking to recruit African students." },
              ].map((faq, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">{faq.q}</h4>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default HowItWorks;
