"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Download,
  FileText,
  Link2,
  Search,
  UploadCloud,
  X,
} from "lucide-react";
import { assignments } from "@/data/assignments";
import { courseById } from "@/data/courses";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { downloadCsv, formatDate, relativeDay } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Drawer } from "@/components/ui/Overlays";
import { EmptyState } from "@/components/ui/Feedback";

type Filter = "all" | "todo" | "submitted" | "graded";

export default function AssignmentsPage() {
  const submissions = useAppStore((state) => state.submissions);
  const submitAssignment = useAppStore((state) => state.submitAssignment);
  const push = useToastStore((state) => state.push);
  const [tab, setTab] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [textAnswer, setTextAnswer] = useState("");
  const [linkAnswer, setLinkAnswer] = useState("");
  const [note, setNote] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const rows = useMemo(
    () =>
      assignments.map((assignment) => {
        const submission = submissions.find((item) => item.assignmentId === assignment.id);
        const status = assignment.status === "graded" ? "graded" : submission ? "submitted" : assignment.status;
        return { assignment, submission, status };
      }),
    [submissions],
  );

  const counts = {
    todo: rows.filter((row) => row.status === "pending" || row.status === "overdue").length,
    submitted: rows.filter((row) => row.status === "submitted").length,
    graded: rows.filter((row) => row.status === "graded").length,
  };

  const visible = rows.filter((row) => {
    if (tab === "todo" && !["pending", "overdue"].includes(row.status)) return false;
    if (tab === "submitted" && row.status !== "submitted") return false;
    if (tab === "graded" && row.status !== "graded") return false;
    if (courseFilter !== "all" && row.assignment.courseId !== courseFilter) return false;
    if (query.trim()) {
      const course = courseById(row.assignment.courseId);
      const haystack = `${row.assignment.title} ${course?.title ?? ""}`.toLowerCase();
      if (!haystack.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });

  const selectedRow = rows.find((row) => row.assignment.id === selectedId);
  const selected = selectedRow?.assignment;

  useEffect(() => {
    setFileName(selectedRow?.submission?.fileName ?? "");
    setNote(selectedRow?.submission?.note ?? "");
    setTextAnswer("");
    setLinkAnswer("");
  }, [selectedId, selectedRow?.submission?.fileName, selectedRow?.submission?.note]);

  const courseOptions = Array.from(new Set(assignments.map((assignment) => assignment.courseId)));

  return (
    <>
      <PageHeader
        title="Assignments"
        description="Submit work, review feedback, and keep every deadline in one place."
        actions={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                downloadCsv(
                  "eduvance-assignments.csv",
                  rows.map(({ assignment, status }) => ({
                    assignment: assignment.title,
                    course: courseById(assignment.courseId)?.title ?? "",
                    due: assignment.due,
                    points: assignment.points,
                    status,
                    grade: assignment.grade ?? "",
                  })),
                )
              }
            >
              <Download aria-hidden="true" /> Export CSV
            </button>
            <Link className="btn btn-primary" href="/student/calendar">
              <CalendarClock aria-hidden="true" /> Open calendar
            </Link>
          </>
        }
      />

      <div className="summary-strip" role="list" aria-label="Assignment summary">
        <div role="listitem">
          <span>To do</span>
          <strong>{counts.todo}</strong>
        </div>
        <div role="listitem">
          <span>Submitted</span>
          <strong>{counts.submitted}</strong>
        </div>
        <div role="listitem">
          <span>Graded</span>
          <strong>{counts.graded}</strong>
        </div>
        <div role="listitem">
          <span>Average grade</span>
          <strong>91.7</strong>
        </div>
      </div>

      <div className="row-between" style={{ marginBlock: 16, gap: 12 }}>
        <div className="input-wrap" style={{ maxWidth: 300, flex: 1 }}>
          <Search aria-hidden="true" />
          <input
            className="input"
            type="search"
            placeholder="Search assignments…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search assignments"
          />
        </div>
        <select
          className="select"
          style={{ maxWidth: 240 }}
          value={courseFilter}
          onChange={(event) => setCourseFilter(event.target.value)}
          aria-label="Filter by course"
        >
          <option value="all">All courses</option>
          {courseOptions.map((id) => (
            <option value={id} key={id}>
              {courseById(id)?.title}
            </option>
          ))}
        </select>
      </div>

      <Tabs
        ariaLabel="Assignment groups"
        value={tab}
        onChange={(value) => setTab(value as Filter)}
        items={[
          { value: "all", label: "All", count: rows.length },
          { value: "todo", label: "To do", count: counts.todo },
          { value: "submitted", label: "Submitted", count: counts.submitted },
          { value: "graded", label: "Graded", count: counts.graded },
        ]}
      />

      <div className="stack-sm" style={{ paddingTop: 18 }}>
        {visible.length ? (
          visible.map(({ assignment, submission, status }) => {
            const course = courseById(assignment.courseId);
            return (
              <div className="assignment-row" key={assignment.id}>
                <span
                  className="assignment-mark"
                  style={{ background: `${course?.accent}18`, color: course?.accent, borderColor: `${course?.accent}30` }}
                  aria-hidden="true"
                >
                  <ClipboardList size={16} />
                </span>
                <div className="assignment-main">
                  <p className="assignment-title">{assignment.title}</p>
                  <p className="assignment-sub">
                    <span>{course?.title}</span>
                    <span>·</span>
                    <span>Due {formatDate(assignment.due)}</span>
                    <span>·</span>
                    <span>{relativeDay(assignment.due)}</span>
                    {submission ? (
                      <>
                        <span>·</span>
                        <span>Submitted {formatDate(submission.submittedAt)}</span>
                      </>
                    ) : null}
                  </p>
                </div>
                <div className="assignment-side">
                  <div className="assignment-points">
                    {assignment.grade != null ? assignment.grade : "–"}
                    <span>of {assignment.points}</span>
                  </div>
                  <StatusBadge status={status} />
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedId(assignment.id)}>
                    {status === "graded" ? "Review" : status === "submitted" ? "View" : "Open"}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="card">
            <EmptyState
              icon={<ClipboardList />}
              title="Nothing in this view"
              description="Change the filter or search, or enjoy the rare feeling of an empty queue."
              action={
                <button type="button" className="btn btn-secondary" onClick={() => { setTab("all"); setQuery(""); setCourseFilter("all"); }}>
                  Clear filters
                </button>
              }
            />
          </div>
        )}
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title={selected?.title ?? "Assignment"}
        footer={
          selected && selectedRow?.status !== "graded" ? (
            <>
              <button type="button" className="btn btn-ghost" onClick={() => setSelectedId(null)}>
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (!fileName && !textAnswer.trim() && !linkAnswer.trim()) {
                    push({ tone: "warning", title: "Nothing to submit", description: "Add a file, a written answer, or a link." });
                    return;
                  }
                  submitAssignment({
                    assignmentId: selected.id,
                    fileName: fileName || (textAnswer ? "written-response.txt" : linkAnswer),
                    submittedAt: new Date().toISOString().slice(0, 10),
                    note: note.trim(),
                  });
                  push({ tone: "success", title: "Assignment submitted", description: "Instructor review usually takes 2–4 days." });
                  setSelectedId(null);
                }}
              >
                <UploadCloud aria-hidden="true" /> Submit assignment
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={() => setSelectedId(null)}>
              Close
            </button>
          )
        }
      >
        {selected && selectedRow ? (
          <div className="stack">
            <div className="row-between">
              <div>
                <p style={{ fontSize: 11, color: "var(--ink-3)" }}>{courseById(selected.courseId)?.title}</p>
                <p style={{ fontSize: 12, color: "var(--ink-2)" }}>
                  Due {formatDate(selected.due)} · {selected.points} points
                </p>
              </div>
              <StatusBadge status={selectedRow.status} />
            </div>

            {selected.status === "overdue" && !selectedRow.submission ? (
              <div className="inline-alert" data-tone="warning">
                <AlertTriangle aria-hidden="true" />
                <span>This deadline has passed. Late submissions are still accepted for instructor review in this demo.</span>
              </div>
            ) : null}

            <div>
              <h3 style={{ fontSize: 13, marginBottom: 6 }}>The brief</h3>
              <p style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.65 }}>{selected.brief}</p>
            </div>

            {selectedRow.status === "graded" ? (
              <>
                <div className="panel" style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span className="grade-pill is-a" style={{ fontSize: 16, minWidth: 52, height: 34 }}>
                    {selected.grade}
                  </span>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 600 }}>Graded · {selected.points} points</p>
                    <p style={{ fontSize: 11, color: "var(--ink-3)" }}>Feedback from your instructor is below.</p>
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: 13, marginBottom: 6 }}>Instructor feedback</h3>
                  <p style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.65 }}>{selected.feedback}</p>
                </div>
              </>
            ) : selectedRow.submission ? (
              <div>
                <h3 style={{ fontSize: 13, marginBottom: 8 }}>Your submission</h3>
                <div className="file-row">
                  <FileText size={15} aria-hidden="true" />
                  <span className="file-name">{selectedRow.submission.fileName}</span>
                  <span className="file-size">{formatDate(selectedRow.submission.submittedAt)}</span>
                </div>
                {selectedRow.submission.note ? (
                  <p style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 8, lineHeight: 1.55 }}>
                    “{selectedRow.submission.note}”
                  </p>
                ) : null}
                <p className="hint" style={{ marginTop: 8 }}>
                  Waiting for instructor review. You can resubmit below until it is graded.
                </p>
              </div>
            ) : null}

            {selectedRow.status !== "graded" ? (
              <div className="stack-sm">
                <h3 style={{ fontSize: 13 }}>{selectedRow.submission ? "Resubmit" : "Submit your work"}</h3>

                {selected.submissionType === "file" ? (
                  <>
                    <input
                      ref={fileRef}
                      type="file"
                      id="assignment-file"
                      className="sr-only"
                      onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
                    />
                    {fileName ? (
                      <div className="file-row">
                        <FileText size={15} aria-hidden="true" />
                        <span className="file-name">{fileName}</span>
                        <button type="button" className="btn-icon btn-icon-sm" onClick={() => setFileName("")} aria-label="Remove file">
                          <X aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="assignment-file"
                        className={`dropzone${dragging ? " is-drag" : ""}`}
                        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={(event) => {
                          event.preventDefault();
                          setDragging(false);
                          setFileName(event.dataTransfer.files?.[0]?.name ?? "");
                        }}
                      >
                        <UploadCloud aria-hidden="true" />
                        <span className="dropzone-title">Drop a file here, or click to choose</span>
                        <span className="dropzone-hint">PDF, DOCX, ZIP, or images · up to 25 MB</span>
                      </label>
                    )}
                  </>
                ) : null}

                {selected.submissionType === "text" ? (
                  <div className="field">
                    <label className="label" htmlFor="assignment-text">
                      Written response
                    </label>
                    <textarea
                      id="assignment-text"
                      className="textarea"
                      placeholder="Write your response…"
                      value={textAnswer}
                      onChange={(event) => setTextAnswer(event.target.value)}
                    />
                  </div>
                ) : null}

                {selected.submissionType === "link" ? (
                  <div className="field">
                    <label className="label" htmlFor="assignment-link">
                      Repository or document link
                    </label>
                    <div className="input-wrap">
                      <Link2 aria-hidden="true" />
                      <input
                        id="assignment-link"
                        className="input"
                        placeholder="https://…"
                        value={linkAnswer}
                        onChange={(event) => setLinkAnswer(event.target.value)}
                      />
                    </div>
                  </div>
                ) : null}

                <div className="field">
                  <label className="label" htmlFor="assignment-note">
                    Note for the instructor <span className="optional">(optional)</span>
                  </label>
                  <textarea
                    id="assignment-note"
                    className="textarea"
                    style={{ minHeight: 70 }}
                    placeholder="Context, questions, or what you struggled with…"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                  />
                </div>
              </div>
            ) : null}

            <div>
              <h3 style={{ fontSize: 13, marginBottom: 6 }}>Submission history</h3>
              <div className="list-rows">
                {selectedRow.submission ? (
                  <div className="list-row">
                    <span className="feed-glyph" data-tone="success">
                      <CheckCircle2 aria-hidden="true" />
                    </span>
                    <div className="grow">
                      <div className="row-title">{selectedRow.submission.fileName}</div>
                      <div className="row-sub">Submitted {formatDate(selectedRow.submission.submittedAt)}</div>
                    </div>
                    <StatusBadge status={selectedRow.status === "graded" ? "graded" : "submitted"} />
                  </div>
                ) : (
                  <p style={{ fontSize: 12, color: "var(--ink-3)" }}>No submissions yet.</p>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </Drawer>
    </>
  );
}
