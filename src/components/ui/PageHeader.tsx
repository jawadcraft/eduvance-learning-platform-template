import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  actions,
  aside,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("page-head", className)}>
      <div className="page-head-main">
        <h1 className="page-title">{title}{aside}</h1>
        {description ? <p className="page-desc">{description}</p> : null}
      </div>
      {actions ? <div className="page-actions">{actions}</div> : null}
    </div>
  );
}

export function SectionHead({
  title,
  index,
  action,
  className,
}: {
  title: ReactNode;
  index?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("section-head", className)}>
      <h2 className="section-title">
        {index ? <span className="idx">{index}</span> : null}
        {title}
      </h2>
      {action}
    </div>
  );
}
