import type { Transaction } from "@/types";

export const transactions: Transaction[] = [
  { id: "txn-1042", student: "Ayesha Khan", email: "ayesha.khan@example.com", course: "Design Systems That Scale", amount: 89, method: "Card", status: "paid", date: "2026-12-09", invoice: "EDU-2026-1042" },
  { id: "txn-1041", student: "Hamza Sheikh", email: "hamza.sheikh@example.com", course: "Fullstack Engineering with Next.js", amount: 119, method: "Institution invoice", status: "pending", date: "2026-12-09", invoice: "EDU-2026-1041" },
  { id: "txn-1040", student: "Fatima Noor", email: "fatima.noor@example.com", course: "EDUVANCE Plus · Annual", amount: 199, method: "Card", status: "paid", date: "2026-12-08", invoice: "EDU-2026-1040" },
  { id: "txn-1039", student: "Bilal Ahmed", email: "bilal.ahmed@example.com", course: "Financial Modeling for Founders", amount: 109, method: "PayPal", status: "refunded", date: "2026-12-08", invoice: "EDU-2026-1039" },
  { id: "txn-1038", student: "Mahnoor Tariq", email: "mahnoor.tariq@example.com", course: "Data Storytelling with Python", amount: 99, method: "Card", status: "paid", date: "2026-12-07", invoice: "EDU-2026-1038" },
  { id: "txn-1037", student: "Usman Ali", email: "usman.ali@example.com", course: "Spanish Conversation Foundations", amount: 79, method: "Card", status: "failed", date: "2026-12-07", invoice: "EDU-2026-1037" },
  { id: "txn-1036", student: "Zara Hussain", email: "zara.hussain@example.com", course: "Designing AI Products", amount: 95, method: "Card", status: "paid", date: "2026-12-06", invoice: "EDU-2026-1036" },
  { id: "txn-1035", student: "Danish Mirza", email: "danish.mirza@example.com", course: "Public Speaking with Presence", amount: 49, method: "PayPal", status: "paid", date: "2026-12-06", invoice: "EDU-2026-1035" },
  { id: "txn-1034", student: "Sana Yousaf", email: "sana.yousaf@example.com", course: "Behavioral Economics for Product Teams", amount: 69, method: "Bank transfer", status: "paid", date: "2026-12-05", invoice: "EDU-2026-1034" },
  { id: "txn-1033", student: "Ali Hamza", email: "ali.hamza@example.com", course: "Creative Writing: The Short Form", amount: 65, method: "Card", status: "paid", date: "2026-12-05", invoice: "EDU-2026-1033" },
  { id: "txn-1032", student: "Hira Shah", email: "hira.shah@example.com", course: "EDUVANCE Plus · Monthly", amount: 24, method: "Card", status: "paid", date: "2026-12-04", invoice: "EDU-2026-1032" },
  { id: "txn-1031", student: "Iqra Bibi", email: "iqra.bibi@example.com", course: "Institution seat · 25 learners", amount: 1490, method: "Institution invoice", status: "paid", date: "2026-12-03", invoice: "EDU-2026-1031" },
  { id: "txn-1030", student: "Ahmed Raza", email: "ahmed.raza@example.com", course: "Linear Algebra, Intuitively", amount: 0, method: "Card", status: "paid", date: "2026-12-03", invoice: "EDU-2026-1030" },
  { id: "txn-1029", student: "Zainab Anwar", email: "zainab.anwar@example.com", course: "Data Storytelling with Python", amount: 99, method: "PayPal", status: "refunded", date: "2026-12-02", invoice: "EDU-2026-1029" },
];

export const revenueByMonth = [
  { month: "Jul", revenue: 18400, enrollments: 210 },
  { month: "Aug", revenue: 22100, enrollments: 262 },
  { month: "Sep", revenue: 26800, enrollments: 318 },
  { month: "Oct", revenue: 24900, enrollments: 295 },
  { month: "Nov", revenue: 31200, enrollments: 372 },
  { month: "Dec", revenue: 34800, enrollments: 401 },
];
