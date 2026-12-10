"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Archive, Download, Eye, Pencil, Plus, RotateCcw, Search } from "lucide-react";
import { studioCourses, type StudioCourse } from "@/data/instructor-studio";
import { courseById } from "@/data/courses";
import { useToastStore } from "@/store/useToastStore";
import { downloadCsv, formatCurrency, formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CourseCover } from "@/components/courses/CourseCover";
import { Modal } from "@/components/ui/Overlays";

export default function InstructorCoursesPage() {
  const push = useToastStore((state) => state.push);
  const [rows, setRows] = useState<StudioCourse[]>(studioCourses);
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("updated");
  const [preview, setPreview] = useState<StudioCourse | null>(null);

  const visible = useMemo(() => {
    const filtered = rows.filter((course) => {
      const matchesTab =
        tab === "all" ||
        (tab === "published" && course.status === "published") ||
        (tab === "draft" && course.status === "draft") ||
        (tab === "pending" && course.status === "pending") ||
        (tab === "archived" && course.status === "archived");
      const matchesQuery = !query.trim() || course.title.toLowerCase().includes(query.trim().toLowerCase());
      return matchesTab && matchesQuery;
    });
    return [...filtered].sort((a, b) => {
      if (sort === "students") return b.students - a.students;
      if (sort === "revenue") return b.revenue - a.revenue;
      if (sort === "title") return a.title.localeCompare(b.title);
      return b.updated.localeCompare(a.updated);
    });
  }, [rows, tab, query, sort]);

  const totalRevenue = rows.reduce((total, course) => total + course.revenue, 0);
  const totalStudents = rows.reduce((total, course) => total + course.students, 0);

  const archive = (course: StudioCourse) => {
    const wasArchived = course.status === "archived";
    setRows((current) =>
      current.map((item) =>
        item.id === course.id ? { ...item, status: wasArchived ? "draft" : "archived" } : item,
      ),
    );
    push({
      tone: "info",
      title: wasArchived ? "Course restored to drafts" : "Course archived",
      description: course.title,
    });
  };

  return (
    <>
      <PageHeader
        title="My courses"
        description="Everything you have published, drafted, or put away. One row per course, one place to act."
        actions={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                downloadCsv(
                  "eduvance-instructor-courses.csv",
                  rows.map((course) => ({
                    title: course.title,
                    status: course.status,
                    students: course.students,
                    rating: course.rating,
                    revenue: course.revenue,
                    completion: course.completion,
                    updated: course.updated,
                  })),
                )
              }
            >
              <Download aria-hidden="true" /> Export CSV
            </button>
            <Link className="btn btn-primary" href="/instructor/courses/create">
              <Plus aria-hidden="true" /> Create course
            </Link>
          </>
        }
      />

      <div className="summary-strip" style={{ marginBottom: 18 }}>
        <div>
          <span>Courses</span>
          <strong>{rows.length}</strong>
        </div>
        <div>
          <span>Students</span>
          <strong>{totalStudents.toLocaleString("en-US")}</strong>
        </div>
        <div>
          <span>Lifetime revenue</span>
          <strong>{formatCurrency(totalRevenue)}</strong>
        </div>
        <div>
          <span>Avg completion</span>
          <strong>80%</strong>
        </div>
      </div>

      <div className="row-between" style={{ marginBottom: 14, gap: 12 }}>
        <div className="input-wrap" style={{ maxWidth: 300, flex: 1 }}>
          <Search aria-hidden="true" />
          <input
            className="input"
            type="search"
            placeholder="Search your courses…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search courses"
          />
        </div>
        <select className="select" style={{ maxWidth: 190 }} value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort courses">
          <option value="updated">Recently updated</option>
          <option value="students">Most students</option>
          <option value="revenue">Highest revenue</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>

      <Tabs
        ariaLabel="Course status"
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: rows.length },
          { value: "published", label: "Published", count: rows.filter((course) => course.status === "published").length },
          { value: "draft", label: "Drafts", count: rows.filter((course) => course.status === "draft").length },
          { value: "pending", label: "In review", count: rows.filter((course) => course.status === "pending").length },
          { value: "archived", label: "Archived", count: rows.filter((course) => course.status === "archived").length },
        ]}
      />

      <div className="table-wrap" style={{ marginTop: 16 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Status</th>
              <th className="num">Students</th>
              <th className="num">Rating</th>
              <th className="num">Revenue</th>
              <th>Completion</th>
              <th>Updated</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {visible.map((course) => {
              const real = course.realCourseId ? courseById(course.realCourseId) : undefined;
              return (
                <tr key={course.id}>
                  <td>
                    <div className="cell-main">
                      {real ? (
                        <div style={{ width: 54, flex: "none" }}>
                          <CourseCover course={real} />
                        </div>
                      ) : (
                        <span className="studio-thumb" aria-hidden="true">
                          {course.title.charAt(0)}
                        </span>
                      )}
                      <div className="cell-title">
                        <strong>{course.title}</strong>
                        <span>
                          {course.category} · {course.lessons} lessons · {formatCurrency(course.price)}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <StatusBadge status={course.status} />
                  </td>
                  <td className="num">{course.students.toLocaleString("en-US")}</td>
                  <td className="num">{course.rating ? course.rating.toFixed(1) : "–"}</td>
                  <td className="num">{formatCurrency(course.revenue)}</td>
                  <td style={{ minWidth: 120 }}>
                    {course.status === "published" ? (
                      <div className="mini-progress">
                        <div className="progress">
                          <div className="progress-bar" style={{ width: `${course.completion}%` }} />
                        </div>
                        <span style={{ fontSize: 10, color: "var(--ink-3)" }}>{course.completion}%</span>
                      </div>
                    ) : (
                      <span style={{ fontSize: 10, color: "var(--ink-3)" }}>Not published</span>
                    )}
                  </td>
                  <td style={{ whiteSpace: "nowrap", fontSize: 11 }}>{formatDate(course.updated)}</td>
                  <td>
                    <div className="actions">
                      <button type="button" className="btn-icon btn-icon-sm" onClick={() => setPreview(course)} aria-label={`Preview ${course.title}`} title="Preview">
                        <Eye aria-hidden="true" />
                      </button>
                      {real ? (
                        <Link className="btn-icon btn-icon-sm" href={`/instructor/courses/${real.id}/edit`} aria-label={`Edit ${course.title}`} title="Edit curriculum">
                          <Pencil aria-hidden="true" />
                        </Link>
                      ) : (
                        <Link className="btn-icon btn-icon-sm" href="/instructor/courses/create" aria-label={`Continue ${course.title} in the wizard`} title="Continue in wizard">
                          <Pencil aria-hidden="true" />
                        </Link>
                      )}
                      <button
                        type="button"
                        className="btn-icon btn-icon-sm"
                        onClick={() => archive(course)}
                        aria-label={course.status === "archived" ? `Restore ${course.title}` : `Archive ${course.title}`}
                        title={course.status === "archived" ? "Restore" : "Archive"}
                      >
                        {course.status === "archived" ? <RotateCcw aria-hidden="true" /> : <Archive aria-hidden="true" />}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {visible.length === 0 ? (
          <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--ink-2)" }}>
            No courses in this view.{" "}
            <button type="button" onClick={() => { setTab("all"); setQuery(""); }} style={{ color: "var(--primary)" }}>
              Clear filters
            </button>
          </div>
        ) : null}
      </div>

      <Modal
        open={Boolean(preview)}
        onClose={() => setPreview(null)}
        title={preview?.title ?? "Course preview"}
        description="A quick look at the course record."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setPreview(null)}>
              Close
            </button>
            {preview?.realCourseId ? (
              <Link className="btn btn-primary" href={`/instructor/courses/${preview.realCourseId}/edit`}>
                <Pencil aria-hidden="true" /> Edit curriculum
              </Link>
            ) : (
              <Link className="btn btn-primary" href="/instructor/courses/create">
                Continue in wizard
              </Link>
            )}
          </>
        }
      >
        {preview ? (
          <div className="stack">
            <div className="row-between">
              <StatusBadge status={preview.status} />
              <span style={{ fontSize: 11, color: "var(--ink-3)" }}>Updated {formatDate(preview.updated)}</span>
            </div>
            <div className="summary-strip" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              <div>
                <span>Students</span>
                <strong>{preview.students.toLocaleString("en-US")}</strong>
              </div>
              <div>
                <span>Revenue</span>
                <strong>{formatCurrency(preview.revenue)}</strong>
              </div>
              <div>
                <span>Lessons</span>
                <strong>{preview.lessons}</strong>
              </div>
            </div>
            <p style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6 }}>
              {preview.status === "published"
                ? "This course is live in the public catalogue. Changes to published lessons should be announced to enrolled students."
                : "This course is not public yet. Finish the wizard to submit it for review, then publish."}
            </p>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
