"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  BookOpen,
  Check,
  Download,
  Eye,
  RotateCcw,
  Search,
  ShieldCheck,
  Star,
  Undo2,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Avatar } from "@/components/ui/Avatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";
import { Drawer, Modal } from "@/components/ui/Overlays";
import { RowMenu } from "@/components/admin/RowMenu";
import { downloadCsv, formatCurrency, formatDate, relativeDay } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { instructorById } from "@/data/instructors";
import { courseById } from "@/data/courses";
import {
  initialModerationEntries,
  type ModerationEntry,
  type ModerationStatus,
} from "@/features/admin/data";

type CourseTab = "all" | ModerationStatus;

const statusRank: Record<ModerationStatus, number> = { pending: 0, draft: 1, rejected: 2, published: 3 };

export default function AdminCoursesPage() {
  const push = useToastStore((state) => state.push);
  const [entries, setEntries] = useState<ModerationEntry[]>(() => initialModerationEntries);
  const [tab, setTab] = useState<CourseTab>("all");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectError, setRejectError] = useState("");
  const [policyOpen, setPolicyOpen] = useState(false);

  const counts = useMemo(
    () => ({
      all: entries.length,
      pending: entries.filter((entry) => entry.status === "pending").length,
      published: entries.filter((entry) => entry.status === "published").length,
      draft: entries.filter((entry) => entry.status === "draft").length,
      rejected: entries.filter((entry) => entry.status === "rejected").length,
    }),
    [entries],
  );

  const categories = useMemo(
    () => Array.from(new Set(entries.map((entry) => entry.category))).sort((a, b) => a.localeCompare(b)),
    [entries],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries
      .filter(
        (entry) =>
          (tab === "all" || entry.status === tab) &&
          (category === "all" || entry.category === category) &&
          (!q ||
            [entry.title, entry.category, instructorById(entry.instructorId).name].some((value) =>
              value.toLowerCase().includes(q),
            )),
      )
      .sort((a, b) => {
        if (tab === "all" && statusRank[a.status] !== statusRank[b.status]) {
          return statusRank[a.status] - statusRank[b.status];
        }
        return b.submittedAt.localeCompare(a.submittedAt);
      });
  }, [entries, tab, category, query]);

  const selected = entries.find((entry) => entry.id === selectedId) ?? null;
  const rejectTarget = entries.find((entry) => entry.id === rejectId) ?? null;

  const updateStatus = (id: string, status: ModerationStatus, note?: string) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, status, note: note ?? entry.note, updatedAt: "2026-12-10", reviewer: "Mehwish Baig" }
          : entry,
      ),
    );
  };

  const publish = (entry: ModerationEntry) => {
    updateStatus(entry.id, "published");
    push({
      title: entry.status === "pending" ? "Course approved" : "Course published",
      description: `“${entry.title}” is now live in the catalogue.`,
      tone: "success",
    });
  };

  const unpublish = (entry: ModerationEntry) => {
    updateStatus(entry.id, "draft");
    push({ title: "Course unpublished", description: `“${entry.title}” is hidden from the catalogue.`, tone: "warning" });
  };

  const reopen = (entry: ModerationEntry) => {
    updateStatus(entry.id, "pending", "");
    push({ title: "Back in review", description: `“${entry.title}” rejoined the approval queue.`, tone: "info" });
  };

  const openReject = (entry: ModerationEntry) => {
    setRejectId(entry.id);
    setRejectReason("");
    setRejectError("");
  };

  const confirmReject = () => {
    if (!rejectTarget) return;
    if (rejectReason.trim().length < 10) {
      setRejectError("Give the instructor at least a sentence of context.");
      return;
    }
    updateStatus(rejectTarget.id, "rejected", rejectReason.trim());
    push({
      title: "Submission rejected",
      description: `“${rejectTarget.title}” was returned to the instructor with notes.`,
      tone: "warning",
    });
    setRejectId(null);
    setRejectReason("");
  };

  const exportCsv = () => {
    downloadCsv(
      "eduvance-course-moderation.csv",
      filtered.map((entry) => ({
        Course: entry.title,
        Instructor: instructorById(entry.instructorId).name,
        Category: entry.category,
        Level: entry.level,
        Status: entry.status,
        Price: entry.price,
        Lessons: entry.lessons,
        Submitted: entry.submittedAt,
        Updated: entry.updatedAt,
        Note: entry.note ?? "",
      })),
    );
    push({ title: "Queue exported", description: `${filtered.length} course records downloaded.`, tone: "success" });
  };

  const copyCourseLink = async (entry: ModerationEntry) => {
    const course = entry.courseId ? courseById(entry.courseId) : undefined;
    if (!course) {
      push({ title: "No public page yet", description: "This submission has not been published.", tone: "info" });
      return;
    }
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/courses/${course.slug}`);
      push({ title: "Course link copied", description: course.title, tone: "success" });
    } catch {
      push({ title: "Could not copy", description: "Clipboard access was blocked by the browser.", tone: "danger" });
    }
  };

  const drawerCourse = selected?.courseId ? courseById(selected.courseId) : undefined;

  return (
    <>
      <PageHeader
        title="Courses"
        aside={counts.pending ? <span className="badge badge-warning">{counts.pending} awaiting review</span> : null}
        description="Approval queue, catalogue health, and moderation decisions. Median decision time is 1.8 days."
        actions={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setPolicyOpen(true)}>
              <ShieldCheck aria-hidden="true" /> Moderation policy
            </button>
            <button type="button" className="btn btn-secondary" onClick={exportCsv} disabled={!filtered.length}>
              <Download aria-hidden="true" /> Export
            </button>
          </>
        }
      />

      <div style={{ marginBottom: "var(--space-4)" }}>
        <Tabs
          ariaLabel="Course status"
          value={tab}
          onChange={(value) => setTab(value as CourseTab)}
          items={[
            { value: "all", label: "All courses", count: counts.all },
            { value: "pending", label: "Pending review", count: counts.pending },
            { value: "published", label: "Published", count: counts.published },
            { value: "draft", label: "Drafts", count: counts.draft },
            { value: "rejected", label: "Rejected", count: counts.rejected },
          ]}
        />
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <div className="group">
            <div className="input-wrap search">
              <Search aria-hidden="true" />
              <input
                className="input"
                type="search"
                placeholder="Search course or instructor…"
                aria-label="Search courses"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <select
              className="select"
              aria-label="Filter by category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="all">All categories</option>
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {query || category !== "all" ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
              >
                Reset
              </button>
            ) : null}
          </div>
          <span className="admin-meta">
            {counts.pending} pending · {counts.published} live · {counts.rejected} returned
          </span>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Instructor</th>
              <th>Status</th>
              <th className="num">Price</th>
              <th className="num">Students</th>
              <th>Submitted</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => {
              const instructor = instructorById(entry.instructorId);
              return (
                <tr key={entry.id}>
                  <td>
                    <div className="cell-main">
                      <span className="accent-tile" style={{ "--tile-accent": entry.accent } as CSSProperties} aria-hidden="true">
                        <BookOpen />
                      </span>
                      <span className="cell-title">
                        <strong>{entry.title}</strong>
                        <span>
                          {entry.category} · {entry.level}
                        </span>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      <Avatar name={instructor.name} initials={instructor.initials} accent={instructor.accent} size="sm" />
                      <span style={{ color: "var(--ink)" }}>{instructor.name}</span>
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={entry.status} />
                  </td>
                  <td className="num">{entry.price === 0 ? "Free" : formatCurrency(entry.price)}</td>
                  <td className="num">{entry.students ? entry.students.toLocaleString("en-US") : "–"}</td>
                  <td className="tabular">{formatDate(entry.submittedAt)}</td>
                  <td>
                    <div className="actions">
                      {entry.status === "pending" ? (
                        <>
                          <button
                            type="button"
                            className="btn-icon btn-icon-sm"
                            aria-label={`Approve ${entry.title}`}
                            onClick={() => publish(entry)}
                          >
                            <Check aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            className="btn-icon btn-icon-sm"
                            aria-label={`Reject ${entry.title}`}
                            onClick={() => openReject(entry)}
                          >
                            <X aria-hidden="true" />
                          </button>
                        </>
                      ) : null}
                      <RowMenu
                        label={`Actions for ${entry.title}`}
                        actions={[
                          { label: "View details", icon: Eye, onSelect: () => setSelectedId(entry.id) },
                          ...(entry.status === "pending"
                            ? [
                                { label: "Approve & publish", icon: Check, onSelect: () => publish(entry) },
                                { label: "Reject with notes", icon: X, onSelect: () => openReject(entry), danger: true },
                              ]
                            : []),
                          ...(entry.status === "published"
                            ? [
                                { label: "Copy course link", icon: Eye, onSelect: () => void copyCourseLink(entry) },
                                { label: "Unpublish", icon: Undo2, onSelect: () => unpublish(entry) },
                              ]
                            : []),
                          ...(entry.status === "draft" ? [{ label: "Publish course", icon: Check, onSelect: () => publish(entry) }] : []),
                          ...(entry.status === "rejected"
                            ? [{ label: "Reopen review", icon: RotateCcw, onSelect: () => reopen(entry) }]
                            : []),
                        ]}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
            {!filtered.length ? (
              <tr>
                <td colSpan={7}>
                  <EmptyState
                    icon={<BookOpen aria-hidden="true" />}
                    title="Nothing in this queue"
                    description="No courses match the current tab and filters. Try another status or clear the search."
                    action={
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setQuery("");
                          setCategory("all");
                          setTab("all");
                        }}
                      >
                        Show all courses
                      </button>
                    }
                  />
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>

        <div className="table-meta">
          <span>{filtered.length} course records in view</span>
          <span className="admin-meta">Sorted by review priority</span>
        </div>
      </div>

      {/* Course detail */}
      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title="Course details"
        footer={
          selected ? (
            <>
              {selected.status === "published" && drawerCourse ? (
                <Link className="btn btn-secondary" href={`/courses/${drawerCourse.slug}`}>
                  Public page
                </Link>
              ) : null}
              {selected.status === "pending" ? (
                <>
                  <button type="button" className="btn btn-danger-soft" onClick={() => openReject(selected)}>
                    Reject
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => publish(selected)}>
                    Approve & publish
                  </button>
                </>
              ) : null}
              {selected.status === "published" ? (
                <button type="button" className="btn btn-danger-soft" onClick={() => unpublish(selected)}>
                  Unpublish
                </button>
              ) : null}
              {selected.status === "draft" ? (
                <button type="button" className="btn btn-primary" onClick={() => publish(selected)}>
                  Publish course
                </button>
              ) : null}
              {selected.status === "rejected" ? (
                <button type="button" className="btn btn-primary" onClick={() => reopen(selected)}>
                  <RotateCcw aria-hidden="true" /> Reopen review
                </button>
              ) : null}
            </>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="drawer-profile">
              <span
                className="accent-tile accent-tile-lg"
                style={{ "--tile-accent": selected.accent } as CSSProperties}
                aria-hidden="true"
              >
                <BookOpen />
              </span>
              <div className="who">
                <strong>{selected.title}</strong>
                <span>
                  {selected.category} · {selected.level}
                </span>
                <div className="badge-row" style={{ marginTop: 6 }}>
                  <StatusBadge status={selected.status} />
                  <span className="badge badge-neutral">{selected.price === 0 ? "Free" : formatCurrency(selected.price)}</span>
                </div>
              </div>
            </div>

            <div className="panel" style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
              {(() => {
                const instructor = instructorById(selected.instructorId);
                return (
                  <>
                    <Avatar name={instructor.name} initials={instructor.initials} accent={instructor.accent} />
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--ink)" }}>{instructor.name}</p>
                      <p className="admin-meta">{instructor.title}</p>
                    </div>
                    <span className="rating-line" style={{ marginLeft: "auto" }}>
                      <Star aria-hidden="true" style={{ width: 12, height: 12, fill: "currentColor", color: "var(--warning)" }} />
                      <strong>{instructor.rating}</strong>
                    </span>
                  </>
                );
              })()}
            </div>

            <div className="course-facts" style={{ marginTop: "var(--space-4)" }}>
              <div className="course-fact">
                <span>Lessons</span>
                <strong>{selected.lessons}</strong>
              </div>
              <div className="course-fact">
                <span>Duration</span>
                <strong>{selected.durationHours}h</strong>
              </div>
              <div className="course-fact">
                <span>Students</span>
                <strong>{selected.students ? selected.students.toLocaleString("en-US") : "–"}</strong>
              </div>
              <div className="course-fact">
                <span>Submitted</span>
                <strong>{formatDate(selected.submittedAt)}</strong>
              </div>
            </div>

            <div className="drawer-section">
              <p className="drawer-section-title">Summary</p>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)", lineHeight: 1.6 }}>{selected.summary}</p>
              {drawerCourse ? (
                <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)", lineHeight: 1.6, marginTop: 8 }}>
                  {drawerCourse.description}
                </p>
              ) : null}
            </div>

            {drawerCourse ? (
              <div className="drawer-section">
                <p className="drawer-section-title">Tags</p>
                <div className="chip-row">
                  {drawerCourse.tags.map((tag) => (
                    <span key={tag} className="badge badge-neutral">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {selected.note ? (
              <div className="drawer-section">
                <p className="drawer-section-title">Reviewer note</p>
                <div className="panel" style={{ borderColor: "color-mix(in srgb, var(--danger) 26%, var(--border))" }}>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)", lineHeight: 1.6 }}>{selected.note}</p>
                  {selected.reviewer ? <p className="admin-meta" style={{ marginTop: 6 }}>— {selected.reviewer}</p> : null}
                </div>
              </div>
            ) : null}

            <div className="drawer-section">
              <p className="drawer-section-title">Moderation trail</p>
              <div className="timeline">
                <div className="timeline-item is-current">
                  <strong>{selected.status === "pending" ? "Awaiting a decision" : `Current status: ${selected.status}`}</strong>
                  <span>Updated {formatDate(selected.updatedAt)}</span>
                </div>
                <div className="timeline-item">
                  <strong>Entered review</strong>
                  <span>{formatDate(selected.submittedAt)} · {relativeDay(selected.submittedAt)}</span>
                </div>
                <div className="timeline-item">
                  <strong>Instructor submitted the course</strong>
                  <span>{instructorById(selected.instructorId).name}</span>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </Drawer>

      {/* Rejection */}
      <Modal
        open={Boolean(rejectTarget)}
        onClose={() => setRejectId(null)}
        title="Reject this submission"
        description={rejectTarget ? `“${rejectTarget.title}” goes back to the instructor with your notes.` : undefined}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setRejectId(null)}>
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={confirmReject}>
              Reject submission
            </button>
          </>
        }
      >
        <div className="field">
          <label className="label" htmlFor="reject-reason">
            Reviewer notes
          </label>
          <textarea
            id="reject-reason"
            className="textarea"
            value={rejectReason}
            onChange={(event) => {
              setRejectReason(event.target.value);
              setRejectError("");
            }}
            placeholder="Be specific: what needs to change before this can be published?"
            aria-invalid={Boolean(rejectError)}
          />
          {rejectError ? <p className="error-text">{rejectError}</p> : <p className="hint">These notes are sent to the instructor.</p>}
        </div>
        <div className="chip-row" style={{ marginTop: "var(--space-3)" }}>
          {["Outline is too thin", "Assessments missing", "Duplicate content", "Media quality", "Accessibility gaps"].map((chip) => (
            <button
              key={chip}
              type="button"
              className="chip"
              onClick={() =>
                setRejectReason((value) => (value.trim() ? `${value.trim()} ${chip}.` : `${chip}. `))
              }
            >
              {chip}
            </button>
          ))}
        </div>
      </Modal>

      {/* Policy */}
      <Modal
        open={policyOpen}
        onClose={() => setPolicyOpen(false)}
        title="Course moderation policy"
        description="The short version the review team works from."
        footer={
          <button type="button" className="btn btn-secondary" onClick={() => setPolicyOpen(false)}>
            Close
          </button>
        }
      >
        <div className="policy-list">
          <div>
            <strong>Completeness first</strong>
            <p>Every module needs at least one lesson and every stated objective needs an assessment that tests it.</p>
          </div>
          <div>
            <strong>Original material</strong>
            <p>Duplicate or rehosted content is rejected. Instructor-owned revisions are fine with a change note.</p>
          </div>
          <div>
            <strong>Accessible media</strong>
            <p>Videos need captions or a transcript. Downloadable files must be readable by a screen reader.</p>
          </div>
          <div>
            <strong>Honest descriptions</strong>
            <p>The title, level, price, and outcomes must match what the course actually delivers.</p>
          </div>
          <div>
            <strong>Decision window</strong>
            <p>Target is 2 business days. Rejections must include actionable notes, not just a status change.</p>
          </div>
        </div>
      </Modal>
    </>
  );
}
