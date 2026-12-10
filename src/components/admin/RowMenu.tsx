"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useDismiss } from "@/hooks/useDismiss";
import { cn } from "@/lib/utils";

export interface RowAction {
  label: string;
  icon?: LucideIcon;
  onSelect: () => void;
  danger?: boolean;
  separatorBefore?: boolean;
}

interface MenuPosition {
  top: number;
  left: number;
  openUp: boolean;
}

/**
 * Ellipsis button that opens a contextual action menu.
 * The menu is fixed-positioned so it never gets clipped by a scrolling table.
 */
export function RowMenu({ actions, label = "Open row actions" }: { actions: RowAction[]; label?: string }) {
  const [position, setPosition] = useState<MenuPosition | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const open = position !== null;
  useDismiss(anchorRef, () => setPosition(null), open);

  useEffect(() => {
    if (!open) return;
    const close = () => setPosition(null);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const toggle = () => {
    if (open) {
      setPosition(null);
      return;
    }
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = 200;
    const estimatedHeight = Math.min(340, actions.length * 38 + 16);
    const openUp = rect.bottom + estimatedHeight + 12 > window.innerHeight;
    setPosition({
      top: openUp ? rect.top - 6 : rect.bottom + 6,
      left: Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8)),
      openUp,
    });
  };

  return (
    <div className="row-menu-anchor" ref={anchorRef}>
      <button
        ref={buttonRef}
        type="button"
        className="btn-icon btn-icon-sm"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={(event) => {
          event.stopPropagation();
          toggle();
        }}
      >
        <MoreHorizontal aria-hidden="true" />
      </button>
      {position ? (
        <div
          className="row-menu-fixed"
          style={{
            top: position.top,
            left: position.left,
            transform: position.openUp ? "translateY(-100%)" : undefined,
          }}
        >
          <div className="menu row-menu" role="menu">
            {actions.map((action) => (
              <Fragment key={action.label}>
                {action.separatorBefore ? <div className="menu-sep" /> : null}
                <button
                  type="button"
                  role="menuitem"
                  className={cn("menu-item", action.danger && "is-danger")}
                  onClick={(event) => {
                    event.stopPropagation();
                    setPosition(null);
                    action.onSelect();
                  }}
                >
                  {action.icon ? <action.icon aria-hidden="true" /> : null}
                  {action.label}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
