"use client";

import { useEffect, useState } from "react";

export interface ChartColors {
  series: string[];
  grid: string;
  axis: string;
  surface: string;
  ink: string;
}

const fallback: ChartColors = {
  series: ["#235C46", "#6F8F6E", "#8F6418", "#5B7D96", "#AC3F3A"],
  grid: "#E9E6DC",
  axis: "#626F64",
  surface: "#ffffff",
  ink: "#1E2620",
};

/** Reads the live theme tokens and re-reads them when the theme attribute changes. */
export function useChartColors(): ChartColors {
  const [colors, setColors] = useState<ChartColors>(fallback);

  useEffect(() => {
    const read = () => {
      const styles = getComputedStyle(document.documentElement);
      const value = (name: string, fb: string) => styles.getPropertyValue(name).trim() || fb;
      setColors({
        series: [1, 2, 3, 4, 5].map((index) => value(`--chart-${index}`, fallback.series[index - 1])),
        grid: value("--chart-grid", fallback.grid),
        axis: value("--ink-3", fallback.axis),
        surface: value("--surface", fallback.surface),
        ink: value("--ink", fallback.ink),
      });
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return colors;
}
