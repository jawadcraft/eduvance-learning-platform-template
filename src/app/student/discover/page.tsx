"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { courses } from "@/data/courses";
import { categories } from "@/data/categories";
import { CourseCard } from "@/components/courses/CourseCard";
import { EmptyState } from "@/components/ui/Feedback";
import { PageHeader } from "@/components/ui/PageHeader";

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");

  const visible = useMemo(
    () =>
      courses.filter((course) => {
        const q = query.trim().toLowerCase();
        const matchesQuery =
          !q ||
          `${course.title} ${course.subtitle} ${course.tags.join(" ")} ${course.category}`
            .toLowerCase()
            .includes(q);
        const matchesCategory = category === "all" || course.category === category;
        const matchesLevel = level === "all" || course.level === level;
        return matchesQuery && matchesCategory && matchesLevel;
      }),
    [query, category, level],
  );

  return (
    <>
      <section className="discover-band">
        <span className="margin-mark">
          <span className="square" /> Discover
        </span>
        <h1 style={{ marginTop: 10 }}>Something worth your evening.</h1>
        <p>
          Twelve courses, no filler shelf. Search by subject or mood, filter by level, and open
          anything that looks like the thing you have been meaning to learn.
        </p>
        <form
          className="discover-form"
          onSubmit={(event) => {
            event.preventDefault();
            document.getElementById("discover-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          <div className="input-wrap" style={{ flex: 1 }}>
            <Search aria-hidden="true" />
            <input
              className="input"
              type="search"
              placeholder="Try “tokens”, “python”, “eigenvalues”, “voice”…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search all courses"
            />
          </div>
          <button className="btn btn-primary" type="submit">
            Search <ArrowRight aria-hidden="true" />
          </button>
        </form>
      </section>

      <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 14 }}>
        <button type="button" className="chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
          All disciplines
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            className="chip"
            aria-pressed={category === item.name}
            onClick={() => setCategory(item.name)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div id="discover-results" className="row-between" style={{ marginBottom: 16, scrollMarginTop: 80 }}>
        <div>
          <h2 className="section-title">
            <span className="idx">{String(visible.length).padStart(2, "0")}</span> Courses
          </h2>
          <p style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>
            {category === "all" ? "Across every discipline" : category} · sorted by popularity
          </p>
        </div>
        <select className="select" style={{ maxWidth: 170 }} value={level} onChange={(event) => setLevel(event.target.value)} aria-label="Filter by level">
          <option value="all">Any level</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      {visible.length ? (
        <div className="grid grid-3">
          {[...visible]
            .sort((a, b) => b.studentCount - a.studentCount)
            .map((course) => (
              <CourseCard key={course.id} course={course} href={`/student/courses/${course.id}`} />
            ))}
        </div>
      ) : (
        <div className="card">
          <EmptyState
            icon={<Search />}
            title="No courses match"
            description="Try a different phrase or clear the filters. There are only twelve courses, so it is hard to get lost."
            action={
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setLevel("all");
                }}
              >
                Clear filters
              </button>
            }
          />
        </div>
      )}

      <div className="panel" style={{ marginTop: 24, display: "flex", gap: 10, alignItems: "center" }}>
        <Sparkles size={15} style={{ color: "var(--primary)", flex: "none" }} aria-hidden="true" />
        <p style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.5 }}>
          Recommendations are rule-based in this demo: popularity and your enrolled categories.
          A production version would learn from your history.
        </p>
      </div>
    </>
  );
}
