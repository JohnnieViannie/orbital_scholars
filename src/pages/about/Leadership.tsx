import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";
import { Card, CardContent } from "@/components/ui/card";

const Leadership = () => {
  const { content } = useContent();
  const leaders = content.about.leadership;

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Leadership Team</h1>
            <p className="text-xl text-muted-foreground">Meet the people behind orbit scholars.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {leaders.map((leader, idx) => (
              <motion.div key={leader.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.08 }}>
                <Card className="h-full border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="mb-6">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted/20">
                        {leader.image ? (
                          <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
                        )}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{leader.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{leader.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{leader.bio}</p>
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

export default Leadership;
