import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS_DATA } from "../data";

export default function FAQs() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-24 bg-neutral-50/40 dark:bg-neutral-950/30 relative">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] dark:bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:24px_24px] opacity-25 dark:opacity-45 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#FE5201] dark:text-[#FF6B2B] uppercase tracking-widest block mb-3">
            FAQs
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 font-sans">
            Got questions? We've got answers. Explore how we structure our workflows and scaling models.
          </p>
        </div>

        {/* FAQs List Accordion */}
        <div className="space-y-4">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white dark:bg-neutral-900/70 border-orange-200 dark:border-[#FE5201]/35 shadow-md shadow-orange-500/5 dark:shadow-[#FE5201]/10"
                    : "bg-white/85 dark:bg-neutral-900/35 hover:bg-white dark:hover:bg-neutral-900/60 border-neutral-200/70 dark:border-neutral-800/60 shadow-xs"
                }`}
              >
                {/* Accordion Toggle Header Button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-sans select-none focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 ${isOpen ? "text-[#FE5201] dark:text-[#FF6B2B]" : "text-neutral-400 dark:text-neutral-500"}`} />
                    <span className="font-semibold text-sm sm:text-base text-neutral-800 dark:text-neutral-200 tracking-tight">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-full transition-transform duration-300 ${isOpen ? "bg-orange-50 dark:bg-[#FE5201]/15 text-[#FE5201] dark:text-[#FF6B2B] rotate-180" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-500"}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated Height Expansion Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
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
