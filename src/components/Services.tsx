import { Target, ShoppingCart, Zap, Layout, BarChart3, Lightbulb, MessageSquare, ShieldCheck, ArrowUpRight, LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { SERVICES_DATA } from "../data";

interface ServicesProps {
  highlightedServiceId?: string | null;
  onSelectService?: (id: string | null) => void;
  onOpenChat: () => void;
}

const getIcon = (name: string): LucideIcon => {
  switch (name) {
    case "Target":
      return Target;
    case "ShoppingCart":
      return ShoppingCart;
    case "Zap":
      return Zap;
    case "Layout":
      return Layout;
    case "BarChart3":
      return BarChart3;
    case "Lightbulb":
      return Lightbulb;
    case "MessageSquare":
      return MessageSquare;
    case "ShieldCheck":
      return ShieldCheck;
    default:
      return Target;
  }
};

export default function Services({ highlightedServiceId, onSelectService, onOpenChat }: ServicesProps) {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-white/80 dark:bg-[#080E20]/82 backdrop-blur-[2px] relative border-b border-[#E6ECFF] dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-10 sm:mb-16"
        >
          <p className="text-xs font-bold text-[#1A4BFF] dark:text-[#60A5FA] tracking-wide mb-2.5 sm:mb-3">
            Core Capabilities
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0D152E] dark:text-white tracking-tight leading-[1.14] sm:leading-[1.12] mb-3.5 sm:mb-4"
            style={{ textWrap: "balance" }}
          >
            Performance Marketing Solutions Built for Scale
          </h2>
          <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            From high-intent paid acquisition to conversion rate optimization and WhatsApp automation, every system is engineered around measurable revenue.
          </p>
        </motion.div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7">
          {SERVICES_DATA.map((service, idx) => {
            const IconComponent = getIcon(service.iconName);
            const isHighlighted = highlightedServiceId === service.id;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => onSelectService?.(isHighlighted ? null : service.id)}
                className={`group relative rounded-2xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  isHighlighted
                    ? "bg-[#F4F7FF] dark:bg-[#142044] border border-[#1A4BFF] dark:border-[#60A5FA] ring-2 ring-[#1A4BFF]/15 dark:ring-[#60A5FA]/20 shadow-[0_14px_34px_-12px_rgba(26,75,255,0.22)]"
                    : "bg-[#F9FBFF] dark:bg-[#0F1834]/90 hover:bg-white dark:hover:bg-[#142044] border border-[#E4EBFF] dark:border-slate-800/90 hover:border-[#1A4BFF]/45 dark:hover:border-[#60A5FA]/50 hover:shadow-[0_14px_32px_-14px_rgba(26,75,255,0.16)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center bg-[#EEF2FF] dark:bg-[#1A4BFF]/20 border border-[#DBE4FF] dark:border-[#60A5FA]/30 text-[#1A4BFF] dark:text-[#60A5FA] transition-transform duration-200 group-hover:scale-105"
                    >
                      <IconComponent className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-400 tabular-nums">
                      {num}.
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0D152E] dark:text-white mb-2 sm:mb-2.5 group-hover:text-[#1A4BFF] dark:group-hover:text-[#60A5FA] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-[#E8EEFF] dark:border-slate-800 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenChat();
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[#1A4BFF] dark:text-[#60A5FA] hover:text-[#143EE0] dark:hover:text-sky-300 transition-colors cursor-pointer"
                  >
                    <span>Discuss Strategy</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
