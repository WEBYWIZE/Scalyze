import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 16 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 w-11 h-11 rounded-full bg-white/95 dark:bg-[#0F1834]/95 backdrop-blur-md text-[#0D152E] dark:text-white border border-[#DCE5FF] dark:border-slate-700 hover:border-[#1A4BFF] hover:text-[#1A4BFF] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA] shadow-[0_8px_24px_-6px_rgba(26,75,255,0.2)] dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.65)] flex items-center justify-center transition-all duration-200 group focus-visible:ring-2 focus-visible:ring-[#1A4BFF] cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
