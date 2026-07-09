import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactAdvisor = () => {
  const { content } = useContent();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    program: "",
    educationLevel: "",
    additionalInfo: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = {
        type: "apply",
        ...formData,
        timestamp: new Date().toISOString()
      };

      const response = await fetch('https://orbitscholars.com/server/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formDataToSend)
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Application Submitted!",
          description: result.message || "We'll review your application and contact you soon.",
        });

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          country: "",
          program: "",
          educationLevel: "",
          additionalInfo: ""
        });
      } else {
        toast({
          title: "Submission Failed",
          description: result.message || "Please try again later.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Talk to an Advisor</h1>
            <p className="text-xl text-muted-foreground">Our transparent and competitive pricing ensures premium consultation at affordable rates.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              <Badge className="bg-primary/10 text-primary border-primary/20">Advisor Services</Badge>
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Pricing Structure</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We provide expert guidance for students aspiring to study locally and internationally.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {content.contact.advisorServices?.map((service, index) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-3xl font-bold text-primary">UGX {service.priceUGX.toLocaleString()}</span>
                        <span className="text-muted-foreground">/</span>
                        <span className="text-xl font-semibold text-muted-foreground">${service.priceUSD}</span>
                      </div>
                      {service.duration && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                          <div className="w-3 h-3 rounded-full bg-primary/30"></div>
                          {service.duration}
                        </div>
                      )}
                      <p className="text-muted-foreground mb-6">{service.description}</p>
                    </div>

                    {service.features && service.features.length > 0 && (
                      <div className="mb-6">
                        <ul className="space-y-3">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                <div className="w-2 h-2 rounded-full bg-primary"></div>
                              </div>
                              <span className="text-sm text-foreground leading-relaxed">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <Link to="/application-form" className="w-full">
                      <Button className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 group">
                        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center mr-3">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                        Apply Now
                      </Button>
                    </Link>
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

export default ContactAdvisor;
