import { useState, useEffect, useRef } from "react";
import { Quote, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  niche: string;
}

const INDIAN_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote: "Their WhatsApp Automation and Meta Ads strategy turned our boutique tea brand into a household name. Scaled to over 15,000 monthly orders with absolute mathematical precision.",
    author: "Rohan Mehta",
    role: "Founder",
    company: "The Chai Collective",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    niche: "Beverages & D2C",
  },
  {
    id: "t2",
    quote: "Finding an agency that treats your budget like their own is extremely rare. Working directly with Scalyze's core team helped us achieve an exceptional 4.2x ROAS in just 60 days!",
    author: "Priya Nair",
    role: "Co-Founder",
    company: "Bespoke Blooms",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    niche: "Lifestyle & Retail",
  },
  {
    id: "t3",
    quote: "Our customer acquisition cost (CAC) dropped by a massive 38% after implementing Scalyze's custom landing page optimization and premium Meta agency accounts.",
    author: "Amit Patel",
    role: "CEO",
    company: "Fintech Edge India",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    niche: "Fintech & SaaS",
  },
  {
    id: "t4",
    quote: "The end-to-end Shopify management and conversion optimization transformed our storefront. Our active site conversion rate increased from 1.2% to a steady 3.4% in weeks.",
    author: "Anjali Rao",
    role: "Creative Director",
    company: "Vanya Handcrafts",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    niche: "E-commerce & Art",
  },
  {
    id: "t5",
    quote: "Their Meta Verified Agency Account setup saved our campaigns during peak festive season. No spending caps, zero downtime, and instant professional support.",
    author: "Kabir Singh",
    role: "Growth Lead",
    company: "Drip Apparel",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop",
    niche: "Fashion & Apparel",
  },
  {
    id: "t6",
    quote: "Transparent, founder-led, and incredibly responsive. They implemented strategy changes within hours and delivered a 45% increase in verified patient bookings.",
    author: "Dr. Sunita Sharma",
    role: "Founder",
    company: "AyuCare Wellness",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    niche: "Healthcare & Wellness",
  },
];

export default function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slideNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % INDIAN_TESTIMONIALS.length);
  };

  const slidePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + INDIAN_TESTIMONIALS.length) % INDIAN_TESTIMONIALS.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        slideNext();
      }, 5000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, activeIndex]);

  const active = INDIAN_TESTIMONIALS[activeIndex];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 60 : -60,
      opacity: 0,
    }),
  };

  return (
    <section
      id="reviews"
      className="py-16 sm:py-22 bg-[#0D152E] dark:bg-[#0B132B]/92 text-white relative overflow-hidden border-y border-white/10 dark:border-slate-800/90"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgba(26,75,255,0.24),transparent_58%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-2.5 sm:space-y-3 mb-9 sm:mb-12">
          <p className="text-xs font-bold text-[#60A5FA] tracking-wide">
            Client Success
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight"
            style={{ textWrap: "balance" }}
          >
            Trusted by Fast-Growing Indian Brands
          </h2>
          <p className="text-sm text-slate-300 max-w-lg mx-auto">
            See how D2C brands, SaaS teams, and founders scale profitably with our direct performance systems.
          </p>
        </div>

        {/* Carousel Block */}
        <div
          className="relative rounded-2xl bg-white/[0.05] dark:bg-[#111C3D]/70 border border-white/12 p-5 sm:p-10 lg:p-12 overflow-hidden min-h-[300px] sm:min-h-[300px] flex flex-col justify-between"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          <div className="relative flex-grow flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={active.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center w-full"
              >
                {/* Left Text Block */}
                <div className="md:col-span-8 space-y-4 sm:space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#60A5FA]">
                    <Quote className="w-4 h-4 fill-current shrink-0" />
                    <span>{active.niche}</span>
                    <span aria-hidden="true" className="text-slate-500">·</span>
                    <span className="text-slate-300">Verified Client</span>
                  </div>

                  <blockquote className="text-[15px] sm:text-lg md:text-xl font-medium text-slate-100 leading-relaxed">
                    “{active.quote}”
                  </blockquote>

                  {/* Mobile Compact Author Row + Desktop Text */}
                  <div className="pt-1 flex items-center gap-3.5">
                    <div className="md:hidden w-12 h-12 rounded-xl overflow-hidden border border-white/20 bg-[#131F42] shrink-0">
                      <img
                        src={active.avatar}
                        alt={active.author}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-white">
                        {active.author}
                      </h4>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {active.role}, <span className="text-sky-300 font-semibold">{active.company}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Desktop Right Portrait */}
                <div className="hidden md:flex md:col-span-4 justify-end">
                  <div className="relative w-44 h-44 rounded-2xl overflow-hidden border border-white/15 bg-[#131F42]">
                    <img
                      src={active.avatar}
                      alt={active.author}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D152E]/40 via-transparent to-transparent" />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-3 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/12 z-20">
            <div className="flex items-center gap-1.5 sm:gap-2">
              {INDIAN_TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className="group relative py-2.5 px-1 focus:outline-none cursor-pointer"
                  aria-label={`Go to testimonial ${idx + 1}`}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-200 ${
                      idx === activeIndex ? "w-6 sm:w-7 bg-[#4F7BFF]" : "w-2 bg-slate-600 group-hover:bg-slate-400"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-[#60A5FA] bg-white/[0.06] flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer"
                title={isPlaying ? "Pause Autoplay" : "Play Autoplay"}
                aria-label={isPlaying ? "Pause Autoplay" : "Play Autoplay"}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={slidePrev}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-[#60A5FA] bg-white/[0.06] flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={slideNext}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-[#60A5FA] bg-white/[0.06] flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
