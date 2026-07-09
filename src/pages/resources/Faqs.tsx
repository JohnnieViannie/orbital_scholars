import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useContent } from "@/contexts/ContentContext";

const ResourcesFaqs = () => {
  const { content } = useContent();

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-muted-foreground">Find answers to common questions about our services and process.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              <Badge className="bg-primary/10 text-primary border-primary/20">FAQs</Badge>
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Questions & Answers</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">We’ve compiled the most asked questions from students and partners.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {(content?.howItWorks?.faqs || []).map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="border border-border/50 rounded-xl bg-card px-6 mb-4 hover:border-primary/30 transition-colors">
                  <AccordionTrigger className="text-lg font-medium text-foreground hover:text-primary py-6 hover:no-underline">
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <div className="w-5 h-5 rounded-full bg-primary border border-primary/30"></div>
                      </div>
                      <span className="flex-1">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 pl-14 leading-relaxed">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ResourcesFaqs;
