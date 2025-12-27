import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, Globe, Users, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";
import Slider from "react-slick"; // Install: npm install react-slick slick-carousel
import "slick-carousel/slick/slick.css"; // Add this import for carousel styles
import "slick-carousel/slick/slick-theme.css";

const iconMap = [GraduationCap, Globe, Users, Award];

// Placeholder images for carousel (replace with your own URLs)
const carouselImages = [
  "/img_2.png",
  "/img_1.png",
  "/img_3.png",
  "https://thumbs.dreamstime.com/b/happy-students-throwing-graduation-hats-air-outdoors-185327335.jpg",
];

export const HeroSection = () => {
  const { content } = useContent();
  const hero = content.home.hero;

  // Carousel settings: auto-scroll left/right, infinite loop
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000, // Scroll every 3 seconds
    arrows: false, // Hide arrows for auto-scroll only
    fade: true, // Smooth fade transition
  };

  return (
    <section className="relative overflow-hidden bg-gradient-hero min-h-[90vh] flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl animate-pulse-slow" />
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
              <Link to="/services?tab=destinations">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-glow group w-full sm:w-auto">
                    Explore Destinations
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </Link>
              <Link to="/services?tab=how-it-works">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 hover:bg-primary/5">
                    How It Works
                  </Button>
                </motion.div>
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
                    whileHover={{ scale: 1.1 }} // Added hover animation for stats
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
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <Slider {...settings}>
                    {carouselImages.map((image, index) => (
                      <div key={index}>
                        <img
                          src={image}
                          alt={`Carousel image ${index + 1}`}
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      </div>
                    ))}
                  </Slider>
                </div>
              </div>

              <motion.div
                className="absolute -top-6 -left-6 bg-card rounded-2xl shadow-xl p-4 border border-border"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <span className="text-2xl">🇬🇧</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">UK Universities</div>
                    <div className="text-sm text-muted-foreground">150+ Institutions</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -right-4 bg-card rounded-2xl shadow-xl p-4 border border-border"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <span className="text-2xl">🇺🇸</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">USA Programs</div>
                    <div className="text-sm text-muted-foreground">200+ Courses</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};