import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Link } from "react-router-dom";
import { getBlogs as getStoredBlogs } from "@/lib/adminStore";
import { Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "");

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  image_url: string;
  published_at: string;
}

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: 1,
    title: "Nurturing Creativity in Early Years",
    excerpt: "Why art and creative expression are vital for your child's cognitive and emotional development. Learn how we integrate arts into our daily curriculum.",
    content: `
      <p>Creativity is not just about drawing; it's a way of thinking. In the early years, creative expression helps children communicate their feelings, develop fine motor skills, and solve problems.</p>
      <p>At JOIS, we integrate arts into our daily curriculum through:</p>
      <ul class="list-disc pl-5 my-4">
        <li>Daily art sessions using various mediums</li>
        <li>Music and movement classes</li>
        <li>Imaginative play corners</li>
      </ul>
      <p>Research shows that children who engage in the arts are more likely to be innovative thinkers as adults.</p>
    `,
    author: "Sarah Johnson, Principal",
    image_url: "https://images.unsplash.com/photo-1596464716127-f9a82741cacb?auto=format&fit=crop&q=80&w=800",
    published_at: "February 5, 2026",
  },
  {
    id: 2,
    title: "The Benefits of Outdoor Play",
    excerpt: "Exploring nature helps children build resilience, confidence, and physical strength. Discover our outdoor learning initiatives.",
    content: `
      <p>Outdoor play is essential for a child's physical and mental health. It allows them to explore the natural world, take calculated risks, and build resilience.</p>
      <p>Our outdoor learning initiatives include:</p>
      <ul class="list-disc pl-5 my-4">
        <li>Nature walks and gardening</li>
        <li>Structured sports activities</li>
        <li>Free play in our secure playground</li>
      </ul>
      <p>Fresh air and sunlight are crucial for growing bodies, and the freedom of the outdoors sparks imagination like nothing else.</p>
    `,
    author: "David Chen, Sports Coordinator",
    image_url: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&q=80&w=800",
    published_at: "January 28, 2026",
  },
  {
    id: 3,
    title: "Healthy Habits for Little Learners",
    excerpt: "Simple tips to encourage healthy eating and hygiene habits at home and school to ensure your child stays happy and active.",
    content: `
      <p>Building healthy habits starts early. Good nutrition and hygiene are the foundation of a happy, active child.</p>
      <p>Here are some tips for parents:</p>
      <ul class="list-disc pl-5 my-4">
        <li>Encourage a rainbow diet of fruits and vegetables.</li>
        <li>Make handwashing fun with songs.</li>
        <li>Ensure a consistent sleep schedule.</li>
      </ul>
      <p>At school, we reinforce these habits during snack time and through our health education modules.</p>
    `,
    author: "Dr. Emily White, School Nurse",
    image_url: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800",
    published_at: "January 15, 2026",
  },
];

const Blog = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await getStoredBlogs();
        setBlogs(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load blogs");
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header scrollProgress={scrollProgress} />

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              📰 School Blog
            </h1>
            <p className="text-lg text-muted-foreground">
              Insights, stories, and updates from the Junior Odyssey International School community
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading articles...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20 text-red-500">Failed to load blog posts.</div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogs?.map((post) => (
                <article
                  key={post.id}
                  className="bg-card rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-border flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image_url || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{post.published_at}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3 text-sm flex-1">
                      {post.excerpt}
                    </p>
                    <Link to={`/blog/${slugify(post.title)}`} className="w-full mt-auto">
                      <Button variant="outline" className="w-full">
                        Read More
                      </Button>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!isLoading && blogs?.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No blog posts found. Check back soon!
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
