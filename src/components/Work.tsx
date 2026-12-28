"use client";

import Image from "next/image";
import { useState } from "react";
import { flushSync } from "react-dom";
import Frame from "@/components/Frame";
import Tilt from "@/components/Tilt";
import { categories, projects, type Category } from "@/lib/data";

type Filter = "All" | Category;
const filters: Filter[] = ["All", ...categories];

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  const choose = (next: Filter) => {
    if (next === filter) return;
    if (!document.startViewTransition) return setFilter(next);
    document.startViewTransition(() => flushSync(() => setFilter(next)));
  };

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)}
            className={`min-h-11 rounded-full border px-5 py-2 transition-colors ${filter === f ? "border-lime bg-lime text-bg" : "border-line hover:border-lime"}`}>
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>

      <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-6">
        {shown.map((p, i) => {
          // Keep the page short on phones until asked for more.
          const tucked = i >= 6 && filter === "All" && !expanded;
          const big = p.featured && filter === "All";
          const href = p.live ?? p.code;
          return (
            <article key={p.id} id={p.id} style={{ viewTransitionName: `work-${p.id}` }} className={`${big ? "lg:col-span-3" : "lg:col-span-2"} ${tucked ? "max-md:hidden" : ""}`}>
              <Frame href={href}>
                <Tilt className="shot">
                  <Image src={`/work/${p.id}.webp`} alt="" width={1280} height={800}
                    sizes={big ? "(min-width: 768px) 46vw, 92vw" : "(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"} />
                </Tilt>
              </Frame>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                {p.concept && <span className="rounded-full border border-line px-3 py-0.5 text-sm text-muted">Concept</span>}
              </div>
              <p className="mt-2 max-w-prose text-muted">{p.text}</p>
              <p className="mt-3 text-sm text-muted">{p.tech.join(", ")}</p>
              {href && <div className="mt-3 flex gap-6">
                {p.live && <a className="link py-2" href={p.live} target="_blank" rel="noopener noreferrer">{p.live.startsWith("/demo") ? "Open demo" : "View site"}<span className="sr-only">: {p.title}</span></a>}
                {p.code && <a className="link py-2" href={p.code} target="_blank" rel="noopener noreferrer">Code<span className="sr-only">: {p.title}</span></a>}
              </div>}
            </article>
          );
        })}
      </div>
      {filter === "All" && !expanded && (
        <button type="button" className="btn btn-line mt-12 md:hidden" onClick={() => setExpanded(true)}>Show all {projects.length} projects</button>
      )}
    </>
  );
}
