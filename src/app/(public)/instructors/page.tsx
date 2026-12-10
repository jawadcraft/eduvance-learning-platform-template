import type { Metadata } from "next";
import { instructors } from "@/data/instructors";
import { InstructorCard } from "@/components/courses/InstructorCard";

export const metadata: Metadata = {
  title: "Instructors",
  description: "Meet the practitioners who teach on EDUVANCE.",
};

export default function InstructorsPage() {
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">03</span>
              <span>Faculty</span>
            </div>
            <div>
              <h1>The people behind the courses.</h1>
              <p className="lede">
                Practicing designers, engineers, scientists, writers, and educators. They teach what
                they use, and they read what you submit.
              </p>
            </div>
          </div>
        </div>
      </header>
      <div className="pub-body">
        <div className="container-wide">
          <div className="instructor-grid">
            {instructors.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
