import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const MissionVision = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Mission & Vision</h1>
            <p className="text-xl text-muted-foreground">Our mission and vision for the future of international education.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-card rounded-3xl p-10 border border-border shadow-lg">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{about.missionTitle}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">{about.missionText}</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-card rounded-3xl p-10 border border-border shadow-lg">
              <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{about.visionTitle}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">{about.visionText}</p>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MissionVision;
