export type Role = "student" | "instructor" | "admin";

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type CourseStatus = "published" | "draft" | "pending" | "archived" | "rejected";

export type LessonType = "video" | "reading" | "quiz" | "assignment" | "live";

export interface Instructor {
  id: string;
  slug: string;
  name: string;
  title: string;
  bio: string;
  longBio: string;
  expertise: string[];
  rating: number;
  reviewCount: number;
  studentCount: number;
  courseCount: number;
  initials: string;
  accent: string;
  location: string;
  joined: string;
}

export interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  duration: string;
  isPreview?: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  summary: string;
  lessons: Lesson[];
}

export interface Review {
  id: string;
  courseId: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  body: string;
  helpful: number;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: CourseLevel;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  durationHours: number;
  instructorId: string;
  status: CourseStatus;
  tags: string[];
  objectives: string[];
  requirements: string[];
  modules: CourseModule[];
  updatedAt: string;
  accent: string;
  cover: number;
  bestseller?: boolean;
}

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  initials: string;
  plan: "Free" | "Plus" | "Institution";
  status: "active" | "invited" | "suspended";
  joined: string;
  lastActive: string;
  coursesEnrolled: number;
  avgScore: number;
  country: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  brief: string;
  due: string;
  points: number;
  status: "pending" | "submitted" | "graded" | "overdue";
  submissionType: "file" | "text" | "link";
  grade?: number;
  feedback?: string;
  submittedAt?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description: string;
  durationMinutes: number;
  passingScore: number;
  questionCount: number;
  status: "available" | "upcoming" | "completed";
  attemptsAllowed: number;
  questions: QuizQuestion[];
  score?: number;
}

export interface QuizAttempt {
  quizId: string;
  answers: Record<string, number>;
  score: number;
  submittedAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO date
  time: string;
  kind: "assignment" | "live" | "exam" | "course";
  course?: string;
  location?: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: "course" | "assignment" | "payment" | "system" | "message" | "review";
  read: boolean;
  href?: string;
}

export interface Note {
  id: string;
  lessonId: string;
  courseId: string;
  courseTitle: string;
  lessonTitle: string;
  body: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  name: string;
  role: string;
  initials: string;
  accent: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: { id: string; from: "me" | "them"; body: string; time: string }[];
}

export interface Transaction {
  id: string;
  student: string;
  email: string;
  course: string;
  amount: number;
  method: "Card" | "PayPal" | "Bank transfer" | "Institution invoice";
  status: "paid" | "pending" | "refunded" | "failed";
  date: string;
  invoice: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  cover: number;
  content: string[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  blurb: string;
  courseCount: number;
  icon: string;
  accent: string;
}

export interface CertificateRecord {
  id: string;
  courseId: string;
  courseTitle: string;
  issued: string;
  credential: string;
  hours: number;
  grade: string;
}
