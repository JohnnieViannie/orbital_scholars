import { motion } from "framer-motion";
import { Briefcase, GraduationCap, DollarSign, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const WhatWeOfferSection = () => {
  const programs = [
    {
      icon: Briefcase,
      title: "Career Guidance & Mentorship",
      description: "Comprehensive career discovery and mentorship support to help students understand their strengths, passions, and long-term goals.",
      link: "/programs/career-guidance",
    },
    {
      icon: GraduationCap,
      title: "University Admissions & Scholarships",
      description: "End-to-end support for university applications and competitive scholarship opportunities worldwide.",
      link: "/programs/admissions",
    },
    {
      icon: DollarSign,
      title: "Study Loans Without Collateral",
      description: "Access affordable financing options for tuition and living expenses without collateral requirements.",
      link: "/programs/loans",
    },
    {
      icon: Users,
      title: "Ongoing Student Support",
      description: "Continuous support throughout your academic journey abroad, from arrival to graduation.",
      link: "/programs/student-support",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            What We Offer
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Support for Your <span className="text-gradient">Study Abroad Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From career guidance to visa processing, we provide end-to-end support to help you achieve your international education dreams.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={program.link}>
                  <Card className="h-full border-border/50 hover:shadow-lg transition-all hover:border-primary/30 cursor-pointer">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link to="/programs/academic-programs">
            <Button variant="outline" className="group">
              View All Programs
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

