"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Bookmark, BookOpen, Play, Search } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { courses } from "@/data/courses";
import { computeCourseProgress } from "@/hooks/useCourseProgress";
import { Tabs } from "@/components/ui/Tabs";
import { CourseCover } from "@/components/courses/CourseCover";
import { EmptyState } from "@/components/ui/Feedback";
import { PageHeader } from "@/components/ui/PageHeader";

export default function StudentCoursesPage() {
  const enrolledIds = useAppStore((state) => state.enrolledCourseIds);
  const completedIds = useAppStore((state) => state.completedLessonIds);
  const bookmarkedIds = useAppStore((state) => state.bookmarkedCourseIds);
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const enrolledEntries = useMemo(
    () =>
      courses
        .filter((course) => enrolledIds.includes(course.id))
        .map((course) => ({ course, ...computeCourseProgress(course, completedIds) })),
    [enrolledIds, completedIds],
  );

  const savedEntries = useMemo(
    () =>
      courses
        .filter((course) => bookmarkedIds.includes(course.id))
        .map((course) => ({ course, ...computeCourseProgress(course, completedIds) })),
    [bookmarkedIds, completedIds],
  );

  const activeCount = enrolledEntries.filter((entry) => entry.progress < 100).length;
  const completedCount = enrolledEntries.filter((entry) => entry.progress === 100).length;

  const base = tab === "saved" ? savedEntries : enrolledEntries;
  const filteredByTab =
    tab === "saved" ? base : tab === "active" ? base.filter((entry) => entry.progress < 100) : tab === "completed" ? base.filter((entry) => entry.progress === 100) : base;

  const categoryOptions = Array.from(new Set(enrolledEntries.map((entry) => entry.course.category))).sort();

  const visible = filteredByTab.filter((entry) => {
    const matchesQuery =
      !query.trim() ||
      `${entry.course.title} ${entry.course.category} ${entry.course.tags.join(" ")}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());
    const matchesCategory = category === "all" || entry.course.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <>
      <PageHeader
        title="My courses"
        description="Everything you are enrolled in, saved, or have finished. Progress is shared across lessons and assessments."
        actions={
          <Link className="btn btn-primary" href="/student/discover">
            <BookOpen aria-hidden="true" /> Discover courses
          </Link>
        }
      />

      <div className="row-between" style={{ marginBottom: 16, gap: 12 }}>
        <div className="input-wrap" style={{ maxWidth: 320, flex: 1 }}>
          <Search aria-hidden="true" />
          <input
            className="input"
            type="search"
            placeholder="Search your courses…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search your courses"
          />
        </div>
        <select
          className="select"
          style={{ maxWidth: 180 }}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {categoryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <Tabs
        ariaLabel="Course groups"
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: enrolledEntries.length },
          { value: "active", label: "Active", count: activeCount },
          { value: "completed", label: "Completed", count: completedCount },
          { value: "saved", label: "Saved", count: savedEntries.length },
        ]}
      />

      <div style={{ paddingTop: 20 }}>
        {visible.length ? (
          <div className="my-course-grid">
            {visible.map(({ course, done, total, progress, next }) => (
              <article className="my-course-card" key={course.id}>
                <Link href={`/student/courses/${course.id}`} aria-label={`Open ${course.title}`}>
                  <CourseCover course={course} />
                </Link>
                <div className="my-course-body">
                  <div className="row-between">
                    <span className="badge badge-primary">{course.category}</span>
                    <span className="badge badge-neutral">{course.level}</span>
                  </div>
                  <h3 className="my-course-title">
                    <Link href={`/student/courses/${course.id}`}>{course.title}</Link>
                  </h3>
                  <div className="enrolled-progress">
                    <div className="progress">
                      <div className="progress-bar" style={{ width: `${progress}%` }} />
                    </div>
                    <span>{progress}%</span>
                  </div>
                  <p className="my-course-next">
                    {next ? (
                      <>Next: {next.title}</>
                    ) : (
                      <>Course complete · review at your own pace.</>
                    )}
                  </p>
                  <div className="row-between" style={{ marginTop: "auto" }}>
                    <span style={{ fontSize: 10, color: "var(--ink-3)" }}>
                      {done}/{total} lessons
                    </span>
                    <Link
                      className="btn btn-secondary btn-sm"
                      href={progress === 100 ? `/student/courses/${course.id}` : `/student/learn/${course.id}`}
                    >
                      {progress === 100 ? "Review" : "Continue"} <Play size={12} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card">
            <EmptyState
              icon={tab === "saved" ? <Bookmark /> : <BookOpen />}
              title={tab === "saved" ? "Nothing saved yet" : "No courses in this view"}
              description={
                tab === "saved"
                  ? "Bookmark a course from its detail page and it will wait here."
                  : "Adjust the filters, or find something new in the catalogue."
              }
              action={
                <Link className="btn btn-secondary" href="/student/discover">
                  Discover courses
                </Link>
              }
            />
          </div>
        )}
      </div>
    </>
  );
}
