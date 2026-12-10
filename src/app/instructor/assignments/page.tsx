"use client";

import { useMemo, useState } from "react";
import { Download, FileText, Plus, Search } from "lucide-react";
import {
  studioAssignments,
  studioSubmissions,
  type StudioAssignment,
  type StudioSubmission,
} from "@/data/instructor-studio";
import { useToastStore } from "@/store/useToastStore";
import { downloadCsv, formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Drawer, Modal } from "@/components/ui/Overlays";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/Feedback";

export default function InstructorAssignmentsPage() {
  const push = useToastStore((state) => state.push);
  const [rows, setRows] = useState<StudioAssignment[]>(studioAssignments);
  const [submissions, setSubmissions] = useState<StudioSubmission[]>(studioSubmissions);
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [gradingId, setGradingId] = useState<string | null>(null);
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<string | null>(null);
  const [gradeDraft, setGradeDraft] = useState("");
  const [feedbackDraft, setFeedbackDraft] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({ title: "", course: "Design Systems That Scale", due: "", points: "100", brief: "" });

  const grading = rows.find((row) => row.id === gradingId) ?? null;
  const gradingSubmissions = submissions.filter((submission) => submission.assignmentId === gradingId);
  const selectedSubmission = submissions.find((submission) => submission.id === selectedSubmissionId) ?? null;

  const visible = useMemo(
    () =>
      rows.filter((row) => {
        const matchesTab =
          tab === "all" ||
          (tab === "active" && row.status === "active") ||
          (tab === "grading" && row.toGrade > 0) ||
          (tab === "graded" && row.status === "graded") ||
          (tab === "draft" && row.status === "draft");
        const matchesQuery = !query.trim() || `${row.title} ${row.course}`.toLowerCase().includes(query.trim().toLowerCase());
        return matchesTab && matchesQuery;
      }),
    [rows, tab, query],
  );

  const openGrading = (row: StudioAssignment) => {
    setGradingId(row.id);
    const first = submissions.find((submission) => submission.assignmentId === row.id && submission.status === "submitted") ?? submissions.find((submission) => submission.assignmentId === row.id);
    setSelectedSubmissionId(first?.id ?? null);
    setGradeDraft(first?.grade ? String(first.grade) : "");
    setFeedbackDraft(first?.feedback ?? "");
  };

  const saveGrade = () => {
    if (!selectedSubmission) return;
    const grade = Number(gradeDraft);
    if (!gradeDraft || Number.isNaN(grade) || grade < 0 || grade > 100) {
      push({ tone: "warning", title: "Enter a grade between 0 and 100" });
      return;
    }
    setSubmissions((current) =>
      current.map((submission) =>
        submission.id === selectedSubmission.id
          ? { ...submission, status: "graded", grade, feedback: feedbackDraft.trim() }
          : submission,
      ),
    );
    setRows((current) =>
      current.map((row) => (row.id === grading?.id ? { ...row, toGrade: Math.max(0, row.toGrade - 1) } : row)),
    );
    push({ tone: "success", title: "Grade published", description: `${selectedSubmission.student} · ${grade}/100` });
  };

  return (
    <>
      <PageHeader
        title="Assignments"
        description="Create work, review submissions, and publish grades with feedback students can use."
        actions={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                downloadCsv(
                  "eduvance-studio-assignments.csv",
                  rows.map((row) => ({ title: row.title, course: row.course, due: row.due, submissions: row.submissions, toGrade: row.toGrade, avg: row.avg, status: row.status })),
                )
              }
            >
              <Download aria-hidden="true" /> Export
            </button>
            <button type="button" className="btn btn-primary" onClick={() => setCreateOpen(true)}>
              <Plus aria-hidden="true" /> New assignment
            </button>
          </>
        }
      />

      <div className="row-between" style={{ marginBottom: 14, gap: 12 }}>
        <div className="input-wrap" style={{ maxWidth: 320, flex: 1 }}>
          <Search aria-hidden="true" />
          <input className="input" type="search" placeholder="Search assignments…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search assignments" />
        </div>
        <span style={{ fontSize: 11, color: "var(--ink-3)" }}>
          {rows.reduce((total, row) => total + row.submissions, 0)} total submissions
        </span>
      </div>

      <Tabs
        ariaLabel="Assignment groups"
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: rows.length },
          { value: "active", label: "Active", count: rows.filter((row) => row.status === "active").length },
          { value: "grading", label: "Needs grading", count: rows.filter((row) => row.toGrade > 0).length },
          { value: "graded", label: "Graded", count: rows.filter((row) => row.status === "graded").length },
          { value: "draft", label: "Drafts", count: rows.filter((row) => row.status === "draft").length },
        ]}
      />

      <div className="table-wrap" style={{ marginTop: 16 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Assignment</th>
              <th>Due</th>
              <th className="num">Submissions</th>
              <th className="num">To grade</th>
              <th className="num">Average</th>
              <th>Status</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id}>
                <td>
                  <div className="cell-title">
                    <strong>{row.title}</strong>
                    <span>{row.course}</span>
                  </div>
                </td>
                <td style={{ fontSize: 11, whiteSpace: "nowrap" }}>{formatDate(row.due)}</td>
                <td className="num">{row.submissions}</td>
                <td className="num">
                  {row.toGrade ? <span className="badge badge-warning">{row.toGrade}</span> : "–"}
                </td>
                <td className="num">{row.avg ? `${row.avg}%` : "–"}</td>
                <td>
                  <StatusBadge status={row.status === "active" ? "published" : row.status === "graded" ? "graded" : "draft"} label={row.status === "active" ? "Active" : row.status === "graded" ? "Graded" : "Draft"} />
                </td>
                <td>
                  <div className="actions">
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => openGrading(row)}>
                      {row.toGrade > 0 ? "Grade" : "View"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 ? <EmptyState icon={<FileText />} title="No assignments here" description="Change the filter, or create a new assignment." /> : null}
      </div>

      <Drawer
        open={Boolean(grading)}
        onClose={() => setGradingId(null)}
        title={grading?.title ?? "Grading"}
        footer={
          selectedSubmission && selectedSubmission.status !== "graded" ? (
            <>
              <button type="button" className="btn btn-ghost" onClick={() => setGradingId(null)}>
                Close
              </button>
              <button type="button" className="btn btn-primary" onClick={saveGrade}>
                Publish grade
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={() => setGradingId(null)}>
              Close
            </button>
          )
        }
      >
        {grading ? (
          <div className="stack">
            <div className="row-between">
              <div>
                <p style={{ fontSize: 11, color: "var(--ink-3)" }}>{grading.course}</p>
                <p style={{ fontSize: 12, color: "var(--ink-2)" }}>Due {formatDate(grading.due)} · {grading.points} points</p>
              </div>
              <span className="badge badge-warning">{grading.toGrade} to grade</span>
            </div>

            <div className="summary-strip" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              <div>
                <span>Submitted</span>
                <strong>{gradingSubmissions.length}</strong>
              </div>
              <div>
                <span>Graded</span>
                <strong>{gradingSubmissions.filter((item) => item.status === "graded").length}</strong>
              </div>
              <div>
                <span>Average</span>
                <strong>{grading.avg || "–"}</strong>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: 12, marginBottom: 6 }}>Submissions</h3>
              <div className="list-rows" style={{ borderTop: "1px solid var(--border)" }}>
                {gradingSubmissions.map((submission) => (
                  <button
                    type="button"
                    className="list-row"
                    key={submission.id}
                    onClick={() => {
                      setSelectedSubmissionId(submission.id);
                      setGradeDraft(submission.grade ? String(submission.grade) : "");
                      setFeedbackDraft(submission.feedback ?? "");
                    }}
                    style={{ background: selectedSubmissionId === submission.id ? "var(--surface-2)" : undefined, textAlign: "left", width: "100%", paddingInline: 6 }}
                  >
                    <Avatar initials={submission.initials} accent={submission.accent} size="sm" />
                    <div className="grow">
                      <div className="row-title">{submission.student}</div>
                      <div className="row-sub">{submission.file} · {formatDate(submission.submitted)}</div>
                    </div>
                    {submission.status === "graded" ? (
                      <span className="grade-pill is-a">{submission.grade}</span>
                    ) : (
                      <span className="badge badge-warning">To grade</span>
                    )}
                  </button>
                ))}
                {gradingSubmissions.length === 0 ? <p style={{ fontSize: 12, color: "var(--ink-3)", padding: 12 }}>No submissions yet.</p> : null}
              </div>
            </div>

            {selectedSubmission ? (
              <div className="panel stack-sm">
                <div className="row-between">
                  <strong style={{ fontSize: 12 }}>{selectedSubmission.student}</strong>
                  <span className="badge badge-neutral">{selectedSubmission.file}</span>
                </div>
                <div className="field">
                  <label className="label" htmlFor="grade-input">Grade (out of 100)</label>
                  <input id="grade-input" className="input" type="number" min={0} max={100} value={gradeDraft} onChange={(event) => setGradeDraft(event.target.value)} disabled={selectedSubmission.status === "graded"} />
                </div>
                <div className="field">
                  <label className="label" htmlFor="feedback-input">Feedback</label>
                  <textarea id="feedback-input" className="textarea" style={{ minHeight: 90 }} placeholder="Be specific: what worked, what to change next time." value={feedbackDraft} onChange={(event) => setFeedbackDraft(event.target.value)} disabled={selectedSubmission.status === "graded"} />
                </div>
                {selectedSubmission.status === "graded" ? (
                  <p className="hint">Already graded. Re-grading would notify the student again in production.</p>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </Drawer>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="New assignment"
        description="Created as a draft. Students only see it after you publish."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setCreateOpen(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (form.title.trim().length < 3 || !form.due) {
                  push({ tone: "warning", title: "Add a title and due date" });
                  return;
                }
                setRows((current) => [
                  {
                    id: `sa-${Date.now()}`,
                    title: form.title.trim(),
                    course: form.course,
                    due: form.due,
                    submissions: 0,
                    toGrade: 0,
                    avg: 0,
                    status: "draft",
                    points: Number(form.points) || 100,
                  },
                  ...current,
                ]);
                setCreateOpen(false);
                setForm({ title: "", course: "Design Systems That Scale", due: "", points: "100", brief: "" });
                push({ tone: "success", title: "Assignment drafted", description: "Find it under the Drafts tab." });
              }}
            >
              Create draft
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="field">
            <label className="label" htmlFor="asg-title">Title</label>
            <input id="asg-title" className="input" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Component documentation review" />
          </div>
          <div className="field-row">
            <div className="field">
              <label className="label" htmlFor="asg-course">Course</label>
              <select id="asg-course" className="select" value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })}>
                <option>Design Systems That Scale</option>
                <option>Editorial Interfaces (draft)</option>
              </select>
            </div>
            <div className="field">
              <label className="label" htmlFor="asg-due">Due date</label>
              <input id="asg-due" className="input" type="date" value={form.due} onChange={(event) => setForm({ ...form, due: event.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="label" htmlFor="asg-points">Points</label>
            <input id="asg-points" className="input" type="number" value={form.points} onChange={(event) => setForm({ ...form, points: event.target.value })} />
          </div>
          <div className="field">
            <label className="label" htmlFor="asg-brief">Brief</label>
            <textarea id="asg-brief" className="textarea" value={form.brief} onChange={(event) => setForm({ ...form, brief: event.target.value })} placeholder="What should students produce, and how will you judge it?" />
          </div>
        </div>
      </Modal>
    </>
  );
}
