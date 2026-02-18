import { Event, MOCK_EVENTS } from "@/pages/Events";
import { BlogPost, MOCK_BLOGS } from "@/pages/Blog";

const EVENTS_KEY = "jois_events";
const BLOGS_KEY = "jois_blogs";

// ─── Events ───

export const getEvents = (): Event[] => {
  const stored = localStorage.getItem(EVENTS_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch { /* fall through */ }
  }
  return MOCK_EVENTS;
};

export const saveEvents = (events: Event[]) => {
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
};

export const addEvent = (event: Omit<Event, "id">): Event => {
  const events = getEvents();
  const newEvent: Event = { ...event, id: Date.now() };
  events.unshift(newEvent);
  saveEvents(events);
  return newEvent;
};

export const updateEvent = (id: number, updates: Partial<Event>) => {
  const events = getEvents().map(e => e.id === id ? { ...e, ...updates } : e);
  saveEvents(events);
};

export const deleteEvent = (id: number) => {
  saveEvents(getEvents().filter(e => e.id !== id));
};

// ─── Blogs ───

export const getBlogs = (): BlogPost[] => {
  const stored = localStorage.getItem(BLOGS_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch { /* fall through */ }
  }
  return MOCK_BLOGS;
};

export const saveBlogs = (blogs: BlogPost[]) => {
  localStorage.setItem(BLOGS_KEY, JSON.stringify(blogs));
};

export const addBlog = (blog: Omit<BlogPost, "id">): BlogPost => {
  const blogs = getBlogs();
  const newBlog: BlogPost = { ...blog, id: Date.now() };
  blogs.unshift(newBlog);
  saveBlogs(blogs);
  return newBlog;
};

export const updateBlog = (id: number, updates: Partial<BlogPost>) => {
  const blogs = getBlogs().map(b => b.id === id ? { ...b, ...updates } : b);
  saveBlogs(blogs);
};

export const deleteBlog = (id: number) => {
  saveBlogs(getBlogs().filter(b => b.id !== id));
};
