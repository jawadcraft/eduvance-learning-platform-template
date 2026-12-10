"use client";

import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { useChartColors } from "@/components/charts/useChartColors";

export function Sparkline({
  data,
  dataKey = "value",
  colorIndex = 0,
  height = 48,
}: {
  data: Array<Record<string, number>>;
  dataKey?: string;
  colorIndex?: number;
  height?: number;
}) {
  const colors = useChartColors();
  const color = colors.series[colorIndex % colors.series.length];
  return (
    <div className="stat-spark" style={{ height }} aria-hidden="true">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 6, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`spark-${dataKey}-${colorIndex}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.22} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={1.6}
            fill={`url(#spark-${dataKey}-${colorIndex})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
