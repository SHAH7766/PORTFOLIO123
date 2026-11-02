"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MessageSquare,
  MapPin,
  Globe,
  ArrowUpRight,
  CheckCircle,
  Copy,
  AlertCircle,
  Loader2,
  Sparkles,
} from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Custom Website Development",
    budget: "$2,500 - $5,000",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const directEmail = "shahhussainbadshah786@gmail.com";
  const directWhatsApp = "+923000000000";

  useEffect(() => {
    const handleSelectService = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setFormData((prev) => ({ ...prev, service: customEvent.detail }));
      }
    };
    window.addEventListener("selectService", handleSelectService);
    return () => window.removeEventListener("selectService", handleSelectService);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send inquiry.");
      }

      setSuccess(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#C6FF4D", "#FFFFFF", "#929B96", "#111615"],
        });
      } catch {
        // Fallback
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred. Please try again or reach out directly.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-28 px-4 sm:px-8 md:px-12 bg-[#080A0A] overflow-hidden"
    >
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#C6FF4D]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="w-8 h-[2px] bg-[#C6FF4D]" />
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#C6FF4D] uppercase">
              07 / LET&apos;S CONNECT
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F7F2] uppercase max-w-3xl leading-[1.05]"
          >
            NEED A WEBSITE? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] to-[#E2FF85]">
              LET&apos;S BUILD IT.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#929B96] max-w-2xl mt-4 font-normal"
          >
            Have an idea, business, or project that needs a website? Let&apos;s discuss how I can help turn it into a modern, functional digital experience.
          </motion.p>
        </div>

        {/* TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: DIRECT CONTACT & AVAILABILITY */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#252D29]">
              <div className="flex items-center gap-3 mb-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6FF4D] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C6FF4D]" />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#C6FF4D]">
                  Available For Projects
                </span>
              </div>
              <p className="font-display text-xl font-bold text-[#F5F7F2] mb-2">
                Ready to build your next website.
              </p>
              <p className="text-xs text-[#929B96] leading-relaxed">
                Accepting freelance web development inquiries. Fast response time within 24 hours.
              </p>
            </div>

            <div className="space-y-3">
              <div className="group rounded-2xl bg-[#111615] border border-[#252D29] hover:border-[#C6FF4D]/40 p-4 flex items-center justify-between transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1A221F] flex items-center justify-center text-[#C6FF4D]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#929B96] uppercase tracking-wider block">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${directEmail}`}
                      className="text-sm font-mono text-[#F5F7F2] hover:text-[#C6FF4D] transition-colors"
                    >
                      {directEmail}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-[#1A221F] text-[#929B96] hover:text-[#C6FF4D] text-xs font-mono flex items-center gap-1 transition-colors"
                  aria-label="Copy email address"
                  data-cursor="hover"
                >
                  {copiedEmail ? (
                    <span className="text-[#C6FF4D]">Copied!</span>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-2xl bg-[#111615] border border-[#252D29] p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#1A221F] flex items-center justify-center text-[#C6FF4D]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#929B96] uppercase tracking-wider block">
                    Location
                  </span>
                  <span className="text-sm font-mono text-[#F5F7F2]">
                    Lahore, Pakistan &bull; Worldwide Remote
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: INQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#111615] border border-[#252D29] p-8 sm:p-10 shadow-2xl relative">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 flex flex-col items-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#C6FF4D]/10 border-2 border-[#C6FF4D] flex items-center justify-center text-[#C6FF4D] shadow-[0_0_30px_rgba(198,255,77,0.3)]">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F7F2] uppercase">
                      Inquiry Received!
                    </h3>
                    <p className="text-sm text-[#929B96] max-w-md leading-relaxed">
                      Thank you for reaching out. Shah will review your development project details and respond promptly within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSuccess(false);
                        setFormData({
                          name: "",
                          email: "",
                          company: "",
                          service: "Custom Website Development",
                          budget: "$2,500 - $5,000",
                          message: "",
                        });
                      }}
                      className="mt-6 px-6 py-2.5 rounded-full border border-[#252D29] hover:border-[#C6FF4D] text-xs font-mono text-[#F5F7F2] hover:text-[#C6FF4D] uppercase transition-colors"
                      data-cursor="hover"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="p-4 rounded-xl bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase tracking-wider text-[#929B96]">
                          Full Name <span className="text-[#C6FF4D]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="e.g. Alex Morgan"
                          className="w-full px-4 py-3 rounded-xl bg-[#080A0A] border border-[#252D29] text-[#F5F7F2] placeholder-[#929B96]/40 text-sm focus:outline-none focus:border-[#C6FF4D] focus:ring-1 focus:ring-[#C6FF4D] transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase tracking-wider text-[#929B96]">
                          Email Address <span className="text-[#C6FF4D]">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="e.g. alex@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#080A0A] border border-[#252D29] text-[#F5F7F2] placeholder-[#929B96]/40 text-sm focus:outline-none focus:border-[#C6FF4D] focus:ring-1 focus:ring-[#C6FF4D] transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase tracking-wider text-[#929B96]">
                          Business Name
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          placeholder="e.g. Acme Corp"
                          className="w-full px-4 py-3 rounded-xl bg-[#080A0A] border border-[#252D29] text-[#F5F7F2] placeholder-[#929B96]/40 text-sm focus:outline-none focus:border-[#C6FF4D] focus:ring-1 focus:ring-[#C6FF4D] transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase tracking-wider text-[#929B96]">
                          Required Service
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({ ...formData, service: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#080A0A] border border-[#252D29] text-[#F5F7F2] text-sm focus:outline-none focus:border-[#C6FF4D] focus:ring-1 focus:ring-[#C6FF4D] transition-all"
                        >
                          <option value="Custom Website Development">Custom Website Development</option>
                          <option value="Business Website Development">Business Website Development</option>
                          <option value="Website Redesign & Development">Website Redesign & Development</option>
                          <option value="Landing Page Development">Landing Page Development</option>
                          <option value="Other Development Requirements">Other Development Requirements</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-[#929B96]">
                        Project Budget (Optional)
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {["Under $2.5k", "$2.5k - $5k", "$5k - $10k", "$10k+"].map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setFormData({ ...formData, budget: tier })}
                            className={`py-2 px-3 rounded-xl text-xs font-mono transition-all text-center border ${
                              formData.budget === tier
                                ? "bg-[#C6FF4D]/20 border-[#C6FF4D] text-[#C6FF4D] font-bold"
                                : "bg-[#080A0A] border-[#252D29] text-[#929B96] hover:border-[#38443E]"
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-[#929B96]">
                        Project Description <span className="text-[#C6FF4D]">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell me about your website goals, features required, and timeline..."
                        className="w-full px-4 py-3 rounded-xl bg-[#080A0A] border border-[#252D29] text-[#F5F7F2] placeholder-[#929B96]/40 text-sm focus:outline-none focus:border-[#C6FF4D] focus:ring-1 focus:ring-[#C6FF4D] transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      data-cursor="hover"
                      className="w-full py-4 rounded-xl bg-[#C6FF4D] text-[#080A0A] font-mono font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,255,77,0.45)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>START YOUR PROJECT</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
