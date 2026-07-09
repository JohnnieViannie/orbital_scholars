import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ResourcesBlog = () => {
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setLoading(true);
        const apiUrl = 'https://orbitscholars.com/blog/wp-json/wp/v2/posts?_embed';
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const posts = await response.json();
        setBlogPosts(posts);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogPosts();
  }, []);

  const getFeaturedImage = (post: any) => {
    if (post._embedded && post._embedded['wp:featuredmedia'] && post._embedded['wp:featuredmedia'][0] && post._embedded['wp:featuredmedia'][0].source_url) {
      return post._embedded['wp:featuredmedia'][0].source_url;
    }
    return null;
  };

  const stripHtml = (html: string) => html.replace(/<[^>]+>/g, '');
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Blog & News</h1>
            <p className="text-xl text-muted-foreground">Latest articles and updates for your study abroad journey.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
              <Badge className="bg-primary/10 text-primary border-primary/20">Blog & News</Badge>
              <div className="w-3 h-3 rounded-full bg-primary/60"></div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Latest Articles & News</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Stay updated with the latest news, tips, and insights.</p>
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
                  <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                    <Card className="h-full border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                      <CardContent className="p-0 overflow-hidden rounded-xl">
                        <div className="relative h-48 w-full overflow-hidden">
                          {featuredImage ? (
                            <img src={featuredImage} alt={post.title.rendered} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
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
                        <div className="p-7">
                          <Badge variant="secondary" className="mb-3 text-xs">Article</Badge>
                          <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                          <p className="text-sm text-muted-foreground mb-5 leading-relaxed line-clamp-3">{shortExcerpt}</p>
                          <div className="flex items-center justify-between pt-5 border-t border-border/30">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-primary/50 animate-pulse"></div>
                              <span className="text-xs font-medium text-muted-foreground">{formatDate(post.date)}</span>
                            </div>
                            <a href={post.link} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-primary hover:underline">Read More →</a>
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
      </section>
    </Layout>
  );
};

export default ResourcesBlog;
