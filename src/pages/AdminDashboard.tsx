import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAdminLoggedIn, adminLogout } from "@/lib/adminAuth";
import {
  getEvents, addEvent, updateEvent, deleteEvent,
  getBlogs, addBlog, updateBlog, deleteBlog,
  Event, BlogPost,
} from "@/lib/adminStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LogOut, Plus, Pencil, Trash2, Calendar, BookOpen, X, Upload } from "lucide-react";
import RichTextEditor from "@/components/ui/RichTextEditor";
import { toast } from "sonner";

const fileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

type Tab = "events" | "blogs";

const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '');

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("events");
  const [events, setEvents] = useState<Event[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [editingEvent, setEditingEvent] = useState<Partial<Event> | null>(null);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPost> | null>(null);
  const [saving, setSaving] = useState(false);

  const refreshData = async () => {
    // Fetch events
    try {
      const e = await getEvents();
      setEvents(e);
    } catch (error) {
      console.error("Failed to load events:", error);
      toast.error("Failed to load events");
    }
    // Fetch blogs
    try {
      const b = await getBlogs();
      setBlogs(b);
    } catch (error) {
      console.error("Failed to load blogs:", error);
      toast.error("Failed to load blogs");
    }
  };

  useEffect(() => {
    if (!isAdminLoggedIn()) { navigate("/admin/login", { replace: true }); return; }
    refreshData();
  }, [navigate]);

  const handleLogout = () => { adminLogout(); navigate("/admin/login"); };

  // ─── Event CRUD ───
  const openNewEvent = () => setEditingEvent({ title: "", description: "", date: "", time: "", location: "", images: [], category: "" });
  const saveEvent = async () => {
    if (!editingEvent?.title || !editingEvent?.date) { toast.error("Title and date are required"); return; }
    setSaving(true);
    try {
      if (editingEvent.id) {
        await updateEvent(editingEvent.id, editingEvent);
        toast.success("Event updated");
      } else {
        const newEvent = await addEvent(editingEvent as Omit<Event, "id">);
        toast.success("Event created", {
          action: {
            label: "View Page",
            onClick: () => navigate(`/events/${slugify(newEvent.title)}`),
          },
        });
      }
      setEditingEvent(null);
      await refreshData();
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to save event");
    }
    setSaving(false);
  };
  const removeEvent = async (id: number) => {
    try {
      await deleteEvent(id);
      await refreshData();
      toast.success("Event deleted");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to delete event");
    }
  };

  // ─── Blog CRUD ───
  const openNewBlog = () => setEditingBlog({ title: "", excerpt: "", content: "", author: "", image_url: "", published_at: new Date().toISOString().split("T")[0] });
  const saveBlog = async () => {
    if (!editingBlog?.title) { toast.error("Title is required"); return; }
    setSaving(true);
    try {
      if (editingBlog.id) {
        await updateBlog(editingBlog.id, editingBlog);
        toast.success("Blog updated");
      } else {
        await addBlog(editingBlog as Omit<BlogPost, "id">);
        toast.success("Blog created");
      }
      setEditingBlog(null);
      await refreshData();
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to save blog");
    }
    setSaving(false);
  };
  const removeBlog = async (id: number) => {
    try {
      await deleteBlog(id);
      await refreshData();
      toast.success("Blog deleted");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to delete blog");
    }
  };

  // ─── Image upload for events ───
  const handleEventImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingEvent || !e.target.files) return;
    const files = Array.from(e.target.files);
    const newImages: string[] = [];
    for (const file of files) {
      newImages.push(await fileToDataUrl(file));
    }
    setEditingEvent({ ...editingEvent, images: [...(editingEvent.images || []), ...newImages] });
    e.target.value = "";
  };
  const removeImage = (index: number) => {
    if (!editingEvent) return;
    setEditingEvent({ ...editingEvent, images: (editingEvent.images || []).filter((_, i) => i !== index) });
  };

  // ─── Blog cover image upload ───
  const handleBlogImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingBlog || !e.target.files?.[0]) return;
    setEditingBlog({ ...editingBlog, image_url: await fileToDataUrl(e.target.files[0]) });
    e.target.value = "";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="font-bold text-lg text-foreground">JOIS Admin</h1>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2 text-muted-foreground">
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <Button variant={tab === "events" ? "default" : "outline"} onClick={() => setTab("events")} className="gap-2">
            <Calendar className="w-4 h-4" /> Events ({events.length})
          </Button>
          <Button variant={tab === "blogs" ? "default" : "outline"} onClick={() => setTab("blogs")} className="gap-2">
            <BookOpen className="w-4 h-4" /> Blogs ({blogs.length})
          </Button>
        </div>

        {/* ═══ EVENTS TAB ═══ */}
        {tab === "events" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-foreground">Manage Events</h2>
              <Button onClick={openNewEvent} className="gap-2"><Plus className="w-4 h-4" /> Add Event</Button>
            </div>

            {/* Event Form Modal */}
            {editingEvent && (
              <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
                <div className="bg-card rounded-2xl border border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-foreground">{editingEvent.id ? "Edit Event" : "New Event"}</h3>
                    <Button variant="ghost" size="icon" onClick={() => setEditingEvent(null)}><X className="w-4 h-4" /></Button>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Title *</Label>
                      <Input value={editingEvent.title || ""} onChange={e => setEditingEvent({ ...editingEvent, title: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea value={editingEvent.description || ""} onChange={e => setEditingEvent({ ...editingEvent, description: e.target.value })} rows={3} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Date *</Label>
                        <Input type="date" value={editingEvent.date || ""} onChange={e => setEditingEvent({ ...editingEvent, date: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Time</Label>
                        <Input value={editingEvent.time || ""} onChange={e => setEditingEvent({ ...editingEvent, time: e.target.value })} placeholder="9:00 AM - 12:30 PM" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Location</Label>
                        <Input value={editingEvent.location || ""} onChange={e => setEditingEvent({ ...editingEvent, location: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Input value={editingEvent.category || ""} onChange={e => setEditingEvent({ ...editingEvent, category: e.target.value })} placeholder="Sports, Academic, etc." />
                      </div>
                    </div>
                    {/* Images Upload */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Event Images</Label>
                        <label className="cursor-pointer">
                          <input type="file" accept="image/*" multiple onChange={handleEventImages} className="hidden" />
                          <span className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors">
                            <Upload className="w-3 h-3" /> Upload Images
                          </span>
                        </label>
                      </div>
                      {(editingEvent.images || []).length > 0 && (
                        <div className="grid grid-cols-4 gap-2">
                          {(editingEvent.images || []).map((img, idx) => (
                            <div key={idx} className="relative group rounded-lg overflow-hidden border border-border">
                              <img src={img} alt={`Event ${idx + 1}`} className="w-full h-20 object-cover" />
                              <button
                                type="button"
                                onClick={() => removeImage(idx)}
                                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-3 pt-4">
                      <Button onClick={saveEvent} disabled={saving} className="flex-1">{saving ? "Saving..." : "Save Event"}</Button>
                      <Button variant="outline" onClick={() => setEditingEvent(null)} className="flex-1">Cancel</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Events List */}
            <div className="space-y-4">
              {events.map(event => (
                <div key={event.id} className="bg-card rounded-xl border border-border p-4 flex items-start gap-4">
                  {event.images?.[0] && (
                    <img src={event.images[0]} alt="" className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground">{event.title}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">{event.description}</p>
                    <div className="flex gap-3 text-xs text-muted-foreground mt-1">
                      <span>{event.date ? new Date(event.date).toLocaleDateString() : ""}</span>
                      <span>{event.category}</span>
                      <span>{event.images?.length || 0} images</span>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button variant="ghost" size="icon" onClick={() => setEditingEvent(event)}><Pencil className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => removeEvent(event.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ BLOGS TAB ═══ */}
        {tab === "blogs" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-foreground">Manage Blogs</h2>
              <Button onClick={openNewBlog} className="gap-2"><Plus className="w-4 h-4" /> Add Blog</Button>
            </div>

            {/* Blog Form Modal */}
            {editingBlog && (
              <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
                <div className="bg-card rounded-2xl border border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-foreground">{editingBlog.id ? "Edit Blog" : "New Blog"}</h3>
                    <Button variant="ghost" size="icon" onClick={() => setEditingBlog(null)}><X className="w-4 h-4" /></Button>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Title *</Label>
                      <Input value={editingBlog.title || ""} onChange={e => setEditingBlog({ ...editingBlog, title: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Excerpt</Label>
                      <Textarea value={editingBlog.excerpt || ""} onChange={e => setEditingBlog({ ...editingBlog, excerpt: e.target.value })} rows={2} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-base font-semibold">Content (Rich Text Editor)</Label>
                      <RichTextEditor
                        value={editingBlog.content || ""}
                        onChange={content => setEditingBlog({ ...editingBlog, content })}
                        placeholder="Write your blog post here... Use the image button in the toolbar to upload photos."
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Author</Label>
                        <Input value={editingBlog.author || ""} onChange={e => setEditingBlog({ ...editingBlog, author: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Published Date</Label>
                        <Input type="date" value={editingBlog.published_at || ""} onChange={e => setEditingBlog({ ...editingBlog, published_at: e.target.value })} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Cover Image</Label>
                      <label className="cursor-pointer">
                        <input type="file" accept="image/*" onChange={handleBlogImage} className="hidden" />
                        <span className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors">
                          <Upload className="w-3 h-3" /> Upload Cover Image
                        </span>
                      </label>
                      {editingBlog.image_url && (
                        <div className="relative w-full h-32 rounded-lg overflow-hidden border border-border mt-2">
                          <img src={editingBlog.image_url} alt="Cover" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setEditingBlog({ ...editingBlog, image_url: "" })}
                            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-3 pt-4">
                      <Button onClick={saveBlog} disabled={saving} className="flex-1">{saving ? "Saving..." : "Save Blog"}</Button>
                      <Button variant="outline" onClick={() => setEditingBlog(null)} className="flex-1">Cancel</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Blogs List */}
            <div className="space-y-4">
              {blogs.map(blog => (
                <div key={blog.id} className="bg-card rounded-xl border border-border p-4 flex items-start gap-4">
                  {blog.image_url && (
                    <img src={blog.image_url} alt="" className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground">{blog.title}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">{blog.excerpt}</p>
                    <div className="flex gap-3 text-xs text-muted-foreground mt-1">
                      <span>{blog.published_at ? new Date(blog.published_at).toLocaleDateString() : ""}</span>
                      <span>{blog.author}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button variant="ghost" size="icon" onClick={() => setEditingBlog(blog)}><Pencil className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => removeBlog(blog.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
