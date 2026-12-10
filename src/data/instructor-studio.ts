export interface StudioCourse {
  id: string;
  title: string;
  status: "published" | "draft" | "pending" | "archived";
  students: number;
  rating: number;
  revenue: number;
  updated: string;
  lessons: number;
  completion: number;
  price: number;
  category: string;
  realCourseId?: string;
}

export const studioCourses: StudioCourse[] = [
  {
    id: "crs-1",
    title: "Design Systems That Scale",
    status: "published",
    students: 8420,
    rating: 4.9,
    revenue: 38400,
    updated: "2026-11-02",
    lessons: 12,
    completion: 86,
    price: 89,
    category: "Design",
    realCourseId: "crs-1",
  },
  {
    id: "draft-editorial",
    title: "Editorial Interfaces",
    status: "draft",
    students: 0,
    rating: 0,
    revenue: 0,
    updated: "2026-12-08",
    lessons: 6,
    completion: 0,
    price: 79,
    category: "Design",
  },
  {
    id: "pending-research",
    title: "Research Operations for Small Teams",
    status: "pending",
    students: 0,
    rating: 0,
    revenue: 0,
    updated: "2026-12-05",
    lessons: 9,
    completion: 0,
    price: 99,
    category: "Business",
  },
  {
    id: "archived-critique",
    title: "Design Critique Foundations",
    status: "archived",
    students: 1240,
    rating: 4.7,
    revenue: 9810,
    updated: "2026-08-19",
    lessons: 10,
    completion: 74,
    price: 49,
    category: "Design",
  },
];

export const instructorMonthly = [
  { month: "Jul", revenue: 5400, enrollments: 84, completion: 71 },
  { month: "Aug", revenue: 6100, enrollments: 96, completion: 74 },
  { month: "Sep", revenue: 6800, enrollments: 108, completion: 76 },
  { month: "Oct", revenue: 6420, enrollments: 102, completion: 80 },
  { month: "Nov", revenue: 7600, enrollments: 121, completion: 83 },
  { month: "Dec", revenue: 8420, enrollments: 138, completion: 86 },
];

export const instructorActivity = [
  { id: "ia-1", title: "Sana Yousaf completed Module 3", context: "Design Systems That Scale", time: "22 min ago", tone: "success" },
  { id: "ia-2", title: "New review from Iqra Bibi", context: "5 stars · Design Systems That Scale", time: "1 hour ago", tone: "warning" },
  { id: "ia-3", title: "Ali Hamza submitted the token audit", context: "Needs grading", time: "3 hours ago", tone: "primary" },
  { id: "ia-4", title: "Fatima Noor earned a certificate", context: "Design Systems That Scale", time: "Yesterday", tone: "accent" },
  { id: "ia-5", title: "Hamza Sheikh asked a question", context: "Module 2 · discussion", time: "Yesterday", tone: "primary" },
];

export interface StudioAssignment {
  id: string;
  title: string;
  course: string;
  due: string;
  submissions: number;
  toGrade: number;
  avg: number;
  status: "active" | "graded" | "draft";
  points: number;
}

export const studioAssignments: StudioAssignment[] = [
  { id: "sa-1", title: "Token architecture audit", course: "Design Systems That Scale", due: "2026-12-14", submissions: 18, toGrade: 4, avg: 87, status: "active", points: 100 },
  { id: "sa-2", title: "Component documentation review", course: "Design Systems That Scale", due: "2026-12-18", submissions: 6, toGrade: 6, avg: 0, status: "active", points: 80 },
  { id: "sa-3", title: "Interface inventory worksheet", course: "Design Systems That Scale", due: "2026-12-02", submissions: 42, toGrade: 0, avg: 91, status: "graded", points: 60 },
  { id: "sa-4", title: "Final system proposal", course: "Design Systems That Scale", due: "2027-01-14", submissions: 0, toGrade: 0, avg: 0, status: "draft", points: 200 },
];

export interface StudioSubmission {
  id: string;
  assignmentId: string;
  student: string;
  initials: string;
  accent: string;
  submitted: string;
  file: string;
  status: "submitted" | "graded";
  grade?: number;
  feedback?: string;
}

export const studioSubmissions: StudioSubmission[] = [
  { id: "ss-1", assignmentId: "sa-1", student: "Sana Yousaf", initials: "SY", accent: "#235C46", submitted: "2026-12-08", file: "token-audit-yuna.pdf", status: "submitted" },
  { id: "ss-2", assignmentId: "sa-1", student: "Ali Hamza", initials: "AH", accent: "#6F8F6E", submitted: "2026-12-08", file: "token-audit-omar.fig", status: "submitted" },
  { id: "ss-3", assignmentId: "sa-1", student: "Iqra Bibi", initials: "IB", accent: "#8F6418", submitted: "2026-12-07", file: "audit-ingrid.pdf", status: "graded", grade: 94, feedback: "Excellent semantic naming. Tighten the spacing rationale." },
  { id: "ss-4", assignmentId: "sa-1", student: "Hamza Sheikh", initials: "HS", accent: "#AC3F3A", submitted: "2026-12-06", file: "token-audit-kenji.pdf", status: "submitted" },
  { id: "ss-5", assignmentId: "sa-2", student: "Fatima Noor", initials: "FN", accent: "#5B7D96", submitted: "2026-12-09", file: "docs-review-fatima.pdf", status: "submitted" },
];

export interface StudioReview {
  id: string;
  course: string;
  author: string;
  initials: string;
  accent: string;
  rating: number;
  date: string;
  body: string;
  reply?: string;
}

export const studioReviews: StudioReview[] = [
  {
    id: "sr-1",
    course: "Design Systems That Scale",
    author: "Sana Yousaf",
    initials: "SY",
    accent: "#235C46",
    rating: 5,
    date: "2026-12-06",
    body: "The audit module was the turning point. I brought the worksheet to my team and we found three duplicate components in an afternoon.",
  },
  {
    id: "sr-2",
    course: "Design Systems That Scale",
    author: "Iqra Bibi",
    initials: "IB",
    accent: "#8F6418",
    rating: 5,
    date: "2026-12-04",
    body: "Clear, opinionated, and free of tool worship. It is about decisions, not Figma tricks.",
    reply: "Thank you Iqra. The decisions are the durable part; tools keep moving.",
  },
  {
    id: "sr-3",
    course: "Design Systems That Scale",
    author: "Ali Hamza",
    initials: "AH",
    accent: "#6F8F6E",
    rating: 4,
    date: "2026-11-30",
    body: "Strong material. I would have liked one more example of governance in a very small team.",
  },
  {
    id: "sr-4",
    course: "Design Critique Foundations",
    author: "Zara Hussain",
    initials: "ZH",
    accent: "#5B7D96",
    rating: 5,
    date: "2026-08-02",
    body: "The critique protocol alone changed how our studio runs reviews. Brief, useful, and kind.",
    reply: "Glad it travelled. The protocol is meant to be stolen.",
  },
];

export interface StudioAnnouncement {
  id: string;
  course: string;
  title: string;
  body: string;
  sent: string;
  audience: string;
  status: "sent" | "scheduled";
}

export const studioAnnouncements: StudioAnnouncement[] = [
  {
    id: "ann-1",
    course: "Design Systems That Scale",
    title: "Resource pack updated",
    body: "The token worksheet now includes a dark-theme example. Re-download if you grabbed it last week.",
    sent: "2026-12-08 · 09:30",
    audience: "All enrolled",
    status: "sent",
  },
  {
    id: "ann-2",
    course: "Design Systems That Scale",
    title: "Live critique moved to Thursday",
    body: "Same time, same room. Bring one screen you are stuck on, not a finished deck.",
    sent: "2026-12-05 · 14:00",
    audience: "All enrolled",
    status: "sent",
  },
  {
    id: "ann-3",
    course: "Design Systems That Scale",
    title: "Final proposal brief is live",
    body: "Read the brief before the break. We will walk through the rubric in January.",
    sent: "2027-01-03 · 09:00",
    audience: "All enrolled",
    status: "scheduled",
  },
];

export interface StudioLiveClass {
  id: string;
  title: string;
  course: string;
  date: string;
  time: string;
  duration: string;
  attendees: number;
  capacity: number;
  status: "upcoming" | "past";
  room: string;
}

export const studioLiveClasses: StudioLiveClass[] = [
  { id: "slc-1", title: "Design systems office hours", course: "Design Systems That Scale", date: "2026-12-02", time: "16:00", duration: "60 min", attendees: 42, capacity: 60, status: "past", room: "Live room 1" },
  { id: "slc-2", title: "Token audit clinic", course: "Design Systems That Scale", date: "2026-12-11", time: "17:00", duration: "75 min", attendees: 28, capacity: 50, status: "upcoming", room: "Live room 1" },
  { id: "slc-3", title: "Component API critique", course: "Design Systems That Scale", date: "2026-12-17", time: "16:30", duration: "60 min", attendees: 19, capacity: 50, status: "upcoming", room: "Live room 2" },
  { id: "slc-4", title: "Open studio · bring anything", course: "Design Systems That Scale", date: "2026-12-19", time: "15:00", duration: "90 min", attendees: 0, capacity: 80, status: "upcoming", room: "Live room 3" },
];

export const payoutHistory = [
  { id: "PO-2026-11", date: "2026-11-15", amount: 6080, method: "Bank transfer · SEB", status: "paid" },
  { id: "PO-2026-10", date: "2026-10-15", amount: 5136, method: "Bank transfer · SEB", status: "paid" },
  { id: "PO-2026-09", date: "2026-09-15", amount: 5440, method: "Bank transfer · SEB", status: "paid" },
  { id: "PO-2026-12", date: "2026-12-15", amount: 6736, method: "Bank transfer · SEB", status: "scheduled" },
];

export const earningsSummary = {
  available: 4280,
  pending: 2456,
  lifetime: 48210,
  share: 80,
  nextPayout: "December 15, 2026",
};

export const studioMetrics = [
  { month: "Jul", hours: 320 },
  { month: "Aug", hours: 286 },
  { month: "Sep", hours: 342 },
  { month: "Oct", hours: 298 },
  { month: "Nov", hours: 366 },
  { month: "Dec", hours: 214 },
];
