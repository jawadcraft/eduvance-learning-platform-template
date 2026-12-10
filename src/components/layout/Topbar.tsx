"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, CheckCheck, ChevronRight, Menu, Search } from "lucide-react";
import type { Role } from "@/types";
import { useDismiss } from "@/hooks/useDismiss";
import { useAppStore } from "@/store/useAppStore";
import { notifications } from "@/data/notifications";
import { courseById, courseBySlug } from "@/data/courses";
import { instructorBySlug } from "@/data/instructors";
import { blogBySlug } from "@/data/blog";
import { workspaceByRole } from "@/lib/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ProfileMenu } from "@/components/layout/ProfileMenu";
import { profileByRole } from "@/components/layout/Sidebar";

const segmentLabels: Record<string, string> = {
  dashboard: "Dashboard",
  courses: "Courses",
  learn: "Learning",
  assignments: "Assignments",
  quizzes: "Quizzes & exams",
  grades: "Grades",
  certificates: "Certificates",
  calendar: "Calendar",
  bookmarks: "Bookmarks",
  notes: "Notes",
  history: "Learning history",
  wishlist: "Wishlist",
  discover: "Discover",
  profile: "Profile",
  settings: "Settings",
  students: "Students",
  analytics: "Analytics",
  earnings: "Earnings",
  reviews: "Reviews",
  announcements: "Announcements",
  messages: "Messages",
  "live-classes": "Live classes",
  users: "Users",
  categories: "Categories",
  enrollments: "Enrollments",
  payments: "Payments",
  reports: "Reports",
  content: "Content",
  roles: "Roles & permissions",
  support: "Support",
  create: "Create",
  edit: "Edit",
};

function useBreadcrumbs(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href: string }[] = [];
  let href = "";
  for (const segment of segments) {
    href += `/${segment}`;
    let label = segmentLabels[segment] ?? segment.replace(/-/g, " ");
    if (segment.startsWith("crs-")) {
      const course = courseById(segment);
      if (course) label = course.title;
    } else if (segment.startsWith("qz-")) {
      label = "Assessment";
    } else if (!(segment in segmentLabels)) {
      const course = courseBySlug(segment);
      const instructor = instructorBySlug(segment);
      const post = blogBySlug(segment);
      if (course) label = course.title;
      else if (instructor) label = instructor.name;
      else if (post) label = post.title;
      else label = label.charAt(0).toUpperCase() + label.slice(1);
    }
    crumbs.push({ label, href });
  }
  return crumbs;
}

function NotificationMenu({ role }: { role: Role }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(ref, () => setOpen(false), open);
  const router = useRouter();
  const readIds = useAppStore((state) => state.readNotificationIds);
  const markRead = useAppStore((state) => state.markNotificationRead);
  const markAll = useAppStore((state) => state.markAllNotificationsRead);
  const unread = notifications.filter((item) => !item.read && !readIds.includes(item.id)).length;

  return (
    <div className="popover-anchor" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
      >
        <Bell aria-hidden="true" />
        {unread ? <span className="dot" /> : null}
      </button>
      {open ? (
        <div className="popover notif-popover" role="dialog" aria-label="Notifications">
          <div className="notif-head">
            <strong>Notifications</strong>
            <button type="button" onClick={() => markAll(notifications.map((item) => item.id))} disabled={!unread}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <CheckCheck size={12} aria-hidden="true" /> Mark all read
              </span>
            </button>
          </div>
          <div className="notif-list">
            {notifications.map((item) => {
              const isUnread = !item.read && !readIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`notif-item${isUnread ? " is-unread" : ""}`}
                  onClick={() => {
                    markRead(item.id);
                    setOpen(false);
                    if (item.href) router.push(item.href);
                  }}
                >
                  <span className="notif-glyph" data-kind={item.kind}>
                    <Bell aria-hidden="true" />
                  </span>
                  <span className="notif-body">
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                    <time>{item.time}</time>
                  </span>
                  {isUnread ? <span className="notif-unread-dot" aria-label="Unread" /> : null}
                </button>
              );
            })}
          </div>
          <div className="notif-foot">
            <Link href={`/${role}/settings`} onClick={() => setOpen(false)}>
              Manage notification preferences
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function Topbar({
  role,
  onOpenMobile,
  onOpenCommand,
}: {
  role: Role;
  onOpenMobile: () => void;
  onOpenCommand: () => void;
}) {
  const pathname = usePathname();
  const crumbs = useBreadcrumbs(pathname);
  const config = workspaceByRole[role];
  const profile = profileByRole[role];

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button type="button" className="icon-btn mobile-menu-btn" onClick={onOpenMobile} aria-label="Open navigation">
          <Menu aria-hidden="true" />
        </button>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href={config.home}>{config.name}</Link>
          {crumbs.slice(1).map((crumb, index, rest) => (
            <span key={crumb.href} style={{ display: "inline-flex", alignItems: "center", gap: 6, minWidth: 0 }}>
              <ChevronRight className="sep" size={12} aria-hidden="true" />
              {index === rest.length - 1 ? (
                <span className="current" aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <Link href={crumb.href} className="crumb-parent">
                  {crumb.label}
                </Link>
              )}
            </span>
          ))}
        </nav>
        <button type="button" className="search-trigger" onClick={onOpenCommand} aria-label="Search the platform">
          <Search aria-hidden="true" />
          <span>Search courses, lessons, people…</span>
          <span className="shortcut">
            <span className="kbd">⌘</span>
            <span className="kbd">K</span>
          </span>
        </button>
      </div>
      <div className="topbar-right">
        <ThemeToggle />
        <NotificationMenu role={role} />
        <ProfileMenu role={role} initials={profile.initials} accent={profile.accent} name={profile.name} />
      </div>
    </header>
  );
}
