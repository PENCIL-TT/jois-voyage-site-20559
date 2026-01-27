import { ArrowUp } from "lucide-react";

interface ScrollToTopButtonProps {
  scrollProgress: number;
}

export const ScrollToTopButton = ({ scrollProgress }: ScrollToTopButtonProps) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 p-3 rounded-full bg-[#0EA5E9] text-white shadow-2xl transition-all duration-500 hover:bg-[#0284c7] hover:scale-110 ${
        scrollProgress > 2
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10 pointer-events-none"
      }`}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
};
