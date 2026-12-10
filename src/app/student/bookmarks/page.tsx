"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, BookOpen, Play, Trash2 } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { allLessons, courses } from "@/data/courses";
import { courseById } from "@/data/courses";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { CourseCover } from "@/components/courses/CourseCover";
import { EmptyState } from "@/components/ui/Feedback";

export default function BookmarksPage() {
  const bookmarkedCourseIds = useAppStore((state) => state.bookmarkedCourseIds);
  const bookmarkedLessonIds = useAppStore((state) => state.bookmarkedLessonIds);
  const toggleCourseBookmark = useAppStore((state) => state.toggleCourseBookmark);
  const toggleLessonBookmark = useAppStore((state) => state.toggleLessonBookmark);
  const [tab, setTab] = useState("courses");

  const savedCourses = courses.filter((course) => bookmarkedCourseIds.includes(course.id));
  const savedLessons = allLessons.filter((lesson) => bookmarkedLessonIds.includes(lesson.id));

  return (
    <>
      <PageHeader
        title="Bookmarks"
        description="Courses worth returning to and specific lessons you flagged mid-thought."
        actions={
          <Link className="btn btn-secondary" href="/student/courses">
            My courses
          </Link>
        }
      />

      <Tabs
        ariaLabel="Bookmark types"
        value={tab}
        onChange={setTab}
        items={[
          { value: "courses", label: "Saved courses", count: savedCourses.length },
          { value: "lessons", label: "Bookmarked lessons", count: savedLessons.length },
        ]}
      />

      <div style={{ paddingTop: 20 }}>
        {tab === "courses" ? (
          savedCourses.length ? (
            <div className="grid grid-2">
              {savedCourses.map((course) => (
                <div className="mini-course-tile" key={course.id} style={{ padding: 14 }}>
                  <CourseCover course={course} />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <p className="mini-course-title">{course.title}</p>
                    <p className="mini-course-sub">
                      {course.category} · {course.durationHours}h · {course.level}
                    </p>
                    <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                      <Link className="btn btn-secondary btn-sm" href={`/courses/${course.slug}`}>
                        View course
                      </Link>
                      <button
                        type="button"
                        className="btn-icon btn-icon-sm"
                        onClick={() => toggleCourseBookmark(course.id)}
                        aria-label={`Remove ${course.title} from bookmarks`}
                      >
                        <Trash2 aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card">
              <EmptyState
                icon={<Bookmark />}
                title="No saved courses"
                description="Use the bookmark icon on a course page and it will show up here."
                action={
                  <Link className="btn btn-secondary" href="/courses">
                    Browse courses
                  </Link>
                }
              />
            </div>
          )
        ) : savedLessons.length ? (
          <div className="card">
            <div className="card-body">
              {savedLessons.map((lesson) => (
                <div className="lesson-row" key={lesson.id}>
                  <span className="lesson-icon" aria-hidden="true">
                    <Play />
                  </span>
                  <span className="lesson-title">
                    {lesson.title}
                    <span style={{ display: "block", fontSize: 10, color: "var(--ink-3)", fontWeight: 400 }}>
                      {lesson.courseTitle}
                    </span>
                  </span>
                  <span className="lesson-dur">{lesson.duration}</span>
                  <Link className="btn btn-secondary btn-sm" href={`/student/learn/${lesson.courseId}`}>
                    Open
                  </Link>
                  <button
                    type="button"
                    className="btn-icon btn-icon-sm"
                    onClick={() => toggleLessonBookmark(lesson.id)}
                    aria-label={`Remove bookmark from ${lesson.title}`}
                  >
                    <Trash2 aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="card">
            <EmptyState
              icon={<BookOpen />}
              title="No bookmarked lessons"
              description="Bookmark a lesson from the course player and it will wait here."
              action={
                <Link className="btn btn-secondary" href="/student/courses">
                  Open my courses
                </Link>
              }
            />
          </div>
        )}
      </div>
    </>
  );
}
