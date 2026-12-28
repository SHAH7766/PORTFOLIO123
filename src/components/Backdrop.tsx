"use client";

import dynamic from "next/dynamic";
import { useNear } from "@/lib/useNear";

const LightRays = dynamic(() => import("@/components/reactbits/LightRays"), { ssr: false });
const Topography = dynamic(() => import("@/components/reactbits/Topography"), { ssr: false });
const DotField = dynamic(() => import("@/components/reactbits/DotField"), { ssr: false });

// The hills and dots were designed in Background Studio. To change them, open these links and copy the new settings:
// https://reactbits.dev/tools/background-studio?bg=topography&color=c6ff4d&lineCount=16&lineWidth=1&speed=0.15&glow=0.4&fog=0.5&brightness=0.8
// https://reactbits.dev/tools/background-studio?bg=dot-field&gradientFrom=c6ff4d&gradientTo=3d5a2a&glowColor=c6ff4d&dotSpacing=18&cursorRadius=200&glowIntensity=0.5&baseOpacity=0.35
const kinds = {
  rays: <LightRays raysColor="#c6ff4d" raysOrigin="top-left" tilt={-32} raysSpeed={0.6} lightSpread={1} rayLength={3.5} intensity={1.15} cursorShadow={false} clickPulse={false} maxDevicePixelRatio={1.25} />,
  hills: <Topography color="#c6ff4d" lineCount={16} lineWidth={1} elevation={1} foreground={0.2} tilt={32} speed={0.15} direction="forward" glow={0.4} depthOfField={0.4} fog={0.5} hoverEffect="lift" clickEffect="pulse" brightness={0.8} dpr={1.25} />,
  dots: <DotField gradientFrom="#c6ff4d" gradientTo="#3d5a2a" dotRadius={1.5} dotSpacing={18} cursorRadius={200} bulgeStrength={0.6} glowRadius={160} glowColor="#c6ff4d" glowIntensity={0.5} baseOpacity={0.35} holdToZoom={false} maxDevicePixelRatio={1.5} />,
};

/**
 * Moving picture behind a section. Decorative, and only loaded when the visitor gets close to it.
 * Phones get a still version from globals.css instead, to save battery and data.
 */
export default function Backdrop({ kind }: { kind: keyof typeof kinds }) {
  const [ref, near] = useNear<HTMLDivElement>();
  const moving = near && window.matchMedia("(min-width: 768px)").matches;
  return <div ref={ref} aria-hidden="true" data-near={near || undefined} className={`backdrop backdrop-${kind}`}>{moving && kinds[kind]}</div>;
}
