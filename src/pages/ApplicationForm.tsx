import { useState, useEffect, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useContent } from "@/contexts/ContentContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ApplicationForm = () => {
  const { toast } = useToast();
  const { content } = useContent();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    program: "",
    educationLevel: "",
    additionalInfo: "",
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
      let formDataToSend: any;

      if (formData.formType === "student") {
        // Student application
        formDataToSend = {
          type: "apply",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          country: formData.country,
          program: formData.program,
          educationLevel: formData.educationLevel,
          additionalInfo: formData.additionalInfo,
          timestamp: new Date().toISOString()
        };
      } else {
        // Institution/Partner inquiry
        formDataToSend = {
          type: "partner",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          formType: formData.formType,
          timestamp: new Date().toISOString()
        };
      }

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
          title: formData.formType === "student" ? "Application Submitted!" : "Partnership Inquiry Sent!",
          description: result.message || (formData.formType === "student" ? "We'll review your application and contact you soon." : "We'll review your partnership inquiry and contact you soon."),
        });

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          country: "",
          program: "",
          educationLevel: "",
          additionalInfo: "",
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
        description: "Failed to submit. Please try again.",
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Start Your <span className="text-gradient">Application</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Fill out the form below to begin your journey with Orbit Scholars.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="border-border/50 shadow-xl">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">Application Form</Badge>
                    <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {formData.formType === "student" ? "Start Your Application" : "Partner With Us"}
                  </h2>
                  <p className="text-muted-foreground">
                    {formData.formType === "student"
                      ? "Fill out the form below to begin your journey with Orbit Scholars."
                      : "Tell us about your partnership interests and we'll get back to you."
                    }
                  </p>
                </div>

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
                      <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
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
                      <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Your phone number"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    {formData.formType === "student" ? (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Country *</label>
                        <Input
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          placeholder="Your country"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                        <Input
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="Partnership inquiry"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    )}
                  </div>

                  {formData.formType === "student" ? (
                    <>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Program of Interest *</label>
                          <Select value={formData.program} onValueChange={(value) => setFormData({ ...formData, program: value })}>
                            <SelectTrigger disabled={isSubmitting}>
                              <SelectValue placeholder="Select a program" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="undergraduate">Undergraduate</SelectItem>
                              <SelectItem value="graduate">Graduate</SelectItem>
                              <SelectItem value="phd">PhD</SelectItem>
                              <SelectItem value="certificate">Certificate Program</SelectItem>
                              <SelectItem value="language">Language Course</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Current Education Level *</label>
                          <Select value={formData.educationLevel} onValueChange={(value) => setFormData({ ...formData, educationLevel: value })}>
                            <SelectTrigger disabled={isSubmitting}>
                              <SelectValue placeholder="Select education level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="high-school">High School</SelectItem>
                              <SelectItem value="associate">Associate Degree</SelectItem>
                              <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                              <SelectItem value="master">Master's Degree</SelectItem>
                              <SelectItem value="phd">PhD</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Additional Information</label>
                        <Textarea
                          value={formData.additionalInfo}
                          onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                          placeholder="Tell us about your goals, preferred destinations, or any specific requirements..."
                          rows={4}
                          disabled={isSubmitting}
                        />
                      </div>
                    </>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                      <Textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your partnership interests..."
                        rows={5}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  )}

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
                        Submitting...
                      </>
                    ) : (
                      <>
                        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                        {formData.formType === "student" ? "Submit Application" : "Send Partnership Inquiry"}
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to our privacy policy and consent to be contacted.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ApplicationForm;