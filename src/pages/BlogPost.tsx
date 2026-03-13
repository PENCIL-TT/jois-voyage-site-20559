import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlogPost } from "./Blog";
import { getBlogs } from "@/lib/adminStore";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "");

const BlogPostPage = () => {
  const { id } = useParams();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [post, setPost] = useState<BlogPost | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const blogs = await getBlogs();
        const blogList = Array.isArray(blogs) ? blogs : [];
        setPost(blogList.find((b) => slugify(b.title) === id));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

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
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic meta tags for social sharing
  useEffect(() => {
    if (!post) return;
    const originalTitle = document.title;
    document.title = `${post.title} | JOIS Blog`;

    const setMeta = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`) || document.querySelector(`meta[name="${property}"]`);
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

    return () => { document.title = originalTitle; };
  }, [post]);

  if (loading) {
    return <div className="min-h-screen bg-background pt-32 text-center">Loading...</div>;
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header scrollProgress={scrollProgress} />
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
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
            <Link to="/blog" className="inline-flex items-center text-white/90 hover:text-white mb-6 transition-colors">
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
            <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">
              <img
                src={post.image_url}
                alt={post.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          <div 
            className="prose prose-lg max-w-none text-foreground/80 prose-headings:font-bold prose-headings:text-foreground prose-headings:mb-4 prose-headings:mt-8 prose-p:mb-6 prose-p:leading-relaxed prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-6 prose-ol:list-decimal prose-ol:pl-6 prose-ol:mb-6 prose-li:mb-2 prose-li:marker:text-primary prose-img:rounded-xl prose-img:w-full prose-img:my-8 prose-a:text-primary prose-a:underline hover:prose-a:text-primary/80 prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic"
            className="text-foreground/80 text-lg leading-relaxed max-w-none [&_h1]:font-bold [&_h1]:text-3xl [&_h1]:text-foreground [&_h1]:mb-4 [&_h1]:mt-8 [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-foreground [&_h2]:mb-4 [&_h2]:mt-8 [&_h3]:font-bold [&_h3]:text-xl [&_h3]:text-foreground [&_h3]:mb-4 [&_h3]:mt-8 [&_p]:mb-6 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_li]:mb-2 [&_li]:pl-1 [&_li]:marker:text-primary [&_img]:rounded-xl [&_img]:max-w-full [&_img]:h-auto [&_img]:my-8 [&_img]:block [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic"
            dangerouslySetInnerHTML={{ __html: post.content || "" }}
          />
        </div>
      </article>
    </div>
  );
};

export default BlogPostPage;
