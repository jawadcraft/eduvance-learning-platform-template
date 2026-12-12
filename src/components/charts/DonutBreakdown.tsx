"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useChartColors } from "@/components/charts/useChartColors";
import { formatCurrency } from "@/lib/utils";

export interface DonutDatum {
  name: string;
  value: number;
  colorIndex?: number;
}

interface TooltipPayload {
  name?: string;
  value?: number | string;
  payload?: DonutDatum;
  color?: string;
}

function DonutTooltip({
  active,
  payload,
  valueKind = "number",
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  valueKind?: "number" | "currency";
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="chart-tooltip">
      <div className="tt-row">
        <span>
          <i className="tt-dot" style={{ background: item.color }} />
          {item.name}
        </span>
        <strong>{valueKind === "currency" ? formatCurrency(Number(item.value)) : item.value}</strong>
      </div>
    </div>
  );
}

export function DonutBreakdown({
  data,
  height = 180,
  centerValue,
  centerLabel,
  innerRadius = 52,
  outerRadius = 72,
  valueKind = "number",
}: {
  data: DonutDatum[];
  height?: number;
  centerValue?: string;
  centerLabel?: string;
  innerRadius?: number;
  outerRadius?: number;
  valueKind?: "number" | "currency";
}) {
  const colors = useChartColors();
  return (
    <div style={{ position: "relative", width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={<DonutTooltip valueKind={valueKind} />} />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
            stroke="none"
            startAngle={90}
            endAngle={-270}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors.series[(entry.colorIndex ?? index) % colors.series.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {centerValue ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            pointerEvents: "none",
            textAlign: "center",
            lineHeight: 1.15,
          }}
        >
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-lg)", color: "var(--ink)" }}>
              {centerValue}
            </div>
            {centerLabel ? (
              <div style={{ fontSize: 10, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                {centerLabel}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
