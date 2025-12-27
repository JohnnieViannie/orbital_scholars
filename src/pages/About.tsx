import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import {
  Target, Eye, Heart, Users, Globe, Award, Shield, BookOpen,
  GraduationCap, Briefcase, Plane, DollarSign, CheckCircle,
  ArrowRight, Lightbulb, Handshake, Star
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const values = [
  { icon: Shield, title: "Integrity", description: "Honesty, transparency, and accountability in everything we do." },
  { icon: Award, title: "Excellence", description: "Pursuing the highest standards for our students and partners." },
  { icon: Heart, title: "Mentorship", description: "Guiding with empathy, care, and deep expertise." },
  { icon: Globe, title: "Equity", description: "Equal access to opportunities for all talented students." },
  { icon: Users, title: "Community", description: "Building networks that uplift individuals and nations." },
  { icon: Target, title: "Impact", description: "Focused on long-term transformation, not just admissions." },
];

const corePrograms = [
  { name: "Career Guidance, Counselling & Mentorship", path: "/programs/career-guidance", icon: Briefcase },
  { name: "University Admissions & Scholarship Support", path: "/programs/admissions", icon: GraduationCap },
  { name: "Visa Processing & Travel Assistance", path: "/programs/visa-processing", icon: Plane },
  { name: "Student Support Throughout Studies", path: "/programs/student-support", icon: Users },
  { name: "International Study Loans (No Collateral)", path: "/programs/loans", icon: DollarSign },
  { name: "Internship Placement & Post-Study Reintegration", path: "/programs/internship", icon: Briefcase },
];

const About = () => {
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "about";

  const sections = {
    "who-we-are": { title: "Who We Are" },
    "mission-vision": { title: "Mission & Vision" },
    "our-story": { title: "Our Story" },
    "our-approach": { title: "Our Approach" },
    "our-values": { title: "Our Values" },
    "our-impact": { title: "Our Impact" },
    "leadership": { title: "Leadership Team" },
  };

  const currentSection = sections[section as keyof typeof sections] || { title: "About Orbit Scholars" };

  return (
    <Layout>
      {/* Hero - Bold & Clean */}
      <section className="py-24 md:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
              {section === "about" ? (
                <>About <span className="block mt-2">Orbit Scholars</span></>
              ) : (
                currentSection.title
              )}
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              {section === "about"
                ? "Empowering African talent with world-class education and lifelong mentorship."
                : "Discover the heart of our mission and the impact we're creating across the continent."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      {(section === "about" || section === "who-we-are") && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-8">
                  <Star className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Who We Are</h2>
                <p className="text-xl leading-relaxed text-muted-foreground max-w-3xl mx-auto">
                  Orbit Scholars is a pan-African organisation dedicated to unlocking global education opportunities for talented African students.
                  We provide end-to-end ethical support — from career discovery and admissions to scholarships, visas, ongoing mentorship, and reintegration —
                  ensuring students return home as empowered leaders ready to transform their communities.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Mission & Vision - Side by Side */}
      {(section === "about" || section === "mission-vision") && (
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary mb-8">
                  <Target className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Mission</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower African students with the knowledge, mentorship, and global pathways they need to access world-class education and become transformative leaders in their communities.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary mb-8">
                  <Eye className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Vision</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  A future where every talented African youth — regardless of background — accesses global education, fulfills their potential, and returns to drive sustainable development across the continent.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Core Programs Grid */}
      {section === "about" && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Core Programs</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive support at every stage of your international education journey
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
              {corePrograms.map((program, index) => {
                const Icon = program.icon;
                return (
                  <motion.div
                    key={program.path}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link to={program.path}>
                      <Card className="h-full bg-card border-2 border-transparent hover:border-primary transition-all duration-500 group">
                        <CardContent className="p-10 text-center">
                          <div className="w-20 h-20 rounded-2xl bg-primary/10 mx-auto mb-6 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                            <Icon className="w-10 h-10 text-primary group-hover:text-primary-foreground transition-colors" />
                          </div>
                          <h3 className="text-xl font-bold text-foreground mb-4">{program.name}</h3>
                          <p className="text-primary font-semibold flex items-center justify-center gap-2 group-hover:gap-4 transition-all">
                            Explore Program <ArrowRight className="w-5 h-5" />
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Values - Bold Grid */}
      {(section === "about" || section === "our-values") && (
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Values</h2>
              <p className="text-xl opacity-90 max-w-3xl mx-auto">
                The principles that define who we are and how we serve
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-primary-foreground/10 mx-auto mb-6 flex items-center justify-center">
                    <value.icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                  <p className="text-lg opacity-90">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      {section === "about" && (
        <section className="py-24 bg-background border-t">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
                Your Global Future Starts Here
              </h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
                Join thousands of African students who've transformed their lives through trusted mentorship and world-class opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/apply">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-12 py-8 shadow-xl">
                    Begin Your Application
                    <ArrowRight className="w-6 h-6 ml-3" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="text-lg px-12 py-8 border-2">
                    Speak to an Advisor
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default About;