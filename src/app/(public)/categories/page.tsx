import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";
import { CategoryTile } from "@/components/courses/CategoryTile";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse EDUVANCE courses by discipline: design, development, data, business, languages, and more.",
};

export default function CategoriesPage() {
  const top = [...categories].sort((a, b) => b.courseCount - a.courseCount).slice(0, 6);
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">02</span>
              <span>Disciplines</span>
            </div>
            <div>
              <h1>Find your subject.</h1>
              <p className="lede">
                Every discipline is a small, curated shelf. Choose one to see its courses, or use the
                catalogue to search across everything.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="pub-body">
        <div className="container-wide">
          <div className="cat-feature">
            <div>
              <span className="margin-mark">
                <span className="square" /> Index of disciplines
              </span>
              <h2 style={{ marginTop: 12 }}>Twelve subjects. One standard.</h2>
              <p>
                We add a discipline only when we have a course worth taking in it. That keeps the
                index honest and the catalogue navigable.
              </p>
              <Link className="btn btn-secondary btn-sm" href="/courses" style={{ marginTop: 18 }}>
                Browse all courses <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="cat-feature-index">
              {top.map((category, index) => (
                <div key={category.id}>
                  <span>
                    <span style={{ color: "var(--ink-3)", marginRight: 8 }}>0{index + 1}</span>
                    {category.name}
                  </span>
                  <strong>{category.courseCount}</strong>
                </div>
              ))}
              <div style={{ borderBottom: 0 }}>
                <span>Total courses</span>
                <strong>{courses.length}</strong>
              </div>
            </div>
          </div>

          <div className="cat-grid">
            {categories.map((category) => (
              <CategoryTile category={category} key={category.id} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
