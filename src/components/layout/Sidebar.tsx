"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronsUpDown,
  GraduationCap,
  Home,
  PanelLeftClose,
  PanelLeftOpen,
  Presentation,
  ShieldCheck,
  X,
} from "lucide-react";
import type { Role } from "@/types";
import { allWorkspaces, type WorkspaceConfig } from "@/lib/navigation";
import { cn, formatCurrency } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { useDismiss } from "@/hooks/useDismiss";

export const profileByRole: Record<Role, { name: string; sub: string; initials: string; accent: string }> = {
  student: { name: "Ayesha Khan", sub: "Student · Plus plan", initials: "AK", accent: "#235C46" },
  instructor: { name: "Zara Siddiqui", sub: "Instructor · Creator", initials: "ZS", accent: "#235C46" },
  admin: { name: "Usman Chaudhry", sub: "Platform administrator", initials: "UC", accent: "#8F6418" },
};

const workspaceGlyphs = { student: GraduationCap, instructor: Presentation, admin: ShieldCheck };

function activeHrefFor(pathname: string, config: WorkspaceConfig): string | undefined {
  const hrefs = config.sections.flatMap((section) => section.items.map((item) => item.href));
  const normalized = pathname.startsWith("/student/learn")
    ? "/student/courses"
    : pathname.startsWith("/student/messages")
      ? "/student/profile"
      : pathname;
  return hrefs
    .filter((href) => normalized === href || normalized.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];
}

function WorkspaceSwitch({ config, collapsed }: { config: WorkspaceConfig; collapsed: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(ref, () => setOpen(false), open);
  const Glyph = workspaceGlyphs[config.role];

  if (collapsed) {
    return (
      <Link href={config.home} className="workspace-switch" title={config.name} aria-label={config.name}>
        <span className="workspace-glyph" aria-hidden="true">
          <Glyph />
        </span>
      </Link>
    );
  }

  return (
    <div className="workspace-switch-wrap" ref={ref}>
      <button
        type="button"
        className="workspace-switch"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
        title={collapsed ? config.name : undefined}
      >
        <span className="workspace-glyph" aria-hidden="true">
          <Glyph />
        </span>
        <span className="workspace-text">
          <strong>{config.name}</strong>
          <span>{config.sub}</span>
        </span>
        <ChevronsUpDown className="chev" aria-hidden="true" />
      </button>
      {open ? (
        <div className="menu workspace-menu" role="menu">
          <p className="menu-label">Switch workspace</p>
          {allWorkspaces.map((workspace) => {
            const Icon = workspaceGlyphs[workspace.role];
            return (
              <Link
                key={workspace.role}
                href={workspace.home}
                className="menu-item"
                role="menuitem"
                onClick={() => setOpen(false)}
              >
                <Icon aria-hidden="true" />
                {workspace.name}
                {workspace.role === config.role ? <span className="shortcut">Current</span> : null}
              </Link>
            );
          })}
          <div className="menu-sep" />
          <Link href="/" className="menu-item" role="menuitem" onClick={() => setOpen(false)}>
            <Home aria-hidden="true" />
            Public site
            <ArrowUpRight className="shortcut" aria-hidden="true" style={{ width: 13, height: 13 }} />
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function SidebarInner({
  config,
  collapsed = false,
  mobile = false,
  onNavigate,
  onCloseMobile,
  onToggleCollapsed,
}: {
  config: WorkspaceConfig;
  collapsed?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
  onCloseMobile?: () => void;
  onToggleCollapsed?: () => void;
}) {
  const pathname = usePathname();
  const activeHref = activeHrefFor(pathname, config);
  const profile = profileByRole[config.role];

  return (
    <>
      <div className="sidebar-head">
        <Link href="/" className="brand" onClick={onNavigate} aria-label="EDUVANCE home">
          <span className="brand-mark" aria-hidden="true">
            <span>E</span>
          </span>
          <span>
            <span className="brand-word">EDUVANCE</span>
            <span className="brand-sub">Learning platform</span>
          </span>
        </Link>
        {mobile ? (
          <button type="button" className="collapse-btn" onClick={onCloseMobile} aria-label="Close navigation">
            <X aria-hidden="true" />
          </button>
        ) : onToggleCollapsed ? (
          <button
            type="button"
            className="collapse-btn"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen aria-hidden="true" /> : <PanelLeftClose aria-hidden="true" />}
          </button>
        ) : null}
      </div>

      <div className="sidebar-scroll">
        <WorkspaceSwitch config={config} collapsed={collapsed} />

        {config.sections.map((section) => (
          <nav className="nav-group" key={section.label} aria-label={section.label}>
            <span className="nav-label">{section.label}</span>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === activeHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn("nav-item", isActive && "is-active")}
                  aria-current={isActive ? "page" : undefined}
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
                  {item.dot ? <span className="nav-dot" aria-label="Unread messages" /> : null}
                </Link>
              );
            })}
          </nav>
        ))}
      </div>

      <div className="sidebar-foot">
        <div className="sidebar-card">
          {config.role === "student" ? (
            <>
              <strong>EDUVANCE Plus</strong>
              <p>Unlimited learning paths and offline lessons.</p>
              <Link href="/pricing" className="btn btn-primary btn-sm" onClick={onNavigate}>
                Explore plans
              </Link>
            </>
          ) : null}
          {config.role === "instructor" ? (
            <>
              <strong>Next payout · Dec 15</strong>
              <p>{formatCurrency(4280)} estimated from 312 enrollments.</p>
              <Link href="/instructor/earnings" className="btn btn-secondary btn-sm" onClick={onNavigate}>
                View earnings
              </Link>
            </>
          ) : null}
          {config.role === "admin" ? (
            <>
              <strong>Platform status</strong>
              <p>All systems nominal · 99.98% uptime this month.</p>
              <Link href="/admin/settings" className="btn btn-secondary btn-sm" onClick={onNavigate}>
                Open settings
              </Link>
            </>
          ) : null}
        </div>
        <Link className="sidebar-user" href={`/${config.role}/profile`} onClick={onNavigate}>
          <Avatar name={profile.name} initials={profile.initials} accent={profile.accent} size="sm" />
          <span className="who">
            <strong>{profile.name}</strong>
            <span>{profile.sub}</span>
          </span>
          <ChevronsUpDown className="more" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

export function Sidebar({
  config,
  collapsed,
  onToggleCollapsed,
}: {
  config: WorkspaceConfig;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}) {
  return (
    <aside className={cn("sidebar", collapsed && "is-collapsed")} aria-label={`${config.name} navigation`}>
      <SidebarInner config={config} collapsed={collapsed} onToggleCollapsed={onToggleCollapsed} />
    </aside>
  );
}

export function MobileSidebar({
  config,
  open,
  onClose,
}: {
  config: WorkspaceConfig;
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <>
      <div className="mobile-drawer-overlay" onClick={onClose} />
      <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label={`${config.name} navigation`}>
        <SidebarInner config={config} mobile onNavigate={onClose} onCloseMobile={onClose} />
      </div>
    </>
  );
}
