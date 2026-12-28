"use client";

import { useEffect, useState } from "react";
import { site, whatsappLink } from "@/lib/data";

const links = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

/** `base` is "/" on inner pages so menu links lead back to the homepage sections. */
export default function Nav({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a href={base || "#main"} onClick={() => setOpen(false)} className="font-display text-xl font-semibold tracking-tight">{site.name}</a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href === "#contact" ? href : base + href} className="py-2 transition-colors hover:text-lime">{label}</a>
          ))}
          <a href={whatsappLink("Hi Shah, I would like to talk about a website.")} target="_blank" rel="noopener noreferrer" className="btn btn-lime min-h-11 py-2">WhatsApp me</a>
        </nav>
        <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="btn btn-line min-h-11 px-5 py-2 md:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full border-y border-line bg-bg md:hidden">
        <div className="wrap flex flex-col py-4">
          {links.map(([label, href]) => (
            <a key={href} href={href === "#contact" ? href : base + href} onClick={() => setOpen(false)} className="py-3 font-display text-2xl">{label}</a>
          ))}
          <a href={whatsappLink("Hi Shah, I would like to talk about a website.")} target="_blank" rel="noopener noreferrer" className="btn btn-lime mt-4">WhatsApp me</a>
        </div>
      </nav>
    </header>
  );
}
