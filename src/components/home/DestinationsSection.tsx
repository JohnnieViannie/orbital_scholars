import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const destinations = [
  {
    id: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    universities: 150,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&auto=format&fit=crop",
    color: "from-blue-500/20 to-red-500/10",
  },
  {
    id: "usa",
    name: "United States",
    flag: "🇺🇸",
    universities: 200,
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&auto=format&fit=crop",
    color: "from-red-500/20 to-blue-500/10",
  },
  {
    id: "china",
    name: "China",
    flag: "🇨🇳",
    universities: 100,
    image: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800&auto=format&fit=crop",
    color: "from-red-500/20 to-yellow-500/10",
  },
  {
    id: "canada",
    name: "Canada",
    flag: "🇨🇦",
    universities: 80,
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&auto=format&fit=crop",
    color: "from-red-500/20 to-white/10",
  },
];

export const DestinationsSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
            Popular Destinations
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Study in World-Class Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore top study destinations offering quality education, cultural experiences, and career opportunities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link
                to={`/destinations#${dest.id}`}
                className="group block relative overflow-hidden rounded-2xl h-80 bg-card border border-border shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${dest.image})` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${dest.color} via-transparent to-foreground/80`} />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-card/90 backdrop-blur-sm flex items-center justify-center text-3xl shadow-lg">
                    {dest.flag}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-background mb-1">{dest.name}</h3>
                    <p className="text-background/80 text-sm">{dest.universities}+ Universities</p>
                    <div className="mt-4 flex items-center gap-2 text-secondary font-medium text-sm group-hover:gap-3 transition-all">
                      Explore Programs
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View All Destinations
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
