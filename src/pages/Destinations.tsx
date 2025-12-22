import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Clock, DollarSign, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const destinations = [
  {
    id: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    universities: 150,
    popularCourses: ["Business", "Engineering", "Medicine", "Law"],
    requirements: ["IELTS 6.0+", "Academic transcripts", "Personal statement"],
    avgTuition: "$15,000 - $35,000/year",
    studyDuration: "3-4 years (Bachelor's), 1-2 years (Master's)",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&auto=format&fit=crop",
    description: "The UK offers world-renowned education with centuries of academic excellence. Home to Oxford, Cambridge, and many Russell Group universities.",
  },
  {
    id: "usa",
    name: "United States",
    flag: "🇺🇸",
    universities: 200,
    popularCourses: ["Computer Science", "Business", "Engineering", "Arts"],
    requirements: ["TOEFL/IELTS", "SAT/GRE", "Letters of recommendation"],
    avgTuition: "$20,000 - $55,000/year",
    studyDuration: "4 years (Bachelor's), 2 years (Master's)",
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=1200&auto=format&fit=crop",
    description: "The USA leads in research and innovation with the Ivy League and top state universities offering diverse programs and opportunities.",
  },
  {
    id: "china",
    name: "China",
    flag: "🇨🇳",
    universities: 100,
    popularCourses: ["Engineering", "Medicine", "Business", "Chinese Language"],
    requirements: ["HSK for Chinese programs", "Academic transcripts", "Health certificate"],
    avgTuition: "$3,000 - $10,000/year",
    studyDuration: "4 years (Bachelor's), 2-3 years (Master's)",
    image: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1200&auto=format&fit=crop",
    description: "China offers affordable quality education with growing global recognition. Many programs taught in English with scholarship opportunities.",
  },
  {
    id: "canada",
    name: "Canada",
    flag: "🇨🇦",
    universities: 80,
    popularCourses: ["Technology", "Healthcare", "Business", "Environmental Science"],
    requirements: ["IELTS 6.5+", "Academic transcripts", "Study permit"],
    avgTuition: "$15,000 - $30,000/year",
    studyDuration: "4 years (Bachelor's), 1-2 years (Master's)",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1200&auto=format&fit=crop",
    description: "Canada combines excellent education with post-study work opportunities and a pathway to permanent residency.",
  },
];

const Destinations = () => {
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
              Study <span className="text-gradient">Destinations</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore our partner countries and find your perfect study destination.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {destinations.map((dest, index) => (
              <motion.div
                key={dest.id}
                id={dest.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-80 lg:h-[450px] object-cover"
                    />
                    <div className="absolute top-6 left-6 flex items-center gap-3 bg-card/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                      <span className="text-4xl">{dest.flag}</span>
                      <div>
                        <div className="font-bold text-foreground">{dest.name}</div>
                        <div className="text-sm text-muted-foreground">{dest.universities}+ Universities</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="text-3xl font-bold text-foreground mb-4">Study in {dest.name}</h2>
                  <p className="text-lg text-muted-foreground mb-8">{dest.description}</p>

                  <div className="grid sm:grid-cols-2 gap-4 mb-8">
                    <div className="bg-card rounded-xl p-4 border border-border">
                      <div className="flex items-center gap-2 text-primary mb-2">
                        <DollarSign className="w-5 h-5" />
                        <span className="font-medium">Tuition Range</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{dest.avgTuition}</p>
                    </div>
                    <div className="bg-card rounded-xl p-4 border border-border">
                      <div className="flex items-center gap-2 text-primary mb-2">
                        <Clock className="w-5 h-5" />
                        <span className="font-medium">Duration</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{dest.studyDuration}</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-secondary" />
                      Popular Courses
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {dest.popularCourses.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-secondary" />
                      Requirements
                    </h4>
                    <ul className="space-y-2">
                      {dest.requirements.map((req) => (
                        <li key={req} className="flex items-center gap-2 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link to="/universities">
                    <Button className="bg-gradient-primary hover:opacity-90 text-primary-foreground">
                      View {dest.name} Universities
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Destinations;
