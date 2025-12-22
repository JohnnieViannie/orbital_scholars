import { motion } from "framer-motion";
import { Search, FileCheck, MessageCircle, Plane } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Explore Programs",
    description: "Browse through hundreds of universities and programs across multiple countries to find your perfect match.",
  },
  {
    icon: FileCheck,
    title: "Submit Application",
    description: "Complete your profile and submit your application with all required documents through our streamlined process.",
  },
  {
    icon: MessageCircle,
    title: "Get Guidance",
    description: "Receive personalized support from our advisors and direct communication with institutions.",
  },
  {
    icon: Plane,
    title: "Start Your Journey",
    description: "Get your acceptance letter, prepare your visa, and embark on your international education adventure.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="py-24 bg-sage">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to begin your international education journey with Lane Technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
              )}

              <div className="bg-card rounded-2xl p-8 border border-border shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 relative">
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-lg">
                  {index + 1}
                </div>

                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
