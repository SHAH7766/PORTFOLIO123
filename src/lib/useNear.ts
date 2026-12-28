import { useEffect, useRef, useState } from "react";

/** Becomes true once the element is within 500px of the screen, so heavy effects load only when needed. */
export function useNear<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      watch.disconnect();
    }, { rootMargin: "500px" });
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);
  return [ref, near] as const;
}
