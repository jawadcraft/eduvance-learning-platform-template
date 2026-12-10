"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Play, Search, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Role } from "@/types";
import { courses } from "@/data/courses";
import { coursesByInstructor } from "@/data/courses";
import { students } from "@/data/students";
import { workspaceByRole } from "@/lib/navigation";
import { useAppStore } from "@/store/useAppStore";

interface Entry {
  id: string;
  group: string;
  title: string;
  subtitle?: string;
  href?: string;
  icon: LucideIcon;
  term?: string;
}

export function CommandPalette({ open, onClose, role }: { open: boolean; onClose: () => void; role: Role }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const enrolledCourseIds = useAppStore((state) => state.enrolledCourseIds);
  const recentSearches = useAppStore((state) => state.recentSearches);
  const pushSearch = useAppStore((state) => state.pushSearch);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  const entries = useMemo<Entry[]>(() => {
    if (!open) return [];
    const config = workspaceByRole[role];
    const list: Entry[] = [];

    config.sections.forEach((section) => {
      section.items.forEach((item) => {
        list.push({
          id: `page-${item.href}`,
          group: "Pages",
          title: item.label,
          subtitle: `${config.name} · ${section.label}`,
          href: item.href,
          icon: item.icon,
        });
      });
    });

    const scopedCourses = role === "instructor" ? coursesByInstructor("ins-1") : courses;
    scopedCourses.slice(0, 12).forEach((course) => {
      list.push({
        id: `course-${course.id}`,
        group: "Courses",
        title: course.title,
        subtitle: `${course.category} · ${course.level}`,
        href:
          role === "student"
            ? `/student/courses/${course.id}`
            : role === "instructor"
              ? `/instructor/courses/${course.id}/edit`
              : `/admin/courses`,
        icon: BookOpen,
      });
    });

    if (role === "student") {
      courses
        .filter((course) => enrolledCourseIds.includes(course.id))
        .forEach((course) => {
          course.modules.forEach((module) => {
            module.lessons.slice(0, 2).forEach((lesson) => {
              list.push({
                id: `lesson-${lesson.id}`,
                group: "Lessons",
                title: lesson.title,
                subtitle: `${course.title} · ${module.title}`,
                href: `/student/learn/${course.id}`,
                icon: Play,
              });
            });
          });
        });
    }

    if (role === "instructor" || role === "admin") {
      students.slice(0, 10).forEach((student) => {
        list.push({
          id: `student-${student.id}`,
          group: "People",
          title: student.name,
          subtitle: `${student.plan} plan · ${student.country}`,
          href: role === "instructor" ? "/instructor/students" : "/admin/users",
          icon: Users,
        });
      });
    }

    return list;
  }, [open, role, enrolledCourseIds]);

  const recentEntries = useMemo<Entry[]>(
    () =>
      recentSearches.map((term) => ({
        id: `recent-${term}`,
        group: "Recent searches",
        title: term,
        icon: Search,
        term,
      })),
    [recentSearches],
  );

  const results = useMemo<Entry[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return entries;
    return entries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(trimmed) ||
        entry.subtitle?.toLowerCase().includes(trimmed) ||
        entry.group.toLowerCase().includes(trimmed),
    );
  }, [entries, query]);

  const shown = query.trim() ? results : recentEntries;

  const groups = useMemo(() => {
    const map = new Map<string, Entry[]>();
    shown.forEach((entry) => {
      const list = map.get(entry.group) ?? [];
      list.push(entry);
      map.set(entry.group, list);
    });
    return Array.from(map.entries()).map(([label, items]) => ({ label, items: items.slice(0, 8) }));
  }, [shown]);

  const flat = useMemo(() => groups.flatMap((group) => group.items), [groups]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    const element = listRef.current?.querySelector(`[data-index="${active}"]`);
    element?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const choose = (entry?: Entry) => {
    if (!entry) return;
    if (entry.term) {
      setQuery(entry.term);
      return;
    }
    if (query.trim()) pushSearch(query.trim());
    if (entry.href) router.push(entry.href);
    onClose();
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, flat.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(flat[active]);
    }
  };

  let runningIndex = -1;

  return (
    <div
      className="command-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="command" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="command-input-row">
          <Search aria-hidden="true" />
          <input
            ref={inputRef}
            className="command-input"
            placeholder="Search courses, lessons, people, pages…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            aria-label="Search"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-results"
            aria-activedescendant={flat[active] ? `cmd-${flat[active].id}` : undefined}
          />
          <span className="kbd">Esc</span>
        </div>
        <div className="command-results" id="command-results" role="listbox" ref={listRef}>
          {groups.length === 0 ? (
            <div className="command-empty">
              <p style={{ fontWeight: 600, color: "var(--ink)" }}>No results for “{query}”</p>
              <p style={{ marginTop: 4 }}>Try a course name, a lesson, or a person.</p>
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.label}>
                <p className="command-group-label">{group.label}</p>
                {group.items.map((entry) => {
                  runningIndex += 1;
                  const index = runningIndex;
                  const Icon = entry.icon;
                  return (
                    <button
                      key={entry.id}
                      id={`cmd-${entry.id}`}
                      data-index={index}
                      type="button"
                      role="option"
                      aria-selected={active === index}
                      className={`command-item${active === index ? " is-active" : ""}`}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => choose(entry)}
                    >
                      <span className="ci-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="ci-text">
                        <strong>{entry.title}</strong>
                        {entry.subtitle ? <span>{entry.subtitle}</span> : null}
                      </span>
                      <ArrowRight className="ci-kbd" size={13} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
        <div className="command-foot" aria-hidden="true">
          <span>
            <span className="kbd">↑</span>
            <span className="kbd">↓</span> navigate
          </span>
          <span>
            <span className="kbd">↵</span> open
          </span>
          <span>
            <span className="kbd">esc</span> close
          </span>
        </div>
      </div>
    </div>
  );
}
