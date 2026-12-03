import { useState } from "react";
import { ArrowUpRight, X, CheckCircle2, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CASE_STUDIES_DATA } from "../data";

export default function CaseStudies() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [showMoreNotice, setShowMoreNotice] = useState(false);

  const caseStudyDetails: Record<
    string,
    {
      before: string;
      after: string;
      strategy: string[];
      outcomes: string[];
    }
  > = {
    "case-1": {
      before: "1.2x average ROAS with inconsistent ad fatigue",
      after: "3.2x ROAS maintained over a continuous 6-month scale",
      strategy: [
        "Re-structured ad account using a consolidated, simplified CBO architecture.",
        "Launched high-volume UGC video creative testing pipeline.",
        "Engineered custom landing pages optimized specifically for mobile checkouts.",
      ],
      outcomes: [
        "320% consistent increase in Return on Ad Spend (ROAS).",
        "Decreased average Customer Acquisition Cost (CAC) by 34%.",
        "Scaled monthly recurring e-commerce revenue by 4.5x.",
      ],
    },
    "case-2": {
      before: "High cost-per-lead (CPL) and low quality digital inquiries",
      after: "2.5x total qualified lead volume at a 40% lower Cost Per Lead",
      strategy: [
        "Implemented targeted local Search and Performance Max campaigns on Google Ads.",
        "Built high-intent lookalike audiences on Meta targeting active fitness searchers.",
        "Designed an automated lead-nurturing WhatsApp & SMS sequence to boost appointment rates.",
      ],
      outcomes: [
        "250% total net increase in qualified lead volume.",
        "42% decrease in cost-per-acquisition (CPL).",
        "Increased booked consultation conversion rates by 18%.",
      ],
    },
    "case-3": {
      before: "High trial signup dropoff and poor self-serve conversion ratios",
      after: "1.8x growth in self-serve trial signups with positive activation lift",
      strategy: [
        "Deployed multi-step landing page funnel clarifying SaaS product value in 5 seconds.",
        "Targeted warm decision-makers on LinkedIn and Meta with video product walk-throughs.",
        "Re-designed CTA flow and added real-world quantified proof.",
      ],
      outcomes: [
        "180% growth in trial signups within 90 days.",
        "22% lift in user-activation rates during first 7 days.",
        "Reduced customer churn rate during onboarding by 15%.",
      ],
    },
  };

  const activeCaseDetail = selectedCase ? CASE_STUDIES_DATA.find((c) => c.id === selectedCase) : null;
  const activeExtra = selectedCase ? caseStudyDetails[selectedCase] : null;

  return (
    <section
      id="clients"
      className="py-16 sm:py-24 bg-[#F7F9FF]/65 dark:bg-[#060A17]/75 border-b border-[#E6ECFF] dark:border-slate-800/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <p className="text-xs font-bold text-[#1A4BFF] dark:text-[#60A5FA] tracking-wide mb-2.5 sm:mb-3">
            Case Studies
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0D152E] dark:text-white tracking-tight mb-3.5 sm:mb-4"
            style={{ textWrap: "balance" }}
          >
            Real Results. Verified Impact.
          </h2>
          <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Explore how we help ambitious brands scale revenue profitably through disciplined media buying and funnel engineering.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {CASE_STUDIES_DATA.map((cs, idx) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => setSelectedCase(cs.id)}
              className="bg-white dark:bg-[#0F1834]/90 rounded-2xl overflow-hidden border border-[#E2E8FF] dark:border-slate-800/90 hover:border-[#1A4BFF]/45 dark:hover:border-[#60A5FA]/50 shadow-[0_8px_24px_-12px_rgba(26,75,255,0.1)] hover:shadow-[0_18px_36px_-14px_rgba(26,75,255,0.2)] transition-all duration-200 hover:-translate-y-1 flex flex-col h-full cursor-pointer group"
            >
              {/* Image Frame with Fallback Gradient */}
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#EEF2FF] to-[#DBEAFE] dark:from-[#142044] dark:to-[#0D152E]">
                <img
                  src={cs.image}
                  alt={cs.tag}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D152E]/55 via-[#0D152E]/10 to-transparent" />

                <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 dark:bg-[#0D152E]/95 flex items-center justify-center text-[#1A4BFF] dark:text-[#60A5FA] shadow-md sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                  <ArrowUpRight className="w-4.5 h-4.5" />
                </div>
              </div>

              {/* Text Context */}
              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-300 mb-2.5 sm:mb-3">
                    {cs.tag}
                  </p>

                  <div className="flex items-baseline gap-1.5 text-[#1A4BFF] dark:text-[#60A5FA] mb-1.5 sm:mb-2">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
                      {cs.result}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0D152E] dark:text-white group-hover:text-[#1A4BFF] dark:group-hover:text-[#60A5FA] transition-colors mb-2">
                    {cs.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cs.subtitle}
                  </p>
                </div>

                <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-[#EEF2FF] dark:border-slate-800 flex items-center gap-1 text-xs font-semibold text-[#1A4BFF] dark:text-[#60A5FA]">
                  <span>View Growth Breakdown</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Toggle */}
        <div className="mt-10 sm:mt-14 text-center space-y-3">
          <button
            onClick={() => setShowMoreNotice((prev) => !prev)}
            className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 text-sm font-semibold text-[#0D152E] dark:text-slate-100 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] bg-white dark:bg-[#0F1834] border border-[#DCE5FF] dark:border-slate-700 hover:border-[#1A4BFF]/50 dark:hover:border-[#60A5FA]/60 rounded-full transition-all duration-200 shadow-xs cursor-pointer"
          >
            View More Case Studies
          </button>
          {showMoreNotice && (
            <p className="text-xs text-slate-500 dark:text-slate-300 px-2">
              Tap any case study card above to inspect our exact before/after strategy and measurable outcomes.
            </p>
          )}
        </div>
      </div>

      {/* Case Study Detail Modal Overlay */}
      <AnimatePresence>
        {selectedCase && activeCaseDetail && activeExtra && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.72 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCase(null)}
              className="absolute inset-0 bg-[#040712] backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl bg-white dark:bg-[#0C142C] rounded-2xl overflow-hidden shadow-2xl z-10 border border-[#DCE5FF] dark:border-slate-700/80 flex flex-col max-h-[90dvh] sm:max-h-[85vh]"
            >
              <div className="relative h-40 sm:h-52 bg-[#EEF2FF] dark:bg-[#060A17] flex-shrink-0">
                <img
                  src={activeCaseDetail.image}
                  alt={activeCaseDetail.tag}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D152E]/90 via-[#0D152E]/40 to-transparent" />

                <button
                  onClick={() => setSelectedCase(null)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close case study"
                >
                  <X className="w-4.5 h-4.5" />
                </button>

                <div className="absolute bottom-4 left-5 sm:bottom-5 sm:left-6 text-white pr-12">
                  <p className="text-xs font-semibold text-sky-300 mb-1">
                    {activeCaseDetail.tag}
                  </p>
                  <h4 className="font-display text-lg sm:text-2xl font-bold tracking-tight">
                    {activeCaseDetail.result} {activeCaseDetail.title}
                  </h4>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#111C3D]/80 border border-slate-200/80 dark:border-slate-700/80">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-300 block mb-1">
                      Before Scalyze
                    </span>
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                      {activeExtra.before}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#EEF2FF] dark:bg-[#1A4BFF]/20 border border-[#DBE4FF] dark:border-[#60A5FA]/35">
                    <span className="text-xs font-bold text-[#1A4BFF] dark:text-[#60A5FA] block mb-1">
                      After Scaling
                    </span>
                    <p className="text-xs font-semibold text-[#0D152E] dark:text-white leading-relaxed">
                      {activeExtra.after}
                    </p>
                  </div>
                </div>

                <div>
                  <h5 className="font-display font-bold text-[#0D152E] dark:text-white text-sm mb-2.5 sm:mb-3">
                    Execution Strategy
                  </h5>
                  <ul className="space-y-2.5">
                    {activeExtra.strategy.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5 text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
                        <span className="text-[#1A4BFF] dark:text-[#60A5FA] font-bold select-none">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 sm:pt-5 border-t border-[#EEF2FF] dark:border-slate-800">
                  <h5 className="font-display font-bold text-[#0D152E] dark:text-white text-sm mb-2.5 sm:mb-3">
                    Measurable Outcomes
                  </h5>
                  <div className="space-y-2.5">
                    {activeExtra.outcomes.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#1A4BFF] dark:text-[#60A5FA] flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 border-t border-[#EEF2FF] dark:border-slate-800 bg-[#F9FBFF] dark:bg-[#090F22] flex items-center justify-end flex-shrink-0">
                <button
                  onClick={() => setSelectedCase(null)}
                  className="w-full sm:w-auto min-h-[42px] px-6 py-2.5 text-xs font-semibold text-white bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-full transition-colors cursor-pointer"
                >
                  Close Breakdown
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
