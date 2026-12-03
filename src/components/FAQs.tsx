import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS_DATA } from "../data";

export default function FAQs() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-16 sm:py-24 bg-[#F7F9FF]/65 dark:bg-[#060A17]/75 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <p className="text-xs font-bold text-[#1A4BFF] dark:text-[#60A5FA] tracking-wide mb-2.5 sm:mb-3">
            Frequently Asked Questions
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-extrabold text-[#0D152E] dark:text-white tracking-tight mb-3.5 sm:mb-4"
            style={{ textWrap: "balance" }}
          >
            Everything You Need to Know
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Explore how we structure onboarding, creative testing, and live attribution reporting.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-3 sm:space-y-3.5">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-white dark:bg-[#111C3D] border-[#1A4BFF]/40 dark:border-[#60A5FA]/50 shadow-[0_12px_28px_-14px_rgba(26,75,255,0.2)]"
                    : "bg-white/90 dark:bg-[#0F1834]/85 hover:bg-white dark:hover:bg-[#142044] border-[#E2E8FF] dark:border-slate-800/90"
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 select-none focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-sm sm:text-base text-[#0D152E] dark:text-slate-100 tracking-tight leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "bg-[#EEF2FF] dark:bg-[#1A4BFF]/25 text-[#1A4BFF] dark:text-[#60A5FA] rotate-180"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                    >
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#EEF2FF] dark:border-slate-800 text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
