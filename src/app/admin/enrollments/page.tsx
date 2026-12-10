"use client";

import { useMemo, useState } from "react";
import {
  CalendarPlus,
  CheckCircle2,
  Download,
  Eye,
  Layers,
  RotateCcw,
  Search,
  Undo2,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";
import { Drawer } from "@/components/ui/Overlays";
import { RowMenu } from "@/components/admin/RowMenu";
import { AdminPagination } from "@/components/admin/TableBits";
import { downloadCsv, formatCurrency, formatDate } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { adminEnrollments, type EnrollmentRecord } from "@/features/admin/data";

const statuses = ["all", "active", "completed", "expired", "refunded"] as const;

export default function AdminEnrollmentsPage() {
  const push = useToastStore((state) => state.push);
  const [rows, setRows] = useState<EnrollmentRecord[]>(() => adminEnrollments.map((row) => ({ ...row })));
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [course, setCourse] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const courseOptions = useMemo(() => Array.from(new Set(rows.map((row) => row.courseTitle))).sort(), [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (row) =>
        (status === "all" || row.status === status) &&
        (course === "all" || row.courseTitle === course) &&
        (!q || [row.student, row.email, row.courseTitle, row.id].some((value) => value.toLowerCase().includes(q))),
    );
  }, [rows, query, status, course]);

  const pageSize = 10;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const selected = rows.find((row) => row.id === selectedId) ?? null;

  const updateRow = (id: string, patch: Partial<EnrollmentRecord>, title: string, description: string, tone: "success" | "warning" | "info" | "danger" = "success") => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
    push({ title, description, tone });
  };

  const exportCsv = () => {
    downloadCsv(
      "eduvance-enrollments.csv",
      filtered.map((row) => ({
        Enrollment: row.id,
        Student: row.student,
        Email: row.email,
        Course: row.courseTitle,
        Status: row.status,
        Progress: `${row.progress}%`,
        Enrolled: row.enrolledAt,
        "Last activity": row.lastActivity,
        "Amount paid": row.amount,
      })),
    );
    push({ title: "Enrollments exported", description: `${filtered.length} records downloaded.`, tone: "success" });
  };

  return (
    <>
      <PageHeader
        title="Enrollments"
        description={`${rows.length} enrollment records · ${rows.filter((row) => row.status === "active").length} active · ${rows.filter((row) => row.status === "completed").length} completed.`}
        actions={
          <button type="button" className="btn btn-secondary" onClick={exportCsv} disabled={!filtered.length}>
            <Download aria-hidden="true" /> Export CSV
          </button>
        }
      />

      <div className="table-wrap">
        <div className="table-toolbar">
          <div className="group">
            <div className="input-wrap search">
              <Search aria-hidden="true" />
              <input
                className="input"
                type="search"
                placeholder="Search student, email, course…"
                aria-label="Search enrollments"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
              />
            </div>
            <select
              className="select"
              aria-label="Filter by status"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              {statuses.map((option) => (
                <option key={option} value={option}>
                  {option === "all" ? "Any status" : option.charAt(0).toUpperCase() + option.slice(1)}
                </option>
              ))}
            </select>
            <select
              className="select"
              aria-label="Filter by course"
              value={course}
              onChange={(event) => {
                setCourse(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">All courses</option>
              {courseOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {query || status !== "all" || course !== "all" ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setQuery("");
                  setStatus("all");
                  setCourse("all");
                  setPage(1);
                }}
              >
                Reset
              </button>
            ) : null}
          </div>
          <span className="admin-meta">{filtered.length} matching records</span>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Enrolled</th>
              <th>Last activity</th>
              <th className="num">Paid</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr key={row.id}>
                <td>
                  <button type="button" className="cell-person person-btn" onClick={() => setSelectedId(row.id)}>
                    <Avatar name={row.student} initials={row.initials} size="sm" />
                    <span className="who">
                      <strong>{row.student}</strong>
                      <span>{row.email}</span>
                    </span>
                  </button>
                </td>
                <td>
                  <span className="cell-title">
                    <strong>{row.courseTitle}</strong>
                    <span className="mono">{row.id}</span>
                  </span>
                </td>
                <td>
                  <StatusBadge status={row.status} />
                </td>
                <td>
                  <div className="progress-cell">
                    <div className="progress">
                      <div
                        className={`progress-bar${row.status === "completed" ? " is-success" : row.status === "expired" ? " is-warning" : ""}`}
                        style={{ width: `${row.progress}%` }}
                      />
                    </div>
                    <span>{row.progress}%</span>
                  </div>
                </td>
                <td className="tabular">{formatDate(row.enrolledAt)}</td>
                <td className="tabular">{formatDate(row.lastActivity)}</td>
                <td className="num">{row.amount === 0 ? "Free" : formatCurrency(row.amount)}</td>
                <td>
                  <div className="actions">
                    <RowMenu
                      label={`Actions for ${row.student}'s enrollment`}
                      actions={[
                        { label: "Open enrollment", icon: Eye, onSelect: () => setSelectedId(row.id) },
                        {
                          label: "Mark completed",
                          icon: CheckCircle2,
                          onSelect: () =>
                            updateRow(row.id, { progress: 100, status: "completed" }, "Enrollment completed", `${row.student} · ${row.courseTitle}`),
                        },
                        {
                          label: "Extend access 30 days",
                          icon: CalendarPlus,
                          onSelect: () =>
                            updateRow(row.id, { status: "active" }, "Access extended", `${row.student} gets 30 more days in ${row.courseTitle}.`, "info"),
                        },
                        {
                          label: "Refund enrollment",
                          icon: Undo2,
                          danger: true,
                          separatorBefore: true,
                          onSelect: () =>
                            updateRow(row.id, { status: "refunded" }, "Enrollment refunded", `${formatCurrency(row.amount)} returned to ${row.student}.`, "warning"),
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {!pageRows.length ? (
              <tr>
                <td colSpan={8}>
                  <EmptyState
                    icon={<Layers aria-hidden="true" />}
                    title="No enrollments match"
                    description="Try a different status, course, or search. Records update as students enroll."
                    action={
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setQuery("");
                          setStatus("all");
                          setCourse("all");
                          setPage(1);
                        }}
                      >
                        Clear filters
                      </button>
                    }
                  />
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>

        <div className="table-meta">
          <span>
            Showing {filtered.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, filtered.length)} of{" "}
            {filtered.length}
          </span>
          <AdminPagination page={currentPage} pageCount={pageCount} onPage={setPage} />
        </div>
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title="Enrollment record"
        footer={
          selected ? (
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  updateRow(selected.id, { status: "active" }, "Access extended", `${selected.student} gets 30 more days in ${selected.courseTitle}.`, "info")
                }
              >
                <RotateCcw aria-hidden="true" /> Extend 30 days
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  updateRow(selected.id, { progress: 100, status: "completed" }, "Enrollment completed", `${selected.student} · ${selected.courseTitle}`)
                }
              >
                Mark completed
              </button>
            </>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="drawer-profile">
              <Avatar name={selected.student} initials={selected.initials} size="lg" />
              <div className="who">
                <strong>{selected.student}</strong>
                <span>{selected.email}</span>
                <div className="badge-row" style={{ marginTop: 6 }}>
                  <StatusBadge status={selected.status} />
                  <span className="badge badge-neutral">{selected.id}</span>
                </div>
              </div>
            </div>

            <div className="panel">
              <p className="admin-meta">Course</p>
              <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--ink)", marginTop: 2 }}>{selected.courseTitle}</p>
              <p className="admin-meta mono" style={{ marginTop: 2 }}>
                {selected.courseId} · {selected.amount === 0 ? "Free enrollment" : formatCurrency(selected.amount)}
              </p>
            </div>

            <div className="drawer-section">
              <div className="admin-row" style={{ marginBottom: 6 }}>
                <p className="drawer-section-title" style={{ marginBottom: 0 }}>
                  Progress
                </p>
                <strong className="tabular" style={{ fontSize: "var(--text-sm)", color: "var(--ink)" }}>
                  {selected.progress}%
                </strong>
              </div>
              <div className="progress progress-lg">
                <div
                  className={`progress-bar${selected.status === "completed" ? " is-success" : ""}`}
                  style={{ width: `${selected.progress}%` }}
                />
              </div>
            </div>

            <dl className="kv-list" style={{ marginTop: "var(--space-4)" }}>
              <div className="kv-row">
                <dt>Enrolled</dt>
                <dd>{formatDate(selected.enrolledAt)}</dd>
              </div>
              <div className="kv-row">
                <dt>Last activity</dt>
                <dd>{formatDate(selected.lastActivity)}</dd>
              </div>
              <div className="kv-row">
                <dt>Amount paid</dt>
                <dd className="mono">{formatCurrency(selected.amount)}</dd>
              </div>
              <div className="kv-row">
                <dt>Access</dt>
                <dd>{selected.status === "expired" ? "Expired" : "Annual · renews with purchase"}</dd>
              </div>
              <div className="kv-row">
                <dt>Certificate</dt>
                <dd>{selected.status === "completed" ? "Issued" : "Not yet eligible"}</dd>
              </div>
            </dl>

            <div className="drawer-section">
              <p className="drawer-section-title">Timeline</p>
              <div className="timeline">
                <div className="timeline-item is-current">
                  <strong>{selected.status === "completed" ? "Course completed" : "Current record"}</strong>
                  <span>{formatDate(selected.lastActivity)}</span>
                </div>
                <div className="timeline-item">
                  <strong>Last lesson activity</strong>
                  <span>Progress reached {selected.progress}%</span>
                </div>
                <div className="timeline-item">
                  <strong>Enrolled</strong>
                  <span>{formatDate(selected.enrolledAt)}</span>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </Drawer>
    </>
  );
}
