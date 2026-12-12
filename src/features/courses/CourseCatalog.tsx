"use client";

import { useDeferredValue, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { courses } from "@/data/courses";
import { formatCurrency } from "@/lib/utils";
import { instructorById } from "@/data/instructors";
import { CourseCard } from "@/components/courses/CourseCard";
import { EmptyState } from "@/components/ui/Feedback";

const PAGE_SIZE = 6;
const levels = ["Beginner", "Intermediate", "Advanced"];
const priceOptions = [
  { value: "all", label: "Any price" },
  { value: "free", label: "Free" },
  { value: "under100", label: `Under ${formatCurrency(100)}` },
  { value: "over100", label: `${formatCurrency(100)} and up` },
];
const ratingOptions = [
  { value: "all", label: "Any rating" },
  { value: "4.5", label: "4.5 and up" },
  { value: "4.8", label: "4.8 and up" },
];

type Sort = "popular" | "rating" | "newest" | "duration";

export function CourseCatalog() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [price, setPrice] = useState("all");
  const [rating, setRating] = useState("all");
  const [sort, setSort] = useState<Sort>("popular");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    courses.forEach((course) => map.set(course.category, (map.get(course.category) ?? 0) + 1));
    return map;
  }, []);

  const categoryOptions = useMemo(
    () => Array.from(new Set(courses.map((course) => course.category))).sort(),
    [],
  );

  const reset = () => {
    setQuery("");
    setSelectedCategories([]);
    setSelectedLevels([]);
    setPrice("all");
    setRating("all");
    setSort("popular");
    setPage(1);
  };

  const toggleCategory = (value: string) => {
    setSelectedCategories((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
    setPage(1);
  };
  const toggleLevel = (value: string) => {
    setSelectedLevels((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const result = courses.filter((course) => {
      if (selectedCategories.length && !selectedCategories.includes(course.category)) return false;
      if (selectedLevels.length && !selectedLevels.includes(course.level)) return false;
      if (price === "free" && course.price !== 0) return false;
      if (price === "under100" && (course.price === 0 || course.price >= 100)) return false;
      if (price === "over100" && course.price < 100) return false;
      if (rating !== "all" && course.rating < Number(rating)) return false;
      if (q) {
        const haystack = [
          course.title,
          course.subtitle,
          course.category,
          course.level,
          ...course.tags,
          instructorById(course.instructorId).name,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    switch (sort) {
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
        break;
      case "duration":
        result.sort((a, b) => b.durationHours - a.durationHours);
        break;
      default:
        result.sort((a, b) => b.studentCount - a.studentCount);
    }
    return result;
  }, [deferredQuery, selectedCategories, selectedLevels, price, rating, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const activeCount =
    selectedCategories.length + selectedLevels.length + (price !== "all" ? 1 : 0) + (rating !== "all" ? 1 : 0);

  const chips = [
    ...selectedCategories.map((value) => ({
      key: `cat-${value}`,
      label: value,
      remove: () => toggleCategory(value),
    })),
    ...selectedLevels.map((value) => ({
      key: `lvl-${value}`,
      label: value,
      remove: () => toggleLevel(value),
    })),
    ...(price !== "all"
      ? [{ key: "price", label: priceOptions.find((option) => option.value === price)?.label ?? price, remove: () => setPrice("all") }]
      : []),
    ...(rating !== "all"
      ? [{ key: "rating", label: `${rating}+ rating`, remove: () => setRating("all") }]
      : []),
  ];

  return (
    <div className="catalog">
      <aside className={`filter-rail${filtersOpen ? " is-open" : ""}`} aria-label="Course filters">
        <div className="row-between">
          <span className="filter-group" style={{ fontWeight: 600, fontSize: 12 }}>
            Filters {activeCount ? `· ${activeCount}` : ""}
          </span>
          {activeCount ? (
            <button type="button" className="filter-reset" onClick={reset}>
              <RotateCcw size={11} aria-hidden="true" /> Clear all
            </button>
          ) : null}
        </div>

        <div className="filter-group" role="group" aria-labelledby="filter-discipline">
          <h3 id="filter-discipline">Discipline</h3>
          <div className="filter-options">
            {categoryOptions.map((category) => (
              <label className="filter-option" key={category}>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                />
                {category}
                <span className="count">{categoryCounts.get(category) ?? 0}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group" role="group" aria-labelledby="filter-level">
          <h3 id="filter-level">Level</h3>
          <div className="filter-options">
            {levels.map((level) => (
              <label className="filter-option" key={level}>
                <input
                  type="checkbox"
                  checked={selectedLevels.includes(level)}
                  onChange={() => toggleLevel(level)}
                />
                {level}
                <span className="count">{courses.filter((course) => course.level === level).length}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group" role="group" aria-labelledby="filter-price">
          <h3 id="filter-price">Price</h3>
          <div className="filter-options">
            {priceOptions.map((option) => (
              <label className="filter-option" key={option.value}>
                <input
                  type="radio"
                  name="price"
                  checked={price === option.value}
                  onChange={() => {
                    setPrice(option.value);
                    setPage(1);
                  }}
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group" role="group" aria-labelledby="filter-rating">
          <h3 id="filter-rating">Rating</h3>
          <div className="filter-options">
            {ratingOptions.map((option) => (
              <label className="filter-option" key={option.value}>
                <input
                  type="radio"
                  name="rating"
                  checked={rating === option.value}
                  onChange={() => {
                    setRating(option.value);
                    setPage(1);
                  }}
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>
      </aside>

      <div>
        <div className="catalog-toolbar">
          <button
            type="button"
            className="btn btn-secondary btn-sm filter-toggle"
            onClick={() => setFiltersOpen((value) => !value)}
            aria-expanded={filtersOpen}
          >
            <SlidersHorizontal aria-hidden="true" /> Filters
            {activeCount ? ` (${activeCount})` : ""}
          </button>
          <div className="input-wrap catalog-search">
            <Search aria-hidden="true" />
            <input
              className="input"
              type="search"
              placeholder="Search courses, topics, instructors…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              aria-label="Search courses"
            />
          </div>
          <select
            className="select"
            aria-label="Sort courses"
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
          >
            <option value="popular">Most popular</option>
            <option value="rating">Highest rated</option>
            <option value="newest">Recently updated</option>
            <option value="duration">Longest first</option>
          </select>
          <div className="catalog-view" role="group" aria-label="Result layout">
            <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")} aria-label="Grid view">
              <LayoutGrid aria-hidden="true" />
            </button>
            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")} aria-label="List view">
              <List aria-hidden="true" />
            </button>
          </div>
        </div>

        {chips.length ? (
          <div className="active-filters" aria-label="Active filters">
            {chips.map((chip) => (
              <button type="button" className="chip" key={chip.key} onClick={chip.remove}>
                {chip.label}
                <X aria-hidden="true" />
              </button>
            ))}
          </div>
        ) : null}

        <p className="catalog-count" aria-live="polite">
          <strong>{filtered.length}</strong> {filtered.length === 1 ? "course" : "courses"}
          {filtered.length ? (
            <>
              {" "}· showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)}
            </>
          ) : null}
        </p>

        {visible.length ? (
          <div className={`catalog-grid${view === "list" ? " is-list" : ""}`}>
            {visible.map((course) => (
              <CourseCard key={course.id} course={course} variant={view === "list" ? "row" : "grid"} />
            ))}
          </div>
        ) : (
          <div className="card">
            <EmptyState
              icon={<Search />}
              title="No courses match those filters"
              description="Try a broader search, remove a discipline, or clear the filters to see the full catalogue."
              action={
                <button type="button" className="btn btn-secondary" onClick={reset}>
                  <RotateCcw aria-hidden="true" /> Reset filters
                </button>
              }
            />
          </div>
        )}

        {totalPages > 1 ? (
          <div className="catalog-pagination">
            <div className="pagination" aria-label="Catalogue pagination">
              <button
                type="button"
                onClick={() => setPage(Math.max(1, safePage - 1))}
                disabled={safePage === 1}
                aria-label="Previous page"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-current={safePage === index + 1 ? "page" : undefined}
                  onClick={() => setPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage(Math.min(totalPages, safePage + 1))}
                disabled={safePage === totalPages}
                aria-label="Next page"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
