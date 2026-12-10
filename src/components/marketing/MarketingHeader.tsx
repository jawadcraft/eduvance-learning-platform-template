"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Download,
  GraduationCap,
  Heart,
  Menu,
  Search,
  Users,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Avatar } from "@/components/ui/Avatar";
import { CourseCover } from "@/components/courses/CourseCover";
import { useDismiss } from "@/hooks/useDismiss";
import { useAppStore } from "@/store/useAppStore";
import { courses } from "@/data/courses";
import { categories } from "@/data/categories";
import { instructors } from "@/data/instructors";
import { cn, compactNumber, formatCurrency } from "@/lib/utils";
import { GITHUB_URL } from "@/lib/site";

type MenuId = "learn" | "disciplines" | "faculty";

const navItems: Array<{ id?: MenuId; href?: string; label: string; matches: string[] }> = [
  { id: "learn", label: "Learn", matches: ["/courses", "/search", "/student"] },
  { id: "disciplines", label: "Disciplines", matches: ["/categories"] },
  { id: "faculty", label: "Faculty", matches: ["/instructors"] },
  { href: "/pricing", label: "Pricing", matches: ["/pricing"] },
  { href: "/blog", label: "Journal", matches: ["/blog"] },
];

const levels = ["Beginner", "Intermediate", "Advanced"];
const featured = courses[0];

export function MarketingHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const wishlistCount = useAppStore((state) => state.wishlistCourseIds.length);
  useDismiss(headerRef, () => setOpen(null), open !== null);

  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  const toggle = (id: MenuId) => setOpen((current) => (current === id ? null : id));

  return (
    <header className="mkt-header" ref={headerRef}>
      <div className="container-wide mkt-header-inner">
        <Link href="/" className="brand" aria-label="EDUVANCE home">
          <span className="brand-mark" aria-hidden="true">
            <span>E</span>
          </span>
          <span>
            <span className="brand-word">EDUVANCE</span>
            <span className="brand-sub">Learning platform</span>
          </span>
        </Link>

        <nav className="mkt-nav" aria-label="Main navigation">
          {navItems.map((item) =>
            item.id ? (
              <button
                key={item.id}
                type="button"
                className={cn("mkt-nav-item", open === item.id && "is-open", item.matches.some((match) => pathname.startsWith(match)) && "is-active")}
                aria-expanded={open === item.id}
                aria-controls={`mega-${item.id}`}
                onClick={() => toggle(item.id as MenuId)}
              >
                {item.label}
                <ChevronDown aria-hidden="true" />
              </button>
            ) : (
              <Link
                key={item.href}
                href={item.href ?? "/"}
                className={cn("mkt-nav-link", item.matches.some((match) => pathname.startsWith(match)) && "is-active")}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="mkt-actions">
          <Link href="/search" className="icon-btn mkt-search" aria-label="Search the catalogue">
            <Search aria-hidden="true" />
          </Link>
          <Link
            href="/student/wishlist"
            className="icon-btn mkt-wishlist"
            aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} saved` : ""}`}
          >
            <Heart aria-hidden="true" />
            {wishlistCount ? <span className="wish-count">{wishlistCount}</span> : null}
          </Link>
          <ThemeToggle />
          <Link href="/login" className="mkt-signin">
            Sign in
          </Link>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm mkt-download">
            <Download aria-hidden="true" /> Download
          </a>
          <Link href="/register" className="btn btn-primary btn-sm">
            Start learning
          </Link>
          <button
            type="button"
            className="icon-btn mkt-burger"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open === "learn" ? (
        <div className="mega-panel" id="mega-learn" role="region" aria-label="Learn menu">
          <div className="container-wide mega-inner">
            <div className="mega-grid mega-grid-learn">
              <div className="mega-col">
                <p className="mega-title">Start here</p>
                <Link className="mega-link" href="/courses">
                  All courses <span>{courses.length}</span>
                </Link>
                <Link className="mega-link" href="/courses">
                  Free courses <span>{courses.filter((course) => course.price === 0).length}</span>
                </Link>
                <Link className="mega-link" href="/search">
                  Search the catalogue
                </Link>
                <Link className="mega-link" href="/categories">
                  Browse disciplines
                </Link>
                <Link className="mega-link" href="/student/discover">
                  Open the student portal
                </Link>
              </div>
              <div className="mega-col">
                <p className="mega-title">By level</p>
                {levels.map((level) => (
                  <Link className="mega-link" href="/courses" key={level}>
                    {level}
                    <span>{courses.filter((course) => course.level === level).length}</span>
                  </Link>
                ))}
                <p className="mega-title" style={{ marginTop: 18 }}>
                  For institutions
                </p>
                <Link className="mega-link" href="/pricing">
                  Plans & pricing
                </Link>
                <Link className="mega-link" href="/contact">
                  Talk to an advisor
                </Link>
                <Link className="mega-link" href="/admin/dashboard">
                  Admin console preview
                </Link>
                <a className="mega-link" href={GITHUB_URL} target="_blank" rel="noreferrer">
                  Download the source <Download aria-hidden="true" />
                </a>
              </div>
              <div className="mega-feature">
                <CourseCover course={featured} />
                <p className="mega-feature-kicker">Featured course</p>
                <h3>{featured.title}</h3>
                <p>{featured.subtitle}</p>
                <div className="mega-feature-meta">
                  <span>
                    <Clock aria-hidden="true" /> {featured.durationHours}h
                  </span>
                  <span>
                    <Users aria-hidden="true" /> {compactNumber(featured.studentCount)}
                  </span>
                  <span style={{ marginLeft: "auto", color: "var(--ink)" }}>{formatCurrency(featured.price)}</span>
                </div>
                <Link className="btn btn-secondary btn-sm" href={`/courses/${featured.slug}`}>
                  View course <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mega-foot">
              <span>
                <GraduationCap aria-hidden="true" /> Students, instructors, and institutions on one platform.
              </span>
              <Link href="/about">
                About EDUVANCE <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {open === "disciplines" ? (
        <div className="mega-panel" id="mega-disciplines" role="region" aria-label="Disciplines menu">
          <div className="container-wide mega-inner">
            <div className="mega-grid mega-grid-disciplines">
              <div>
                <p className="mega-title">The discipline index</p>
                <div className="mega-cats">
                  {categories.map((category) => (
                    <Link
                      className="mega-cat"
                      href={`/categories/${category.slug}`}
                      key={category.id}
                      style={{ "--cat-accent": category.accent } as React.CSSProperties}
                    >
                      <span className="mega-cat-dot" aria-hidden="true" />
                      {category.name}
                      <span className="mega-cat-count">{String(category.courseCount).padStart(2, "0")}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <aside className="mega-aside">
                <h4>Not sure where to start?</h4>
                <p>
                  The catalogue is small on purpose. Filter by discipline, level, or price, or take a
                  free course first.
                </p>
                <Link className="mega-link" href="/courses">
                  Open the catalogue <ArrowRight aria-hidden="true" />
                </Link>
                <Link className="mega-link" href="/search">
                  Search by topic <ArrowRight aria-hidden="true" />
                </Link>
                <div className="mega-quote" style={{ borderLeft: 0, paddingLeft: 0, marginTop: 14 }}>
                  <p>“A discipline gets added only when there is a course worth taking in it.”</p>
                  <span>The catalogue rule</span>
                </div>
              </aside>
            </div>
          </div>
        </div>
      ) : null}

      {open === "faculty" ? (
        <div className="mega-panel" id="mega-faculty" role="region" aria-label="Faculty menu">
          <div className="container-wide mega-inner">
            <div className="mega-grid mega-grid-faculty">
              <div>
                <p className="mega-title">Teaching now</p>
                <div className="mega-faculty-list">
                  {instructors.slice(0, 4).map((instructor) => (
                    <Link className="mega-faculty" href={`/instructors/${instructor.slug}`} key={instructor.id}>
                      <Avatar name={instructor.name} accent={instructor.accent} size="sm" />
                      <span>
                        <strong>{instructor.name}</strong>
                        <span>{instructor.expertise[0]}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mega-col">
                <p className="mega-title">Explore</p>
                <Link className="mega-link" href="/instructors">
                  All instructors <span>{instructors.length}</span>
                </Link>
                <Link className="mega-link" href="/blog">
                  The journal
                </Link>
                <Link className="mega-link" href="/about">
                  About EDUVANCE
                </Link>
                <Link className="mega-link" href="/help">
                  Help center
                </Link>
                <Link className="mega-link" href="/contact">
                  Contact the faculty team
                </Link>
              </div>
              <div className="mega-quote">
                <p>“Teach the decision, not the tool. The tool changes; the reasoning should survive it.”</p>
                <span>Zara Siddiqui · Design systems</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {mobileOpen ? (
        <div className="mkt-mobile-panel">
          <nav aria-label="Mobile navigation">
            {[
              ["Courses", "/courses"],
              ["Disciplines", "/categories"],
              ["Instructors", "/instructors"],
              ["Search", "/search"],
              ["Wishlist", "/student/wishlist"],
              ["Pricing", "/pricing"],
              ["Journal", "/blog"],
              ["Student portal", "/student/dashboard"],
              ["Instructor studio", "/instructor/dashboard"],
              ["Admin console", "/admin/dashboard"],
            ].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
                {label}
              </Link>
            ))}
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>
              Download the source
            </a>
          </nav>
          <div className="mkt-mobile-actions">
            <Link href="/login" className="btn btn-secondary btn-block" onClick={() => setMobileOpen(false)}>
              Sign in
            </Link>
            <Link href="/register" className="btn btn-primary btn-block" onClick={() => setMobileOpen(false)}>
              Start learning
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
