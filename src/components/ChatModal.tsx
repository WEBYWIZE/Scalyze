import { useState, useRef, useEffect, FormEvent } from "react";
import { X, Send, Calculator, MessageSquare, TrendingUp, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  sender: "bot" | "user";
  text: string;
  time: string;
}

export default function ChatModal({ isOpen, onClose }: ChatModalProps) {
  const [activeTab, setActiveTab] = useState<"calculator" | "consultant">("calculator");

  // ROI Calculator States
  const [adSpend, setAdSpend] = useState<number>(100000);
  const [industry, setIndustry] = useState<"d2c" | "fitness" | "saas">("d2c");
  const [currentRoas, setCurrentRoas] = useState<number>(1.5);

  // Consultant Chat States
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hi! Ask me about Meta Ads, Google Ads, landing page funnels, or schedule a free 15-minute growth audit with our team.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const calculateOutcomes = () => {
    let projectedRoas = 3.2;
    if (industry === "d2c") projectedRoas = 3.5;
    else if (industry === "fitness") projectedRoas = 3.0;
    else if (industry === "saas") projectedRoas = 2.8;

    const currentRevenue = adSpend * currentRoas;
    const projectedRevenue = adSpend * projectedRoas;
    const revenueGrowth = Math.max(0, projectedRevenue - currentRevenue);

    return {
      projectedRoas,
      projectedRevenue: projectedRevenue.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }),
      revenueGrowth: revenueGrowth.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }),
      expectedCacReduction: "25% - 40%",
    };
  };

  const outcomes = calculateOutcomes();

  const handleSendMessage = () => {
    if (!userInput.trim()) return;

    const newUserMessage: ChatMessage = {
      sender: "user",
      text: userInput,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    const query = userInput.toLowerCase();
    setUserInput("");
    setIsTyping(true);

    setTimeout(() => {
      let responseText =
        "Great question! During our free audit, we evaluate your creative CTR, pixel/CAPI tracking accuracy, and funnel conversion rate. Would you like to book a 15-minute audit call?";

      if (query.includes("meta") || query.includes("facebook") || query.includes("instagram")) {
        responseText =
          "Meta Ads scale best with consolidated CBO campaign structures, broad targeting, and weekly UGC creative iteration. Let's review your Meta ad account together.";
      } else if (query.includes("google") || query.includes("search") || query.includes("pmax")) {
        responseText =
          "For Google Ads, we pair high-intent search campaigns with disciplined negative keyword sculpting and Performance Max asset groups to eliminate wasted spend.";
      } else if (query.includes("cro") || query.includes("landing") || query.includes("conversion")) {
        responseText =
          "High-speed, mobile-first landing pages directly lower your acquisition cost and lift conversion rate by 25%–35%.";
      } else if (query.includes("pricing") || query.includes("cost") || query.includes("charge")) {
        responseText =
          "We tailor retainer structures around your growth stage and monthly ad spend. Submit your details below or message us on WhatsApp at +91 81127 46307 for a custom proposal.";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: responseText,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim()) return;

    setIsTyping(true);
    setTimeout(() => {
      setIsBooked(true);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: `Thank you, ${bookingName}! Your Free Business Growth Audit request is confirmed. Our growth strategist will email ${bookingEmail} within 4 business hours with calendar options.`,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#040712] backdrop-blur-xs"
          />

          {/* Side Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 250 }}
            className="relative w-full max-w-lg h-[100dvh] bg-white dark:bg-[#0C142C] shadow-2xl z-10 flex flex-col border-l border-[#E2E8FF] dark:border-slate-800"
          >
            {/* Header */}
            <div className="px-4 py-4 sm:p-6 border-b border-[#EEF2FF] dark:border-slate-800 bg-[#F9FBFF] dark:bg-[#090F22] flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] dark:bg-[#1A4BFF]/20 border border-[#DBE4FF] dark:border-[#60A5FA]/30 flex items-center justify-center text-[#1A4BFF] dark:text-[#60A5FA]">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0D152E] dark:text-white">
                    Scalyze Growth Center
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    ROI Forecaster &amp; Strategy Desk
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-[#1A4BFF] hover:bg-[#EEF2FF] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close Growth Center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 border-b border-[#EEF2FF] dark:border-slate-800 bg-white dark:bg-[#0C142C] flex-shrink-0">
              <button
                onClick={() => setActiveTab("calculator")}
                className={`py-3.5 min-h-[44px] text-xs font-bold flex items-center justify-center gap-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "calculator"
                    ? "border-[#1A4BFF] text-[#1A4BFF] dark:border-[#60A5FA] dark:text-[#60A5FA]"
                    : "border-transparent text-slate-500 hover:text-[#0D152E] dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Calculator className="w-4 h-4" />
                ROI Forecaster
              </button>
              <button
                onClick={() => setActiveTab("consultant")}
                className={`py-3.5 min-h-[44px] text-xs font-bold flex items-center justify-center gap-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "consultant"
                    ? "border-[#1A4BFF] text-[#1A4BFF] dark:border-[#60A5FA] dark:text-[#60A5FA]"
                    : "border-transparent text-slate-500 hover:text-[#0D152E] dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                Strategy Chat
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 min-h-0 flex flex-col bg-[#F7F9FF] dark:bg-[#060A17]">
              {activeTab === "calculator" && (
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6">
                  <div className="p-4 rounded-xl bg-[#EEF2FF] dark:bg-[#1A4BFF]/18 border border-[#DBE4FF] dark:border-[#60A5FA]/30 text-xs text-[#0D152E] dark:text-slate-200 leading-relaxed">
                    <strong>Growth Forecaster:</strong> Adjust your current monthly ad spend and ROAS below to estimate projected monthly revenue with Scalyze's full-funnel media systems.
                  </div>

                  {/* Inputs */}
                  <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0F1834] border border-[#E2E8FF] dark:border-slate-800 space-y-5">
                    <div>
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-300 block mb-2">
                        Business Sector
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(["d2c", "fitness", "saas"] as const).map((ind) => (
                          <button
                            key={ind}
                            onClick={() => setIndustry(ind)}
                            className={`py-2.5 px-2 sm:px-3 min-h-[40px] text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                              industry === ind
                                ? "bg-[#1A4BFF] dark:bg-[#2563EB] border-[#1A4BFF] dark:border-[#2563EB] text-white shadow-xs"
                                : "bg-[#F7F9FF] dark:bg-[#070C1D] border-[#DCE5FF] dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1A4BFF]/50"
                            }`}
                          >
                            {ind === "d2c" ? "D2C Brands" : ind === "fitness" ? "Fitness" : "B2B SaaS"}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-300">
                          Monthly Ad Budget
                        </label>
                        <span className="text-sm font-bold text-[#0D152E] dark:text-white font-mono tabular-nums">
                          {adSpend.toLocaleString("en-IN", {
                            style: "currency",
                            currency: "INR",
                            maximumFractionDigits: 0,
                          })}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="25000"
                        max="1000000"
                        step="25000"
                        value={adSpend}
                        onChange={(e) => setAdSpend(Number(e.target.value))}
                        className="w-full h-2 bg-[#E2E8FF] dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#1A4BFF]"
                      />
                      <div className="flex justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 pt-1.5">
                        <span>₹25K</span>
                        <span>₹5L</span>
                        <span>₹10L+</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-300">
                          Current ROAS
                        </label>
                        <span className="text-sm font-bold text-[#0D152E] dark:text-white font-mono tabular-nums">
                          {currentRoas.toFixed(1)}x
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="3.0"
                        step="0.1"
                        value={currentRoas}
                        onChange={(e) => setCurrentRoas(Number(e.target.value))}
                        className="w-full h-2 bg-[#E2E8FF] dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#1A4BFF]"
                      />
                      <div className="flex justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 pt-1.5">
                        <span>0.5x</span>
                        <span>1.5x (Avg)</span>
                        <span>3.0x</span>
                      </div>
                    </div>
                  </div>

                  {/* Outputs */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <div className="p-4 rounded-xl bg-white dark:bg-[#0F1834] border border-[#E2E8FF] dark:border-slate-800">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">
                          Projected ROAS
                        </span>
                        <span className="font-display text-2xl font-extrabold text-[#1A4BFF] dark:text-[#60A5FA] tabular-nums">
                          {outcomes.projectedRoas}x
                        </span>
                      </div>

                      <div className="p-4 rounded-xl bg-white dark:bg-[#0F1834] border border-[#E2E8FF] dark:border-slate-800">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">
                          Est. CAC Reduction
                        </span>
                        <span className="font-display text-xl sm:text-2xl font-extrabold text-[#0D152E] dark:text-white tabular-nums">
                          {outcomes.expectedCacReduction}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0D152E] via-[#13296B] to-[#1A4BFF] text-white shadow-md border border-white/10">
                      <span className="text-xs font-semibold text-sky-300 block mb-1">
                        Forecasted Monthly Revenue
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums mb-2">
                        {outcomes.projectedRevenue}
                      </h3>
                      <p className="text-xs text-blue-100 leading-relaxed">
                        Estimated net monthly lift of <strong className="text-white">{outcomes.revenueGrowth}</strong> through funnel optimization and precision media buying.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setActiveTab("consultant");
                        setMessages((prev) => [
                          ...prev,
                          {
                            sender: "user",
                            text: `I used the ROI Forecaster for ${
                              industry === "d2c" ? "D2C" : industry === "fitness" ? "Fitness" : "SaaS"
                            } with a ₹${adSpend.toLocaleString("en-IN")} monthly budget. I'd like a growth audit.`,
                            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                          },
                          {
                            sender: "bot",
                            text: `Great! To receive your tailored ${outcomes.projectedRoas}x ROAS growth plan, enter your name and email below or connect directly on WhatsApp.`,
                            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                          },
                        ]);
                      }}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-full transition-all shadow-md shadow-[#1A4BFF]/25 cursor-pointer"
                    >
                      <span>Request Custom Growth Roadmap</span>
                      <TrendingUp className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "consultant" && (
                <div className="flex-1 min-h-0 flex flex-col p-4 sm:p-6">
                  {/* Direct WhatsApp Banner */}
                  <div className="mb-3 p-3.5 bg-[#EEF2FF] dark:bg-[#1A4BFF]/18 border border-[#DBE4FF] dark:border-[#60A5FA]/30 rounded-xl flex items-center justify-between gap-3 text-xs flex-shrink-0">
                    <p className="text-[#0D152E] dark:text-slate-200 font-medium">
                      Prefer direct team contact on WhatsApp?
                    </p>
                    <button
                      onClick={() =>
                        window.open(
                          "https://wa.me/918112746307?text=Hi%20Scalyze,%20I'm%20interested%20in%20a%20Business%20Growth%20Audit!",
                          "_blank"
                        )
                      }
                      className="px-3.5 py-2 bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] text-white font-semibold rounded-full transition-colors text-xs cursor-pointer whitespace-nowrap shrink-0"
                    >
                      WhatsApp Us
                    </button>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 min-h-0 overflow-y-auto space-y-3.5 pr-1">
                    {messages.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            msg.sender === "user"
                              ? "bg-[#1A4BFF] dark:bg-[#2563EB] text-white rounded-tr-sm"
                              : "bg-white dark:bg-[#0F1834] border border-[#E2E8FF] dark:border-slate-800 text-[#0D152E] dark:text-slate-100 rounded-tl-sm"
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[10px] font-medium text-slate-400 mt-1 px-1">
                          {msg.time}
                        </span>
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex flex-col items-start">
                        <div className="bg-white dark:bg-[#0F1834] border border-[#E2E8FF] dark:border-slate-800 rounded-2xl rounded-tl-sm px-4 py-3">
                          <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#1A4BFF] dark:bg-[#60A5FA] animate-bounce" />
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#1A4BFF] dark:bg-[#60A5FA] animate-bounce"
                              style={{ animationDelay: "150ms" }}
                            />
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#1A4BFF] dark:bg-[#60A5FA] animate-bounce"
                              style={{ animationDelay: "300ms" }}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Booking Form */}
                  {!isBooked && (
                    <form
                      onSubmit={handleBookingSubmit}
                      className="mt-3 space-y-2.5 bg-white dark:bg-[#0F1834] p-3.5 sm:p-4 rounded-2xl border border-[#E2E8FF] dark:border-slate-800 flex-shrink-0"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0D152E] dark:text-white">
                        <Calendar className="w-4 h-4 text-[#1A4BFF] dark:text-[#60A5FA]" />
                        <span>Schedule Free 15-Min Growth Audit</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          className="px-3.5 py-2.5 text-sm sm:text-xs bg-[#F7F9FF] dark:bg-[#070C1D] border border-[#DCE5FF] dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#1A4BFF] text-[#0D152E] dark:text-slate-100 placeholder:text-slate-400"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Email Address"
                          value={bookingEmail}
                          onChange={(e) => setBookingEmail(e.target.value)}
                          className="px-3.5 py-2.5 text-sm sm:text-xs bg-[#F7F9FF] dark:bg-[#070C1D] border border-[#DCE5FF] dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#1A4BFF] text-[#0D152E] dark:text-slate-100 placeholder:text-slate-400"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full min-h-[42px] py-2.5 text-xs font-semibold text-white bg-[#0D152E] hover:bg-[#1A4BFF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-full transition-colors cursor-pointer"
                      >
                        Request Free Audit
                      </button>
                    </form>
                  )}

                  {/* Chat Input */}
                  <div className="mt-3 pt-3 border-t border-[#E2E8FF] dark:border-slate-800 flex gap-2 flex-shrink-0">
                    <input
                      type="text"
                      placeholder="Ask about Meta Ads, Google Ads, CRO..."
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1 min-w-0 px-4 py-2.5 text-sm sm:text-xs bg-white dark:bg-[#0F1834] border border-[#DCE5FF] dark:border-slate-700 rounded-full focus:outline-none focus:border-[#1A4BFF] text-[#0D152E] dark:text-slate-100 placeholder:text-slate-400"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="w-11 h-11 bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      aria-label="Send message"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Note */}
            <div className="px-4 py-3 sm:p-4 border-t border-[#EEF2FF] dark:border-slate-800 bg-white dark:bg-[#090F22] text-center flex-shrink-0">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Scalyze Performance Marketing · Jhansi, UP, India
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
