import { ArrowRight, Calculator } from "lucide-react";
import { motion } from "motion/react";

interface FooterCTAProps {
  onOpenChat: () => void;
  onOpenCalculator: () => void;
}

export default function FooterCTA({ onOpenChat, onOpenCalculator }: FooterCTAProps) {
  return (
    <section className="py-12 sm:py-16 bg-white/80 dark:bg-[#080E20]/82 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0D152E] via-[#13296B] to-[#1A4BFF] border border-white/10 dark:border-[#60A5FA]/25 p-6 sm:p-12 lg:p-16 shadow-[0_24px_56px_-16px_rgba(26,75,255,0.35)] overflow-hidden text-center"
        >
          {/* Subtle architectural concentric ring accent */}
          <svg
            viewBox="0 0 800 400"
            fill="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          >
            <g stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1">
              {[120, 180, 240, 300, 360].map((r) => (
                <circle key={r} cx="400" cy="200" r={r} />
              ))}
            </g>
          </svg>

          <div className="relative z-10 max-w-2xl mx-auto space-y-4 sm:space-y-5">
            <p className="text-xs font-bold text-sky-300 tracking-wide">
              Ready to Scale Predictably?
            </p>

            <h2
              className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12] sm:leading-[1.1]"
              style={{ textWrap: "balance" }}
            >
              Get Your Free Business Growth Audit Today
            </h2>

            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-xl mx-auto">
              Let our growth architects audit your Meta Ads, Google Ads, and conversion funnel to map out your fastest path to profitable scale.
            </p>

            <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5">
              <button
                id="btn-chat-experts"
                onClick={onOpenChat}
                className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-[#0D152E] bg-white hover:bg-[#F1F5FF] rounded-full transition-all duration-200 shadow-lg active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Get a Business Growth Audit</span>
                <ArrowRight className="w-4.5 h-4.5 text-[#1A4BFF] transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                onClick={onOpenCalculator}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 text-sm font-semibold text-white bg-white/12 hover:bg-white/20 border border-white/25 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Calculator className="w-4 h-4" />
                <span>Try ROI Forecaster</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
