"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Layers,
  LifeBuoy,
  Megaphone,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Star,
  TrendingUp,
  UserCog,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { AreaTrend } from "@/components/charts/AreaTrend";
import { BarTrend } from "@/components/charts/BarTrend";
import { Avatar } from "@/components/ui/Avatar";
import { downloadCsv, formatCurrency, formatNumber, relativeDay } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { instructorById } from "@/data/instructors";
import { courses } from "@/data/courses";
import { revenueByMonth } from "@/data/transactions";
import {
  activityByDay,
  enrollmentTrendByRange,
  learnerSpark,
  moderationSubmissions,
  platformEvents,
  revenueSpark,
  systemServices,
  trendRangeOptions,
  type TrendRange,
} from "@/features/admin/data";

const eventGlyph = {
  primary: BookOpen,
  accent: MessageSquare,
  success: CreditCard,
  warning: ShieldCheck,
  danger: AlertTriangle,
};

export default function AdminDashboardPage() {
  const push = useToastStore((state) => state.push);
  const [range, setRange] = useState<TrendRange>("30d");
  const [checkedAt, setCheckedAt] = useState("2 min ago");

  const pendingApprovals = moderationSubmissions.filter((entry) => entry.status === "pending");
  const revenueTotal = revenueByMonth.reduce((sum, month) => sum + month.revenue, 0);
  const trend = enrollmentTrendByRange[range];
  const rangeEnrollments = trend.reduce((sum, point) => sum + point.enrollments, 0);
  const rangeCompletions = trend.reduce((sum, point) => sum + point.completions, 0);

  const exportReport = () => {
    downloadCsv("eduvance-platform-overview.csv", [
      { metric: "Active learners", value: 18420, period: "December 2026" },
      { metric: "Instructors", value: 12, period: "December 2026" },
      { metric: "Published courses", value: courses.length, period: "December 2026" },
      { metric: "Enrollments", value: rangeEnrollments, period: range },
      { metric: "Completions", value: rangeCompletions, period: range },
      { metric: "Revenue", value: revenueTotal, period: "Last six months" },
      { metric: "Pending course approvals", value: pendingApprovals.length, period: "Today" },
    ]);
    push({ title: "Report exported", description: "Platform overview downloaded as CSV.", tone: "success" });
  };

  const runHealthCheck = () => {
    setCheckedAt("just now");
    push({
      title: "Health check complete",
      description: "4 services checked · payments reporting provider delays.",
      tone: "warning",
    });
  };

  return (
    <>
      <PageHeader
        title="Platform overview"
        aside={<span className="badge badge-warning">5 in review</span>}
        description="Thursday, December 10 · what is happening across EDUVANCE right now."
        actions={
          <>
            <button type="button" className="btn btn-secondary" onClick={exportReport}>
              Export report
            </button>
            <Link className="btn btn-primary" href="/admin/reports">
              <TrendingUp aria-hidden="true" /> Open reports
            </Link>
          </>
        }
      />

      <div className="stat-grid" style={{ marginBottom: "var(--space-4)" }}>
        <StatCard
          label="Active learners"
          value={18420}
          icon={Users}
          tone="primary"
          delta="+8.2%"
          note="vs last month"
          spark={learnerSpark}
          sparkColor={0}
        />
        <StatCard
          label="Revenue · December"
          value={34800}
          icon={CreditCard}
          tone="success"
          delta="+11.5%"
          note="month to date"
          formatKind="currency"
          spark={revenueSpark}
          sparkColor={1}
        />
        <StatCard label="Enrollments" value={401} icon={Layers} tone="accent" delta="+7.8%" note="this month" />
        <StatCard
          label="Completion rate"
          value={68.4}
          icon={CheckCircle2}
          tone="warning"
          delta="+2.1 pts"
          note="rolling 90 days"
          formatKind="decimal1"
          suffix="%"
        />
      </div>

      <div className="admin-kpi-strip" style={{ marginBottom: "var(--space-5)" }}>
        <div className="admin-kpi">
          <span>Instructors</span>
          <strong>12</strong>
          <small>4 with courses in review</small>
        </div>
        <div className="admin-kpi">
          <span>Published courses</span>
          <strong>{courses.length}</strong>
          <small>Across 12 categories</small>
        </div>
        <div className="admin-kpi">
          <span>Pending approvals</span>
          <strong>{pendingApprovals.length}</strong>
          <small>Oldest is 6 days old</small>
        </div>
        <div className="admin-kpi">
          <span>Average course rating</span>
          <strong>4.8</strong>
          <small>From 6,214 reviews</small>
        </div>
      </div>

      <div className="split-main-aside">
        <div className="admin-stack">
          <div className="chart-card">
            <div className="chart-head">
              <div>
                <h2 className="chart-title">Enrollment & completion</h2>
                <p className="chart-sub">
                  {formatNumber(rangeEnrollments)} enrollments · {formatNumber(rangeCompletions)} completions in range
                </p>
              </div>
              <div className="segmented" role="group" aria-label="Trend range">
                {trendRangeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={range === option.value}
                    onClick={() => setRange(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="chart-body">
              <AreaTrend
                data={trend}
                xKey="label"
                series={[
                  { key: "enrollments", label: "Enrollments" },
                  { key: "completions", label: "Completions", colorIndex: 1 },
                ]}
                height={250}
              />
            </div>
            <div className="chart-legend">
              <span>
                <i style={{ "--swatch": "var(--chart-1)" } as CSSProperties} /> Enrollments
              </span>
              <span>
                <i style={{ "--swatch": "var(--chart-2)" } as CSSProperties} /> Completions
              </span>
              <span style={{ marginLeft: "auto", color: "var(--ink-3)" }}>
                {Math.round((rangeCompletions / Math.max(1, rangeEnrollments)) * 100)}% completion in range
              </span>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="chart-card">
              <div className="chart-head">
                <div>
                  <h2 className="chart-title">Revenue</h2>
                  <p className="chart-sub">Last six months · PKR</p>
                </div>
                <span className="chart-total">{formatCurrency(revenueTotal)}</span>
              </div>
              <div className="chart-body" style={{ minHeight: 200 }}>
                <BarTrend
                  data={revenueByMonth}
                  xKey="month"
                  series={[{ key: "revenue", label: "Revenue" }]}
                  height={210}
                  valueKind="currency"
                />
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-head">
                <div>
                  <h2 className="chart-title">User activity</h2>
                  <p className="chart-sub">Daily active learners and lessons, last 7 days</p>
                </div>
              </div>
              <div className="chart-body" style={{ minHeight: 200 }}>
                <BarTrend
                  data={activityByDay}
                  xKey="day"
                  series={[
                    { key: "active", label: "Active learners" },
                    { key: "lessons", label: "Lessons completed", colorIndex: 1 },
                  ]}
                  height={210}
                />
              </div>
              <div className="chart-legend">
                <span>
                  <i style={{ "--swatch": "var(--chart-1)" } as CSSProperties} /> Active learners
                </span>
                <span>
                  <i style={{ "--swatch": "var(--chart-2)" } as CSSProperties} /> Lessons
                </span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Jump back in</h2>
                <p className="card-subtitle">The queues that usually need a human today</p>
              </div>
            </div>
            <div className="card-body">
              <div className="quick-grid">
                <Link className="quick-action" href="/admin/users">
                  <UserCog aria-hidden="true" /> Manage users
                </Link>
                <Link className="quick-action" href="/admin/courses">
                  <BookOpen aria-hidden="true" /> Review courses
                </Link>
                <Link className="quick-action" href="/admin/announcements">
                  <Megaphone aria-hidden="true" /> Write announcement
                </Link>
                <Link className="quick-action" href="/admin/support">
                  <LifeBuoy aria-hidden="true" /> Open support queue
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-stack">
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Pending approvals</h2>
                <p className="card-subtitle">{pendingApprovals.length} course submissions waiting</p>
              </div>
              <Link className="section-link" href="/admin/courses">
                Queue <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="card-body" style={{ paddingTop: "var(--space-2)" }}>
              {pendingApprovals.map((entry) => {
                const instructor = instructorById(entry.instructorId);
                return (
                  <Link className="approval-item" href="/admin/courses" key={entry.id}>
                    <Avatar name={instructor.name} size="sm" accent={instructor.accent} />
                    <span className="grow">
                      <strong>{entry.title}</strong>
                      <span>
                        {instructor.name} · {entry.category}
                      </span>
                    </span>
                    <span className="approval-age">{relativeDay(entry.submittedAt)}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Platform events</h2>
                <p className="card-subtitle">Latest operational activity</p>
              </div>
            </div>
            <div className="card-body" style={{ paddingTop: "var(--space-3)" }}>
              <div className="feed">
                {platformEvents.map((event) => {
                  const Glyph = eventGlyph[event.tone];
                  const body = (
                    <>
                      <div className="feed-body">
                        {event.title}
                        <time>
                          {event.detail} · {event.time}
                        </time>
                      </div>
                    </>
                  );
                  return (
                    <div className="feed-item" key={event.id}>
                      <span className="feed-glyph" data-tone={event.tone} aria-hidden="true">
                        <Glyph />
                      </span>
                      {event.href ? <Link className="feed-body" href={event.href}>{event.title}<time>{event.detail} · {event.time}</time></Link> : body}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">System status</h2>
                <p className="card-subtitle">Checked {checkedAt}</p>
              </div>
              <button type="button" className="btn-icon btn-icon-sm" aria-label="Run health check" onClick={runHealthCheck}>
                <RefreshCw aria-hidden="true" />
              </button>
            </div>
            <div className="card-body" style={{ paddingTop: "var(--space-2)" }}>
              {systemServices.map((service) => (
                <div className="system-row" key={service.name}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <i className="status-dot" data-status={service.status} aria-hidden="true" />
                    {service.name}
                  </span>
                  <span style={{ color: service.status === "degraded" ? "var(--warning)" : "var(--ink-3)" }}>
                    {service.detail}
                  </span>
                </div>
              ))}
              <p className="hint" style={{ marginTop: 10 }}>
                Payments are slow at the provider. Refunds queue normally.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="card-body" style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
              <span className="feed-glyph" data-tone="success" aria-hidden="true">
                <Star />
              </span>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--ink)" }}>4.8 average rating</p>
                <p className="admin-meta">Up 0.1 from last quarter · 6,214 reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
