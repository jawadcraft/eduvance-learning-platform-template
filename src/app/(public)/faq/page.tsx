import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about courses, assessment, certificates, billing, instructing, and institutions on EDUVANCE.",
};

const groups = [
  {
    id: "getting-started",
    title: "Getting started",
    questions: [
      {
        title: "Do I need an account to browse?",
        content:
          "No. The catalogue, course pages, categories, and instructor profiles are public. An account is needed to enroll, track progress, take quizzes, and keep notes.",
      },
      {
        title: "How do I choose a first course?",
        content:
          "Start from the catalogue and filter by discipline or level. If you are unsure, the free courses in Psychology and Mathematics are a good introduction to how EDUVANCE structures a course.",
      },
      {
        title: "Can I switch between student and instructor workspaces?",
        content:
          "Yes. The workspace switcher in the sidebar moves between the student portal, instructor studio, and admin console. In this demo every workspace is available so you can see each experience.",
      },
      {
        title: "Does the platform work on mobile?",
        content:
          "Every page is responsive, including the course player, quiz runner, and data tables. The sidebar becomes a drawer and tables scroll horizontally where density requires it.",
      },
    ],
  },
  {
    id: "courses",
    title: "Courses & learning",
    questions: [
      {
        title: "How long do I have access to a course?",
        content:
          "Lifetime access, including updates to the lessons and resources. Courses are self-paced, with live sessions scheduled separately when they are offered.",
      },
      {
        title: "How is progress calculated?",
        content:
          "Progress is the share of lessons you have marked complete across a course. Assignments and quizzes contribute to your grade, which is tracked separately from lesson progress.",
      },
      {
        title: "Are the lessons video only?",
        content:
          "No. Modules mix video lessons, readings, quizzes, assignments, and occasional live sessions. Each lesson states its type and duration before you open it.",
      },
      {
        title: "Can I download resources?",
        content:
          "Every course includes downloadable worksheets, templates, and reading packs where relevant. Downloads appear in the course player's resource panel.",
      },
      {
        title: "What happens if I fall behind?",
        content:
          "Nothing punitive. Deadlines appear in your calendar and dashboard, overdue items stay visible, and you can still submit late work for instructor review.",
      },
    ],
  },
  {
    id: "assessment",
    title: "Assessment & certificates",
    questions: [
      {
        title: "How are quizzes scored?",
        content:
          "Each question is worth an equal share of the total. After submission you see your score, the correct answers, and an explanation for each question.",
      },
      {
        title: "Can I retake an assessment?",
        content:
          "Attempt limits are set per quiz by the instructor, usually two or three. Your most recent completed attempt is the one shown in grades.",
      },
      {
        title: "What do I need to earn a certificate?",
        content:
          "Complete the lessons and finish with a passing average across graded work. Certificates include your name, the course, hours, grade band, and a credential ID.",
      },
      {
        title: "Are certificates accredited?",
        content:
          "They are EDUVANCE certificates of completion, not university credit. Institutions can map them to internal continuing-education requirements on request.",
      },
    ],
  },
  {
    id: "billing",
    title: "Plans & billing",
    questions: [
      {
        title: "What does Plus include?",
        content:
          "The full catalogue, certificates, offline lessons, and live class access for one learner. Annual billing is discounted compared with monthly.",
      },
      {
        title: "How do refunds work?",
        content:
          "Individual course purchases can be refunded within 30 days if you have completed less than a quarter of the lessons. Plus subscriptions can be cancelled at any time and stay active until the period ends.",
      },
      {
        title: "How does institution billing work?",
        content:
          "Institutions are invoiced per seat, with a purchase order option and a named administrator. Seat counts can be adjusted at renewal or by agreement.",
      },
      {
        title: "Is there a discount for students or educators?",
        content:
          "Institutions and verified educators can request reduced seat pricing. Contact us with your institution details and we will send the options.",
      },
    ],
  },
  {
    id: "teaching",
    title: "Instructors & institutions",
    questions: [
      {
        title: "How do I become an instructor?",
        content:
          "Create an instructor account and use the studio to draft a course. Courses go through a light review before publishing. Revenue share is 80% to the instructor.",
      },
      {
        title: "When do instructors get paid?",
        content:
          "Monthly, on the 15th, for revenue earned through the previous month. Earnings, enrollments, and payout status are visible in the studio.",
      },
      {
        title: "What can administrators manage?",
        content:
          "Users and roles, course approvals, categories, enrollments, payments and refunds, reports, announcements, support tickets, and platform settings.",
      },
      {
        title: "Is EDUVANCE accessible?",
        content:
          "The interface is built to WCAG 2.2 AA expectations: keyboard paths, visible focus, semantic structure, reduced-motion support, and contrast-checked themes. Report any barrier through the help center and we will treat it as a bug.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">06</span>
              <span>Questions</span>
            </div>
            <div>
              <h1>Frequently asked, carefully answered.</h1>
              <p className="lede">
                Everything about courses, assessment, plans, teaching, and institutions. If your
                question is not here, the help center or a human can take it from there.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="pub-body">
        <div className="container-wide faq-groups">
          <nav className="faq-jump" aria-label="FAQ sections">
            {groups.map((group) => (
              <a key={group.id} href={`#${group.id}`}>
                {group.title}
              </a>
            ))}
            <a href="/help">Help center →</a>
          </nav>

          <div>
            {groups.map((group, index) => (
              <section className="faq-group" id={group.id} key={group.id}>
                <h2>
                  <span className="idx">0{index + 1}</span>
                  {group.title}
                </h2>
                <Accordion items={group.questions} defaultOpen={null} />
              </section>
            ))}

            <div className="inner-cta" style={{ marginTop: 0 }}>
              <div>
                <h2>Still have a question?</h2>
                <p>Write to us with the context. A person reads every message.</p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Link className="btn btn-primary" href="/contact">
                  Contact support
                </Link>
                <Link className="btn btn-secondary" href="/help">
                  Help center
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
