import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const CTASection = () => {
  return (
    <section className="relative py-28 bg-foreground overflow-hidden">
      {/* Subtle ambient shapes (flat, no gradients) */}
      <div className="absolute inset-0">
        <div className="absolute top-[-140px] left-1/3 w-[420px] h-[420px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-[-140px] right-1/3 w-[420px] h-[420px] rounded-full " />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-background mb-6">
            Ready to take the next step?
          </h2>
          <p className="text-lg text-background/70">
            Orbit helps students and institutions move forward with clarity,
            trust, and global reach.
          </p>
        </motion.div>

        {/* CTA Cards */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Students */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-3xl p-10 border border-border/70 hover:border-primary/60 transition"
          >
            <p className="text-sm font-semibold text-primary mb-3">
              For Students
            </p>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Study abroad with confidence
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Access personalised guidance, verified programs, and structured
              support throughout your international education journey.
            </p>

            <Link to="/application-form">
              <Button
                variant="default"
                className="w-full py-6 text-base font-semibold"
              > 
              Explore programs
              </Button>
            </Link>
          </motion.div>

          {/* Institutions */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card rounded-3xl p-10 border border-border/70 hover:border-secondary/60 transition"
          >
            <p className="text-sm font-semibold text-secondary mb-3">
              For Institutions
            </p>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Reach Africa’s next generation
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Partner with Orbit to connect with motivated African students
              seeking world-class education opportunities.
            </p>

            <Link to="/application-form">
              <Button
                variant="secondary"
                className="w-full py-6 text-base font-semibold"
              >
                Partner with us
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
