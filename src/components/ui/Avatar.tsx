import { cn, initialsOf } from "@/lib/utils";
import type { CSSProperties } from "react";

type AvatarSize = "sm" | "md" | "lg" | "xl";

interface AvatarProps {
  name?: string;
  initials?: string;
  accent?: string;
  size?: AvatarSize;
  square?: boolean;
  className?: string;
}

export function Avatar({ name = "", initials, accent, size = "md", square, className }: AvatarProps) {
  const style = accent ? ({ "--avatar-accent": accent } as CSSProperties) : undefined;
  return (
    <span
      className={cn("avatar", size !== "md" && `avatar-${size}`, square && "avatar-sq", className)}
      style={style}
      aria-hidden="true"
    >
      {initials ?? initialsOf(name)}
    </span>
  );
}
