import type { StudentRecord } from "@/types";

export const students: StudentRecord[] = [
  { id: "stu-1", name: "Ayesha Khan", email: "ayesha.khan@example.com", initials: "AK", plan: "Plus", status: "active", joined: "2026-01-14", lastActive: "2 hours ago", coursesEnrolled: 6, avgScore: 92, country: "Pakistan" },
  { id: "stu-2", name: "Hamza Sheikh", email: "hamza.sheikh@example.com", initials: "HS", plan: "Institution", status: "active", joined: "2026-02-03", lastActive: "35 minutes ago", coursesEnrolled: 4, avgScore: 88, country: "Pakistan" },
  { id: "stu-3", name: "Fatima Noor", email: "fatima.noor@example.com", initials: "FN", plan: "Plus", status: "active", joined: "2025-11-20", lastActive: "Yesterday", coursesEnrolled: 8, avgScore: 95, country: "United Arab Emirates" },
  { id: "stu-4", name: "Bilal Ahmed", email: "bilal.ahmed@example.com", initials: "BA", plan: "Free", status: "active", joined: "2026-03-08", lastActive: "4 days ago", coursesEnrolled: 2, avgScore: 74, country: "Pakistan" },
  { id: "stu-5", name: "Mahnoor Tariq", email: "mahnoor.tariq@example.com", initials: "MT", plan: "Institution", status: "active", joined: "2025-09-12", lastActive: "1 hour ago", coursesEnrolled: 5, avgScore: 90, country: "Pakistan" },
  { id: "stu-6", name: "Usman Ali", email: "usman.ali@example.com", initials: "UA", plan: "Free", status: "invited", joined: "2026-11-30", lastActive: "Never", coursesEnrolled: 0, avgScore: 0, country: "Pakistan" },
  { id: "stu-7", name: "Zara Hussain", email: "zara.hussain@example.com", initials: "ZH", plan: "Plus", status: "active", joined: "2026-04-19", lastActive: "6 hours ago", coursesEnrolled: 3, avgScore: 86, country: "United Kingdom" },
  { id: "stu-8", name: "Danish Mirza", email: "danish.mirza@example.com", initials: "DM", plan: "Plus", status: "suspended", joined: "2025-12-02", lastActive: "3 weeks ago", coursesEnrolled: 1, avgScore: 61, country: "Pakistan" },
  { id: "stu-9", name: "Sana Yousaf", email: "sana.yousaf@example.com", initials: "SY", plan: "Institution", status: "active", joined: "2026-02-27", lastActive: "20 minutes ago", coursesEnrolled: 7, avgScore: 97, country: "Canada" },
  { id: "stu-10", name: "Ali Hamza", email: "ali.hamza@example.com", initials: "AH", plan: "Free", status: "active", joined: "2026-06-15", lastActive: "2 days ago", coursesEnrolled: 2, avgScore: 79, country: "Pakistan" },
  { id: "stu-11", name: "Hira Shah", email: "hira.shah@example.com", initials: "HS", plan: "Plus", status: "active", joined: "2026-05-21", lastActive: "5 hours ago", coursesEnrolled: 4, avgScore: 84, country: "Saudi Arabia" },
  { id: "stu-12", name: "Hassan Shah", email: "hassan.shah@example.com", initials: "HS", plan: "Free", status: "active", joined: "2026-08-09", lastActive: "Yesterday", coursesEnrolled: 1, avgScore: 68, country: "Pakistan" },
  { id: "stu-13", name: "Iqra Bibi", email: "iqra.bibi@example.com", initials: "IB", plan: "Institution", status: "active", joined: "2025-10-04", lastActive: "12 minutes ago", coursesEnrolled: 9, avgScore: 91, country: "Pakistan" },
  { id: "stu-14", name: "Ahmed Raza", email: "ahmed.raza@example.com", initials: "AR", plan: "Plus", status: "active", joined: "2026-07-18", lastActive: "3 hours ago", coursesEnrolled: 3, avgScore: 82, country: "United States" },
  { id: "stu-15", name: "Maryam Zafar", email: "maryam.zafar@example.com", initials: "MZ", plan: "Free", status: "invited", joined: "2026-12-02", lastActive: "Never", coursesEnrolled: 0, avgScore: 0, country: "Pakistan" },
  { id: "stu-16", name: "Zainab Anwar", email: "zainab.anwar@example.com", initials: "ZA", plan: "Plus", status: "active", joined: "2026-01-29", lastActive: "45 minutes ago", coursesEnrolled: 5, avgScore: 87, country: "Pakistan" },
];

export const currentStudent = students[0];
