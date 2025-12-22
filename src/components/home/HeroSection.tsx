import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, Globe, Users, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";

const iconMap = [GraduationCap, Globe, Users, Award];

export const HeroSection = () => {
  const { content } = useContent();
  const hero = content.home.hero;

  return (
    <section className="relative overflow-hidden bg-gradient-hero min-h-[90vh] flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {hero.badge}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              {hero.title}
              <span className="text-gradient block">{hero.titleHighlight}</span>
              Education Journey
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              {hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/destinations">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-glow group w-full sm:w-auto">
                  Explore Destinations
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 hover:bg-primary/5">
                  How It Works
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-12 border-t border-border">
              {hero.stats.map((stat, index) => {
                const Icon = iconMap[index] || GraduationCap;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    className="text-center lg:text-left"
                  >
                    <Icon className="w-6 h-6 text-secondary mb-2 mx-auto lg:mx-0" />
                    <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="bg-card rounded-3xl shadow-2xl shadow-primary/10 p-8 border border-border">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-sage to-primary/10 flex items-center justify-center overflow-hidden">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center animate-float">
                      <GraduationCap className="w-12 h-12 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Start Your Journey</h3>
                    <p className="text-muted-foreground">Discover opportunities worldwide</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -left-6 bg-card rounded-2xl shadow-xl p-4 border border-border animate-float" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <span className="text-2xl">🇬🇧</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">UK Universities</div>
                    <div className="text-sm text-muted-foreground">150+ Institutions</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-card rounded-2xl shadow-xl p-4 border border-border animate-float" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <span className="text-2xl">🇺🇸</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">USA Programs</div>
                    <div className="text-sm text-muted-foreground">200+ Courses</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
