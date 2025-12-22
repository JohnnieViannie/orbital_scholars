import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Star, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const universities = [
  {
    id: 1,
    name: "University of Oxford",
    location: "Oxford, UK",
    rating: 4.9,
    programs: 350,
    image: "https://images.unsplash.com/photo-1580491934455-4e1fe4e3f7ce?w=600&auto=format&fit=crop",
    featured: true,
  },
  {
    id: 2,
    name: "Harvard University",
    location: "Cambridge, USA",
    rating: 4.9,
    programs: 400,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop",
    featured: true,
  },
  {
    id: 3,
    name: "Tsinghua University",
    location: "Beijing, China",
    rating: 4.8,
    programs: 280,
    image: "https://images.unsplash.com/photo-1583949475909-1cd7f4aa3d05?w=600&auto=format&fit=crop",
    featured: false,
  },
  {
    id: 4,
    name: "University of Toronto",
    location: "Toronto, Canada",
    rating: 4.7,
    programs: 320,
    image: "https://images.unsplash.com/photo-1569098644584-210bcd375b59?w=600&auto=format&fit=crop",
    featured: false,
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
          <Link to="/universities">
            <Button variant="outline" className="group">
              View All Universities
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
