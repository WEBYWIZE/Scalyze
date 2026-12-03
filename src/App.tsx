import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyScalyze from "./components/WhyScalyze";
import CaseStudies from "./components/CaseStudies";
import Testimonial from "./components/Testimonial";
import Founder from "./components/Founder";
import FAQs from "./components/FAQs";
import FooterCTA from "./components/FooterCTA";
import Footer from "./components/Footer";
import ChatModal from "./components/ChatModal";
import BackToTop from "./components/BackToTop";
import ScrollProgressBar from "./components/ScrollProgressBar";
import LiveBackground from "./components/LiveBackground";

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    try {
      const saved = localStorage.getItem("scalyze-theme-v2");
      if (saved === "dark" || saved === "light") return saved;
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      }
    } catch {
      // ignore storage errors
    }
    return "light";
  });
  const [highlightedServiceId, setHighlightedServiceId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const metaTheme = document.getElementById("meta-theme-color");
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.backgroundColor = "#060A17";
      root.style.colorScheme = "dark";
      if (metaTheme) metaTheme.setAttribute("content", "#060A17");
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#F7F9FF";
      root.style.colorScheme = "light";
      if (metaTheme) metaTheme.setAttribute("content", "#F7F9FF");
    }
    try {
      localStorage.setItem("scalyze-theme-v2", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleOpenChat = () => {
    window.open(
      "https://wa.me/918112746307?text=Hi%20Scalyze,%20I'm%20interested%20in%20a%20Business%20Growth%20Audit!",
      "_blank"
    );
  };

  const handleOpenGrowthDrawer = () => {
    setIsChatOpen(true);
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  const handleSelectCapability = (serviceId: string) => {
    setHighlightedServiceId(serviceId);
    const servicesEl = document.getElementById("services");
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const isDark = theme === "dark";

  return (
    <div className="min-h-[100dvh] flex flex-col justify-between selection:bg-[#1A4BFF]/15 selection:text-[#1A4BFF] dark:selection:bg-[#4F7BFF]/35 dark:selection:text-white transition-colors duration-300">
      {/* Subtle Ambient Canvas */}
      <LiveBackground isDark={isDark} />

      {/* Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 1. Floating Pill Header */}
      <Header
        onOpenChat={handleOpenChat}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-x-clip">
        {/* 2. Hero Section */}
        <motion.div
          id="hero-section-container"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <Hero
            onOpenChat={handleOpenChat}
            onOpenCalculator={handleOpenGrowthDrawer}
            onSelectCapability={handleSelectCapability}
          />
        </motion.div>

        {/* 3. Services Section */}
        <motion.div
          id="services-section-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <Services
            highlightedServiceId={highlightedServiceId}
            onSelectService={setHighlightedServiceId}
            onOpenChat={handleOpenChat}
          />
        </motion.div>

        {/* 4. Why Scalyze Section */}
        <motion.div
          id="why-scalyze-section-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <WhyScalyze />
        </motion.div>

        {/* 5. Case Studies Section */}
        <motion.div
          id="case-studies-section-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <CaseStudies />
        </motion.div>

        {/* 6. Testimonials Section */}
        <motion.div
          id="testimonial-section-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <Testimonial />
        </motion.div>

        {/* 7. Leadership & Headquarters Section */}
        <motion.div
          id="founder-section-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <Founder onOpenChat={handleOpenChat} />
        </motion.div>

        {/* 8. FAQs Section */}
        <motion.div
          id="faqs-section-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <FAQs />
        </motion.div>

        {/* 9. Final CTA Banner */}
        <motion.div
          id="footer-cta-section-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <FooterCTA onOpenChat={handleOpenChat} onOpenCalculator={handleOpenGrowthDrawer} />
        </motion.div>
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* ROI Forecaster & AI Growth Drawer */}
      <ChatModal isOpen={isChatOpen} onClose={handleCloseChat} />

      {/* Back to top */}
      <BackToTop />
    </div>
  );
}
