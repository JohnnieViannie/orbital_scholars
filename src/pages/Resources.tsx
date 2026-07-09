import { useState, useEffect, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useContent } from "@/contexts/ContentContext";
import { Link } from "react-router-dom";

const Resources = () => {
  const location = useLocation();
  const section = location.pathname.split("/").pop() || "blog";
  const { content } = useContent();
  const { toast } = useToast();

  // State for blog posts
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  // Refs for scrolling to sections
  const blogRef = useRef<HTMLDivElement>(null);
  const webinarsRef = useRef<HTMLDivElement>(null);
  const guidesRef = useRef<HTMLDivElement>(null);
  const faqsRef = useRef<HTMLDivElement>(null);

  // Scroll to section when route changes
  useEffect(() => {
    const scrollToSection = () => {
      let targetRef: React.RefObject<HTMLDivElement> | null = null;

      switch (section) {
        case "blog":
          targetRef = blogRef;
          break;
        case "webinars":
          targetRef = webinarsRef;
          break;
        case "guides":
          targetRef = guidesRef;
          break;
        case "faqs":
          targetRef = faqsRef;
          break;
        default:
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
      }

      if (targetRef?.current) {
        setTimeout(() => {
          targetRef?.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest"
          });
        }, 100);
      }
    };

    scrollToSection();
  }, [section]);

  // Fetch blog posts from WordPress
  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    try {
      setLoading(true);
      // Fetch posts with embedded data (including featured images)
      const apiUrl = 'https://orbitscholars.com/blog/wp-json/wp/v2/posts?_embed';
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const posts = await response.json();
      console.log("WordPress Posts:", posts); // For debugging
      setBlogPosts(posts);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      toast({
        title: "Error",
        description: "Failed to load blog posts. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newsletterEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }

    setSubscribing(true);

    try {
      const formData = { email: newsletterEmail };
      const response = await fetch('https://orbitscholars.com/server/news.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast({
          title: "Success!",
          description: "You've successfully subscribed to our newsletter.",
        });
        setNewsletterEmail("");
      } else {
        throw new Error('Subscription failed');
      }
    } catch (error) {
      console.error('Error subscribing:', error);
      toast({
        title: "Subscription Failed",
        description: "Failed to subscribe. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setSubscribing(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const stripHtml = (html: string) => {
    return html.replace(/<[^>]+>/g, '');
  };
  // Add this function with your other functions
  const handleDownloadGuide = (guideId: string, guideTitle: string) => {
    // Create a download link
    const link = document.createElement('a');

    // Map guide IDs to actual file names
    const fileMap: Record<string, string> = {
      "application-process": "guide_1.pdf",
      "visa-requirements": "guide_2.pdf",
      "scholarship-guide": "guide_3.pdf",
      "pre-departure-checklist": "guide_4.pdf",
      "living-abroad-tips": "guide_5.pdf",
      "academic-success": "guide_6.pdf",
    };

    const fileName = fileMap[guideId] || `${guideId}.pdf`;

    // Path to your PDF files in public folder
    link.href = `/${fileName}`;
    link.download = `${guideTitle.replace(/\s+/g, '-').toLowerCase()}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Download Started",
      description: `"${guideTitle}" is downloading...`,
    });
  };
  const getFeaturedImage = (post: any) => {
    if (post._embedded && 
        post._embedded['wp:featuredmedia'] && 
        post._embedded['wp:featuredmedia'][0] &&
        post._embedded['wp:featuredmedia'][0].source_url) {
      return post._embedded['wp:featuredmedia'][0].source_url;
    }
    return null;
  };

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
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Resources
            </h1>
            <p className="text-xl text-muted-foreground">
              Helpful guides, articles, and tools to support your study abroad journey.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Blog Section - Always visible */}
          <div ref={blogRef} id="blog" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  Blog & News
                </Badge>
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Latest Articles & News</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Stay updated with the latest news, tips, and insights about studying abroad.
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : blogPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No blog posts available at the moment.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {blogPosts.map((post: any, index: number) => {
                  const featuredImage = getFeaturedImage(post);
                  const excerpt = post.excerpt ? stripHtml(post.excerpt.rendered) : '';
                  const shortExcerpt = excerpt.length > 120 ? excerpt.substring(0, 120) + '...' : excerpt;
                  
                  return (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                        <CardContent className="p-0 overflow-hidden rounded-xl">
                          {/* Featured Image */}
                          <div className="relative h-48 w-full overflow-hidden">
                            {featuredImage ? (
                              <img 
                                src={featuredImage} 
                                alt={post.title.rendered}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                                <div className="text-4xl font-black text-primary/20">#{index + 1}</div>
                              </div>
                            )}
                            <div className="absolute top-4 left-4">
                              <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-white"></div>
                                <div className="w-2 h-2 rounded-full bg-white/70"></div>
                                <div className="w-2 h-2 rounded-full bg-white/40"></div>
                              </div>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-7">
                            <Badge variant="secondary" className="mb-3 text-xs">
                              Article
                            </Badge>
                            <h3 
                              className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2"
                              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                            />
                            <p className="text-sm text-muted-foreground mb-5 leading-relaxed line-clamp-3">
                              {shortExcerpt}
                            </p>
                            
                            <div className="flex items-center justify-between pt-5 border-t border-border/30">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary/50 animate-pulse"></div>
                                <span className="text-xs font-medium text-muted-foreground">
                                  {formatDate(post.date)}
                                </span>
                              </div>
                              <a 
                                href={post.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-xs font-medium text-primary hover:underline"
                              >
                                Read More →
                              </a>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Webinars Section - Always visible */}
          {/* Webinars Section - Always visible */}
          <div ref={webinarsRef} id="webinars" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
                <Badge className="bg-secondary/10 text-secondary border-secondary/20">
                  Webinars & Workshops
                </Badge>
                <div className="w-3 h-3 rounded-full bg-secondary/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Upcoming Events</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Join our webinars and workshops to learn more about studying abroad.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {[
                {
                  id: 1,
                  month: "MAR",
                  day: "12",
                  date: "March 12, 2026",
                  time: "2:00 PM EST",
                  title: "Study Abroad Scholarship Opportunities",
                  description: "Learn how to find and secure scholarships for your international education journey.",
                  topics: ["Scholarship Search Strategies", "Application Tips", "Financial Planning"]
                },
                {
                  id: 2,
                  month: "MAR",
                  day: "30",
                  date: "March 30, 2026",
                  time: "3:30 PM EST",
                  title: "Visa Application Masterclass",
                  description: "Step-by-step guidance on visa requirements, documentation, and interview preparation.",
                  topics: ["Document Checklist", "Interview Preparation", "Common Pitfalls"]
                },
                {
                  id: 3,
                  month: "APR",
                  day: "20",
                  date: "April 20, 2026",
                  time: "1:00 PM EST",
                  title: "Choosing the Right University & Program",
                  description: "How to select the perfect university and program that matches your career goals.",
                  topics: ["University Rankings", "Program Selection", "Career Alignment"]
                },
                {
                  id: 4,
                  month: "MAY",
                  day: "15",
                  date: "May 15, 2026",
                  time: "2:00 PM EST",
                  title: "Mastering University Applications",
                  description: "Complete guide to crafting winning applications and personal statements.",
                  topics: ["Application Review", "Personal Statements", "Recommendation Letters"]
                }
              ].map((webinar) => (
                <motion.div
                  key={webinar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: webinar.id * 0.1 }}
                >
                  <Card className="border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                    <CardContent className="p-8 h-full flex flex-col">
                      {/* Date indicator */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-lg font-bold text-secondary">{webinar.month}</div>
                            <div className="text-sm font-medium text-secondary/80">{webinar.day}</div>
                          </div>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{webinar.date} • {webinar.time}</p>
                          <p className="text-sm text-muted-foreground">Live Virtual Event</p>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-foreground mb-4">
                        {webinar.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                        {webinar.description}
                      </p>

                      <div className="space-y-3 mb-8">
                        {webinar.topics.map((topic, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary"></div>
                            <span className="text-sm text-muted-foreground">{topic}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto">
                        <Link to="/contact">
                          <Button className="w-full gap-3 group">
                            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                              <div className="w-2 h-2 rounded-full bg-white"></div>
                            </div>
                            Register Now
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Guides Section - Always visible */}
       
          <div ref={guidesRef} id="guides" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-accent/60"></div>
                <Badge className="bg-accent/10 text-accent border-accent/20">
                  Guides
                </Badge>
                <div className="w-3 h-3 rounded-full bg-accent/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Study Abroad Guides</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Comprehensive guides to help you navigate every step of your study abroad journey.
              </p>
            </div>
            <div className="max-w-5xl mx-auto">
              <div className="space-y-4">
                {content?.resources?.guides?.map((guide, index) => (
                  <motion.div
                    key={guide.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="border border-border/50 rounded-2xl bg-card px-6 py-6 hover:border-accent/30 transition-colors flex items-center justify-between">
                      <div className="flex items-center gap-6 flex-1">
                        <div className="relative">
                          <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                            <div className="w-8 h-8 rounded-full bg-accent border border-accent/30 flex items-center justify-center">
                              <div className="w-3 h-3 rounded-full bg-white"></div>
                            </div>
                          </div>
                          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent/30"></div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <div className="w-8 h-1 bg-gradient-to-r from-accent to-accent/60 rounded-full"></div>
                            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                              Guide #{String(index + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-foreground mb-1">{guide.title}</h3>
                          <p className="text-sm text-muted-foreground">{guide.description}</p>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleDownloadGuide(guide.id, guide.title)}
                        className="bg-accent text-white hover:bg-accent/90"
                      >
                        Download
                      </Button>
                    </div>
                  </motion.div>
                )) || (
                    <>
                      {[
                        {
                          id: "application-process",
                          title: "Application Process",
                          description: "Step-by-step guide to applying for international universities",
                        },
                        {
                          id: "visa-requirements",
                          title: "Visa Requirements",
                          description: "Essential information about visa applications",
                        },
                        {
                          id: "scholarship-guide",
                          title: "Scholarship Guide",
                          description: "How to find and apply for scholarships",
                        },
                        {
                          id: "pre-departure-checklist",
                          title: "Pre-Departure Checklist",
                          description: "Everything you need before leaving",
                        },
                        {
                          id: "living-abroad-tips",
                          title: "Living Abroad Tips",
                          description: "Practical advice for adjusting to life abroad",
                        },
                        {
                          id: "academic-success",
                          title: "Academic Success",
                          description: "Strategies for excelling in your studies",
                        },
                      ].map((guide, index) => (
                        <motion.div
                          key={guide.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="border border-border/50 rounded-2xl bg-card px-6 py-6 hover:border-accent/30 transition-colors flex items-center justify-between">
                            <div className="flex items-center gap-6 flex-1">
                              <div className="relative">
                                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                                  <div className="w-8 h-8 rounded-full bg-accent border border-accent/30 flex items-center justify-center">
                                    <div className="w-3 h-3 rounded-full bg-white"></div>
                                  </div>
                                </div>
                                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent/30"></div>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                  <div className="w-8 h-1 bg-gradient-to-r from-accent to-accent/60 rounded-full"></div>
                                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                    Guide #{String(index + 1).padStart(2, '0')}
                                  </span>
                                </div>
                                <h3 className="text-lg font-bold text-foreground mb-1">{guide.title}</h3>
                                <p className="text-sm text-muted-foreground">{guide.description}</p>
                              </div>
                            </div>
                            <Button
                              onClick={() => handleDownloadGuide(guide.id, guide.title)}
                              className="bg-accent text-white hover:bg-accent/90"
                            >
                              Download
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </>
                  )}
              </div>
            </div>
          </div>

          {/* FAQs Section - Always visible */}
          <div ref={faqsRef} id="faqs" className="scroll-mt-20 mb-24">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  FAQs
                </Badge>
                <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Find answers to common questions about our services and study abroad process.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {content?.howItWorks?.faqs?.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="border border-border/50 rounded-xl bg-card px-6 mb-4 hover:border-primary/30 transition-colors"
                  >
                    <AccordionTrigger className="text-lg font-medium text-foreground hover:text-primary py-6 hover:no-underline">
                      <div className="flex items-center gap-4 text-left">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <div className="w-5 h-5 rounded-full bg-primary border border-primary/30"></div>
                        </div>
                        <span className="flex-1">{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-6 pl-14 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                )) || (
                  <>
                    {[
                      {
                        q: "How do I apply for a program?",
                        a: "You can start by browsing our programs and contacting our advisors for guidance. Our team will help you select the right program based on your academic background and career goals."
                      },
                      {
                        q: "What documents do I need?",
                        a: "Typically, you'll need academic transcripts, language test scores, identification documents, letters of recommendation, and a statement of purpose. Our team provides a personalized checklist for each student."
                      },
                      {
                        q: "Do you help with visa applications?",
                        a: "Yes, we provide comprehensive visa processing support including document preparation, application review, interview coaching, and follow-up until visa approval."
                      },
                      {
                        q: "Are scholarships available?",
                        a: "Yes, we help students find and apply for various scholarship opportunities. We maintain a database of scholarships and provide guidance on crafting winning applications."
                      },
                    ].map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`faq-${index}`}
                        className="border border-border/50 rounded-xl bg-card px-6 mb-4 hover:border-primary/30 transition-colors"
                      >
                        <AccordionTrigger className="text-lg font-medium text-foreground hover:text-primary py-6 hover:no-underline">
                          <div className="flex items-center gap-4 text-left">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                              <div className="w-5 h-5 rounded-full bg-primary border border-primary/30"></div>
                            </div>
                            <span className="flex-1">{faq.q}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-6 pl-14 leading-relaxed">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </>
                )}
              </Accordion>
            </div>
          </div>

          {/* Newsletter Subscription Section */}
          <div className="py-16 bg-muted/30 rounded-3xl mt-12">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <div className="mb-8">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">
                      Stay Updated
                    </Badge>
                    <div className="w-3 h-3 rounded-full bg-primary/60"></div>
                  </div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">Subscribe to Our Newsletter</h2>
                  <p className="text-lg text-muted-foreground">
                    Stay updated with the latest articles, exclusive offers, and transformative tips.
                  </p>
                </div>

                <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <Input
                        type="email"
                        placeholder="Your email address"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="h-12"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-gradient-primary text-primary-foreground hover:opacity-90 h-12 px-8"
                      disabled={subscribing}
                    >
                      {subscribing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Subscribing...
                        </>
                      ) : (
                        "Subscribe"
                      )}
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    By subscribing, you agree to our privacy policy and consent to receive updates.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;