"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement | string) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(targetElement);
      } else {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-8 md:px-12 pointer-events-none">
        {/* FLOATING GLASSMORPHISM ISLAND NAVBAR CONTAINER */}
        <div
          className={cn(
            "max-w-7xl mx-auto pointer-events-auto transition-all duration-500 rounded-2xl px-5 py-3.5 flex items-center justify-between",
            "bg-[#111615]/85 backdrop-blur-2xl border border-[#252D29]",
            "shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)]",
            scrolled ? "border-[#C6FF4D]/30 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_25px_rgba(198,255,77,0.1)]" : ""
          )}
        >
          {/* BRAND LOGO */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, "#home")}
            className="group flex items-center gap-3 text-white font-display font-bold tracking-tight text-base sm:text-lg transition-all"
            data-cursor="hover"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#192320] to-[#0A0D0C] border border-[#252D29] group-hover:border-[#C6FF4D] transition-colors shadow-inner">
              <span className="font-mono text-[#C6FF4D] text-xs font-black tracking-tighter">
                SH
              </span>
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#C6FF4D] animate-ping opacity-75" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#C6FF4D]" />
            </div>
            <div className="flex flex-col">
              <span className="leading-tight tracking-wide group-hover:text-[#C6FF4D] transition-colors font-display">
                SHAH HUSSAIN
              </span>
              <span className="text-[9px] text-[#929B96] font-mono tracking-[0.2em] uppercase font-medium">
                Freelance Web Developer
              </span>
            </div>
          </a>

          {/* DESKTOP NAV PILL */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-[#080A0A]/60 border border-[#252D29]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  data-cursor="hover"
                  className={cn(
                    "relative px-4 py-2 text-xs font-mono font-medium tracking-wider uppercase transition-all rounded-full",
                    isActive
                      ? "text-[#080A0A] font-bold shadow-[0_0_20px_rgba(198,255,77,0.5)]"
                      : "text-[#929B96] hover:text-[#F5F7F2]"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#C6FF4D] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* RIGHT ACTION: CTA BUTTON & MOBILE TOGGLE */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              data-cursor="hover"
              className="relative group hidden sm:inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono font-bold tracking-widest uppercase bg-[#C6FF4D] text-[#080A0A] overflow-hidden transition-all duration-300 hover:shadow-[0_0_35px_rgba(198,255,77,0.6)] hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Let&apos;s Build
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <div className="absolute inset-0 bg-white/25 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-[#080A0A] border border-[#252D29] text-[#F5F7F2] hover:text-[#C6FF4D] hover:border-[#C6FF4D]/40 transition-colors"
              aria-label="Toggle navigation menu"
              data-cursor="hover"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULLSCREEN MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#080A0A]/95 backdrop-blur-2xl md:hidden flex flex-col justify-between p-6 pt-28"
          >
            <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

            <nav className="relative z-10 flex flex-col gap-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#929B96] mb-2">
                Navigation
              </span>
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={cn(
                      "flex items-center justify-between text-2xl font-display font-bold py-3 border-b border-[#252D29]/50 transition-colors",
                      isActive ? "text-[#C6FF4D]" : "text-[#F5F7F2] hover:text-[#C6FF4D]"
                    )}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-mono text-[#929B96]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="relative z-10 flex flex-col gap-4 mt-6">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-[#C6FF4D] text-[#080A0A] font-mono font-bold text-sm tracking-wide uppercase shadow-[0_0_25px_rgba(198,255,77,0.4)]"
              >
                Start Your Project
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-between text-xs text-[#929B96] font-mono pt-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#C6FF4D] animate-pulse" />
                  Available for freelance projects
                </span>
                <span>Lahore, PK</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
