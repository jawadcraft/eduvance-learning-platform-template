import Link from "next/link";
import { BookOpen } from "lucide-react";
import { courses } from "@/data/courses";
import { reviews } from "@/data/reviews";
import { CourseCover } from "@/components/courses/CourseCover";
import { Avatar } from "@/components/ui/Avatar";

export function AuthPanel() {
  const course = courses[0];
  const review = reviews[0];

  return (
    <aside className="auth-panel" aria-label="A preview of the EDUVANCE learning experience">
      <div className="auth-panel-top">
        <span className="margin-mark">
          <span className="square" /> EDUVANCE
        </span>
        <span className="auth-panel-index">Folio 01 · Learning</span>
      </div>

      <div className="auth-ledger">
        <span className="auth-panel-index">Currently in progress</span>
        <div className="auth-ledger-card">
          <CourseCover course={course} />
          <div style={{ minWidth: 0 }}>
            <h4>{course.title}</h4>
            <p>Module 2 · Tokens and decisions</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "42%" }} />
            </div>
          </div>
        </div>

        <div className="auth-panel-quote">
          <blockquote>{review.body}</blockquote>
          <div className="auth-panel-attr">
            <Avatar name={review.author} size="sm" />
            <span>
              <strong>{review.author}</strong> · {course.title}
            </span>
          </div>
        </div>
      </div>

      <div className="auth-panel-bottom">
        <span>
          <BookOpen size={12} aria-hidden="true" /> Learn · teach · administer
        </span>
        <span>
          <Link href="/courses">Course index</Link> · © 2026
        </span>
      </div>
    </aside>
  );
}
