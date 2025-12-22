import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Search, Clock, GraduationCap, DollarSign, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useContent } from "@/contexts/ContentContext";

const Programs = () => {
  const { content } = useContent();
  const { heroTitle, heroSubtitle, programs } = content.programs;
  
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedCountry, setSelectedCountry] = useState("All");

  const types = ["All", ...new Set(programs.map(p => p.type))];
  const countries = ["All", ...new Set(programs.map(p => p.country))];

  const filteredPrograms = programs.filter((prog) => {
    const matchesSearch = prog.name.toLowerCase().includes(search.toLowerCase()) ||
      prog.university.toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedType === "All" || prog.type === selectedType;
    const matchesCountry = selectedCountry === "All" || prog.country === selectedCountry;
    return matchesSearch && matchesType && matchesCountry;
  });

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
              Academic <span className="text-gradient">Programs</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">{heroSubtitle}</p>

            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search programs or universities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 h-14 text-lg rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Type:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                  className={selectedType === type ? "bg-gradient-primary text-primary-foreground" : ""}
                >
                  {type}
                </Button>
              ))}
            </div>
            <div className="hidden md:block w-px h-6 bg-border" />
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="font-medium">Country:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {countries.map((country) => (
                <Button
                  key={country}
                  variant={selectedCountry === country ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCountry(country)}
                  className={selectedCountry === country ? "bg-gradient-gold text-secondary-foreground" : ""}
                >
                  {country}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredPrograms.map((prog, index) => (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  to={`/programs/${prog.id}`}
                  className="group block bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          {prog.type}
                        </span>
                        <span className="text-sm text-muted-foreground">{prog.country}</span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {prog.name}
                      </h3>
                      <p className="text-muted-foreground">{prog.university}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-5 h-5" />
                        <span className="text-sm">{prog.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="w-5 h-5" />
                        <span className="text-sm">{prog.tuition}</span>
                      </div>
                      <Button variant="outline" size="sm" className="hidden md:flex">
                        View Details
                      </Button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="text-center py-16">
              <GraduationCap className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">No programs found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Programs;
