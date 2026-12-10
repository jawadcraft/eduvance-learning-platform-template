import type { ReactNode } from "react";
import Link from "next/link";
import { AuthPanel } from "@/components/auth/AuthPanel";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import "@/styles/auth.css";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="auth-shell">
      <div className="auth-main">
        <div className="auth-top">
          <Link href="/" className="brand" aria-label="EDUVANCE home">
            <span className="brand-mark" aria-hidden="true">
              <span>E</span>
            </span>
            <span>
              <span className="brand-word">EDUVANCE</span>
              <span className="brand-sub">Learning platform</span>
            </span>
          </Link>
          <ThemeToggle />
        </div>
        <main id="main" className="auth-form-wrap">{children}</main>
        <p className="auth-legal">
          © 2026 EDUVANCE ·{" "}
          <Link href="/help">Help</Link> ·{" "}
          <Link href="/faq">FAQ</Link>
        </p>
      </div>
      <AuthPanel />
    </div>
  );
}
