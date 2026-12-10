import type { Metadata } from "next";
import { Award, BookOpen, GraduationCap } from "lucide-react";
import { CourseCatalog } from "@/features/courses/CourseCatalog";
import { courses } from "@/data/courses";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Courses",
  description: "Browse the full EDUVANCE catalogue: design, development, data, business, languages, and more.",
};

export default function CoursesPage() {
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">01</span>
              <span>Catalogue</span>
            </div>
            <div>
              <h1>The course index.</h1>
              <p className="lede">
                {courses.length} courses across {categories.length} disciplines. Each one is built by
                a practitioner, assessed honestly, and meant to be finished.
              </p>
              <div className="head-meta">
                <span>
                  <BookOpen aria-hidden="true" /> {courses.length} courses
                </span>
                <span>
                  <GraduationCap aria-hidden="true" /> {courses.reduce((total, course) => total + course.studentCount, 0).toLocaleString("en-US")} enrollments
                </span>
                <span>
                  <Award aria-hidden="true" /> Certificates on completion
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="pub-body">
        <div className="container-wide">
          <CourseCatalog />
        </div>
      </div>
    </>
  );
}
