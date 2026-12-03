import { useState, useEffect, useMemo } from "react";
import { ArrowRight, Calculator, Cpu, BarChart3, Filter, LayoutTemplate, LineChart, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

function buildGuillochePath(
  cx: number,
  cy: number,
  baseR: number,
  amp: number,
  petals: number,
  phase = 0,
  steps = 220
): string {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = baseR + amp * Math.cos(petals * t + phase);
    const x = cx + r * Math.cos(t);
    const y = cy + r * Math.sin(t);
    d += i === 0 ? `M${x.toFixed(1)} ${y.toFixed(1)}` : `L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

interface HeroProps {
  onOpenChat: () => void;
  onOpenCalculator: () => void;
  onSelectCapability: (serviceId: string) => void;
}

const HEADLINE_WORDS = ["Performance", "Marketing", "Agency", "for"];
const ROTATING_PHRASES = [
  "Your Business Growth",
  "Predictable Scale",
  "Profitable Revenue",
  "Higher ROAS & Leads",
];

export default function Hero({ onOpenChat, onOpenCalculator, onSelectCapability }: HeroProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);
  const rowOneCapabilities = [
    {
      label: "Meta Ads",
      serviceId: "service-1",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#0081FB] dark:text-[#38BDF8] fill-current shrink-0" aria-hidden="true">
          <path d="M16.9 6.5c-1.8 0-3.3 1-4.9 3.1-1.6-2.1-3.1-3.1-4.9-3.1-3 0-5.1 2.5-5.1 5.8 0 3.2 2.1 5.2 4.7 5.2 1.8 0 3.3-1 5.3-3.6 2 2.6 3.5 3.6 5.3 3.6 2.6 0 4.7-2 4.7-5.2 0-3.3-2.1-5.8-5.1-5.8zm-10.1 8.8c-1.4 0-2.5-1.1-2.5-3 0-2 1.1-3.5 2.8-3.5 1.1 0 2.1.7 3.6 2.7l.4.5-.4.6c-1.5 1.9-2.5 2.7-3.9 2.7zm10.4 0c-1.4 0-2.4-.8-3.9-2.7l-.4-.6.4-.5c1.5-2 2.5-2.7 3.6-2.7 1.7 0 2.8 1.5 2.8 3.5 0 1.9-1.1 3-2.5 3z" />
        </svg>
      ),
    },
    {
      label: "Google Ads",
      serviceId: "service-1",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M3.4 16.5L10.3 4.6a2.5 2.5 0 0 1 4.3 2.5L7.7 19a2.5 2.5 0 0 1-4.3-2.5Z" fill="#FBBC04" />
          <path d="M13.7 4.6l6.9 11.9a2.5 2.5 0 0 1-4.3 2.5L9.4 7.1a2.5 2.5 0 0 1 4.3-2.5Z" fill="#4285F4" />
          <circle cx="5.6" cy="17.7" r="2.5" fill="#34A853" />
        </svg>
      ),
    },
    {
      label: "AI Marketing",
      serviceId: "service-6",
      icon: <Cpu className="w-4 h-4 text-[#1A4BFF] dark:text-[#60A5FA] shrink-0" />,
    },
    {
      label: "Lead Generation",
      serviceId: "service-2",
      icon: <BarChart3 className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0" />,
    },
  ];

  const rowTwoCapabilities = [
    {
      label: "Funnel Optimization",
      serviceId: "service-4",
      icon: <Filter className="w-4 h-4 text-[#1A4BFF] dark:text-[#60A5FA] shrink-0" />,
    },
    {
      label: "Landing Page Design",
      serviceId: "service-4",
      icon: <LayoutTemplate className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />,
    },
    {
      label: "Analytics & Reporting",
      serviceId: "service-5",
      icon: <LineChart className="w-4 h-4 text-[#1A4BFF] dark:text-[#60A5FA] shrink-0" />,
    },
  ];

  const allCapabilities = [...rowOneCapabilities, ...rowTwoCapabilities];

  const guillocheLayers = useMemo(() => {
    const cx = 600;
    const cy = 600;

    // Layer A: Outer sweeping scalloped rosette ribbons + nested concentric wave bands
    const outerScallopsA = [445, 458, 471, 484, 497, 510].map((r) =>
      buildGuillochePath(cx, cy, r, 34, 14, 0)
    );
    const outerScallopsB = [528, 541, 554, 567, 580].map((r) =>
      buildGuillochePath(cx, cy, r, 30, 14, Math.PI / 14)
    );
    const midBraidedA = [318, 330, 342, 354, 366, 378].map((r) =>
      buildGuillochePath(cx, cy, r, 24, 10, 0)
    );
    const outerCircles = [285, 412, 520, 595];

    // Layer B: Counter-rotating interwoven inner rosette ribbons + luminous moiré wave
    const midBraidedB = [332, 345, 358, 371, 384].map((r) =>
      buildGuillochePath(cx, cy, r, 26, 10, Math.PI / 10)
    );
    const innerRosette = [180, 193, 206, 219, 232, 245, 258].map((r) =>
      buildGuillochePath(cx, cy, r, 15, 8, Math.PI / 8)
    );
    const innerCircles = [115, 132, 149, 166, 272, 398, 492];

    return {
      outerScallopsA,
      outerScallopsB,
      midBraidedA,
      outerCircles,
      midBraidedB,
      innerRosette,
      innerCircles,
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative sm:min-h-[90vh] pt-24 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 lg:pb-24 flex items-center justify-center overflow-hidden hero-mesh-bg border-b border-[#E6ECFF] dark:border-slate-800/80"
    >
      {/* Living Atmospheric Aura Orbs (Mint-Aqua Center + Lavender-Blue Corners) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="hero-aura-drift absolute left-[18%] sm:left-[26%] top-[18%] w-[280px] sm:w-[460px] h-[280px] sm:h-[420px] rounded-full blur-[72px] sm:blur-[95px] bg-[#C8F7A6]/45 dark:bg-[#10B981]/14 will-change-transform"
        />
        <div
          className="hero-aura-drift-slow absolute right-[14%] sm:right-[24%] top-[20%] w-[260px] sm:w-[440px] h-[260px] sm:h-[400px] rounded-full blur-[72px] sm:blur-[95px] bg-[#A7F3D0]/42 dark:bg-[#38BDF8]/14 will-change-transform"
        />
        <div
          className="hero-aura-drift absolute -bottom-24 -left-20 w-[340px] sm:w-[540px] h-[260px] sm:h-[380px] rounded-full blur-[80px] sm:blur-[110px] bg-[#A5B4FC]/45 dark:bg-[#3B82F6]/16 will-change-transform"
        />
        <div
          className="hero-aura-drift-slow absolute -bottom-24 -right-20 w-[340px] sm:w-[540px] h-[260px] sm:h-[380px] rounded-full blur-[80px] sm:blur-[110px] bg-[#B4C6FF]/48 dark:bg-[#6366F1]/18 will-change-transform"
        />
      </div>

      {/* Layer 1: Outer Scalloped Guilloché Rosette Mandala (Slow Clockwise Rotation) */}
      <svg
        viewBox="0 0 1200 1200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="hero-guilloche-cw absolute left-1/2 top-[44%] w-[145vmax] h-[145vmax] min-w-[920px] min-h-[920px] max-w-[1720px] max-h-[1720px] pointer-events-none opacity-80 dark:opacity-35 will-change-transform"
      >
        <g stroke="#8196F8" strokeWidth="1.25" strokeOpacity="0.28">
          {guillocheLayers.outerScallopsA.map((d, i) => (
            <path key={`osa-${i}`} d={d} />
          ))}
        </g>
        <g stroke="#93A5FD" strokeWidth="1.15" strokeOpacity="0.24">
          {guillocheLayers.outerScallopsB.map((d, i) => (
            <path key={`osb-${i}`} d={d} />
          ))}
        </g>
        <g stroke="#7C93F5" strokeWidth="1.15" strokeOpacity="0.22">
          {guillocheLayers.midBraidedA.map((d, i) => (
            <path key={`mba-${i}`} d={d} />
          ))}
          {guillocheLayers.outerCircles.map((r, i) => (
            <circle key={`oc-${i}`} cx="600" cy="600" r={r} strokeOpacity="0.2" />
          ))}
        </g>
      </svg>

      {/* Layer 2: Inner Interwoven Guilloché Rosette (Slow Counter-Clockwise Moiré Rotation) */}
      <svg
        viewBox="0 0 1200 1200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="hero-guilloche-ccw absolute left-1/2 top-[44%] w-[138vmax] h-[138vmax] min-w-[880px] min-h-[880px] max-w-[1640px] max-h-[1640px] pointer-events-none opacity-75 dark:opacity-30 will-change-transform"
      >
        <g stroke="#8DA2FB" strokeWidth="1.1" strokeOpacity="0.25">
          {guillocheLayers.midBraidedB.map((d, i) => (
            <path key={`mbb-${i}`} d={d} />
          ))}
        </g>
        <g stroke="#68A8F8" strokeWidth="1.1" strokeOpacity="0.24">
          {guillocheLayers.innerRosette.map((d, i) => (
            <path key={`ir-${i}`} d={d} />
          ))}
        </g>
        <g stroke="#93A5FD" strokeWidth="1.05" strokeOpacity="0.2">
          {guillocheLayers.innerCircles.map((r, i) => (
            <circle key={`ic-${i}`} cx="600" cy="600" r={r} />
          ))}
        </g>
      </svg>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Animated Obsidian Capsules */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-5 sm:mb-7 px-1">
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.04 }}
              whileHover={{ y: -2, scale: 1.03 }}
              className="capsule-float"
            >
              <div className="capsule-sheen inline-flex items-center justify-center px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#0A132C] dark:bg-[#0F1B3D] border border-slate-700/70 dark:border-[#60A5FA]/35 shadow-[0_10px_24px_-10px_rgba(10,19,44,0.58)] dark:shadow-[0_10px_26px_-8px_rgba(26,75,255,0.45)] hover:border-[#22D3EE]/70 transition-colors duration-200 text-[12.5px] sm:text-[13.5px] font-bold tracking-tight whitespace-nowrap">
                <span className="relative z-10 flex items-center">
                  <span className="text-[#22D3EE]">#Scale</span>
                  <span className="text-white">Faster</span>
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.14 }}
              whileHover={{ y: -2, scale: 1.02 }}
              className="capsule-float-delayed max-w-full"
            >
              <div className="capsule-sheen capsule-sheen-delayed inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#0A132C] dark:bg-[#0F1B3D] border border-slate-700/70 dark:border-[#60A5FA]/35 shadow-[0_10px_24px_-10px_rgba(10,19,44,0.58)] dark:shadow-[0_10px_26px_-8px_rgba(26,75,255,0.45)] hover:border-[#22D3EE]/70 transition-colors duration-200 text-[12px] sm:text-[13.5px] font-bold tracking-tight max-w-full">
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: [0, -10, 10, -4, 0] }}
                  transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 4.2, ease: "easeInOut" }}
                  className="relative z-10 inline-flex shrink-0"
                >
                  <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-200" />
                </motion.span>
                <span className="relative z-10 text-white leading-snug">
                  Performance Marketing Agency for Growth
                </span>
              </div>
            </motion.div>
          </div>

          {/* Dominant Centered Headline */}
          <h1
            className="font-display font-extrabold text-[#0D152E] dark:text-white tracking-tight leading-[1.12] sm:leading-[1.08] max-w-4xl mx-auto"
            style={{ fontSize: "clamp(1.95rem, 6vw, 4.3rem)", textWrap: "balance" }}
          >
            <span className="inline-flex flex-wrap items-center justify-center gap-x-[0.26em]">
              {HEADLINE_WORDS.map((word, index) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>

            <span className="block mt-1.5 sm:mt-2 min-h-[1.22em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_PHRASES[phraseIndex]}
                  initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block hero-shimmer-text pb-0.5"
                >
                  {ROTATING_PHRASES[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          {/* Clear Concrete Value Proposition */}
          <p className="mt-4 sm:mt-6 text-[15px] sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal px-1 sm:px-0">
            We help D2C Brands, SaaS, Healthcare, Education, Real Estate &amp; Startups scale faster with Meta Ads, Google Ads, AI Marketing and high-converting funnels.
          </p>

          {/* Single Dominant Primary CTA */}
          <div className="mt-7 sm:mt-9 w-full sm:w-auto flex flex-col items-center gap-3">
            <button
              onClick={onOpenChat}
              className="group w-full sm:w-auto max-w-xs sm:max-w-none min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base font-semibold text-white bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-full transition-all duration-200 shadow-[0_14px_32px_-6px_rgba(26,75,255,0.48)] hover:shadow-[0_18px_38px_-6px_rgba(26,75,255,0.58)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#1A4BFF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#060A17]"
            >
              <span>Get a Business Growth Audit</span>
              <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              onClick={onOpenCalculator}
              className="inline-block text-center text-[11.5px] sm:text-sm font-semibold text-slate-600 hover:text-[#1A4BFF] dark:text-slate-300 dark:hover:text-[#60A5FA] transition-colors cursor-pointer py-1.5 px-1 sm:px-2 leading-snug max-w-[330px] sm:max-w-none [text-wrap:balance]"
            >
              <Calculator className="inline-block w-3.5 h-3.5 mr-1.5 align-[-2.5px] shrink-0" aria-hidden="true" />
              <span>Estimate projected ROAS with our Growth Calculator</span>
            </button>
          </div>

          {/* Mobile Unified Capability Strip */}
          <div className="mt-8 w-full sm:hidden">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {allCapabilities.map((item) => (
                <button
                  key={item.label}
                  onClick={() => onSelectCapability(item.serviceId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full bg-white/92 hover:bg-white dark:bg-[#0F1834]/90 dark:hover:bg-[#162247] border border-[#DFE6FF] hover:border-[#1A4BFF]/40 dark:border-slate-700/80 dark:hover:border-[#60A5FA]/50 shadow-xs text-xs font-semibold text-[#0D152E] dark:text-slate-100 transition-all duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Desktop/Tablet 2-Row Capability Action Strip */}
          <div className="hidden sm:block mt-11 w-full max-w-4xl space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {rowOneCapabilities.map((item) => (
                <button
                  key={item.label}
                  onClick={() => onSelectCapability(item.serviceId)}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/90 hover:bg-white dark:bg-[#0F1834]/90 dark:hover:bg-[#162247] border border-[#DFE6FF] hover:border-[#1A4BFF]/40 dark:border-slate-700/80 dark:hover:border-[#60A5FA]/50 shadow-[0_6px_18px_-6px_rgba(26,75,255,0.12)] dark:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_10px_24px_-6px_rgba(26,75,255,0.2)] text-sm font-semibold text-[#0D152E] dark:text-slate-100 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {rowTwoCapabilities.map((item) => (
                <button
                  key={item.label}
                  onClick={() => onSelectCapability(item.serviceId)}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/90 hover:bg-white dark:bg-[#0F1834]/90 dark:hover:bg-[#162247] border border-[#DFE6FF] hover:border-[#1A4BFF]/40 dark:border-slate-700/80 dark:hover:border-[#60A5FA]/50 shadow-[0_6px_18px_-6px_rgba(26,75,255,0.12)] dark:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_10px_24px_-6px_rgba(26,75,255,0.2)] text-sm font-semibold text-[#0D152E] dark:text-slate-100 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Full-Width Quantified Proof Strip Below Hero */}
          <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[#DCE5FF]/80 dark:border-slate-800/90 w-full grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5 sm:gap-6 text-center">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0D152E] dark:text-white tabular-nums tracking-tight">
                100+
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-300 mt-1">
                Brands Scaled
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A4BFF] dark:text-[#60A5FA] tabular-nums tracking-tight">
                ₹50Cr+
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-300 mt-1">
                Ad Spend Managed
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0D152E] dark:text-white tabular-nums tracking-tight">
                300%
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-300 mt-1">
                Average ROI Delivered
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0D152E] dark:text-white tabular-nums tracking-tight">
                98%
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-300 mt-1">
                Client Retention Rate
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
