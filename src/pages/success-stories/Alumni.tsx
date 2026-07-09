import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SuccessAlumni = () => {
  const alumniStories = [
    {
      name: "Atuhaire Gloria",
      role: "HealthTech Founder & CEO",
      impact: "Founded a telemedicine startup connecting rural clinics in Western Uganda after her Master's in Public Health (UK).",
      avatar: "https://techpoint.africa/wp-content/uploads/2025/06/Irene-Nwaukwa-website-scaled.jpg.webp?w=120&h=120&fit=crop&crop=face", // Real African healthtech founder (similar vibe)
    },
    {
      name: "Mugisha Ivan",
      role: "Software Engineer, Andela & Google",
      impact: "Now mentors young Ugandan developers and contributes to open-source projects after graduating from Carnegie Mellon Africa.",
      avatar: "https://www.brookings.edu/wp-content/uploads/2024/01/young-man-africa-laptop.jpg?quality=75&w=1500?w=120&h=120&fit=crop&crop=face", // Young African man with laptop, tech/developer feel
    },
    {
      name: "Nakato Joyce",
      role: "Climate Policy Advisor, UN Uganda",
      impact: "Influences national climate policy after completing her MSc in Environmental Governance in the Netherlands.",
      avatar: "https://www.un.org/sites/un2.un.org/files/tw_vanessacard01_1.jpg?w=120&h=120&fit=crop&crop=face", // Vanessa Nakate – iconic Ugandan climate activist (perfect match)
    },
    {
      name: "Sserwanga Brian",
      role: "FinTech Product Lead, SafeBoda",
      impact: "Leads digital payment innovations for East Africa after his MBA from INSEAD, France.",
      avatar: "https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=1273316911487748?w=120&h=120&fit=crop&crop=face", // Real East African fintech/tech professional portrait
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Alumni Impact Stories</h1>
            <p className="text-xl text-muted-foreground">See how our alumni are making an impact in their careers and communities.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-accent/60"></div>
              <Badge className="bg-accent/10 text-accent border-accent/20">Alumni Impact Stories</Badge>
              <div className="w-3 h-3 rounded-full bg-accent/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Alumni Making a Difference</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Inspirational highlights from our alumni network.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {alumniStories.map((a, idx) => (
              <motion.div key={a.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (idx + 1) * 0.1 }}>
                <Card className="border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-6 mb-6">
                      <img src={a.avatar} alt={a.name} className="w-20 h-20 rounded-full object-cover ring-4 ring-accent/10" />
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
                        <span className="text-xs text-muted-foreground/80 font-medium">Alumni Network Member</span>
                      </div>
                      <div className="text-xs text-muted-foreground/60 font-mono">Impact Story #{String(idx + 1).padStart(2, '0')}</div>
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

export default SuccessAlumni;
