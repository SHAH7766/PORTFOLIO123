"use client";

import React from "react";
import { Sparkles } from "lucide-react";

const TICKER_ITEMS = [
  "WEBSITE DESIGN",
  "NEXT.JS ARCHITECTURE",
  "CREATIVE 3D & WEBGL",
  "UI/UX STRATEGY",
  "PERFORMANCE OPTIMIZATION",
  "WEBSITE REDESIGN",
  "MODERN DIGITAL EXPERIENCES",
  "FRAMER MOTION & GSAP",
  "CONVERSION ARCHITECTURE",
];

export default function TickerBanner() {
  return (
    <div className="relative w-full py-5 border-y border-[#252D29] bg-[#111615]/90 overflow-hidden select-none">
      <div className="absolute inset-0 bg-radial-lime opacity-30 pointer-events-none" />
      <div className="flex animate-marquee">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-6 mx-6 whitespace-nowrap text-xs sm:text-sm font-mono tracking-[0.2em] font-semibold text-[#F5F7F2]/80 uppercase"
          >
            <span className="hover:text-[#C6FF4D] transition-colors">{item}</span>
            <Sparkles className="w-3.5 h-3.5 text-[#C6FF4D] opacity-80" />
          </div>
        ))}
      </div>
    </div>
  );
}
