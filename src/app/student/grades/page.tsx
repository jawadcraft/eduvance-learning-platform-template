"use client";

import { Download } from "lucide-react";
import { courseGrades, gpa } from "@/data/academic";
import { courseById } from "@/data/courses";
import { instructorById } from "@/data/instructors";
import { downloadCsv, formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProgressRing } from "@/components/ui/Feedback";
import { BarTrend } from "@/components/charts/BarTrend";
import { DonutBreakdown } from "@/components/charts/DonutBreakdown";

export default function GradesPage() {
  const letters = ["A", "A-", "B+", "B", "C+"] as const;
  const distribution = letters.map((letter) => ({
    letter,
    courses: courseGrades.filter((grade) => grade.letter === letter).length,
  }));
  const average = Math.round(courseGrades.reduce((total, grade) => total + grade.grade, 0) / courseGrades.length);

  return (
    <>
      <PageHeader
        title="Grades"
        description="One record for assignments, quizzes, and course completion. Sample data, real calculations."
        actions={
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              downloadCsv(
                "eduvance-grades.csv",
                courseGrades.map((grade) => ({
                  course: courseById(grade.courseId)?.title ?? grade.courseId,
                  letter: grade.letter,
                  grade: grade.grade,
                  credits: grade.credits,
                  completed: grade.completed,
                  assignments: grade.breakdown.assignments,
                  quizzes: grade.breakdown.quizzes,
                  participation: grade.breakdown.participation,
                })),
              )
            }
          >
            <Download aria-hidden="true" /> Export transcript
          </button>
        }
      />

      <section className="grades-hero">
        <div>
          <span className="margin-mark">
            <span className="square" /> Academic record · Fall 2026
          </span>
          <div className="gpa-hero" style={{ marginTop: 14 }}>
            <div>
              <div className="gpa-value">{gpa.toFixed(2)}</div>
              <div className="gpa-scale">Cumulative GPA · 4.0 scale</div>
            </div>
            <div className="gpa-facts">
              <div>
                <strong>21</strong>
                <span>credits earned</span>
              </div>
              <div>
                <strong>{courseGrades.length}</strong>
                <span>graded courses</span>
              </div>
              <div>
                <strong>{average}%</strong>
                <span>weighted average</span>
              </div>
            </div>
          </div>
        </div>
        <ProgressRing value={average} size={112} label="Average" />
      </section>

      <div className="dash-split-wide" style={{ marginTop: "var(--space-4)" }}>
        <div className="stack">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2 className="section-title">
              <span className="idx">01</span> Course grades
            </h2>
            <span style={{ fontSize: 11, color: "var(--ink-3)" }}>Updated December 10</span>
          </div>
          {courseGrades.map((grade) => {
            const course = courseById(grade.courseId);
            if (!course) return null;
            const instructor = instructorById(course.instructorId);
            const tone = grade.letter.startsWith("A") ? "is-a" : grade.letter.startsWith("B") ? "is-b" : "is-c";
            return (
              <article className="grade-course-card" key={grade.courseId}>
                <div className="row-between" style={{ alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0 }}>
                    <h3>{course.title}</h3>
                    <p>
                      {instructor.name} · {grade.credits} credits ·{" "}
                      {grade.completed <= "2026-12-10" ? `Completed ${formatDate(grade.completed)}` : `Ends ${formatDate(grade.completed)}`}
                    </p>
                  </div>
                  <span className={`grade-pill ${tone}`} style={{ fontSize: 14, height: 30, minWidth: 46 }}>
                    {grade.letter}
                  </span>
                </div>
                <div className="grade-breakdown">
                  {(
                    [
                      ["Assignments", grade.breakdown.assignments],
                      ["Quizzes", grade.breakdown.quizzes],
                      ["Participation", grade.breakdown.participation],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <div className="progress">
                        <div className="progress-bar" style={{ width: `${value}%` }} />
                      </div>
                      <strong className="tabular">{value}</strong>
                    </div>
                  ))}
                </div>
                <p className="grade-feedback">
                  <span>Instructor note</span>“{grade.feedback}”
                </p>
              </article>
            );
          })}
        </div>

        <div className="stack">
          <div className="chart-card">
            <div className="chart-head">
              <div>
                <h2 className="chart-title">Grade distribution</h2>
                <p className="chart-sub">Courses by letter grade</p>
              </div>
            </div>
            <BarTrend data={distribution} xKey="letter" series={[{ key: "courses", label: "Courses" }]} height={180} />
          </div>

          <div className="chart-card">
            <div className="chart-head">
              <div>
                <h2 className="chart-title">Where the grades come from</h2>
                <p className="chart-sub">Weighted contribution across all courses</p>
              </div>
            </div>
            <DonutBreakdown
              data={[
                { name: "Assignments", value: 52 },
                { name: "Quizzes", value: 31 },
                { name: "Participation", value: 17 },
              ]}
              centerValue="100%"
              centerLabel="Graded"
              height={170}
            />
            <div className="chart-legend">
              <span>
                <i style={{ "--swatch": "var(--chart-1)" } as React.CSSProperties} /> Assignments
              </span>
              <span>
                <i style={{ "--swatch": "var(--chart-2)" } as React.CSSProperties} /> Quizzes
              </span>
              <span>
                <i style={{ "--swatch": "var(--chart-3)" } as React.CSSProperties} /> Participation
              </span>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Transcript notes</h2>
            </div>
            <div className="card-body" style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6 }}>
              <p>
                This record is generated from representative sample data. Grades are calculated from
                the breakdown shown on each course, weighted as assignments 50%, quizzes 30%, and
                participation 20%.
              </p>
              <p style={{ marginTop: 8 }}>
                Official transcripts are issued by your institution. EDUVANCE certificates record
                completion, hours, and grade band.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
