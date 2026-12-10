"use client";

import { ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Accessible sortable table header. Renders the whole <th>. */
export function SortHeader({
  label,
  sortKey,
  activeKey,
  dir,
  onSort,
  align,
}: {
  label: string;
  sortKey: string;
  activeKey: string;
  dir: "asc" | "desc";
  onSort: (key: string) => void;
  align?: "left" | "right";
}) {
  const active = activeKey === sortKey;
  return (
    <th aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"} style={align ? { textAlign: align } : undefined}>
      <button type="button" className={cn("th-sort", active && "is-active")} onClick={() => onSort(sortKey)}>
        {label}
        <ArrowUpDown aria-hidden="true" />
      </button>
    </th>
  );
}

/** Compact numbered pagination used by the admin tables. */
export function AdminPagination({
  page,
  pageCount,
  onPage,
}: {
  page: number;
  pageCount: number;
  onPage: (page: number) => void;
}) {
  if (pageCount <= 1) return null;
  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" onClick={() => onPage(page - 1)} disabled={page <= 1} aria-label="Previous page">
        <ChevronLeft aria-hidden="true" />
      </button>
      {Array.from({ length: pageCount }).map((_, index) => (
        <button
          key={index}
          type="button"
          aria-current={index + 1 === page ? "page" : undefined}
          onClick={() => onPage(index + 1)}
        >
          {index + 1}
        </button>
      ))}
      <button type="button" onClick={() => onPage(page + 1)} disabled={page >= pageCount} aria-label="Next page">
        <ChevronRight aria-hidden="true" />
      </button>
    </nav>
  );
}
