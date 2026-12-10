import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap, Presentation, ShieldCheck } from "lucide-react";
import { editorialImages } from "@/data/media";

export const metadata: Metadata = {
  title: "About",
  description: "Why EDUVANCE exists, what it believes, and how the platform is organized.",
};

const principles = [
  {
    title: "Teach the decision, not the tool",
    body: "Tools change every season. The reasoning behind a good decision lasts longer. Courses center on judgment: what to choose, what to trade away, and how to know the difference.",
    meta: "Curriculum",
    aside: "Artifacts from real work, not hypothetical perfection.",
  },
  {
    title: "Assessment is a courtesy",
    body: "If we ask for your time, we owe you an honest signal about whether it worked. Quizzes explain their answers. Assignments get written feedback. Progress is earned, not clicked.",
    meta: "Assessment",
    aside: "Every quiz answer includes an explanation.",
  },
  {
    title: "Keep the interface quiet",
    body: "A learning platform should get out of the way of the material. We favor generous space, plain language, and a design system that stays consistent across every role.",
    meta: "Design",
    aside: "One system, three workspaces, no decoration for its own sake.",
  },
];

const rooms = [
  {
    tone: "student",
    title: "Student portal",
    body: "Courses, assignments, quizzes, grades, certificates, and a calendar that keeps the week honest.",
    href: "/student/dashboard",
    icon: GraduationCap,
    link: "Open student portal",
  },
  {
    tone: "instructor",
    title: "Instructor studio",
    body: "Course creation, curriculum editing, student progress, grading, live classes, and earnings.",
    href: "/instructor/dashboard",
    icon: Presentation,
    link: "Open instructor studio",
  },
  {
    tone: "admin",
    title: "Admin console",
    body: "Users, course approvals, enrollments, payments, reports, roles, and platform settings.",
    href: "/admin/dashboard",
    icon: ShieldCheck,
    link: "Open admin console",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">04</span>
              <span>About</span>
            </div>
            <div>
              <h1>A learning platform with a point of view.</h1>
              <p className="lede">
                EDUVANCE is an educational ecosystem for students, instructors, and institutions. It
                exists because most online learning optimizes for the feeling of progress instead of
                the evidence of it.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="pub-body">
        <div className="container-wide">
          <div className="about-intro">
            <div className="mkt-margin-note">
              <span className="num">§</span>
              <span>Our position</span>
            </div>
            <div>
              <p className="about-statement">
                We are interested in the moment you can do something you could not do before, and in
                building the shortest honest path to it.
              </p>
              <div className="about-prose">
                <p>
                  EDUVANCE began as an argument between a designer, an engineer, and a teacher about
                  why finishing an online course rarely changes what you can do. The answer, as far
                  as they could tell, was that most courses were built to be consumed rather than
                  practiced.
                </p>
                <p>
                  So the platform is built around practice: real artifacts, assessments with
                  explanations, feedback from someone who has done the work, and a small enough
                  catalogue that every course can be maintained. We add a discipline only when we
                  have a course worth taking in it.
                </p>
                <p>
                  The same seriousness applies to the tools around the learning. Instructors get a
                  studio that respects their time. Administrators get a console that makes the
                  institution legible without turning people into rows. Students get one calm place
                  for the whole week.
                </p>
                <p>
                  EDUVANCE is a demonstration product: the experience is complete, the data is
                  representative, and the integrations are structured for a real backend. What you
                  see is what we would build.
                </p>
              </div>
            </div>
          </div>

          <div className="about-photo">
            <Image
              src={editorialImages.campus}
              alt="A university campus courtyard with students walking between buildings"
              width={1400}
              height={700}
              sizes="(max-width: 900px) 100vw, 1200px"
            />
            <div className="about-photo-caption">
              <span>On campus, online, and in between.</span>
              <span>Photo credits in the attribution file</span>
            </div>
          </div>

          <section style={{ marginTop: "var(--space-12)" }}>
            <div className="mkt-section-head">
              <div className="mkt-margin-note">
                <span className="num">01</span>
                <span>Principles</span>
              </div>
              <div>
                <h2 className="mkt-sec-title">Three commitments we design against.</h2>
              </div>
            </div>
            <div className="why-rows">
              {principles.map((principle, index) => (
                <div className="why-row" key={principle.title}>
                  <span className="why-index">0{index + 1}</span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.body}</p>
                  </div>
                  <div className="why-aside">
                    <strong>{principle.meta}</strong>
                    {principle.aside}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginTop: "var(--space-12)" }}>
            <div className="section-head">
              <h2 className="section-title">
                <span className="idx">02</span> Three rooms, one system
              </h2>
              <span style={{ fontSize: 11, color: "var(--ink-3)" }}>Shared design language · separate jobs</span>
            </div>
            <div className="rooms-grid">
              {rooms.map((room) => {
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
          </section>

          <div className="inner-cta">
            <div>
              <h2>Questions, or an institution to bring?</h2>
              <p>We answer both, usually within a day. The FAQ covers the common ground.</p>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <Link className="btn btn-primary" href="/contact">
                Contact us
              </Link>
              <Link className="btn btn-secondary" href="/faq">
                Read the FAQ
              </Link>
            </div>
          </div>

          <section style={{ marginTop: "var(--space-8)" }} aria-label="Platform policies">
            <div className="section-head">
              <h2 className="section-title">
                <span className="idx">03</span> The fine print
              </h2>
            </div>
            <div className="grid grid-3">
              <article className="card" id="accessibility" style={{ scrollMarginTop: 90 }}>
                <div className="card-body">
                  <h3 style={{ fontSize: "var(--text-sm)" }}>Accessibility</h3>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.6, marginTop: 5 }}>
                    EDUVANCE targets WCAG 2.2 AA: semantic structure, keyboard paths, visible focus,
                    reduced-motion support, and contrast-checked themes. Barriers are treated as bugs.
                    Report one through the help center.
                  </p>
                </div>
              </article>
              <article className="card" id="privacy" style={{ scrollMarginTop: 90 }}>
                <div className="card-body">
                  <h3 style={{ fontSize: "var(--text-sm)" }}>Privacy</h3>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.6, marginTop: 5 }}>
                    This demonstration keeps progress and preferences in your browser&apos;s local
                    storage. No analytics or third-party trackers are loaded. Clearing site data
                    removes everything.
                  </p>
                </div>
              </article>
              <article className="card" id="terms" style={{ scrollMarginTop: 90 }}>
                <div className="card-body">
                  <h3 style={{ fontSize: "var(--text-sm)" }}>Terms</h3>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.6, marginTop: 5 }}>
                    Course content is for learning, not redistribution. Certificates record completion
                    and are not university credit. Instructors keep their own material and grant
                    EDUVANCE a license to host it.
                  </p>
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
