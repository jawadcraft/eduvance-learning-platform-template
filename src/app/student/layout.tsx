"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import "@/styles/student.css";

export default function StudentLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const immersive = pathname.startsWith("/student/learn");

  if (immersive) {
    return <main id="main">{children}</main>;
  }

  return <AppShell role="student">{children}</AppShell>;
}
