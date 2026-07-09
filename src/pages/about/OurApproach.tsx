import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";

const OurApproach = () => {
  const { content } = useContent();
  const about = content.about;

  const pillars = [
    { title: "Mentorship-Driven", desc: "Personalized guidance from trained advisors", color: "primary" },
    { title: "Ethical & Transparent", desc: "Student welfare prioritized over profit", color: "secondary" },
    { title: "Data-Informed", desc: "Smart matching to programs aligned with student goals", color: "accent" },
    { title: "Community-Centred", desc: "Support networks across borders fostering collaboration", color: "primary" },
    { title: "Holistic Support", desc: "Comprehensive assistance throughout the educational journey", color: "secondary" },
    { title: "Results-Oriented", desc: "Focus on measurable outcomes and student success", color: "accent" },
  ];

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Approach</h1>
            <p className="text-xl text-muted-foreground">How we work to support students and institutions.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16 max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1 rounded-full bg-muted/20 text-muted-foreground text-sm font-medium mb-4">Our Methodology</span>
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Approach</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{about.ourApproach}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 max-w-6xl mx-auto">
            {pillars.map((item, idx) => (
              <div key={idx} className="group p-7 rounded-2xl border border-border/50 bg-card hover:bg-card/90 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full">
                <div className="absolute top-6 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent group-hover:via-primary/40 transition-all"></div>
                <div className="mb-6 pt-8">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-${item.color}/10 flex items-center justify-center group-hover:bg-${item.color}/20 transition-colors`}>
                      <div className={`w-4 h-4 rounded-full bg-${item.color} border border-${item.color}/30 group-hover:scale-110 transition-transform`}></div>
                    </div>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-muted to-transparent"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-4 text-xl group-hover:text-foreground/90 transition-colors">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OurApproach;
