import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AcademicPrograms = () => {
  const academicPrograms = [
    {
      id: 1,
      name: "Medical, Health & Life Sciences",
      type: "Healthcare",
      description:
        "Comprehensive programs in healthcare and life sciences including Pharmacy, Nursing, Physiotherapy, Paramedical Sciences, and Public Health.",
      fields:
        "Pharmacy, Nursing & Physiotherapy, Paramedical & Allied Health Sciences, Public Health & Community Medicine",
      programs: "D.Pharm, B.Pharm, M.Pharm, PhD, BSc Nursing, MSc Nursing, Bachelor of Physiotherapy, BSc Public Health, MPH",
    },
    {
      id: 2,
      name: "Engineering & Technology",
      type: "Engineering",
      description:
        "Cutting-edge engineering programs across multiple disciplines including Aeronautical, Civil, Mechanical, Chemical, Petroleum, Robotics, and IT.",
      fields: "Aeronautical, Civil, Mechanical, Chemical, Petroleum, Robotics, Mechatronics, Food Technology, IT, CSE",
      programs: "B.Tech, M.Tech, Diploma, PhD, MSc Data Science, MSc AI, MSc Robotics",
    },
    {
      id: 3,
      name: "Business & Management",
      type: "Business",
      description: "Leadership and management programs designed for the global marketplace with various specializations.",
      fields: "Business Administration, Management, Entrepreneurship, International Business",
      programs: "BBA, MBA (Finance, Marketing, HR, Digital Marketing), PhD in Management",
    },
    {
      id: 4,
      name: "Computing & Information Technology",
      type: "Computing",
      description: "Programs in computing, software development, cybersecurity, and data analytics for the digital future.",
      fields: "Computer Science, Software Engineering, Cybersecurity, Data Analytics, Information Systems",
      programs: "BCA, BSc IT, MSc Computer Science, MSc Cybersecurity, MSc Software Engineering, PhD",
    },
    {
      id: 5,
      name: "Hotel, Tourism & Hospitality",
      type: "Hospitality",
      description: "Global hospitality, tourism, and service excellence programs for the growing hospitality industry.",
      fields: "Hotel Management, Tourism Management, Hospitality Management",
      programs:
        "Diploma in Hotel Management, Bachelor in Hotel Management, BSc Tourism, MSc Hospitality Management",
    },
    {
      id: 6,
      name: "Applied & Pure Sciences",
      type: "Sciences",
      description: "Scientific discovery and research programs across biological, environmental, and agricultural sciences.",
      fields: "Biochemistry, Biotechnology, Environmental Science, Genetics, Agriculture, Microbiology",
      programs: "BSc, MSc, PhD in various science disciplines",
    },
    {
      id: 7,
      name: "Arts, Humanities & Social Sciences",
      type: "Humanities",
      description: "Programs focusing on critical thinking, creativity, and global awareness across arts and social sciences.",
      fields: "Performing Arts, Psychology, Sociology, Political Science, Journalism, Social Work",
      programs: "BA, MA, MSW, PhD in Social Sciences and Media",
    },
    {
      id: 8,
      name: "Law",
      type: "Legal",
      description: "Comprehensive legal education programs covering various aspects of law and justice systems.",
      fields: "Corporate Law, International Law, Criminal Law, Human Rights",
      programs: "LL.B, Integrated Law, LL.M, PhD in Law",
    },
  ];

  return (
    <Layout>
      <section className="relative py-20 bg-gradient-to-b from-sage/30 to-background overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-8 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
              <Badge className="bg-primary/10 text-primary border-primary/20 text-sm font-medium">Academic Programs</Badge>
              <div className="w-8 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Explore Academic Programs <span className="text-primary">Across All Levels</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Unlock opportunities to study Diploma, Bachelor&apos;s, Master&apos;s, and PhD programs through Orbit Scholars&apos;
              global partner universities. With scholarships of up to 80%, students can pursue world-class education in
              diverse fields.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 max-w-6xl mx-auto">
            {academicPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30">
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <Badge variant="outline" className="text-xs border-border/60">
                            {program.type}
                          </Badge>
                          <Badge
                            variant="secondary"
                            className="text-xs bg-secondary/10 text-secondary border-secondary/20"
                          >
                            Multiple Levels Available
                          </Badge>
                          <Badge className="bg-gold/20 text-gold border-gold/30 text-xs">Scholarships Available</Badge>
                        </div>

                        <h3 className="text-xl font-bold text-foreground mb-3">{program.name}</h3>
                        <p className="text-muted-foreground mb-4 leading-relaxed">{program.description}</p>

                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm font-medium text-foreground mb-1">Main Fields:</h4>
                            <p className="text-sm text-muted-foreground">{program.fields}</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-foreground mb-1">Available Programs:</h4>
                            <p className="text-sm text-muted-foreground">{program.programs}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-primary/30"></div>
                          <div className="text-sm font-medium text-foreground">Diploma, Bachelor&apos;s, Master&apos;s, PhD</div>
                        </div>
                        <Link to="/contact">
                          <Button variant="outline" size="sm" className="gap-3 group">
                            <div className="w-5 h-5 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                              <div className="w-2 h-2 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors"></div>
                            </div>
                            Explore Programs
                          </Button>
                        </Link>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-border/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-primary/50"></div>
                          <span className="text-xs text-muted-foreground">Global partner universities</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-muted-foreground">80% scholarships available</span>
                          <div className="w-8 h-1 bg-gradient-to-r from-gold to-transparent rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AcademicPrograms;
