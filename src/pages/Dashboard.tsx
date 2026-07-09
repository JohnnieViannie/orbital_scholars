import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  FileText, 
  Menu, 
  X,
  ChevronRight,
  Image,
  Edit3,
  Plus,
  Save,
  Trash2,
  GraduationCap,
  Home,
  Info,
  Phone,
  MapPin,
  Building2,
  BookOpen,
  HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useContent } from "@/contexts/ContentContext";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { content, updateContent, updateNestedContent } = useContent();
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Changes Saved!",
      description: "Your content has been updated successfully.",
    });
  };

  const handleImageUpload = (section: string, path: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string;
          updateNestedContent(section as any, path, imageUrl);
          toast({ title: "Image uploaded!", description: "The image has been updated." });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const stats = [
    { label: "Destinations", value: content.destinations.destinations.length, icon: MapPin },
    { label: "Universities", value: content.universities.universities.length, icon: Building2 },
    { label: "Programs", value: content.programs.programs.length, icon: BookOpen },
    { label: "FAQs", value: content.howItWorks.faqs.length, icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-20"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <Link to="/" className={`flex items-center gap-3 ${!sidebarOpen && "lg:justify-center"}`}>
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            {sidebarOpen && (
              <span className="font-bold text-foreground">Lane Admin</span>
            )}
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-4">
            Content Manager
          </div>
          {[
            { icon: Home, label: "Home Page" },
            { icon: Info, label: "About Page" },
            { icon: FileText, label: "Services" },
            { icon: Phone, label: "Contact Page" },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all cursor-pointer ${!sidebarOpen && "lg:justify-center lg:px-3"}`}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border">
          <div className="flex items-center justify-between px-6 h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-muted/50 lg:hidden"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-xl font-bold text-foreground">Content Manager</h1>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/" target="_blank">
                <Button variant="outline" size="sm">
                  View Site
                </Button>
              </Link>
              <Button size="sm" onClick={handleSave} className="bg-gradient-primary text-primary-foreground">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Content Tabs */}
          <Tabs defaultValue="home" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6 bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="home" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">
                <Home className="w-4 h-4 mr-2" />
                Home
              </TabsTrigger>
              <TabsTrigger value="about" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">
                <Info className="w-4 h-4 mr-2" />
                About
              </TabsTrigger>
              <TabsTrigger value="services" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">
                <FileText className="w-4 h-4 mr-2" />
                Services
              </TabsTrigger>
              <TabsTrigger value="contact" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg">
                <Phone className="w-4 h-4 mr-2" />
                Contact
              </TabsTrigger>
            </TabsList>

            {/* Home Tab */}
            <TabsContent value="home">
              <div className="grid gap-6">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Edit3 className="w-5 h-5 text-primary" />
                      Hero Section
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Badge Text</label>
                      <Input
                        value={content.home.hero.badge}
                        onChange={(e) => updateNestedContent('home', 'hero.badge', e.target.value)}
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Title</label>
                        <Input
                          value={content.home.hero.title}
                          onChange={(e) => updateNestedContent('home', 'hero.title', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Highlighted Word</label>
                        <Input
                          value={content.home.hero.titleHighlight}
                          onChange={(e) => updateNestedContent('home', 'hero.titleHighlight', e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Subtitle</label>
                      <Textarea
                        value={content.home.hero.subtitle}
                        onChange={(e) => updateNestedContent('home', 'hero.subtitle', e.target.value)}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>CTA Section</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Title</label>
                      <Input
                        value={content.home.ctaSection.title}
                        onChange={(e) => updateNestedContent('home', 'ctaSection.title', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Subtitle</label>
                      <Textarea
                        value={content.home.ctaSection.subtitle}
                        onChange={(e) => updateNestedContent('home', 'ctaSection.subtitle', e.target.value)}
                        rows={2}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* About Tab */}
            <TabsContent value="about">
              <div className="grid gap-6">
                {/* Hero & Who We Are */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Hero & Introduction</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Page Title</label>
                      <Input
                        value={content.about.heroTitle}
                        onChange={(e) => updateContent('about', { heroTitle: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Page Subtitle</label>
                      <Textarea
                        value={content.about.heroSubtitle}
                        onChange={(e) => updateContent('about', { heroSubtitle: e.target.value })}
                        rows={2}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Who We Are</label>
                      <Textarea
                        value={content.about.whoWeAre}
                        onChange={(e) => updateContent('about', { whoWeAre: e.target.value })}
                        rows={4}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Mission & Vision */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Mission & Vision</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Mission</label>
                      <Textarea
                        value={content.about.missionText}
                        onChange={(e) => updateContent('about', { missionText: e.target.value })}
                        rows={3}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Vision</label>
                      <Textarea
                        value={content.about.visionText}
                        onChange={(e) => updateContent('about', { visionText: e.target.value })}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Our Story & Approach */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Our Story & Approach</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Our Story</label>
                      <Textarea
                        value={content.about.ourStory}
                        onChange={(e) => updateContent('about', { ourStory: e.target.value })}
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Our Approach</label>
                      <Textarea
                        value={content.about.ourApproach}
                        onChange={(e) => updateContent('about', { ourApproach: e.target.value })}
                        rows={4}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Core Programs */}
                <Card className="border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Core Programs</CardTitle>
                    <Button
                      size="sm"
                      onClick={() => {
                        const newProgram = {
                          title: "New Program",
                          description: "Program description",
                          icon: "BookOpen",
                        };
                        updateContent('about', {
                          corePrograms: [...content.about.corePrograms, newProgram],
                        });
                      }}
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {content.about.corePrograms.map((program, index) => (
                      <div key={index} className="p-4 rounded-xl border border-border/50 space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{program.icon}</Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => {
                              updateContent('about', {
                                corePrograms: content.about.corePrograms.filter((_, i) => i !== index),
                              });
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <Input
                          placeholder="Program Title"
                          value={program.title}
                          onChange={(e) => {
                            const updated = [...content.about.corePrograms];
                            updated[index] = { ...updated[index], title: e.target.value };
                            updateContent('about', { corePrograms: updated });
                          }}
                        />
                        <Textarea
                          placeholder="Program Description"
                          value={program.description}
                          onChange={(e) => {
                            const updated = [...content.about.corePrograms];
                            updated[index] = { ...updated[index], description: e.target.value };
                            updateContent('about', { corePrograms: updated });
                          }}
                          rows={2}
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Impact */}
                <Card className="border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Our Impact</CardTitle>
                    <Button
                      size="sm"
                      onClick={() => {
                        updateContent('about', {
                          impactPoints: [...content.about.impactPoints, "New impact point"],
                        });
                      }}
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add Point
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Impact Description</label>
                      <Textarea
                        value={content.about.ourImpact}
                        onChange={(e) => updateContent('about', { ourImpact: e.target.value })}
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground mb-2">Impact Points</label>
                      {content.about.impactPoints.map((point, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input
                            value={point}
                            onChange={(e) => {
                              const updated = [...content.about.impactPoints];
                              updated[index] = e.target.value;
                              updateContent('about', { impactPoints: updated });
                            }}
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive"
                            onClick={() => {
                              updateContent('about', {
                                impactPoints: content.about.impactPoints.filter((_, i) => i !== index),
                              });
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Values */}
                <Card className="border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Our Values</CardTitle>
                    <Button
                      size="sm"
                      onClick={() => {
                        const newValue = {
                          title: "New Value",
                          description: "Value description",
                          icon: "Heart",
                        };
                        updateContent('about', {
                          values: [...content.about.values, newValue],
                        });
                      }}
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {content.about.values.map((value, index) => (
                      <div key={index} className="p-4 rounded-xl border border-border/50 space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{value.icon}</Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => {
                              updateContent('about', {
                                values: content.about.values.filter((_, i) => i !== index),
                              });
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <Input
                          placeholder="Value Title"
                          value={value.title}
                          onChange={(e) => {
                            const updated = [...content.about.values];
                            updated[index] = { ...updated[index], title: e.target.value };
                            updateContent('about', { values: updated });
                          }}
                        />
                        <Textarea
                          placeholder="Value Description"
                          value={value.description}
                          onChange={(e) => {
                            const updated = [...content.about.values];
                            updated[index] = { ...updated[index], description: e.target.value };
                            updateContent('about', { values: updated });
                          }}
                          rows={2}
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Why We Exist & Commitment */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Purpose & Commitment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Why We Exist</label>
                      <Textarea
                        value={content.about.whyWeExist}
                        onChange={(e) => updateContent('about', { whyWeExist: e.target.value })}
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Commitment to Students & Parents</label>
                      <Textarea
                        value={content.about.commitment}
                        onChange={(e) => updateContent('about', { commitment: e.target.value })}
                        rows={4}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* CTA */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Call to Action</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">CTA Title</label>
                      <Input
                        value={content.about.ctaTitle}
                        onChange={(e) => updateContent('about', { ctaTitle: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">CTA Text</label>
                      <Textarea
                        value={content.about.ctaText}
                        onChange={(e) => updateContent('about', { ctaText: e.target.value })}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Services Tab */}
            <TabsContent value="services">
              <Tabs defaultValue="destinations" className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-6 bg-muted/30 p-1 rounded-lg">
                  <TabsTrigger value="destinations" className="text-xs md:text-sm">Destinations</TabsTrigger>
                  <TabsTrigger value="universities" className="text-xs md:text-sm">Universities</TabsTrigger>
                  <TabsTrigger value="programs" className="text-xs md:text-sm">Programs</TabsTrigger>
                  <TabsTrigger value="how-it-works" className="text-xs md:text-sm">How It Works</TabsTrigger>
                </TabsList>

                {/* Destinations */}
                <TabsContent value="destinations">
                  <Card className="border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-primary" />
                        Destinations
                      </CardTitle>
                      <Button
                        size="sm"
                        onClick={() => {
                          const newDest = {
                            id: `dest-${Date.now()}`,
                            name: "New Country",
                            flag: "🏳️",
                            universities: 0,
                            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
                            popularCourses: ["Course 1"],
                            requirements: ["Requirement 1"],
                            avgTuition: "$10,000/year",
                            studyDuration: "4 years",
                            description: "Description here",
                          };
                          updateContent('destinations', {
                            destinations: [...content.destinations.destinations, newDest],
                          });
                        }}
                      >
                        <Plus className="w-4 h-4 mr-1" /> Add
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {content.destinations.destinations.map((dest, index) => (
                        <div key={dest.id} className="p-4 rounded-xl border border-border/50 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{dest.flag}</span>
                              <span className="font-semibold text-foreground">{dest.name}</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:text-destructive"
                              onClick={() => {
                                updateContent('destinations', {
                                  destinations: content.destinations.destinations.filter((_, i) => i !== index),
                                });
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3">
                            <Input
                              placeholder="Country Name"
                              value={dest.name}
                              onChange={(e) => {
                                const updated = [...content.destinations.destinations];
                                updated[index] = { ...updated[index], name: e.target.value };
                                updateContent('destinations', { destinations: updated });
                              }}
                            />
                            <Input
                              placeholder="Flag Emoji"
                              value={dest.flag}
                              onChange={(e) => {
                                const updated = [...content.destinations.destinations];
                                updated[index] = { ...updated[index], flag: e.target.value };
                                updateContent('destinations', { destinations: updated });
                              }}
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <img src={dest.image} alt={dest.name} className="w-20 h-14 object-cover rounded-lg" />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleImageUpload('destinations', `destinations[${index}].image`)}
                            >
                              <Image className="w-4 h-4 mr-1" /> Change Image
                            </Button>
                          </div>
                          <Textarea
                            placeholder="Description"
                            value={dest.description}
                            onChange={(e) => {
                              const updated = [...content.destinations.destinations];
                              updated[index] = { ...updated[index], description: e.target.value };
                              updateContent('destinations', { destinations: updated });
                            }}
                            rows={2}
                          />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Universities */}
                <TabsContent value="universities">
                  <Card className="border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-primary" />
                        Universities
                      </CardTitle>
                      <Button
                        size="sm"
                        onClick={() => {
                          const newUni = {
                            id: Date.now(),
                            name: "New University",
                            location: "City, Country",
                            country: "Country",
                            rating: 4.5,
                            programs: 100,
                            image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600",
                            featured: false,
                          };
                          updateContent('universities', {
                            universities: [...content.universities.universities, newUni],
                          });
                        }}
                      >
                        <Plus className="w-4 h-4 mr-1" /> Add
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {content.universities.universities.map((uni, index) => (
                        <div key={uni.id} className="p-4 rounded-xl border border-border/50 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-foreground">{uni.name}</span>
                            <div className="flex items-center gap-2">
                              {uni.featured && <Badge className="bg-gold text-gold-foreground">Featured</Badge>}
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-destructive hover:text-destructive"
                                onClick={() => {
                                  updateContent('universities', {
                                    universities: content.universities.universities.filter((_, i) => i !== index),
                                  });
                                }}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3">
                            <Input
                              placeholder="University Name"
                              value={uni.name}
                              onChange={(e) => {
                                const updated = [...content.universities.universities];
                                updated[index] = { ...updated[index], name: e.target.value };
                                updateContent('universities', { universities: updated });
                              }}
                            />
                            <Input
                              placeholder="Location"
                              value={uni.location}
                              onChange={(e) => {
                                const updated = [...content.universities.universities];
                                updated[index] = { ...updated[index], location: e.target.value };
                                updateContent('universities', { universities: updated });
                              }}
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <img src={uni.image} alt={uni.name} className="w-20 h-14 object-cover rounded-lg" />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleImageUpload('universities', `universities[${index}].image`)}
                            >
                              <Image className="w-4 h-4 mr-1" /> Change Image
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Programs */}
                <TabsContent value="programs">
                  <Card className="border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-primary" />
                        Programs
                      </CardTitle>
                      <Button
                        size="sm"
                        onClick={() => {
                          const newProg = {
                            id: Date.now(),
                            name: "New Program",
                            university: "University Name",
                            duration: "4 years",
                            type: "Undergraduate",
                            tuition: "$20,000/year",
                            country: "Country",
                          };
                          updateContent('programs', {
                            programs: [...content.programs.programs, newProg],
                          });
                        }}
                      >
                        <Plus className="w-4 h-4 mr-1" /> Add
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {content.programs.programs.map((prog, index) => (
                        <div key={prog.id} className="p-4 rounded-xl border border-border/50 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-foreground">{prog.name}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:text-destructive"
                              onClick={() => {
                                updateContent('programs', {
                                  programs: content.programs.programs.filter((_, i) => i !== index),
                                });
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3">
                            <Input
                              placeholder="Program Name"
                              value={prog.name}
                              onChange={(e) => {
                                const updated = [...content.programs.programs];
                                updated[index] = { ...updated[index], name: e.target.value };
                                updateContent('programs', { programs: updated });
                              }}
                            />
                            <Input
                              placeholder="University"
                              value={prog.university}
                              onChange={(e) => {
                                const updated = [...content.programs.programs];
                                updated[index] = { ...updated[index], university: e.target.value };
                                updateContent('programs', { programs: updated });
                              }}
                            />
                            <Input
                              placeholder="Duration"
                              value={prog.duration}
                              onChange={(e) => {
                                const updated = [...content.programs.programs];
                                updated[index] = { ...updated[index], duration: e.target.value };
                                updateContent('programs', { programs: updated });
                              }}
                            />
                            <Input
                              placeholder="Tuition"
                              value={prog.tuition}
                              onChange={(e) => {
                                const updated = [...content.programs.programs];
                                updated[index] = { ...updated[index], tuition: e.target.value };
                                updateContent('programs', { programs: updated });
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* How It Works */}
                <TabsContent value="how-it-works">
                  <div className="grid gap-6">
                    <Card className="border-border/50">
                      <CardHeader>
                        <CardTitle>Student Steps</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {content.howItWorks.studentSteps.map((step, index) => (
                          <div key={index} className="p-4 rounded-xl border border-border/50 space-y-3">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline">Step {index + 1}</Badge>
                            </div>
                            <Input
                              placeholder="Step Title"
                              value={step.title}
                              onChange={(e) => {
                                const updated = [...content.howItWorks.studentSteps];
                                updated[index] = { ...updated[index], title: e.target.value };
                                updateContent('howItWorks', { studentSteps: updated });
                              }}
                            />
                            <Textarea
                              placeholder="Description"
                              value={step.description}
                              onChange={(e) => {
                                const updated = [...content.howItWorks.studentSteps];
                                updated[index] = { ...updated[index], description: e.target.value };
                                updateContent('howItWorks', { studentSteps: updated });
                              }}
                              rows={2}
                            />
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-border/50">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>FAQs</CardTitle>
                        <Button
                          size="sm"
                          onClick={() => {
                            updateContent('howItWorks', {
                              faqs: [...content.howItWorks.faqs, { question: "New Question?", answer: "Answer here" }],
                            });
                          }}
                        >
                          <Plus className="w-4 h-4 mr-1" /> Add FAQ
                        </Button>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {content.howItWorks.faqs.map((faq, index) => (
                          <div key={index} className="p-4 rounded-xl border border-border/50 space-y-3">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline">FAQ {index + 1}</Badge>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-destructive hover:text-destructive"
                                onClick={() => {
                                  updateContent('howItWorks', {
                                    faqs: content.howItWorks.faqs.filter((_, i) => i !== index),
                                  });
                                }}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            <Input
                              placeholder="Question"
                              value={faq.question}
                              onChange={(e) => {
                                const updated = [...content.howItWorks.faqs];
                                updated[index] = { ...updated[index], question: e.target.value };
                                updateContent('howItWorks', { faqs: updated });
                              }}
                            />
                            <Textarea
                              placeholder="Answer"
                              value={faq.answer}
                              onChange={(e) => {
                                const updated = [...content.howItWorks.faqs];
                                updated[index] = { ...updated[index], answer: e.target.value };
                                updateContent('howItWorks', { faqs: updated });
                              }}
                              rows={2}
                            />
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </TabsContent>

            {/* Contact Tab */}
            <TabsContent value="contact">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Contact Page Content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Page Title</label>
                    <Input
                      value={content.contact.heroTitle}
                      onChange={(e) => updateContent('contact', { heroTitle: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Page Subtitle</label>
                    <Textarea
                      value={content.contact.heroSubtitle}
                      onChange={(e) => updateContent('contact', { heroSubtitle: e.target.value })}
                      rows={2}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Address</label>
                    <Input
                      value={content.contact.contactInfo.address}
                      onChange={(e) => updateContent('contact', { 
                        contactInfo: { ...content.contact.contactInfo, address: e.target.value } 
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Business Hours</label>
                    <Input
                      value={content.contact.contactInfo.hours}
                      onChange={(e) => updateContent('contact', { 
                        contactInfo: { ...content.contact.contactInfo, hours: e.target.value } 
                      })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
