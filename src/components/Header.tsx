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
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Case Studies", href: "#clients" },
    { name: "Why Scalyze", href: "#why-scalyze" },
    { name: "Reviews", href: "#reviews" },
    { name: "About Us", href: "#founder" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 18 },
    show: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 280, damping: 26 },
    },
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 transition-all duration-300 ${
          isScrolled ? "pt-2 sm:pt-3" : "pt-3 sm:pt-5"
        }`}
      >
        <div
          className={`max-w-6xl mx-auto rounded-full px-3.5 sm:px-6 lg:px-7 py-2 sm:py-3 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8 transition-all duration-300 ${
            isScrolled
              ? "bg-white/95 dark:bg-[#0C142C]/95 backdrop-blur-md border border-[#DCE5FF] dark:border-slate-700/75 shadow-[0_12px_36px_-10px_rgba(26,75,255,0.16)] dark:shadow-[0_14px_38px_-10px_rgba(0,0,0,0.7)]"
              : "bg-white/92 dark:bg-[#0C142C]/90 backdrop-blur-md border border-[#E6ECFF] dark:border-slate-700/60 shadow-[0_10px_32px_-12px_rgba(26,75,255,0.12)] dark:shadow-[0_12px_34px_-12px_rgba(0,0,0,0.55)]"
          }`}
        >
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#"
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A4BFF] rounded-md whitespace-nowrap shrink-0 pl-1 sm:pl-0"
            aria-label="Scalyze Home"
          >
            <Logo className="h-[18px] sm:h-6 w-auto transition-transform duration-200 group-hover:scale-[1.02]" />
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-[#0D152E]/85 hover:text-[#1A4BFF] dark:text-slate-200 dark:hover:text-[#60A5FA] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Zone 3: Desktop/Tablet Primary Action + Theme Switch + Tablet Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              onClick={onToggleTheme}
              className="w-10 h-10 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-slate-600 hover:text-[#1A4BFF] hover:bg-[#EEF2FF] dark:text-slate-200 dark:hover:text-sky-300 dark:bg-slate-800/50 dark:hover:bg-slate-800 transition-colors duration-200 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#1A4BFF]"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="w-[18px] h-[18px] text-amber-300" /> : <Moon className="w-[18px] h-[18px] text-[#1A4BFF]" />}
            </button>

            <button
              id="btn-chat-now"
              onClick={onOpenChat}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-full transition-all duration-200 shadow-[0_8px_20px_-4px_rgba(26,75,255,0.48)] hover:shadow-[0_10px_24px_-4px_rgba(26,75,255,0.58)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#1A4BFF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0C142C]"
            >
              Book a Strategy Call
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#0D152E] dark:text-slate-100 hover:text-[#1A4BFF] hover:bg-[#EEF2FF] dark:bg-slate-800/50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Open Menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Menu Slide-over Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#040712] backdrop-blur-sm z-50 lg:hidden"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-[84vw] max-w-[340px] bg-white dark:bg-[#091024] border-l border-[#E6ECFF] dark:border-slate-800 shadow-2xl z-50 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#EEF2FF] dark:border-slate-800/90">
                <Logo className="h-5 w-auto" />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-11 h-11 rounded-full flex items-center justify-center text-slate-600 hover:text-[#1A4BFF] hover:bg-[#EEF2FF] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 px-5 flex flex-col justify-between gap-6">
                <motion.nav
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="flex flex-col gap-1"
                  aria-label="Mobile Navigation"
                >
                  {navLinks.map((link) => (
                    <motion.div key={link.name} variants={itemVariants}>
                      <a
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="group flex items-center justify-between px-3 py-3.5 rounded-xl text-base font-semibold text-[#0D152E] dark:text-slate-100 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] hover:bg-[#F5F8FF] dark:hover:bg-slate-800/60 transition-colors"
                      >
                        <span>{link.name}</span>
                        <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-[#1A4BFF] dark:group-hover:text-[#60A5FA] group-hover:translate-x-0.5 transition-all duration-200" />
                      </a>
                    </motion.div>
                  ))}
                </motion.nav>

                <div className="pt-5 border-t border-[#EEF2FF] dark:border-slate-800/90 space-y-4">
                  {/* Mobile Appearance Toggle */}
                  <button
                    onClick={onToggleTheme}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#F5F8FF] dark:bg-[#0F1834] border border-[#E2E8FF] dark:border-slate-800 text-sm font-semibold text-[#0D152E] dark:text-slate-100 cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      {isDark ? (
                        <Sun className="w-4 h-4 text-amber-300" />
                      ) : (
                        <Moon className="w-4 h-4 text-[#1A4BFF]" />
                      )}
                      <span>{isDark ? "Dark Mode" : "Light Mode"}</span>
                    </span>
                    <span className="text-xs font-medium text-[#1A4BFF] dark:text-[#60A5FA]">
                      Switch
                    </span>
                  </button>

                  <div className="bg-[#F5F8FF] dark:bg-[#0F1834] border border-[#E2E8FF] dark:border-slate-800 rounded-2xl p-4 text-center">
                    <p className="text-xs text-slate-600 dark:text-slate-300 mb-3.5 leading-relaxed">
                      Connect with our growth strategists directly on WhatsApp for a free audit.
                    </p>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onOpenChat();
                      }}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-full transition-all shadow-md shadow-[#1A4BFF]/25 active:scale-[0.98] cursor-pointer"
                    >
                      <MessageSquareCode className="w-4 h-4" />
                      Book a Strategy Call
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
