import Link from "next/link";
import { Clock, Users } from "lucide-react";
import type { Course } from "@/types";
import { instructorById } from "@/data/instructors";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { CourseCover } from "@/components/courses/CourseCover";
import { Avatar } from "@/components/ui/Avatar";
import { RatingLine } from "@/components/ui/Stars";
import { cn } from "@/lib/utils";

export function CourseCard({
  course,
  variant = "grid",
  href,
  action,
}: {
  course: Course;
  variant?: "grid" | "row";
  href?: string;
  action?: React.ReactNode;
}) {
  const instructor = instructorById(course.instructorId);
  const link = href ?? `/courses/${course.slug}`;

  return (
    <article className={cn("course-card", variant === "row" && "is-row")}>
      <Link href={link} aria-label={`Open ${course.title}`}>
        <CourseCover course={course} />
      </Link>
      <div className="course-card-body">
        <div className="course-card-top">
          <span className="badge badge-primary">{course.category}</span>
          <span className="badge badge-neutral">{course.level}</span>
        </div>
        <h3 className="course-card-title">
          <Link href={link}>{course.title}</Link>
        </h3>
        <p className="course-card-sub">{course.subtitle}</p>
        <div className="course-card-meta">
          <RatingLine rating={course.rating} count={course.reviewCount} />
          <span>
            <Users aria-hidden="true" /> {formatNumber(course.studentCount)}
          </span>
          <span>
            <Clock aria-hidden="true" /> {course.durationHours}h
          </span>
        </div>
        <div className="course-card-foot">
          <div className="course-card-meta" style={{ gap: 8 }}>
            <Avatar name={instructor.name} size="sm" accent={instructor.accent} />
            <span>{instructor.name}</span>
          </div>
          {action ?? (
            <span className={cn("course-price", course.price === 0 && "is-free")}>
              {course.originalPrice ? <s>{formatCurrency(course.originalPrice)}</s> : null}
              {course.price === 0 ? "Free" : formatCurrency(course.price)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
