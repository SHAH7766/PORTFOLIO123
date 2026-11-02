"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Sparkles, Building, UserCheck } from "lucide-react";

interface TestimonialItem {
  id: number;
  clientName: string;
  role: string;
  company: string;
  projectType: string;
  quote: string;
  impactHighlight: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    clientName: "David M. (Sample Client Slot)",
    role: "Founder & CEO",
    company: "SaaS Enterprise Partner (US)",
    projectType: "Full Website Redesign & Next.js Build",
    quote:
      "Shah transformed our outdated digital presence into a high-caliber digital experience that our users and enterprise prospects love. The speed, attention to design nuances, and 3D polish immediately elevated our brand authority.",
    impactHighlight: "Elevated Brand Perception & High-Speed Performance",
  },
  {
    id: 2,
    clientName: "Elena R. (Sample Client Slot)",
    role: "Creative Director",
    company: "Boutique Design Agency",
    projectType: "Interactive Web Experience & 3D WebGL",
    quote:
      "Working with Shah was a masterclass in collaboration. He took our Figma designs and breathed cinematic life into them with Three.js and Framer Motion without dropping a single frame of performance.",
    impactHighlight: "Pixel-Perfect Fidelity & 60FPS Animations",
  },
  {
    id: 3,
    clientName: "Marcus K. (Sample Client Slot)",
    role: "Head of Growth",
    company: "E-Commerce Lifestyle Brand",
    projectType: "Conversion Optimization & Storefront",
    quote:
      "The conversion architecture and mobile responsiveness Shah built gave us an immediate competitive edge. Clear communication, ahead of schedule delivery, and zero friction throughout the process.",
    impactHighlight: "Seamless Checkout Flow & Mobile First Architecture",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section
      id="testimonials"
      className="relative w-full py-28 px-4 sm:px-8 md:px-12 bg-[#080A0A] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="w-8 h-[2px] bg-[#C6FF4D]" />
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#C6FF4D] uppercase">
              06 / KIND WORDS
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
              TRUST IS BUILT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] to-[#E2FF85]">
                THROUGH GREAT WORK.
              </span>
            </motion.h2>

            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-12 h-12 rounded-full bg-[#111615] border border-[#252D29] flex items-center justify-center text-[#F5F7F2] hover:border-[#C6FF4D] hover:text-[#C6FF4D] transition-colors"
                data-cursor="hover"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-12 h-12 rounded-full bg-[#111615] border border-[#252D29] flex items-center justify-center text-[#F5F7F2] hover:border-[#C6FF4D] hover:text-[#C6FF4D] transition-colors"
                data-cursor="hover"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* CAROUSEL CARD */}
        <div className="relative rounded-3xl bg-[#111615] border border-[#252D29] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-radial-lime blur-[100px] opacity-25 pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between pb-8 border-b border-[#252D29] mb-8">
              <div className="flex items-center gap-3">
                <Quote className="w-10 h-10 text-[#C6FF4D] opacity-80" />
                <span className="text-xs font-mono text-[#929B96] uppercase tracking-wider">
                  Verified Client Feedback Slot ({currentIndex + 1} of {TESTIMONIALS.length})
                </span>
              </div>
              <span className="text-xs font-mono text-[#C6FF4D] bg-[#C6FF4D]/10 px-3 py-1 rounded-full border border-[#C6FF4D]/30 hidden sm:inline-block">
                {current.projectType}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <blockquote className="font-display text-xl sm:text-2xl md:text-3xl text-[#F5F7F2] font-medium leading-relaxed mb-8">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[#252D29]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#19221F] border border-[#C6FF4D]/40 flex items-center justify-center text-[#C6FF4D] font-mono font-bold text-sm">
                      {current.clientName.substring(0, 2)}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-[#F5F7F2]">
                        {current.clientName}
                      </h4>
                      <p className="text-xs font-mono text-[#929B96]">
                        {current.role} &bull; {current.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-[#C6FF4D]">
                    <Sparkles className="w-4 h-4" />
                    <span>{current.impactHighlight}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* DOT INDICATORS */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === i ? "w-8 bg-[#C6FF4D]" : "w-2 bg-[#252D29]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* EDITABLE PLACEHOLDER DISCLAIMER */}
        <div className="mt-6 text-center text-xs font-mono text-[#929B96]/80">
          Note: Testimonial placeholders are easily swapped with your real client reviews upon project deliveries.
        </div>
      </div>
    </section>
  );
}
