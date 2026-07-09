import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useContent } from "@/contexts/ContentContext";

const ContactForm = () => {
  const { toast } = useToast();
  const { content } = useContent();
  const { getInTouchTitle, getInTouchText, contactInfo } = content.contact;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    formType: "student",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormTypeChange = (type: string) => {
    setFormData({ ...formData, formType: type });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = {
        type: "contact",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        formType: formData.formType,
        timestamp: new Date().toISOString(),
      };

      const response = await fetch("https:/orbitscholars.com/server/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formDataToSend),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Message Sent!",
          description: result.message || "We'll get back to you within 24 hours.",
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          formType: "student",
        });
      } else {
        toast({
          title: "Submission Failed",
          description: result.message || "Please try again later.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Contact Form</h1>
            <p className="text-xl text-muted-foreground">Send us a message and we’ll get back to you.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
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
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Email</h4>
                  {contactInfo.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="text-muted-foreground hover:text-primary transition-colors block"
                    >
                      {email}
                    </a>
                  ))}
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Phone</h4>
                  {contactInfo.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                      className="text-muted-foreground hover:text-primary transition-colors block"
                    >
                      {phone}
                    </a>
                  ))}
                </div>

                {contactInfo.whatsapp && contactInfo.whatsapp.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">WhatsApp</h4>
                    {contactInfo.whatsapp.map((whatsapp) => (
                      <a
                        key={whatsapp}
                        href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors block"
                      >
                        {whatsapp}
                      </a>
                    ))}
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Office</h4>
                  <p className="text-muted-foreground">{contactInfo.address}</p>
                  <p className="text-muted-foreground">{contactInfo.hours}</p>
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
                    type="button"
                    onClick={() => handleFormTypeChange("student")}
                    className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border transition-all ${
                      formData.formType === "student"
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                    disabled={isSubmitting}
                  >
                    <span className="font-medium">I&apos;m a Student</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFormTypeChange("institution")}
                    className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border transition-all ${
                      formData.formType === "institution"
                        ? "border-secondary bg-secondary/10 text-secondary"
                        : "border-border text-muted-foreground hover:border-secondary/50"
                    }`}
                    disabled={isSubmitting}
                  >
                    <span className="font-medium">I&apos;m an Institution</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Your phone number"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                      <Input
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="How can we help?"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us more about your inquiry..."
                      rows={5}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className={`w-full hover:opacity-90 text-primary-foreground ${
                      formData.formType === "student" ? "bg-gradient-primary" : "bg-gradient-gold"
                    }`}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to our privacy policy and consent to be contacted.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactForm;
