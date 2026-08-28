import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBlogsQuery } from "@/hooks/useContent";
import { BlogPost, slugify } from "@/lib/adminStore";

export type { BlogPost };

const Blog = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { data: blogs = [], isLoading, isError } = useBlogsQuery();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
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
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden animate-pulse flex flex-col"
                >
                  <div className="h-48 bg-muted"></div>
                  <div className="p-6 flex-1 flex flex-col space-y-3">
                    <div className="h-3 w-1/3 bg-muted rounded"></div>
                    <div className="h-6 w-3/4 bg-muted rounded"></div>
                    <div className="h-4 w-full bg-muted rounded"></div>
                    <div className="h-4 w-5/6 bg-muted rounded"></div>
                    <div className="h-10 w-full bg-muted rounded mt-auto"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="text-center py-20 text-red-500">
              Failed to load blog posts. Please refresh and try again.
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((post) => (
                <article
                  key={post.id}
                  className="bg-card rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-border flex flex-col overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden bg-muted">
                    <img
                      src={post.image_url || "/placeholder.svg"}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{post.published_at}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-3.5 w-3.5" />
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

          {!isLoading && !isError && blogs.length === 0 && (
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
