import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Check, Clock, GraduationCap, Presentation, ShieldCheck, Users } from "lucide-react";
import { courses } from "@/data/courses";
import { instructors } from "@/data/instructors";
import { categories } from "@/data/categories";
import { reviews } from "@/data/reviews";
import { courseById } from "@/data/courses";
import { editorialImages } from "@/data/media";
import { upcomingEvents } from "@/data/events";
import { formatDate } from "@/lib/utils";
import { AUTHOR, GITHUB_URL, SITE_URL } from "@/lib/site";
import { CourseCover, courseCode } from "@/components/courses/CourseCover";
import { Avatar } from "@/components/ui/Avatar";
import { RatingLine } from "@/components/ui/Stars";
import { Accordion } from "@/components/ui/Accordion";
import { compactNumber, formatCurrency } from "@/lib/utils";
import { instructorById } from "@/data/instructors";

export const metadata: Metadata = {
  title: "Free LMS & Dashboard Template for Next.js",
  description:
    "Download EDUVANCE free: an open-source LMS and dashboard website built with Next.js, TypeScript, and hand-written CSS. Student portal, instructor studio, admin console, course player, quizzes, and analytics included.",
};

const featured = courses.filter((course) => course.bestseller).slice(0, 3);
const featureCourse = courses[0];

const whyRows = [
  {
    title: "Depth over catalogue size",
    body: "Every course is built by someone who does the work, with real artifacts and honest sequencing instead of slide decks. We would rather have twelve courses worth finishing than two thousand worth abandoning.",
    aside: "12 deep courses across 9 disciplines, each with modules, assignments, and assessments.",
    meta: "Curriculum",
  },
  {
    title: "Assessment you can trust",
    body: "Quizzes with explanations, timed exams, graded assignments, and instructor feedback. Progress means something here because someone actually looked at your work.",
    aside: "Every quiz answer is explained. Every graded assignment carries written feedback.",
    meta: "Assessment",
  },
  {
    title: "One platform, three rooms",
    body: "Students learn. Instructors teach, publish, and earn. Administrators run the institution. The same design system serves three very different jobs without collapsing them into one dashboard.",
    aside: "Student portal, Instructor studio, and Admin console, each shaped around its own work.",
    meta: "Platform",
  },
];

const faqs = [
  {
    title: "Are the courses live or self-paced?",
    content:
      "Both. Every course is self-paced with recorded lessons and readings, and most include live office hours, workshops, or critique sessions. Upcoming sessions appear in your calendar and can be joined from the student portal.",
  },
  {
    title: "Do I get a certificate when I finish?",
    content:
      "Yes. Completed courses with a passing average issue a verifiable certificate with a credential ID, your hours, and your grade band. You can preview and print certificates from the Certificates page.",
  },
  {
    title: "Can my institution or team use EDUVANCE?",
    content:
      "Institutions get seat management, an administrator console, enrollment reporting, and invoiced billing. The Institution plan starts with a short pilot conversation rather than a self-serve checkout.",
  },
  {
    title: "What does an instructor earn?",
    content:
      "Instructors keep 80% of course revenue after payment processing, with monthly payouts and a clear earnings dashboard. Institution licensing is negotiated separately.",
  },
  {
    title: "Is there a free plan?",
    content:
      "Yes. Free courses, notes, bookmarks, and progress tracking are available without a card. Plus unlocks the full catalogue, certificates, and offline lessons.",
  },
];

export default function LandingPage() {
  const leadReview = reviews[0];
  const leadCourse = courseById(leadReview.courseId);
  const nextLive = upcomingEvents.find((event) => event.kind === "live");

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container-wide hero-grid">
          <div className="hero-copy">
            <div className="margin-mark hero-note">
              <span className="square" /> Winter term · Open enrollment
            </div>
            <h1 className="hero-title">
              Learn with <span className="hero-accent">intent.</span>
            </h1>
            <p className="hero-lede">
              Serious courses, honest assessment, and the tools to teach them, in one calm platform.
              EDUVANCE is built for students, instructors, and institutions that care about the
              difference between completion and understanding.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg" href="/courses">
                Browse courses <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="btn btn-secondary btn-lg" href="/pricing">
                For institutions
              </Link>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                {instructors.slice(0, 4).map((instructor) => (
                  <Avatar key={instructor.id} name={instructor.name} accent={instructor.accent} size="sm" />
                ))}
              </div>
              <span>
                <strong>42,000+</strong> learners
              </span>
              <span className="dot-sep" />
              <span>
                <strong>4.8</strong> average rating
              </span>
              <span className="dot-sep" />
              <span>
                <strong>120</strong> institutions
              </span>
            </div>
          </div>

          <div className="dossier-wrap">
            <div className="dossier-stack" aria-label="A selection of current courses">
              {featured.map((course) => {
                const instructor = instructorById(course.instructorId);
                return (
                  <Link href={`/courses/${course.slug}`} className="dossier-card" key={course.id}>
                    <div className="dossier-top">
                      <span className="dossier-code">{courseCode(course)}</span>
                      <span className="badge badge-neutral">{course.level}</span>
                    </div>
                    <p className="dossier-cat">{course.category}</p>
                    <h3>{course.title}</h3>
                    <div className="dossier-meta">
                      <span>
                        <Clock aria-hidden="true" /> {course.durationHours}h
                      </span>
                      <span>
                        <Users aria-hidden="true" /> {compactNumber(course.studentCount)}
                      </span>
                      <span className="dossier-price">
                        {course.price === 0 ? "Free" : formatCurrency(course.price)}
                      </span>
                    </div>
                    <div className="dossier-rule" />
                    <div className="dossier-meta" style={{ fontSize: 10 }}>
                      <span style={{ color: "var(--ink-3)" }}>With {instructor.name}</span>
                      <span style={{ marginLeft: "auto", color: "var(--primary)" }}>
                        View course <ArrowRight size={11} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
            <span className="dossier-caption">This week&rsquo;s index · {featured.length} of {courses.length} courses</span>
          </div>
        </div>
      </section>

      {/* Discipline ticker */}
      <div className="discipline-strip" aria-label="Disciplines">
        <div className="discipline-track">
          {[0, 1].map((copy) => (
            <div key={copy} style={{ display: "flex" }} aria-hidden={copy === 1 ? "true" : undefined}>
              {categories.map((category) => (
                <Link href={`/categories/${category.slug}`} className="discipline-item" key={`${copy}-${category.id}`} tabIndex={copy === 1 ? -1 : undefined}>
                  <strong>{category.name}</strong>
                  <span>{String(category.courseCount).padStart(2, "0")}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Why */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide">
          <div className="mkt-section-head">
            <div className="mkt-margin-note">
              <span className="num">01</span>
              <span>The platform</span>
            </div>
            <div>
              <h2 className="mkt-sec-title">Built around the work of learning, not the theater of it.</h2>
              <p className="mkt-sec-lede">
                Most platforms optimize for time-on-app. We optimize for the moment you can do
                something you could not do before.
              </p>
            </div>
          </div>
          <div className="why-rows">
            {whyRows.map((row, index) => (
              <div className="why-row" key={row.title}>
                <span className="why-index">0{index + 1}</span>
                <div>
                  <h3>{row.title}</h3>
                  <p>{row.body}</p>
                </div>
                <div className="why-aside">
                  <strong>{row.meta}</strong>
                  {row.aside}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses showcase */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide">
          <div className="mkt-section-head">
            <div className="mkt-margin-note">
              <span className="num">02</span>
              <span>Selected courses</span>
            </div>
            <div className="row-between" style={{ alignItems: "flex-end" }}>
              <div>
                <h2 className="mkt-sec-title">A small catalogue, taken seriously.</h2>
              </div>
              <Link className="section-link" href="/courses">
                All {courses.length} courses <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="showcase-grid">
            <article className="showcase-feature">
              <Link href={`/courses/${featureCourse.slug}`} aria-label={`Open ${featureCourse.title}`}>
                <CourseCover course={featureCourse} />
              </Link>
              <div className="showcase-body">
                <div className="row-between">
                  <span className="badge badge-primary">{featureCourse.category}</span>
                  <RatingLine rating={featureCourse.rating} count={featureCourse.reviewCount} />
                </div>
                <h3>
                  <Link href={`/courses/${featureCourse.slug}`}>{featureCourse.title}</Link>
                </h3>
                <p>{featureCourse.subtitle} {featureCourse.description.split(".")[0]}.</p>
                <div className="showcase-foot">
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "var(--ink-2)" }}>
                    <Avatar
                      name={instructorById(featureCourse.instructorId).name}
                      accent={instructorById(featureCourse.instructorId).accent}
                      size="sm"
                    />
                    {instructorById(featureCourse.instructorId).name}
                    <span style={{ color: "var(--ink-3)" }}>·</span> {featureCourse.durationHours}h
                  </div>
                  <Link className="btn btn-secondary btn-sm" href={`/courses/${featureCourse.slug}`}>
                    View course
                  </Link>
                </div>
              </div>
            </article>

            <div>
              <div className="showcase-list">
                {courses
                  .filter((course) => course.id !== featureCourse.id)
                  .slice(0, 5)
                  .map((course) => (
                    <Link href={`/courses/${course.slug}`} className="showcase-item" key={course.id}>
                      <CourseCover course={course} />
                      <div>
                        <h4>{course.title}</h4>
                        <p>
                          {course.category} · {course.durationHours}h · {course.level}
                        </p>
                      </div>
                      <ArrowRight className="arrow" size={15} aria-hidden="true" />
                    </Link>
                  ))}
              </div>
              <Link className="showcase-all" href="/courses">
                Browse the full catalogue <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live cohort strip */}
      {nextLive ? (
        <div className="cohort-strip">
          <div className="container-wide">
            <span className="live-pill">Live this week</span>
            <p>
              <strong>{nextLive.title}</strong>
              <span>
                {formatDate(nextLive.date)} · {nextLive.time} · {nextLive.course}
              </span>
            </p>
            <div className="cohort-actions">
              <Link className="section-link" href="/student/calendar">
                See the calendar <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="btn btn-secondary btn-sm" href="/student/dashboard">
                Open student portal
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* Stats */}
      <section className="stats-band" aria-label="Platform statistics" data-reveal>
        <div className="container-wide">
          <div className="stat-cell">
            <strong>42,000</strong>
            <span>Active learners</span>
            <em>Across 38 countries</em>
          </div>
          <div className="stat-cell">
            <strong>120</strong>
            <span>Institutions</span>
            <em>Universities, teams, schools</em>
          </div>
          <div className="stat-cell">
            <strong>4.8</strong>
            <span>Average course rating</span>
            <em>From 8,900 reviews</em>
          </div>
          <div className="stat-cell">
            <strong>86%</strong>
            <span>Course completion</span>
            <em>Learners who finish what they start</em>
          </div>
        </div>
        <div className="stats-note">
          <div className="container-wide">
            <span>Platform snapshot · December 2026</span>
            <span>Data shown is representative sample data</span>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide">
          <div className="mkt-section-head">
            <div className="mkt-margin-note">
              <span className="num">03</span>
              <span>Faculty</span>
            </div>
            <div>
              <h2 className="mkt-sec-title">Taught by people who still do the work.</h2>
              <p className="mkt-sec-lede">
                Designers, engineers, scientists, and writers with active practices. They teach what
                they use, and they read your work.
              </p>
            </div>
          </div>
          <div className="faculty-list">
            {instructors.slice(0, 5).map((instructor, index) => (
              <div className="faculty-item" key={instructor.id}>
                <span className="faculty-index">0{index + 1}</span>
                <Avatar name={instructor.name} accent={instructor.accent} />
                <div className="faculty-who">
                  <h3>
                    <Link href={`/instructors/${instructor.slug}`}>{instructor.name}</Link>
                  </h3>
                  <p>{instructor.title}</p>
                </div>
                <div className="faculty-tags">
                  {instructor.expertise.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link className="faculty-link" href={`/instructors/${instructor.slug}`}>
                  Profile <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
          <Link className="showcase-all" href="/instructors">
            Meet all {instructors.length} instructors <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Field notes · the library */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide library-feature">
          <div className="library-frame">
            <Image
              src={editorialImages.library}
              alt="A university library reading room with long wooden tables, lamps, and tall shelves of books"
              width={1200}
              height={800}
              sizes="(max-width: 900px) 100vw, 560px"
            />
            <span className="library-caption">
              The reading room · Graz University Library · credits in the photo attribution file
            </span>
          </div>
          <div className="library-copy">
            <div className="mkt-margin-note">
              <span>Field notes</span>
              <span>A place to think</span>
            </div>
            <h2 className="mkt-sec-title">Quiet enough to read. Serious enough to finish.</h2>
            <p className="mkt-sec-lede">
              We built the interface we wanted when we were studying: generous space, plain
              language, and nothing competing with the material.
            </p>
            <div className="library-notes">
              <div>
                <strong>Student-first</strong>
                <p>One dashboard for courses, deadlines, grades, and the next lesson. The player gets out of the way.</p>
              </div>
              <div>
                <strong>Built for teaching</strong>
                <p>A studio with course creation, curriculum editing, grading, live classes, and earnings in one place.</p>
              </div>
              <div>
                <strong>Institution-ready</strong>
                <p>Seat management, approvals, payments, reports, and roles for the people running the platform.</p>
              </div>
            </div>
            <div className="library-actions">
              <Link className="btn btn-secondary" href="/about">
                About EDUVANCE
              </Link>
              <Link className="btn btn-ghost" href="/instructors">
                Meet the faculty <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide">
          <div className="mkt-section-head">
            <div className="mkt-margin-note">
              <span className="num">04</span>
              <span>From the classroom</span>
            </div>
            <div>
              <h2 className="mkt-sec-title">What people say when nobody prompts them.</h2>
            </div>
          </div>
          <div className="quote-feature">
            <span className="quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            <div>
              <blockquote>{leadReview.body}</blockquote>
              <div className="quote-attr">
                <Avatar name={leadReview.author} size="sm" />
                <span>
                  <strong>{leadReview.author}</strong> · {leadCourse?.title}
                </span>
              </div>
            </div>
          </div>
          <div className="quote-secondary">
            {reviews.slice(4, 6).map((review) => (
              <div key={review.id}>
                <blockquote>&ldquo;{review.body}&rdquo;</blockquote>
                <div className="quote-attr">
                  <span>
                    <strong>{review.author}</strong> · {courseById(review.courseId)?.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The method */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide">
          <div className="mkt-section-head">
            <div className="mkt-margin-note">
              <span>The method</span>
              <span>How a course works</span>
            </div>
            <div>
              <h2 className="mkt-sec-title">Four moves, repeated until it sticks.</h2>
              <p className="mkt-sec-lede">
                Every course follows the same shape. The subject changes; the discipline of
                practice, feedback, and proof does not.
              </p>
            </div>
          </div>
          <div className="method-rail">
            {[
              ["01", "Choose with intent", "A small catalogue, clear prerequisites, and a preview of the work before you commit."],
              ["02", "Learn the decision", "Video, reading, and worked examples built around judgment, not feature tours."],
              ["03", "Practice on real work", "Assignments that ask for an artifact, a rationale, and a revision."],
              ["04", "Prove it, keep it", "Quizzes with explanations, instructor feedback, and a certificate with hours and a grade band."],
            ].map(([num, title, body]) => (
              <div className="method-step" key={num}>
                <span className="method-num">{num}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three rooms */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide">
          <div className="mkt-section-head">
            <div className="mkt-margin-note">
              <span>Three rooms</span>
              <span>One platform</span>
            </div>
            <div>
              <h2 className="mkt-sec-title">The same system, three different jobs.</h2>
              <p className="mkt-sec-lede">
                Students learn. Instructors teach and earn. Administrators run the institution.
                Each room has its own navigation and its own idea of what matters today.
              </p>
            </div>
          </div>
          <div className="rooms-grid">
            {[
              {
                tone: "student",
                title: "Student portal",
                body: "Courses, player, assignments, timed quizzes, grades, calendar, certificates, notes, and bookmarks.",
                href: "/student/dashboard",
                icon: GraduationCap,
                link: "Open student portal",
              },
              {
                tone: "instructor",
                title: "Instructor studio",
                body: "Course wizard, curriculum editor, students, grading, quiz builder, analytics, earnings, and messages.",
                href: "/instructor/dashboard",
                icon: Presentation,
                link: "Open instructor studio",
              },
              {
                tone: "admin",
                title: "Admin console",
                body: "Users and roles, course approvals, categories, enrollments, payments, reports, moderation, and support.",
                href: "/admin/dashboard",
                icon: ShieldCheck,
                link: "Open admin console",
              },
            ].map((room) => {
              const Icon = room.icon;
              return (
                <article className="room-card" data-tone={room.tone} key={room.title}>
                  <span className="glyph" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h3>{room.title}</h3>
                  <p>{room.body}</p>
                  <Link href={room.href}>
                    {room.link} <ArrowRight size={11} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide">
          <div className="mkt-section-head">
            <div className="mkt-margin-note">
              <span className="num">05</span>
              <span>Plans</span>
            </div>
            <div>
              <h2 className="mkt-sec-title">Start free. Grow when it earns it.</h2>
              <p className="mkt-sec-lede">
                Individual learners, working professionals, and whole institutions use the same
                platform with different room to move.
              </p>
            </div>
          </div>
          <div className="plan-strip">
            <div className="plan-cell">
              <span className="plan-name">Learner</span>
              <span className="plan-price">
                $0 <span>forever</span>
              </span>
              <ul className="plan-features">
                <li>
                  <Check aria-hidden="true" /> All free courses
                </li>
                <li>
                  <Check aria-hidden="true" /> Progress, notes, and bookmarks
                </li>
                <li>
                  <Check aria-hidden="true" /> Community discussions
                </li>
              </ul>
              <Link href="/register" className="btn btn-secondary btn-sm">
                Create account
              </Link>
            </div>
            <div className="plan-cell is-featured">
              <span className="plan-name">Plus · for individuals</span>
              <span className="plan-price">
                $24 <span>/ month</span>
              </span>
              <ul className="plan-features">
                <li>
                  <Check aria-hidden="true" /> The full catalogue
                </li>
                <li>
                  <Check aria-hidden="true" /> Certificates and offline lessons
                </li>
                <li>
                  <Check aria-hidden="true" /> Live class access
                </li>
              </ul>
              <Link href="/pricing" className="btn btn-primary btn-sm">
                Choose Plus
              </Link>
            </div>
            <div className="plan-cell">
              <span className="plan-name">Institution</span>
              <span className="plan-price">
                Custom <span>per seat</span>
              </span>
              <ul className="plan-features">
                <li>
                  <Check aria-hidden="true" /> Admin console and reporting
                </li>
                <li>
                  <Check aria-hidden="true" /> Seat management and invoicing
                </li>
                <li>
                  <Check aria-hidden="true" /> Instructor studio for your faculty
                </li>
              </ul>
              <Link href="/contact" className="btn btn-secondary btn-sm">
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mkt-section" data-reveal>
        <div className="container-wide faq-split">
          <div className="faq-side">
            <div className="mkt-margin-note">
              <span className="num">06</span>
              <span>Questions</span>
            </div>
            <h2 className="mkt-sec-title" style={{ marginTop: 14 }}>
              Before you start.
            </h2>
            <p className="mkt-sec-lede">Short answers to the things people ask first.</p>
            <Link className="btn btn-secondary" href="/faq">
              Full FAQ <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band" data-reveal>
        <div className="container-wide cta-inner">
          <div>
            <h2>Start with one course.</h2>
            <p>
              No credit card for the free catalogue. Create an account and keep your progress,
              notes, and certificates in one place.
            </p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-primary btn-lg" href="/register">
              Create an account <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="btn btn-secondary btn-lg" href="/contact">
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: SITE_URL,
                name: "EDUVANCE",
                description:
                  "A free, open-source learning management system and dashboard template built with Next.js.",
                inLanguage: "en",
                potentialAction: {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
                  },
                  "query-input": "required name=search_term_string",
                },
              },
              {
                "@type": "SoftwareApplication",
                "@id": `${SITE_URL}/#app`,
                name: "EDUVANCE LMS",
                applicationCategory: "EducationalApplication",
                applicationSubCategory: "Learning management system",
                operatingSystem: "Web",
                url: SITE_URL,
                downloadUrl: GITHUB_URL,
                softwareVersion: "1.0.0",
                license: "https://opensource.org/license/mit",
                offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
                author: {
                  "@type": "Person",
                  name: AUTHOR.name,
                  url: AUTHOR.site,
                  email: AUTHOR.email,
                },
                description:
                  "Free open-source LMS with student, instructor, and administrator workspaces, a course player, quizzes, and analytics.",
              },
              {
                "@type": "EducationalOrganization",
                "@id": `${SITE_URL}/#organization`,
                name: "EDUVANCE",
                url: SITE_URL,
                founder: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.site },
              },
            ],
          }),
        }}
      />
    </>
  );
}
