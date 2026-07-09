import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SuccessTestimonials = () => {
  const testimonials = [
    {
      name: "Mujuzi Patrick",
      university: "University of Toronto, Canada",
      quote: "Orbit Scholars made the entire process smooth — from shortlisting programs to visa support. I felt guided at every step.",
      avatar: "/img_8.png", // Young Ugandan male student, natural smile
    },
    {
      name: "Nalubega Sarah",
      university: "University College London, UK",
      quote: "I never thought I could study in the UK. Their mentorship helped me write a winning personal statement and secure funding.",
      avatar: "https://images.unsplash.com/photo-1590650046871-92c887180603?w=120&h=120&fit=crop&crop=face",
    },
    {
      name: "Ssenyonjo Emmanuel",
      university: "Technical University of Munich, Germany",
      quote: "From application strategy to interview prep — every session was gold. Now I'm doing my Master's on full scholarship.",
      avatar: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=120&h=120&fit=crop&crop=face",
    },
  ];

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Student Testimonials</h1>
            <p className="text-xl text-muted-foreground">Real stories from students who achieved their dreams.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              <Badge className="bg-primary/10 text-primary border-primary/20">Student Testimonials</Badge>
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">What Our Students Say</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Hear directly from students who have successfully navigated their study abroad journey with us.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((t, idx) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (idx + 1) * 0.1 }}>
                <Card className="h-full border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="w-10 h-8 relative">
                        <div className="absolute top-0 left-0 w-6 h-6 rounded-full bg-primary/10"></div>
                        <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-primary/5"></div>
                        <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-primary/20"></div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">"{t.quote}"</p>
                    <div className="flex items-center gap-4 pt-5 border-t border-border/30">
                      <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20" />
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
      </section>
    </Layout>
  );
};

export default SuccessTestimonials;
