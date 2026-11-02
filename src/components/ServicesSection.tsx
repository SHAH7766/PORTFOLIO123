"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Briefcase,
  RefreshCw,
  Layout,
  ArrowRight,
  Check,
  Laptop,
  Terminal,
} from "lucide-react";

export default function ServicesSection() {
  const [sliderPos, setSliderPos] = useState(50); // For Service 03 Before/After slider

  const scrollToContact = (serviceName?: string) => {
    const el = document.getElementById("contact");
    if (!el) return;
    if (serviceName) {
      // Dispatch custom event or store preference if needed
      window.dispatchEvent(
        new CustomEvent("selectService", { detail: serviceName })
      );
    }
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement | string) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative w-full py-28 px-4 sm:px-8 md:px-12 bg-[#080A0A] overflow-hidden"
    >
      <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none" />
      <div className="absolute -bottom-40 right-1/4 w-[600px] h-[600px] bg-radial-lime blur-[120px] opacity-30 pointer-events-none" />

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
              02 / WHAT I DO
            </span>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F7F2] uppercase max-w-2xl leading-[1.05]"
            >
              FOUR WAYS I HELP <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] to-[#E2FF85]">
                YOUR BUSINESS GROW.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-sm font-mono text-[#929B96] max-w-sm"
            >
              Professional web development services engineered for performance, responsiveness, and clean architecture.
            </motion.p>
          </div>
        </div>

        {/* 4 SERVICES STACK / GRID */}
        <div className="flex flex-col gap-12 lg:gap-16">
          {/* SERVICE 01: CUSTOM WEBSITE DEVELOPMENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative rounded-3xl bg-gradient-to-br from-[#141A18] via-[#0E1312] to-[#0A0D0C] border border-[#252D29] hover:border-[#C6FF4D]/50 transition-all duration-500 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
          >
            <span className="absolute top-6 right-8 font-display text-5xl sm:text-7xl font-black text-[#252D29]/40 group-hover:text-[#C6FF4D]/20 transition-colors select-none">
              01
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col items-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6FF4D]/10 border border-[#C6FF4D]/30 text-[#C6FF4D] text-xs font-mono font-medium uppercase tracking-wider mb-6">
                  <Code2 className="w-3.5 h-3.5" />
                  Service 01
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#F5F7F2] uppercase tracking-wide mb-4">
                  Custom Website Development
                </h3>

                <p className="text-base text-[#929B96] leading-relaxed mb-8">
                  Building modern websites from scratch with clean code, responsive layouts,
                  interactive functionality, and scalable architecture.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                  {[
                    "Custom website development",
                    "Next.js & React architecture",
                    "Responsive mobile layouts",
                    "Interactive functionality",
                    "Scalable clean code",
                    "Performance optimization",
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F7F2]">
                      <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#C6FF4D]/20 text-[#C6FF4D] shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => scrollToContact("Custom Website Development")}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-[#C6FF4D] uppercase group-hover:translate-x-1 transition-transform"
                  data-cursor="hover"
                >
                  <span>Request Custom Development</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden bg-[#070909] border border-[#252D29] shadow-2xl">
                  <div className="flex items-center justify-between px-4 py-3 bg-[#111615] border-b border-[#252D29]">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-[#C6FF4D]" />
                      <span className="font-mono text-xs text-[#F5F7F2]">CustomBuild.tsx</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#C6FF4D]">TypeScript • Clean Code</span>
                  </div>
                  <div className="p-5 font-mono text-xs leading-relaxed text-[#F5F7F2]">
                    <p className="text-[#929B96]"><span className="text-[#C6FF4D]">import</span> &#123; NextApp &#125; <span className="text-[#C6FF4D]">from</span> &quot;next/app&quot;;</p>
                    <p className="mt-2 text-[#929B96]"><span className="text-[#C6FF4D]">export default function</span> <span className="text-[#F5F7F2]">CustomWebsite</span>() &#123;</p>
                    <p className="pl-4 text-[#929B96]">return (</p>
                    <p className="pl-8 text-[#C6FF4D]">&lt;MainLayout responsive=&#123;true&#125; speed=&#123;&quot;100%&quot;&#125;&gt;</p>
                    <p className="pl-12 text-[#F5F7F2]">&lt;HeroSection /&gt;</p>
                    <p className="pl-12 text-[#F5F7F2]">&lt;InteractiveModules /&gt;</p>
                    <p className="pl-8 text-[#C6FF4D]">&lt;/MainLayout&gt;</p>
                    <p className="pl-4 text-[#929B96]">);</p>
                    <p className="text-[#929B96]">&#125;</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SERVICE 02: BUSINESS WEBSITE DEVELOPMENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative rounded-3xl bg-gradient-to-br from-[#141A18] via-[#0E1312] to-[#0A0D0C] border border-[#252D29] hover:border-[#C6FF4D]/50 transition-all duration-500 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
          >
            <span className="absolute top-6 right-8 font-display text-5xl sm:text-7xl font-black text-[#252D29]/40 group-hover:text-[#C6FF4D]/20 transition-colors select-none">
              02
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col items-start order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6FF4D]/10 border border-[#C6FF4D]/30 text-[#C6FF4D] text-xs font-mono font-medium uppercase tracking-wider mb-6">
                  <Briefcase className="w-3.5 h-3.5" />
                  Service 02
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#F5F7F2] uppercase tracking-wide mb-4">
                  Business Website Development
                </h3>

                <p className="text-base text-[#929B96] leading-relaxed mb-8">
                  Developing professional websites for businesses, startups, entrepreneurs, and
                  service providers to strengthen their online presence.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                  {[
                    "Professional corporate presence",
                    "Startup & entrepreneur sites",
                    "Service provider portals",
                    "Contact & lead capture flows",
                    "SEO metadata setup",
                    "Fast loading speeds",
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F7F2]">
                      <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#C6FF4D]/20 text-[#C6FF4D] shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => scrollToContact("Business Website Development")}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-[#C6FF4D] uppercase group-hover:translate-x-1 transition-transform"
                  data-cursor="hover"
                >
                  <span>Build Your Business Website</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-6 relative order-1 lg:order-2">
                <div className="relative rounded-2xl overflow-hidden bg-[#0A0D0C] border border-[#252D29] shadow-2xl p-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#252D29]">
                    <span className="text-xs font-mono text-[#C6FF4D]">BusinessGrowth.dev</span>
                    <span className="text-[10px] font-mono text-[#929B96]">Active Online Presence</span>
                  </div>
                  <div className="py-6 space-y-4">
                    <div className="h-4 w-3/4 bg-[#252D29] rounded" />
                    <div className="h-3 w-full bg-[#1A221F] rounded" />
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="h-20 rounded-lg bg-[#141A18] border border-[#252D29] p-3 flex flex-col justify-end">
                        <div className="h-2 w-12 bg-[#C6FF4D]/40 rounded mb-1" />
                        <div className="h-1.5 w-8 bg-[#252D29] rounded" />
                      </div>
                      <div className="h-20 rounded-lg bg-[#141A18] border border-[#252D29] p-3 flex flex-col justify-end">
                        <div className="h-2 w-10 bg-[#C6FF4D]/40 rounded mb-1" />
                        <div className="h-1.5 w-6 bg-[#252D29] rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SERVICE 03: WEBSITE REDESIGN & DEVELOPMENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative rounded-3xl bg-gradient-to-br from-[#141A18] via-[#0E1312] to-[#0A0D0C] border border-[#252D29] hover:border-[#C6FF4D]/50 transition-all duration-500 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
          >
            <span className="absolute top-6 right-8 font-display text-5xl sm:text-7xl font-black text-[#252D29]/40 group-hover:text-[#C6FF4D]/20 transition-colors select-none">
              03
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col items-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6FF4D]/10 border border-[#C6FF4D]/30 text-[#C6FF4D] text-xs font-mono font-medium uppercase tracking-wider mb-6">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Service 03
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#F5F7F2] uppercase tracking-wide mb-4">
                  Website Redesign &amp; Development
                </h3>

                <p className="text-base text-[#929B96] leading-relaxed mb-8">
                  Transforming outdated websites into modern, responsive, fast, and functional
                  digital experiences.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                  {[
                    "Complete code & UI modernization",
                    "Responsive mobile overhaul",
                    "Performance & speed boost",
                    "Modern Next.js migration",
                    "Enhanced functionality",
                    "Clean maintainable codebase",
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F7F2]">
                      <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#C6FF4D]/20 text-[#C6FF4D] shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => scrollToContact("Website Redesign & Development")}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-[#C6FF4D] uppercase group-hover:translate-x-1 transition-transform"
                  data-cursor="hover"
                >
                  <span>Transform Your Website</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Before/After Interactive Slider */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden bg-[#0B0F0E] border border-[#252D29] p-1 select-none shadow-2xl">
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-xl">
                    <div className="absolute inset-0 bg-[#1c1c1c] p-6 flex flex-col justify-between">
                      <div className="flex items-center justify-between border-b border-[#333] pb-2">
                        <span className="font-mono text-xs text-[#888]">Outdated Code &amp; Design</span>
                        <span className="text-[10px] font-mono bg-red-950 text-red-400 px-2 py-0.5 rounded">BEFORE</span>
                      </div>
                      <div className="my-auto space-y-2">
                        <div className="h-6 w-3/4 bg-[#2e2e2e] rounded" />
                        <div className="h-4 w-full bg-[#2a2a2a] rounded" />
                      </div>
                      <div className="text-[10px] font-mono text-[#666]">Slow load &bull; Unresponsive</div>
                    </div>

                    <div
                      className="absolute inset-0 bg-gradient-to-br from-[#121816] to-[#080A0A] p-6 flex flex-col justify-between border-r border-[#C6FF4D]"
                      style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                    >
                      <div className="flex items-center justify-between border-b border-[#252D29] pb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#C6FF4D]" />
                          <span className="font-display font-bold text-sm text-[#F5F7F2]">Shah Hussain Development</span>
                        </div>
                        <span className="text-[10px] font-mono bg-[#C6FF4D]/20 text-[#C6FF4D] px-2 py-0.5 rounded">AFTER: FAST &amp; MODERN</span>
                      </div>
                      <div className="my-auto space-y-3">
                        <span className="text-[10px] font-mono text-[#C6FF4D] uppercase tracking-widest">High Performance</span>
                        <h5 className="font-display font-bold text-lg sm:text-xl text-[#F5F7F2]">Modern, Responsive &amp; Fast Website</h5>
                      </div>
                      <div className="text-[10px] font-mono text-[#C6FF4D]">Next.js 16 &bull; Clean Architecture</div>
                    </div>

                    <div
                      className="absolute top-0 bottom-0 w-1 bg-[#C6FF4D] shadow-[0_0_12px_#C6FF4D] cursor-ew-resize flex items-center justify-center"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="w-7 h-7 rounded-full bg-[#080A0A] border-2 border-[#C6FF4D] flex items-center justify-center text-[#C6FF4D] text-[10px]">
                        &#8644;
                      </div>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
                      aria-label="Drag before and after transformation slider"
                    />
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 text-[11px] font-mono text-[#929B96]">
                    <span>&larr; Drag to compare transformation</span>
                    <span className="text-[#C6FF4D]">Interactive Redesign</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SERVICE 04: LANDING PAGE DEVELOPMENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative rounded-3xl bg-gradient-to-br from-[#141A18] via-[#0E1312] to-[#0A0D0C] border border-[#252D29] hover:border-[#C6FF4D]/50 transition-all duration-500 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
          >
            <span className="absolute top-6 right-8 font-display text-5xl sm:text-7xl font-black text-[#252D29]/40 group-hover:text-[#C6FF4D]/20 transition-colors select-none">
              04
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col items-start order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6FF4D]/10 border border-[#C6FF4D]/30 text-[#C6FF4D] text-xs font-mono font-medium uppercase tracking-wider mb-6">
                  <Layout className="w-3.5 h-3.5" />
                  Service 04
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#F5F7F2] uppercase tracking-wide mb-4">
                  Landing Page Development
                </h3>

                <p className="text-base text-[#929B96] leading-relaxed mb-8">
                  Building focused, responsive landing pages designed to communicate business offerings
                  and encourage visitors to take action.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                  {[
                    "Focused conversion layouts",
                    "Lightning-fast load times",
                    "Responsive mobile implementation",
                    "Clear call-to-action structure",
                    "Interactive feature sections",
                    "Clean & modern code",
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F7F2]">
                      <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#C6FF4D]/20 text-[#C6FF4D] shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => scrollToContact("Landing Page Development")}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-[#C6FF4D] uppercase group-hover:translate-x-1 transition-transform"
                  data-cursor="hover"
                >
                  <span>Build Your Landing Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-6 relative order-1 lg:order-2">
                <div className="relative rounded-2xl overflow-hidden bg-[#070909] border border-[#252D29] shadow-2xl p-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#252D29]">
                    <span className="text-xs font-mono text-[#C6FF4D]">LandingPageLaunch.tsx</span>
                    <span className="text-[10px] font-mono text-[#929B96]">Conversion Focused</span>
                  </div>
                  <div className="py-6 space-y-3">
                    <div className="h-5 w-4/5 bg-[#252D29] rounded" />
                    <div className="h-3 w-3/5 bg-[#1A221F] rounded" />
                    <div className="pt-2 flex gap-2">
                      <div className="h-8 w-28 bg-[#C6FF4D] rounded-lg" />
                      <div className="h-8 w-24 bg-[#1A221F] border border-[#252D29] rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
