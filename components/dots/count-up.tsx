"use client";

import { animate, useInView } from "motion/react";
import { useReduce } from "@/lib/use-reduce";
import { useEffect, useRef, useState } from "react";

// Counts from zero to the value once it scrolls into view. Keeps decimals the
// value has. The server HTML always holds the real number, so crawlers and
// no-JS readers see "43M+", not "0M+": the reset to zero happens only in the
// browser, and only while the number is still off screen.
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReduce();
  const decimals = Number.isInteger(value) ? 0 : 1;
  const [shown, setShown] = useState(value);
  const [armed, setArmed] = useState(false);

  // on mount: arm the count-up only if the number is below the fold
  useEffect(() => {
    const el = ref.current;
    if (reduce || !el || el.getBoundingClientRect().top < window.innerHeight) return;
    const id = requestAnimationFrame(() => {
      setShown(0);
      setArmed(true);
    });
    return () => cancelAnimationFrame(id);
  }, [reduce]);

  useEffect(() => {
    if (!armed || !inView) return;
    const c = animate(0, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: setShown });
    return () => c.stop();
  }, [armed, inView, value]);

  return (
    <span ref={ref} className={className}>
      {shown.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
    </span>
  );
}
