"use client";

import { useEffect, useState } from "react";

export type CountFormat = "number" | "currency" | "decimal1" | "percent";

function formatDisplay(value: number, kind: CountFormat): string {
  switch (kind) {
    case "currency":
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(value);
    case "decimal1":
      return value.toFixed(1);
    case "percent":
      return `${Math.round(value)}%`;
    default:
      return Math.round(value).toLocaleString("en-US");
  }
}

/** Animates a number into view. Renders the final value instantly for reduced-motion users. */
export function CountUp({
  value,
  duration = 900,
  formatKind = "number",
}: {
  value: number;
  duration?: number;
  formatKind?: CountFormat;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return <>{formatDisplay(display, formatKind)}</>;
}
