"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useNear } from "@/lib/useNear";

const Stack = dynamic(() => import("@/components/reactbits/Stack"), { ssr: false });

const cards = ["home", "categories", "trust", "how"].map((x) => (
  <Image key={x} src={`/showcase/proconnect-${x}.webp`} alt="" width={1100} height={688} sizes="(min-width: 900px) 40rem, 80vw" draggable={false} />
));

/** ProConnect screens as a pile of cards: drag one away to see the next. They also change by themselves while on screen. */
export default function ProConnectCards() {
  const [ref, near] = useNear<HTMLDivElement>();
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const watch = new IntersectionObserver(([entry]) => setPlay(entry.isIntersecting && !calm));
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, [ref]);
  return (
    <div ref={ref} className="pile">
      {near ? <Stack cards={cards} layout="cascade" spread={1} depth={0.7} radius={18} tilt={18} autoplay={play} autoplayDelay={3200} pauseOnHover sendToBackOnClick /> : cards[0]}
    </div>
  );
}
