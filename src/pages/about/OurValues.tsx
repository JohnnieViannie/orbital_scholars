import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";

const OurValues = () => {
  const { content } = useContent();
  const about = content.about;

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Values</h1>
            <p className="text-xl text-muted-foreground">The principles that guide everything we do.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {about.values.map((val, idx) => (
              <motion.div key={val.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.08 }}>
                <div className="group p-7 rounded-2xl border border-border/70 bg-background transition-all duration-200 hover:border-foreground/40 hover:shadow-sm h-full">
                  <h3 className="text-lg font-semibold text-foreground mb-3 leading-snug">{val.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{val.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OurValues;
