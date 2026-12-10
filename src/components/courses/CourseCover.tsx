import Image from "next/image";
import type { CSSProperties } from "react";
import type { Course } from "@/types";
import { courseImage } from "@/data/media";
import { cn } from "@/lib/utils";

export function courseMark(course: Course): string {
  const words = course.title.split(" ").filter((word) => word.length > 3);
  const first = words[0]?.[0] ?? course.title[0];
  const second = words[1]?.[0] ?? "";
  return `${first}${second}`.toUpperCase();
}

export function courseCode(course: Course): string {
  const numeric = course.id.replace(/\D/g, "").padStart(3, "0");
  return `EDU-${numeric}`;
}

export function CourseCover({ course, className }: { course: Course; className?: string }) {
  const image = courseImage(course.id);

  if (image) {
    return (
      <div
        className={cn("course-cover has-image", className)}
        style={{ "--cover-accent": course.accent } as CSSProperties}
        aria-hidden="true"
      >
        <Image src={image} alt="" fill sizes="(max-width: 700px) 100vw, 420px" className="cover-photo" />
      </div>
    );
  }

  return (
    <div
      className={cn("course-cover", className)}
      data-cover={course.cover % 5}
      style={{ "--cover-accent": course.accent } as CSSProperties}
      aria-hidden="true"
    >
      <div className="cover-meta">
        <span>{course.category}</span>
        <span className="cover-code">{courseCode(course)}</span>
      </div>
      <span className="cover-letter">{courseMark(course)}</span>
      <div className="cover-rule">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
