import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useContent } from "@/contexts/ContentContext";

const ResourcesGuides = () => {
  const { content } = useContent();

  const handleDownloadGuide = (guideId: string, guideTitle: string) => {
    const link = document.createElement('a');
    const fileMap: Record<string, string> = {
      "application-process": "guide_1.pdf",
      "visa-requirements": "guide_2.pdf",
      "scholarship-guide": "guide_3.pdf",
      "pre-departure-checklist": "guide_4.pdf",
      "living-abroad-tips": "guide_5.pdf",
      "academic-success": "guide_6.pdf",
    };
    const fileName = fileMap[guideId] || `${guideId}.pdf`;
    link.href = `/${fileName}`;
    link.download = `${guideTitle.replace(/\s+/g, '-').toLowerCase()}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Study Abroad Guides</h1>
            <p className="text-xl text-muted-foreground">Comprehensive guides to help you navigate every step.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-accent/60"></div>
              <Badge className="bg-accent/10 text-accent border-accent/20">Guides</Badge>
              <div className="w-3 h-3 rounded-full bg-accent/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Downloadable Guides</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Practical resources prepared for your success.</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="space-y-4">
              {(content?.resources?.guides || []).map((guide, index) => (
                <motion.div key={guide.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <div className="border border-border/50 rounded-2xl bg-card px-6 py-6 hover:border-accent/30 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-6 flex-1">
                      <div className="relative">
                        <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                          <div className="w-8 h-8 rounded-full bg-accent border border-accent/30 flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-white"></div>
                          </div>
                        </div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent/30"></div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <div className="w-8 h-1 bg-gradient-to-r from-accent to-accent/60 rounded-full"></div>
                          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Guide #{String(index + 1).padStart(2, '0')}</span>
                        </div>
                        <h3 className="text-lg font-bold text-foreground mb-1">{guide.title}</h3>
                        <p className="text-sm text-muted-foreground">{guide.description}</p>
                      </div>
                    </div>
                    <Button onClick={() => handleDownloadGuide(guide.id, guide.title)} className="bg-accent text-white hover:bg-accent/90">Download</Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ResourcesGuides;
