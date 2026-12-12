"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useChartColors } from "@/components/charts/useChartColors";
import { formatCurrency, toRupees } from "@/lib/utils";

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

function BarTooltip({
  active,
  payload,
  label,
  series,
  valueKind = "number",
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
  series: Series[];
  valueKind?: "number" | "currency";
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
            <strong>{valueKind === "currency" ? formatCurrency(Number(item.value)) : item.value}</strong>
          </div>
        );
      })}
    </div>
  );
}

export function BarTrend({
  data,
  xKey,
  series,
  height = 240,
  stacked = false,
  vertical = false,
  valueKind = "number",
}: {
  data: Array<Record<string, string | number>>;
  xKey: string;
  series: Series[];
  height?: number;
  stacked?: boolean;
  vertical?: boolean;
  valueKind?: "number" | "currency";
}) {
  const colors = useChartColors();
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout={vertical ? "vertical" : "horizontal"}
          margin={{ top: 8, right: 10, left: vertical ? 6 : -18, bottom: 0 }}
          barCategoryGap={vertical ? "26%" : "32%"}
        >
          <CartesianGrid stroke={colors.grid} strokeDasharray="3 4" vertical={vertical} horizontal={!vertical} />
          {vertical ? (
            <>
              <XAxis type="number" tick={{ fontSize: 10, fill: colors.axis }} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey={xKey}
                tick={{ fontSize: 10, fill: colors.axis }}
                axisLine={false}
                tickLine={false}
                width={92}
              />
            </>
          ) : (
            <>
              <XAxis dataKey={xKey} tick={{ fontSize: 10, fill: colors.axis }} axisLine={false} tickLine={false} dy={6} />
              <YAxis
                tick={{ fontSize: 10, fill: colors.axis }}
                axisLine={false}
                tickLine={false}
                width={valueKind === "currency" ? 72 : 44}
                tickFormatter={
                  valueKind === "currency"
                    ? (value) =>
                        `Rs ${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(toRupees(Number(value)))}`
                    : undefined
                }
              />
            </>
          )}
          <Tooltip content={<BarTooltip series={series} valueKind={valueKind} />} cursor={{ fill: colors.grid, opacity: 0.4 }} />
          {series.map((item, index) => (
            <Bar
              key={item.key}
              dataKey={item.key}
              stackId={stacked ? "stack" : undefined}
              fill={colors.series[(item.colorIndex ?? index) % colors.series.length]}
              radius={vertical ? [0, 4, 4, 0] : [4, 4, 0, 0]}
              maxBarSize={vertical ? 14 : 28}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
