import { useState, useEffect, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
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

  // Refs for scrolling to sections
  const advisorRef = useRef<HTMLDivElement>(null);
  const agentRef = useRef<HTMLDivElement>(null);
  const scheduleRef = useRef<HTMLDivElement>(null);
  const officeRef = useRef<HTMLDivElement>(null);

  // Scroll to section when route changes
  useEffect(() => {
    const scrollToSection = () => {
      let targetRef: React.RefObject<HTMLDivElement> | null = null;

      switch (section) {
        case "advisor":
          targetRef = advisorRef;
          break;
        case "agent":
          targetRef = agentRef;
          break;
        case "schedule":
          targetRef = scheduleRef;
          break;
        case "office":
          targetRef = officeRef;
          break;
        default:
          // For "contact" page, scroll to top
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
      }

      if (targetRef?.current) {
        setTimeout(() => {
          targetRef?.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest"
          });
        }, 100);
      }
    };

    scrollToSection();
  }, [section]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    formType: "student", // student or institution
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update form type based on user selection
  const handleFormTypeChange = (type: string) => {
    setFormData({ ...formData, formType: type });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = {
        type: "contact", // This tells PHP which form type to process
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        formType: formData.formType, // student or institution
        timestamp: new Date().toISOString()
      };

      // Send POST request to PHP backend
      const response = await fetch('https:/orbitscholars.com/server/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formDataToSend)
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Message Sent!",
          description: result.message || "We'll get back to you within 24 hours.",
        });

        // Reset form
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
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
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
              Contact <span className="text-gradient">Us</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Get in touch for personalized guidance, partnerships, or general inquiries
            </p>
          </motion.div>
        </div>
      </section>

      {/* All Contact Sections - Always Visible */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Advisor Section */}
          <div ref={advisorRef} id="advisor" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  Talk to an Advisor
                </Badge>
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Pricing Structure</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We provide expert guidance for students aspiring to study locally and internationally.
                Our transparent and competitive pricing ensures that you receive <strong>premium consultation services at affordable rates</strong>.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {content.contact.advisorServices?.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <CardContent className="p-8">
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-3xl font-bold text-primary">
                            UGX {service.priceUGX.toLocaleString()}
                          </span>
                          <span className="text-muted-foreground">/</span>
                          <span className="text-xl font-semibold text-muted-foreground">
                            ${service.priceUSD}
                          </span>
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

                      <Button
                        className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 group"
                        onClick={() => {
                          const formSection = document.getElementById('contact-form');
                          if (formSection) {
                            formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                      >
                        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center mr-3">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-foreground mb-8 text-center">What's More? We Can Help You Succeed</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Trusted Experts", desc: "Are you looking for trusted experts who are ready to get your application done." },
                  { title: "Extreme Security", desc: "Secure and most educational agency helping hundreds of students achieve their career in top Universities." },
                  { title: "Regular Updates", desc: "Apply today and wait for updates on your application status. Our caring team will keep you updated via email." },
                  { title: "Notification Alerts", desc: "Get regular updates on admissions, partial and fully funded scholarships. Check our blog regularly for news." },
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <Card className="h-full border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                      <CardContent className="p-6 text-center">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <div className="w-6 h-6 rounded-full bg-primary border border-primary/30 flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-white"></div>
                          </div>
                        </div>
                        <h4 className="font-bold text-foreground mb-2">{benefit.title}</h4>
                        <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Pro Tips Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-8 border border-primary/20"
            >
              <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
                Unlock Pro Tips to Make Your Application Stand Out!
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { title: "Speedy Process", desc: "We ensure a fast and efficient application process" },
                  { title: "Perfect Plan", desc: "Well-structured and personalized plan to guide you through every step" },
                  { title: "Safe and Secure", desc: "Safety and confidentiality of your personal information and application documents" },
                  { title: "Affordable", desc: "High-quality services at budget-friendly rates to make studying abroad accessible to everyone" },
                ].map((tip, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <div className="w-6 h-6 rounded-full bg-primary/60 border border-primary/30 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-white"></div>
                      </div>
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">{tip.title}</h4>
                    <p className="text-sm text-muted-foreground">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Agent/Institution Section */}
          <div ref={agentRef} id="agent" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
                <Badge className="bg-secondary/10 text-secondary border-secondary/20">
                  Agent / Institution
                </Badge>
                <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Partner With Us</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Are you an education agent or institution looking to partner with us?
                We'd love to hear from you. Fill out the form below to get started.
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <Card className="border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-secondary border border-secondary/30 flex items-center justify-center">
                          <div className="w-4 h-4 rounded-full bg-white"></div>
                        </div>
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary/30"></div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-2">Agent / Institution</h2>
                      <p className="text-muted-foreground">Partner with us to expand your reach</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-foreground mb-4">Why Partner With Us?</h3>
                      {[
                        "Access to qualified student applicants",
                        "Comprehensive student support services",
                        "Transparent partnership terms",
                        "Regular updates and communication",
                        "Marketing and promotional support",
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-secondary"></div>
                          <span className="text-sm text-foreground">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-foreground mb-4">Partner Benefits</h3>
                      {[
                        "Commission-based partnerships",
                        "Dedicated account manager",
                        "Training and resources",
                        "Joint marketing opportunities",
                        "Priority support",
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-secondary"></div>
                          <span className="text-sm text-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Schedule Section */}
          <div ref={scheduleRef} id="schedule" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-accent/60"></div>
                <Badge className="bg-accent/10 text-accent border-accent/20">
                  Schedule a Session
                </Badge>
                <div className="w-3 h-3 rounded-full bg-accent/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Book a Consultation</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Schedule a one-on-one session with our advisors to discuss your study abroad plans.
                We'll help you find the best programs and guide you through the application process.
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <Card className="border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-accent border border-accent/30 flex items-center justify-center">
                          <div className="w-4 h-4 rounded-full bg-white"></div>
                        </div>
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent/30"></div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-2">Schedule a Session</h2>
                      <p className="text-muted-foreground">Book a consultation with our team</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-4">Session Options</h3>
                      {[
                        "30-minute introductory call",
                        "1-hour comprehensive consultation",
                        "Application review session",
                        "Visa preparation workshop",
                        "Scholarship strategy planning",
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 mb-3">
                          <div className="w-3 h-3 rounded-full bg-accent"></div>
                          <span className="text-sm text-foreground">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-4">How It Works</h3>
                      <div className="space-y-3">
                        {[
                          "Select your preferred session type",
                          "Choose a convenient time slot",
                          "Provide your contact information",
                          "Receive confirmation and preparation materials",
                          "Join your session with our expert",
                        ].map((step, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-xs font-bold text-accent">
                              {idx + 1}
                            </div>
                            <span className="text-sm text-foreground">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-border/30 text-center">
                    <Button
                      size="lg"
                      className="gap-3 group"
                      onClick={() => {
                        const formSection = document.getElementById('contact-form');
                        if (formSection) {
                          formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          // Pre-fill the subject for scheduling
                          setFormData({
                            ...formData,
                            subject: "Schedule a Consultation Session",
                            message: "I would like to schedule a consultation session. Please let me know about available time slots."
                          });
                        }
                      }}
                    >
                      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                      </div>
                      Book Your Session Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Office Section */}
          <div ref={officeRef} id="office" className="scroll-mt-20">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  Office / Contact Info
                </Badge>
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Get In Touch</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Reach out to us through any of these channels for assistance
              </p>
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
                            <p key={phone} className="text-muted-foreground">{phone}</p>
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
                              <a
                                key={whatsapp}
                                href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors block"
                              >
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
                            <a
                              key={email}
                              href={`mailto:${email}`}
                              className="text-muted-foreground hover:text-primary transition-colors block"
                            >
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
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Contact Info Sidebar */}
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
                    <div className="w-6 h-6 rounded-full bg-primary border border-primary/30 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  </div>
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
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                    <div className="w-6 h-6 rounded-full bg-secondary border border-secondary/30 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Phone</h4>
                    {contactInfo.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                        className="text-muted-foreground hover:text-primary transition-colors block"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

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
                        <a
                          key={whatsapp}
                          href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors block"
                        >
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
                    <h4 className="font-semibold text-foreground mb-2">Office</h4>
                    <p className="text-muted-foreground">{contactInfo.address}</p>
                    <p className="text-muted-foreground">{contactInfo.hours}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2"
              id="contact-form"
            >
              <div className="bg-card rounded-3xl p-8 border border-border shadow-lg">
                <h3 className="text-xl font-bold text-foreground mb-6">Send us a Message</h3>

                <div className="flex gap-4 mb-6">
                  <button
                    type="button"
                    onClick={() => handleFormTypeChange("student")}
                    className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border transition-all ${formData.formType === "student"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                      }`}
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <span className="font-medium">I'm a Student</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFormTypeChange("institution")}
                    className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border transition-all ${formData.formType === "institution"
                      ? "border-secondary bg-secondary/10 text-secondary"
                      : "border-border text-muted-foreground hover:border-secondary/50"
                      }`}
                  >
                    <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-secondary"></div>
                    </div>
                    <span className="font-medium">I'm an Institution</span>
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
                    className={`w-full gap-3 hover:opacity-90 text-primary-foreground ${formData.formType === "student" ? "bg-gradient-primary" : "bg-gradient-gold"
                      }`}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                        Send Message
                      </>
                    )}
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

export default Contact;