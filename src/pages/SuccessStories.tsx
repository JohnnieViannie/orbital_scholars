import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useRef } from "react";

const SuccessStories = () => {
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "testimonials";

  // Refs for scrolling to sections
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const scholarshipsRef = useRef<HTMLDivElement>(null);
  const alumniRef = useRef<HTMLDivElement>(null);

  // Scroll to section when route changes
  useEffect(() => {
    const scrollToSection = () => {
      let targetRef: React.RefObject<HTMLDivElement> | null = null;

      switch (section) {
        case "testimonials":
          targetRef = testimonialsRef;
          break;
        case "scholarships":
          targetRef = scholarshipsRef;
          break;
        case "alumni":
          targetRef = alumniRef;
          break;
        default:
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
      }

      if (targetRef?.current) {
        setTimeout(() => {
          targetRef?.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest"
          });
        }, 100);
      }
    };

    scrollToSection();
  }, [section]);

  const testimonials = [
    {
      name: "Mujuzi Patrick",
      university: "University of Toronto, Canada",
      quote:
        "Orbit Scholars made the entire process smooth — from shortlisting programs to visa support. I felt guided at every step.",
      avatar: "hng-african-man-smiling.jpg?s=612x612&w=0&k=20&c=yZfD8m9hV8oK8oY8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
    {
      name: "Nalubega Sarah",
      university: "University College London, UK",
      quote:
        "I never thought I could study in the UK. Their mentorship helped me write a winning personal statement and secure funding.",
      avatar: "https://media.gettyimages.com/id/1391939660/photo/portrait-of-happy-young-african-woman.jpg?s=612x612&w=gi&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
    {
      name: "Ssenyonjo Emmanuel",
      university: "Technical University of Munich, Germany",
      quote:
        "From application strategy to interview prep — every session was gold. Now I'm doing my Master's on full scholarship.",
      avatar: "https://media.istockphoto.com/id/1317802478/photo/young-african-man-smiling-at-camera.jpg?s=612x612&w=0&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
  ];

  const scholarshipWinners = [
    {
      name: "Namagembe Esther",
      award: "Chevening Scholarship (Full Funding)",
      amount: "£45,000+",
      story:
        "Esther’s passion for education equity and strong leadership profile earned her the prestigious Chevening Scholarship to the UK.",
      avatar: "https://media.gettyimages.com/id/1432802480/photo/smiling-young-african-woman-in-graduation-gown.jpg?s=612x612&w=gi&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
    {
      name: "Kato Moses",
      award: "Mastercard Foundation Scholars Program",
      amount: "Full Ride (Tuition + Living)",
      story:
        "Moses combined academic excellence with community service to win a full scholarship to study Engineering in Canada.",
      avatar: "https://media.istockphoto.com/id/1369036663/photo/happy-young-african-man-in-graduation-cap-and-gown.jpg?s=612x612&w=0&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
    {
      name: "Nansubuga Ruth",
      award: "DAAD Scholarship, Germany",
      amount: "€12,000/year + Travel",
      story:
        "Ruth’s research proposal on sustainable agriculture secured her a fully funded Master’s in Environmental Science.",
      avatar: "https://media.gettyimages.com/id/1472893456/photo/confident-young-african-female-student.jpg?s=612x612&w=gi&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
    {
      name: "Tumusiime David",
      award: "Fulbright Scholarship, USA",
      amount: "$60,000+",
      story:
        "David’s leadership in youth tech education helped him earn the prestigious Fulbright to pursue a PhD in Computer Science.",
      avatar: "https://media.istockphoto.com/id/1388847710/photo/proud-african-male-graduate-smiling.jpg?s=612x612&w=0&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
  ];

  const alumniStories = [
    {
      name: "Atuhaire Gloria",
      role: "HealthTech Founder & CEO",
      impact:
        "Founded a telemedicine startup connecting rural clinics in Western Uganda after her Master's in Public Health (UK).",
      avatar: "https://media.gettyimages.com/id/1456789234/photo/young-african-female-entrepreneur-smiling.jpg?s=612x612&w=gi&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
    {
      name: "Mugisha Ivan",
      role: "Software Engineer, Andela & Google",
      impact:
        "Now mentors young Ugandan developers and contributes to open-source projects after graduating from Carnegie Mellon Africa.",
      avatar: "https://media.istockphoto.com/id/1294569343/photo/young-african-man-working-on-laptop.jpg?s=612x612&w=0&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
    {
      name: "Nakato Joyce",
      role: "Climate Policy Advisor, UN Uganda",
      impact:
        "Influences national climate policy after completing her MSc in Environmental Governance in the Netherlands.",
      avatar: "https://media.gettyimages.com/id/1423567890/photo/confident-african-woman-in-professional-attire.jpg?s=612x612&w=gi&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
    {
      name: "Sserwanga Brian",
      role: "FinTech Product Lead, SafeBoda",
      impact:
        "Leads digital payment innovations for East Africa after his MBA from INSEAD, France.",
      avatar: "https://media.istockphoto.com/id/1371313569/photo/young-african-businessman-smiling-confidently.jpg?s=612x612&w=0&k=20&c=8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8iZ8=?w=120&h=120&fit=crop&crop=faces",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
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
              Success <span className="text-gradient">Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Real stories from students who achieved their dreams through our platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* All Content Visible */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Testimonials Section - Always visible */}
          <div ref={testimonialsRef} id="testimonials" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  Student Testimonials
                </Badge>
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">What Our Students Say</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Hear directly from students who have successfully navigated their study abroad journey with us.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {testimonials.map((t, idx) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx + 1) * 0.1 }}
                >
                  <Card className="h-full border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <CardContent className="p-8">
                      {/* Quote indicator without icon */}
                      <div className="mb-6">
                        <div className="w-10 h-8 relative">
                          <div className="absolute top-0 left-0 w-6 h-6 rounded-full bg-primary/10"></div>
                          <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-primary/5"></div>
                          <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-primary/20"></div>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-6 leading-relaxed">"{t.quote}"</p>
                      <div className="flex items-center gap-4 pt-5 border-t border-border/30">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                        />
                        <div>
                          <p className="font-semibold text-foreground">{t.name}</p>
                          <p className="text-sm text-muted-foreground">{t.university}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scholarships Section - Always visible */}
          <div ref={scholarshipsRef} id="scholarships" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
                <Badge className="bg-secondary/10 text-secondary border-secondary/20">
                  Scholarship Winners
                </Badge>
                <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Scholarship Success Stories</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Celebrating students who secured scholarships through our platform.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {scholarshipWinners.map((s, idx) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx + 1) * 0.1 }}
                >
                  <Card className="border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-center gap-6 mb-6">
                        <img
                          src={s.avatar}
                          alt={s.name}
                          className="w-20 h-20 rounded-full object-cover ring-4 ring-secondary/10"
                        />
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">{s.name}</h3>
                          <p className="text-muted-foreground font-medium">{s.award}</p>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        Secured funding through our scholarship support program.
                      </p>
                      <div className="flex items-center justify-between pt-5 border-t border-border/30">
                        <div className="flex items-center gap-3">
                          <div className="flex gap-1">
                            <div className="w-3 h-3 rounded-full bg-gold/80"></div>
                            <div className="w-3 h-3 rounded-full bg-gold/60"></div>
                            <div className="w-3 h-3 rounded-full bg-gold/40"></div>
                          </div>
                          <span className="text-sm font-medium text-foreground">{s.amount} Scholarship</span>
                        </div>
                        <div className="text-xs text-muted-foreground/60 font-mono">
                          #{String(idx + 1).padStart(2, '0')}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Alumni Section - Always visible */}
          <div ref={alumniRef} id="alumni" className="scroll-mt-20">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-accent/60"></div>
                <Badge className="bg-accent/10 text-accent border-accent/20">
                  Alumni Impact Stories
                </Badge>
                <div className="w-3 h-3 rounded-full bg-accent/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Alumni Making a Difference</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                See how our alumni are making an impact in their communities and careers.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {alumniStories.map((a, idx) => (
                <motion.div
                  key={a.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx + 1) * 0.1 }}
                >
                  <Card className="border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-center gap-6 mb-6">
                        <img
                          src={a.avatar}
                          alt={a.name}
                          className="w-20 h-20 rounded-full object-cover ring-4 ring-accent/10"
                        />
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">{a.name}</h3>
                          <p className="text-muted-foreground font-medium">{a.role}</p>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{a.impact}</p>
                      <div className="flex items-center justify-between pt-5 border-t border-border/30">
                        <div className="flex items-center gap-3">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-primary/60"></div>
                            <div className="w-2 h-2 rounded-full bg-secondary/60"></div>
                            <div className="w-2 h-2 rounded-full bg-accent/60"></div>
                          </div>
                          <span className="text-xs text-muted-foreground/80 font-medium">
                            Alumni Network Member
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground/60 font-mono">
                          Impact Story #{String(idx + 1).padStart(2, '0')}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Summary Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-32 text-center"
          >
            <div className="relative py-12 px-8 rounded-3xl bg-gradient-to-r from-card to-card/80 border border-border/30 shadow-lg max-w-4xl mx-auto">
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-primary/30 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-primary/30 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-primary/30 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-primary/30 rounded-br-lg"></div>

              <div className="max-w-3xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                    <div className="w-3 h-3 rounded-full bg-secondary animate-pulse delay-150"></div>
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse delay-300"></div>
                  </div>
                  <p className="text-lg font-medium text-foreground/90">
                    Real Impact • Measurable Success • Lasting Legacy
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse delay-300"></div>
                    <div className="w-3 h-3 rounded-full bg-secondary animate-pulse delay-150"></div>
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                  </div>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">
                  These stories represent just a few of the thousands of students who have transformed their lives through education.
                  Each journey is unique, but all share the common thread of determination, support, and opportunity.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default SuccessStories;