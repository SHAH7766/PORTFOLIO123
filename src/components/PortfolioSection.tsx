"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, X, Sparkles, CheckCircle, MapPin, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  number: string;
  title: string;
  category: "Business Websites" | "E-commerce Websites" | "Restaurant Websites" | "Portfolio Websites" | "Landing Pages";
  categoryLabel: string;
  description: string;
  fullOverview: string;
  keyFeatures: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl?: string;
  location?: string;
  themeStyle: string;
  featured?: boolean;
  accentColor?: string;
}

const PROJECTS: Project[] = [
  {
    id: "aqsas-salon",
    number: "01",
    title: "AQSA'S SALON — LUXURY BEAUTY WEB APP",
    category: "Business Websites",
    categoryLabel: "LUXURY BEAUTY WEB APPLICATION",
    description: "A fully responsive luxury beauty salon web application featuring warm ivory and espresso aesthetics, interactive service menus, editorial photography galleries, and an online appointment reservation system.",
    fullOverview: "A complete, production-quality luxury beauty salon web application developed for Aqsa's Salon in Manhattan, New York City. Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. It features an editorial aesthetic with warm ivory tones, category-filtered treatment menus, an interactive masonry photo gallery with lightbox, and a functional appointment request system.",
    keyFeatures: [
      "Editorial homepage with luxury warm ivory and espresso aesthetic",
      "Interactive service menu with category filtering and sample pricing",
      "Responsive masonry-style photography gallery with lightbox",
      "Interactive frontend appointment reservation request form",
      "About and team philosophy section with smooth Framer Motion animations",
      "Fully responsive across all mobile, tablet, and desktop viewports"
    ],
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "React Router"],
    liveUrl: "https://aqsasaloon.vercel.app/",
    location: "Manhattan, New York City, USA",
    themeStyle: "from-[#3A322C] via-[#29231F] to-[#1B1715]",
    featured: true,
    accentColor: "#A77B55",
  },
  {
    id: "lasani-burger",
    number: "02",
    title: "LASANI BURGER & BBQ",
    category: "Restaurant Websites",
    categoryLabel: "RESTAURANT WEBSITE DEVELOPMENT",
    description: "A complete restaurant website developed to deliver an engaging food discovery experience, interactive menu browsing, seamless cart management, and convenient WhatsApp ordering.",
    fullOverview: "A premium, fully responsive restaurant website developed for Lasani Burger & BBQ located on Imamia Colony Road, Shahdara, Lahore. Built with React, TypeScript, Vite, Tailwind CSS, and Zustand with localStorage cart persistence. It combines bold restaurant branding, cinematic food photography, interactive menu search, and direct WhatsApp checkout.",
    keyFeatures: [
      "Cinematic restaurant homepage with bold food branding",
      "Interactive menu with real-time search and category filtering",
      "Functional shopping cart (Zustand with localStorage persistence)",
      "Quantity management and subtotal calculations",
      "Seamless WhatsApp ordering integration for direct checkout",
      "Interactive food gallery with lightbox and responsive layouts"
    ],
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Zustand", "React Router"],
    liveUrl: "https://lasaniburger.vercel.app/",
    location: "Shahdara, Lahore, Pakistan",
    themeStyle: "from-[#24150D] via-[#160E0A] to-[#0A0806]",
    featured: true,
    accentColor: "#FF8C00",
  },
];

const CATEGORIES = ["All", "Restaurant Websites", "Business Websites"] as const;

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      className="relative w-full py-28 px-4 sm:px-8 md:px-12 bg-[#080A0A] overflow-hidden"
    >
      {/* Background Cyber Grid & Lighting */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-radial-lime opacity-20 blur-[140px] pointer-events-none" />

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
              03 / SELECTED PROJECTS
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
              WORK THAT SPEAKS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF4D] to-[#E2FF85]">
                FOR ITSELF.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xs font-mono text-[#929B96] max-w-sm text-right md:text-left"
            >
              Production-grade website development projects built for performance, responsiveness, and conversion.
            </motion.p>
          </div>
        </div>

        {/* CATEGORY FILTER NAVIGATION CONTROLS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 sm:mb-16 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                data-cursor="hover"
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 whitespace-nowrap shrink-0",
                  isSelected
                    ? "bg-[#C6FF4D] text-[#080A0A] font-bold shadow-[0_0_20px_rgba(198,255,77,0.35)]"
                    : "bg-[#111615] text-[#929B96] border border-[#252D29] hover:text-[#F5F7F2] hover:border-[#C6FF4D]/40"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* PROJECTS CONTAINER */}
        <div className="flex flex-col gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFeatured = project.featured;
              const accentCol = project.accentColor || "#C6FF4D";

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  onClick={() => setActiveModalProject(project)}
                  className="group relative flex flex-col rounded-3xl bg-[#111615] border transition-all duration-500 overflow-hidden cursor-pointer shadow-2xl border-[var(--accent-color)]/40 hover:border-[var(--accent-color)] shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
                  style={{ "--accent-color": accentCol } as React.CSSProperties}
                  data-cursor="hover"
                  data-cursor-text="VIEW"
                >
                  {/* TYPOGRAPHY-LED EDITORIAL FEATURED SHOWCASE */}
                  <div className="relative p-8 sm:p-12 lg:p-16 bg-gradient-to-br from-[#18110D] via-[#110B08] to-[#0A0705] overflow-hidden">
                    <div
                      className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-[100px] pointer-events-none group-hover:scale-125 transition-transform duration-700"
                      style={{ backgroundColor: `${accentCol}20` }}
                    />
                    <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#C6FF4D]/10 rounded-full blur-[100px] pointer-events-none" />

                    <div className="relative z-10 flex flex-col gap-8 lg:gap-12">
                      {/* Top Meta Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#252D29]">
                        <div className="flex items-center gap-3">
                          <span
                            className="px-3.5 py-1 rounded-full text-xs font-mono font-bold tracking-widest uppercase border"
                            style={{
                              backgroundColor: `${accentCol}20`,
                              borderColor: `${accentCol}50`,
                              color: accentCol,
                            }}
                          >
                            {project.number} / FEATURED LIVE PROJECT
                          </span>
                          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#F5F7F2] bg-[#080A0A]/85 px-3.5 py-1 rounded-full border border-[#252D29]">
                            <span
                              className="w-2 h-2 rounded-full animate-pulse"
                              style={{ backgroundColor: accentCol }}
                            />
                            LIVE &bull; VERCEL
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs font-mono text-[#929B96]">
                          <MapPin className="w-3.5 h-3.5" style={{ color: accentCol }} />
                          <span>{project.location}</span>
                        </div>
                      </div>

                      {/* Oversized Editorial Typography Title & Description */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                        <div className="lg:col-span-8 flex flex-col">
                          <span
                            className="text-xs sm:text-sm font-mono font-bold tracking-[0.25em] uppercase mb-3"
                            style={{ color: accentCol }}
                          >
                            {project.categoryLabel}
                          </span>
                          <h3 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#F5F7F2] uppercase tracking-tight leading-[1.02] transition-colors">
                            {project.title}
                          </h3>
                        </div>

                        <div className="lg:col-span-4 flex flex-col justify-end">
                          <p className="text-sm sm:text-base text-[#929B96] leading-relaxed font-normal">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      {/* Refined Minimal Tech Stack & Prominent CTAs */}
                      <div className="pt-8 border-t border-[#252D29] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="flex flex-wrap items-center gap-2 max-w-2xl">
                          {project.techStack.map((tech, i) => (
                            <span
                              key={i}
                              className="px-3 py-1.5 rounded-md bg-[#1B130E] border text-xs font-mono text-[#F5F7F2]"
                              style={{ borderColor: `${accentCol}30` }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-mono font-bold text-xs uppercase tracking-wider transition-all group/btn"
                            style={{
                              backgroundColor: accentCol,
                              color: "#080A0A",
                            }}
                            data-cursor="hover"
                          >
                            <span>Explore Live Project</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* PROJECT DETAILS MODAL */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalProject(null)}
            className="fixed inset-0 z-50 bg-[#080A0A]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl bg-[#111615] border p-6 sm:p-10 max-h-[90vh] overflow-y-auto shadow-2xl border-[var(--accent-color)]/40"
              style={{ "--accent-color": activeModalProject.accentColor || "#C6FF4D" } as React.CSSProperties}
            >
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#1A221F] border border-[#252D29] flex items-center justify-center text-[#F5F7F2] transition-colors hover:text-[var(--accent-color)]"
                aria-label="Close modal"
                data-cursor="hover"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-2"
                style={{ color: activeModalProject.accentColor || "#C6FF4D" }}
              >
                <span>{activeModalProject.category}</span>
                <span>&bull;</span>
                <span>Project Case Study</span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F7F2] uppercase mb-4">
                {activeModalProject.title}
              </h3>

              <p className="text-sm sm:text-base text-[#929B96] leading-relaxed mb-6">
                {activeModalProject.fullOverview}
              </p>

              {activeModalProject.location && (
                <div className="mb-6 flex items-center gap-2 text-xs font-mono text-[#F5F7F2] bg-[#141A18] p-3 rounded-xl border border-[#252D29]">
                  <MapPin className="w-4 h-4" style={{ color: activeModalProject.accentColor || "#C6FF4D" }} />
                  <span>Location: {activeModalProject.location}</span>
                </div>
              )}

              <div className="mb-6">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5F7F2] mb-3">
                  Key Development Highlights &amp; Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeModalProject.keyFeatures.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-[#141A18] border border-[#252D29] text-xs text-[#F5F7F2]"
                    >
                      <CheckCircle className="w-4 h-4 shrink-0" style={{ color: activeModalProject.accentColor || "#C6FF4D" }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5F7F2] mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg border text-xs font-mono"
                      style={{
                        backgroundColor: `${activeModalProject.accentColor || "#C6FF4D"}15`,
                        borderColor: `${activeModalProject.accentColor || "#C6FF4D"}40`,
                        color: activeModalProject.accentColor || "#C6FF4D",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#252D29] flex flex-wrap items-center justify-between gap-4">
                <a
                  href={activeModalProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-mono font-bold text-xs uppercase tracking-wider transition-colors"
                  style={{
                    backgroundColor: activeModalProject.accentColor || "#C6FF4D",
                    color: "#080A0A",
                  }}
                >
                  <span>View Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <span className="text-[11px] font-mono text-[#929B96]">
                  Opens in a new browser tab
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
