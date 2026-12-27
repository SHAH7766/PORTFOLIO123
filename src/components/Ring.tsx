"use client";

import { useEffect, useRef } from "react";

/** Decorative: every site shown here is also listed, with links, in the Work section. */
export default function Ring({ ids }: { ids: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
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
        // No WebGL: the still picture stays in place.
      }
    };
    let timer = 0;
    const queue = () => {
      timer = window.setTimeout(start, 1200);
    };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", queue);
      window.clearTimeout(timer);
      stop();
    };
  }, [ids]);

  return (
    <div ref={ref} className="ring" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet="/ring/still-phone.webp" />
        <img src="/ring/still.webp" alt="" fetchPriority="high" draggable={false} />
      </picture>
    </div>
  );
}
