import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Calendar, MapPin, Clock, X, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEventQuery } from "@/hooks/useContent";

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [scrollProgress, setScrollProgress] = useState(0);
  const { data: event, isLoading } = useEventQuery(id);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header scrollProgress={scrollProgress} />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 animate-pulse">
            <div className="h-6 w-24 bg-muted rounded-full mb-4"></div>
            <div className="h-10 w-2/3 bg-muted rounded mb-4"></div>
            <div className="h-4 w-full bg-muted rounded mb-8"></div>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="h-6 bg-muted rounded"></div>
              <div className="h-6 bg-muted rounded"></div>
              <div className="h-6 bg-muted rounded"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 bg-muted rounded-2xl"></div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Header scrollProgress={scrollProgress} />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold mb-4">Event Not Found</h1>
          <p className="text-muted-foreground mb-8">The event you are looking for does not exist.</p>
          <Link to="/events">
            <Button>Back to Events</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header scrollProgress={scrollProgress} />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Link
            to="/events"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors font-medium text-sm"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Events
          </Link>

          {/* Title Section */}
          <div className="mb-10">
            <span className="inline-block bg-secondary text-secondary-foreground px-4 py-1 rounded-full text-sm font-medium mb-4">
              {event.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              {event.title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl">
              {event.description}
            </p>
          </div>

          {/* Event Details */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 p-6 bg-card border border-border rounded-2xl shadow-sm">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary shrink-0" />
              <span className="text-foreground font-medium">{event.date}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary shrink-0" />
              <span className="text-foreground font-medium">{event.time}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary shrink-0" />
              <span className="text-foreground font-medium">{event.location}</span>
            </div>
          </div>

          {/* Images Grid - 3 Per Row */}
          {event.images && event.images.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-foreground mb-6">Event Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {event.images.map((img, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl cursor-pointer bg-muted aspect-[4/3] group transition-all duration-300"
                    onClick={() => setSelectedImage(img)}
                  >
                    <img
                      src={img}
                      alt={`${event.title} ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>

          <img
            src={selectedImage}
            alt="Full view"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default EventDetail;
