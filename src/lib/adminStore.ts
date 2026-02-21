import { supabase } from "@/integrations/supabase/client";

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  images: string[];
  category: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  image_url: string;
  published_at: string;
}

// ─── Events ───

export const getEvents = async (): Promise<Event[]> => {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) { console.error("Error fetching events:", error.message, error); throw error; }
  return data as Event[];
};

export const addEvent = async (event: Omit<Event, "id">): Promise<Event> => {
  const { data, error } = await supabase
    .from("events")
    .insert([event])
    .select()
    .single();
  if (error) { console.error("Error adding event:", error.message, error); throw error; }
  return data as Event;
};

export const updateEvent = async (id: number, updates: Partial<Event>) => {
  const { error } = await supabase
    .from("events")
    .update(updates)
    .eq("id", id);
  if (error) { console.error("Error updating event:", error.message, error); throw error; }
};

export const deleteEvent = async (id: number) => {
  const { error } = await supabase
    .from("events")
    .delete()
    .eq("id", id);
  if (error) { console.error("Error deleting event:", error.message, error); throw error; }
};

// ─── Blogs ───

export const getBlogs = async (): Promise<BlogPost[]> => {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) { console.error("Error fetching blogs:", error.message, error); throw error; }
  return data as BlogPost[];
};

export const addBlog = async (blog: Omit<BlogPost, "id">): Promise<BlogPost> => {
  const { data, error } = await supabase
    .from("blog_posts")
    .insert([blog])
    .select()
    .single();
  if (error) { console.error("Error adding blog:", error.message, error); throw error; }
  return data as BlogPost;
};

export const updateBlog = async (id: number, updates: Partial<BlogPost>) => {
  const { error } = await supabase
    .from("blog_posts")
    .update(updates)
    .eq("id", id);
  if (error) { console.error("Error updating blog:", error.message, error); throw error; }
};

export const deleteBlog = async (id: number) => {
  const { error } = await supabase
    .from("blog_posts")
    .delete()
    .eq("id", id);
  if (error) { console.error("Error deleting blog:", error.message, error); throw error; }
};
