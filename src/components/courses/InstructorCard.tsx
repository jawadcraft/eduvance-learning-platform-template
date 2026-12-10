import Link from "next/link";
import type { Instructor } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { RatingLine } from "@/components/ui/Stars";
import { compactNumber } from "@/lib/utils";

export function InstructorCard({ instructor }: { instructor: Instructor }) {
  return (
    <article className="instructor-card">
      <div className="instructor-top">
        <Avatar name={instructor.name} size="lg" accent={instructor.accent} />
        <div>
          <h3 className="instructor-name">
            <Link href={`/instructors/${instructor.slug}`}>{instructor.name}</Link>
          </h3>
          <p className="instructor-role">{instructor.title}</p>
        </div>
      </div>
      <p className="instructor-bio">{instructor.bio}</p>
      <RatingLine rating={instructor.rating} count={instructor.reviewCount} />
      <div className="instructor-stats">
        <span>
          <strong>{compactNumber(instructor.studentCount)}</strong>
          students
        </span>
        <span>
          <strong>{instructor.courseCount}</strong>
          courses
        </span>
        <span>
          <strong>{instructor.rating.toFixed(1)}</strong>
          rating
        </span>
      </div>
    </article>
  );
}
