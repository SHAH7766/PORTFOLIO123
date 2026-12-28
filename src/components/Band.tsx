"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const load = () => import("@/components/reactbits/ScrollVelocity");
const ScrollVelocity = dynamic(load, { ssr: false });

/**
 * Two rows of moving words that speed up with scrolling. Decorative: every word is also listed on the page.
 * The words exist only while on screen, because their animation loop never rests while mounted.
 */
export default function Band({ rows }: { rows: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    // Fetch the effect on the first scroll, so it is ready when the band appears but never slows the first view.
    const fetchEarly = () => void load();
    window.addEventListener("scroll", fetchEarly, { once: true, passive: true });
    // -1px: a band that only touches the bottom edge of the screen does not count as visible.
    const watch = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), { rootMargin: "-1px" });
    watch.observe(ref.current!);
    return () => {
      window.removeEventListener("scroll", fetchEarly);
      watch.disconnect();
    };
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="band">
      {on && <ScrollVelocity texts={rows} velocity={45} velocityMapping={{ input: [0, 1000], output: [0, 3] }} numCopies={4}
        outlineAlternate skewWithVelocity={6} fontSize="clamp(2.2rem, 6vw, 5rem)" fontWeight={600} className="font-display" parallaxClassName="py-2" />}
    </div>
  );
}
