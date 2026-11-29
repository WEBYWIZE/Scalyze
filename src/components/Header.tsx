import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, MessageSquareCode, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";

interface HeaderProps {
  onOpenChat: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Header({ onOpenChat, isDark, onToggleTheme }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Clients", href: "#clients" },
    { name: "Why Scalyze?", href: "#why-scalyze" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQs", href: "#faqs" },
  ];

  // Framer Motion staggered variants for mobile nav drawer links
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 25 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "spring", stiffness: 260, damping: 25 } 
    },
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/85 dark:bg-[#09090B]/85 backdrop-blur-md shadow-sm border-b border-neutral-200/70 dark:border-neutral-800/60 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center group focus:outline-none">
              <Logo className="h-8 sm:h-9 w-auto transition-transform duration-300 group-hover:scale-[1.03]" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-neutral-600 hover:text-[#FE5201] dark:text-neutral-300 dark:hover:text-[#FF6B2B] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden md:flex items-center gap-4">
              {/* Theme Toggle Button */}
              <button
                onClick={onToggleTheme}
                className="p-2 rounded-full text-neutral-600 hover:text-[#FE5201] hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-[#FF6B2B] dark:hover:bg-neutral-900 transition-all duration-200 cursor-pointer"
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? (
                  <Sun className="w-4.5 h-4.5 text-[#FF6B2B] animate-[spin_40s_linear_infinite]" />
                ) : (
                  <Moon className="w-4.5 h-4.5 text-[#FE5201]" />
                )}
              </button>

              {/* CTA Button */}
              <motion.button
                id="btn-chat-now"
                onClick={onOpenChat}
                animate={{
                  scale: [1, 1.03, 1],
                  boxShadow: [
                    "0 4px 6px -1px rgba(254, 82, 1, 0.18), 0 2px 4px -1px rgba(254, 82, 1, 0.08)",
                    "0 0 14px 3px rgba(254, 82, 1, 0.32)",
                    "0 4px 6px -1px rgba(254, 82, 1, 0.18), 0 2px 4px -1px rgba(254, 82, 1, 0.08)"
                  ]
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[#FE5201] hover:bg-[#E04700] rounded-full transition-all duration-300 shadow-md shadow-[#FE5201]/20 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                Chat Now
              </motion.button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={onToggleTheme}
                className="p-2 rounded-full text-neutral-600 hover:text-[#FE5201] hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-[#FF6B2B] dark:hover:bg-neutral-900 transition-all duration-200 cursor-pointer"
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? (
                  <Sun className="w-4.5 h-4.5 text-[#FF6B2B]" />
                ) : (
                  <Moon className="w-4.5 h-4.5 text-[#FE5201]" />
                )}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 text-neutral-700 dark:text-neutral-300 hover:text-[#FE5201] focus:outline-none cursor-pointer"
                aria-label="Open Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Slide-over Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop with elegant blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 md:hidden"
            />

            {/* Drawer sliding in gracefully from the right */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white dark:bg-[#0B0B0D] border-l border-neutral-200/70 dark:border-neutral-800/80 shadow-2xl z-50 md:hidden flex flex-col"
            >
              {/* Header inside drawer */}
              <div className="flex items-center justify-between p-5 border-b border-neutral-200/70 dark:border-neutral-800/80">
                <div className="flex items-center">
                  <Logo className="h-7 w-auto" />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={onToggleTheme}
                    className="p-2 rounded-full text-neutral-500 hover:text-[#FE5201] hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-[#FF6B2B] dark:hover:bg-neutral-900 transition-all duration-200 cursor-pointer"
                    title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  >
                    {isDark ? (
                      <Sun className="w-5 h-5 text-[#FF6B2B]" />
                    ) : (
                      <Moon className="w-5 h-5 text-[#FE5201]" />
                    )}
                  </button>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-neutral-500 hover:text-[#FE5201] hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-[#FF6B2B] dark:hover:bg-neutral-900 rounded-xl transition-all duration-200 focus:outline-none cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto py-8 px-6 flex flex-col justify-between">
                {/* Navigation Links with Staggered Entrance Animations */}
                <motion.nav 
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="flex flex-col gap-6"
                >
                  {navLinks.map((link) => (
                    <motion.div key={link.name} variants={itemVariants}>
                      <a
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="group flex items-center justify-between text-lg font-medium text-neutral-800 dark:text-neutral-200 hover:text-[#FE5201] dark:hover:text-[#FF6B2B] transition-colors"
                      >
                        <span>{link.name}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#FE5201] dark:text-[#FF6B2B]" />
                      </a>
                    </motion.div>
                  ))}
                </motion.nav>

                {/* Bottom CTA Panel */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="pt-6 border-t border-neutral-200/70 dark:border-neutral-800/80 space-y-4"
                >
                  <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200/60 dark:border-neutral-800/60 rounded-2xl p-4 text-center">
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-3.5 font-sans leading-relaxed">
                      Need immediate assistance? Connect with our growth team directly on WhatsApp.
                    </p>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onOpenChat();
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#FE5201] hover:bg-[#E04700] rounded-full transition-all duration-300 shadow-md shadow-[#FE5201]/20 active:scale-95 cursor-pointer"
                    >
                      <MessageSquareCode className="w-4.5 h-4.5" />
                      Chat on WhatsApp
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
