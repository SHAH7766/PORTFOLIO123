"use client";

import dynamic from "next/dynamic";
import { useNear } from "@/lib/useNear";

const CountUp = dynamic(() => import("@/components/reactbits/CountUp"), { ssr: false });
const BlurText = dynamic(() => import("@/components/reactbits/BlurText"), { ssr: false });

/** Plain number that starts counting up when seen. The real number shows until the effect has loaded. */
export function LateCount({ to, className }: { to: number; className: string }) {
  const [ref, near] = useNear<HTMLSpanElement>();
  return <span ref={ref} className={className}>{near ? <CountUp to={to} duration={1.6} /> : to}</span>;
}

/** Plain text that comes into focus when seen. The text is always in the page for search engines. */
export function LateBlur({ text, className }: { text: string; className: string }) {
  const [ref, near] = useNear<HTMLDivElement>();
  return <div ref={ref} className={className}>{near ? <BlurText text={text} delay={45} /> : <p>{text}</p>}</div>;
}
