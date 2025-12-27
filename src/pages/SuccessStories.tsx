import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { MessageSquare, Trophy, Sparkles, Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SuccessStories = () => {
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "testimonials";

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
              Success <span className="text-gradient">Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Real stories from students who achieved their dreams through our platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content based on section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          {section === "testimonials" && (
            <div>
              <div className="mb-12 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Student Testimonials
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">What Our Students Say</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Hear directly from students who have successfully navigated their study abroad journey with us.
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
                    <Card className="h-full border-border/50">
                      <CardContent className="p-6">
                        <Quote className="w-8 h-8 text-primary mb-4" />
                        <p className="text-muted-foreground mb-4">
                          "The support I received was incredible. From application to arrival, they guided me every step of the way."
                        </p>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-bold">S</span>
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">Student {item}</p>
                            <p className="text-sm text-muted-foreground">University Name</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          {section === "scholarships" && (
            <div>
              <div className="mb-12 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Trophy className="w-5 h-5 text-primary" />
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Scholarship Winners
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Scholarship Success Stories</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Celebrating students who secured scholarships through our platform.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center">
                            <Trophy className="w-8 h-8 text-gold" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-foreground">Scholarship Winner {item}</h3>
                            <p className="text-muted-foreground">Full Scholarship Recipient</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground mb-4">
                          Secured a full scholarship to study at a top university through our scholarship support program.
                        </p>
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-gold fill-gold" />
                          <span className="text-sm font-medium">$50,000+ Scholarship</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          {section === "alumni" && (
            <div>
              <div className="mb-12 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Alumni Impact Stories
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Alumni Making a Difference</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  See how our alumni are making an impact in their communities and careers.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <Sparkles className="w-8 h-8 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-foreground">Alumni {item}</h3>
                            <p className="text-muted-foreground">Graduate, Current Role</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          After completing studies abroad, now working in a leading organization and contributing to their field.
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default SuccessStories;

