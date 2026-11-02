"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Hero3DCanvas from "./Hero3DCanvas";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement | string) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 px-4 sm:px-8 md:px-12 overflow-hidden bg-[#080A0A]"
    >
      {/* 3D WEBGL INTERACTIVE CANVAS BACKGROUND */}
      <Hero3DCanvas />

      {/* BACKGROUND ATMOSPHERE & CYBER GRID */}
      <div className="absolute inset-0 bg-cyber-grid opacity-25 pointer-events-none z-0" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-radial-lime pointer-events-none blur-[100px] opacity-40 z-0" />

      {/* TOP AVAILABILITY BADGE */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 sm:pt-6">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111615]/80 border border-[#252D29] backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6FF4D] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C6FF4D]" />
          </span>
          <span className="text-[11px] font-mono font-medium tracking-widest text-[#F5F7F2] uppercase">
            AVAILABLE FOR FREELANCE PROJECTS
          </span>
          <span className="text-[#252D29]">|</span>
          <span className="text-[10px] font-mono text-[#929B96] uppercase hidden sm:inline">
            Worldwide
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:flex items-center gap-2 text-xs font-mono text-[#929B96] tracking-wider uppercase"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C6FF4D]" />
          <span>High-Performance Web Development</span>
        </motion.div>
      </div>

      {/* MAIN HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* LEFT COLUMN: EDITORIAL TYPOGRAPHY & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* MOBILE FOUNDER AVATAR PILL */}
          <div className="lg:hidden flex items-center gap-3 mb-6 p-1.5 pr-4 rounded-full bg-[#111615] border border-[#252D29]">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#C6FF4D]/60 shrink-0">
              <Image
                src="/shah-hussain.png"
                alt="Shah Hussain"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-display font-bold text-[#F5F7F2]">
                Shah Hussain
              </span>
              <span className="text-[10px] font-mono text-[#C6FF4D]">
                Freelance Web Developer
              </span>
            </div>
          </div>

          {/* SMALL LABEL */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-6 h-[1.5px] bg-[#C6FF4D]" />
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#C6FF4D] uppercase">
              INDEPENDENT FREELANCE WEB DEVELOPER
            </span>
          </motion.div>

          {/* MAIN HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[72px] font-extrabold tracking-tight leading-[0.98] text-[#F5F7F2] uppercase mb-8"
          >
            I BUILD{" "}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] via-[#E2FF85] to-[#C6FF4D] drop-shadow-[0_0_35px_rgba(198,255,77,0.35)]">
              WEBSITES
            </span>{" "}
            THAT MOVE BUSINESSES{" "}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] via-[#E2FF85] to-[#C6FF4D] drop-shadow-[0_0_35px_rgba(198,255,77,0.35)]">
              FORWARD.
            </span>
          </motion.h1>

          {/* SUPPORTING TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-base sm:text-lg text-[#929B96] max-w-xl font-normal leading-relaxed mb-10"
          >
            From custom websites to complete website transformations, I develop modern digital experiences built for performance, functionality, and growth.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-wrap items-center gap-4 sm:gap-6 w-full sm:w-auto"
          >
            {/* Primary CTA */}
            <button
              onClick={() => scrollTo("work")}
              data-cursor="hover"
              data-cursor-text="EXPLORE"
              className="relative group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#C6FF4D] text-[#080A0A] font-mono font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_35px_rgba(198,255,77,0.55)] hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Secondary CTA */}
            <button
              onClick={() => scrollTo("contact")}
              data-cursor="hover"
              className="relative group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#111615] border border-[#252D29] text-[#F5F7F2] font-mono font-medium text-sm tracking-wider uppercase hover:border-[#C6FF4D]/60 hover:text-[#C6FF4D] transition-all duration-300"
            >
              <span>Let&apos;s Build Together</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: CLEAN CINEMATIC FOUNDER PORTRAIT (NO TEXT OVERLAYS) */}
        <div className="lg:col-span-5 relative hidden lg:flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[340px] aspect-[4/5] rounded-[32px] p-3 bg-gradient-to-b from-[#1c2722] via-[#111615] to-[#080A0A] border border-[#C6FF4D]/30 hover:border-[#C6FF4D] transition-all duration-700 shadow-[0_30px_90px_rgba(0,0,0,0.9),0_0_40px_rgba(198,255,77,0.15)] group"
          >
            {/* Clean Portrait Image Frame */}
            <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-[#0A0D0C]">
              <Image
                src="/shah-hussain.png"
                alt="Shah Hussain"
                fill
                sizes="(max-width: 1024px) 100vw, 340px"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A0A]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM BAR: SCROLL INDICATOR & SPECS */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative z-10 max-w-7xl mx-auto w-full pt-6 border-t border-[#252D29]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#929B96]"
      >
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <span className="text-[#C6FF4D]">01/</span> CUSTOM DEVELOPMENT
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[#C6FF4D]">02/</span> BUSINESS WEBSITES
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[#C6FF4D]">03/</span> REDESIGN &amp; PERFORMANCE
          </span>
        </div>

        <button
          onClick={() => scrollTo("about")}
          className="flex items-center gap-3 group text-[#929B96] hover:text-[#C6FF4D] transition-colors"
          data-cursor="hover"
        >
          <span className="uppercase tracking-widest text-[11px]">Scroll To Explore</span>
          <div className="w-5 h-9 rounded-full border border-[#252D29] group-hover:border-[#C6FF4D] flex items-start justify-center p-1 transition-colors">
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-[#C6FF4D]"
            />
          </div>
        </button>
      </motion.div>
    </section>
  );
}
