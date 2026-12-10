import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Sparkline } from "@/components/charts/Sparkline";
import { CountUp, type CountFormat } from "@/components/ui/CountUp";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "primary",
  delta,
  deltaTone = "up",
  note,
  suffix,
  spark,
  sparkColor = 0,
  formatKind = "number",
}: {
  label: string;
  value: number | string;
  icon: LucideIcon;
  tone?: "primary" | "accent" | "warning" | "success" | "danger" | "neutral";
  delta?: string;
  deltaTone?: "up" | "down";
  note?: string;
  suffix?: string;
  spark?: Array<Record<string, number>>;
  sparkColor?: number;
  formatKind?: CountFormat;
}) {
  return (
    <div className="stat-card" data-tone={tone}>
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className="stat-icon" aria-hidden="true">
          <Icon />
        </span>
      </div>
      <div className="stat-value">
        {typeof value === "number" ? <CountUp value={value} formatKind={formatKind} /> : value}
        {suffix ? <small>{suffix}</small> : null}
      </div>
      <div className="stat-foot">
        {delta ? (
          <span className={cn("stat-delta", deltaTone)}>
            {deltaTone === "up" ? <ArrowUpRight aria-hidden="true" /> : <ArrowDownRight aria-hidden="true" />}
            {delta}
          </span>
        ) : (
          <span />
        )}
        {note ? <span>{note}</span> : null}
      </div>
      {spark ? <Sparkline data={spark} colorIndex={sparkColor} height={54} /> : null}
    </div>
  );
}
