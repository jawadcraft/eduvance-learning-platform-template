import type { Review } from "@/types";

export const reviews: Review[] = [
  { id: "rev-1", courseId: "crs-1", author: "Ayesha Khan", initials: "AK", rating: 5, date: "2026-11-18", body: "The audit module alone was worth the price. Zara shows real artifacts from real teams instead of polished hypotheticals. I brought the token worksheet to work the week after.", helpful: 34 },
  { id: "rev-2", courseId: "crs-1", author: "Hamza Sheikh", initials: "HS", rating: 4, date: "2026-11-02", body: "Excellent structure and pacing. I wanted one more example of governance in a very small team, but the documentation section changed how I write component docs.", helpful: 18 },
  { id: "rev-3", courseId: "crs-1", author: "Iqra Bibi", initials: "IB", rating: 5, date: "2026-10-21", body: "Clear, opinionated, and free of tool worship. It is about decisions, not Figma tricks.", helpful: 22 },
  { id: "rev-4", courseId: "crs-2", author: "Mahnoor Tariq", initials: "MT", rating: 5, date: "2026-11-12", body: "The 'annotation is the analysis' lesson permanently changed how I present. My weekly review deck is half the length and twice as useful.", helpful: 41 },
  { id: "rev-5", courseId: "crs-2", author: "Hassan Shah", initials: "HS", rating: 4, date: "2026-10-28", body: "Good balance of code and judgment. You need basic pandas comfort, but the exercises are well scoped.", helpful: 12 },
  { id: "rev-6", courseId: "crs-6", author: "Sana Yousaf", initials: "SY", rating: 5, date: "2026-09-30", body: "I have taken three linear algebra courses and this is the first one that made eigenvalues feel obvious. The geometric-first approach is a gift.", helpful: 56 },
  { id: "rev-7", courseId: "crs-6", author: "Ali Hamza", initials: "AH", rating: 5, date: "2026-09-14", body: "Free, rigorous, and beautifully explained. The problem sets are where the learning actually happens.", helpful: 28 },
  { id: "rev-8", courseId: "crs-9", author: "Fatima Noor", initials: "FN", rating: 5, date: "2026-11-05", body: "No hype, no productivity mythology. Dr. Malik cites evidence and then tells you exactly what to do on a bad week. I finished with a study system I still use.", helpful: 47 },
  { id: "rev-9", courseId: "crs-9", author: "Bilal Ahmed", initials: "BA", rating: 4, date: "2026-10-11", body: "Practical and grounded. Some of it confirmed what I already suspected, but the spacing exercise was new to me.", helpful: 9 },
  { id: "rev-10", courseId: "crs-4", author: "Zara Hussain", initials: "ZH", rating: 4, date: "2026-10-02", body: "Strong on ethics, which I did not expect. A few videos run long, but the case study at the end ties it together.", helpful: 15 },
  { id: "rev-11", courseId: "crs-3", author: "Zainab Anwar", initials: "ZA", rating: 5, date: "2026-11-24", body: "Fatima is the rare instructor who explains the trade-off rather than just the API. The performance budget module saved us a rewrite at work.", helpful: 31 },
  { id: "rev-12", courseId: "crs-3", author: "Hira Shah", initials: "HS", rating: 4, date: "2026-11-08", body: "Advanced as advertised. Bring real React experience or you will be rewatching sections. The assignment is meaty and worth it.", helpful: 11 },
  { id: "rev-13", courseId: "crs-5", author: "Ahmed Raza", initials: "AR", rating: 5, date: "2026-10-19", body: "Mahnoor treats writing as a decision-making practice, which is exactly right. The microcopy exercise was uncomfortably useful.", helpful: 20 },
  { id: "rev-14", courseId: "crs-12", author: "Maryam Zafar", initials: "MZ", rating: 5, date: "2026-11-15", body: "I have never finished a story before. The workshop structure and Maryam's editing notes got me to a final draft I am not embarrassed by.", helpful: 17 },
  { id: "rev-15", courseId: "crs-8", author: "Danish Mirza", initials: "DM", rating: 3, date: "2026-09-22", body: "Solid fundamentals, but I expected more depth on SaaS-specific metrics. The sensitivity section is genuinely good.", helpful: 6 },
];

export const reviewsByCourse = (courseId: string): Review[] =>
  reviews.filter((review) => review.courseId === courseId);
