import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Facebook, Instagram, Linkedin, MessageSquare, Mail, MapPin, X, Shield, FileText, RefreshCw, Info, PhoneCall } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | "refund" | "about" | "contact" | null>(null);

  const quickLinks = [
    { name: "Services", href: "#services" },
    { name: "Case Studies", href: "#clients" },
    { name: "Why Scalyze", href: "#why-scalyze" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQs", href: "#faqs" },
  ];

  const servicesLinks = [
    { name: "Paid Ads Management", href: "#services" },
    { name: "WhatsApp Automation & API", href: "#services" },
    { name: "Meta Verified Agency Account", href: "#services" },
    { name: "Landing Page & Funnel Optimization", href: "#services" },
    { name: "E-commerce & Store Scaling", href: "#services" },
    { name: "AI Creative Strategy & Analytics", href: "#services" },
  ];

  const socialHandles = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: MessageSquare, href: "https://wa.me/918112746307", label: "WhatsApp" },
  ];

  return (
    <footer className="bg-[#F7F9FF]/80 dark:bg-[#060A17]/90 backdrop-blur-[2px] border-t border-[#E2E8FF] dark:border-slate-800/90 pt-12 sm:pt-20 pb-16 sm:pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 mb-10 sm:mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <a href="#" className="inline-flex items-center group" aria-label="Scalyze Home">
              <Logo className="h-5 sm:h-6 w-auto transition-transform duration-200 group-hover:scale-[1.02]" />
            </a>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">
              Scalyze is a performance marketing agency focused on driving measurable revenue growth for D2C Brands, SaaS, Healthcare, Education, Real Estate &amp; Startups.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {socialHandles.map((social, idx) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#0F1834] border border-[#DCE5FF] dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-[#1A4BFF] hover:border-[#1A4BFF]/50 dark:hover:text-[#60A5FA] dark:hover:border-[#60A5FA]/60 flex items-center justify-center transition-all duration-200"
                    aria-label={social.label}
                  >
                    <IconComp className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Stacked on mobile (Services directly below Quick Links / FAQs), 2 columns on sm, seamless grid on lg */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-8 lg:contents">
            {/* Quick Links */}
            <div className="lg:col-span-3 lg:col-start-7 pt-6 border-t border-[#E2E8FF]/80 dark:border-slate-800/80 sm:pt-0 sm:border-t-0 space-y-3 sm:space-y-4">
              <h4 className="font-display font-bold text-[#0D152E] dark:text-white text-sm tracking-tight">
                Quick Links
              </h4>
              <ul className="space-y-2 sm:space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-block py-1 sm:py-0.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links — placed below FAQs on mobile for clean single-line readability */}
            <div className="lg:col-span-3 pt-6 border-t border-[#E2E8FF]/80 dark:border-slate-800/80 sm:pt-0 sm:border-t-0 space-y-3 sm:space-y-4">
              <h4 className="font-display font-bold text-[#0D152E] dark:text-white text-sm tracking-tight">
                Services
              </h4>
              <ul className="space-y-2 sm:space-y-2.5">
                {servicesLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-block py-1 sm:py-0.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors leading-snug"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 sm:pt-8 border-t border-[#E2E8FF] dark:border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium text-center sm:text-left">
            © 2026 Scalyze. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <button
              onClick={() => setActiveModal("about")}
              className="py-1 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button
              onClick={() => setActiveModal("contact")}
              className="py-1 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              Contact Us
            </button>
            <button
              onClick={() => setActiveModal("privacy")}
              className="py-1 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveModal("terms")}
              className="py-1 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              onClick={() => setActiveModal("refund")}
              className="py-1 hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              Refund Policy
            </button>
          </div>
        </div>
      </div>

      {/* Policy, About & Contact Modal */}
      <AnimatePresence>
        {activeModal &&
          (() => {
            const getModalHeader = () => {
              switch (activeModal) {
                case "privacy":
                  return {
                    icon: <Shield className="w-5 h-5" />,
                    title: "Privacy Policy",
                  };
                case "terms":
                  return {
                    icon: <FileText className="w-5 h-5" />,
                    title: "Terms of Service",
                  };
                case "refund":
                  return {
                    icon: <RefreshCw className="w-5 h-5" />,
                    title: "Refund Policy",
                  };
                case "about":
                  return {
                    icon: <Info className="w-5 h-5" />,
                    title: "About Us",
                  };
                case "contact":
                  return {
                    icon: <PhoneCall className="w-5 h-5" />,
                    title: "Contact Us",
                  };
              }
            };

            const headerData = getModalHeader();

            return (
              <div className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-6 md:p-10">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActiveModal(null)}
                  className="fixed inset-0 bg-[#040712]/80 backdrop-blur-md"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 16 }}
                  transition={{ duration: 0.22 }}
                  className="relative w-full max-w-2xl max-h-[88dvh] sm:max-h-[82vh] overflow-hidden bg-white dark:bg-[#0C142C] border border-[#DCE5FF] dark:border-slate-700/80 rounded-2xl shadow-2xl flex flex-col z-10"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#EEF2FF] dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#EEF2FF] dark:bg-[#1A4BFF]/20 text-[#1A4BFF] dark:text-[#60A5FA] border border-[#DBE4FF] dark:border-[#60A5FA]/30">
                        {headerData?.icon}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#0D152E] dark:text-white">
                          {headerData?.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Last updated: July 1, 2026
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveModal(null)}
                      className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-[#1A4BFF] hover:bg-[#EEF2FF] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="flex-1 overflow-y-auto p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6 text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
                    {activeModal === "privacy" && (
                      <>
                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">1. Information We Collect</h4>
                          <p>
                            At Scalyze, we value your privacy. We collect personal information you voluntarily provide to us when you fill out contact forms, initiate WhatsApp chats, or communicate with us. This information may include your name, email address, phone number, and business details.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">2. How We Use Your Information</h4>
                          <p>The data collected is strictly utilized to:</p>
                          <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                            <li>Respond to your growth inquiries and plan marketing strategies.</li>
                            <li>Deliver customized media buying and CRO consultations.</li>
                            <li>Optimize campaign performance analytics and tracking.</li>
                            <li>Contact you directly with project updates and recommendations.</li>
                          </ul>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">3. Cookies &amp; Tracking Technologies</h4>
                          <p>
                            We employ standard cookies and web analytics (such as Google Analytics) to assess website traffic, study visitor behavior patterns, and refine our user experience. You can manage cookies directly via your browser preferences.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">4. Data Security</h4>
                          <p>
                            We enforce strict technical and organizational safeguards to ensure your personal data remains confidential. We do not sell, distribute, or lease your private information to third parties unless required by law.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">5. Contacting Us</h4>
                          <p>
                            For any concerns regarding this privacy policy or to request data deletion, please contact our support desk directly via WhatsApp at{" "}
                            <span className="text-[#0D152E] dark:text-white font-semibold font-mono">+91 81127 46307</span>.
                          </p>
                        </section>
                      </>
                    )}

                    {activeModal === "terms" && (
                      <>
                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">1. Agreement to Terms</h4>
                          <p>
                            By accessing our website and engaging with our services, you agree to be bound by these Terms of Service. If you do not agree, you are prohibited from utilizing any of Scalyze's digital resources or performance marketing services.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">2. Services Scope</h4>
                          <p>
                            Scalyze offers digital consulting, performance marketing, paid advertisements management, Conversion Rate Optimization (CRO), and landing page developments. Exact project timelines, budgets, and deliverables will be formally established on a per-contract basis.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">3. Client Responsibilities</h4>
                          <p>
                            Clients must provide accurate, complete, and timely business access (ad accounts, creative assets, tracking pixels) necessary for us to discharge our media-buying and consulting duties successfully.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">4. Limitation of Liability</h4>
                          <p>
                            In no event shall Scalyze or its associates be liable for any indirect, incidental, or consequential financial losses arising from digital advertising operations on external platforms.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">5. Termination &amp; Queries</h4>
                          <p>
                            Both parties retain the right to terminate active consulting agreements subject to standard notice periods specified in separate service contracts. For any clarifications, message our desk at{" "}
                            <span className="text-[#0D152E] dark:text-white font-semibold font-mono">+91 81127 46307</span>.
                          </p>
                        </section>
                      </>
                    )}

                    {activeModal === "refund" && (
                      <>
                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">1. Consulting &amp; Setup Fees</h4>
                          <p>
                            Our initial strategic consultations, audits, and account onboarding setups involve significant manual labor and strategic expertise. These services require immediate resource commitment and are strictly non-refundable once initiated.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">2. Management Retainers</h4>
                          <p>
                            Monthly media buying and CRO management retainers can be cancelled with a 15-day notice before the next monthly billing cycle. No partial or full refunds are granted for active billing cycles already under progress.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">3. Ad Spend Payments</h4>
                          <p>
                            All advertisement budgets are paid directly by the client to the advertising platforms (Meta Ads, Google Ads, LinkedIn Ads). Scalyze does not hold or process ad spend, and these funds are subject to each respective advertising network's billing terms.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">4. Performance Disputes</h4>
                          <p>
                            While we execute campaigns using industry-best conversion optimization practices, digital marketing results fluctuate based on market dynamics. If you have concerns regarding campaign performance, reach out via WhatsApp so we can review and adjust strategies immediately.
                          </p>
                        </section>
                      </>
                    )}

                    {activeModal === "about" && (
                      <>
                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">Our Vision</h4>
                          <p>
                            Scalyze is a high-performance growth partner engineered for digital-first companies. We design custom acquisition systems that scale client volume, lower acquisition cost, and maximize customer lifetime value.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">Scientific Growth Marketing</h4>
                          <p>
                            We treat marketing as a quantitative discipline. By combining systematic Conversion Rate Optimization (CRO), persuasive landing pages, precision media buying, and server-side conversion tracking, we align every marketing rupee with measurable profit.
                          </p>
                        </section>

                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">Our Founders &amp; Leadership</h4>
                          <p>
                            Scalyze was co-founded by <strong className="text-[#0D152E] dark:text-white">Mr. Ritesh Kumar</strong> (Founder &amp; Head of Growth) and{" "}
                            <strong className="text-[#0D152E] dark:text-white">Mr. Krishna Bhadauriya</strong> (Co-Founder &amp; Growth Director), performance marketing architects dedicated to absolute transparency and measurable scaling.
                          </p>
                        </section>
                      </>
                    )}

                    {activeModal === "contact" && (
                      <>
                        <section className="space-y-2">
                          <h4 className="font-bold text-[#0D152E] dark:text-white text-base">Get in Touch Directly</h4>
                          <p>
                            Have a query, need an audit, or want to explore tailored growth plans? Connect directly with our team across our official channels.
                          </p>
                        </section>

                        <section className="space-y-3 pt-1">
                          <div className="flex items-center gap-3.5 p-4 bg-[#F7F9FF] dark:bg-[#111C3D]/80 border border-[#E2E8FF] dark:border-slate-700/80 rounded-xl">
                            <PhoneCall className="w-5 h-5 text-[#1A4BFF] dark:text-[#60A5FA] flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-500 dark:text-slate-300">Official WhatsApp &amp; Phone</p>
                              <a
                                href="https://wa.me/918112746307?text=Hi%20Scalyze,%20I'm%20interested%20in%20your%20performance%20marketing%20services!"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-bold text-[#0D152E] dark:text-white hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors font-mono"
                              >
                                +91 81127 46307
                              </a>
                            </div>
                          </div>

                          <div className="flex items-center gap-3.5 p-4 bg-[#F7F9FF] dark:bg-[#111C3D]/80 border border-[#E2E8FF] dark:border-slate-700/80 rounded-xl">
                            <Mail className="w-5 h-5 text-[#1A4BFF] dark:text-[#60A5FA] flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-500 dark:text-slate-300">Official Email Support</p>
                              <a
                                href="mailto:scalyze.marketing@gmail.com"
                                className="text-sm font-bold text-[#0D152E] dark:text-white hover:text-[#1A4BFF] dark:hover:text-[#60A5FA] transition-colors break-all"
                              >
                                scalyze.marketing@gmail.com
                              </a>
                            </div>
                          </div>

                          <div className="flex items-start gap-3.5 p-4 bg-[#F7F9FF] dark:bg-[#111C3D]/80 border border-[#E2E8FF] dark:border-slate-700/80 rounded-xl">
                            <MapPin className="w-5 h-5 text-[#1A4BFF] dark:text-[#60A5FA] flex-shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-500 dark:text-slate-300">Corporate Location</p>
                              <p className="text-sm font-bold text-[#0D152E] dark:text-white leading-snug">
                                MAHARANA PRATAP PARK KE PAAS, PREM NAGAR, JHANSI 284003, UP, India
                              </p>
                            </div>
                          </div>
                        </section>

                        <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                          Our support desk generally replies within 1 hour during standard business hours (10 AM to 7 PM IST).
                        </p>
                      </>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="p-4 sm:p-5 border-t border-[#EEF2FF] dark:border-slate-800 bg-[#F9FBFF] dark:bg-[#090F22] flex justify-end flex-shrink-0">
                    <button
                      onClick={() => setActiveModal(null)}
                      className="w-full sm:w-auto min-h-[42px] px-6 py-2.5 text-xs font-semibold text-white bg-[#1A4BFF] hover:bg-[#143EE0] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] active:scale-95 rounded-full transition-all cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </div>
            );
          })()}
      </AnimatePresence>
    </footer>
  );
}
