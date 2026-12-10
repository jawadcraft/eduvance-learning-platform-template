import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { instructorBySlug, instructors } from "@/data/instructors";
import { coursesByInstructor } from "@/data/courses";
import { Avatar } from "@/components/ui/Avatar";
import { CourseCard } from "@/components/courses/CourseCard";
import { RatingLine } from "@/components/ui/Stars";

export function generateStaticParams() {
  return instructors.map((instructor) => ({ slug: instructor.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const instructor = instructorBySlug(slug);
  return instructor ? { title: instructor.name, description: instructor.bio } : { title: "Instructor not found" };
}

export default async function InstructorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const instructor = instructorBySlug(slug);
  if (!instructor) notFound();
  const taught = coursesByInstructor(instructor.id);

  return (
    <>
      <div className="container-wide">
        <div className="course-breadcrumb" style={{ paddingTop: 24 }}>
          <Link href="/instructors">Instructors</Link> <span>/</span> <span>{instructor.name}</span>
        </div>

        <section className="profile-hero">
          <Avatar name={instructor.name} size="xl" accent={instructor.accent} />
          <div>
            <h1>{instructor.name}</h1>
            <p className="role">{instructor.title}</p>
            <p className="bio">{instructor.longBio}</p>
            <div className="profile-stats">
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
              <div className="profile-stat">
                <strong>{taught.length}</strong>
                <span>Courses</span>
              </div>
            </div>
          </div>
          <aside className="profile-aside">
            <div>
              <strong>Based in</strong>
              <span style={{ display: "inline-flex", gap: 5, alignItems: "center", marginTop: 3 }}>
                <MapPin size={12} aria-hidden="true" /> {instructor.location}
              </span>
            </div>
            <div>
              <strong>Teaching since</strong>
              {instructor.joined}
            </div>
            <div>
              <strong>Expertise</strong>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
                {instructor.expertise.map((tag) => (
                  <span className="badge badge-neutral" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <RatingLine rating={instructor.rating} count={instructor.reviewCount} />
          </aside>
        </section>

        <div className="pub-body">
          <div className="section-head">
            <h2 className="section-title">
              <span className="idx">COURSES</span> Taught by {instructor.name.split(" ")[0]}
            </h2>
            <Link className="section-link" href="/courses">
              All courses →
            </Link>
          </div>
          <div className="grid grid-3">
            {taught.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
            {taught.length === 0 ? (
              <p style={{ color: "var(--ink-2)", fontSize: 13 }}>No published courses yet.</p>
            ) : null}
          </div>

          <div className="inner-cta">
            <div>
              <h2>More faculty</h2>
              <p>{instructors.length} instructors across design, engineering, mathematics, writing, and more.</p>
            </div>
            <Link className="btn btn-secondary" href="/instructors">
              Meet the faculty <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
