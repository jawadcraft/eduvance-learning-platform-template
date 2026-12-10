"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useChartColors } from "@/components/charts/useChartColors";

interface Series {
  key: string;
  label: string;
  colorIndex?: number;
}

interface TooltipPayload {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string;
}

function AreaTooltip({
  active,
  payload,
  label,
  series,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
  series: Series[];
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="tt-label">{label}</p>
      {payload.map((item) => {
        const meta = series.find((entry) => entry.key === item.dataKey);
        return (
          <div className="tt-row" key={String(item.dataKey)}>
            <span>
              <i className="tt-dot" style={{ background: item.color }} />
              {meta?.label ?? item.name}
            </span>
            <strong>{item.value}</strong>
          </div>
        );
      })}
    </div>
  );
}

export function AreaTrend({
  data,
  xKey,
  series,
  height = 240,
  showGrid = true,
}: {
  data: Array<Record<string, string | number>>;
  xKey: string;
  series: Series[];
  height?: number;
  showGrid?: boolean;
}) {
  const colors = useChartColors();
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 6, left: -18, bottom: 0 }}>
          <defs>
            {series.map((item, index) => (
              <linearGradient key={item.key} id={`area-${item.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colors.series[(item.colorIndex ?? index) % colors.series.length]} stopOpacity={0.28} />
                <stop offset="100%" stopColor={colors.series[(item.colorIndex ?? index) % colors.series.length]} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>
          {showGrid ? <CartesianGrid stroke={colors.grid} strokeDasharray="3 4" vertical={false} /> : null}
          <XAxis
            dataKey={xKey}
            tick={{ fontSize: 10, fill: colors.axis }}
            axisLine={false}
            tickLine={false}
            dy={6}
          />
          <YAxis tick={{ fontSize: 10, fill: colors.axis }} axisLine={false} tickLine={false} width={44} />
          <Tooltip content={<AreaTooltip series={series} />} cursor={{ stroke: colors.grid }} />
          {series.map((item, index) => {
            const color = colors.series[(item.colorIndex ?? index) % colors.series.length];
            return (
              <Area
                key={item.key}
                type="monotone"
                dataKey={item.key}
                stroke={color}
                strokeWidth={2}
                fill={`url(#area-${item.key})`}
                activeDot={{ r: 4, strokeWidth: 2, stroke: colors.surface }}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
