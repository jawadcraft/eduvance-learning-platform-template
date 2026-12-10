"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { Role } from "@/types";
import { workspaceByRole } from "@/lib/navigation";
import { Sidebar, MobileSidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { CommandPalette } from "@/components/layout/CommandPalette";

export function AppShell({ role, children }: { role: Role; children: ReactNode }) {
  const config = workspaceByRole[role];
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem("eduvance-sidebar") === "1");
    } catch {
      // storage unavailable · keep expanded
    }
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((value) => {
      const next = !value;
      try {
        localStorage.setItem("eduvance-sidebar", next ? "1" : "0");
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="app-shell" data-role={role}>
      <Sidebar config={config} collapsed={collapsed} onToggleCollapsed={toggleCollapsed} />
      <div className="app-main">
        <Topbar role={role} onOpenMobile={() => setMobileOpen(true)} onOpenCommand={() => setCommandOpen(true)} />
        <main id="main" className="app-content">
          {children}
        </main>
      </div>
      <MobileSidebar config={config} open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} role={role} />
    </div>
  );
}
