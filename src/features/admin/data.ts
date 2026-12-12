/* =========================================================
   EDUVANCE · Administrator console data
   Admin-only operational records built on top of the
   platform's shared mock data. Everything here is local
   demo state: pages copy it into their own state on mount.
   ========================================================= */

import type { CourseLevel, Review } from "@/types";
import { students } from "@/data/students";
import { instructors } from "@/data/instructors";
import { courses } from "@/data/courses";
import { reviews } from "@/data/reviews";
import { blogPosts } from "@/data/blog";
import { formatCurrency } from "@/lib/utils";

/* ---------------------------------------------------------
   Staff directory
   --------------------------------------------------------- */
export interface StaffMember {
  id: string;
  name: string;
  email: string;
  title: string;
  team: "Platform" | "Support" | "Finance" | "Content";
  status: "active" | "invited";
  joined: string;
  lastActive: string;
  initials: string;
  accent: string;
}

export const adminTeam: StaffMember[] = [
  {
    id: "adm-1",
    name: "Mehwish Baig",
    email: "mehwish.baig@eduvance.pk",
    title: "Head of platform",
    team: "Platform",
    status: "active",
    joined: "2024-03-11",
    lastActive: "12 minutes ago",
    initials: "MB",
    accent: "#8F6418",
  },
  {
    id: "adm-2",
    name: "Faisal Nadeem",
    email: "faisal.nadeem@eduvance.pk",
    title: "Support lead",
    team: "Support",
    status: "active",
    joined: "2024-08-02",
    lastActive: "4 minutes ago",
    initials: "FN",
    accent: "#6F8F6E",
  },
  {
    id: "adm-3",
    name: "Rabia Shah",
    email: "rabia.shah@eduvance.pk",
    title: "Finance admin",
    team: "Finance",
    status: "active",
    joined: "2025-01-19",
    lastActive: "1 hour ago",
    initials: "RS",
    accent: "#235C46",
  },
  {
    id: "adm-4",
    name: "Talha Yousaf",
    email: "talha.yousaf@eduvance.pk",
    title: "Content moderator",
    team: "Content",
    status: "active",
    joined: "2025-04-07",
    lastActive: "Yesterday",
    initials: "TY",
    accent: "#5B7D96",
  },
  {
    id: "adm-5",
    name: "Areeba Kamran",
    email: "areeba.kamran@eduvance.pk",
    title: "Support agent",
    team: "Support",
    status: "invited",
    joined: "2026-12-04",
    lastActive: "Never",
    initials: "AK",
    accent: "#AC3F3A",
  },
];

export const currentAdmin = adminTeam[0];

/* ---------------------------------------------------------
   Course moderation
   --------------------------------------------------------- */
export type ModerationStatus = "pending" | "published" | "draft" | "rejected";

export interface ModerationEntry {
  id: string;
  courseId?: string;
  title: string;
  instructorId: string;
  category: string;
  level: CourseLevel;
  price: number;
  lessons: number;
  durationHours: number;
  students: number;
  submittedAt: string;
  updatedAt: string;
  status: ModerationStatus;
  summary: string;
  note?: string;
  reviewer?: string;
  cover: number;
  accent: string;
}

const publishedEntries: ModerationEntry[] = courses.map((course) => ({
  id: `mod-${course.id}`,
  courseId: course.id,
  title: course.title,
  instructorId: course.instructorId,
  category: course.category,
  level: course.level,
  price: course.price,
  lessons: course.modules.reduce((sum, module) => sum + module.lessons.length, 0),
  durationHours: course.durationHours,
  students: course.studentCount,
  submittedAt: course.updatedAt,
  updatedAt: course.updatedAt,
  status: "published",
  summary: course.subtitle,
  reviewer: "Mehwish Baig",
  cover: course.cover,
  accent: course.accent,
}));

export const moderationSubmissions: ModerationEntry[] = [
  {
    id: "mod-sub-1",
    title: "Accessible Interfaces in Practice",
    instructorId: "ins-1",
    category: "Design",
    level: "Intermediate",
    price: 79,
    lessons: 26,
    durationHours: 12,
    students: 0,
    submittedAt: "2026-12-04",
    updatedAt: "2026-12-09",
    status: "pending",
    summary: "Audit, repair, and defend interfaces that work for keyboard, screen reader, and low-vision users.",
    cover: 2,
    accent: "#235C46",
  },
  {
    id: "mod-sub-2",
    title: "SQL for Product Analysts",
    instructorId: "ins-2",
    category: "Data Science",
    level: "Beginner",
    price: 69,
    lessons: 21,
    durationHours: 9,
    students: 0,
    submittedAt: "2026-12-06",
    updatedAt: "2026-12-08",
    status: "pending",
    summary: "Answer product questions with clean queries, honest joins, and dashboards nobody has to babysit.",
    cover: 3,
    accent: "#6F8F6E",
  },
  {
    id: "mod-sub-3",
    title: "Advanced TypeScript Patterns",
    instructorId: "ins-3",
    category: "Development",
    level: "Advanced",
    price: 109,
    lessons: 32,
    durationHours: 15,
    students: 0,
    submittedAt: "2026-12-01",
    updatedAt: "2026-12-07",
    status: "pending",
    summary: "Discriminated unions, generic inference, and type-level design that survives a real codebase.",
    cover: 1,
    accent: "#AC3F3A",
  },
  {
    id: "mod-sub-4",
    title: "Brand Voice Workshop",
    instructorId: "ins-5",
    category: "Marketing",
    level: "Intermediate",
    price: 49,
    lessons: 14,
    durationHours: 6,
    students: 0,
    submittedAt: "2026-11-28",
    updatedAt: "2026-12-02",
    status: "pending",
    summary: "Find how your brand sounds, write it down, and keep it alive across product, support, and campaigns.",
    cover: 4,
    accent: "#5B7D96",
  },
  {
    id: "mod-sub-5",
    title: "Statistics for Decision Making",
    instructorId: "ins-6",
    category: "Mathematics",
    level: "Intermediate",
    price: 89,
    lessons: 24,
    durationHours: 13,
    students: 0,
    submittedAt: "2026-12-08",
    updatedAt: "2026-12-09",
    status: "pending",
    summary: "Uncertainty, sampling, and the honest version of a confidence interval a product team can use.",
    cover: 0,
    accent: "#2F7D53",
  },
  {
    id: "mod-sub-6",
    title: "Intro to Financial Statements",
    instructorId: "ins-8",
    category: "Finance",
    level: "Beginner",
    price: 59,
    lessons: 12,
    durationHours: 5,
    students: 0,
    submittedAt: "2026-11-19",
    updatedAt: "2026-12-05",
    status: "draft",
    summary: "Read a P&L, balance sheet, and cash-flow statement without pretending you are an accountant.",
    cover: 3,
    accent: "#8F6418",
  },
  {
    id: "mod-sub-7",
    title: "Conversational UX",
    instructorId: "ins-7",
    category: "Artificial Intelligence",
    level: "Intermediate",
    price: 85,
    lessons: 18,
    durationHours: 8,
    students: 0,
    submittedAt: "2026-11-11",
    updatedAt: "2026-11-26",
    status: "rejected",
    summary: "Design chat and voice flows that set expectations, recover from failure, and stay out of the way.",
    note: "Module 3 duplicates the free help article on prompt patterns, and the assessments do not test the stated objectives. Please revise and resubmit.",
    reviewer: "Talha Yousaf",
    cover: 2,
    accent: "#235C46",
  },
  {
    id: "mod-sub-8",
    title: "Creative Writing: The Short Form",
    instructorId: "ins-12",
    category: "Writing",
    level: "Beginner",
    price: 65,
    lessons: 16,
    durationHours: 7,
    students: 0,
    submittedAt: "2026-10-30",
    updatedAt: "2026-11-20",
    status: "rejected",
    summary: "Draft, cut, and finish a short story with weekly workshop notes and a final editing pass.",
    note: "The course description promises workshop feedback but no lesson includes a feedback loop. Rejected pending a revised outline.",
    reviewer: "Mehwish Baig",
    cover: 4,
    accent: "#2F7D53",
  },
];

export const initialModerationEntries: ModerationEntry[] = [...publishedEntries, ...moderationSubmissions];

/* ---------------------------------------------------------
   Enrollments
   --------------------------------------------------------- */
export interface EnrollmentRecord {
  id: string;
  studentId: string;
  student: string;
  email: string;
  initials: string;
  courseId: string;
  courseTitle: string;
  enrolledAt: string;
  lastActivity: string;
  progress: number;
  status: "active" | "completed" | "expired" | "refunded";
  amount: number;
}

type EnrollmentSeed = [
  student: number,
  courseId: string,
  enrolledAt: string,
  progress: number,
  status: EnrollmentRecord["status"],
  lastActivity: string,
];

const enrollmentSeeds: EnrollmentSeed[] = [
  [0, "crs-1", "2026-09-14", 86, "active", "2026-12-09"],
  [0, "crs-2", "2026-10-02", 64, "active", "2026-12-08"],
  [1, "crs-3", "2026-08-21", 100, "completed", "2026-11-30"],
  [2, "crs-6", "2026-07-12", 100, "completed", "2026-10-04"],
  [2, "crs-9", "2026-11-01", 42, "active", "2026-12-07"],
  [3, "crs-8", "2026-10-18", 100, "refunded", "2026-12-08"],
  [4, "crs-2", "2026-06-03", 100, "completed", "2026-09-22"],
  [4, "crs-5", "2026-11-20", 28, "active", "2026-12-06"],
  [5, "crs-4", "2026-11-30", 0, "expired", "2026-11-30"],
  [6, "crs-7", "2026-10-09", 55, "active", "2026-12-05"],
  [7, "crs-8", "2025-12-02", 18, "active", "2026-11-18"],
  [8, "crs-1", "2026-02-27", 100, "completed", "2026-06-11"],
  [8, "crs-9", "2026-09-05", 72, "active", "2026-12-09"],
  [9, "crs-12", "2026-08-15", 100, "completed", "2026-11-15"],
  [10, "crs-5", "2026-05-21", 67, "active", "2026-12-04"],
  [11, "crs-6", "2026-08-09", 31, "expired", "2026-10-20"],
  [12, "crs-1", "2025-10-04", 100, "completed", "2026-03-18"],
  [12, "crs-3", "2026-10-25", 48, "active", "2026-12-09"],
  [13, "crs-7", "2026-07-18", 100, "completed", "2026-11-02"],
  [14, "crs-4", "2026-12-02", 0, "expired", "2026-12-02"],
  [15, "crs-2", "2026-01-29", 100, "refunded", "2026-12-02"],
  [15, "crs-10", "2026-11-11", 39, "active", "2026-12-08"],
];

export const adminEnrollments: EnrollmentRecord[] = enrollmentSeeds.map(
  ([studentIndex, courseId, enrolledAt, progress, status, lastActivity], index) => {
    const student = students[studentIndex % students.length];
    const course = courses.find((item) => item.id === courseId) ?? courses[0];
    return {
      id: `enr-${2400 + index}`,
      studentId: student.id,
      student: student.name,
      email: student.email,
      initials: student.initials,
      courseId: course.id,
      courseTitle: course.title,
      enrolledAt,
      lastActivity,
      progress,
      status,
      amount: course.price,
    };
  },
);

/* ---------------------------------------------------------
   Support desk
   --------------------------------------------------------- */
export type TicketPriority = "Urgent" | "High" | "Normal" | "Low";
export type TicketStatus = "open" | "pending" | "resolved";

export interface TicketMessage {
  id: string;
  author: string;
  role: "Requester" | "Support" | "System" | "Note";
  body: string;
  time: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  requester: string;
  email: string;
  priority: TicketPriority;
  status: TicketStatus;
  category: string;
  assignee: string;
  created: string;
  updated: string;
  messages: TicketMessage[];
}

export const initialSupportTickets: SupportTicket[] = [
  {
    id: "TKT-4821",
    subject: "Refund requested for duplicate charge",
    requester: "Bilal Ahmed",
    email: "bilal.ahmed@example.com",
    priority: "High",
    status: "open",
    category: "Billing",
    assignee: "Faisal Nadeem",
    created: "2026-12-09",
    updated: "12 min ago",
    messages: [
      {
        id: "m1",
        author: "Bilal Ahmed",
        role: "Requester",
        body: `I was charged twice for Financial Modeling for Founders on Dec 8. Card ending 4412. One charge is ${formatCurrency(109)} and the second one is also ${formatCurrency(109)}. I only bought it once.`,
        time: "Dec 9 · 09:14",
      },
      {
        id: "m2",
        author: "Faisal Nadeem",
        role: "Support",
        body: "Thanks Lucas. I can see two authorizations: one captured and one still pending from the bank. The pending one usually drops off within 3 business days. I have opened a refund for the captured duplicate anyway.",
        time: "Dec 9 · 10:02",
      },
      {
        id: "m3",
        author: "Bilal Ahmed",
        role: "Requester",
        body: "Appreciate the quick reply. Can you email me confirmation when the refund is processed? The bank says they cannot see it yet.",
        time: "Dec 10 · 08:41",
      },
    ],
  },
  {
    id: "TKT-4820",
    subject: "Certificate shows my old name",
    requester: "Sana Yousaf",
    email: "sana.yousaf@example.com",
    priority: "Normal",
    status: "pending",
    category: "Certificates",
    assignee: "Areeba Kamran",
    created: "2026-12-09",
    updated: "40 min ago",
    messages: [
      {
        id: "m1",
        author: "Sana Yousaf",
        role: "Requester",
        body: "I changed my surname in October but the certificate for Data Storytelling still shows the old one. Is it possible to reissue it?",
        time: "Dec 9 · 14:22",
      },
      {
        id: "m2",
        author: "Areeba Kamran",
        role: "Support",
        body: "Hi Sana, yes. Certificates use the name on the account at the time of issue. I have queued a reissue with the current name, it should appear under Certificates within a day.",
        time: "Dec 9 · 15:10",
      },
      {
        id: "m3",
        author: "Areeba Kamran",
        role: "Note",
        body: "Reissue queued as CRT-8841. Waiting on the nightly job before I confirm to the customer.",
        time: "Dec 10 · 08:02",
      },
    ],
  },
  {
    id: "TKT-4819",
    subject: "Instructor payout missing for November",
    requester: "Zara Siddiqui",
    email: "zara.siddiqui@eduvance.pk",
    priority: "Urgent",
    status: "open",
    category: "Payouts",
    assignee: "Rabia Shah",
    created: "2026-12-10",
    updated: "25 min ago",
    messages: [
      {
        id: "m1",
        author: "Zara Siddiqui",
        role: "Requester",
        body: "My November payout is not in my account and the earnings page still says 'Processing' since Dec 1. I have a tax payment due next week, so I need to know if this is a bank issue or a platform issue.",
        time: "Dec 10 · 07:58",
      },
      {
        id: "m2",
        author: "Rabia Shah",
        role: "Support",
        body: "Looking into it now. The batch was submitted on Dec 1, but your bank details were updated on Nov 28, so the provider may be holding the transfer for verification. I will confirm with the payout provider and update you today.",
        time: "Dec 10 · 08:36",
      },
    ],
  },
  {
    id: "TKT-4818",
    subject: "Video lessons buffer on mobile data",
    requester: "Hamza Sheikh",
    email: "hamza.sheikh@example.com",
    priority: "Normal",
    status: "open",
    category: "Playback",
    assignee: "Faisal Nadeem",
    created: "2026-12-08",
    updated: "2 hours ago",
    messages: [
      {
        id: "m1",
        author: "Hamza Sheikh",
        role: "Requester",
        body: "Videos in Fullstack Engineering keep buffering when I am on mobile data, but work on Wi-Fi. Speedtest shows 40 Mbps. It happens on two devices.",
        time: "Dec 8 · 18:40",
      },
      {
        id: "m2",
        author: "Faisal Nadeem",
        role: "Support",
        body: "Thanks for the detail. Could you tell me the two device models and whether it happens on every lesson or only the long ones? I am checking our delivery logs for your account in parallel.",
        time: "Dec 9 · 09:12",
      },
      {
        id: "m3",
        author: "Hamza Sheikh",
        role: "Requester",
        body: "iPhone 13 and an iPad Air. Mostly the lessons over 15 minutes. Short previews are fine.",
        time: "Dec 10 · 06:30",
      },
    ],
  },
  {
    id: "TKT-4817",
    subject: "SSO login loop for institution workspace",
    requester: "Iqra Bibi",
    email: "iqra.bibi@example.com",
    priority: "Urgent",
    status: "pending",
    category: "Access",
    assignee: "Mehwish Baig",
    created: "2026-12-09",
    updated: "1 hour ago",
    messages: [
      {
        id: "m1",
        author: "Iqra Bibi",
        role: "Requester",
        body: "About 20 learners from Nordhavn Institute are stuck in a redirect loop after signing in with SSO. It started this morning. Local admin login still works.",
        time: "Dec 9 · 11:05",
      },
      {
        id: "m2",
        author: "Mehwish Baig",
        role: "Support",
        body: "We deployed an identity-provider metadata update last night and it looks like one assertion field changed casing. I have rolled it back for your tenant and I am asking two learners to retry.",
        time: "Dec 9 · 12:20",
      },
      {
        id: "m3",
        author: "Mehwish Baig",
        role: "Note",
        body: "Rollback confirmed. Waiting on Iqra to verify with the two affected learners before resolving.",
        time: "Dec 10 · 07:45",
      },
    ],
  },
  {
    id: "TKT-4816",
    subject: "Review was removed without notice",
    requester: "Zara Hussain",
    email: "zara.hussain@example.com",
    priority: "Low",
    status: "resolved",
    category: "Reviews",
    assignee: "Talha Yousaf",
    created: "2026-12-05",
    updated: "Dec 8",
    messages: [
      {
        id: "m1",
        author: "Zara Hussain",
        role: "Requester",
        body: "My 4-star review of Designing AI Products disappeared. I did not get an email explaining why.",
        time: "Dec 5 · 16:14",
      },
      {
        id: "m2",
        author: "Talha Yousaf",
        role: "Support",
        body: "It was auto-hidden because it contained a link to your consultancy. I have restored it after removing the link. The full policy is in the review guidelines.",
        time: "Dec 6 · 10:02",
      },
      {
        id: "m3",
        author: "Zara Hussain",
        role: "Requester",
        body: "Fair enough, thanks for restoring it.",
        time: "Dec 8 · 09:40",
      },
    ],
  },
  {
    id: "TKT-4815",
    subject: "Seat count wrong after institution renewal",
    requester: "Fatima Noor",
    email: "fatima.noor@example.com",
    priority: "High",
    status: "open",
    category: "Billing",
    assignee: "Rabia Shah",
    created: "2026-12-06",
    updated: "3 hours ago",
    messages: [
      {
        id: "m1",
        author: "Fatima Noor",
        role: "Requester",
        body: "We renewed for 50 seats but the admin console shows 25. The invoice EDU-2026-1031 says 25 learners, which is the old number. Our finance team approved 50.",
        time: "Dec 6 · 13:22",
      },
      {
        id: "m2",
        author: "Rabia Shah",
        role: "Support",
        body: "I see the renewal order for 50 seats and a separate invoice for 25. It looks like the renewal picked up the old contract line. I am reconciling both records before we adjust the invoice.",
        time: "Dec 9 · 15:48",
      },
    ],
  },
  {
    id: "TKT-4814",
    subject: "How do I switch my plan to annual?",
    requester: "Maryam Zafar",
    email: "maryam.zafar@example.com",
    priority: "Low",
    status: "resolved",
    category: "Account",
    assignee: "Areeba Kamran",
    created: "2026-12-04",
    updated: "Dec 6",
    messages: [
      {
        id: "m1",
        author: "Maryam Zafar",
        role: "Requester",
        body: "I am on Plus monthly. Is there a way to move to annual and keep my remaining days?",
        time: "Dec 4 · 10:12",
      },
      {
        id: "m2",
        author: "Areeba Kamran",
        role: "Support",
        body: "Yes: Settings → Billing → Change plan → Annual. Remaining days are prorated automatically. I have also sent you a coupon for the annual plan.",
        time: "Dec 4 · 10:44",
      },
    ],
  },
];

/* ---------------------------------------------------------
   Announcements
   --------------------------------------------------------- */
export interface Announcement {
  id: string;
  title: string;
  audience: string;
  body: string;
  status: "sent" | "scheduled";
  date: string;
  author: string;
  channels: string[];
  opens?: number;
}

export const initialAnnouncements: Announcement[] = [
  {
    id: "ann-1",
    title: "December maintenance window",
    audience: "All users",
    body: "EDUVANCE will be read-only on Sunday, December 14, from 02:00 to 04:00 UTC while we upgrade the payments ledger. Courses you have already downloaded stay available. Thanks for planning around it.",
    status: "sent",
    date: "2026-12-08",
    author: "Mehwish Baig",
    channels: ["In-app", "Email"],
    opens: 12480,
  },
  {
    id: "ann-2",
    title: "New instructor payout schedule",
    audience: "Instructors",
    body: "Starting January, payouts run on the 5th and 20th of each month instead of weekly. The change reduces bank fees for smaller balances and gives you a clearer statement. Your December earnings are unaffected.",
    status: "sent",
    date: "2026-12-05",
    author: "Rabia Shah",
    channels: ["In-app", "Email"],
    opens: 1186,
  },
  {
    id: "ann-3",
    title: "Holiday support hours",
    audience: "All users",
    body: "Support runs on reduced hours from December 23 to January 2. Urgent tickets are still answered within four hours. The help center and community answers stay open the whole time.",
    status: "scheduled",
    date: "2026-12-18",
    author: "Faisal Nadeem",
    channels: ["In-app"],
  },
  {
    id: "ann-4",
    title: "Institution seat renewal reminder",
    audience: "Institution admins",
    body: "Institution contracts ending this quarter can renew from the admin console. Seats can be added mid-term and are prorated. Invoices for renewals are issued within one business day.",
    status: "sent",
    date: "2026-12-01",
    author: "Rabia Shah",
    channels: ["Email"],
    opens: 312,
  },
  {
    id: "ann-5",
    title: "Course review policy update",
    audience: "Instructors",
    body: "From December 15, courses must include at least one graded assessment and a stated accessibility commitment before they enter review. Existing published courses are not affected until their next major revision.",
    status: "sent",
    date: "2026-11-27",
    author: "Talha Yousaf",
    channels: ["In-app", "Email"],
    opens: 1104,
  },
  {
    id: "ann-6",
    title: "EDUVANCE Plus price change notice",
    audience: "Students",
    body: "Plus plan pricing changes on February 1, 2027. Existing subscribers keep their current price for six months. You can switch to annual billing before then and lock the current rate for a year.",
    status: "scheduled",
    date: "2027-01-05",
    author: "Mehwish Baig",
    channels: ["In-app", "Email"],
  },
];

/* ---------------------------------------------------------
   Content
   --------------------------------------------------------- */
export type ContentType = "Blog post" | "Help article" | "Page" | "Resource";
export type ContentStatus = "published" | "draft" | "review" | "archived";

export interface ContentItem {
  id: string;
  title: string;
  slug: string;
  type: ContentType;
  status: ContentStatus;
  author: string;
  updatedAt: string;
  views: number;
  excerpt: string;
  body: string;
  href?: string;
}

const blogItems: ContentItem[] = blogPosts.map((post, index) => ({
  id: `content-${post.id}`,
  title: post.title,
  slug: post.slug,
  type: "Blog post",
  status: index === blogPosts.length - 1 ? "review" : "published",
  author: post.author,
  updatedAt: post.date,
  views: 4200 - index * 433,
  excerpt: post.excerpt,
  body: post.content[0] ?? post.excerpt,
  href: `/blog/${post.slug}`,
}));

const editorialItems: ContentItem[] = [
  {
    id: "content-help-1",
    title: "How enrollment and course access work",
    slug: "enrollment-and-course-access",
    type: "Help article",
    status: "published",
    author: "Faisal Nadeem",
    updatedAt: "2026-11-22",
    views: 18420,
    excerpt: "What happens when you enroll, how long access lasts, and when a course moves to your archive.",
    body: "Enrolling adds a course to your library immediately and starts the access clock for that purchase. Access is per enrollment, not per account, so a course bought twice keeps both windows.",
    href: "/help",
  },
  {
    id: "content-help-2",
    title: "Refund policy for course purchases",
    slug: "refund-policy",
    type: "Help article",
    status: "published",
    author: "Rabia Shah",
    updatedAt: "2026-11-18",
    views: 12660,
    excerpt: "The 14-day window, what counts as consumed content, and how institution invoices differ.",
    body: "Course purchases can be refunded within 14 days when less than 25% of the lessons have been completed. Institution invoices follow the contract terms instead of the standard window.",
    href: "/help",
  },
  {
    id: "content-help-3",
    title: "Inviting learners to an institution workspace",
    slug: "inviting-learners",
    type: "Help article",
    status: "review",
    author: "Mehwish Baig",
    updatedAt: "2026-12-07",
    views: 0,
    excerpt: "Seat pools, invitation emails, SSO domains, and what to do when an invite expires.",
    body: "Institution admins invite learners from the workspace members page. Invitations consume a seat only when accepted, and expired invitations return the seat automatically.",
    href: "/help",
  },
  {
    id: "content-help-4",
    title: "Troubleshooting video playback",
    slug: "troubleshooting-video",
    type: "Help article",
    status: "draft",
    author: "Faisal Nadeem",
    updatedAt: "2026-12-09",
    views: 0,
    excerpt: "Buffering on mobile data, captions not loading, and the one browser setting that breaks DRM.",
    body: "Most playback problems come from three places: a blocked third-party cookie, a stale service worker, or a network that throttles long-lived connections. Work through the checks in that order.",
    href: "/help",
  },
  {
    id: "content-page-1",
    title: "About EDUVANCE",
    slug: "about",
    type: "Page",
    status: "published",
    author: "Mahnoor Aslam",
    updatedAt: "2026-10-14",
    views: 9840,
    excerpt: "Who we are, why the platform exists, and the people behind the catalogue.",
    body: "EDUVANCE is a learning platform for people who want serious courses without the noise. We work with independent instructors and institutions, and we publish the same interfaces we teach with.",
    href: "/about",
  },
  {
    id: "content-page-2",
    title: "Pricing",
    slug: "pricing",
    type: "Page",
    status: "published",
    author: "Mahnoor Aslam",
    updatedAt: "2026-11-30",
    views: 15220,
    excerpt: "Free, Plus, and Institution plans with what each one includes.",
    body: "Start free. Plus adds unlimited certificates, offline lessons, and priority support. Institutions get seat management, SSO, and reporting.",
    href: "/pricing",
  },
  {
    id: "content-page-3",
    title: "Contact",
    slug: "contact",
    type: "Page",
    status: "published",
    author: "Faisal Nadeem",
    updatedAt: "2026-09-28",
    views: 6120,
    excerpt: "Support hours, the right address for each request, and where to find us.",
    body: "For course and account questions use the support desk. For partnerships and institutions, write to the team address. We answer within one business day.",
    href: "/contact",
  },
  {
    id: "content-page-4",
    title: "Instructor agreement",
    slug: "instructor-agreement",
    type: "Page",
    status: "draft",
    author: "Mehwish Baig",
    updatedAt: "2026-12-03",
    views: 0,
    excerpt: "Revenue share, content ownership, conduct, and termination terms for instructors.",
    body: "This agreement covers the commercial and editorial relationship between EDUVANCE and independent instructors. It is a draft and not yet published.",
  },
  {
    id: "content-res-1",
    title: "Brand asset kit",
    slug: "brand-asset-kit",
    type: "Resource",
    status: "published",
    author: "Mahnoor Aslam",
    updatedAt: "2026-08-19",
    views: 1240,
    excerpt: "Logo files, the type stack, and usage notes for partners and press.",
    body: "The kit contains the wordmark, the EDUVANCE mark, a light and dark lockup, and a short note on what not to do with them.",
  },
  {
    id: "content-res-2",
    title: "Course launch checklist",
    slug: "course-launch-checklist",
    type: "Resource",
    status: "archived",
    author: "Talha Yousaf",
    updatedAt: "2026-06-02",
    views: 880,
    excerpt: "Superseded by the new instructor handbook. Kept for reference.",
    body: "This checklist was replaced in November. Use the launch section of the instructor handbook instead.",
  },
];

export const initialContentItems: ContentItem[] = [...blogItems, ...editorialItems];

/* ---------------------------------------------------------
   Roles & permissions
   --------------------------------------------------------- */
export interface PermissionDef {
  key: string;
  label: string;
  description: string;
}

export interface PermissionGroup {
  id: string;
  label: string;
  permissions: PermissionDef[];
}

export const permissionGroups: PermissionGroup[] = [
  {
    id: "courses",
    label: "Courses & learning",
    permissions: [
      { key: "courses.view", label: "View courses", description: "See published, draft, and submitted courses." },
      { key: "courses.create", label: "Create courses", description: "Start a new course or duplicate one." },
      { key: "courses.edit", label: "Edit any course", description: "Change course content owned by anyone." },
      { key: "courses.publish", label: "Publish courses", description: "Approve and publish submitted courses." },
      { key: "reviews.moderate", label: "Moderate reviews", description: "Approve, reject, or flag course reviews." },
    ],
  },
  {
    id: "users",
    label: "Users & access",
    permissions: [
      { key: "users.view", label: "View users", description: "Browse the user directory and profiles." },
      { key: "users.invite", label: "Invite users", description: "Send invitations for any platform role." },
      { key: "users.suspend", label: "Suspend accounts", description: "Suspend or reactivate a user." },
      { key: "roles.manage", label: "Manage roles", description: "Create roles and change permissions." },
    ],
  },
  {
    id: "payments",
    label: "Payments & payouts",
    permissions: [
      { key: "payments.view", label: "View transactions", description: "See payment records and invoices." },
      { key: "payments.refund", label: "Issue refunds", description: "Refund a captured payment." },
      { key: "payments.payouts", label: "Manage payouts", description: "Release or hold instructor payouts." },
    ],
  },
  {
    id: "content",
    label: "Content & communication",
    permissions: [
      { key: "content.edit", label: "Edit content", description: "Edit articles, pages, and resources." },
      { key: "content.publish", label: "Publish content", description: "Publish or unpublish editorial content." },
      { key: "announcements.send", label: "Send announcements", description: "Send or schedule platform messages." },
      { key: "support.reply", label: "Reply to support", description: "Answer and resolve support tickets." },
    ],
  },
  {
    id: "platform",
    label: "Platform",
    permissions: [
      { key: "settings.manage", label: "Manage settings", description: "Change platform, billing, and email settings." },
      { key: "reports.view", label: "View reports", description: "Open the platform analytics reports." },
      { key: "audit.view", label: "View audit log", description: "Inspect the record of admin actions." },
      { key: "security.manage", label: "Manage security", description: "Change SSO, 2FA, and session policy." },
    ],
  },
];

export const allPermissionKeys = permissionGroups.flatMap((group) => group.permissions.map((item) => item.key));

export interface RoleDef {
  id: string;
  name: string;
  description: string;
  members: number;
  system: boolean;
  permissions: string[];
}

export const initialRoles: RoleDef[] = [
  {
    id: "role-admin",
    name: "Admin",
    description: "Full platform access, including billing, roles, and security.",
    members: 5,
    system: true,
    permissions: allPermissionKeys,
  },
  {
    id: "role-instructor",
    name: "Instructor",
    description: "Creates and edits courses, answers learners, sees own reports.",
    members: 12,
    system: false,
    permissions: [
      "courses.view",
      "courses.create",
      "courses.edit",
      "users.view",
      "payments.view",
      "content.edit",
      "support.reply",
      "reports.view",
    ],
  },
  {
    id: "role-student",
    name: "Student",
    description: "Learns, reviews, and asks for help. No admin surfaces.",
    members: 18420,
    system: false,
    permissions: ["courses.view", "support.reply"],
  },
  {
    id: "role-support",
    name: "Support agent",
    description: "Works the support queue and can refund within policy.",
    members: 8,
    system: false,
    permissions: ["users.view", "users.invite", "payments.view", "payments.refund", "support.reply", "content.edit", "reports.view"],
  },
];

/* ---------------------------------------------------------
   Dashboard
   --------------------------------------------------------- */
export type TrendRange = "30d" | "90d" | "12m";

export const trendRangeOptions: Array<{ value: TrendRange; label: string }> = [
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
  { value: "12m", label: "12 months" },
];

export const enrollmentTrendByRange: Record<TrendRange, Array<{ label: string; enrollments: number; completions: number }>> = {
  "30d": [
    { label: "Nov 11", enrollments: 58, completions: 36 },
    { label: "Nov 16", enrollments: 64, completions: 41 },
    { label: "Nov 21", enrollments: 71, completions: 46 },
    { label: "Nov 26", enrollments: 62, completions: 38 },
    { label: "Dec 1", enrollments: 78, completions: 52 },
    { label: "Dec 6", enrollments: 68, completions: 44 },
  ],
  "90d": [
    { label: "Sep 12", enrollments: 162, completions: 104 },
    { label: "Sep 27", enrollments: 154, completions: 98 },
    { label: "Oct 12", enrollments: 178, completions: 116 },
    { label: "Oct 27", enrollments: 168, completions: 109 },
    { label: "Nov 11", enrollments: 196, completions: 128 },
    { label: "Nov 26", enrollments: 210, completions: 136 },
  ],
  "12m": [
    { label: "Jan", enrollments: 118, completions: 76 },
    { label: "Feb", enrollments: 126, completions: 82 },
    { label: "Mar", enrollments: 142, completions: 92 },
    { label: "Apr", enrollments: 158, completions: 102 },
    { label: "May", enrollments: 168, completions: 109 },
    { label: "Jun", enrollments: 175, completions: 114 },
    { label: "Jul", enrollments: 210, completions: 136 },
    { label: "Aug", enrollments: 262, completions: 170 },
    { label: "Sep", enrollments: 318, completions: 206 },
    { label: "Oct", enrollments: 295, completions: 190 },
    { label: "Nov", enrollments: 372, completions: 241 },
    { label: "Dec", enrollments: 401, completions: 260 },
  ],
};

export const activityByDay = [
  { day: "Fri", active: 9240, lessons: 3480 },
  { day: "Sat", active: 7860, lessons: 2910 },
  { day: "Sun", active: 7120, lessons: 2640 },
  { day: "Mon", active: 10240, lessons: 4010 },
  { day: "Tue", active: 10860, lessons: 4360 },
  { day: "Wed", active: 10180, lessons: 4180 },
  { day: "Thu", active: 8940, lessons: 3320 },
];

export const learnerSpark = [{ value: 62 }, { value: 66 }, { value: 64 }, { value: 71 }, { value: 69 }, { value: 76 }, { value: 79 }, { value: 84 }];
export const revenueSpark = [{ value: 42 }, { value: 48 }, { value: 45 }, { value: 52 }, { value: 58 }, { value: 55 }, { value: 63 }, { value: 68 }];

export interface PlatformEvent {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "primary" | "accent" | "success" | "warning" | "danger";
  href?: string;
}

export const platformEvents: PlatformEvent[] = [
  {
    id: "evt-1",
    title: "Zara Siddiqui submitted “Accessible Interfaces in Practice” for review",
    detail: `Design · 26 lessons · ${formatCurrency(79)}`,
    time: "12 min ago",
    tone: "warning",
    href: "/admin/courses",
  },
  {
    id: "evt-2",
    title: "Institution invoice EDU-2026-1031 settled",
    detail: `Iqra Bibi · ${formatCurrency(1490)}`,
    time: "48 min ago",
    tone: "success",
    href: "/admin/payments",
  },
  {
    id: "evt-3",
    title: "Refund issued on txn-1039",
    detail: `Bilal Ahmed · ${formatCurrency(109)}`,
    time: "2 hours ago",
    tone: "danger",
    href: "/admin/payments",
  },
  {
    id: "evt-4",
    title: "New support ticket from Sana Yousaf",
    detail: "TKT-4820 · Certificate name mismatch",
    time: "3 hours ago",
    tone: "accent",
    href: "/admin/support",
  },
  {
    id: "evt-5",
    title: "Mahnoor Aslam updated “Brand Voice & Editorial Strategy”",
    detail: "Course revision · 3 modules changed",
    time: "5 hours ago",
    tone: "primary",
    href: "/admin/courses",
  },
  {
    id: "evt-6",
    title: "25 institution seats activated",
    detail: "Nordhavn Institute · Iqra Bibi",
    time: "Yesterday",
    tone: "success",
    href: "/admin/enrollments",
  },
  {
    id: "evt-7",
    title: "Danish Mirza's account was suspended",
    detail: "Repeated payment failures",
    time: "Yesterday",
    tone: "danger",
    href: "/admin/users",
  },
];

export const systemServices = [
  { name: "API gateway", status: "operational", detail: "99.99% · 30 days" },
  { name: "Video delivery", status: "operational", detail: "99.97% · 30 days" },
  { name: "Payments", status: "degraded", detail: "Provider delays · investigating" },
  { name: "Email delivery", status: "operational", detail: "99.98% · 30 days" },
];

/* ---------------------------------------------------------
   Reports
   --------------------------------------------------------- */
export interface ReportSummary {
  revenue: number;
  enrollments: number;
  completionRate: number;
  refundRate: number;
  activeInstructors: number;
  avgRating: number;
  delta: string;
}

export const reportSummaryByRange: Record<TrendRange, ReportSummary> = {
  "30d": { revenue: 34800, enrollments: 401, completionRate: 68.4, refundRate: 3.7, activeInstructors: 12, avgRating: 4.8, delta: "+11.5%" },
  "90d": { revenue: 95000, enrollments: 1068, completionRate: 66.2, refundRate: 4.6, activeInstructors: 11, avgRating: 4.8, delta: "+8.9%" },
  "12m": { revenue: 259600, enrollments: 2745, completionRate: 64.8, refundRate: 4.1, activeInstructors: 12, avgRating: 4.8, delta: "+18.2%" },
};

export const reportRevenueSeries: Record<TrendRange, Array<{ period: string; revenue: number; refunds: number }>> = {
  "30d": [
    { period: "Nov 11", revenue: 5200, refunds: 180 },
    { period: "Nov 17", revenue: 5600, refunds: 240 },
    { period: "Nov 23", revenue: 6100, refunds: 160 },
    { period: "Nov 29", revenue: 5400, refunds: 320 },
    { period: "Dec 5", revenue: 6800, refunds: 210 },
    { period: "Dec 10", revenue: 5700, refunds: 190 },
  ],
  "90d": [
    { period: "Oct 12", revenue: 12800, refunds: 620 },
    { period: "Oct 27", revenue: 14100, refunds: 540 },
    { period: "Nov 11", revenue: 13600, refunds: 780 },
    { period: "Nov 26", revenue: 15200, refunds: 660 },
    { period: "Dec 1", revenue: 16800, refunds: 910 },
    { period: "Dec 10", revenue: 22500, refunds: 840 },
  ],
  "12m": [
    { period: "Jan", revenue: 14200, refunds: 620 },
    { period: "Feb", revenue: 15100, refunds: 680 },
    { period: "Mar", revenue: 16800, refunds: 740 },
    { period: "Apr", revenue: 17300, refunds: 720 },
    { period: "May", revenue: 18600, refunds: 810 },
    { period: "Jun", revenue: 19400, refunds: 860 },
    { period: "Jul", revenue: 18400, refunds: 820 },
    { period: "Aug", revenue: 22100, refunds: 940 },
    { period: "Sep", revenue: 26800, refunds: 1120 },
    { period: "Oct", revenue: 24900, refunds: 1040 },
    { period: "Nov", revenue: 31200, refunds: 1280 },
    { period: "Dec", revenue: 34800, refunds: 1300 },
  ],
};

export const reportEngagementSeries: Record<TrendRange, Array<{ period: string; active: number; completions: number }>> = {
  "30d": [
    { period: "Nov 11", active: 9800, completions: 2240 },
    { period: "Nov 17", active: 10240, completions: 2380 },
    { period: "Nov 23", active: 10560, completions: 2510 },
    { period: "Nov 29", active: 10120, completions: 2290 },
    { period: "Dec 5", active: 10940, completions: 2680 },
    { period: "Dec 10", active: 11200, completions: 2740 },
  ],
  "90d": [
    { period: "Oct 12", active: 12100, completions: 5840 },
    { period: "Oct 27", active: 12560, completions: 6020 },
    { period: "Nov 11", active: 12980, completions: 6210 },
    { period: "Nov 26", active: 13340, completions: 6450 },
    { period: "Dec 1", active: 13820, completions: 6680 },
    { period: "Dec 10", active: 14200, completions: 6920 },
  ],
  "12m": [
    { period: "Jan", active: 6200, completions: 1400 },
    { period: "Feb", active: 6480, completions: 1510 },
    { period: "Mar", active: 6920, completions: 1680 },
    { period: "Apr", active: 7280, completions: 1820 },
    { period: "May", active: 7640, completions: 1940 },
    { period: "Jun", active: 7980, completions: 2060 },
    { period: "Jul", active: 8420, completions: 2280 },
    { period: "Aug", active: 8960, completions: 2560 },
    { period: "Sep", active: 9720, completions: 2940 },
    { period: "Oct", active: 10180, completions: 3180 },
    { period: "Nov", active: 10860, completions: 3620 },
    { period: "Dec", active: 11400, completions: 4010 },
  ],
};

export const reportRangeFactor: Record<TrendRange, number> = { "30d": 0.14, "90d": 0.38, "12m": 1 };

/* ---------------------------------------------------------
   Review moderation
   --------------------------------------------------------- */
export type ReviewModerationStatus = "pending" | "approved" | "flagged" | "rejected";

export interface ReviewQueueItem extends Review {
  moderation: ReviewModerationStatus;
  reports: number;
  reportReason?: string;
  reply?: string;
}

const reviewModerationSeed: Record<string, { moderation: ReviewModerationStatus; reports?: number; reportReason?: string }> = {
  "rev-1": { moderation: "pending" },
  "rev-3": { moderation: "pending" },
  "rev-4": { moderation: "pending" },
  "rev-8": { moderation: "pending" },
  "rev-11": { moderation: "pending" },
  "rev-14": { moderation: "pending" },
  "rev-12": { moderation: "flagged", reports: 2, reportReason: "Discouraging tone toward the instructor" },
  "rev-15": { moderation: "flagged", reports: 3, reportReason: "Off-topic / promotional content" },
};

export const initialReviewQueue: ReviewQueueItem[] = reviews.map((review) => {
  const seed = reviewModerationSeed[review.id];
  return {
    ...review,
    reports: 0,
    ...seed,
    moderation: seed?.moderation ?? "approved",
  };
});
