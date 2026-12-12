"use client";

import { useState } from "react";
import { BookOpen, Clock, Download, TrendingUp } from "lucide-react";
import { instructorMonthly, studioCourses, studioMetrics } from "@/data/instructor-studio";
import { downloadCsv, formatCurrency } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { AreaTrend } from "@/components/charts/AreaTrend";
import { BarTrend } from "@/components/charts/BarTrend";
import { DonutBreakdown } from "@/components/charts/DonutBreakdown";
import { EmptyState } from "@/components/ui/Feedback";
import { BarChart3 } from "lucide-react";

export default function InstructorAnalyticsPage() {
  const [period, setPeriod] = useState("90");

  const monthly =
    period === "30" ? instructorMonthly.slice(-2) : period === "90" ? instructorMonthly.slice(-4) : instructorMonthly;
  const revenue = monthly.reduce((total, month) => total + month.revenue, 0);
  const enrollments = monthly.reduce((total, month) => total + month.enrollments, 0);
  const completion = Math.round(monthly.reduce((total, month) => total + month.completion, 0) / monthly.length);

  return (
    <>
      <PageHeader
        title="Analytics"
        description="How the courses are being used: revenue, enrollment, completion, and where learners come from."
        actions={
          <>
            <div className="segmented" role="group" aria-label="Reporting period">
              {[
                { value: "30", label: "30 days" },
                { value: "90", label: "90 days" },
                { value: "365", label: "12 months" },
              ].map((option) => (
                <button key={option.value} type="button" aria-pressed={period === option.value} onClick={() => setPeriod(option.value)}>
                  {option.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                downloadCsv(
                  "eduvance-analytics.csv",
                  instructorMonthly.map((month) => ({ month: month.month, revenue: month.revenue, enrollments: month.enrollments, completion: month.completion })),
                )
              }
            >
              <Download aria-hidden="true" /> Export
            </button>
          </>
        }
      />

      <div className="stat-grid">
        <StatCard label="Revenue" value={revenue} formatKind="currency" icon={TrendingUp} tone="accent" delta="+10.8%" note="vs previous period" />
        <StatCard label="Enrollments" value={enrollments} icon={BookOpen} tone="primary" delta="+14.2%" note="new learners" />
        <StatCard label="Avg completion" value={completion} suffix="%" icon={BarChart3} tone="warning" delta="+6 pts" note="courses finished" />
        <StatCard label="Watch hours" value={studioMetrics.reduce((total, metric) => total + metric.hours, 0)} icon={Clock} tone="success" delta="+9.4%" note="lesson time" />
      </div>

      <div className="grid grid-2" style={{ marginTop: "var(--space-4)" }}>
        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Revenue</h2>
              <p className="chart-sub">Instructor share · PKR</p>
            </div>
            <div className="chart-total">{formatCurrency(revenue)}</div>
          </div>
          <AreaTrend data={monthly} xKey="month" series={[{ key: "revenue", label: "Revenue" }]} height={240} valueKind="currency" />
        </div>
        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Completion rate</h2>
              <p className="chart-sub">Share of enrolled learners finishing</p>
            </div>
          </div>
          <BarTrend data={monthly} xKey="month" series={[{ key: "completion", label: "Completion %", colorIndex: 1 }]} height={240} />
        </div>
        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Watch hours</h2>
              <p className="chart-sub">Lesson time per month</p>
            </div>
          </div>
          <BarTrend data={studioMetrics} xKey="month" series={[{ key: "hours", label: "Hours", colorIndex: 2 }]} height={220} />
        </div>
        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Where learners come from</h2>
              <p className="chart-sub">Traffic that led to an enrollment</p>
            </div>
          </div>
          <DonutBreakdown
            data={[
              { name: "Catalogue search", value: 46 },
              { name: "Instructor profile", value: 24 },
              { name: "Direct link", value: 18 },
              { name: "Institution", value: 12 },
            ]}
            centerValue="412"
            centerLabel="Enrollments"
            height={220}
          />
        </div>
      </div>

      <section className="card" style={{ marginTop: "var(--space-4)" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Course comparison</h2>
            <p className="card-subtitle">All studio courses · sample data</p>
          </div>
        </div>
        <div className="table-wrap" style={{ border: 0, borderRadius: 0, marginTop: 12 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Course</th>
                <th className="num">Students</th>
                <th className="num">Rating</th>
                <th className="num">Revenue</th>
                <th>Completion</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {studioCourses.map((course) => (
                <tr key={course.id}>
                  <td><span className="cell-strong">{course.title}</span></td>
                  <td className="num">{course.students.toLocaleString("en-US")}</td>
                  <td className="num">{course.rating ? course.rating.toFixed(1) : "–"}</td>
                  <td className="num">{formatCurrency(course.revenue)}</td>
                  <td>
                    <div className="mini-progress" style={{ maxWidth: 140 }}>
                      <div className="progress">
                        <div className="progress-bar" style={{ width: `${course.completion}%` }} />
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-neutral" style={{ textTransform: "capitalize" }}>{course.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {studioCourses.length === 0 ? <EmptyState icon={<BarChart3 />} title="No data yet" description="Analytics appear after your first course is published." /> : null}
      </section>
    </>
  );
}
