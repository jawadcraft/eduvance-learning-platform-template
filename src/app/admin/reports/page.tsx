"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Download, Printer } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { AreaTrend } from "@/components/charts/AreaTrend";
import { BarTrend } from "@/components/charts/BarTrend";
import { downloadCsv, formatCurrency, formatNumber } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";
import { instructors } from "@/data/instructors";
import {
  reportEngagementSeries,
  reportRangeFactor,
  reportRevenueSeries,
  reportSummaryByRange,
  type TrendRange,
} from "@/features/admin/data";

const rangeOptions: Array<{ value: TrendRange; label: string }> = [
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "12m", label: "Last 12 months" },
];

const truncate = (value: string, max = 20) => (value.length > max ? `${value.slice(0, max - 1)}…` : value);

export default function AdminReportsPage() {
  const push = useToastStore((state) => state.push);
  const [range, setRange] = useState<TrendRange>("30d");
  const summary = reportSummaryByRange[range];
  const revenueSeries = reportRevenueSeries[range];
  const engagementSeries = reportEngagementSeries[range];

  const instructorData = useMemo(
    () =>
      [...instructors]
        .sort((a, b) => b.studentCount - a.studentCount)
        .slice(0, 6)
        .map((instructor) => ({
          name: instructor.name.replace("Dr. ", "").split(" ").slice(-1)[0],
          learners: instructor.studentCount,
        })),
    [],
  );

  const courseData = useMemo(
    () =>
      [...courses]
        .sort((a, b) => b.studentCount - a.studentCount)
        .slice(0, 6)
        .map((course) => ({ name: truncate(course.title, 18), learners: course.studentCount })),
    [],
  );

  const categoryRows = useMemo(
    () =>
      categories
        .map((category) => {
          const categoryCourses = courses.filter((course) => course.category === category.name);
          const learners = categoryCourses.reduce((total, course) => total + course.studentCount, 0);
          const revenue = Math.round(
            categoryCourses.reduce((total, course) => total + course.studentCount * course.price, 0) *
              reportRangeFactor[range],
          );
          const rating = categoryCourses.length
            ? categoryCourses.reduce((total, course) => total + course.rating, 0) / categoryCourses.length
            : 0;
          const completion = 58 + ((category.name.length * 7) % 24);
          return {
            category: category.name,
            courses: categoryCourses.length,
            learners,
            revenue,
            rating,
            completion,
          };
        })
        .sort((a, b) => b.revenue - a.revenue),
    [range],
  );

  const totals = categoryRows.reduce(
    (acc, row) => ({
      courses: acc.courses + row.courses,
      learners: acc.learners + row.learners,
      revenue: acc.revenue + row.revenue,
      completion: acc.completion + row.completion,
    }),
    { courses: 0, learners: 0, revenue: 0, completion: 0 },
  );

  const exportCsv = () => {
    downloadCsv(
      `eduvance-report-${range}.csv`,
      categoryRows.map((row) => ({
        Category: row.category,
        Courses: row.courses,
        Learners: row.learners,
        Revenue: row.revenue,
        "Avg rating": row.rating.toFixed(2),
        "Completion %": row.completion,
      })),
    );
    push({ title: "Report exported", description: `Category summary · ${rangeOptions.find((option) => option.value === range)?.label}.`, tone: "success" });
  };

  return (
    <>
      <PageHeader
        title="Reports"
        description="Platform performance across revenue, engagement, instructors, and catalogue demand."
        actions={
          <div className="report-filter no-print">
            <label className="sr-only" htmlFor="report-range">
              Report range
            </label>
            <select
              id="report-range"
              className="select"
              value={range}
              onChange={(event) => setRange(event.target.value as TrendRange)}
            >
              {rangeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <button type="button" className="btn btn-secondary" onClick={exportCsv}>
              <Download aria-hidden="true" /> Export CSV
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
              <Printer aria-hidden="true" /> Print / PDF
            </button>
          </div>
        }
      />

      <div className="admin-kpi-strip" style={{ marginBottom: "var(--space-3)" }}>
        <div className="admin-kpi">
          <span>Revenue</span>
          <strong className="mono">{formatCurrency(summary.revenue)}</strong>
          <small style={{ color: "var(--success)" }}>{summary.delta} vs previous period</small>
        </div>
        <div className="admin-kpi">
          <span>New enrollments</span>
          <strong className="mono">{formatNumber(summary.enrollments)}</strong>
          <small>Paid and free seats</small>
        </div>
        <div className="admin-kpi">
          <span>Completion rate</span>
          <strong className="mono">{summary.completionRate.toFixed(1)}%</strong>
          <small>Course completions in range</small>
        </div>
        <div className="admin-kpi">
          <span>Refund rate</span>
          <strong className="mono">{summary.refundRate.toFixed(1)}%</strong>
          <small>Below the 5% policy ceiling</small>
        </div>
      </div>

      <div className="admin-facts">
        <span>
          <strong>{summary.activeInstructors}</strong> active instructors
        </span>
        <span>
          <strong>{summary.avgRating.toFixed(1)}</strong> average course rating
        </span>
        <span>
          <strong>{formatNumber(engagementSeries[engagementSeries.length - 1].active)}</strong> active learners at period end
        </span>
        <span>
          <strong>{formatCurrency(Math.round(summary.revenue / Math.max(1, summary.enrollments)))}</strong> revenue per enrollment
        </span>
      </div>

      <div className="report-grid">
        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Revenue & refunds</h2>
              <p className="chart-sub">Gross captured revenue against refunds</p>
            </div>
            <span className="chart-total mono">{formatCurrency(summary.revenue)}</span>
          </div>
          <div className="chart-body">
            <BarTrend
              data={revenueSeries}
              xKey="period"
              series={[
                { key: "revenue", label: "Revenue" },
                { key: "refunds", label: "Refunds", colorIndex: 4 },
              ]}
              height={240}
              valueKind="currency"
            />
          </div>
          <div className="chart-legend">
            <span>
              <i style={{ "--swatch": "var(--chart-1)" } as CSSProperties} /> Revenue
            </span>
            <span>
              <i style={{ "--swatch": "var(--chart-5)" } as CSSProperties} /> Refunds
            </span>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Engagement</h2>
              <p className="chart-sub">Active learners and course completions</p>
            </div>
          </div>
          <div className="chart-body">
            <AreaTrend
              data={engagementSeries}
              xKey="period"
              series={[
                { key: "active", label: "Active learners" },
                { key: "completions", label: "Completions", colorIndex: 1 },
              ]}
              height={240}
            />
          </div>
          <div className="chart-legend">
            <span>
              <i style={{ "--swatch": "var(--chart-1)" } as CSSProperties} /> Active learners
            </span>
            <span>
              <i style={{ "--swatch": "var(--chart-2)" } as CSSProperties} /> Completions
            </span>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Instructor performance</h2>
              <p className="chart-sub">Learners reached · top six instructors</p>
            </div>
          </div>
          <div className="chart-body">
            <BarTrend data={instructorData} xKey="name" series={[{ key: "learners", label: "Learners" }]} height={240} vertical />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Course popularity</h2>
              <p className="chart-sub">Total learners · top six courses</p>
            </div>
          </div>
          <div className="chart-body">
            <BarTrend
              data={courseData}
              xKey="name"
              series={[{ key: "learners", label: "Learners", colorIndex: 2 }]}
              height={240}
              vertical
            />
          </div>
        </div>
      </div>

      <section className="card" style={{ marginTop: "var(--space-5)" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Category summary</h2>
            <p className="card-subtitle">
              Revenue scaled to the selected range · {rangeOptions.find((option) => option.value === range)?.label}
            </p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm no-print" onClick={exportCsv}>
            <Download aria-hidden="true" /> Export table
          </button>
        </div>
        <div className="card-body" style={{ paddingTop: "var(--space-3)" }}>
          <div className="table-wrap" style={{ border: 0 }}>
            <table className="table" style={{ minWidth: 640 }}>
              <thead>
                <tr>
                  <th>Category</th>
                  <th className="num">Courses</th>
                  <th className="num">Learners</th>
                  <th className="num">Revenue</th>
                  <th className="num">Avg rating</th>
                  <th className="num">Completion</th>
                </tr>
              </thead>
              <tbody>
                {categoryRows.map((row) => (
                  <tr key={row.category}>
                    <td className="cell-strong">{row.category}</td>
                    <td className="num">{row.courses}</td>
                    <td className="num">{formatNumber(row.learners)}</td>
                    <td className="num mono">{formatCurrency(row.revenue)}</td>
                    <td className="num">{row.rating ? row.rating.toFixed(1) : "–"}</td>
                    <td className="num">{row.completion}%</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="admin-totals-row">
                  <td>Total</td>
                  <td className="num">{totals.courses}</td>
                  <td className="num">{formatNumber(totals.learners)}</td>
                  <td className="num mono">{formatCurrency(totals.revenue)}</td>
                  <td className="num">{summary.avgRating.toFixed(1)}</td>
                  <td className="num">{Math.round(totals.completion / categoryRows.length)}%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
