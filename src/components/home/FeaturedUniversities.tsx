import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Star, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const universities = [
  {
    id: 1,
    name: "University of British Columbia",
    location: "Vancouver, Canada",
    rating: 4.8,
    programs: 300,
    image: "/img_1.png",
    featured: true,
  },
  {
    id: 2,
    name: "University of Edinburgh",
    location: "Edinburgh, UK",
    rating: 4.9,
    programs: 350,
    image: "/img_2.png",
    featured: true,
  },
  {
    id: 3,
    name: "University of Liverpool",
    location: "Liverpool, UK",
    rating: 4.7,
    programs: 280,
    image: "/img_3.png",
    featured: true,
  },
  {
    id: 4,
    name: "Simon Fraser University",
    location: "Burnaby, Canada",
    rating: 4.6,
    programs: 250,
    image: "/img_4.png",
    featured: true,
  },
  {
    id: 5,
    name: "Marwadi University",
    location: "Gujarat, India",
    rating: 4.5,
    programs: 200,
    image: "/img_5.png",
    featured: true,
  },
  {
    id: 6,
    name: "RK University",
    location: "Gujarat, India",
    rating: 4.5,
    programs: 180,
    image: "/img_6.png",
    featured: true,
  },
];

export const FeaturedUniversities = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
              Top Institutions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Featured Universities
            </h2>
          </div>
         
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni, index) => (
            <motion.div
              key={uni.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link
                to={`/universities/${uni.id}`}
                className="group block bg-card rounded-2xl border border-border overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={uni.image}
                    alt={uni.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {uni.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                      Featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {uni.name}
                  </h3>

                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <MapPin className="w-4 h-4" />
                    {uni.location}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-secondary fill-secondary" />
                      <span className="text-sm font-medium text-foreground">{uni.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <BookOpen className="w-4 h-4" />
                      {uni.programs} Programs
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
