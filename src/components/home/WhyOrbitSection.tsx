import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const WhyOrbitSection = () => {
  const features = [
    {
      eyebrow: "Mentorship",
      title: "Guidance that’s actually personal",
      description:
        "Every scholar is matched with trained advisors who understand your goals, background, and destination.",
    },
    {
      eyebrow: "Trust",
      title: "Transparent from start to finish",
      description:
        "No hidden fees, no conflicted advice — just clear guidance you can rely on.",
    },
    {
      eyebrow: "Technology",
      title: "Matched using real data",
      description:
        "We use data to connect you to verified programs across 10+ countries.",
    },
    {
      eyebrow: "Community",
      title: "You don’t walk alone",
      description:
        "Join a Pan-African community of students building global futures together.",
    },
  ];

  return (
    <section className="py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Why Orbit Scholars
          </Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Built for African students with global ambition
          </h2>
          <p className="text-muted-foreground text-lg">
            Orbit combines mentorship, technology, and trust to unlock global
            education opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full border-border/60 hover:border-primary/40 transition">
                <CardContent className="p-8">
                  <p className="text-xs uppercase tracking-widest text-primary/70 mb-3">
                    {f.eyebrow}
                  </p>
                  <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {f.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
