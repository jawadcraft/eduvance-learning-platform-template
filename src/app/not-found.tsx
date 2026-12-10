import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { courses } from "@/data/courses";
import { CourseCover } from "@/components/courses/CourseCover";

export default function NotFound() {
  return (
    <div style={{ minHeight: "70dvh", display: "grid", placeItems: "center", padding: "var(--space-8) var(--space-4)" }}>
      <div style={{ maxWidth: 560, textAlign: "center" }}>
        <span className="margin-mark" style={{ justifyContent: "center" }}>
          <span className="square" /> Error 404 · Page not found
        </span>
        <h1 style={{ fontSize: "clamp(2rem, 1.4rem + 3vw, 3.2rem)", letterSpacing: "-0.04em", marginTop: 14 }}>
          This page is not in the syllabus.
        </h1>
        <p style={{ color: "var(--ink-2)", fontSize: 14, marginTop: 10, lineHeight: 1.6 }}>
          The link may be old, or the page may have moved. The catalogue is a good place to pick the
          thread back up.
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
          <Link className="btn btn-primary" href="/courses">
            <Compass aria-hidden="true" /> Browse courses
          </Link>
          <Link className="btn btn-secondary" href="/">
            Back home
          </Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 36, textAlign: "left" }}>
          {courses.slice(0, 3).map((course) => (
            <Link href={`/courses/${course.slug}`} key={course.id} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <CourseCover course={course} />
              <span style={{ fontSize: 10, fontWeight: 600, lineHeight: 1.3 }}>{course.title}</span>
              <span style={{ fontSize: 9, color: "var(--ink-3)", display: "inline-flex", alignItems: "center", gap: 3 }}>
                Open <ArrowRight size={9} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
