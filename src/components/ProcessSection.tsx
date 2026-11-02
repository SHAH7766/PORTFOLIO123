"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Compass, Code, Rocket, ShieldCheck, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "DISCOVERY",
    subtitle: "Understanding your vision & goals",
    icon: Search,
    description:
      "Understanding your business, goals, audience, and project requirements. We conduct deep-dive research into your market, competitors, and target customers to identify the exact levers for digital growth.",
    deliverables: [
      "Requirements gathering & scope definition",
      "User persona & audience analysis",
      "Competitive benchmarking",
      "Technical architecture roadmap",
    ],
  },
  {
    step: "02",
    title: "STRATEGY & DESIGN",
    subtitle: "Crafting visual direction & UX",
    icon: Compass,
    description:
      "Creating the visual direction, structure, and user experience. From low-fidelity wireframes to high-fidelity Figma prototypes with bespoke typography, color harmony, and micro-interactions.",
    deliverables: [
      "Interactive Figma prototypes",
      "Design systems & typography hierarchy",
      "Conversion-focused user journeys",
      "Mobile-first responsive layouts",
    ],
  },
  {
    step: "03",
    title: "DEVELOPMENT",
    subtitle: "Clean code & modern tech",
    icon: Code,
    description:
      "Turning the approved design into a responsive, functional website. Developed with Next.js, TypeScript, Tailwind CSS, and 3D WebGL animations with modular components and maximum speed.",
    deliverables: [
      "Component-based Next.js App Router code",
      "Fluid 60FPS Framer Motion animations",
      "Accessible & semantic HTML structure",
      "SEO-ready meta architecture",
    ],
  },
  {
    step: "04",
    title: "TESTING & LAUNCH",
    subtitle: "Quality assurance & deployment",
    icon: Rocket,
    description:
      "Testing across devices, optimizing performance, and preparing your website for launch. We rigorously check cross-browser compatibility, responsive breakpoints, load times, and DNS setup.",
    deliverables: [
      "Cross-browser & cross-device validation",
      "Core Web Vitals speed optimization (95+ score)",
      "Domain DNS & SSL configuration",
      "Analytics & tracking setup",
    ],
  },
  {
    step: "05",
    title: "SUPPORT",
    subtitle: "Ongoing peace of mind",
    icon: ShieldCheck,
    description:
      "Providing assistance and improvements according to the agreed project scope. Ensuring your platform stays up-to-date, secure, and ready for new feature iterations as your company expands.",
    deliverables: [
      "Post-launch warranty & bug fixes",
      "Content update guidance",
      "Performance monitoring",
      "Future scaling recommendations",
    ],
  },
];

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="relative w-full py-28 px-4 sm:px-8 md:px-12 bg-[#080A0A] overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#C6FF4D]/5 rounded-full blur-[140px] pointer-events-none" />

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
              04 / HOW I WORK
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F7F2] uppercase max-w-3xl leading-[1.05]"
          >
            FROM FIRST IDEA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] to-[#E2FF85]">
              TO FINAL EXPERIENCE.
            </span>
          </motion.h2>
        </div>

        {/* PROCESS TIMELINE: DUAL VIEW (INTERACTIVE DESKTOP PIPELINE + RESPONSIVE CARDS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* STEP SELECTOR LIST (LEFT COLUMN) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  onClick={() => setActiveStep(idx)}
                  data-cursor="hover"
                  className={cn(
                    "w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between",
                    isActive
                      ? "bg-[#141A18] border-[#C6FF4D] shadow-[0_0_25px_rgba(198,255,77,0.15)]"
                      : "bg-[#111615]/70 border-[#252D29] hover:border-[#38443E] hover:bg-[#141A18]/50"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs transition-colors",
                        isActive
                          ? "bg-[#C6FF4D] text-[#080A0A]"
                          : "bg-[#1A221F] text-[#929B96] border border-[#252D29]"
                      )}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h4
                        className={cn(
                          "font-display font-bold text-base sm:text-lg uppercase tracking-wide transition-colors",
                          isActive ? "text-[#F5F7F2]" : "text-[#929B96]"
                        )}
                      >
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#929B96]">{item.subtitle}</p>
                    </div>
                  </div>

                  <ArrowRight
                    className={cn(
                      "w-4 h-4 transition-all duration-300",
                      isActive
                        ? "text-[#C6FF4D] translate-x-1"
                        : "text-[#252D29] opacity-40"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* ACTIVE STEP DETAILS DISPLAY (RIGHT COLUMN) */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-[#111615] border border-[#252D29] p-8 sm:p-12 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-radial-lime blur-[80px] opacity-25 pointer-events-none" />

              {/* Step indicator header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#252D29] mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#C6FF4D]/10 border border-[#C6FF4D]/30 flex items-center justify-center text-[#C6FF4D]">
                    {React.createElement(PROCESS_STEPS[activeStep].icon, {
                      className: "w-6 h-6",
                    })}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#C6FF4D] uppercase tracking-widest">
                      PHASE {PROCESS_STEPS[activeStep].step}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F7F2] uppercase">
                      {PROCESS_STEPS[activeStep].title}
                    </h3>
                  </div>
                </div>

                <span className="font-mono text-3xl font-black text-[#252D29]">
                  {PROCESS_STEPS[activeStep].step}/05
                </span>
              </div>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#F5F7F2] leading-relaxed mb-8">
                {PROCESS_STEPS[activeStep].description}
              </p>

              {/* Deliverables Checklist */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#929B96] mb-4">
                  What you receive in this phase:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROCESS_STEPS[activeStep].deliverables.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#141A18] border border-[#252D29] text-xs text-[#F5F7F2]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#C6FF4D]/20 text-[#C6FF4D] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next step prompt */}
              <div className="mt-10 pt-6 border-t border-[#252D29] flex items-center justify-between">
                <span className="text-xs font-mono text-[#929B96]">
                  Step {activeStep + 1} of 5 in the client journey
                </span>
                {activeStep < 4 ? (
                  <button
                    onClick={() => setActiveStep(activeStep + 1)}
                    className="text-xs font-mono font-semibold text-[#C6FF4D] uppercase tracking-wider flex items-center gap-1.5 hover:underline"
                  >
                    Next Phase &rarr;
                  </button>
                ) : (
                  <a
                    href="#contact"
                    className="text-xs font-mono font-semibold text-[#C6FF4D] uppercase tracking-wider flex items-center gap-1.5 hover:underline"
                  >
                    Start Phase 01 &rarr;
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
