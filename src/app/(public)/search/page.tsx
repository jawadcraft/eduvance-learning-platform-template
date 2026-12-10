import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchExperience } from "@/features/search/SearchExperience";

export const metadata: Metadata = {
  title: "Search",
  description: "Search EDUVANCE courses, instructors, journal essays, and disciplines.",
};

export default function SearchPage() {
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">10</span>
              <span>Search</span>
            </div>
            <div>
              <h1>Find the thread.</h1>
              <p className="lede">
                Search the whole catalogue: courses, faculty, disciplines, and the journal. Short
                phrases work better than long ones.
              </p>
            </div>
          </div>
        </div>
      </header>
      <div className="pub-body">
        <div className="container-wide">
          <Suspense fallback={<div className="skeleton" style={{ height: 320, borderRadius: 14 }} />}>
            <SearchExperience />
          </Suspense>
        </div>
      </div>
    </>
  );
}
