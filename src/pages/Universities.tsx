import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Search, MapPin, Star, BookOpen, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const universities = [
  { id: 1, name: "University of Oxford", location: "Oxford, UK", country: "UK", rating: 4.9, programs: 350, image: "https://images.unsplash.com/photo-1580491934455-4e1fe4e3f7ce?w=600", featured: true },
  { id: 2, name: "Harvard University", location: "Cambridge, USA", country: "USA", rating: 4.9, programs: 400, image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600", featured: true },
  { id: 3, name: "Tsinghua University", location: "Beijing, China", country: "China", rating: 4.8, programs: 280, image: "https://images.unsplash.com/photo-1583949475909-1cd7f4aa3d05?w=600", featured: false },
  { id: 4, name: "University of Toronto", location: "Toronto, Canada", country: "Canada", rating: 4.7, programs: 320, image: "https://images.unsplash.com/photo-1569098644584-210bcd375b59?w=600", featured: false },
  { id: 5, name: "Imperial College London", location: "London, UK", country: "UK", rating: 4.8, programs: 200, image: "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?w=600", featured: true },
  { id: 6, name: "MIT", location: "Boston, USA", country: "USA", rating: 4.9, programs: 300, image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=600", featured: true },
  { id: 7, name: "Peking University", location: "Beijing, China", country: "China", rating: 4.7, programs: 250, image: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600", featured: false },
  { id: 8, name: "University of Cambridge", location: "Cambridge, UK", country: "UK", rating: 4.9, programs: 340, image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=600", featured: true },
];

const countries = ["All", "UK", "USA", "China", "Canada"];

const Universities = () => {
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");

  const filteredUniversities = universities.filter((uni) => {
    const matchesSearch = uni.name.toLowerCase().includes(search.toLowerCase()) ||
      uni.location.toLowerCase().includes(search.toLowerCase());
    const matchesCountry = selectedCountry === "All" || uni.country === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  return (
    <Layout>
      {/* Hero */}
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
              Partner <span className="text-gradient">Universities</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Explore our network of world-class universities and find your perfect match.
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search universities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 h-14 text-lg rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters & Listings */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {countries.map((country) => (
                <Button
                  key={country}
                  variant={selectedCountry === country ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCountry(country)}
                  className={selectedCountry === country ? "bg-gradient-primary text-primary-foreground" : ""}
                >
                  {country}
                </Button>
              ))}
            </div>
            <div className="ml-auto text-muted-foreground text-sm">
              {filteredUniversities.length} universities found
            </div>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredUniversities.map((uni, index) => (
              <motion.div
                key={uni.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  to={`/universities/${uni.id}`}
                  className="group block bg-card rounded-2xl border border-border overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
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
    </Layout>
  );
};

export default Universities;
