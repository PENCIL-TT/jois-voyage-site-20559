import React, { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Event, slugify } from "@/lib/adminStore";
import { useEventsQuery } from "@/hooks/useContent";

export type { Event };

const Events = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { data: events = [], isLoading, isError } = useEventsQuery();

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
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-card rounded-3xl overflow-hidden border border-border shadow-sm animate-pulse"
                >
                  <div className="h-64 bg-muted"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-4 w-full bg-muted rounded"></div>
                    <div className="h-4 w-3/4 bg-muted rounded"></div>
                    <div className="space-y-2 pt-2">
                      <div className="h-3 w-1/2 bg-muted rounded"></div>
                      <div className="h-3 w-1/3 bg-muted rounded"></div>
                    </div>
                    <div className="h-10 w-full bg-muted rounded-xl mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="text-center py-20 text-red-500">
              Failed to load events. Please try again later.
            </div>
          ) : (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="group relative bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-border hover:-translate-y-2 flex flex-col"
                >
                  {/* Image Section */}
                  <Link
                    to={`/events/${slugify(event.title)}`}
                    className="relative block overflow-hidden bg-muted aspect-[4/3]"
                  >
                    {event.images?.[0] ? (
                      <img
                        src={event.images[0]}
                        alt={event.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        No image
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 pointer-events-none"></div>

                    {/* Category Badge */}
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-xs font-semibold text-primary shadow">
                      {event.category}
                    </span>

                    {/* Title on Image */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-lg font-bold text-white drop-shadow-sm line-clamp-1">
                        {event.title}
                      </h3>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                      {event.description}
                    </p>

                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4 text-primary shrink-0" />
                        <span>{event.date}</span>
                      </div>

                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary shrink-0" />
                        <span>{event.time}</span>
                      </div>

                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary shrink-0" />
                        <span className="truncate">{event.location}</span>
                      </div>
                    </div>

                    <Link
                      to={`/events/${slugify(event.title)}`}
                      className="inline-block w-full text-center py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors mt-auto"
                    >
                      View Gallery
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && !isError && events.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              No events found. Stay tuned for upcoming celebrations!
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
