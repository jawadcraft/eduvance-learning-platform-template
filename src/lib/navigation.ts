import {
  Award,
  BarChart3,
  BookOpen,
  Bookmark,
  CalendarDays,
  ClipboardList,
  Compass,
  CreditCard,
  FileQuestion,
  FileText,
  GraduationCap,
  Heart,
  History,
  LayoutDashboard,
  Layers,
  LifeBuoy,
  Megaphone,
  MessagesSquare,
  NotebookPen,
  PieChart,
  PlusCircle,
  Presentation,
  Settings,
  ShieldCheck,
  Star,
  Tags,
  UserRound,
  Users,
  Video,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Role } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  dot?: boolean;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export interface WorkspaceConfig {
  role: Role;
  name: string;
  sub: string;
  glyph: LucideIcon;
  home: string;
  sections: NavSection[];
}

export const studentNav: WorkspaceConfig = {
  role: "student",
  name: "Student portal",
  sub: "Ayesha Khan · Plus",
  glyph: GraduationCap,
  home: "/student/dashboard",
  sections: [
    {
      label: "Overview",
      items: [
        { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
        { label: "My courses", href: "/student/courses", icon: BookOpen },
        { label: "Discover", href: "/student/discover", icon: Compass },
      ],
    },
    {
      label: "Learning",
      items: [
        { label: "Assignments", href: "/student/assignments", icon: ClipboardList, badge: "4" },
        { label: "Quizzes & exams", href: "/student/quizzes", icon: FileQuestion },
        { label: "Grades", href: "/student/grades", icon: BarChart3 },
        { label: "Calendar", href: "/student/calendar", icon: CalendarDays },
        { label: "Certificates", href: "/student/certificates", icon: Award },
      ],
    },
    {
      label: "Library",
      items: [
        { label: "Bookmarks", href: "/student/bookmarks", icon: Bookmark },
        { label: "Notes", href: "/student/notes", icon: NotebookPen },
        { label: "Wishlist", href: "/student/wishlist", icon: Heart },
        { label: "Learning history", href: "/student/history", icon: History },
      ],
    },
    {
      label: "Account",
      items: [
        { label: "Profile", href: "/student/profile", icon: UserRound },
        { label: "Settings", href: "/student/settings", icon: Settings },
      ],
    },
  ],
};

export const instructorNav: WorkspaceConfig = {
  role: "instructor",
  name: "Instructor studio",
  sub: "Zara Siddiqui · Creator",
  glyph: Presentation,
  home: "/instructor/dashboard",
  sections: [
    {
      label: "Overview",
      items: [
        { label: "Dashboard", href: "/instructor/dashboard", icon: LayoutDashboard },
        { label: "My courses", href: "/instructor/courses", icon: BookOpen },
        { label: "Create course", href: "/instructor/courses/create", icon: PlusCircle },
      ],
    },
    {
      label: "Teaching",
      items: [
        { label: "Students", href: "/instructor/students", icon: Users },
        { label: "Assignments", href: "/instructor/assignments", icon: ClipboardList, badge: "6" },
        { label: "Quizzes", href: "/instructor/quizzes", icon: FileQuestion },
        { label: "Live classes", href: "/instructor/live-classes", icon: Video },
        { label: "Announcements", href: "/instructor/announcements", icon: Megaphone },
        { label: "Messages", href: "/instructor/messages", icon: MessagesSquare, dot: true },
      ],
    },
    {
      label: "Insights",
      items: [
        { label: "Analytics", href: "/instructor/analytics", icon: BarChart3 },
        { label: "Earnings", href: "/instructor/earnings", icon: Wallet },
        { label: "Reviews", href: "/instructor/reviews", icon: Star },
      ],
    },
    {
      label: "Account",
      items: [
        { label: "Profile", href: "/instructor/profile", icon: UserRound },
        { label: "Settings", href: "/instructor/settings", icon: Settings },
      ],
    },
  ],
};

export const adminNav: WorkspaceConfig = {
  role: "admin",
  name: "Admin console",
  sub: "Platform operations",
  glyph: ShieldCheck,
  home: "/admin/dashboard",
  sections: [
    {
      label: "Overview",
      items: [{ label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard }],
    },
    {
      label: "Manage",
      items: [
        { label: "Users", href: "/admin/users", icon: Users },
        { label: "Courses", href: "/admin/courses", icon: BookOpen, badge: "5" },
        { label: "Categories", href: "/admin/categories", icon: Tags },
        { label: "Enrollments", href: "/admin/enrollments", icon: Layers },
        { label: "Payments", href: "/admin/payments", icon: CreditCard },
      ],
    },
    {
      label: "Moderation",
      items: [
        { label: "Reviews", href: "/admin/reviews", icon: Star },
        { label: "Announcements", href: "/admin/announcements", icon: Megaphone },
        { label: "Content", href: "/admin/content", icon: FileText },
        { label: "Support", href: "/admin/support", icon: LifeBuoy },
      ],
    },
    {
      label: "Platform",
      items: [
        { label: "Reports", href: "/admin/reports", icon: PieChart },
        { label: "Roles & permissions", href: "/admin/roles", icon: ShieldCheck },
        { label: "Settings", href: "/admin/settings", icon: Settings },
      ],
    },
  ],
};

export const workspaceByRole: Record<Role, WorkspaceConfig> = {
  student: studentNav,
  instructor: instructorNav,
  admin: adminNav,
};

export const allWorkspaces = [studentNav, instructorNav, adminNav];
