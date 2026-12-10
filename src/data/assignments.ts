import type { Assignment } from "@/types";

export const assignments: Assignment[] = [
  {
    id: "asg-1",
    courseId: "crs-1",
    title: "Token architecture audit",
    brief:
      "Pick an interface you use daily. Inventory its color, type, and spacing decisions, then propose a semantic token architecture that would reduce the inconsistencies you found. Submit a short PDF or Figma link with before/after notes.",
    due: "2026-12-14",
    points: 100,
    status: "pending",
    submissionType: "file",
  },
  {
    id: "asg-2",
    courseId: "crs-2",
    title: "Rebuild a bad chart",
    brief:
      "Find a published chart that misleads or obscures. Rebuild it with a clear comparison, honest axes, and one annotation that carries the argument. Include a paragraph explaining what you changed and why.",
    due: "2026-12-12",
    points: 100,
    status: "submitted",
    submissionType: "file",
    submittedAt: "2026-12-08",
  },
  {
    id: "asg-3",
    courseId: "crs-3",
    title: "Authenticated dashboard",
    brief:
      "Build a small dashboard with a protected route, typed data access, and at least one validated form. Submit the repository link and a short README covering your server/client boundary decisions.",
    due: "2026-12-18",
    points: 150,
    status: "pending",
    submissionType: "link",
  },
  {
    id: "asg-4",
    courseId: "crs-4",
    title: "Onboarding redesign",
    brief:
      "Choose a product onboarding flow and identify one behavioral friction point. Propose a redesign with an ethical rationale, a success metric, and a test plan.",
    due: "2026-12-08",
    points: 100,
    status: "graded",
    submissionType: "text",
    grade: 92,
    feedback:
      "Strong diagnosis of the default effect, and I appreciated that you named the ethical trade-off. The test plan could use a concrete sample size and guardrail metric. Revision notes attached.",
    submittedAt: "2026-12-06",
  },
  {
    id: "asg-5",
    courseId: "crs-5",
    title: "Voice audit",
    brief:
      "Audit five brands in the same category. Identify what each voice is optimizing for, then write a one-page comparison of where they blur together.",
    due: "2026-12-06",
    points: 80,
    status: "graded",
    submissionType: "file",
    grade: 88,
    feedback:
      "Sharp observations on the fintech examples. Your comparison would land harder with a direct quote from each brand. Good instinct on the closing paragraph.",
    submittedAt: "2026-12-04",
  },
  {
    id: "asg-6",
    courseId: "crs-6",
    title: "Matrix problem set",
    brief:
      "Complete problems 1–8 on transformation composition, inverses, and determinant intuition. Show your geometric reasoning for each answer, not only the final value.",
    due: "2026-12-15",
    points: 100,
    status: "pending",
    submissionType: "file",
  },
  {
    id: "asg-7",
    courseId: "crs-7",
    title: "AI flow critique",
    brief:
      "Review an AI-powered feature you have used. Map its failure states, evaluate how honestly it communicates uncertainty, and propose two interface changes.",
    due: "2026-12-20",
    points: 100,
    status: "pending",
    submissionType: "text",
  },
  {
    id: "asg-8",
    courseId: "crs-8",
    title: "12-month operating model",
    brief:
      "Build a driver-based model for a fictional SaaS company with at least five assumptions, a runway calculation, and one sensitivity table. Submit the spreadsheet and a one-page memo.",
    due: "2026-12-10",
    points: 150,
    status: "pending",
    submissionType: "file",
  },
  {
    id: "asg-9",
    courseId: "crs-9",
    title: "Study week audit",
    brief:
      "Log your study sessions for four days. Classify each by activity type, then redesign the week around retrieval practice and spacing. Submit a short reflection.",
    due: "2026-12-05",
    points: 60,
    status: "graded",
    submissionType: "text",
    grade: 95,
    feedback:
      "Honest logging and a realistic redesign. You correctly noticed that your longest session was your least effective. Keep the two-session spacing experiment going for a month.",
    submittedAt: "2026-12-03",
  },
  {
    id: "asg-10",
    courseId: "crs-12",
    title: "900-word short story",
    brief:
      "Write a complete short story under 900 words. Something must change between the first and last paragraph, and the change should be visible in the scene, not explained in the final line.",
    due: "2026-12-22",
    points: 120,
    status: "pending",
    submissionType: "file",
  },
  {
    id: "asg-11",
    courseId: "crs-10",
    title: "Record and review",
    brief:
      "Record a three-minute talk. Watch it once without notes, then write down three specific changes and rerecord. Submit both the second recording and your notes.",
    due: "2026-12-01",
    points: 80,
    status: "overdue",
    submissionType: "link",
  },
  {
    id: "asg-12",
    courseId: "crs-11",
    title: "Record a dialogue",
    brief:
      "Record a 60-second dialogue using greetings, one question, and one past-tense sentence. Fluency over perfection; you will get feedback on clarity and rhythm.",
    due: "2026-12-09",
    points: 50,
    status: "submitted",
    submissionType: "file",
    submittedAt: "2026-12-09",
  },
];

export const assignmentByCourse = (courseId: string): Assignment[] =>
  assignments.filter((assignment) => assignment.courseId === courseId);
