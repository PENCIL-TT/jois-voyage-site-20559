import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBlogPostQuery } from "@/hooks/useContent";

const BlogPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const [scrollProgress, setScrollProgress] = useState(0);
  const { data: post, isLoading } = useBlogPostQuery(id);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      } else {
        setScrollProgress(0);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic meta tags for social sharing and SEO
  useEffect(() => {
    if (!post) return;
    const originalTitle = document.title;
    document.title = `${post.title} | JOIS Blog`;

    const setMeta = (property: string, content: string) => {
      let el =
        document.querySelector(`meta[property="${property}"]`) ||
        document.querySelector(`meta[name="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        if (property.startsWith("og:") || property.startsWith("twitter:")) {
          el.setAttribute("property", property);
        } else {
          el.setAttribute("name", property);
        }
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const contentText = post.content || "";
    const excerpt = contentText.replace(/<[^>]*>/g, "").slice(0, 155) + "...";
    setMeta("og:title", post.title);
    setMeta("og:description", excerpt);
    setMeta("og:image", post.image_url || "/favc.jpeg");
    setMeta("og:type", "article");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", post.title);
    setMeta("twitter:description", excerpt);
    setMeta("twitter:image", post.image_url || "/favc.jpeg");
    setMeta("description", excerpt);

    return () => {
      document.title = originalTitle;
    };
  }, [post]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header scrollProgress={scrollProgress} />
        <article className="pt-20 pb-20">
          <div className="bg-gradient-to-r from-blue-600 to-blue-400 py-16 text-white animate-pulse">
            <div className="container mx-auto px-4 max-w-3xl">
              <div className="h-6 w-32 bg-white/30 rounded mb-6"></div>
              <div className="h-10 w-3/4 bg-white/40 rounded mb-4"></div>
              <div className="h-4 w-1/3 bg-white/30 rounded"></div>
            </div>
          </div>
          <div className="container mx-auto px-4 max-w-3xl py-12 space-y-4 animate-pulse">
            <div className="h-72 bg-muted rounded-2xl"></div>
            <div className="h-4 w-full bg-muted rounded"></div>
            <div className="h-4 w-5/6 bg-muted rounded"></div>
            <div className="h-4 w-4/6 bg-muted rounded"></div>
          </div>
        </article>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header scrollProgress={scrollProgress} />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold mb-4 text-foreground">Post Not Found</h1>
          <p className="text-muted-foreground mb-8">The article you are looking for does not exist.</p>
          <Link to="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header scrollProgress={scrollProgress} />

      <article className="pt-20 pb-20">
        {/* Title Header with Blue Gradient */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 py-16 text-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <Link to="/blog" className="inline-flex items-center text-white/90 hover:text-white mb-6 transition-colors font-medium">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-sm md:text-base text-white/90">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{post.published_at}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 max-w-3xl min-h-[300px] py-8 md:py-12">
          {/* Image before blog starts */}
          {post.image_url && (
            <div className="rounded-2xl overflow-hidden mb-10 shadow-lg bg-muted">
              <img
                src={post.image_url}
                alt={post.title}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover max-h-[500px]"
              />
            </div>
          )}

          <div
            className="text-foreground/90 text-lg leading-relaxed max-w-none [&_h1]:font-bold [&_h1]:text-3xl [&_h1]:text-foreground [&_h1]:mb-4 [&_h1]:mt-8 [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-foreground [&_h2]:mb-4 [&_h2]:mt-8 [&_h3]:font-bold [&_h3]:text-xl [&_h3]:text-foreground [&_h3]:mb-4 [&_h3]:mt-8 [&_p]:mb-6 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_li]:mb-2 [&_li]:pl-1 [&_li]:marker:text-primary [&_img]:rounded-xl [&_img]:max-w-full [&_img]:h-auto [&_img]:my-8 [&_img]:block [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic"
            dangerouslySetInnerHTML={{ __html: post.content || "" }}
          />
        </div>
      </article>
    </div>
  );
};

export default BlogPostPage;
