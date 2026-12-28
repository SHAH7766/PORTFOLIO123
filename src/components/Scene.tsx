"use client";

import { useEffect, useRef } from "react";

/** Plays its CSS animations only while it is on screen. Decorative. */
export default function Scene({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const watch = new IntersectionObserver(([entry]) => el.toggleAttribute("data-on", entry.isIntersecting));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return <div ref={ref} className={`scene ${className}`} aria-hidden="true">{children}</div>;
}
