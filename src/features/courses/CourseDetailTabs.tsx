"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  BookOpen,
  ClipboardList,
  Clock,
  FileQuestion,
  FileText,
  Globe2,
  Lock,
  MessageSquare,
  Play,
  Star,
  ThumbsUp,
  Users,
  Video,
} from "lucide-react";
import type { Course, Instructor, Review } from "@/types";
import { Tabs } from "@/components/ui/Tabs";
import { Accordion } from "@/components/ui/Accordion";
import { Avatar } from "@/components/ui/Avatar";
import { Stars } from "@/components/ui/Stars";
import { useToastStore } from "@/store/useToastStore";
import { formatDate } from "@/lib/utils";

const lessonIcon = {
  video: Play,
  reading: FileText,
  quiz: FileQuestion,
  assignment: ClipboardList,
  live: Video,
};

export function CourseDetailTabs({
  course,
  instructor,
  reviews,
}: {
  course: Course;
  instructor: Instructor;
  reviews: Review[];
}) {
  const [tab, setTab] = useState("overview");
  const push = useToastStore((state) => state.push);
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const [draftRating, setDraftRating] = useState(5);
  const [draftBody, setDraftBody] = useState("");
  const [helpfulIds, setHelpfulIds] = useState<string[]>([]);
  const allReviews = [...localReviews, ...reviews];
  const lessonTotal = course.modules.reduce((total, module) => total + module.lessons.length, 0);
  const distribution = [76, 16, 5, 2, 1];

  const submitReview = (event: React.FormEvent) => {
    event.preventDefault();
    if (draftBody.trim().length < 12) {
      push({ tone: "warning", title: "Tell us a little more", description: "A review needs at least a sentence." });
      return;
    }
    setLocalReviews((current) => [
      {
        id: `local-${Date.now()}`,
        courseId: course.id,
        author: "Ayesha Khan",
        initials: "AK",
        rating: draftRating,
        date: new Date().toISOString().slice(0, 10),
        body: draftBody.trim(),
        helpful: 0,
      },
      ...current,
    ]);
    setDraftBody("");
    push({ tone: "success", title: "Review added", description: "Thanks for the honest note. It stays in this browser." });
  };

  return (
    <div>
      <Tabs
        ariaLabel="Course sections"
        className="course-tabs"
        value={tab}
        onChange={setTab}
        items={[
          { value: "overview", label: "Overview" },
          { value: "curriculum", label: "Curriculum", count: lessonTotal },
          { value: "instructor", label: "Instructor" },
          { value: "reviews", label: "Reviews", count: course.reviewCount },
        ]}
      />

      {tab === "overview" ? (
        <div className="course-tab-body detail-prose">
          <h2>About this course</h2>
          <p>{course.description}</p>

          <h2>What you will learn</h2>
          <div className="objectives-grid">
            {course.objectives.map((objective) => (
              <div className="objective" key={objective}>
                <BadgeCheck aria-hidden="true" />
                {objective}
              </div>
            ))}
          </div>

          <h2>Who it is for</h2>
          <p>
            {course.category} practitioners, curious generalists, and anyone who wants a rigorous
            introduction without the filler. This is a {course.level.toLowerCase()} course, designed to
            be taken in order but useful to revisit.
          </p>

          <h2>Requirements</h2>
          <ul className="requirement-list">
            {course.requirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {tab === "curriculum" ? (
        <div className="course-tab-body">
          <div className="row-between" style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 12, color: "var(--ink-2)" }}>
              {course.modules.length} modules · {lessonTotal} lessons · {course.durationHours} hours total
            </p>
            <span className="badge badge-neutral">
              <Clock size={11} aria-hidden="true" /> Self-paced
            </span>
          </div>
          <Accordion
            defaultOpen={0}
            items={course.modules.map((module, index) => ({
              id: module.id,
              title: (
                <span style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", minWidth: 0 }}>
                  <span className="module-index">{index + 1}</span>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {module.title}
                  </span>
                  <span className="module-meta" style={{ marginLeft: "auto", flex: "none" }}>
                    {module.lessons.length} lessons
                  </span>
                </span>
              ),
              content: (
                <div className="lesson-rows">
                  {module.lessons.map((lesson) => {
                    const Icon = lessonIcon[lesson.type];
                    return (
                      <div className="lesson-row" key={lesson.id}>
                        <span className="lesson-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="lesson-title">{lesson.title}</span>
                        {lesson.isPreview ? (
                          <span className="badge badge-primary">Preview</span>
                        ) : (
                          <span className="lock" aria-label="Enrollment required">
                            <Lock />
                          </span>
                        )}
                        <span className="lesson-dur">{lesson.duration}</span>
                      </div>
                    );
                  })}
                </div>
              ),
            }))}
          />
        </div>
      ) : null}

      {tab === "instructor" ? (
        <div className="course-tab-body">
          <div className="instructor-block">
            <Avatar name={instructor.name} size="xl" accent={instructor.accent} />
            <div style={{ minWidth: 0 }}>
              <h3>
                <Link href={`/instructors/${instructor.slug}`}>{instructor.name}</Link>
              </h3>
              <p className="role">{instructor.title}</p>
              <p>{instructor.longBio}</p>
              <div className="profile-stats" style={{ marginTop: 14 }}>
                <div className="profile-stat">
                  <strong>{instructor.rating.toFixed(1)}</strong>
                  <span>Instructor rating</span>
                </div>
                <div className="profile-stat">
                  <strong>{instructor.studentCount.toLocaleString("en-US")}</strong>
                  <span>Students</span>
                </div>
                <div className="profile-stat">
                  <strong>{instructor.reviewCount.toLocaleString("en-US")}</strong>
                  <span>Reviews</span>
                </div>
              </div>
              <Link href={`/instructors/${instructor.slug}`} className="section-link" style={{ marginTop: 14 }}>
                Full profile <Users size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="detail-prose" style={{ marginTop: 22 }}>
            <h2>Teaching approach</h2>
            <p>
              Courses are organized around real decisions, not feature tours. Expect artifacts,
              critique, and exercises that take longer than the video that introduced them. Feedback
              comes from the instructor, not only an automated rubric.
            </p>
          </div>
        </div>
      ) : null}

      {tab === "reviews" ? (
        <div className="course-tab-body">
          <div className="rating-summary">
            <div>
              <div className="rating-big">{course.rating.toFixed(1)}</div>
              <Stars rating={course.rating} />
              <p style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 6 }}>
                {course.reviewCount.toLocaleString("en-US")} course ratings
              </p>
            </div>
            <div className="rating-bars">
              {distribution.map((percent, index) => (
                <div className="rating-bar-row" key={index}>
                  <span>{5 - index}★</span>
                  <div className="progress">
                    <div className="progress-bar" style={{ width: `${percent}%` }} />
                  </div>
                  <span>{percent}%</span>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={submitReview} style={{ marginTop: 20 }}>
            <h3 style={{ fontSize: 14, marginBottom: 8 }}>Leave a review</h3>
            <div style={{ display: "flex", gap: 4, marginBottom: 8 }} role="group" aria-label="Your rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  className="btn-icon btn-icon-sm"
                  aria-label={`${value} star${value > 1 ? "s" : ""}`}
                  aria-pressed={draftRating === value}
                  onClick={() => setDraftRating(value)}
                  style={{ color: value <= draftRating ? "var(--warning)" : "var(--ink-3)" }}
                >
                  <Star fill={value <= draftRating ? "currentColor" : "none"} aria-hidden="true" />
                </button>
              ))}
            </div>
            <textarea
              className="textarea"
              placeholder="What was useful? What would you tell the next person?"
              value={draftBody}
              onChange={(event) => setDraftBody(event.target.value)}
              aria-label="Review text"
              style={{ minHeight: 88 }}
            />
            <button type="submit" className="btn btn-secondary btn-sm" style={{ marginTop: 8 }}>
              <MessageSquare aria-hidden="true" /> Post review
            </button>
          </form>

          <div style={{ marginTop: 18 }}>
            {allReviews.length ? (
              allReviews.map((review) => (
                <div className="review-item" key={review.id}>
                  <Avatar name={review.author} accent="#5B7D96" />
                  <div className="review-body">
                    <div className="review-head">
                      <strong>{review.author}</strong>
                      <Stars rating={review.rating} />
                      <time>{formatDate(review.date)}</time>
                    </div>
                    <p>{review.body}</p>
                    <button
                      type="button"
                      className="review-helpful"
                      aria-pressed={helpfulIds.includes(review.id)}
                      onClick={() =>
                        setHelpfulIds((current) =>
                          current.includes(review.id) ? current.filter((id) => id !== review.id) : [...current, review.id],
                        )
                      }
                    >
                      <ThumbsUp size={11} aria-hidden="true" /> Helpful ({review.helpful + (helpfulIds.includes(review.id) ? 1 : 0)})
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="panel" style={{ textAlign: "center", fontSize: 12, color: "var(--ink-2)" }}>
                <BookOpen size={16} style={{ margin: "0 auto 6px", color: "var(--ink-3)" }} aria-hidden="true" />
                No written reviews yet. Yours would be the first.
              </div>
            )}
          </div>
        </div>
      ) : null}

      <div className="course-facts" style={{ marginTop: 28 }}>
        <div className="course-fact">
          <span>Level</span>
          <strong>{course.level}</strong>
        </div>
        <div className="course-fact">
          <span>Lessons</span>
          <strong>{lessonTotal}</strong>
        </div>
        <div className="course-fact">
          <span>Language</span>
          <strong style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <Globe2 size={12} aria-hidden="true" /> English
          </strong>
        </div>
        <div className="course-fact">
          <span>Updated</span>
          <strong>{formatDate(course.updatedAt)}</strong>
        </div>
      </div>
    </div>
  );
}
