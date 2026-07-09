import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SuccessScholarships = () => {
  const scholarshipWinners = [
    {
      name: "Namagembe Esther",
      award: "Chevening Scholarship (Full Funding)",
      amount: "£45,000+",
      story: "Esther’s passion for education equity and strong leadership profile earned her the prestigious Chevening Scholarship to the UK.",
      avatar: "https://www.oise.utoronto.ca/home/sites/default/files/2022-07/student-bertha-kizito.jpg?w=120&h=120&fit=crop&crop=face", // Real Ugandan female scholar portrait (strong, confident)
    },
    {
      name: "Kato Moses",
      award: "Mastercard Foundation Scholars Program",
      amount: "Full Ride (Tuition + Living)",
      story: "Moses combined academic excellence with community service to win a full scholarship to study Engineering in Canada.",
      avatar: "https://news.mak.ac.ug/wp-content/uploads/2025/01/Makerere-75th-Graduation-CoNAS-Best-Performing-Sciences-Mubiru-Enock-Joel.jpg?w=120&h=120&fit=crop&crop=face", // Real Ugandan male top science student (Makerere University)
    },
    {
      name: "Nansubuga Ruth",
      award: "DAAD Scholarship, Germany",
      amount: "€12,000/year + Travel",
      story: "Ruth’s research proposal on sustainable agriculture secured her a fully funded Master’s in Environmental Science.",
      avatar: "https://www.gatesfoundation.org/-/media/gfo/5ideas_articles/articles/20250221-smallholder-farmers-uganda-scientist/hero_clare-mukankusi_ga17612087_em693730_1600x1000.jpg?w=120&h=120&fit=crop&crop=face", // Real Ugandan female bean researcher/scientist
    },
    {
      name: "Tumusiime David",
      award: "Fulbright Scholarship, USA",
      amount: "$60,000+",
      story: "David’s leadership in youth tech education helped him earn the prestigious Fulbright to pursue a PhD in Computer Science.",
      avatar: "https://news.mak.ac.ug/wp-content/uploads/2025/04/Makerere-CEDAT-BSc-Land-Economics_BSLE_2022_Alumnus-Emmanuel-Akandwanaho.jpg?w=120&h=120&fit=crop&crop=face", // Real Ugandan male scholar/alumnus portrait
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Scholarship Winners</h1>
            <p className="text-xl text-muted-foreground">Celebrating students who secured scholarships through our platform.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
              <Badge className="bg-secondary/10 text-secondary border-secondary/20">Scholarship Winners</Badge>
              <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Scholarship Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">These students secured life-changing funding to pursue their dreams.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {scholarshipWinners.map((s, idx) => (
              <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (idx + 1) * 0.1 }}>
                <Card className="border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-6 mb-6">
                      <img src={s.avatar} alt={s.name} className="w-20 h-20 rounded-full object-cover ring-4 ring-secondary/10" />
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">{s.name}</h3>
                        <p className="text-muted-foreground font-medium">{s.award}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{s.story}</p>
                    <div className="flex items-center justify-between pt-5 border-t border-border/30">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-1">
                          <div className="w-3 h-3 rounded-full bg-gold/80"></div>
                          <div className="w-3 h-3 rounded-full bg-gold/60"></div>
                          <div className="w-3 h-3 rounded-full bg-gold/40"></div>
                        </div>
                        <span className="text-sm font-medium text-foreground">{s.amount} Scholarship</span>
                      </div>
                      <div className="text-xs text-muted-foreground/60 font-mono">#{String(idx + 1).padStart(2, '0')}</div>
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

export default SuccessScholarships;
