import type { CertificateRecord } from "@/types";

export interface CourseGrade {
  courseId: string;
  grade: number;
  letter: "A" | "A-" | "B+" | "B" | "C+";
  credits: number;
  completed: string;
  feedback: string;
  breakdown: { assignments: number; quizzes: number; participation: number };
}

export const courseGrades: CourseGrade[] = [
  {
    courseId: "crs-9",
    grade: 96,
    letter: "A",
    credits: 3,
    completed: "2026-11-30",
    feedback: "Exceptional reflection work. Your study redesign was specific and realistic.",
    breakdown: { assignments: 95, quizzes: 98, participation: 94 },
  },
  {
    courseId: "crs-4",
    grade: 90,
    letter: "A-",
    credits: 3,
    completed: "2026-12-08",
    feedback: "Strong diagnosis and ethical reasoning. Tighten your experiment sample sizing.",
    breakdown: { assignments: 92, quizzes: 86, participation: 91 },
  },
  {
    courseId: "crs-5",
    grade: 88,
    letter: "B+",
    credits: 2,
    completed: "2026-12-06",
    feedback: "Consistent, observant writing. Push the final toolkit toward fewer, sharper rules.",
    breakdown: { assignments: 88, quizzes: 90, participation: 86 },
  },
  {
    courseId: "crs-1",
    grade: 94,
    letter: "A",
    credits: 4,
    completed: "2026-12-14",
    feedback: "In progress. Outstanding token audit and strong critique participation.",
    breakdown: { assignments: 94, quizzes: 88, participation: 97 },
  },
  {
    courseId: "crs-2",
    grade: 91,
    letter: "A-",
    credits: 4,
    completed: "2026-12-12",
    feedback: "In progress. The chart rebuild was one of the clearest submissions this cohort.",
    breakdown: { assignments: 93, quizzes: 89, participation: 90 },
  },
  {
    courseId: "crs-6",
    grade: 84,
    letter: "B",
    credits: 3,
    completed: "2026-12-15",
    feedback: "In progress. Geometric reasoning is solid; slow down on determinant signs.",
    breakdown: { assignments: 82, quizzes: 86, participation: 85 },
  },
  {
    courseId: "crs-8",
    grade: 82,
    letter: "B",
    credits: 3,
    completed: "2026-12-10",
    feedback: "In progress. Your assumptions are defensible; connect runway to hiring plan.",
    breakdown: { assignments: 80, quizzes: 84, participation: 83 },
  },
  {
    courseId: "crs-3",
    grade: 89,
    letter: "B+",
    credits: 5,
    completed: "2026-12-18",
    feedback: "In progress. Good boundary decisions, keep an eye on client bundle size.",
    breakdown: { assignments: 90, quizzes: 88, participation: 89 },
  },
];

export const certificates: CertificateRecord[] = [
  {
    id: "cert-1",
    courseId: "crs-9",
    courseTitle: "The Psychology of Learning",
    issued: "2026-11-30",
    credential: "EDU-PL-2026-8841",
    hours: 8,
    grade: "Distinction",
  },
  {
    id: "cert-2",
    courseId: "crs-5",
    courseTitle: "Brand Voice & Editorial Strategy",
    issued: "2026-12-06",
    credential: "EDU-BV-2026-9192",
    hours: 9,
    grade: "Merit",
  },
  {
    id: "cert-3",
    courseId: "crs-4",
    courseTitle: "Behavioral Economics for Product Teams",
    issued: "2026-12-08",
    credential: "EDU-BE-2026-9276",
    hours: 10,
    grade: "Merit",
  },
];

export const gpa = 3.74;
