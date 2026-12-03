import { motion } from "motion/react";
import { MessageSquareCode, TrendingUp, ShieldCheck, MapPin, ArrowUpRight, Calendar } from "lucide-react";
import founderPhoto from "../assets/images/regenerated_image_1783151928014.png";
import coFounderPhoto from "../assets/images/regenerated_image_1786079862140.jpg";

interface FounderProps {
  onOpenChat: () => void;
}

export default function Founder({ onOpenChat }: FounderProps) {
  return (
    <section
      id="founder"
      className="py-16 sm:py-24 bg-white/80 dark:bg-[#080E20]/82 backdrop-blur-[2px] relative overflow-hidden border-b border-[#E6ECFF] dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <p className="text-xs font-bold text-[#1A4BFF] dark:text-[#60A5FA] tracking-wide mb-2.5 sm:mb-3">
            Leadership &amp; Strategy
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0D152E] dark:text-white tracking-tight"
            style={{ textWrap: "balance" }}
          >
            Meet Our Leadership
          </h2>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            The growth architects steering scientific media buying, revenue engineering, and enterprise brand scaling.
          </p>
        </div>

        {/* Co-Founders Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 lg:gap-8 mb-8 sm:mb-12">
          {/* Card 1: Mr. Ritesh Kumar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col"
          >
            <div className="relative bg-[#F9FBFF] dark:bg-[#0F1834]/90 border border-[#E2E8FF] dark:border-slate-800/90 hover:border-[#1A4BFF]/40 dark:hover:border-[#60A5FA]/50 p-5 sm:p-8 rounded-2xl shadow-[0_8px_24px_-12px_rgba(26,75,255,0.1)] hover:shadow-[0_18px_36px_-14px_rgba(26,75,255,0.18)] transition-all duration-200 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-5 sm:mb-6 text-center sm:text-left">
                <div className="relative flex-shrink-0">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-[#EEF2FF] dark:bg-slate-800 p-1 ring-1 ring-[#DBE4FF] dark:ring-slate-700">
                    <img
                      src={founderPhoto}
                      alt="Mr. Ritesh Kumar"
                      className="w-full h-full object-cover object-[25%_20%] rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div
                    className="absolute -bottom-1 -right-1 bg-[#1A4BFF] text-white p-1.5 rounded-full ring-2 ring-white dark:ring-[#0F1834]"
                    title="Verified Founder"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-xs font-bold text-[#1A4BFF] dark:text-[#60A5FA] mb-1">
                    Founder &amp; Head of Growth
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D152E] dark:text-white tracking-tight">
                    Mr. Ritesh Kumar
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-300 font-medium mt-1">
                    Performance Marketing Specialist &amp; Growth Architect
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 sm:mb-6">
                Engineered Scalyze to bring scientific media buying, high-cadence creative testing, and server-side conversion tracking to modern D2C and enterprise brands.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6 sm:mb-7 pt-4 sm:pt-5 border-t border-[#E6ECFF] dark:border-slate-800">
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">
                    Ad Spend Managed
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#0D152E] dark:text-white tabular-nums mt-0.5 block">
                    $3M+
                  </span>
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">
                    Average Scale
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#1A4BFF] dark:text-[#60A5FA] tabular-nums mt-0.5 block">
                    4.8x ROAS
                  </span>
                </div>
              </div>

              <div className="mt-auto">
                <button
                  onClick={onOpenChat}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-full transition-all shadow-[0_8px_20px_-6px_rgba(26,75,255,0.45)] active:scale-[0.98] cursor-pointer"
                >
                  <MessageSquareCode className="w-4 h-4" />
                  <span>Connect with Mr. Ritesh</span>
                  <ArrowUpRight className="w-4 h-4 opacity-80" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Mr. Krishna Bhadauriya */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col"
          >
            <div className="relative bg-[#F9FBFF] dark:bg-[#0F1834]/90 border border-[#E2E8FF] dark:border-slate-800/90 hover:border-[#1A4BFF]/40 dark:hover:border-[#60A5FA]/50 p-5 sm:p-8 rounded-2xl shadow-[0_8px_24px_-12px_rgba(26,75,255,0.1)] hover:shadow-[0_18px_36px_-14px_rgba(26,75,255,0.18)] transition-all duration-200 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-5 sm:mb-6 text-center sm:text-left">
                <div className="relative flex-shrink-0">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-[#EEF2FF] dark:bg-slate-800 p-1 ring-1 ring-[#DBE4FF] dark:ring-slate-700">
                    <img
                      src={coFounderPhoto}
                      alt="Mr. Krishna Bhadauriya"
                      className="w-full h-full object-cover object-[75%_20%] rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div
                    className="absolute -bottom-1 -right-1 bg-[#0D152E] dark:bg-[#2563EB] text-white p-1.5 rounded-full ring-2 ring-white dark:ring-[#0F1834]"
                    title="Verified Co-Founder"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-xs font-bold text-[#1A4BFF] dark:text-[#60A5FA] mb-1">
                    Co-Founder &amp; Growth Director
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D152E] dark:text-white tracking-tight">
                    Mr. Krishna Bhadauriya
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-300 font-medium mt-1">
                    Performance &amp; Business Scaling Director
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 sm:mb-6">
                Spearheads market penetration, client retention architecture, and high-impact revenue partnerships for multi-million dollar brand expansion trajectories.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6 sm:mb-7 pt-4 sm:pt-5 border-t border-[#E6ECFF] dark:border-slate-800">
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">
                    Brands Scaled
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#0D152E] dark:text-white tabular-nums mt-0.5 block">
                    100+
                  </span>
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">
                    Funnel Growth
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#1A4BFF] dark:text-[#60A5FA] tabular-nums mt-0.5 block">
                    3.5x Avg
                  </span>
                </div>
              </div>

              <div className="mt-auto">
                <button
                  onClick={onOpenChat}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#0D152E] hover:bg-[#1A4BFF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-full transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                >
                  <MessageSquareCode className="w-4 h-4" />
                  <span>Connect with Mr. Krishna</span>
                  <ArrowUpRight className="w-4 h-4 opacity-80" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Corporate Headquarters & Mission Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="bg-[#F7F9FF] dark:bg-[#0F1834]/90 border border-[#E2E8FF] dark:border-slate-800/90 rounded-2xl p-5 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Mission Statement */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <p className="text-xs font-bold text-[#1A4BFF] dark:text-[#60A5FA] tracking-wide">
                Founders' Core Directive
              </p>

              <blockquote className="text-base sm:text-xl font-display font-semibold text-[#0D152E] dark:text-slate-100 leading-relaxed">
                “At Scalyze, we reject vanity metrics like impressions or clicks. We focus strictly on contribution margins, acquisition profitability, and enterprise ROI.”
              </blockquote>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Led by <strong className="text-[#0D152E] dark:text-white">Mr. Ritesh Kumar</strong> and{" "}
                <strong className="text-[#0D152E] dark:text-white">Mr. Krishna Bhadauriya</strong>, Scalyze combines server-side conversion tracking, Meta agency infrastructure, and automated retention loops to generate predictable, compounding revenue.
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1 text-xs font-semibold text-[#0D152E] dark:text-slate-200">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#1A4BFF] dark:text-[#60A5FA]" />
                  <span>Scientific Media Buying</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquareCode className="w-4 h-4 text-[#1A4BFF] dark:text-[#60A5FA]" />
                  <span>Automated Retention Loops</span>
                </div>
              </div>
            </div>

            {/* Corporate Desk Info */}
            <div className="lg:col-span-5 bg-white dark:bg-[#070C1D]/95 p-5 sm:p-7 rounded-2xl border border-[#DCE5FF] dark:border-slate-800 space-y-5">
              <h4 className="text-xs font-bold text-[#0D152E] dark:text-white tracking-wide flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1A4BFF] dark:text-[#60A5FA]" />
                Corporate Headquarters
              </h4>

              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-start gap-2.5">
                  <span className="font-semibold text-[#0D152E] dark:text-slate-200 min-w-14 shrink-0">Address:</span>
                  <span className="leading-relaxed">
                    MAHARANA PRATAP PARK KE PAAS, PREM NAGAR, JHANSI 284003, UP, India
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-[#0D152E] dark:text-slate-200 min-w-14 shrink-0">Email:</span>
                  <a
                    href="mailto:scalyze.marketing@gmail.com"
                    className="text-[#1A4BFF] dark:text-[#60A5FA] font-medium hover:underline break-all py-0.5"
                  >
                    scalyze.marketing@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-[#0D152E] dark:text-slate-200 min-w-14 shrink-0">Phone:</span>
                  <a
                    href="https://wa.me/918112746307"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-bold text-[#0D152E] dark:text-white hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors py-0.5"
                  >
                    +91 81127 46307
                  </a>
                </div>
              </div>

              <div className="pt-1">
                <button
                  onClick={onOpenChat}
                  className="w-full min-h-[44px] py-3 px-4 bg-[#0D152E] hover:bg-[#1A4BFF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-semibold text-xs rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Strategic Growth Consultation</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
