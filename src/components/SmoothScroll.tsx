"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    const apply = () => {
      lenis?.destroy();
      lenis = query.matches ? undefined : new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
    };
    apply();
    query.addEventListener("change", apply);
    return () => {
      query.removeEventListener("change", apply);
      lenis?.destroy();
    };
  }, []);
  return null;
}
