import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { getEvents as getStoredEvents } from "@/lib/adminStore";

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

export const MOCK_EVENTS: Event[] = [
  {
    id: 1,
    title: "Annual Sports Day 2026",
    description: "A day filled with energy, excitement, and team spirit! Join us as our little champions showcase their athletic skills in various track and field events.",
    date: "March 20, 2026",
    time: "9:00 AM - 12:30 PM",
    location: "JOIS Sports Ground",
    images: ["https://images.unsplash.com/photo-1561917443-6c5a9a4fca6e?auto=format&fit=crop&q=80&w=800"],
    category: "Sports",
  },
  {
    id: 2,
    title: "Science & Art Exhibition",
    description: "Witness the creativity and curiosity of our students as they present their science projects and artistic masterpieces to parents and guests.",
    date: "April 10, 2026",
    time: "10:00 AM - 3:00 PM",
    location: "School Auditorium",
    images: ["https://images.unsplash.com/photo-1564410267841-915d8e4d71ea?auto=format&fit=crop&q=80&w=800"],
    category: "Academic",
  },
  {
    id: 3,
    title: "Grandparents Day",
    description: "A special celebration to honor the love and wisdom of grandparents. Expect heartwarming performances, storytelling sessions, and fun activities.",
    date: "May 5, 2026",
    time: "4:00 PM - 6:00 PM",
    location: "Main Hall",
    images: ["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800"],
    category: "Celebration",
  },
];

const Events = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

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

  const events = getStoredEvents();
  const isLoading = false;
  const error = null;

  return (
    <div className="min-h-screen bg-background">
      <Header scrollProgress={scrollProgress} />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              📅 School Events
            </h1>
            <p className="text-lg text-muted-foreground">
              Stay updated with all the exciting events happening at Junior Odyssey International School
            </p>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading events...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20 text-red-500">Failed to load events. Please try again later.</div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
            {events?.map((event) => (
              <div
                key={event.id}
                className="bg-card rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-border"
              >
                {/* Image Gallery */}
                <div className="relative h-64 overflow-hidden">
                  <div className="flex h-full">
                    {event.images?.slice(0, 3).map((img, idx) => (
                      <div
                        key={idx}
                        className={`flex-1 ${idx === 0 ? "flex-[2]" : ""}`}
                      >
                        <img
                          src={img}
                          alt={`${event.title} ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {event.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <Link
                    to={`/events/${event.id}`}
                    className="mt-4 inline-flex items-center text-primary hover:text-primary/80 font-medium"
                  >
                    View Gallery →
                  </Link>
                </div>
              </div>
            ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Want to be part of our events?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join Junior Odyssey International School and give your child the opportunity to participate in exciting activities and events.
          </p>
          <Link
            to="/apply-now"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg font-medium transition-colors"
          >
            🚀 Apply Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Events;
