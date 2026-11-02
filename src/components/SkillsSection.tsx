"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, GitBranch, Terminal, Zap, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SkillItem {
  name: string;
  category: "Frontend" | "Animations" | "Development Tools";
  levelLabel: string;
  description: string;
}

const SKILLS_DATA: SkillItem[] = [
  {
    name: "Next.js",
    category: "Frontend",
    levelLabel: "App Router & SSR",
    description: "Server components, streaming, dynamic caching, and high-performance routing.",
  },
  {
    name: "React.js",
    category: "Frontend",
    levelLabel: "Modern Component Architecture",
    description: "Custom hooks, state management, concurrent rendering, and clean patterns.",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    levelLabel: "Strict Type Safety",
    description: "Robust interfaces, type-safe APIs, and bug-resistant development.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    levelLabel: "Responsive Styling",
    description: "Utility-first design systems, responsive breakpoints, and custom themes.",
  },
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    levelLabel: "Semantic Markup & Modern CSS",
    description: "Accessible ARIA patterns, grid, flexbox, and smooth hardware-accelerated layouts.",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    levelLabel: "Modern ESNext",
    description: "Asynchronous workflows, DOM manipulation, and performance optimization.",
  },
  {
    name: "Three.js",
    category: "Animations",
    levelLabel: "3D Web Graphics",
    description: "Interactive 3D geometry, shaders, and render loops for immersive web experiences.",
  },
  {
    name: "Framer Motion",
    category: "Animations",
    levelLabel: "Motion & Spring Physics",
    description: "Fluid page transitions, layout animations, and gesture-driven micro-interactions.",
  },
  {
    name: "GSAP",
    category: "Animations",
    levelLabel: "ScrollTrigger & Timelines",
    description: "Advanced scroll-linked animations and choreographed sequence timelines.",
  },
  {
    name: "Git & GitHub",
    category: "Development Tools",
    levelLabel: "Version Control & CI/CD",
    description: "Branching workflows, code reviews, and automated cloud deployments.",
  },
  {
    name: "VS Code",
    category: "Development Tools",
    levelLabel: "Primary IDE",
    description: "Advanced extensions, debugging, and lightning-fast developer workflow.",
  },
  {
    name: "Figma",
    category: "Development Tools",
    levelLabel: "Design References & Handoff",
    description: "Used for design references, inspecting assets, and seamless implementation collaboration.",
  },
];

const SKILL_CATEGORIES = ["All", "Frontend", "Animations", "Development Tools"] as const;

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredSkills =
    activeFilter === "All"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeFilter);

  return (
    <section
      id="skills"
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
              05 / DEVELOPMENT TOOLKIT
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
              TECHNOLOGIES I USE TO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] to-[#E2FF85]">
                BUILD WEBSITES.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xs font-mono text-[#929B96] max-w-sm"
            >
              Only production-ready development technologies and tools that I genuinely use every day.
            </motion.p>
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              data-cursor="hover"
              className={cn(
                "px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300",
                activeFilter === cat
                  ? "bg-[#C6FF4D] text-[#080A0A] font-bold shadow-[0_0_15px_rgba(198,255,77,0.3)]"
                  : "bg-[#111615] text-[#929B96] border border-[#252D29] hover:text-[#F5F7F2]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* SKILLS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="group relative p-6 rounded-2xl bg-[#111615] border border-[#252D29] hover:border-[#C6FF4D]/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
              data-cursor="hover"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#141A18] border border-[#252D29] group-hover:border-[#C6FF4D]/40 flex items-center justify-center text-[#C6FF4D] transition-colors">
                    <Zap className="w-4 h-4 text-[#C6FF4D]" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#929B96] bg-[#141A18] px-2.5 py-1 rounded-full border border-[#252D29]">
                    {skill.category}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#F5F7F2] uppercase tracking-wide group-hover:text-[#C6FF4D] transition-colors mb-1">
                  {skill.name}
                </h3>
                <span className="text-[11px] font-mono text-[#C6FF4D] block mb-3">
                  {skill.levelLabel}
                </span>

                <p className="text-xs text-[#929B96] leading-relaxed">
                  {skill.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#252D29]/60 flex items-center justify-between text-[11px] font-mono text-[#929B96]">
                <span className="flex items-center gap-1 text-[#F5F7F2]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C6FF4D]" />
                  Active Stack
                </span>
                <span className="group-hover:text-[#C6FF4D] transition-colors">&rarr;</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
