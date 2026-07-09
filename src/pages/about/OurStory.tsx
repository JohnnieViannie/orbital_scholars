import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";

const OurStory = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Story</h1>
            <p className="text-xl text-muted-foreground">The journey that led us to where we are today.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-card rounded-3xl p-12 border border-border/50 shadow-xl">
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sm font-medium text-primary uppercase tracking-wider">Our Journey</span>
                  <div className="flex-1 h-1 bg-gradient-to-r from-primary/40 to-primary/10 rounded-full"></div>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight">Our Story</h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">{about.ourStory}</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-bl from-muted/30 to-muted/10">
                <div className="aspect-[4/3] w-full relative">
                  <img src="/img_2.png" alt="Our Story" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-tl from-background/15 via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OurStory;
