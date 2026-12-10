import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  return category
    ? { title: `${category.name} courses`, description: category.blurb }
    : { title: "Category not found" };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const categoryCourses = courses.filter((course) => course.category === category.name);

  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">02.{String(categories.indexOf(category) + 1).padStart(2, "0")}</span>
              <span>Discipline</span>
            </div>
            <div>
              <div className="course-breadcrumb">
                <Link href="/categories">Categories</Link> <span>/</span> <span>{category.name}</span>
              </div>
              <h1>{category.name}</h1>
              <p className="lede">{category.blurb}</p>
              <div className="head-meta">
                <span>{categoryCourses.length} published courses</span>
                <span>
                  {categoryCourses.reduce((total, course) => total + course.studentCount, 0).toLocaleString("en-US")} enrollments
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="pub-body">
        <div className="container-wide">
          {categoryCourses.length ? (
            <div className="grid grid-3">
              {categoryCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--ink-2)" }}>
              No courses in this discipline yet. <Link href="/courses" style={{ color: "var(--primary)" }}>Browse the catalogue</Link>.
            </div>
          )}

          <div className="inner-cta">
            <div>
              <h2>Looking for something adjacent?</h2>
              <p>The catalogue lets you search across every discipline at once.</p>
            </div>
            <Link className="btn btn-primary" href="/courses">
              Open the catalogue <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
