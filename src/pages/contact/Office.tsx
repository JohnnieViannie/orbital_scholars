import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useContent } from "@/contexts/ContentContext";

const ContactOffice = () => {
  const { content } = useContent();
  const { contactInfo } = content.contact;

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Office / Contact Info</h1>
            <p className="text-xl text-muted-foreground">Reach out through any of these channels for assistance.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              <Badge className="bg-primary/10 text-primary border-primary/20">Contact Details</Badge>
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Get In Touch</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">We're here to help you on your journey.</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Contact Information */}
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <div className="w-6 h-6 rounded-full bg-primary border border-primary/30 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Office Address</h4>
                        <p className="text-muted-foreground">{contactInfo.address}</p>
                        <p className="text-sm text-muted-foreground/80 mt-1">{contactInfo.hours}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <div className="w-6 h-6 rounded-full bg-primary border border-primary/30 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Phone</h4>
                        {contactInfo.phones.map((phone) => (
                          <a key={phone} href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="text-muted-foreground hover:text-primary transition-colors block">
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Email & WhatsApp */}
                  <div className="space-y-6">
                    {contactInfo.whatsapp && contactInfo.whatsapp.length > 0 && (
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
                          <div className="w-6 h-6 rounded-full bg-green-500 border border-green-500/30 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">WhatsApp</h4>
                          {contactInfo.whatsapp.map((whatsapp) => (
                            <a key={whatsapp} href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors block">
                              {whatsapp}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <div className="w-6 h-6 rounded-full bg-primary border border-primary/30 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Email</h4>
                        {contactInfo.emails.map((email) => (
                          <a key={email} href={`mailto:${email}`} className="text-muted-foreground hover:text-primary transition-colors block">
                            {email}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactOffice;
