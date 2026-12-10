"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Clock,
  Download,
  FileText,
  Play,
  Users,
} from "lucide-react";
import type { Course } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { computeCourseProgress } from "@/hooks/useCourseProgress";
import { instructorById } from "@/data/instructors";
import { reviewsByCourse } from "@/data/reviews";
import { assignments } from "@/data/assignments";
import { formatDate } from "@/lib/utils";
import { CourseCover } from "@/components/courses/CourseCover";
import { Avatar } from "@/components/ui/Avatar";
import { Stars } from "@/components/ui/Stars";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ProgressRing } from "@/components/ui/Feedback";

const announcements = [
  {
    title: "Resource pack updated",
    body: "The token worksheet now includes a dark-theme example. Re-download if you grabbed it last week.",
    time: "2 days ago · Zara Siddiqui",
  },
  {
    title: "Live critique moved to Thursday",
    body: "Same time, same room. Bring one screen you are stuck on, not a finished deck.",
    time: "5 days ago · Zara Siddiqui",
  },
];

export function StudentCourseDetail({ course }: { course: Course }) {
  const completedIds = useAppStore((state) => state.completedLessonIds);
  const enrolledIds = useAppStore((state) => state.enrolledCourseIds);
  const toggleLesson = useAppStore((state) => state.toggleLessonComplete);
  const toggleEnrollment = useAppStore((state) => state.toggleEnrollment);
  const push = useToastStore((state) => state.push);
  const enrolled = enrolledIds.includes(course.id);
  const progress = computeCourseProgress(course, completedIds);
  const instructor = instructorById(course.instructorId);
  const courseReviews = reviewsByCourse(course.id);
  const courseAssignments = assignments.filter((assignment) => assignment.courseId === course.id);

  return (
    <>
      <div className="course-breadcrumb" style={{ marginBottom: 16 }}>
        <Link href="/student/courses">My courses</Link> <span>/</span> <span>{course.title}</span>
      </div>

      <section className="student-course-hero">
        <CourseCover course={course} />
        <div className="student-course-hero-main">
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span className="badge badge-primary">{course.category}</span>
            <span className="badge badge-neutral">{course.level}</span>
            <span className="badge badge-outline">{course.id.replace("crs-", "EDU-")}</span>
          </div>
          <h1>{course.title}</h1>
          <p>{course.subtitle}</p>
          <div className="course-hero-meta">
            <span>
              <Users aria-hidden="true" /> {course.studentCount.toLocaleString("en-US")} enrolled
            </span>
            <span>
              <Clock aria-hidden="true" /> {course.durationHours} hours
            </span>
            <span>
              <FileText aria-hidden="true" /> {progress.total} lessons
            </span>
          </div>
          <div className="student-course-progress">
            <div className="progress progress-lg">
              <div className="progress-bar" style={{ width: `${progress.progress}%` }} />
            </div>
            <span>
              {progress.done} of {progress.total} lessons · {progress.progress}%
            </span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {enrolled ? (
              <Link className="btn btn-primary" href={`/student/learn/${course.id}`}>
                <Play aria-hidden="true" />
                {progress.progress === 0 ? "Start course" : progress.progress === 100 ? "Review course" : "Continue learning"}
              </Link>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  toggleEnrollment(course.id);
                  push({ tone: "success", title: "Enrolled · demo", description: course.title });
                }}
              >
                <Play aria-hidden="true" /> Enroll in course
              </button>
            )}
            <Link className="btn btn-secondary" href={`/courses/${course.slug}`}>
              Public course page
            </Link>
          </div>
          {!enrolled ? (
            <div className="inline-alert" data-tone="info" style={{ maxWidth: 560 }}>
              <span>You are previewing this course. Enroll to keep progress, notes, and certificates together.</span>
            </div>
          ) : null}
        </div>
        <div className="student-course-ring">
          <ProgressRing value={progress.progress} label="Complete" />
          <p>Next up</p>
          <strong>{progress.next?.title ?? "All lessons done"}</strong>
        </div>
      </section>

      <div className="dash-split" style={{ marginTop: "var(--space-5)" }}>
        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">About this course</h2>
            </div>
            <div className="card-body">
              <p style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7, maxWidth: "72ch" }}>
                {course.description}
              </p>
              <div className="objectives-grid" style={{ marginTop: 18 }}>
                {course.objectives.map((objective) => (
                  <div className="objective" key={objective}>
                    <CheckCircle2 aria-hidden="true" />
                    {objective}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Curriculum</h2>
                <p className="card-subtitle">
                  {course.modules.length} modules · {progress.total} lessons
                </p>
              </div>
              <Link className="section-link" href={`/student/learn/${course.id}`}>
                Open player →
              </Link>
            </div>
            <div className="card-body">
              {course.modules.map((module, index) => (
                <div className="module-block" key={module.id}>
                  <div className="module-head module-head-static">
                    <span className="module-index">{index + 1}</span>
                    <span className="module-title">{module.title}</span>
                    <span className="module-meta">{module.lessons.length} lessons</span>
                  </div>
                  <div className="module-body lesson-rows">
                    {module.lessons.map((lesson) => {
                      const done = completedIds.includes(lesson.id);
                      return (
                        <div className="lesson-row" key={lesson.id}>
                          <button
                            type="button"
                            className={`lesson-check-btn${done ? " is-done" : ""}`}
                            onClick={() => {
                              toggleLesson(lesson.id);
                              push({
                                tone: done ? "info" : "success",
                                title: done ? "Marked incomplete" : "Lesson complete",
                                description: lesson.title,
                              });
                            }}
                            aria-label={done ? `Mark ${lesson.title} incomplete` : `Mark ${lesson.title} complete`}
                            aria-pressed={done}
                          >
                            {done ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
                          </button>
                          <span className="lesson-title">{lesson.title}</span>
                          <span className="badge badge-neutral">{lesson.type}</span>
                          <span className="lesson-dur">{lesson.duration}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Course resources</h2>
            </div>
            <div className="card-body">
              {[
                { name: "Course workbook", meta: "PDF · 2.4 MB" },
                { name: "Lesson slides", meta: "ZIP · 18.6 MB" },
                { name: "Reference pack", meta: "PDF · 1.1 MB" },
              ].map((resource) => (
                <div className="list-row" key={resource.name}>
                  <span className="feed-glyph" data-tone="primary">
                    <FileText aria-hidden="true" />
                  </span>
                  <div className="grow">
                    <div className="row-title">{resource.name}</div>
                    <div className="row-sub">{resource.meta}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      push({
                        tone: "info",
                        title: "Download queued · demo",
                        description: `${resource.name} is a demonstration asset.`,
                      })
                    }
                  >
                    <Download aria-hidden="true" /> Download
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Instructor</h2>
            </div>
            <div className="card-body">
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <Avatar name={instructor.name} accent={instructor.accent} size="lg" />
                <div>
                  <strong style={{ fontSize: 13 }}>{instructor.name}</strong>
                  <p style={{ fontSize: 11, color: "var(--ink-3)" }}>{instructor.title}</p>
                </div>
              </div>
              <p style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 10, lineHeight: 1.55 }}>
                {instructor.bio}
              </p>
              <Link className="section-link" href={`/instructors/${instructor.slug}`} style={{ marginTop: 10 }}>
                View profile →
              </Link>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Announcements</h2>
            </div>
            <div className="card-body stack-sm">
              {announcements.map((announcement) => (
                <div className="panel" key={announcement.title}>
                  <strong style={{ fontSize: 12 }}>{announcement.title}</strong>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 3, lineHeight: 1.5 }}>
                    {announcement.body}
                  </p>
                  <span style={{ fontSize: 10, color: "var(--ink-3)" }}>{announcement.time}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Assignments</h2>
              <Link className="section-link" href="/student/assignments">
                All →
              </Link>
            </div>
            <div className="card-body">
              {courseAssignments.length ? (
                courseAssignments.slice(0, 3).map((assignment) => (
                  <div className="list-row" key={assignment.id}>
                    <div className="grow">
                      <div className="row-title">{assignment.title}</div>
                      <div className="row-sub">Due {formatDate(assignment.due)}</div>
                    </div>
                    <StatusBadge status={assignment.status} />
                  </div>
                ))
              ) : (
                <p style={{ fontSize: 12, color: "var(--ink-3)" }}>No assignments in this course yet.</p>
              )}
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Reviews</h2>
            </div>
            <div className="card-body">
              {courseReviews.length ? (
                courseReviews.slice(0, 2).map((review) => (
                  <div key={review.id} style={{ paddingBottom: 10, marginBottom: 10, borderBottom: "1px solid var(--border-faint)" }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <strong style={{ fontSize: 11 }}>{review.author}</strong>
                      <Stars rating={review.rating} />
                    </div>
                    <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 3, lineHeight: 1.5 }}>{review.body}</p>
                  </div>
                ))
              ) : (
                <p style={{ fontSize: 11, color: "var(--ink-3)" }}>No written reviews yet.</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
