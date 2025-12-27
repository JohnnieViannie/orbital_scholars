import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle, Building2, Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useContent } from "@/contexts/ContentContext";
import { useLocation } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Contact = () => {
  const { toast } = useToast();
  const { content } = useContent();
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "contact";
  const { heroTitle, heroSubtitle, getInTouchTitle, getInTouchText, contactInfo } = content.contact;
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    type: "student",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", subject: "", message: "", type: "student" });
  };

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {section === "contact" ? (
                <>Contact <span className="text-gradient">Us</span></>
              ) : section === "advisor" ? (
                <>Talk to an <span className="text-gradient">Advisor</span></>
              ) : section === "agent" ? (
                <>Agent / <span className="text-gradient">Institution</span></>
              ) : section === "schedule" ? (
                <>Schedule a <span className="text-gradient">Session</span></>
              ) : (
                <>Office / <span className="text-gradient">Contact Info</span></>
              )}
            </h1>
            <p className="text-xl text-muted-foreground">
              {section === "contact" 
                ? heroSubtitle 
                : section === "advisor"
                ? "Get personalized guidance from our expert advisors"
                : section === "agent"
                ? "Partner with us as an agent or institution"
                : section === "schedule"
                ? "Book a consultation session with our team"
                : "Get in touch with us through our office, WhatsApp, or email"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section-specific content */}
      {section === "advisor" && (
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <MessageSquare className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">Talk to an Advisor</h2>
                      <p className="text-muted-foreground">Get expert guidance on your study abroad journey</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Our advisors are here to help you navigate the study abroad process. 
                    Fill out the form below and we'll connect you with an expert advisor.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {section === "agent" && (
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-secondary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">Agent / Institution</h2>
                      <p className="text-muted-foreground">Partner with us to expand your reach</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Are you an education agent or institution looking to partner with us? 
                    We'd love to hear from you. Fill out the form below to get started.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {section === "schedule" && (
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Calendar className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">Schedule a Session</h2>
                      <p className="text-muted-foreground">Book a consultation with our team</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Schedule a one-on-one session with our advisors to discuss your study abroad plans. 
                    We'll help you find the best programs and guide you through the application process.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {section === "office" && (
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-border/50">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Office Information</h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Office Address</h4>
                        <p className="text-muted-foreground">{contactInfo.address}</p>
                        <p className="text-muted-foreground">{contactInfo.hours}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Phone / WhatsApp</h4>
                        {contactInfo.phones.map((phone) => (
                          <p key={phone} className="text-muted-foreground">{phone}</p>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Email</h4>
                        {contactInfo.emails.map((email) => (
                          <p key={email} className="text-muted-foreground">{email}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">{getInTouchTitle}</h2>
              <p className="text-muted-foreground mb-8">{getInTouchText}</p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    {contactInfo.emails.map((email) => (
                      <p key={email} className="text-muted-foreground">{email}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                    {contactInfo.phones.map((phone) => (
                      <p key={phone} className="text-muted-foreground">{phone}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Office</h4>
                    <p className="text-muted-foreground">{contactInfo.address}</p>
                    <p className="text-muted-foreground">{contactInfo.hours}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <div className="bg-card rounded-3xl p-8 border border-border shadow-lg">
                <h3 className="text-xl font-bold text-foreground mb-6">Send us a Message</h3>

                <div className="flex gap-4 mb-6">
                  <button
                    onClick={() => setFormData({ ...formData, type: "student" })}
                    className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border transition-all ${
                      formData.type === "student"
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-medium">I'm a Student</span>
                  </button>
                  <button
                    onClick={() => setFormData({ ...formData, type: "institution" })}
                    className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border transition-all ${
                      formData.type === "institution"
                        ? "border-secondary bg-secondary/10 text-secondary"
                        : "border-border text-muted-foreground hover:border-secondary/50"
                    }`}
                  >
                    <Building2 className="w-5 h-5" />
                    <span className="font-medium">I'm an Institution</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                    <Input
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="How can we help?"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us more about your inquiry..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className={`w-full ${formData.type === "student" ? "bg-gradient-primary" : "bg-gradient-gold"} hover:opacity-90 text-primary-foreground`}
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
