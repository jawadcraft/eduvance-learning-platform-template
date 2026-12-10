import type { Metadata } from "next";
import { HelpCenter } from "@/features/help/HelpCenter";

export const metadata: Metadata = {
  title: "Help center",
  description: "Answers and guidance for using EDUVANCE as a student, instructor, or institution.",
};

export default function HelpPage() {
  return (
    <>
      <header className="pub-head" style={{ textAlign: "center" }}>
        <div className="container-wide" style={{ maxWidth: 760 }}>
          <div className="mkt-margin-note" style={{ justifyContent: "center", marginBottom: 12 }}>
            <span className="num">09</span>
            <span>Help center</span>
          </div>
          <h1 style={{ marginInline: "auto" }}>How can we help?</h1>
          <p className="lede" style={{ marginInline: "auto" }}>
            Search the common answers, or pick a topic. If it is not here, support is a short form
            away.
          </p>
        </div>
      </header>
      <div className="pub-body">
        <div className="container-wide">
          <HelpCenter />
        </div>
      </div>
    </>
  );
}
