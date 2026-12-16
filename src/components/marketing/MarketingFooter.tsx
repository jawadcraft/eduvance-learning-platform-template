import Link from "next/link";
import { Download } from "lucide-react";
import { AUTHOR, GITHUB_URL } from "@/lib/site";

const groups = [
  {
    label: "Learn",
    links: [
      { href: "/courses", label: "All courses" },
      { href: "/categories", label: "Categories" },
      { href: "/instructors", label: "Instructors" },
      { href: "/search", label: "Search" },
      { href: "/pricing", label: "Plans & pricing" },
    ],
  },
  {
    label: "Platform",
    links: [
      { href: "/student/dashboard", label: "Student portal" },
      { href: "/instructor/dashboard", label: "Instructor studio" },
      { href: "/admin/dashboard", label: "Admin console" },
      { href: "/login", label: "Sign in" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Journal" },
      { href: "/contact", label: "Contact" },
      { href: "/help", label: "Help center" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="mkt-footer">
      <div className="container-wide">
        <div className="mkt-footer-top">
          <div className="mkt-footer-brand">
            <Link href="/" className="brand" aria-label="EDUVANCE home">
              <span className="brand-mark" aria-hidden="true">
                <span>E</span>
              </span>
              <span className="brand-word">EDUVANCE</span>
            </Link>
            <p>
              A learning platform for people who take learning seriously. Courses, assessment, and
              teaching tools in one place.
            </p>
            <span className="margin-mark">
              <span className="square" /> Est. 2019 · Lahore, PK
            </span>
            <div className="footer-credit">
              <span>
                Built by{" "}
                <a href={AUTHOR.site} target="_blank" rel="noreferrer">
                  Jawad Iftikhar
                </a>{" "}
                · available for custom work
              </span>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <Download size={12} aria-hidden="true" /> Download the source
              </a>
            </div>
          </div>

          <div className="mkt-footer-links">
            {groups.map((group) => (
              <div key={group.label}>
                <p className="footer-label">{group.label}</p>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mkt-footer-note">
          <p>
            Learning is a long conversation. <span>We try to keep our end of it useful.</span>
          </p>
          <Link href="/faq">Read the FAQ →</Link>
        </div>
        <div className="mkt-footer-bottom">
          <p>© 2026 EDUVANCE · Lahore, Pakistan. All rights reserved.</p>
          <div>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <Link href="/about#accessibility">Accessibility</Link>
            <Link href="/about#privacy">Privacy</Link>
            <Link href="/about#terms">Terms</Link>
            <a href={`${GITHUB_URL}/blob/main/ASSET-LICENSES.md`} target="_blank" rel="noreferrer">Asset licenses</a>
            <a href="#top">Back to top ↑</a>
                <a href="https://docs.jawadiftikhar.com/docs/eduvance.html">Documentation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
