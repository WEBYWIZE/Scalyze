import { useState, useEffect, useRef } from "react";
import { CheckCircle2, UserCheck, Heart, Zap, TrendingUp } from "lucide-react";
import { motion, useInView } from "motion/react";

interface AnimatedCountProps {
  target: number;
  suffix?: string;
}

function AnimatedCount({ target, suffix = "" }: AnimatedCountProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    const end = target;
    if (end === 0) return;

    const totalDuration = 950;
    const steps = 30;
    const incrementTime = totalDuration / steps;
    const stepValue = end / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.round(stepValue * currentStep));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function WhyScalyze() {
  const checklist = [
    {
      title: "Founder-Led Collaboration",
      desc: "Work directly with senior growth architects, never junior account managers.",
    },
    {
      title: "No Long-Term Lock-ins",
      desc: "Flexible month-to-month partnerships backed by transparent attribution.",
    },
  ];

  const boutiqueMetrics = [
    {
      id: "m1",
      target: 100,
      suffix: "%",
      label: "Founder Focus",
      desc: "Direct WhatsApp & Slack support",
      icon: UserCheck,
    },
    {
      id: "m2",
      target: 40,
      suffix: "%+",
      label: "Revenue Lift",
      desc: "Across D2C & B2B growth clients",
      icon: TrendingUp,
    },
    {
      id: "m3",
      target: 94,
      suffix: "%",
      label: "Client Retention",
      desc: "Multi-quarter growth partnerships",
      icon: Heart,
    },
    {
      id: "m4",
      target: 24,
      suffix: "-Hr",
      label: "Rapid Execution",
      desc: "Daily bid & creative iterations",
      icon: Zap,
    },
  ];

  return (
    <section
      id="why-scalyze"
      className="py-14 sm:py-20 bg-[#0D152E] dark:bg-[#0B132B]/92 text-white relative overflow-hidden border-y border-white/10 dark:border-slate-800/90"
    >
      {/* Subtle electric blue radial light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(26,75,255,0.24),transparent_48%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_85%,rgba(56,189,248,0.12),transparent_48%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="space-y-2.5 sm:space-y-3"
            >
              <p className="text-xs font-bold text-[#60A5FA] tracking-wide">
                Why Scalyze
              </p>

              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.14] sm:leading-[1.12]">
                Direct Growth.
                <span className="block text-[#60A5FA] mt-0.5">
                  Zero Bureaucracy.
                </span>
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                No bloated layers or agency fluff. We partner directly with ambitious businesses to engineer predictable, high-converting acquisition systems.
              </p>
            </motion.div>

            {/* Checklist */}
            <div className="space-y-3 pt-1">
              {checklist.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-white/[0.05] border border-white/12"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-[#1A4BFF]/25 border border-[#60A5FA]/40 flex items-center justify-center text-[#60A5FA] mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Metrics Grid (2x2 on mobile and up) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {boutiqueMetrics.map((metric, index) => {
                const IconComp = metric.icon;

                return (
                  <motion.div
                    key={metric.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="p-4 sm:p-6 rounded-2xl bg-white/[0.05] border border-white/12 hover:border-[#60A5FA]/50 hover:bg-white/[0.08] transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                      <span className="text-[11px] sm:text-xs font-semibold text-slate-200 leading-snug">
                        {metric.label}
                      </span>
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#1A4BFF]/25 border border-[#60A5FA]/35 flex items-center justify-center text-[#60A5FA] shrink-0">
                        <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <AnimatedCount target={metric.target} suffix={metric.suffix} />
                      <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                        {metric.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
