import { cn } from "@/lib/utils";

type StatusTone = "primary" | "accent" | "success" | "warning" | "danger" | "info" | "neutral";

const statusMap: Record<string, { tone: StatusTone; label?: string }> = {
  published: { tone: "success" },
  active: { tone: "success" },
  paid: { tone: "success" },
  completed: { tone: "success" },
  graded: { tone: "success" },
  approved: { tone: "success" },
  draft: { tone: "neutral" },
  archived: { tone: "neutral" },
  saved: { tone: "neutral" },
  pending: { tone: "warning" },
  submitted: { tone: "info" },
  upcoming: { tone: "info" },
  invited: { tone: "info" },
  refunded: { tone: "warning" },
  overdue: { tone: "danger" },
  rejected: { tone: "danger" },
  failed: { tone: "danger" },
  suspended: { tone: "danger" },
  available: { tone: "primary" },
};

export function StatusBadge({
  status,
  label,
  tone,
  dot = true,
  className,
}: {
  status: string;
  label?: string;
  tone?: StatusTone;
  dot?: boolean;
  className?: string;
}) {
  const mapped = statusMap[status] ?? { tone: "neutral" as StatusTone };
  const finalTone = tone ?? mapped.tone;
  const text = label ?? mapped.label ?? status.charAt(0).toUpperCase() + status.slice(1).replace(/-/g, " ");
  return (
    <span className={cn("badge", `badge-${finalTone}`, dot && "badge-dot", className)}>{text}</span>
  );
}
