"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Download, MessageSquare, Search, Users, BookOpen } from "lucide-react";
import { students } from "@/data/students";
import { courses } from "@/data/courses";
import { useToastStore } from "@/store/useToastStore";
import { downloadCsv, formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Drawer } from "@/components/ui/Overlays";
import { EmptyState } from "@/components/ui/Feedback";

const PAGE_SIZE = 8;

export default function InstructorStudentsPage() {
  const push = useToastStore((state) => state.push);
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [noteDraft, setNoteDraft] = useState("");

  const filtered = useMemo(() => {
    const rows = students.filter((student) => {
      const matchesQuery = !query.trim() || `${student.name} ${student.email} ${student.country}`.toLowerCase().includes(query.trim().toLowerCase());
      const matchesPlan = plan === "all" || student.plan === plan;
      const matchesStatus = status === "all" || student.status === status;
      return matchesQuery && matchesPlan && matchesStatus;
    });
    return [...rows].sort((a, b) => {
      if (sort === "score") return b.avgScore - a.avgScore;
      if (sort === "courses") return b.coursesEnrolled - a.coursesEnrolled;
      if (sort === "recent") return b.lastActive.localeCompare(a.lastActive);
      return a.name.localeCompare(b.name);
    });
  }, [query, plan, status, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const selected = students.find((student) => student.id === selectedId);

  const enrolledFor = (index: number) => courses.slice(index % 5, (index % 5) + 3);

  return (
    <>
      <PageHeader
        title="Students"
        description="Everyone enrolled across your courses, with progress and the context to write a useful message."
        actions={
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              downloadCsv(
                "eduvance-students.csv",
                filtered.map((student) => ({
                  name: student.name,
                  email: student.email,
                  plan: student.plan,
                  status: student.status,
                  courses: student.coursesEnrolled,
                  avgScore: student.avgScore,
                  country: student.country,
                  lastActive: student.lastActive,
                })),
              )
            }
          >
            <Download aria-hidden="true" /> Export CSV
          </button>
        }
      />

      <div className="summary-strip" style={{ marginBottom: 18 }}>
        <div>
          <span>Enrolled</span>
          <strong>{students.length}</strong>
        </div>
        <div>
          <span>Active</span>
          <strong>{students.filter((student) => student.status === "active").length}</strong>
        </div>
        <div>
          <span>Institution seats</span>
          <strong>{students.filter((student) => student.plan === "Institution").length}</strong>
        </div>
        <div>
          <span>Average score</span>
          <strong>{Math.round(students.reduce((total, student) => total + student.avgScore, 0) / students.length)}%</strong>
        </div>
      </div>

      <div className="table-toolbar" style={{ border: "1px solid var(--border)", borderRadius: "var(--radius-md)", marginBottom: 14 }}>
        <div className="group">
          <div className="input-wrap search">
            <Search aria-hidden="true" />
            <input
              className="input"
              type="search"
              placeholder="Search name, email, country…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              aria-label="Search students"
            />
          </div>
          <select className="select" value={plan} onChange={(event) => { setPlan(event.target.value); setPage(1); }} aria-label="Filter by plan">
            <option value="all">All plans</option>
            <option>Free</option>
            <option>Plus</option>
            <option>Institution</option>
          </select>
          <select className="select" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} aria-label="Filter by status">
            <option value="all">Any status</option>
            <option value="active">Active</option>
            <option value="invited">Invited</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
        <div className="group">
          <select className="select" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort students">
            <option value="name">Name A–Z</option>
            <option value="score">Highest score</option>
            <option value="courses">Most courses</option>
            <option value="recent">Recent activity</option>
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Plan</th>
              <th className="num">Courses</th>
              <th className="num">Avg score</th>
              <th>Status</th>
              <th>Last active</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {visible.map((student, index) => (
              <tr key={student.id}>
                <td>
                  <div className="cell-main">
                    <Avatar initials={student.initials} accent={["#235C46", "#6F8F6E", "#8F6418", "#5B7D96"][index % 4]} size="sm" />
                    <div className="cell-title">
                      <strong>{student.name}</strong>
                      <span>{student.email}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge-neutral">{student.plan}</span>
                </td>
                <td className="num">{student.coursesEnrolled}</td>
                <td className="num">
                  <span className={`grade-pill ${student.avgScore >= 90 ? "is-a" : student.avgScore >= 80 ? "is-b" : "is-c"}`}>{student.avgScore || "–"}</span>
                </td>
                <td>
                  <StatusBadge status={student.status} />
                </td>
                <td style={{ fontSize: 11 }}>{student.lastActive}</td>
                <td>
                  <div className="actions">
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setSelectedId(student.id); setNoteDraft(notes[student.id] ?? ""); }}>
                      View
                    </button>
                    <Link className="btn-icon btn-icon-sm" href="/instructor/messages" aria-label={`Message ${student.name}`} title="Message">
                      <MessageSquare aria-hidden="true" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 ? (
          <EmptyState icon={<Users />} title="No students match" description="Try a different search or clear the plan and status filters." />
        ) : null}
        <div className="table-meta">
          <span>
            Showing {visible.length ? (safePage - 1) * PAGE_SIZE + 1 : 0}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="pagination" aria-label="Student pagination">
            <button type="button" onClick={() => setPage(Math.max(1, safePage - 1))} disabled={safePage === 1} aria-label="Previous page">
              <ChevronLeft aria-hidden="true" />
            </button>
            {Array.from({ length: totalPages }).map((_, index) => (
              <button key={index} type="button" aria-current={safePage === index + 1 ? "page" : undefined} onClick={() => setPage(index + 1)}>
                {index + 1}
              </button>
            ))}
            <button type="button" onClick={() => setPage(Math.min(totalPages, safePage + 1))} disabled={safePage === totalPages} aria-label="Next page">
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title={selected?.name ?? "Student"}
        footer={
          selected ? (
            <>
              <button type="button" className="btn btn-ghost" onClick={() => setSelectedId(null)}>
                Close
              </button>
              <Link className="btn btn-primary" href="/instructor/messages">
                <MessageSquare aria-hidden="true" /> Message student
              </Link>
            </>
          ) : null
        }
      >
        {selected ? (
          <div className="stack">
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <Avatar initials={selected.initials} accent="#235C46" size="lg" />
              <div>
                <p style={{ fontWeight: 600, fontSize: 14 }}>{selected.name}</p>
                <p style={{ fontSize: 11, color: "var(--ink-3)" }}>{selected.email}</p>
                <div style={{ display: "flex", gap: 6, marginTop: 5 }}>
                  <span className="badge badge-neutral">{selected.plan}</span>
                  <StatusBadge status={selected.status} />
                </div>
              </div>
            </div>

            <div className="summary-strip" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              <div>
                <span>Courses</span>
                <strong>{selected.coursesEnrolled}</strong>
              </div>
              <div>
                <span>Avg score</span>
                <strong>{selected.avgScore || "–"}</strong>
              </div>
              <div>
                <span>Joined</span>
                <strong style={{ fontSize: 13 }}>{formatDate(selected.joined)}</strong>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: 12, marginBottom: 8 }}>Performance</h3>
              {[
                ["Average score", selected.avgScore],
                ["Engagement", Math.min(100, selected.avgScore + 4)],
                ["Completion", Math.max(20, selected.avgScore - 12)],
              ].map(([label, value]) => (
                <div className="grade-breakdown" key={String(label)} style={{ marginBottom: 8 }}>
                  <div>
                    <span>{label}</span>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: `${value}%` }} />
                    </div>
                    <strong>{value}%</strong>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 style={{ fontSize: 12, marginBottom: 6 }}>Enrolled courses</h3>
              {enrolledFor(students.findIndex((student) => student.id === selected.id)).map((course) => (
                <div className="list-row" key={course.id}>
                  <span className="feed-glyph" data-tone="accent"><BookOpen aria-hidden="true" /></span>
                  <div className="grow">
                    <div className="row-title">{course.title}</div>
                    <div className="row-sub">{course.level} · {course.durationHours}h</div>
                  </div>
                  <span className="badge badge-neutral">{course.category}</span>
                </div>
              ))}
            </div>

            <div>
              <h3 style={{ fontSize: 12, marginBottom: 6 }}>Country & activity</h3>
              <p style={{ fontSize: 12, color: "var(--ink-2)" }}>
                {selected.country} · last active {selected.lastActive}
              </p>
            </div>

            <div className="field">
              <label className="label" htmlFor="student-note">Private note</label>
              <textarea id="student-note" className="textarea" style={{ minHeight: 80 }} placeholder="Context for the next conversation…" value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} />
              <div className="row-between">
                <span className="hint">Only you can see this.</span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setNotes((current) => ({ ...current, [selected.id]: noteDraft }));
                    push({ tone: "success", title: "Note saved", description: `For ${selected.name}.` });
                  }}
                >
                  Save note
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </Drawer>
    </>
  );
}
