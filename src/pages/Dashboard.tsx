import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  FileText, 
  Building2, 
  GraduationCap, 
  MapPin, 
  Settings, 
  Menu, 
  X,
  ChevronRight,
  Image,
  Edit3,
  Plus,
  Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: FileText, label: "Pages", path: "/dashboard/pages" },
  { icon: Building2, label: "Universities", path: "/dashboard/universities" },
  { icon: GraduationCap, label: "Programs", path: "/dashboard/programs" },
  { icon: MapPin, label: "Destinations", path: "/dashboard/destinations" },
  { icon: Image, label: "Media", path: "/dashboard/media" },
  { icon: Settings, label: "Settings", path: "/dashboard/settings" },
];

// Editable content data
const initialContent = {
  hero: {
    title: "Unlock Your International Education Journey",
    subtitle: "Connecting ambitious African students with prestigious universities in the UK, USA, China, and beyond.",
  },
  about: {
    mission: "To democratize access to international education for African students.",
    vision: "To become Africa's leading study abroad platform.",
  },
  stats: [
    { label: "Universities", value: "500+" },
    { label: "Countries", value: "50+" },
    { label: "Students", value: "10,000+" },
    { label: "Success Rate", value: "95%" },
  ],
};

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [content, setContent] = useState(initialContent);
  const [activeSection, setActiveSection] = useState("hero");
  const { toast } = useToast();
  const location = useLocation();

  const handleSave = () => {
    toast({
      title: "Changes Saved!",
      description: "Your content has been updated successfully.",
    });
  };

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
          {sidebarItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              } ${!sidebarOpen && "lg:justify-center lg:px-3"}`}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </Link>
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
            {content.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border"
              >
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Content Sections */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Section Selector */}
            <div className="bg-card rounded-2xl border border-border p-4">
              <h3 className="font-bold text-foreground mb-4">Edit Sections</h3>
              <div className="space-y-2">
                {[
                  { id: "hero", label: "Hero Section", icon: Edit3 },
                  { id: "about", label: "About Content", icon: FileText },
                  { id: "stats", label: "Statistics", icon: LayoutDashboard },
                ].map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                      activeSection === section.id
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted/50 text-muted-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <section.icon className="w-5 h-5" />
                      <span className="font-medium">{section.label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Editor */}
            <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-6">
              {activeSection === "hero" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-foreground">Edit Hero Section</h3>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Main Title
                    </label>
                    <Input
                      value={content.hero.title}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, title: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Subtitle
                    </label>
                    <Textarea
                      value={content.hero.subtitle}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, subtitle: e.target.value },
                        })
                      }
                      rows={3}
                    />
                  </div>
                  <div className="p-4 rounded-xl bg-sage/50 border border-border">
                    <h4 className="font-medium text-foreground mb-2">Preview</h4>
                    <h2 className="text-2xl font-bold text-foreground mb-2">{content.hero.title}</h2>
                    <p className="text-muted-foreground">{content.hero.subtitle}</p>
                  </div>
                </motion.div>
              )}

              {activeSection === "about" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-foreground">Edit About Content</h3>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Mission Statement
                    </label>
                    <Textarea
                      value={content.about.mission}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          about: { ...content.about, mission: e.target.value },
                        })
                      }
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Vision Statement
                    </label>
                    <Textarea
                      value={content.about.vision}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          about: { ...content.about, vision: e.target.value },
                        })
                      }
                      rows={3}
                    />
                  </div>
                </motion.div>
              )}

              {activeSection === "stats" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-foreground">Edit Statistics</h3>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Stat
                    </Button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {content.stats.map((stat, index) => (
                      <div key={index} className="p-4 rounded-xl border border-border space-y-3">
                        <Input
                          value={stat.label}
                          onChange={(e) => {
                            const newStats = [...content.stats];
                            newStats[index].label = e.target.value;
                            setContent({ ...content, stats: newStats });
                          }}
                          placeholder="Label"
                        />
                        <Input
                          value={stat.value}
                          onChange={(e) => {
                            const newStats = [...content.stats];
                            newStats[index].value = e.target.value;
                            setContent({ ...content, stats: newStats });
                          }}
                          placeholder="Value"
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
