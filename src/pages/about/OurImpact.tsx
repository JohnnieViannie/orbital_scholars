import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";

const OurImpact = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Impact</h1>
            <p className="text-xl text-muted-foreground">The difference we're making in students' lives.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
            <span className="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 tracking-wider uppercase">Measurable Results</span>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">Our Impact</h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">{about.ourImpact}</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {about.impactPoints.map((impact, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.15, duration: 0.7 }} className="group relative h-[300px] md:h-[350px] rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-1">
                <div className="absolute inset-0">
                  <img src={index === 0 ? "https://www.shutterstock.com/image-photo/we-studied-together-now-were-600nw-2137211055.jpg" : index === 1 ? "img_1.png" : index === 2 ? "https://www.bgca.org/wp-content/uploads/2024/01/24-MKTG-0002-BoysGirls_Clubs_of_America_Mentorship_945x625-1.jpg" : "img_5.png"} alt={impact} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-xl font-bold text-foreground mb-2">{impact}</h3>
                  <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary/60 rounded-full"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OurImpact;
