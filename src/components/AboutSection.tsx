"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Code, Cpu, Terminal, Sparkles, MapPin, Globe } from "lucide-react";

export default function AboutSection() {
  const [hasCustomImage, setHasCustomImage] = useState(true);

  return (
    <section
      id="about"
      className="relative w-full py-28 px-4 sm:px-8 md:px-12 bg-[#080A0A] overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C6FF4D]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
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
              01 / ABOUT ME
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F7F2] uppercase max-w-4xl leading-[1.05]"
          >
            DEVELOPMENT IS MORE <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] to-[#E2FF85]">
              THAN JUST WRITING CODE.
            </span>
          </motion.h2>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: PORTRAIT PHOTO FRAME WITH FALLBACK */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#141A18] to-[#0A0D0C] border border-[#252D29] p-2 group hover:border-[#C6FF4D]/40 transition-all duration-500 shadow-2xl">
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-[#080A0A]/80 border border-[#252D29] backdrop-blur-md">
                <MapPin className="w-3 h-3 text-[#C6FF4D]" />
                <span className="text-[10px] font-mono text-[#F5F7F2]">Lahore, PK</span>
              </div>

              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#080A0A]/80 border border-[#252D29] backdrop-blur-md">
                <Globe className="w-3 h-3 text-[#C6FF4D]" />
                <span className="text-[10px] font-mono text-[#929B96]">Global Reach</span>
              </div>

              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#111615] flex flex-col justify-end p-6 border border-[#252D29]/60">
                {hasCustomImage && (
                  <div className="absolute inset-0 z-0">
                    <Image
                      src="/shah-hussain.png"
                      alt="Shah Hussain — Freelance Web Developer"
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      priority
                      onError={() => setHasCustomImage(false)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080A0A] via-[#080A0A]/50 to-transparent z-10" />
                  </div>
                )}

                {!hasCustomImage && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center z-0">
                    <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />
                    <div className="w-48 h-48 rounded-full bg-[#C6FF4D]/10 blur-[50px] absolute pointer-events-none animate-pulse" />
                    <div className="relative z-10 w-28 h-28 rounded-2xl bg-gradient-to-br from-[#192320] to-[#0C100F] border-2 border-[#C6FF4D]/50 flex items-center justify-center shadow-[0_0_40px_rgba(198,255,77,0.2)] mb-4">
                      <span className="font-display text-4xl font-black text-[#C6FF4D] tracking-tighter">
                        SH
                      </span>
                    </div>
                  </div>
                )}

                <div className="relative z-20">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#080A0A]/80 border border-[#252D29] backdrop-blur-md mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF4D] animate-ping" />
                    <span className="text-[10px] font-mono text-[#C6FF4D] uppercase tracking-wider">
                      Shah Hussain
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7F2] uppercase tracking-wide">
                    Freelance Web Developer
                  </h3>
                  <p className="text-xs text-[#929B96] mt-1 leading-snug">
                    Building modern, responsive, and functional websites for ambitious businesses.
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#252D29]/80 w-full flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#929B96]">
                      Next.js &bull; TypeScript &bull; Clean Code
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-[#C6FF4D]">
                      Est. 2026
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: EXACT BIO TEXT & PILLARS */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-5 text-base sm:text-lg text-[#929B96] leading-relaxed font-normal"
            >
              <p className="text-lg sm:text-xl text-[#F5F7F2] font-medium leading-relaxed">
                I&apos;m <span className="text-[#C6FF4D] font-semibold">Shah Hussain</span>, an
                independent freelance web developer focused on building modern, responsive, and
                functional websites.
              </p>
              <p>
                I work with businesses, startups, and entrepreneurs to turn their ideas into
                professional online experiences.
              </p>
              <p>
                My approach combines clean development practices, modern technologies,
                thoughtful interactions, and performance-focused implementation.
              </p>
              <p>
                Whether you need a website built from scratch or an outdated website transformed
                into something modern, I&apos;m here to help bring your project to life.
              </p>
            </motion.div>

            {/* CORE DEVELOPMENT PILLARS */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
            >
              <div className="glass-card rounded-2xl p-5 border border-[#252D29]">
                <div className="w-10 h-10 rounded-xl bg-[#C6FF4D]/10 flex items-center justify-center text-[#C6FF4D] mb-3">
                  <Code className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-base text-[#F5F7F2] mb-1 uppercase tracking-wide">
                  Clean Architecture
                </h4>
                <p className="text-xs text-[#929B96] leading-relaxed">
                  Modular, maintainable, and robust codebases built using Next.js, React, and TypeScript.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-5 border border-[#252D29]">
                <div className="w-10 h-10 rounded-xl bg-[#C6FF4D]/10 flex items-center justify-center text-[#C6FF4D] mb-3">
                  <Cpu className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-base text-[#F5F7F2] mb-1 uppercase tracking-wide">
                  Performance First
                </h4>
                <p className="text-xs text-[#929B96] leading-relaxed">
                  Optimized assets, fast load times, and top-tier Core Web Vitals for search engines.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-5 border border-[#252D29]">
                <div className="w-10 h-10 rounded-xl bg-[#C6FF4D]/10 flex items-center justify-center text-[#C6FF4D] mb-3">
                  <Terminal className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-base text-[#F5F7F2] mb-1 uppercase tracking-wide">
                  Responsive &amp; Fluid
                </h4>
                <p className="text-xs text-[#929B96] leading-relaxed">
                  Flawless mobile, tablet, and desktop experiences with modern CSS and Tailwind.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-5 border border-[#252D29]">
                <div className="w-10 h-10 rounded-xl bg-[#C6FF4D]/10 flex items-center justify-center text-[#C6FF4D] mb-3">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-base text-[#F5F7F2] mb-1 uppercase tracking-wide">
                  Reliable Execution
                </h4>
                <p className="text-xs text-[#929B96] leading-relaxed">
                  Transparent communication, milestone-driven delivery, and dependable support.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
