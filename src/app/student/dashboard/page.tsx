"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Play,
  Sparkles,
  Target,
  Trophy,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { courseById, courses, lessonCount } from "@/data/courses";
import { assignments } from "@/data/assignments";
import { upcomingEvents } from "@/data/events";
import { formatShortDate, pct, relativeDay } from "@/lib/utils";
import { StatCard } from "@/components/dashboard/StatCard";
import { AreaTrend } from "@/components/charts/AreaTrend";
import { CourseCover } from "@/components/courses/CourseCover";
import { CourseCard } from "@/components/courses/CourseCard";

const weekData = [
  { day: "Mon", minutes: 38 },
  { day: "Tue", minutes: 52 },
  { day: "Wed", minutes: 24 },
  { day: "Thu", minutes: 66 },
  { day: "Fri", minutes: 45 },
  { day: "Sat", minutes: 80 },
  { day: "Sun", minutes: 32 },
];

const lastWeekData = [
  { day: "Mon", minutes: 22 },
  { day: "Tue", minutes: 31 },
  { day: "Wed", minutes: 48 },
  { day: "Thu", minutes: 28 },
  { day: "Fri", minutes: 36 },
  { day: "Sat", minutes: 52 },
  { day: "Sun", minutes: 18 },
];

const streakDays = [
  { label: "M", done: true },
  { label: "T", done: true },
  { label: "W", done: true },
  { label: "T", done: true },
  { label: "F", done: true },
  { label: "S", done: true },
  { label: "S", done: false, today: true },
];

export default function StudentDashboardPage() {
  const enrolledIds = useAppStore((state) => state.enrolledCourseIds);
  const completedIds = useAppStore((state) => state.completedLessonIds);
  const [range, setRange] = useState<"week" | "last">("week");

  const enrolledCourses = useMemo(
    () => courses.filter((course) => enrolledIds.includes(course.id)),
    [enrolledIds],
  );

  const progressList = useMemo(
    () =>
      enrolledCourses.map((course) => {
        const lessons = course.modules.flatMap((module) => module.lessons);
        const done = lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
        const next = lessons.find((lesson) => !completedIds.includes(lesson.id));
        return {
          course,
          done,
          total: lessons.length,
          next,
          progress: pct(done, lessons.length),
        };
      }),
    [enrolledCourses, completedIds],
  );

  const nextUp = useMemo(
    () =>
      [...progressList]
        .filter((entry) => entry.next)
        .sort((a, b) => b.progress - a.progress)[0] ?? progressList[0],
    [progressList],
  );

  const deadlines = assignments
    .filter((assignment) => assignment.status === "pending" || assignment.status === "overdue")
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 4);

  const liveClasses = upcomingEvents.filter((event) => event.kind === "live").slice(0, 3);

  const recommended = courses.filter((course) => !enrolledIds.includes(course.id)).slice(0, 3);

  const totalLessonsEnrolled = enrolledCourses.reduce((sum, course) => sum + lessonCount(course), 0);

  return (
    <>
      <section className="welcome-band">
        <div>
          <h1 className="welcome-title">Good morning, Ayesha.</h1>
          <p className="welcome-sub">
            <span>Thursday, December 10</span>
            <span className="dot-sep" />
            <span>4 assignments due this week</span>
            <span className="dot-sep" />
            <span>12-day learning streak</span>
          </p>
        </div>
        <div className="welcome-actions">
          <Link className="btn btn-secondary" href="/student/discover">
            Browse catalogue
          </Link>
          <Link
            className="btn btn-primary"
            href={nextUp ? `/student/learn/${nextUp.course.id}` : "/student/courses"}
          >
            <Play aria-hidden="true" /> Resume learning
          </Link>
        </div>
      </section>

      <div className="stat-grid" style={{ marginBottom: "var(--space-4)" }}>
        <StatCard label="Courses in progress" value={enrolledCourses.length} icon={BookOpen} tone="primary" note="Across 4 categories" />
        <StatCard label="Lessons completed" value={completedIds.length} icon={CheckCircle2} tone="accent" delta="+6 this week" note={`of ${totalLessonsEnrolled}`} />
        <StatCard label="Learning hours" value={38.5} formatKind="decimal1" icon={Clock} tone="warning" delta="+4.2h" note="this week" />
        <StatCard label="Current streak" value={12} suffix=" days" icon={Flame} tone="danger" note="Personal best: 21" />
      </div>

      <div className="dash-split" style={{ marginBottom: "var(--space-6)" }}>
        <div className="stack">
          {nextUp ? (
            <article className="continue-card">
              <CourseCover course={nextUp.course} />
              <div className="continue-body">
                <p className="continue-eyebrow">
                  <i /> Continue where you left off
                </p>
                <h2 className="continue-title">{nextUp.course.title}</h2>
                <p className="continue-lesson">
                  <Play aria-hidden="true" /> Next: {nextUp.next?.title ?? "Review the course"}
                </p>
                <div className="continue-progress">
                  <div className="progress">
                    <div className="progress-bar" style={{ width: `${nextUp.progress}%` }} />
                  </div>
                  <span>
                    {nextUp.done}/{nextUp.total} lessons · {nextUp.progress}%
                  </span>
                </div>
              </div>
              <Link className="btn btn-primary" href={`/student/learn/${nextUp.course.id}`}>
                Resume <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          ) : null}

          <div className="chart-card">
            <div className="chart-head">
              <div>
                <h2 className="chart-title">Weekly learning activity</h2>
                <p className="chart-sub">Minutes spent learning, by day</p>
              </div>
              <div className="segmented" role="group" aria-label="Activity range">
                <button type="button" aria-pressed={range === "week"} onClick={() => setRange("week")}>
                  This week
                </button>
                <button type="button" aria-pressed={range === "last"} onClick={() => setRange("last")}>
                  Last week
                </button>
              </div>
            </div>
            <div className="chart-body">
              <AreaTrend
                data={range === "week" ? weekData : lastWeekData}
                xKey="day"
                series={[{ key: "minutes", label: "Minutes learned" }]}
                height={228}
              />
            </div>
            <div className="chart-legend">
              <span>
                <i style={{ "--swatch": "var(--chart-1)" } as React.CSSProperties} /> Learning minutes
              </span>
              <span style={{ marginLeft: "auto", color: "var(--ink-3)" }}>
                {range === "week" ? "337 min this week" : "235 min last week"}
              </span>
            </div>
          </div>

          <section className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">My courses</h2>
                <p className="card-subtitle">{enrolledCourses.length} enrolled · keep the momentum</p>
              </div>
              <Link className="section-link" href="/student/courses">
                All courses <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="card-body stack-sm">
              {progressList.slice(0, 4).map(({ course, done, total, progress }) => (
                <Link className="enrolled-card" href={`/student/courses/${course.id}`} key={course.id}>
                  <CourseCover course={course} />
                  <div className="enrolled-body">
                    <p className="enrolled-title">{course.title}</p>
                    <p className="enrolled-sub">
                      {course.modules.length} modules · {total} lessons
                    </p>
                    <div className="enrolled-progress">
                      <div className="progress">
                        <div className="progress-bar" style={{ width: `${progress}%` }} />
                      </div>
                      <span>{progress}%</span>
                    </div>
                  </div>
                  <ChevronRight size={16} aria-hidden="true" style={{ color: "var(--ink-3)", alignSelf: "center" }} />
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="stack">
          <div className="card">
            <div className="card-body">
              <div className="streak">
                <span className="streak-flame" aria-hidden="true">
                  <Flame />
                </span>
                <div>
                  <p className="streak-value">12 days</p>
                  <p className="streak-caption">Current learning streak</p>
                </div>
                <span className="badge badge-warning" style={{ marginLeft: "auto" }}>
                  Personal best 21
                </span>
              </div>
              <div className="streak-days" aria-label="This week's streak">
                {streakDays.map((day, index) => (
                  <span
                    key={index}
                    className={`streak-day${day.done ? " is-done" : ""}${day.today ? " is-today" : ""}`}
                    title={day.done ? "Practised" : "Today"}
                  >
                    {day.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Upcoming deadlines</h2>
                <p className="card-subtitle">Next seven days</p>
              </div>
              <Link className="section-link" href="/student/calendar">
                Calendar
              </Link>
            </div>
            <div className="card-body" style={{ paddingTop: "var(--space-2)" }}>
              {deadlines.map((assignment) => {
                const course = courseById(assignment.courseId);
                const [month, day] = formatShortDate(assignment.due).split(" ");
                return (
                  <div className="deadline" key={assignment.id}>
                    <div className="deadline-date" aria-hidden="true">
                      <span>{month}</span>
                      <strong>{day}</strong>
                    </div>
                    <div className="deadline-body">
                      <strong>{assignment.title}</strong>
                      <span>
                        {course?.title ?? "Course"} · {relativeDay(assignment.due)}
                      </span>
                    </div>
                    {assignment.status === "overdue" ? (
                      <span className="badge badge-danger">Overdue</span>
                    ) : (
                      <span className="badge badge-neutral">{assignment.points} pts</span>
                    )}
                  </div>
                );
              })}
              <Link className="btn btn-secondary btn-sm btn-block" href="/student/assignments" style={{ marginTop: 12 }}>
                View all assignments
              </Link>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Live classes</h2>
                <p className="card-subtitle">Join from the calendar</p>
              </div>
              <Video size={16} aria-hidden="true" style={{ color: "var(--ink-3)" }} />
            </div>
            <div className="card-body stack-sm" style={{ paddingTop: "var(--space-3)" }}>
              {liveClasses.map((event) => (
                <div className="live-card" key={event.id}>
                  <div className="live-top">
                    <span className="live-time">{event.time}</span>
                    <span className="badge badge-primary">{formatShortDate(event.date)}</span>
                  </div>
                  <p className="live-title">{event.title}</p>
                  <div className="live-meta">
                    <span>
                      <BookOpen aria-hidden="true" /> {event.course}
                    </span>
                    <span>
                      <Users aria-hidden="true" /> {event.location}
                    </span>
                  </div>
                </div>
              ))}
              <Link className="btn btn-secondary btn-sm btn-block" href="/student/calendar">
                <CalendarDays aria-hidden="true" /> Open class calendar
              </Link>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Recent achievements</h2>
              <Trophy size={16} aria-hidden="true" style={{ color: "var(--ink-3)" }} />
            </div>
            <div className="card-body">
              <div className="achievements">
                <span className="achievement">
                  <i>
                    <Flame aria-hidden="true" />
                  </i>
                  12-day streak
                </span>
                <span className="achievement">
                  <i>
                    <Award aria-hidden="true" />
                  </i>
                  First certificate
                </span>
                <span className="achievement">
                  <i>
                    <Target aria-hidden="true" />
                  </i>
                  Quiz ace
                </span>
                <span className="achievement">
                  <i>
                    <Zap aria-hidden="true" />
                  </i>
                  Fast starter
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="section-head">
          <h2 className="section-title">
            <span className="idx">04</span>Recommended for you
          </h2>
          <Link className="section-link" href="/student/discover">
            Discover more <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-3">
          {recommended.map((course) => (
            <CourseCard key={course.id} course={course} href={`/student/courses/${course.id}`} />
          ))}
        </div>
      </section>
    </>
  );
}
