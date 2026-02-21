import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { getEvents, Event } from "@/lib/adminStore";

export type { Event };

const slugify = (text: string) =>
  text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w\-]+/g, "");

const Events = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setScrollProgress((totalScroll / windowHeight) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    getEvents()
      .then(setEvents)
      .catch(() => setError("Failed to load events"))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      <Header scrollProgress={scrollProgress} />

      {/* Hero Section */}
      <section className="pt-28 pb-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6">
            Our School Events
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Celebrating creativity, culture, and learning through exciting
            events at Junior Odyssey International School.
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading events...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20 text-red-500">{error}</div>
          ) : (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {events?.map((event) => (
                <div
                  key={event.id}
                  className="group relative bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-border hover:-translate-y-2"
                >
                  {/* Image Section */}
                  <Link
                    to={`/events/${slugify(event.title)}`}
                    className="relative block overflow-hidden"
                  >
                    {event.images?.[0] && (
                      <img
                        src={event.images[0]}
                        alt={event.title}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80"></div>

                    {/* Category Badge */}
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-xs font-semibold text-primary shadow">
                      {event.category}
                    </span>

                    {/* Title on Image */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-lg font-bold text-white">
                        {event.title}
                      </h3>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                      {event.description}
                    </p>

                    <div className="space-y-2 text-sm mb-4">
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
                      to={`/events/${slugify(event.title)}`}
                      className="inline-block w-full text-center py-2 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                    >
                      View Gallery
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Be Part of Our Celebrations
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-white/90">
            Join Junior Odyssey International School and let your child grow,
            explore, and shine through engaging school events.
          </p>

          <Link
            to="/apply-now"
            className="inline-flex items-center justify-center px-10 py-4 rounded-2xl bg-white text-primary font-semibold shadow-xl hover:scale-105 transition-transform"
          >
            Apply Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Events;
