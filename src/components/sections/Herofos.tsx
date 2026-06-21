import React, { useState, useEffect } from "react";

export const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);

  // Replace these strings with your actual image paths
  const images = [
    "/your-image-1.jpg", 
    "/your-image-2.jpg"
  ];

  // Automatically switch images every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev === 0 ? 1 : 0));
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full min-h-[100dvh] bg-black flex items-center justify-center overflow-hidden"
    >
      {images.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-1000 ease-in-out ${
            currentImage === index ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={src}
            alt={`Hero display ${index + 1}`}
            // aspect-video forces 16:9, object-contain ensures the full image is visible without cropping
            className="w-full h-full aspect-video object-contain"
          />
        </div>
      ))}
    </section>
  );
};
