"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div style={{ minHeight: "70dvh", display: "grid", placeItems: "center", padding: "var(--space-8) var(--space-4)" }}>
      <div style={{ maxWidth: 480, textAlign: "center" }}>
        <span
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: "var(--warning-soft)",
            color: "var(--warning)",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 14px",
          }}
          aria-hidden="true"
        >
          <TriangleAlert size={22} />
        </span>
        <h1 style={{ fontSize: "var(--text-2xl)", letterSpacing: "-0.03em" }}>Something slipped.</h1>
        <p style={{ color: "var(--ink-2)", fontSize: 14, marginTop: 8, lineHeight: 1.6 }}>
          This page hit an unexpected error. Nothing you did was lost in this demo: your local
          progress is stored in the browser.
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20 }}>
          <button type="button" className="btn btn-primary" onClick={reset}>
            <RotateCcw aria-hidden="true" /> Try again
          </button>
          <a className="btn btn-secondary" href="/">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
