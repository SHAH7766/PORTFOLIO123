"use client";

import React from "react";
import { ArrowUp, ArrowUpRight, Sparkles } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number | HTMLElement | string) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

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
    <footer className="relative w-full bg-[#070909] border-t border-[#252D29] pt-20 pb-12 px-4 sm:px-8 md:px-12 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C6FF4D] to-transparent opacity-80" />
      <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* LARGE STATEMENT */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 border-b border-[#252D29]">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold text-[#C6FF4D] uppercase tracking-[0.25em] mb-4 block">
              SHAH HUSSAIN &mdash; BUILDING MODERN WEBSITES FOR AMBITIOUS BUSINESSES.
            </span>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#F5F7F2] uppercase leading-[0.95]">
              LET&apos;S BUILD <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] via-[#E2FF85] to-[#C6FF4D]">
                YOUR WEBSITE.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button
              onClick={() => scrollTo("contact")}
              data-cursor="hover"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#C6FF4D] text-[#080A0A] font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(198,255,77,0.3)] hover:scale-105 transition-all"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={scrollToTop}
              data-cursor="hover"
              aria-label="Scroll back to top"
              className="w-12 h-12 rounded-full bg-[#111615] border border-[#252D29] hover:border-[#C6FF4D] flex items-center justify-center text-[#F5F7F2] hover:text-[#C6FF4D] transition-colors"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* MID NAVIGATION */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-16 border-b border-[#252D29]">
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#111615] border border-[#252D29] flex items-center justify-center text-[#C6FF4D] font-mono font-bold text-xs">
                SH
              </div>
              <span className="font-display font-bold text-lg text-[#F5F7F2]">
                SHAH HUSSAIN
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#929B96] max-w-sm leading-relaxed">
              Freelance Web Developer specializing in custom website development, business sites, website redesigns, and high-performance frontend architecture.
            </p>
            <span className="text-[11px] font-mono text-[#C6FF4D]">
              Lahore, Pakistan &bull; Available Worldwide
            </span>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#F5F7F2] font-semibold mb-1">
              Navigation
            </span>
            {[
              { label: "Home", id: "home" },
              { label: "About Me", id: "about" },
              { label: "Services", id: "services" },
              { label: "Selected Work", id: "work" },
              { label: "Contact", id: "contact" },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left text-xs font-mono text-[#929B96] hover:text-[#C6FF4D] transition-colors"
                data-cursor="hover"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#F5F7F2] font-semibold mb-1">
              Direct Connect
            </span>
            {[
              {
                label: "Email",
                href: "mailto:shahussainbadshah786@gmail.com",
                handle: "shahussainbadshah786@gmail.com",
              },
              {
                label: "GitHub",
                href: "https://github.com/SHAH7766",
                handle: "github.com/SHAH7766",
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/shah-hussain-hamdani/",
                handle: "linkedin.com/in/shah-hussain-hamdani",
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center justify-between text-xs font-mono text-[#929B96] hover:text-[#C6FF4D] transition-colors group"
              >
                <span>{social.label}</span>
                <span className="text-[11px] text-[#252D29] group-hover:text-[#929B96] transition-colors">
                  {social.handle} &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#929B96]">
          <p>© 2026 SHAH HUSSAIN. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-1.5 text-[11px]">
            <span>SHAH HUSSAIN &mdash; BUILDING MODERN WEBSITES FOR AMBITIOUS BUSINESSES.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
