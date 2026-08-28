import { supabase } from "@/integrations/supabase/client";

export interface Event {
  id: string | number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  images: string[];
  category: string;
  created_at?: string;
}

export interface BlogPost {
  id: string | number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  image_url: string;
  published_at: string;
  created_at?: string;
}

export type BlogPostSummary = Omit<BlogPost, "content">;

export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "");

// ─── Events ───

export const getEvents = async (): Promise<Event[]> => {
  const { data, error } = await supabase
    .from("events")
    .select("id, title, description, date, time, location, images, category, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching events:", error.message, error);
    throw error;
  }
  return (data || []) as Event[];
};

export const getEventByIdOrSlug = async (idOrSlug: string | number): Promise<Event | null> => {
  const isUuid = typeof idOrSlug === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
  const isNumeric = !isNaN(Number(idOrSlug)) && typeof idOrSlug !== "object";

  if (isUuid || isNumeric) {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("id", idOrSlug)
      .maybeSingle();

    if (!error && data) return data as Event;
  }

  // Fallback: search all events and match by slug
  const allEvents = await getEvents();
  const found = allEvents.find(
    (e) => String(e.id) === String(idOrSlug) || slugify(e.title) === String(idOrSlug)
  );
  return found || null;
};

export const addEvent = async (event: Omit<Event, "id">): Promise<Event> => {
  const { data, error } = await supabase
    .from("events")
    .insert([event])
    .select()
    .single();
  if (error) {
    console.error("Error adding event:", error.message, error);
    throw error;
  }
  return data as Event;
};

export const updateEvent = async (id: string | number, updates: Partial<Event>) => {
  const { error } = await supabase
    .from("events")
    .update(updates)
    .eq("id", id);
  if (error) {
    console.error("Error updating event:", error.message, error);
    throw error;
  }
};

export const deleteEvent = async (id: string | number) => {
  const { error } = await supabase
    .from("events")
    .delete()
    .eq("id", id);
  if (error) {
    console.error("Error deleting event:", error.message, error);
    throw error;
  }
};

// ─── Blogs ───

/**
 * Fetch list of blog summaries without full HTML content for fast rendering of the blog grid.
 */
export const getBlogList = async (): Promise<BlogPostSummary[]> => {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, title, excerpt, author, image_url, published_at, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching blog list:", error.message, error);
    throw error;
  }
  return (data || []) as BlogPostSummary[];
};

export const getBlogs = async (): Promise<BlogPost[]> => {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching blogs:", error.message, error);
    throw error;
  }
  return (data || []) as BlogPost[];
};

export const getBlogPostByIdOrSlug = async (idOrSlug: string | number): Promise<BlogPost | null> => {
  const isUuid = typeof idOrSlug === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
  const isNumeric = !isNaN(Number(idOrSlug)) && typeof idOrSlug !== "object";

  if (isUuid || isNumeric) {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("id", idOrSlug)
      .maybeSingle();

    if (!error && data) return data as BlogPost;
  }

  // Search by slug across blogs
  const allBlogs = await getBlogs();
  const found = allBlogs.find(
    (b) => String(b.id) === String(idOrSlug) || slugify(b.title) === String(idOrSlug)
  );
  return found || null;
};

export const addBlog = async (blog: Omit<BlogPost, "id">): Promise<BlogPost> => {
  const { data, error } = await supabase
    .from("blog_posts")
    .insert([blog])
    .select()
    .single();
  if (error) {
    console.error("Error adding blog:", error.message, error);
    throw error;
  }
  return data as BlogPost;
};

export const updateBlog = async (id: string | number, updates: Partial<BlogPost>) => {
  const { error } = await supabase
    .from("blog_posts")
    .update(updates)
    .eq("id", id);
  if (error) {
    console.error("Error updating blog:", error.message, error);
    throw error;
  }
};

export const deleteBlog = async (id: string | number) => {
  const { error } = await supabase
    .from("blog_posts")
    .delete()
    .eq("id", id);
  if (error) {
    console.error("Error deleting blog:", error.message, error);
    throw error;
  }
};
