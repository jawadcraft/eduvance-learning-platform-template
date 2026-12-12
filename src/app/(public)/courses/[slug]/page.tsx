import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  Clock,
  Download,
  Globe2,
  Infinity as InfinityIcon,
  MonitorPlay,
  RotateCcw,
  Users,
} from "lucide-react";
import { courseBySlug, courses } from "@/data/courses";
import { categories } from "@/data/categories";
import { instructorById } from "@/data/instructors";
import { reviewsByCourse } from "@/data/reviews";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";
import { CourseCover } from "@/components/courses/CourseCover";
import { CourseCard } from "@/components/courses/CourseCard";
import { Avatar } from "@/components/ui/Avatar";
import { RatingLine } from "@/components/ui/Stars";
import { EnrollButton } from "@/features/courses/EnrollButton";
import { CourseDetailTabs } from "@/features/courses/CourseDetailTabs";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) return { title: "Course not found" };
  return {
    title: course.title,
    description: course.subtitle,
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) notFound();

  const instructor = instructorById(course.instructorId);
  const category = categories.find((item) => item.name === course.category);
  const courseReviews = reviewsByCourse(course.id);
  const related = [
    ...courses.filter((item) => item.id !== course.id && item.category === course.category),
    ...courses.filter((item) => item.id !== course.id && item.category !== course.category),
  ].slice(0, 3);

  return (
    <>
      <section className="course-hero">
        <div className="container-wide course-hero-grid">
          <div>
            <div className="course-breadcrumb">
              <Link href="/courses">Courses</Link>
              <span>/</span>
              <Link href={category ? `/categories/${category.slug}` : "/categories"}>{course.category}</Link>
              <span>/</span>
              <span>{course.level}</span>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
              <span className="badge badge-primary">{course.category}</span>
              <span className="badge badge-neutral">{course.level}</span>
              {course.bestseller ? <span className="badge badge-warning">Bestseller</span> : null}
              <span className="badge badge-outline">{course.id.replace("crs-", "EDU-")}</span>
            </div>
            <h1>{course.title}</h1>
            <p className="sub">{course.subtitle}</p>
            <div className="course-hero-meta">
              <RatingLine rating={course.rating} count={course.reviewCount} />
              <span>
                <Users aria-hidden="true" /> {formatNumber(course.studentCount)} students
              </span>
              <span>
                <Clock aria-hidden="true" /> {course.durationHours} hours
              </span>
              <span>
                <MonitorPlay aria-hidden="true" /> {course.modules.length} modules
              </span>
              <span>
                <Globe2 aria-hidden="true" /> English
              </span>
            </div>
            <div className="course-instructor-line">
              <Avatar name={instructor.name} size="sm" accent={instructor.accent} />
              <span>
                Taught by{" "}
                <strong>
                  <Link href={`/instructors/${instructor.slug}`}>{instructor.name}</Link>
                </strong>{" "}
                · Last updated {formatDate(course.updatedAt)}
              </span>
            </div>
            <div className="course-hero-tags">
              {course.tags.map((tag) => (
                <span className="badge badge-neutral" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="course-buy">
            <CourseCover course={course} />
            <div className="course-buy-body">
              <div className="buy-price">
                <strong>{course.price === 0 ? "Free" : formatCurrency(course.price)}</strong>
                {course.originalPrice ? <s>{formatCurrency(course.originalPrice)}</s> : null}
                <span className={`badge ${course.price === 0 ? "badge-success" : "badge-warning"}`}>
                  {course.price === 0 ? "Open access" : "Enrolling now"}
                </span>
              </div>
              <EnrollButton course={course} />
              <p className="buy-note">
                {course.price === 0 ? "Free for everyone" : "30-day refund policy"} · Certificate included
              </p>
              <ul className="course-includes">
                <li>
                  <InfinityIcon aria-hidden="true" /> Lifetime access to updates
                </li>
                <li>
                  <MonitorPlay aria-hidden="true" /> {course.durationHours} hours of video and readings
                </li>
                <li>
                  <Download aria-hidden="true" /> Downloadable resources
                </li>
                <li>
                  <Award aria-hidden="true" /> Certificate on completion
                </li>
                <li>
                  <RotateCcw aria-hidden="true" /> Instructor feedback on assignments
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="container-wide course-detail-layout">
        <div className="course-detail-main">
          <CourseDetailTabs course={course} instructor={instructor} reviews={courseReviews} />
        </div>
        <aside className="detail-aside" aria-label="Course notes">
          <div className="detail-aside-stack">
            <div className="aside-note">
              <strong>Discipline</strong>
              {category ? <Link href={`/categories/${category.slug}`}>{course.category} →</Link> : course.category}
              <p style={{ marginTop: 6 }}>{category?.blurb}</p>
            </div>
            <div className="aside-note">
              <strong>Course code</strong>
              <span className="tabular">{course.id.replace("crs-", "EDU-")} · {course.level}</span>
              <p style={{ marginTop: 6 }}>Use this code when contacting support or an institution advisor.</p>
            </div>
            <div className="aside-note">
              <strong>Using EDUVANCE at an institution?</strong>
              Seat licensing includes the admin console and cohort reporting.
              <p style={{ marginTop: 8 }}>
                <Link className="section-link" href="/contact">
                  Talk to an advisor →
                </Link>
              </p>
            </div>
            <div className="aside-note">
              <strong>Not sure where to start?</strong>
              Browse the <Link href="/categories" style={{ color: "var(--primary)" }}>discipline index</Link> or take a free course first.
            </div>
          </div>
        </aside>
      </div>

      <section className="container-wide" style={{ paddingBottom: "var(--space-16)" }}>
        <div className="section-head">
          <h2 className="section-title">
            <span className="idx">NEXT</span> Related courses
          </h2>
          <Link className="section-link" href="/courses">
            Full catalogue →
          </Link>
        </div>
        <div className="grid grid-3">
          {related.map((item) => (
            <CourseCard key={item.id} course={item} />
          ))}
        </div>
      </section>
    </>
  );
}
