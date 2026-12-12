import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  ClipboardCheck,
  GraduationCap,
  MessageSquare,
  Plus,
  Star,
  TrendingUp,
  Video,
  Wallet,
} from "lucide-react";
import {
  earningsSummary,
  instructorActivity,
  instructorMonthly,
  studioAssignments,
  studioCourses,
  studioLiveClasses,
  studioReviews,
} from "@/data/instructor-studio";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { AreaTrend } from "@/components/charts/AreaTrend";
import { BarTrend } from "@/components/charts/BarTrend";
import { DonutBreakdown } from "@/components/charts/DonutBreakdown";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Avatar } from "@/components/ui/Avatar";
import { Stars } from "@/components/ui/Stars";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function InstructorDashboard() {
  const totalStudents = studioCourses.reduce((total, course) => total + course.students, 0);
  const toGrade = studioAssignments.reduce((total, assignment) => total + assignment.toGrade, 0);
  const upcoming = studioLiveClasses.filter((session) => session.status === "upcoming").slice(0, 2);

  return (
    <>
      <PageHeader
        title="Studio overview"
        description="Zara Siddiqui · Design instructor. Courses, students, grading, and earnings in one place."
        actions={
          <>
            <Link className="btn btn-secondary" href="/instructor/analytics">
              <TrendingUp aria-hidden="true" /> Analytics
            </Link>
            <Link className="btn btn-primary" href="/instructor/courses/create">
              <Plus aria-hidden="true" /> Create course
            </Link>
          </>
        }
      />

      <div className="stat-grid">
        <StatCard label="Total students" value={totalStudents} icon={GraduationCap} tone="accent" delta="+138 this month" note="across 4 courses" />
        <StatCard label="Revenue this month" value={8420} formatKind="currency" icon={Wallet} tone="success" delta="+10.8%" note="80% instructor share" />
        <StatCard label="Average rating" value={4.8} formatKind="decimal1" icon={Star} tone="warning" delta="+0.1" note="from 1,284 reviews" />
        <StatCard label="To grade" value={toGrade} icon={ClipboardCheck} tone="danger" note="3 assignments waiting" />
      </div>

      <div className="dash-split" style={{ marginTop: "var(--space-4)" }}>
        <div className="stack">
          <div className="chart-card">
            <div className="chart-head">
              <div>
                <h2 className="chart-title">Revenue, last six months</h2>
                <p className="chart-sub">Instructor share after platform fee</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="chart-total">{formatCurrency(instructorMonthly.reduce((total, month) => total + month.revenue, 0))}</div>
                <span className="stat-delta up">+10.8% vs November</span>
              </div>
            </div>
            <AreaTrend
              data={instructorMonthly}
              xKey="month"
              series={[{ key: "revenue", label: "Revenue (PKR)" }]}
              height={250}
              valueKind="currency"
            />
            <div className="chart-legend">
              <span>
                <i style={{ "--swatch": "var(--chart-1)" } as React.CSSProperties} /> Revenue
              </span>
              <span style={{ marginLeft: "auto", color: "var(--ink-3)" }}>
                Next payout {earningsSummary.nextPayout} · {formatCurrency(earningsSummary.available)} available
              </span>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="chart-card">
              <div className="chart-head">
                <div>
                  <h2 className="chart-title">Enrollments</h2>
                  <p className="chart-sub">New learners per month</p>
                </div>
              </div>
              <BarTrend data={instructorMonthly} xKey="month" series={[{ key: "enrollments", label: "Enrollments", colorIndex: 1 }]} height={180} />
            </div>
            <div className="chart-card">
              <div className="chart-head">
                <div>
                  <h2 className="chart-title">Where learners are</h2>
                  <p className="chart-sub">Enrollments by course</p>
                </div>
              </div>
              <DonutBreakdown
                data={[
                  { name: "Design Systems", value: 8420 },
                  { name: "Critique Foundations", value: 1240 },
                ]}
                centerValue="9.6k"
                centerLabel="Learners"
                height={180}
              />
            </div>
          </div>

          <section className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Course performance</h2>
                <p className="card-subtitle">Enrollment, completion, and revenue by course</p>
              </div>
              <Link className="section-link" href="/instructor/courses">
                Manage <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="card-body">
              {studioCourses.map((course) => (
                <div className="list-row" key={course.id}>
                  <span className="feed-glyph" data-tone={course.status === "published" ? "accent" : course.status === "pending" ? "warning" : "primary"}>
                    <BookOpen aria-hidden="true" />
                  </span>
                  <div className="grow">
                    <div className="row-title">{course.title}</div>
                    <div className="row-sub">
                      {course.students.toLocaleString("en-US")} students · {course.lessons} lessons ·{" "}
                      {course.rating ? `${course.rating.toFixed(1)} rating` : "Not rated yet"}
                    </div>
                    {course.status === "published" ? (
                      <div className="mini-progress" style={{ marginTop: 6, maxWidth: 210 }}>
                        <div className="progress">
                          <div className="progress-bar" style={{ width: `${course.completion}%` }} />
                        </div>
                      </div>
                    ) : null}
                  </div>
                  <div className="row-end">
                    <StatusBadge status={course.status} />
                    <div style={{ marginTop: 5, fontWeight: 600, color: "var(--ink)" }}>{formatCurrency(course.revenue)}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Grading queue</h2>
              <span className="badge badge-warning">{toGrade} waiting</span>
            </div>
            <div className="card-body">
              <p style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.55 }}>
                Submissions are waiting across 3 assignments. Students see feedback as soon as you
                publish it.
              </p>
              <Link className="btn btn-primary btn-sm btn-block" href="/instructor/assignments" style={{ marginTop: 12 }}>
                Open grading
              </Link>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Upcoming classes</h2>
              <Link className="section-link" href="/instructor/live-classes">
                All →
              </Link>
            </div>
            <div className="card-body stack-sm">
              {upcoming.map((session) => (
                <div className="live-card" key={session.id}>
                  <div className="live-top">
                    <span className="live-time">{session.time}</span>
                    <span className="badge badge-primary">{formatDate(session.date)}</span>
                  </div>
                  <p className="live-title">{session.title}</p>
                  <div className="live-meta">
                    <span>
                      <Video aria-hidden="true" /> {session.room}
                    </span>
                    <span>
                      <GraduationCap aria-hidden="true" /> {session.attendees}/{session.capacity}
                    </span>
                  </div>
                </div>
              ))}
              <Link className="btn btn-secondary btn-sm btn-block" href="/instructor/live-classes">
                <CalendarClock aria-hidden="true" /> Schedule a class
              </Link>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Recent reviews</h2>
              <Link className="section-link" href="/instructor/reviews">
                All →
              </Link>
            </div>
            <div className="card-body">
              {studioReviews.slice(0, 2).map((review) => (
                <div key={review.id} style={{ paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid var(--border-faint)" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <Avatar initials={review.initials} accent={review.accent} size="sm" />
                    <strong style={{ fontSize: 11 }}>{review.author}</strong>
                    <Stars rating={review.rating} />
                  </div>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 5, lineHeight: 1.55 }}>{review.body}</p>
                </div>
              ))}
              <Link className="section-link" href="/instructor/reviews">
                Reply to reviews <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Recent activity</h2>
            </div>
            <div className="card-body feed">
              {instructorActivity.slice(0, 4).map((item) => (
                <div className="feed-item" key={item.id}>
                  <span className="feed-glyph" data-tone={item.tone}>
                    <GraduationCap aria-hidden="true" />
                  </span>
                  <div className="feed-body">
                    <strong>{item.title}</strong>
                    <p style={{ color: "var(--ink-3)", fontSize: 11 }}>{item.context}</p>
                    <time>{item.time}</time>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Quick actions</h2>
            </div>
            <div className="card-body">
              <div className="quick-grid">
                <Link className="quick-action" href="/instructor/courses/create">
                  <Plus aria-hidden="true" /> New course
                </Link>
                <Link className="quick-action" href="/instructor/assignments">
                  <ClipboardCheck aria-hidden="true" /> Grade work
                </Link>
                <Link className="quick-action" href="/instructor/messages">
                  <MessageSquare aria-hidden="true" /> Messages
                </Link>
                <Link className="quick-action" href="/instructor/earnings">
                  <Wallet aria-hidden="true" /> Earnings
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
