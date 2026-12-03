"use client";

import { useEffect, useRef, useState } from "react";
import { formatNumber } from "@/lib/format";

interface CountUpProps {
  value: number;
  /** Animation length in milliseconds. */
  duration?: number;
}

/** Animates between numbers so live counters read as movement. Jumps straight to the value if the user prefers reduced motion. */
export default function CountUp({ value, duration = 700 }: CountUpProps) {
  const [shown, setShown] = useState(0);
  const fromRef = useRef(0);

  useEffect(() => {
    const from = fromRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || from === value) {
      fromRef.current = value;
      setShown(value);
      return undefined;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number): void => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (value - from) * eased);
      fromRef.current = current;
      setShown(current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return <>{formatNumber(shown)}</>;
}
