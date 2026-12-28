"use client";

import { useEffect, useRef } from "react";

/** Decorative: every site shown here is also listed, with links, in the Work section. */
export default function Ring({ ids }: { ids: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    // Phones show the still picture (see globals.css). The 3D ring kept their processor busy all the time.
    const wide = window.matchMedia("(min-width: 768px)");
    let stop = () => {};
    let cancelled = false;

    // Start after the page has settled so 3D never delays the text.
    const start = async () => {
      const { mountRing } = await import("@/lib/ring");
      if (cancelled) return;
      try {
        stop = await mountRing(el, ids);
        if (cancelled) stop();
      } catch {
        // No WebGL: show the still picture and a hero of normal height.
        el.dataset.flat = "";
      }
    };
    let timer = 0;
    const queue = () => {
      if (!wide.matches) return wide.addEventListener("change", queue, { once: true });
      timer = window.setTimeout(start, 500);
    };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", queue);
      wide.removeEventListener("change", queue);
      window.clearTimeout(timer);
      stop();
    };
  }, [ids]);

  return (
    <div ref={ref} className="ring" aria-hidden="true">
      {/* The still is the main picture on phones, so fetch it first there. Desktops only need it without WebGL. */}
      <link rel="preload" as="image" href="/ring/still-phone.webp" media="(max-width: 767px)" fetchPriority="high" />
      <picture className="ring-still">
        <source media="(max-width: 767px)" srcSet="/ring/still-phone.webp" />
        <img src="/ring/still.webp" alt="" loading="lazy" draggable={false} />
      </picture>
    </div>
  );
}
