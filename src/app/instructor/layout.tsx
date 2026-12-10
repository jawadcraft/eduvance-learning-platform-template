import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import "@/styles/instructor.css";

export default function InstructorLayout({ children }: { children: ReactNode }) {
  return <AppShell role="instructor">{children}</AppShell>;
}
