"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, GraduationCap, Layers, Newspaper, Search, X } from "lucide-react";
import { courses } from "@/data/courses";
import { instructors } from "@/data/instructors";
import { blogPosts } from "@/data/blog";
import { categories } from "@/data/categories";
import { CourseCover } from "@/components/courses/CourseCover";
import { BlogCover } from "@/components/marketing/BlogCover";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/Feedback";
import { compactNumber, formatCurrency } from "@/lib/utils";

type Kind = "all" | "courses" | "instructors" | "journal" | "disciplines";

const STORAGE_KEY = "eduvance-public-search";

export function SearchExperience() {
  const params = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [kind, setKind] = useState<Kind>("all");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setRecent(JSON.parse(raw) as string[]);
    } catch {
      // storage unavailable
    }
  }, []);

  useEffect(() => {
    setQuery(params.get("q") ?? "");
  }, [params]);

  const q = query.trim().toLowerCase();

  const courseHits = useMemo(
    () =>
      courses.filter(
        (course) =>
          !q ||
          `${course.title} ${course.subtitle} ${course.category} ${course.level} ${course.tags.join(" ")}`
            .toLowerCase()
            .includes(q),
      ),
    [q],
  );
  const instructorHits = useMemo(
    () =>
      instructors.filter(
        (instructor) =>
          !q ||
          `${instructor.name} ${instructor.title} ${instructor.expertise.join(" ")} ${instructor.location}`
            .toLowerCase()
            .includes(q),
      ),
    [q],
  );
  const journalHits = useMemo(
    () =>
      blogPosts.filter(
        (post) => !q || `${post.title} ${post.excerpt} ${post.category} ${post.author}`.toLowerCase().includes(q),
      ),
    [q],
  );
  const categoryHits = useMemo(
    () => categories.filter((category) => !q || `${category.name} ${category.blurb}`.toLowerCase().includes(q)),
    [q],
  );

  const counts = {
    courses: courseHits.length,
    instructors: instructorHits.length,
    journal: journalHits.length,
    disciplines: categoryHits.length,
  };
  const total = counts.courses + counts.instructors + counts.journal + counts.disciplines;

  const commit = (value: string) => {
    const trimmed = value.trim();
    setQuery(value);
    router.replace(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search", { scroll: false });
    if (trimmed.length > 1) {
      const next = [trimmed, ...recent.filter((item) => item !== trimmed)].slice(0, 6);
      setRecent(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable
      }
    }
  };

  const filters: Array<{ id: Kind; label: string; count: number }> = [
    { id: "all", label: "Everything", count: total },
    { id: "courses", label: "Courses", count: counts.courses },
    { id: "instructors", label: "Instructors", count: counts.instructors },
    { id: "journal", label: "Journal", count: counts.journal },
    { id: "disciplines", label: "Disciplines", count: counts.disciplines },
  ];

  const showCourses = (kind === "all" || kind === "courses") && courseHits.length > 0;
  const showInstructors = (kind === "all" || kind === "instructors") && instructorHits.length > 0;
  const showJournal = (kind === "all" || kind === "journal") && journalHits.length > 0;
  const showDisciplines = (kind === "all" || kind === "disciplines") && categoryHits.length > 0;

  return (
    <div className="search-shell">
      <form
        className="search-hero"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          commit(query);
        }}
      >
        <Search aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search courses, instructors, journal, disciplines..."
          aria-label="Search EDUVANCE"
          autoFocus
        />
        {query ? (
          <button
            type="button"
            className="btn-icon btn-icon-sm"
            onClick={() => {
              setQuery("");
              router.replace("/search", { scroll: false });
            }}
            aria-label="Clear search"
          >
            <X aria-hidden="true" />
          </button>
        ) : null}
        <button className="btn btn-primary" type="submit">
          Search
        </button>
      </form>

      {recent.length && !q ? (
        <div className="search-recent">
          <span>Recent</span>
          {recent.map((term) => (
            <button type="button" className="chip" key={term} onClick={() => commit(term)}>
              {term}
            </button>
          ))}
          <button
            type="button"
            className="search-clear-recent"
            onClick={() => {
              setRecent([]);
              try {
                localStorage.removeItem(STORAGE_KEY);
              } catch {
                // ignore
              }
            }}
          >
            Clear
          </button>
        </div>
      ) : null}

      {!q && recent.length === 0 ? (
        <div className="search-recent">
          <span>Try</span>
          {["design tokens", "python", "eigenvalues", "brand voice"].map((term) => (
            <button type="button" className="chip" key={term} onClick={() => commit(term)}>
              {term}
            </button>
          ))}
        </div>
      ) : null}

      <div className="search-toolbar">
        <div className="search-filters" role="group" aria-label="Filter results">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="search-filter"
              aria-pressed={kind === filter.id}
              onClick={() => setKind(filter.id)}
            >
              {filter.label}
              <span>{filter.count}</span>
            </button>
          ))}
        </div>
        <span className="search-count" aria-live="polite">
          {total} result{total === 1 ? "" : "s"}
          {query.trim() ? ` for "${query.trim()}"` : ""}
        </span>
      </div>

      {total === 0 ? (
        <div className="card">
          <EmptyState
            icon={<Search />}
            title={`No results for "${query.trim()}"`}
            description="Try a shorter phrase, a discipline, or an instructor's name. The catalogue is intentionally small."
            action={
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setQuery("");
                  router.replace("/search", { scroll: false });
                }}
              >
                Clear search
              </button>
            }
          />
        </div>
      ) : (
        <div className="search-results">
          {showCourses ? (
            <section className="search-group" aria-label="Course results">
              <div className="search-group-head">
                <h2>
                  <BookOpen aria-hidden="true" /> Courses <span>{counts.courses}</span>
                </h2>
                <Link href="/courses">
                  Browse all <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <div className="search-course-grid">
                {courseHits.slice(0, 6).map((course) => (
                  <Link className="search-course" href={`/courses/${course.slug}`} key={course.id}>
                    <CourseCover course={course} />
                    <div>
                      <span className="badge badge-primary">{course.category}</span>
                      <h3>{course.title}</h3>
                      <p>
                        {course.level} · {course.durationHours}h · {course.price === 0 ? "Free" : formatCurrency(course.price)} ·{" "}
                        {compactNumber(course.studentCount)} learners
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {showInstructors ? (
            <section className="search-group" aria-label="Instructor results">
              <div className="search-group-head">
                <h2>
                  <GraduationCap aria-hidden="true" /> Instructors <span>{counts.instructors}</span>
                </h2>
                <Link href="/instructors">
                  All faculty <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <div className="search-people">
                {instructorHits.slice(0, 6).map((instructor) => (
                  <Link className="search-person" href={`/instructors/${instructor.slug}`} key={instructor.id}>
                    <Avatar name={instructor.name} accent={instructor.accent} size="sm" />
                    <div>
                      <strong>{instructor.name}</strong>
                      <span>{instructor.expertise.join(" · ")}</span>
                    </div>
                    <ArrowRight size={13} aria-hidden="true" style={{ marginLeft: "auto", color: "var(--ink-3)" }} />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {showDisciplines ? (
            <section className="search-group" aria-label="Discipline results">
              <div className="search-group-head">
                <h2>
                  <Layers aria-hidden="true" /> Disciplines <span>{counts.disciplines}</span>
                </h2>
                <Link href="/categories">
                  The index <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <div className="search-cats">
                {categoryHits.map((category) => (
                  <Link className="chip" href={`/categories/${category.slug}`} key={category.id}>
                    {category.name} <span style={{ color: "var(--ink-3)" }}>{category.courseCount}</span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {showJournal ? (
            <section className="search-group" aria-label="Journal results">
              <div className="search-group-head">
                <h2>
                  <Newspaper aria-hidden="true" /> Journal <span>{counts.journal}</span>
                </h2>
                <Link href="/blog">
                  All essays <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <div className="search-journal">
                {journalHits.slice(0, 3).map((post, index) => (
                  <Link className="search-post" href={`/blog/${post.slug}`} key={post.id}>
                    <BlogCover post={post} index={index} />
                    <h3>{post.title}</h3>
                    <p>
                      {post.category} · {post.readTime}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
