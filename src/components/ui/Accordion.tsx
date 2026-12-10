"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";

export interface AccordionItem {
  id?: string;
  title: ReactNode;
  content: ReactNode;
}

export function Accordion({ items, defaultOpen = 0 }: { items: AccordionItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className="accordion-item" key={item.id ?? index}>
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span>{item.title}</span>
              <span className="accordion-icon" aria-hidden="true">
                <Plus />
              </span>
            </button>
            <div className="accordion-panel" data-open={isOpen} aria-hidden={!isOpen} inert={!isOpen ? true : undefined}>
              <div className="accordion-panel-inner">
                <div>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
